// The design rules have to hold on every page and on the root deployment, not
// only on the two home pages the other suite reads. This suite builds with the
// worker base and checks all four documents.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const files = ['index.html', 'en/index.html', 'sobre-mi/index.html', 'en/about/index.html'];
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

test('S2, S3, S5: the profile pages drop the same tells as the home pages', () => {
  for (const [index, file] of files.entries()) {
    const markup = pages[index]
      .replace(/<script[\s\S]*?<\/script>/g, '')
      .replace(/<style[\s\S]*?<\/style>/g, '');
    assert.doesNotMatch(markup, /·|→/, `${file}: no middot and no glued arrow`);
    assert.doesNotMatch(markup, /\btext-eyebrow\b|uppercase tracking/, `${file}: no tracked-capital label`);
    assert.doesNotMatch(markup, /\brounded-(?:2xl|3xl|4xl)\b|\bshadow-(?:card|float)\b|\bhero-glow\b|size-2[^"]*rounded-full/, `${file}: no card, wide shadow or status dot`);
    assert.doesNotMatch(markup.replace(/<[^>]+>/g, ' '), /[–—]/, `${file}: no en or em dash in copy`);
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

test('S5: every dated role reads a or to, in both locales and on both pages', () => {
  for (const [index, file] of files.entries()) {
    const text = pages[index].replace(/<[^>]+>/g, ' ');
    const ranges = text.match(/(?:Abr|Apr|Jul|May)(?:\s\d{4})?\s(?:a|to)\s(?:Sep|Mar|Jul)\s\d{4}/g) ?? [];
    assert.equal(ranges.length, 3, `${file}: three dated roles`);
  }
});
