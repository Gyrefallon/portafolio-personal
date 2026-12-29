import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const base = '/portafolio-personal/';
const pagesSite = 'https://gyrefallon.github.io';
const rootSite = 'https://gyrefallon-portfolio.gonzalo-2800.workers.dev';
let es, en, css;
before(() => {
  const build = spawnSync('npm', ['run', 'build'], {
    encoding: 'utf8', env: { ...process.env, SITE_BASE: base, SITE_URL: pagesSite, PUBLIC_CONTACT_ENDPOINT: 'https://contact.test/', PUBLIC_TURNSTILE_SITE_KEY: '' }
  });
  assert.equal(build.status, 0, `Build failed:\n${build.stdout}\n${build.stderr}`);
  es = readFileSync('dist/index.html', 'utf8');
  en = readFileSync('dist/en/index.html', 'utf8');
  const cssFile = readdirSync('dist/_astro').find((file) => file.endsWith('.css'));
  css = readFileSync(`dist/_astro/${cssFile}`, 'utf8');
});

for (const [language, html] of [['es', () => es], ['en', () => en]]) {
  test(`${language}: accessible document and navigation`, () => {
    const page = html();
    assert.match(page, new RegExp(`<html[^>]+lang="${language}"`));
    assert.match(page, /<title>[^<]+<\/title>/);
    assert.match(page, /<meta name="description" content="[^"]+"/);
    assert.match(page, /<main[^>]+id="main"/);
    assert.match(page, /href="#main"/);
    assert.match(page, /<nav[^>]+aria-label=/);
    for (const anchor of ['services', 'projects', 'experience', 'contact']) {
      assert.match(page, new RegExp(`id="${anchor}"`));
      assert.match(page, new RegExp(`href="#${anchor}"`));
    }
    assert.match(page, /href="\/portafolio-personal\/"[^>]*hreflang="es"/);
    assert.match(page, /href="\/portafolio-personal\/en\/"[^>]*hreflang="en"/);
    assert.match(page, /href="https:\/\/gyrefallon\.github\.io\/portafolio-personal\//);
    assert.match(page, /aria-current="page"/);
  });
  test(`${language}: factual portfolio and working contact links`, () => {
    const page = html();
    for (const phrase of ['Gonzalo Peña Páez', 'AFP Capital', 'Santander Cloud', 'Actiobiz', 'Oracle', 'Data Factory', 'Databricks', 'Angular', 'INACAP']) {
      assert.ok(page.includes(phrase), `Missing ${phrase}`);
    }
    assert.match(page, /mailto:gonzalopena\.work@protonmail\.com/);
    assert.match(page, /https:\/\/www\.linkedin\.com\/in\/gonzalopenapaez\//);
    assert.match(page, /https:\/\/github\.com\/Gyrefallon/);
    assert.doesNotMatch(page, /<iframe\b|href="tel:|href="[^"]*\.pdf/i);
    for (const fact of ['VB.NET', 'C#', 'Jenkins', 'MySQL', 'TypeScript', '2026', '2024', '2023']) {
      assert.ok(page.includes(fact), `Missing ${fact}`);
    }
  });
}

for (const [language, html, title, projectLink, contactLink, lead] of [
  ['es', () => es, 'Agentes de IA, integraciones y software a medida', 'Ver casos', 'Hablemos de tu proyecto', 'Para equipos de soporte y negocios que responden siempre las mismas consultas o copian datos de una herramienta a otra. Automatizo ese trabajo para que respondan antes y con menos errores.'],
  ['en', () => en, 'AI agents, integrations and custom software', 'See examples', 'Let’s talk about your project', 'For support teams and businesses that keep answering the same questions or copying data between tools. I automate that work so your team replies sooner with fewer mistakes.']
]) {
  const opening = () => {
    const section = html().match(/<section[^>]*data-section="opening"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section, 'Missing opening section');
    return section;
  };
  test(`${language}: opening names the offer`, () => assert.ok(opening().includes(title)));
  test(`${language}: opening names the audience and what changes for them`, () => {
    assert.ok(opening().includes(lead), 'Hero lead must state the audience and the outcome');
  });
  test(`${language}: opening links directly to the project`, () => {
    const anchor = opening().match(/<a[^>]*href="#projects"[\s\S]*?<\/a>/)?.[0];
    assert.ok(anchor, 'Missing project link');
    assert.ok(anchor.includes(projectLink), 'Project link must name the project view');
  });
  test(`${language}: opening retains the contact action`, () => {
    const anchor = opening().match(/<a[^>]*href="#contact"[\s\S]*?<\/a>/)?.[0];
    assert.ok(anchor, 'Missing contact action');
    assert.ok(anchor.includes(contactLink), 'Contact action must keep its label');
  });
}

test('the bilingual About section follows the existing animated hero, precedes services, and keeps job-seeking on the profile page', () => {
  for (const [page, heading, scopePhrase, freelanceAvailability, jobSeekingPhrase] of [
    [es, 'Sobre mí', 'en cualquier ubicación.', 'Disponible para proyectos freelance', 'Abierto a empleo'],
    [en, 'About', 'businesses worldwide.', 'Available for freelance projects', 'Open to employment']
  ]) {
    assert.match(page, /data-chat-demo/);
    const about = page.match(/<section[^>]*id="about"[\s\S]*?<\/section>/)?.[0] ?? '';
    assert.match(about, new RegExp(`<h2[^>]*>${heading}</h2>`));
    for (const phrase of ['Socius', 'Oracle PL/SQL', scopePhrase]) assert.ok(about.includes(phrase), phrase);
    assert.ok(page.includes(freelanceAvailability), freelanceAvailability);
    assert.ok(!page.includes(jobSeekingPhrase), `Home page should not mix job-seeking copy: ${jobSeekingPhrase}`);
    assert.doesNotMatch(page, /barcelona/i, 'Site copy must remain international without Barcelona references');
    assert.ok(page.indexOf('data-chat-demo') < page.indexOf('id="about"'));
    assert.ok(page.indexOf('id="about"') < page.indexOf('id="services"'));
  }
});

test('Spanish sales and contact copy uses neutral forms', () => {
  for (const phrase of [
    '¿Qué necesitas resolver?',
    'cómo lo resuelves hoy',
    'qué herramientas utilizas y qué quieres mejorar',
    'Cuéntame qué quieres resolver.',
    'Si lo prefieres, puedes escribirme',
    'el resultado que buscas',
    'Sin JavaScript, escríbeme directamente a',
    'usa la dirección de correo indicada arriba'
  ]) {
    assert.ok(es.includes(phrase), `Missing neutral Spanish copy: ${phrase}`);
  }
});

test('the real project and reference architecture are clearly distinguished', () => {
  for (const [page, phrases] of [
    [es, ['Proyecto de cliente, confidencial', 'Plataforma de fidelización y referidos', 'puntos', 'campañas', 'plataforma de ventas', 'Arquitectura de referencia, automatización e IA']],
    [en, ['Client project, confidential', 'Loyalty and referral platform', 'points', 'campaigns', 'sales platform', 'Reference architecture, automation and AI']]
  ]) {
    const project = page.match(/<section[^>]+id="projects"[\s\S]*?<\/section>/)?.[0] ?? '';
    assert.match(project, /proposal-paper-dark/);
    assert.equal([...project.matchAll(/<article\b/g)].length, 2);
    for (const phrase of phrases) assert.ok(project.includes(phrase), phrase);
    assert.doesNotMatch(project, /No se incluyen capturas|No screenshots/);
  }
});

test('assets and internal page links respect the GitHub Pages base', () => {
  for (const page of [es, en]) {
    for (const [, url] of page.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      assert.ok(url.startsWith(base), `Not base-aware: ${url}`);
    }
    assert.ok(page.includes('<style>') || /href="\/portafolio-personal\/_astro\/[^"]+\.css"/.test(page), 'Styles must be inline or base-aware');
  }
});

test('root deployment preserves navigation but points its canonical URLs to Pages', () => {
  const build = spawnSync('npm', ['run', 'build'], {
    encoding: 'utf8', env: { ...process.env, SITE_BASE: '', SITE_URL: rootSite, PUBLIC_CONTACT_ENDPOINT: 'https://contact.test/', PUBLIC_TURNSTILE_SITE_KEY: 'test-key' }
  });
  assert.equal(build.status, 0, `Build failed:\n${build.stdout}\n${build.stderr}`);
  const root = readFileSync('dist/index.html', 'utf8');
  const english = readFileSync('dist/en/index.html', 'utf8');
  assert.match(root, /href="\/"[^>]*hreflang="es"/);
  assert.match(root, /href="\/en\/"[^>]*hreflang="en"/);
  assert.match(root, /rel="canonical" href="https:\/\/gyrefallon\.github\.io\/portafolio-personal\/"/);
  assert.match(english, /rel="canonical" href="https:\/\/gyrefallon\.github\.io\/portafolio-personal\/en\/"/);
  assert.ok(root.includes('<style>') || /href="\/_astro\/[^"]+\.css"/.test(root), 'Styles must be inline or root-relative');
  for (const [page, label] of [[root, 'Enviar mensaje'], [english, 'Send message']]) {
    const form = page.match(/<form(?=[^>]*data-contact-form)[\s\S]*?<\/form>/)?.[0] ?? '';
    assert.match(form, /data-endpoint="https:\/\/contact\.test\/"/);
    assert.match(form, /class="cf-turnstile"[^>]+data-sitekey="test-key"/);
    assert.match(form, new RegExp(`<button[^>]*type="submit"[^>]*>${label}</button>`));
    assert.equal([...form.matchAll(/<a[^>]*href="mailto:/g)].length, 1, 'only the noscript link is rendered before failure');
  }
});

for (const [language, html, expected] of [
  ['es', () => es, {
    labels: ['Nombre', 'Correo', 'Mensaje'],
    submit: 'Preparar correo',
    privacy: 'Uso los datos de contacto para responder a tu consulta.',
    errors: [
      'Escribe tu nombre.',
      'El nombre necesita al menos 2 caracteres.',
      'El nombre no puede superar los 80 caracteres.',
      'Escribe tu correo.',
      'Revisa el correo: falta el @ o el dominio.',
      'Escribe un mensaje.',
      'Cuéntame un poco más: al menos 20 caracteres.',
      'El mensaje no puede superar los 2000 caracteres.'
    ]
  }],
  ['en', () => en, {
    labels: ['Name', 'Email', 'Message'],
    submit: 'Draft email',
    privacy: 'I use your contact details to respond to your inquiry.',
    errors: [
      'Enter your name.',
      'Your name needs at least 2 characters.',
      'Your name cannot exceed 80 characters.',
      'Enter your email address.',
      'Check the email: it is missing the @ or the domain.',
      'Enter a message.',
      'Tell me a little more: at least 20 characters.',
      'Your message cannot exceed 2000 characters.'
    ]
  }]
]) {
  const form = () => {
    const match = html().match(/<form[^>]*>[\s\S]*?<\/form>/);
    assert.ok(match, `${language}: missing contact form`);
    return match[0];
  };

  test(`${language}: contact form is labelled and wired for validation`, () => {
    const markup = form();
    assert.match(markup, /novalidate/);
    assert.match(markup, /data-contact-form/);
    assert.match(markup, new RegExp(`<label[^>]*for="contact-name"[^>]*>${expected.labels[0]}</label>`));
    assert.match(markup, new RegExp(`<label[^>]*for="contact-email"[^>]*>${expected.labels[1]}</label>`));
    assert.match(markup, new RegExp(`<label[^>]*for="contact-message"[^>]*>${expected.labels[2]}</label>`));
    assert.match(markup, /id="contact-name"[^>]*name="name"[^>]*autocomplete="name"[^>]*required/);
    assert.match(markup, /id="contact-email"[^>]*name="email"[^>]*type="email"[^>]*inputmode="email"[^>]*autocomplete="email"[^>]*required/);
    assert.match(markup, /id="contact-message"[^>]*name="message"[^>]*required/);
    for (const field of ['name', 'email', 'message']) {
      assert.match(markup, new RegExp(`id="contact-${field}"[^>]*aria-describedby="[^"]*contact-${field}-error`));
      assert.match(markup, new RegExp(`id="contact-${field}-error"`));
    }
    assert.match(markup, /id="contact-status"[^>]*role="status"[^>]*aria-live="polite"/);
    assert.match(markup, /aria-hidden="true"[\s\S]*name="b7f3a2"/);
    assert.match(markup, /name="b7f3a2"[^>]*tabindex="-1"[^>]*autocomplete="off"/);
    assert.doesNotMatch(markup, /name="company"/, 'honeypot must not use the autofill-prone company name');
    assert.match(markup, new RegExp(`<button[^>]*type="submit"[^>]*>${expected.submit}</button>`));
  });

  test(`${language}: contact form offers honest fallback copy and localized errors`, () => {
    const markup = form();
    assert.match(markup, /href="mailto:gonzalopena\.work@protonmail\.com"/);
    assert.ok(markup.includes(expected.privacy), 'Missing privacy note');
    for (const message of expected.errors) assert.ok(markup.includes(message), `Missing error message: ${message}`);
    assert.match(markup, /data-endpoint(?:="")?(?=\s|>)/);
    assert.doesNotMatch(markup, /cf-turnstile|challenges\.cloudflare\.com/, 'Turnstile must not load without a site key');
  });
}

test('section navigation fits narrow screens without swipe-only access', () => {
  for (const page of [es, en]) {
    const header = page.match(/<header[^>]*>[\s\S]*?<\/header>/)?.[0];
    const nav = [...(header ?? '').matchAll(/<nav[^>]*>[\s\S]*?<\/nav>/g)]
      .map(([markup]) => markup)
      .find((markup) => markup.includes('href="#services"'));
    assert.ok(nav, 'Missing section navigation');
    assert.match(nav, /flex-wrap/);
    assert.doesNotMatch(nav, /overflow-x-auto/);
    const links = [...nav.matchAll(/<a href="#([^"]+)"[^>]+class="([^"]+)"/g)];
    assert.deepEqual(links.map(([, anchor]) => anchor), ['services', 'projects', 'experience', 'contact']);
    for (const [, , classes] of links) assert.match(classes, /\bmin-h-11\b/);
  }
});

test('the sales sections are ordered and carry no numbered label above a heading', () => {
  for (const page of [es, en]) {
    assert.doesNotMatch(page, /data-technology-stack|animate-(?:ping|marquee)/);
    assert.deepEqual([...page.matchAll(/\((0[1-5])\)/g)].map((m) => m[1]), []);
    const offsets = ['services', 'projects', 'experience', 'process', 'faq', 'contact'].map((id) => page.indexOf(`id="${id}"`));
    assert.ok(offsets.every((offset, index) => offset > (offsets[index - 1] ?? 0)));
    assert.match(page, /<aside[^>]*>[\s\S]*?href="#contact"/);
  }
});

test('the home page includes an accessible native FAQ accordion and links to every service and case study', () => {
  for (const [page, serviceLinks, caseHref] of [
    [
      es,
      [
        '/portafolio-personal/servicios/agentes-ia/',
        '/portafolio-personal/servicios/chatbots-whatsapp/',
        '/portafolio-personal/servicios/automatizacion-n8n/',
        '/portafolio-personal/servicios/software-a-medida/'
      ],
      '/portafolio-personal/proyectos/plataforma-fidelizacion/'
    ],
    [
      en,
      [
        '/portafolio-personal/en/services/ai-agents/',
        '/portafolio-personal/en/services/whatsapp-chatbots/',
        '/portafolio-personal/en/services/n8n-automation/',
        '/portafolio-personal/en/services/custom-software/'
      ],
      '/portafolio-personal/en/projects/loyalty-platform/'
    ]
  ]) {
    const faq = page.match(/<section[^>]+id="faq"[\s\S]*?<\/section>/)?.[0] ?? '';
    assert.equal([...faq.matchAll(/<details\b/g)].length, 5);
    assert.equal([...faq.matchAll(/<summary\b/g)].length, 5);
    for (const [summary] of faq.matchAll(/<summary\b[^>]*>[\s\S]*?<\/summary>/gi)) {
      assert.doesNotMatch(summary, /<h[1-6]\b/i);
    }
    const services = page.match(/<section[^>]+id="services"[\s\S]*?<\/section>/)?.[0] ?? '';
    for (const href of serviceLinks) assert.ok(services.includes(`href="${href}"`), `Missing service page link: ${href}`);
    const projects = page.match(/<section[^>]+id="projects"[\s\S]*?<\/section>/)?.[0] ?? '';
    assert.ok(projects.includes(`href="${caseHref}"`), `Missing case study link: ${caseHref}`);
  }
});

for (const [locale, page, labels] of [
  ['es', () => es, ['Agentes de IA', 'Chatbots para WhatsApp', 'Integraciones con n8n', 'Software a medida', 'Otro flujo habitual: de consulta web a CRM y borrador listo', 'Cómo trabajamos', 'Ver casos']],
  ['en', () => en, ['AI agents', 'WhatsApp chatbots', 'n8n integrations', 'Custom software', 'Another common flow: from web inquiry to CRM and ready draft', 'How we work together', 'See examples']]
]) {
  test(`${locale}: four freelance offers are separately explained in the services section`, () => {
    const services = page().match(/<section[^>]+id="services"[\s\S]*?<\/section>/)?.[0] ?? '';
    assert.equal([...services.matchAll(/<h3[^>]*>/g)].length, 4);
    for (const label of labels.slice(0, 4)) assert.ok(services.includes(`>${label}</h3>`), label);
  });

  test(`${locale}: the services section leads with one offer instead of equal cards`, () => {
    const services = page().match(/<section[^>]+id="services"[\s\S]*?<\/section>/)?.[0] ?? '';
    const featured = services.match(/<article[^>]*data-service="featured"[\s\S]*?<\/article>/)?.[0] ?? '';
    assert.ok(featured.includes(`>${labels[0]}</h3>`), 'The featured offer must be the AI agent service');
    const compact = services.match(/<ul[^>]*data-service-list[\s\S]*?<\/ul>/)?.[0] ?? '';
    const rows = [...compact.matchAll(/<li[^>]*data-service="compact"[\s\S]*?<\/li>/g)].map(([row]) => row);
    assert.equal(rows.length, 3, 'The remaining offers must be a compact list');
    rows.forEach((row, index) => assert.ok(row.includes(`>${labels[index + 1]}</h3>`), labels[index + 1]));
    assert.ok(services.indexOf('data-service="featured"') < services.indexOf('data-service="compact"'), 'The featured offer must come first');
  });

  test(`${locale}: the hero links to projects and services has an accessible CRM example`, () => {
    const hero = page().match(/<section[^>]*data-section="opening"[\s\S]*?<\/section>/)?.[0] ?? '';
    const services = page().match(/<section[^>]+id="services"[\s\S]*?<\/section>/)?.[0] ?? '';
    const example = services.match(/<figure[^>]*>[\s\S]*?<\/figure>/)?.[0] ?? '';
    assert.ok(example.includes(labels[4]), 'Example must be identified explicitly');
    assert.doesNotMatch(example, /<figure[^>]+aria-hidden/);
    assert.equal([...example.matchAll(/<li(?: |>)/g)].length, 3);
    const serviceLink = hero.match(/<a[^>]*href="#projects"[\s\S]*?<\/a>/)?.[0] ?? '';
    assert.ok(serviceLink.includes(labels[6]));
  });

  test(`${locale}: the work process explains how to get started before the form`, () => {
    const process = page().match(/<section[^>]+id="process"[\s\S]*?<\/section>/)?.[0] ?? '';
    assert.ok(process.includes(labels[5]));
    assert.equal([...process.matchAll(/<li(?: |>)/g)].length, 3);
    assert.ok(page().indexOf('id="process"') < page().indexOf('id="contact"'));
  });
}

test('the hero shows a clearly labeled WhatsApp demo, two calls to action and the profile link', () => {
  for (const [page, title, disclaimer, handoff, profileHref] of [
    [es, 'Asistente WhatsApp', 'Ejemplo de automatización', 'se deriva a tu equipo con resumen', '/portafolio-personal/sobre-mi/'],
    [en, 'WhatsApp Assistant', 'Example automation', 'it hands off to your team with context', '/portafolio-personal/en/about/']
  ]) {
    const opening = page.match(/<section[^>]*data-section="opening"[\s\S]*?<\/section>/)?.[0] ?? '';
    const demo = opening.match(/<figure[^>]*>[\s\S]*?<\/figure>/)?.[0] ?? '';
    for (const text of [title, disclaimer, 'n8n', '#4821', handoff]) assert.ok(demo.includes(text), text);
    assert.doesNotMatch(opening, /workflow\.ts|<pre\b/);
    assert.deepEqual(
      [...opening.matchAll(/<a\b[^>]*href="([^"]*)"/g)].map(([, href]) => href).sort(),
      ['#contact', '#projects', profileHref].sort()
    );
  }
});

test('the animated chat has a static bilingual transcript and a progressively enhanced pause button', () => {
  for (const [page, pause, play] of [[es, 'Pausar animación', 'Reproducir animación'], [en, 'Pause animation', 'Play animation']]) {
    const demo = page.match(/<figure[^>]*data-chat-demo[^>]*>[\s\S]*?<\/figure>/)?.[0] ?? '';
    assert.equal([...demo.matchAll(/\bdata-chat-step(?=\s|>)/g)].length, 4);
    assert.equal([...demo.matchAll(/\bdata-chat-progress(?=\s|>)/g)].length, 2);
    assert.match(demo, new RegExp(`<button(?=[^>]*\\bhidden)(?=[^>]*data-chat-toggle)(?=[^>]*data-pause-label="${pause}")(?=[^>]*data-play-label="${play}")[^>]*>`));
    assert.doesNotMatch(demo, /aria-live|role="log"|workflow\.ts/);
    assert.match(demo, /#4821/);
  }
});

test('the hero editor has a short transform-only entrance and respects reduced motion', () => {
  for (const page of [es, en]) assert.match(page, /<figure[^>]+class="[^"]*\bhero-editor\b/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:no-preference\)\{\.hero-editor\{[^}]*transition:transform\s+\.3s\s+var\(--ease-expo\)[^}]*\}@starting-style\{\.hero-editor\{transform:translateY\(\.5rem\)\}/);
});

test('contact renders the initials, hides optional booking and does not duplicate the fallback', () => {
  for (const [page, copy] of [[es, 'Copiar'], [en, 'Copy']]) {
    const contact = page.match(/<section[^>]+id="contact"[\s\S]*?<\/section>/)?.[0] ?? '';
    assert.match(contact, />GP<\//);
    assert.doesNotMatch(contact, /<img\b|cal\.com/);
    assert.match(contact, new RegExp(`<button[^>]+data-copy-email[^>]*>${copy}</button>`));
    assert.match(contact, /data-copy-status[^>]*aria-live="polite"/);
    const form = contact.match(/<form[^>]*>/)?.[0] ?? '';
    assert.doesNotMatch(form, /\breveal\b/);
    assert.equal([...contact.matchAll(/<a[^>]*href="mailto:/g)].length, 2, 'one visible email link and one noscript fallback');
  }
});

test('S12: compiled CSS neutralises animation under prefers-reduced-motion', () => {
  assert.match(css, /@media\s*\(prefers-reduced-motion:reduce\)\{[\s\S]{0,400}?animation-duration:\.01ms!important/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:reduce\)\{[\s\S]{0,400}?animation-iteration-count:1!important/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:no-preference\)\{(?:\.hero-editor\{[^}]*\}@starting-style\{\.hero-editor\{[^}]*\}\})?@supports \(animation-timeline:view\(\)\)\{\.reveal\{animation:linear both reveal-up/);
});

test('S12: focus-visible outline and skip link are preserved', () => {
  assert.match(css, /:focus-visible\{outline:2px solid var\(--color-accent\)/);
  for (const [language, page] of [['es', () => es], ['en', () => en]]) {
    const body = page().slice(page().indexOf('<body'));
    assert.match(body, /^<body[^>]*>\s*<a[^>]*href="#main"/, `${language}: skip link must be the first focusable element`);
  }
});

test('contact form has a safe no-JavaScript fallback and bounded fields', () => {
  for (const [language, page] of [['es', () => es], ['en', () => en]]) {
    const markup = page().match(/<form[^>]*>[\s\S]*?<\/form>/)?.[0];
    assert.ok(markup, `${language}: missing contact form`);
    assert.match(markup, /method="post"/, `${language}: a native submit must never use GET`);
    assert.match(markup, /action="mailto:gonzalopena\.work@protonmail\.com"/, `${language}: native fallback must be mailto`);
    assert.match(markup, /<noscript>[\s\S]*mailto:gonzalopena\.work@protonmail\.com[\s\S]*<\/noscript>/, `${language}: no-JS users need a direct email path`);
    for (const [field, limit] of [['name', 80], ['email', 254], ['message', 2000]]) {
      assert.match(markup, new RegExp(`id="contact-${field}"[^>]*maxlength="${limit}"`), `${language}: ${field} needs maxlength ${limit}`);
    }
  }
});

test('cloudflare headers enforce HSTS for the site and its subdomains', () => {
  const headers = readFileSync('public/_headers', 'utf8');
  assert.match(headers, /Strict-Transport-Security: max-age=31536000; includeSubDomains/);
});
