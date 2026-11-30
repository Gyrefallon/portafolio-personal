import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initCopyEmail } from '../src/lib/copy-email.ts';

const email = 'owner@example.com';
const labels = {
  es: { idle: 'Copiar', copied: 'Copiado', copyFailed: 'Copia la dirección manualmente.' },
  en: { idle: 'Copy', copied: 'Copied', copyFailed: 'Copy the address manually.' }
};

function setup(t, { idle, copied, copyFailed }, clipboard) {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const descriptor = Object.getOwnPropertyDescriptor(globalThis.navigator, 'clipboard');
  Object.defineProperty(globalThis.navigator, 'clipboard', { value: clipboard, configurable: true });
  t.after(() => {
    if (descriptor) Object.defineProperty(globalThis.navigator, 'clipboard', descriptor);
    else delete globalThis.navigator.clipboard;
  });
  const link = { href: `mailto:${email}` };
  const status = { textContent: '' };
  let click;
  const button = {
    hidden: true,
    textContent: idle,
    getAttribute: (name) => name === 'data-copy-email' ? email : null,
    addEventListener(type, listener) { if (type === 'click') click = listener; }
  };
  const nodes = new Map([
    ['[data-copy-email]', button],
    ['[data-copy-status]', status],
    ['a', link]
  ]);
  const root = { querySelector: (selector) => nodes.get(selector) ?? null };
  const wasHidden = button.hidden;
  initCopyEmail(root, { copied, copyFailed });
  return { button, status, link, wasHidden, click: () => click?.() };
}

for (const [language, text] of Object.entries(labels)) {
  test(`${language}: copies the displayed address and restores the feedback after 2500 ms`, async (t) => {
    const writeText = t.mock.fn(async () => {});
    const { button, status, link, wasHidden, click } = setup(t, text, { writeText });
    assert.equal(wasHidden, true);
    assert.equal(button.hidden, false);
    assert.equal(button.textContent, text.idle);
    assert.equal(status.textContent, '');
    await click();
    assert.deepEqual(writeText.mock.calls.map(({ arguments: args }) => args), [[email]]);
    assert.equal(button.textContent, text.copied);
    assert.equal(status.textContent, text.copied);
    assert.equal(link.href, `mailto:${email}`);
    t.mock.timers.tick(2499);
    assert.equal(button.textContent, text.copied);
    assert.equal(status.textContent, text.copied);
    t.mock.timers.tick(1);
    assert.equal(button.textContent, text.idle);
    assert.equal(status.textContent, '');
  });
}

test('clipboard rejection announces manual copy instructions rather than success', async (t) => {
  const writeText = t.mock.fn(async () => { throw new Error('clipboard blocked'); });
  const { button, status, link, click } = setup(t, labels.en, { writeText });
  await click();
  assert.deepEqual(writeText.mock.calls.map(({ arguments: args }) => args), [[email]]);
  assert.equal(button.textContent, labels.en.idle);
  assert.equal(status.textContent, labels.en.copyFailed);
  assert.equal(link.href, `mailto:${email}`);
  t.mock.timers.tick(2499);
  assert.equal(status.textContent, labels.en.copyFailed);
  t.mock.timers.tick(1);
  assert.equal(button.textContent, labels.en.idle);
  assert.equal(status.textContent, '');
});

test('missing Clipboard API gives localized feedback and leaves the mailto link intact', async (t) => {
  const { button, status, link, click } = setup(t, labels.es, undefined);
  await click();
  assert.equal(button.hidden, false);
  assert.equal(button.textContent, labels.es.idle);
  assert.equal(status.textContent, labels.es.copyFailed);
  assert.equal(link.href, `mailto:${email}`);
  t.mock.timers.tick(2500);
  assert.equal(button.textContent, labels.es.idle);
  assert.equal(status.textContent, '');
});
