// Design-system rules: the tells Impeccable's slop catalog and Hallmark's
// ceiling forbid. Every assertion reads the built site, so a rule that stops
// holding fails here instead of quietly returning as a card, a grid texture or
// a tracked-capital label.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const base = '/portafolio-personal/';
let es, en, style;

before(() => {
  const build = spawnSync('npm', ['run', 'build'], {
    encoding: 'utf8', env: {
      ...process.env,
      SITE_BASE: base,
      SITE_URL: 'https://gyrefallon.github.io',
      PUBLIC_CONTACT_ENDPOINT: 'https://contact.test/',
      PUBLIC_TURNSTILE_SITE_KEY: ''
    }
  });
  assert.equal(build.status, 0, `Build failed:\n${build.stdout}\n${build.stderr}`);
  es = readFileSync('dist/index.html', 'utf8');
  en = readFileSync('dist/en/index.html', 'utf8');
  style = readdirSync('dist/_astro')
    .filter((file) => file.endsWith('.css'))
    .map((file) => readFileSync(`dist/_astro/${file}`, 'utf8'))
    .join('\n');
});

test('S2: the type system drops the overused face and keeps a real size hierarchy', () => {
  assert.doesNotMatch(style, /font-family:\s*['"]?Inter(?: Variable)?[;,'"]/, 'Inter is on the overused list');
  assert.doesNotMatch(style, /font-family:\s*['"]?(?:Roboto|Fraunces|Geist|Plus Jakarta Sans|Space Grotesk)['"]?[;,]/i);
  assert.match(style, /--font-sans:\s*[^;]*IBM Plex Sans/);
  assert.match(style, /--font-mono:\s*[^;]*IBM Plex Mono/);
  assert.match(style, /font-family:\s*['"]?IBM Plex Sans['"]?[;,]/);
  assert.match(style, /font-family:\s*['"]?IBM Plex Mono['"]?[;,]/);
  assert.match(style, /\.field-control:focus\{[^}]*border-color:var\(--color-accent\)/, 'the field control keeps a focus border');
  assert.match(style, /--text-display:\s*clamp\(/, 'display role must stay a clamped step');
  assert.match(style, /--text-h2:\s*clamp\(/);
  assert.match(style, /--text-h3:\s*1\.3125rem/, 'h3 sits 1.31x above the 16px body');
  assert.doesNotMatch(style, /--text-eyebrow/, 'no tracked-capital label token');
});

test('S3: no decorative grid, halo, sheet radius or wide shadow survives', () => {
  assert.doesNotMatch(style, /bg-dot-grid|hero-glow/);
  assert.doesNotMatch(style, /radial-gradient\(52% 52%/);
  assert.doesNotMatch(style, /--shadow-card|--shadow-float/);
  assert.doesNotMatch(style, /transition:all|transition-property:all/, 'nothing may animate every property');
  for (const page of [es, en]) {
    assert.doesNotMatch(page, /\brounded-4xl\b|\brounded-3xl\b|\bshadow-card\b|\bshadow-float\b|\bbg-dot-grid/, 'no card sheet, wide shadow or grid texture in the markup');
  }
});

test('S2, S5: no eyebrow, no middot meta string, no glued arrow, no status dot', () => {
  const visible = (page) => page.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
  for (const [raw, page] of [[es, visible(es)], [en, visible(en)]]) {
    assert.doesNotMatch(page, /\btext-eyebrow\b|uppercase tracking/);
    assert.doesNotMatch(page, /·/);
    assert.doesNotMatch(page, />[^<]*→/);
    assert.doesNotMatch(page, /size-2[^"]*rounded-full/);
    assert.ok(raw.length > page.length, 'scripts were stripped, not the page');
  }
});

test('S4: one offer leads the services and the other three stay ruled rows', () => {
  for (const [page, lead] of [[es, 'Agentes de IA'], [en, 'AI agents']]) {
    const services = page.match(/<section[^>]+id="services"[\s\S]*?<\/section>/)?.[0] ?? '';
    const rows = [...services.matchAll(/<li data-service="compact"/g)];
    assert.equal(rows.length, 3, 'three compact rows follow the featured offer');
    const firstHeading = services.match(/<h3[^>]*>([^<]+)<\/h3>/)?.[1];
    assert.equal(firstHeading, lead, 'the featured offer comes first');
    assert.doesNotMatch(services, /rounded-(?!xs)|shadow-/, 'the offers are ruled rows, not cards');
  }
});

const rem = 16;
const token = (name) => style.match(new RegExp(`--text-${name}:\\s*([^;}]+)`))?.[1].trim();
const atViewport = (value, vw) => {
  const clamped = value.match(/clamp\(([\d.]+)rem,\s*([\d.]+)vw,\s*([\d.]+)rem\)/);
  return clamped ? Math.min(Math.max(+clamped[1] * rem, (+clamped[2] * vw) / 100), +clamped[3] * rem) : parseFloat(value) * rem;
};

test('S2: every type role stays at least 1.25x apart across the clamp range', () => {
  const body = rem;
  const h3 = atViewport(token('h3'), 0);
  assert.ok(h3 / body >= 1.25, `h3 over body is ${(h3 / body).toFixed(2)}x`);
  for (const vw of [320, 640, 855, 897, 1024, 1280, 1440, 1920, 2560]) {
    const display = atViewport(token('display'), vw);
    const h2 = atViewport(token('h2'), vw);
    assert.ok(display / h2 >= 1.25, `display over h2 is ${(display / h2).toFixed(2)}x at ${vw}px`);
    assert.ok(h2 / h3 >= 1.25, `h2 over h3 is ${(h2 / h3).toFixed(2)}x at ${vw}px`);
  }
});

test('S6: the hero keeps four steps, two checks, two spinners and the pause control', () => {
  const count = (page, needle) => page.split(needle).length - 1;
  const visible = (page) => page.replace(/<script[\s\S]*?<\/script>/g, '');
  for (const page of [es, en]) {
    const markup = visible(page);
    assert.equal(count(markup, 'data-chat-step'), 4);
    assert.equal(count(markup, 'data-chat-progress'), 2);
    assert.equal(count(markup, 'data-chat-check'), 2);
    assert.equal(count(markup, 'data-chat-toggle'), 1);
    const toggle = markup.match(/<button[^>]*data-chat-toggle[^>]*>/)?.[0] ?? '';
    assert.match(toggle, /\shidden\b/);
    assert.match(toggle, /data-pause-label="[^"]+"/);
    assert.match(toggle, /data-play-label="[^"]+"/);
  }
});

test('S5: a date range carries no dash, only a and to', () => {
  const dates = [...readFileSync('src/content/portfolio.ts', 'utf8').matchAll(/date: '([^']+)'/g)].map(([, date]) => date);
  assert.equal(dates.length, 6);
  for (const date of dates) {
    assert.doesNotMatch(date, /[–—-]/, `date range needs no dash: ${date}`);
    assert.match(date, /\s(?:a|to)\s/, `date range reads a or to: ${date}`);
  }
});

test('S5: no dash survives anywhere in the rendered copy', () => {
  for (const page of [es, en]) {
    const text = page
      .replace(/<script[\s\S]*?<\/script>/g, '')
      .replace(/<style[\s\S]*?<\/style>/g, '')
      .replace(/<[^>]+>/g, ' ');
    assert.doesNotMatch(text, /[–—]/, 'an en or em dash reached the copy');
  }
});

test('S2: exactly the five loaded faces are declared and no page renders an unloaded weight', () => {
  const faces = [...style.matchAll(/@font-face\{font-family:([^;]+);[^}]*font-weight:(\d+)/g)]
    .map(([, family, weight]) => `${family.trim()} ${weight}`)
    .sort();
  assert.deepEqual(faces, ['IBM Plex Sans 400', 'IBM Plex Sans 500', 'IBM Plex Sans 600', 'IBM Plex Mono 400', 'IBM Plex Mono 500'].sort());
  const loaded = [400, 500, 600];
  const weightOf = { 'font-medium': 500, 'font-semibold': 600, 'font-bold': 700 };
  for (const page of [es, en]) {
    for (const [tag] of page.matchAll(/<[a-z][^>]*class="[^"]*\bfont-mono\b[^"]*"[^>]*>/g)) {
      const classes = tag.match(/class="([^"]*)"/)[1].split(/\s+/);
      const weight = classes.map((name) => weightOf[name]).find(Boolean) ?? 400;
      assert.ok(loaded.includes(weight), `mono ${weight} is not loaded: ${tag.slice(0, 80)}`);
    }
  }
});

test('S2: the faces live once in fonts.css and no entry page imports fontsource', () => {
  for (const file of ['src/components/Portfolio.astro', 'src/components/Profile.astro']) {
    assert.doesNotMatch(readFileSync(file, 'utf8'), /@fontsource/, `${file} must not import a face directly`);
  }
  const fonts = readFileSync('src/styles/fonts.css', 'utf8');
  assert.equal(fonts.match(/@fontsource\/ibm-plex-sans\/latin-\d00\.css/g).length, 3);
  assert.equal(fonts.match(/@fontsource\/ibm-plex-mono\/latin-\d00\.css/g).length, 2);
  assert.equal(readFileSync('src/styles/global.css', 'utf8').match(/fonts\.css/g).length, 1);
  assert.doesNotMatch(style, /text-transform:|font-variant:\s*small-caps/);
});

test('S3: the field control keeps its focus border and ring', () => {
  const focus = style.match(/\.field-control:focus\{[^}]*\}/)?.[0] ?? '';
  assert.match(focus, /border-color:var\(--color-accent\)/);
  assert.match(focus, /--tw-ring-shadow/);
});
