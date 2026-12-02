import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteProfile } from '../src/content/portfolio.ts';

const project = fileURLToPath(new URL('../', import.meta.url));
const pagesSite = 'https://gyrefallon.github.io';
const cloudflareSite = 'https://gyrefallon-portfolio.gonzalo-2800.workers.dev';
const name = 'Gonzalo Peña Páez';
const locales = { es: 'es_ES', en: 'en_US' };

function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]));
}

function readHead(html) {
  const head = html.match(/<head>[\s\S]*?<\/head>/)?.[0];
  assert.ok(head, 'Missing document head');
  return {
    title: head.match(/<title>([^<]+)<\/title>/)?.[1],
    links: [...head.matchAll(/<link\b[^>]*>/g)].map(([tag]) => attributes(tag)),
    meta: Object.fromEntries([...head.matchAll(/<meta\b[^>]*>/g)].map(([tag]) => {
      const { name, property, content } = attributes(tag);
      return [property ?? name, content];
    })),
    jsonLd: [...head.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(([, json]) => json)
  };
}

// Each production build runs against a copy, so Astro and Vite cannot overwrite
// the source tree's dist or caches (including when npm test runs concurrently).
for (const [target, site, base, vars] of [
  ['default Pages', pagesSite, '/portafolio-personal/', {}],
  ['explicit Pages', pagesSite, '/portafolio-personal/', { SITE_URL: pagesSite, SITE_BASE: 'portafolio-personal' }],
  ['Cloudflare root', cloudflareSite, '/', { SITE_URL: cloudflareSite, SITE_BASE: '' }],
  ['custom preview', 'https://preview.test', '/portfolio-preview/', { SITE_URL: 'https://preview.test', SITE_BASE: '/portfolio-preview/' }]
]) {
  describe(target, () => {
    let temp, dist, pages;
    const indexable = site === pagesSite && base === '/portafolio-personal/';
    const urls = { es: `${pagesSite}/portafolio-personal/`, en: `${pagesSite}/portafolio-personal/en/` };
    const image = `${site}${base}og-image.png`;
    before(() => {
      temp = mkdtempSync(join(tmpdir(), 'portfolio-seo-'));
      dist = join(temp, 'dist');
      for (const path of ['astro.config.mjs', 'package.json', 'tsconfig.json', 'src', 'public']) {
        cpSync(join(project, path), join(temp, path), { recursive: true });
      }
      const modules = join(temp, 'node_modules');
      mkdirSync(modules);
      for (const entry of readdirSync(join(project, 'node_modules'))) {
        if (!entry.startsWith('.')) symlinkSync(join(project, 'node_modules', entry), join(modules, entry));
      }
      const env = { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' };
      for (const key of ['SITE_URL', 'SITE_BASE', 'PUBLIC_CONTACT_ENDPOINT', 'PUBLIC_TURNSTILE_SITE_KEY']) delete env[key];
      const build = spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build'], {
        cwd: temp, env: { ...env, ...vars }, encoding: 'utf8'
      });
      assert.equal(build.status, 0, build.error?.message ?? `Build failed:\n${build.stdout}\n${build.stderr}`);
      pages = {
        es: readFileSync(join(dist, 'index.html'), 'utf8'),
        en: readFileSync(join(dist, 'en', 'index.html'), 'utf8')
      };
    });
    after(() => { if (temp) rmSync(temp, { recursive: true, force: true }); });

    test('canonical URLs, favicon, navigation and compiled assets respect the base', () => {
      for (const [language, page] of Object.entries(pages)) {
        const { links, meta } = readHead(page);
        assert.equal(meta.robots, indexable ? undefined : 'noindex, follow');
        assert.deepEqual(links.filter(({ rel }) => rel === 'canonical'), [{ rel: 'canonical', href: urls[language] }]);
        assert.deepEqual(links.filter(({ rel }) => rel === 'icon'), [{ rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }]);
        assert.ok(lstatSync(join(dist, 'favicon.svg')).isFile());
        assert.doesNotMatch(page, /example\.com/);
        for (const [, url] of page.matchAll(/(?:href|src)="(\/[^"\s]*)"/g)) {
          assert.ok(url.startsWith(base) && !url.includes('//'), `Invalid base URL: ${url}`);
          assert.ok(lstatSync(join(dist, url.slice(base.length))).isFile() || url.endsWith('/'), `Missing asset: ${url}`);
        }
        for (const [locale, path] of [['es', base], ['en', `${base}en/`]]) {
          assert.ok([...page.matchAll(/<a\b[^>]*>/g)].some(([tag]) => {
            const link = attributes(tag);
            return link.hreflang === locale && link.href === path;
          }), `Missing ${locale} language link to ${path}`);
        }
      }
    });

    test('only the indexable publication advertises and ships a bilingual sitemap', () => {
      const robots = join(dist, 'robots.txt');
      assert.ok(lstatSync(robots).isFile());
      if (!indexable) {
        assert.equal(readFileSync(robots, 'utf8'), 'User-agent: *\nAllow: /\n');
        assert.ok(!readdirSync(dist).some((file) => file.startsWith('sitemap-')));
        assert.match(readFileSync(join(dist, '_headers'), 'utf8'), /^\/\*\n(?:[^\n]*\n)*  X-Robots-Tag: noindex, follow$/m);
        return;
      }
      assert.equal(readFileSync(robots, 'utf8'), `User-agent: *\nAllow: /\n\nSitemap: ${site}${base}sitemap-index.xml\n`);
      const index = readFileSync(join(dist, 'sitemap-index.xml'), 'utf8');
      assert.ok(index.includes(`<loc>${site}${base}sitemap-0.xml</loc>`));
      const sitemap = readFileSync(join(dist, 'sitemap-0.xml'), 'utf8');
      assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url).sort(), Object.values(urls).sort());
      for (const entry of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
        const alternates = Object.fromEntries([...entry[1].matchAll(/<xhtml:link\b[^>]*>/g)].map(([tag]) => {
          const link = attributes(tag);
          return [link.hreflang, link.href];
        }));
        assert.deepEqual(alternates, { 'es-ES': urls.es, 'en-US': urls.en });
      }
    });

    test('social preview is a 1200 × 630 PNG at the deployed asset path', () => {
      const png = readFileSync(join(dist, 'og-image.png'));
      assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
      assert.equal(png.subarray(12, 16).toString('ascii'), 'IHDR');
      assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
    });

    test('heads have absolute alternates and localized social metadata', () => {
      const heads = Object.fromEntries(Object.entries(pages).map(([language, page]) => [language, readHead(page)]));
      for (const [language, { title, links, meta }] of Object.entries(heads)) {
        const other = language === 'es' ? 'en' : 'es';
        assert.deepEqual(links.filter(({ rel }) => rel === 'alternate'), [
          { rel: 'alternate', hreflang: 'es', href: urls.es },
          { rel: 'alternate', hreflang: 'en', href: urls.en },
          { rel: 'alternate', hreflang: 'x-default', href: urls.es }
        ]);
        assert.ok(title?.trim());
        assert.ok(meta.description?.trim());
        assert.ok(meta['og:image:alt']?.trim());
        for (const [key, expected] of Object.entries({
          'og:type': 'website', 'og:site_name': name, 'og:title': title, 'og:description': meta.description,
          'og:url': urls[language], 'og:locale': locales[language], 'og:locale:alternate': locales[other],
          'og:image': image, 'og:image:width': '1200', 'og:image:height': '630',
          'twitter:card': 'summary_large_image', 'twitter:title': title, 'twitter:description': meta.description,
          'twitter:image': image, 'twitter:image:alt': meta['og:image:alt']
        })) assert.equal(meta[key], expected, key);
      }
      assert.notEqual(heads.es.title, heads.en.title);
      assert.notEqual(heads.es.meta.description, heads.en.meta.description);
      assert.notEqual(heads.es.meta['og:image:alt'], heads.en.meta['og:image:alt']);
    });

    test('JSON-LD identifies the verified person, local services and website', () => {
      const localized = [];
      for (const [language, page] of Object.entries(pages)) {
        const { jsonLd } = readHead(page);
        assert.equal(jsonLd.length, 1);
        const data = JSON.parse(jsonLd[0]);
        assert.equal(data['@context'], 'https://schema.org');
        assert.deepEqual(data['@graph'].map((entry) => entry['@type']).sort(), ['Person', 'ProfessionalService', 'WebSite']);
        const graph = Object.fromEntries(data['@graph'].map((entry) => [entry['@type'], entry]));
        const { Person: person, ProfessionalService: service, WebSite: website } = graph;
        assert.equal(person.name, name);
        assert.deepEqual(person.alternateName, ['Gonzalo Pena Paez', 'Gonzalo Peña Paez']);
        assert.ok(!person.alternateName.includes(person.name));
        assert.match(person.description, /Barcelona/);
        assert.match(person.description, /Socius/);
        assert.match(person.jobTitle, /backend \.NET/i);
        assert.match(readHead(page).title, new RegExp(`^${name} \\| Backend \\.NET.*Barcelona$`));
        assert.ok(person.jobTitle?.trim());
        assert.equal(person.url, urls[language]);
        assert.equal(person.email, 'mailto:gonzalopena.work@protonmail.com');
        assert.deepEqual(person.sameAs, ['https://www.linkedin.com/in/gonzalopenapaez/', 'https://github.com/Gyrefallon']);
        assert.deepEqual(person.knowsLanguage, ['es', 'en']);
        assert.deepEqual(person.knowsAbout, ['AI Agents', 'WhatsApp Chatbots', 'n8n', 'Backend Development', 'C#', '.NET', 'Oracle PL/SQL', 'Azure']);
        const location = siteProfile.location[language].trim();
        assert.deepEqual(person.homeLocation, location ? { '@type': 'Place', name: location } : undefined);
        assert.ok(person['@id']);
        assert.deepEqual(service.provider, { '@id': person['@id'] });
        assert.ok(service.name?.trim());
        assert.equal(service.url, urls[language]);
        const services = page.match(/<section[^>]*id="services"[\s\S]*?<\/section>/)?.[0] ?? '';
        const serviceNames = [...services.matchAll(/<h3[^>]*>([^<]+)<\/h3>/g)].map(([, title]) => title.trim());
        assert.equal(serviceNames.length, 4);
        assert.deepEqual(service.serviceType, serviceNames);
        assert.equal(website.name, name);
        assert.equal(website.url, urls[language]);
        assert.equal(website.inLanguage, language);
        localized.push([person.jobTitle, service.name]);
      }
      for (const index of [0, 1]) assert.notEqual(localized[0][index], localized[1][index]);
    });
  });
}
