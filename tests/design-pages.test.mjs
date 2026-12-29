// The design rules have to hold on every published page and on the root
// deployment, not only on the two home pages. This suite builds with the
// worker base and checks all 14 documents.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const files = [
  'index.html',
  'en/index.html',
  'sobre-mi/index.html',
  'en/about/index.html',
  'servicios/agentes-ia/index.html',
  'servicios/chatbots-whatsapp/index.html',
  'servicios/automatizacion-n8n/index.html',
  'servicios/software-a-medida/index.html',
  'en/services/ai-agents/index.html',
  'en/services/whatsapp-chatbots/index.html',
  'en/services/n8n-automation/index.html',
  'en/services/custom-software/index.html',
  'proyectos/plataforma-fidelizacion/index.html',
  'en/projects/loyalty-platform/index.html'
];
const roleFiles = files.slice(0, 4);
let pages, style;

before(() => {
  const build = spawnSync('npm', ['run', 'build'], {
    encoding: 'utf8',
    env: {
      ...process.env,
      SITE_BASE: '',
      SITE_URL: 'https://gyrefallon-portfolio.gonzalo-2800.workers.dev',
      PUBLIC_CONTACT_ENDPOINT: 'https://contact.test/',
      PUBLIC_TURNSTILE_SITE_KEY: ''
    }
  });
  assert.equal(build.status, 0, `Build failed:\n${build.stdout}\n${build.stderr}`);
  pages = files.map((file) => readFileSync(`dist/${file}`, 'utf8'));
  style = readdirSync('dist/_astro')
    .filter((file) => file.endsWith('.css'))
    .map((file) => readFileSync(`dist/_astro/${file}`, 'utf8'))
    .join('\n');
});

test('S2, S3, S5: every published page drops the same design tells as the home pages', () => {
  for (const [index, file] of files.entries()) {
    const markup = pages[index]
      .replace(/<script[\s\S]*?<\/script>/g, '')
      .replace(/<style[\s\S]*?<\/style>/g, '');
    assert.doesNotMatch(markup, /·|→/, `${file}: no middot and no glued arrow`);
    assert.doesNotMatch(markup, /\btext-eyebrow\b|uppercase tracking/, `${file}: no tracked-capital label`);
    assert.doesNotMatch(markup, /\brounded-(?:2xl|3xl|4xl)\b|\bshadow-(?:card|float)\b|\bhero-glow\b|size-2[^"]*rounded-full/, `${file}: no card, wide shadow or status dot`);
    assert.doesNotMatch(markup.replace(/<[^>]+>/g, ' '), /[–—]/, `${file}: no en or em dash in copy`);
    assert.equal([...markup.matchAll(/<h1\b/g)].length, 1, `${file}: exactly one H1`);
    for (const [summary] of markup.matchAll(/<summary\b[^>]*>[\s\S]*?<\/summary>/gi)) {
      assert.doesNotMatch(summary, /<h[1-6]\b/i, `${file}: no heading inside summary`);
    }
    const body = pages[index].slice(pages[index].indexOf('<body'));
    assert.match(body, /^<body[^>]*>\s*<a[^>]*href="#main"/, `${file}: skip link must be first`);
  }
  assert.doesNotMatch(style, /font-family:\s*['"]?Inter(?: Variable)?[;,'"]/);
});

test('S6: the root deployment keeps the hero conversation contract', () => {
  for (const [index, file] of files.entries()) {
    if (index > 1) break;
    const markup = pages[index].replace(/<script[\s\S]*?<\/script>/g, '');
    const count = (needle) => markup.split(needle).length - 1;
    assert.equal(count('data-chat-step'), 4, `${file}: four steps`);
    assert.equal(count('data-chat-progress'), 2, `${file}: two spinners`);
    assert.equal(count('data-chat-check'), 2, `${file}: two checks`);
    assert.equal(count('data-chat-toggle'), 1, `${file}: one pause control`);
  }
});

test('S5: every dated role reads a or to, in both locales and on home and profile pages', () => {
  for (const [index, file] of roleFiles.entries()) {
    const text = pages[index].replace(/<[^>]+>/g, ' ');
    const ranges = text.match(/(?:Abr|Apr|Jul|May)(?:\s\d{4})?\s(?:a|to)\s(?:Sep|Mar|Jul)\s\d{4}/g) ?? [];
    assert.equal(ranges.length, 3, `${file}: three dated roles`);
  }
});
