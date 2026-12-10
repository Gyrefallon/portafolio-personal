import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteProfile } from '../src/content/portfolio.ts';

const project = fileURLToPath(new URL('../', import.meta.url));
const pagesSite = 'https://gyrefallon.github.io';
const cloudflareSite = 'https://gyrefallon-portfolio.gonzalo-2800.workers.dev';
const name = 'Gonzalo Peña Páez';
const locales = { es: 'es_ES', en: 'en_US' };
const routes = {
  home: { es: `${pagesSite}/portafolio-personal/`, en: `${pagesSite}/portafolio-personal/en/` },
  profile: { es: `${pagesSite}/portafolio-personal/sobre-mi/`, en: `${pagesSite}/portafolio-personal/en/about/` }
};
const paths = {
  home: { es: '', en: 'en/' },
  profile: { es: 'sobre-mi/', en: 'en/about/' }
};
const expected = {
  home: {
    es: {
      title: 'Gonzalo Peña Páez | IA, integraciones y software a medida',
      description: 'Agentes de IA, chatbots para WhatsApp, integraciones con n8n y software a medida en Barcelona. Cuéntame qué necesita tu negocio.',
      recruiter: '¿Eres reclutador? Ver mi perfil →',
      personDescription: 'Desarrollador backend .NET en Barcelona, con más de tres años en .NET/C#, Azure y Oracle PL/SQL en Socius (Chile). También realiza proyectos freelance de IA, automatización e integraciones. Español nativo, inglés C1.'
    },
    en: {
      title: 'Gonzalo Peña Páez | AI, integrations and custom software',
      description: 'AI agents, WhatsApp chatbots, n8n integrations and custom software in Barcelona. Tell me what your business needs.',
      recruiter: 'Recruiter? See my profile →',
      personDescription: 'Backend .NET developer in Barcelona, with more than three years of .NET/C#, Azure and Oracle PL/SQL at Socius (Chile). Also takes freelance AI, automation and integration projects. Native Spanish, English C1.'
    }
  },
  profile: {
    es: {
      title: 'Gonzalo Peña Páez | Desarrollador backend .NET en Barcelona',
      description: 'Desarrollador backend .NET en Barcelona. +3 años en Socius (C#, Azure, Oracle PL/SQL). Español nativo, inglés C1. Abierto a empleo.',
      h1: 'Gonzalo Peña Páez, desarrollador backend .NET',
      intro: 'Soy desarrollador backend, con más de tres años en .NET/C#, Azure y Oracle PL/SQL en Socius, en Chile. Ahora vivo en Barcelona. Español nativo e inglés C1. Busco un puesto como backend .NET.',
      servicesLink: '¿Buscas un proyecto? Ver servicios →'
    },
    en: {
      title: 'Gonzalo Peña Páez | Backend .NET Developer in Barcelona',
      description: 'Backend .NET developer in Barcelona. 3+ years at Socius (C#, Azure, Oracle PL/SQL). Native Spanish, English C1. Open to roles.',
      h1: 'Gonzalo Peña Páez, backend .NET developer',
      intro: 'I am a backend developer with more than three years of .NET/C#, Azure and Oracle PL/SQL at Socius, in Chile. I now live in Barcelona. Native Spanish and English C1. I am looking for a backend .NET role.',
      servicesLink: 'Looking for a project? See services →'
    }
  }
};
const personalTools = ['SQL Server', 'Blazor', 'PostgreSQL', 'Kubernetes'];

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

function opening(html) {
  const section = html.match(/<section[^>]*data-section="opening"[\s\S]*?<\/section>/)?.[0];
  assert.ok(section, 'Missing opening section');
  return section;
}

function profileOpening(html) {
  const section = html.match(/<section[^>]*data-section="profile-opening"[\s\S]*?<\/section>/)?.[0];
  assert.ok(section, 'Missing profile opening section');
  return section;
}

function toolsBlock(html, kind) {
  const block = html.match(new RegExp(`<div[^>]*data-tools="${kind}"[\\s\\S]*?<\\/ul>`))?.[0];
  assert.ok(block, `Missing ${kind} tools block`);
  return block;
}

// Each production build runs against a copy, so Astro and Vite cannot overwrite
// the source tree's dist or caches (including when npm test runs concurrently).
for (const [target, site, base, vars] of [
  ['default Pages', pagesSite, '/portafolio-personal/', {}],
  ['explicit Pages', pagesSite, '/portafolio-personal/', { SITE_URL: pagesSite, SITE_BASE: 'portafolio-personal' }],
  ['Cloudflare root', cloudflareSite, '/', { SITE_URL: cloudflareSite, SITE_BASE: '' }],
  ['Cloudflare root with contact endpoint', cloudflareSite, '/', { SITE_URL: cloudflareSite, SITE_BASE: '', PUBLIC_CONTACT_ENDPOINT: 'https://contact.test/hook', PUBLIC_TURNSTILE_SITE_KEY: 'test-site-key' }],
  ['custom preview', 'https://preview.test', '/portfolio-preview/', { SITE_URL: 'https://preview.test', SITE_BASE: '/portfolio-preview/' }]
]) {
  describe(target, () => {
    let temp, dist, pages;
    const indexable = site === pagesSite && base === '/portafolio-personal/';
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
        en: readFileSync(join(dist, 'en', 'index.html'), 'utf8'),
        profileEs: readFileSync(join(dist, 'sobre-mi', 'index.html'), 'utf8'),
        profileEn: readFileSync(join(dist, 'en', 'about', 'index.html'), 'utf8')
      };
    });
    after(() => { if (temp) rmSync(temp, { recursive: true, force: true }); });

    test('home pages: canonical, favicon, navigation and compiled assets respect the base', () => {
      for (const [language, page] of Object.entries({ es: pages.es, en: pages.en })) {
        const { links, meta } = readHead(page);
        assert.equal(meta.robots, indexable ? undefined : 'noindex, follow');
        assert.deepEqual(links.filter(({ rel }) => rel === 'canonical'), [{ rel: 'canonical', href: routes.home[language] }]);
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

    test('profile pages: own canonical and alternates, base-aware assets and profile language switcher', () => {
      for (const [language, page] of Object.entries({ es: pages.profileEs, en: pages.profileEn })) {
        const { links, meta } = readHead(page);
        assert.equal(meta.robots, indexable ? undefined : 'noindex, follow');
        assert.deepEqual(links.filter(({ rel }) => rel === 'canonical'), [{ rel: 'canonical', href: routes.profile[language] }]);
        assert.deepEqual(links.filter(({ rel }) => rel === 'alternate'), [
          { rel: 'alternate', hreflang: 'es', href: routes.profile.es },
          { rel: 'alternate', hreflang: 'en', href: routes.profile.en },
          { rel: 'alternate', hreflang: 'x-default', href: routes.profile.es }
        ]);
        assert.deepEqual(links.filter(({ rel }) => rel === 'icon'), [{ rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }]);
        assert.doesNotMatch(page, /example\.com/);
        for (const [, url] of page.matchAll(/(?:href|src)="(\/[^"\s]*)"/g)) {
          assert.ok(url.startsWith(base) && !url.includes('//'), `Invalid base URL: ${url}`);
          const pathname = url.split('#')[0].split('?')[0];
          if (!pathname || pathname.endsWith('/')) continue;
          assert.ok(existsSync(join(dist, pathname.slice(base.length))), `Missing asset: ${url}`);
        }
        for (const [locale, path] of [['es', `${base}sobre-mi/`], ['en', `${base}en/about/`]]) {
          assert.ok([...page.matchAll(/<a\b[^>]*>/g)].some(([tag]) => {
            const link = attributes(tag);
            return link.hreflang === locale && link.href === path;
          }), `Missing ${locale} profile language link to ${path}`);
        }
        assert.match(page, new RegExp(`rel="canonical" href="${routes.profile[language].replaceAll('/', '\\/')}"`));
      }
    });

    test('only the indexable publication advertises and ships a bilingual sitemap', () => {
      const robots = join(dist, 'robots.txt');
      assert.ok(lstatSync(robots).isFile());
      if (!indexable) {
        assert.equal(readFileSync(robots, 'utf8'), 'User-agent: *\nAllow: /\n');
        assert.ok(!readdirSync(dist).some((file) => file.startsWith('sitemap-')));
        const headers = readFileSync(join(dist, '_headers'), 'utf8');
        assert.match(headers, /^\/\*\n(?:[^\n]*\n)*  X-Robots-Tag: noindex, follow$/m);
        assert.ok(!headers.includes('__CONTACT_ORIGIN__'), 'CSP placeholder must never ship');
        assert.ok(!headers.includes('portfolio-contact.gonzalo-2800.workers.dev'), 'CSP must not hardcode a Worker origin');
        const connectSrc = headers.match(/connect-src ([^;]+);/)?.[1] ?? '';
        if (vars.PUBLIC_CONTACT_ENDPOINT) {
          assert.ok(connectSrc.includes(new URL(vars.PUBLIC_CONTACT_ENDPOINT).origin), `CSP connect-src must allow the configured endpoint origin: ${connectSrc}`);
        } else {
          assert.deepEqual(connectSrc.split(/\s+/).filter(Boolean).sort(), ["'self'", 'https://challenges.cloudflare.com'].sort(), 'CSP must not allow a contact origin without endpoint+key');
        }
        return;
      }
      assert.equal(readFileSync(robots, 'utf8'), `User-agent: *\nAllow: /\n\nSitemap: ${site}${base}sitemap-index.xml\n`);
      const index = readFileSync(join(dist, 'sitemap-index.xml'), 'utf8');
      assert.ok(index.includes(`<loc>${site}${base}sitemap-0.xml</loc>`));
      const sitemap = readFileSync(join(dist, 'sitemap-0.xml'), 'utf8');
      const pairs = {
        [routes.home.es]: routes.home, [routes.home.en]: routes.home,
        [routes.profile.es]: routes.profile, [routes.profile.en]: routes.profile
      };
      assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url).sort(), Object.keys(pairs).sort());
      for (const entry of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
        const loc = entry[1].match(/<loc>([^<]+)<\/loc>/)?.[1];
        const alternates = Object.fromEntries([...entry[1].matchAll(/<xhtml:link\b[^>]*>/g)].map(([tag]) => {
          const link = attributes(tag);
          return [link.hreflang, link.href];
        }));
        assert.deepEqual(alternates, { es: pairs[loc].es, en: pairs[loc].en }, loc);
      }
    });

    test('social preview is a 1200 × 630 PNG at the deployed asset path', () => {
      const png = readFileSync(join(dist, 'og-image.png'));
      assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
      assert.equal(png.subarray(12, 16).toString('ascii'), 'IHDR');
      assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
    });

    test('home heads have absolute alternates and localized social metadata', () => {
      const heads = Object.fromEntries(Object.entries({ es: pages.es, en: pages.en }).map(([language, page]) => [language, readHead(page)]));
      for (const [language, { title, links, meta }] of Object.entries(heads)) {
        const other = language === 'es' ? 'en' : 'es';
        assert.equal(title, expected.home[language].title);
        assert.equal(meta.description, expected.home[language].description);
        assert.deepEqual(links.filter(({ rel }) => rel === 'alternate'), [
          { rel: 'alternate', hreflang: 'es', href: routes.home.es },
          { rel: 'alternate', hreflang: 'en', href: routes.home.en },
          { rel: 'alternate', hreflang: 'x-default', href: routes.home.es }
        ]);
        assert.ok(meta['og:image:alt']?.trim());
        for (const [key, value] of Object.entries({
          'og:type': 'website', 'og:site_name': name, 'og:title': title, 'og:description': meta.description,
          'og:url': routes.home[language], 'og:locale': locales[language], 'og:locale:alternate': locales[other],
          'og:image': image, 'og:image:width': '1200', 'og:image:height': '630',
          'twitter:card': 'summary_large_image', 'twitter:title': title, 'twitter:description': meta.description,
          'twitter:image': image, 'twitter:image:alt': meta['og:image:alt']
        })) assert.equal(meta[key], value, key);
      }
      assert.notEqual(heads.es.meta['og:image:alt'], heads.en.meta['og:image:alt']);
    });

    test('profile heads carry their own title, description, canonical and social metadata', () => {
      for (const [language, page] of Object.entries({ es: pages.profileEs, en: pages.profileEn })) {
        const { title, meta } = readHead(page);
        assert.equal(title, expected.profile[language].title);
        assert.equal(meta.description, expected.profile[language].description);
        assert.equal(meta['og:title'], title);
        assert.equal(meta['og:description'], meta.description);
        assert.equal(meta['og:url'], routes.profile[language]);
        assert.equal(meta['og:image'], image);
        assert.equal(meta['og:image:width'], '1200');
        assert.equal(meta['og:image:height'], '630');
        assert.equal(meta['twitter:card'], 'summary_large_image');
        assert.equal(meta['twitter:title'], title);
        assert.equal(meta['twitter:image'], image);
        assert.equal(meta['og:type'], 'website');
        assert.equal(meta['og:site_name'], name);
      }
      assert.notEqual(expected.profile.es.title, expected.profile.en.title);
    });

    test('JSON-LD identifies the verified person, local services and website on the home pages', () => {
      const localized = [];
      for (const [language, page] of Object.entries({ es: pages.es, en: pages.en })) {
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
        assert.equal(person.description, expected.home[language].personDescription);
        assert.match(person.jobTitle, /backend \.NET/i);
        assert.ok(person.jobTitle?.trim());
        assert.equal(person.url, routes.home[language]);
        assert.equal(person.email, 'mailto:gonzalopena.work@protonmail.com');
        assert.deepEqual(person.sameAs, ['https://www.linkedin.com/in/gonzalopenapaez/', 'https://github.com/Gyrefallon']);
        assert.deepEqual(person.knowsLanguage, ['es', 'en']);
        assert.deepEqual(person.knowsAbout, ['AI Agents', 'WhatsApp Chatbots', 'n8n', 'Backend Development', 'C#', '.NET', 'Oracle PL/SQL', 'Azure']);
        const location = siteProfile.location[language].trim();
        assert.deepEqual(person.homeLocation, location ? { '@type': 'Place', name: location } : undefined);
        assert.ok(person['@id']);
        assert.deepEqual(service.provider, { '@id': person['@id'] });
        assert.ok(service.name?.trim());
        assert.equal(service.url, routes.home[language]);
        const services = page.match(/<section[^>]*id="services"[\s\S]*?<\/section>/)?.[0] ?? '';
        const serviceNames = [...services.matchAll(/<h3[^>]*>([^<]+)<\/h3>/g)].map(([, title]) => title.trim());
        assert.equal(serviceNames.length, 4);
        assert.deepEqual(service.serviceType, serviceNames);
        assert.equal(website.name, name);
        assert.equal(website.url, routes.home[language]);
        assert.equal(website.inLanguage, language);
        localized.push([person.jobTitle, service.name]);
      }
      for (const index of [0, 1]) assert.notEqual(localized[0][index], localized[1][index]);
    });

    test('JSON-LD on the profile pages identifies the same person at the profile route', () => {
      for (const [language, page] of Object.entries({ es: pages.profileEs, en: pages.profileEn })) {
        const { jsonLd } = readHead(page);
        assert.equal(jsonLd.length, 1);
        const data = JSON.parse(jsonLd[0]);
        assert.deepEqual(data['@graph'].map((entry) => entry['@type']).sort(), ['Person', 'WebSite']);
        const graph = Object.fromEntries(data['@graph'].map((entry) => [entry['@type'], entry]));
        const { Person: person, WebSite: website } = graph;
        assert.equal(person.name, name);
        assert.deepEqual(person.alternateName, siteProfile.alternateName);
        assert.equal(person.description, expected.home[language].personDescription);
        assert.equal(person.url, routes.profile[language]);
        assert.match(person.jobTitle, /backend \.NET/i);
        const location = siteProfile.location[language].trim();
        assert.deepEqual(person.homeLocation, { '@type': 'Place', name: location });
        assert.equal(website.url, routes.profile[language]);
        assert.equal(website.inLanguage, language);
      }
    });

    test('the home hero offers a visible link to the recruiter profile', () => {
      for (const [language, page] of Object.entries({ es: pages.es, en: pages.en })) {
        const section = opening(page);
        const link = [...section.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/g)]
          .find(([tag]) => tag.includes(expected.home[language].recruiter));
        assert.ok(link, `Missing recruiter link in ${language} hero`);
        assert.equal(attributes(link[0]).href, `${base}${paths.profile[language]}`);
      }
    });

    test('the profile pages carry recruiter copy and separate professional tools from personal projects', () => {
      for (const [language, page] of Object.entries({ es: pages.profileEs, en: pages.profileEn })) {
        const section = profileOpening(page);
        assert.ok(section.includes(expected.profile[language].h1), 'Profile H1 must name the role');
        assert.ok(section.includes(expected.profile[language].intro), 'Profile intro must be present');
        assert.ok(page.includes(expected.profile[language].servicesLink), 'Missing services cross-link');
        assert.match(page, /https:\/\/www\.linkedin\.com\/in\/gonzalopenapaez\//);
        assert.match(page, /https:\/\/github\.com\/Gyrefallon/);
        assert.match(page, /id="experience"/);
        for (const role of ['AFP Capital', 'Santander Cloud', 'Actiobiz']) assert.ok(page.includes(role), role);
        const professional = toolsBlock(page, 'professional');
        const personal = toolsBlock(page, 'personal');
        for (const tool of personalTools) {
          assert.ok(personal.includes(tool), `${language}: personal tools must list ${tool}`);
          assert.ok(!professional.includes(tool), `${language}: ${tool} is not professional experience`);
        }
        for (const tool of ['Oracle PL/SQL', 'C#', 'Azure Data Factory']) {
          assert.ok(professional.includes(tool), `${language}: professional tools must list ${tool}`);
        }
        assert.ok(!/<a[^>]+href="[^"]*\.pdf"/i.test(page), 'CV button must stay hidden while the PDF is absent');
      }
    });
  });
}
