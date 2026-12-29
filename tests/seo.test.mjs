import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteProfile } from '../src/content/portfolio.ts';
import { pagePaths, serviceKeys } from '../src/lib/publication.mjs';

const project = fileURLToPath(new URL('../', import.meta.url));
const pagesSite = 'https://gyrefallon.github.io';
const cloudflareSite = 'https://gyrefallon-portfolio.gonzalo-2800.workers.dev';
const name = 'Gonzalo Peña Páez';
const locales = { es: 'es_ES', en: 'en_US' };
const ogFile = { es: 'og-image.png', en: 'og-image-en.png' };

const routes = Object.fromEntries(
  Object.entries(pagePaths).map(([key, pair]) => [
    key,
    {
      es: `${pagesSite}/portafolio-personal/${pair.es}`,
      en: `${pagesSite}/portafolio-personal/${pair.en}`
    }
  ])
);

const expected = {
  home: {
    es: {
      title: 'Automatización con IA, WhatsApp y n8n | Gonzalo Peña Páez',
      description: 'Agentes de IA, chatbots para WhatsApp, integraciones con n8n y software a medida en remoto. Automatiza tareas y responde más rápido.',
      recruiter: '¿Eres reclutador? Ver mi perfil',
      personDescription: 'Desarrollador backend .NET con más de tres años en .NET/C#, Azure y Oracle PL/SQL en Socius. También realiza proyectos freelance internacionales de IA, automatización e integraciones. Español nativo, inglés C1.'
    },
    en: {
      title: 'AI Agents, WhatsApp and n8n Automation | Gonzalo Peña Páez',
      description: 'Remote freelance AI agents, WhatsApp chatbots, n8n integrations and custom software. Cut manual work and respond faster to customers.',
      recruiter: 'Recruiter? See my profile',
      personDescription: 'Backend .NET developer with more than three years of .NET/C#, Azure and Oracle PL/SQL at Socius. Also takes international freelance AI, automation and integration projects. Native Spanish, English C1.'
    }
  },
  profile: {
    es: {
      title: 'Gonzalo Peña Páez | Desarrollador backend .NET',
      description: 'Desarrollador backend .NET con +3 años en Socius (C#, Azure, Oracle PL/SQL). Español nativo, inglés C1. Disponible para roles remotos e internacionales.',
      h1: 'Gonzalo Peña Páez, desarrollador backend .NET',
      intro: 'Soy desarrollador backend, con más de tres años en .NET/C#, Azure y Oracle PL/SQL en Socius. Español nativo e inglés C1. Busco un puesto como backend .NET en equipos internacionales o en remoto.',
      servicesLink: '¿Buscas un proyecto? Ver servicios'
    },
    en: {
      title: 'Gonzalo Peña Páez | Backend .NET Developer',
      description: 'Backend .NET developer with 3+ years at Socius (C#, Azure, Oracle PL/SQL). Native Spanish, English C1. Open to remote and international roles.',
      h1: 'Gonzalo Peña Páez, backend .NET developer',
      intro: 'I am a backend developer with more than three years of .NET/C#, Azure and Oracle PL/SQL at Socius. Native Spanish and English C1. I am looking for a remote or international backend .NET role.',
      servicesLink: 'Looking for a project? See services'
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

function readBuiltPage(dist, relativePath) {
  const segments = relativePath.split('/').filter(Boolean);
  return readFileSync(join(dist, ...segments, 'index.html'), 'utf8');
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
    let temp, dist, built;
    const indexable = site === pagesSite && base === '/portafolio-personal/';
    const imageFor = (language) => `${site}${base}${ogFile[language]}`;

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
      built = Object.fromEntries(
        Object.entries(pagePaths).map(([key, pair]) => [
          key,
          {
            es: readBuiltPage(dist, pair.es),
            en: readBuiltPage(dist, pair.en)
          }
        ])
      );
    });
    after(() => { if (temp) rmSync(temp, { recursive: true, force: true }); });

    test('every published route has its own canonical, hreflang pair, base-aware links and language switcher', () => {
      for (const [pageKey, pair] of Object.entries(pagePaths)) {
        for (const language of ['es', 'en']) {
          const page = built[pageKey][language];
          const { links, meta } = readHead(page);
          assert.equal(meta.robots, indexable ? undefined : 'noindex, follow', `${pageKey} (${language})`);
          assert.deepEqual(links.filter(({ rel }) => rel === 'canonical'), [{ rel: 'canonical', href: routes[pageKey][language] }], `${pageKey} (${language})`);
          assert.deepEqual(links.filter(({ rel }) => rel === 'alternate'), [
            { rel: 'alternate', hreflang: 'es', href: routes[pageKey].es },
            { rel: 'alternate', hreflang: 'en', href: routes[pageKey].en },
            { rel: 'alternate', hreflang: 'x-default', href: routes[pageKey].es }
          ], `${pageKey} (${language})`);
          assert.deepEqual(links.filter(({ rel }) => rel === 'icon'), [{ rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }]);
          assert.doesNotMatch(page, /example\.com/);
          assert.doesNotMatch(page, /barcelona/i, `Unexpected Barcelona mention on ${pageKey} (${language})`);
          for (const [, url] of page.matchAll(/(?:href|src)="(\/[^"\s]*)"/g)) {
            assert.ok(url.startsWith(base) && !url.includes('//'), `Invalid base URL on ${pageKey}: ${url}`);
            const pathname = url.split('#')[0].split('?')[0];
            if (!pathname || pathname.endsWith('/')) continue;
            assert.ok(existsSync(join(dist, pathname.slice(base.length))), `Missing asset on ${pageKey}: ${url}`);
          }
          for (const [locale, relPath] of [['es', `${base}${pair.es}`], ['en', `${base}${pair.en}`]]) {
            assert.ok([...page.matchAll(/<a\b[^>]*>/g)].some(([tag]) => {
              const link = attributes(tag);
              return link.hreflang === locale && link.href === relPath;
            }), `Missing ${locale} language link on ${pageKey} to ${relPath}`);
          }
        }
      }
      assert.ok(lstatSync(join(dist, 'favicon.svg')).isFile());
    });

    test('only the indexable publication advertises and ships a bilingual sitemap for all 14 URLs', () => {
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
      const pairs = Object.fromEntries(
        Object.values(routes).flatMap((pair) => [
          [pair.es, pair],
          [pair.en, pair]
        ])
      );
      assert.equal(Object.keys(pairs).length, 14);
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

    test('localized social preview PNGs are 1200 × 630 at the deployed asset paths', () => {
      for (const file of Object.values(ogFile)) {
        const png = readFileSync(join(dist, file));
        assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', file);
        assert.equal(png.subarray(12, 16).toString('ascii'), 'IHDR', file);
        assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], file);
      }
    });

    test('home heads have commercial titles, localized social previews and alternates', () => {
      const heads = Object.fromEntries(['es', 'en'].map((language) => [language, readHead(built.home[language])]));
      for (const [language, { title, meta }] of Object.entries(heads)) {
        const other = language === 'es' ? 'en' : 'es';
        assert.equal(title, expected.home[language].title);
        assert.equal(meta.description, expected.home[language].description);
        assert.ok(meta['og:image:alt']?.trim());
        for (const [key, value] of Object.entries({
          'og:type': 'website', 'og:site_name': name, 'og:title': title, 'og:description': meta.description,
          'og:url': routes.home[language], 'og:locale': locales[language], 'og:locale:alternate': locales[other],
          'og:image': imageFor(language), 'og:image:width': '1200', 'og:image:height': '630',
          'twitter:card': 'summary_large_image', 'twitter:title': title, 'twitter:description': meta.description,
          'twitter:image': imageFor(language), 'twitter:image:alt': meta['og:image:alt']
        })) assert.equal(meta[key], value, key);
      }
      assert.notEqual(heads.es.meta['og:image:alt'], heads.en.meta['og:image:alt']);
      assert.notEqual(heads.es.meta['og:image'], heads.en.meta['og:image']);
    });

    test('profile heads carry their own title, description, canonical and localized OG image', () => {
      for (const language of ['es', 'en']) {
        const { title, meta } = readHead(built.profile[language]);
        assert.equal(title, expected.profile[language].title);
        assert.equal(meta.description, expected.profile[language].description);
        assert.equal(meta['og:title'], title);
        assert.equal(meta['og:description'], meta.description);
        assert.equal(meta['og:url'], routes.profile[language]);
        assert.equal(meta['og:image'], imageFor(language));
        assert.equal(meta['og:image:width'], '1200');
        assert.equal(meta['og:image:height'], '630');
        assert.equal(meta['twitter:card'], 'summary_large_image');
        assert.equal(meta['twitter:title'], title);
        assert.equal(meta['twitter:image'], imageFor(language));
        assert.equal(meta['og:type'], 'website');
        assert.equal(meta['og:site_name'], name);
      }
    });

    test('JSON-LD on home pages includes Person, rich ProfessionalService, root WebSite and FAQPage', () => {
      const localized = [];
      for (const language of ['es', 'en']) {
        const page = built.home[language];
        const { jsonLd } = readHead(page);
        assert.equal(jsonLd.length, 1);
        const data = JSON.parse(jsonLd[0]);
        assert.equal(data['@context'], 'https://schema.org');
        assert.deepEqual(data['@graph'].map((entry) => entry['@type']).sort(), ['FAQPage', 'Person', 'ProfessionalService', 'WebSite']);
        const graph = Object.fromEntries(data['@graph'].map((entry) => [entry['@type'], entry]));
        const { Person: person, ProfessionalService: service, WebSite: website, FAQPage: faq } = graph;
        assert.equal(person.name, name);
        assert.deepEqual(person.alternateName, ['Gonzalo Pena Paez', 'Gonzalo Peña Paez']);
        assert.ok(!person.alternateName.includes(person.name));
        assert.equal(person.description, expected.home[language].personDescription);
        assert.match(person.jobTitle, /backend \.NET/i);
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
        assert.equal(service.email, 'mailto:gonzalopena.work@protonmail.com');
        assert.deepEqual(service.availableLanguage, ['es', 'en']);
        assert.deepEqual(service.areaServed, { '@type': 'Place', name: 'Worldwide' });
        assert.equal(service.hasOfferCatalog['@type'], 'OfferCatalog');
        assert.equal(service.hasOfferCatalog.itemListElement.length, 4);
        assert.deepEqual(
          service.hasOfferCatalog.itemListElement.map((offer) => offer.itemOffered.url),
          serviceKeys.map((key) => routes[`service:${key}`][language])
        );
        const services = page.match(/<section[^>]*id="services"[\s\S]*?<\/section>/)?.[0] ?? '';
        const serviceNames = [...services.matchAll(/<h3[^>]*>([^<]+)<\/h3>/g)].map(([, title]) => title.trim());
        assert.equal(serviceNames.length, 4);
        assert.deepEqual(service.serviceType, serviceNames);
        assert.equal(website.name, name);
        assert.equal(website.url, routes.home[language]);
        assert.equal(website.inLanguage, language);
        assert.equal(faq.mainEntity.length, 5);
        localized.push([person.jobTitle, service.name]);
      }
      for (const index of [0, 1]) assert.notEqual(localized[0][index], localized[1][index]);
    });

    test('JSON-LD on profile pages uses ProfilePage and keeps WebSite URL at the locale root', () => {
      for (const language of ['es', 'en']) {
        const { jsonLd } = readHead(built.profile[language]);
        assert.equal(jsonLd.length, 1);
        const data = JSON.parse(jsonLd[0]);
        assert.deepEqual(data['@graph'].map((entry) => entry['@type']).sort(), ['Person', 'ProfilePage', 'WebSite']);
        const graph = Object.fromEntries(data['@graph'].map((entry) => [entry['@type'], entry]));
        const { Person: person, ProfilePage: profilePage, WebSite: website } = graph;
        assert.equal(person.name, name);
        assert.deepEqual(person.alternateName, siteProfile.alternateName);
        assert.equal(person.description, expected.home[language].personDescription);
        assert.equal(person.url, routes.profile[language]);
        assert.match(person.jobTitle, /backend \.NET/i);
        const location = siteProfile.location[language].trim();
        assert.deepEqual(person.homeLocation, location ? { '@type': 'Place', name: location } : undefined);
        assert.equal(profilePage.url, routes.profile[language]);
        assert.deepEqual(profilePage.mainEntity, { '@id': person['@id'] });
        assert.equal(website.url, routes.home[language]);
        assert.equal(website.inLanguage, language);
      }
    });

    test('service pages carry Service, BreadcrumbList and FAQPage schema plus visible breadcrumbs and FAQs', () => {
      for (const key of serviceKeys) {
        const pageKey = `service:${key}`;
        for (const language of ['es', 'en']) {
          const page = built[pageKey][language];
          const { title, meta, jsonLd } = readHead(page);
          assert.ok(title && title.length <= 65, `${pageKey} (${language}) title too long: ${title}`);
          assert.ok(meta.description && meta.description.length <= 165, `${pageKey} (${language}) description too long`);
          assert.equal(meta['og:image'], imageFor(language));
          assert.equal(jsonLd.length, 1);
          const data = JSON.parse(jsonLd[0]);
          assert.deepEqual(
            data['@graph'].map((entry) => entry['@type']).sort(),
            ['BreadcrumbList', 'FAQPage', 'Person', 'Service', 'WebPage', 'WebSite'],
            `${pageKey} (${language})`
          );
          const graph = Object.fromEntries(data['@graph'].map((entry) => [entry['@type'], entry]));
          assert.equal(graph.Service.url, routes[pageKey][language]);
          assert.deepEqual(graph.Service.provider, { '@id': graph.Person['@id'] });
          assert.equal(graph.BreadcrumbList.itemListElement.length, 3);
          assert.equal(graph.BreadcrumbList.itemListElement[2].item, routes[pageKey][language]);
          assert.ok(graph.FAQPage.mainEntity.length >= 3);
          assert.equal(graph.WebSite.url, routes.home[language]);
          assert.match(page, /class="breadcrumb[^"]*"/);
          assert.match(page, /aria-current="page"/);
          assert.ok([...page.matchAll(/<details\b/g)].length >= 3, `${pageKey} (${language}) needs FAQ disclosures`);
        }
      }
    });

    test('case study pages carry BreadcrumbList and WebPage schema without revealing private client data', () => {
      for (const language of ['es', 'en']) {
        const page = built['case:loyalty-platform'][language];
        const { title, meta, jsonLd } = readHead(page);
        assert.ok(title?.trim());
        assert.ok(meta.description?.trim());
        assert.equal(meta['og:image'], imageFor(language));
        const data = JSON.parse(jsonLd[0]);
        assert.deepEqual(
          data['@graph'].map((entry) => entry['@type']).sort(),
          ['BreadcrumbList', 'Person', 'WebPage', 'WebSite']
        );
        const graph = Object.fromEntries(data['@graph'].map((entry) => [entry['@type'], entry]));
        assert.equal(graph.WebPage.url, routes['case:loyalty-platform'][language]);
        assert.equal(graph.BreadcrumbList.itemListElement.length, 3);
        assert.equal(graph.WebSite.url, routes.home[language]);
        assert.match(page, /class="breadcrumb[^"]*"/);
        assert.doesNotMatch(page, /la perla/i, 'Client identity must stay confidential');
      }
    });

    test('the home hero offers a visible link to the recruiter profile', () => {
      for (const language of ['es', 'en']) {
        const section = opening(built.home[language]);
        const link = [...section.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/g)]
          .find(([tag]) => tag.includes(expected.home[language].recruiter));
        assert.ok(link, `Missing recruiter link in ${language} hero`);
        assert.equal(attributes(link[0]).href, `${base}${pagePaths.profile[language]}`);
      }
    });

    test('the profile pages carry recruiter copy and separate professional tools from personal projects', () => {
      for (const language of ['es', 'en']) {
        const page = built.profile[language];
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
