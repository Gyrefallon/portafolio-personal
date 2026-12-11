import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyContactOrigin, contactConnectOrigin } from '../src/lib/contact-csp.mjs';

const ENDPOINT = 'https://contact.example.com/hook?x=1';
const KEY = 'test-site-key';
const TEMPLATE = "connect-src 'self' https://challenges.cloudflare.com__CONTACT_ORIGIN__;";

test('contactConnectOrigin mirrors the form gate: endpoint and site key are both required', () => {
  assert.equal(contactConnectOrigin({ PUBLIC_CONTACT_ENDPOINT: ENDPOINT, PUBLIC_TURNSTILE_SITE_KEY: KEY }), 'https://contact.example.com');
  assert.equal(contactConnectOrigin({ PUBLIC_CONTACT_ENDPOINT: ENDPOINT }), '');
  assert.equal(contactConnectOrigin({ PUBLIC_TURNSTILE_SITE_KEY: KEY }), '');
  assert.equal(contactConnectOrigin({}), '');
  assert.equal(contactConnectOrigin({ PUBLIC_CONTACT_ENDPOINT: '  ', PUBLIC_TURNSTILE_SITE_KEY: KEY }), '');
});

test('contactConnectOrigin rejects invalid and non-http(s) endpoints', () => {
  for (const bad of ['not a url', 'ftp://contact.example.com/hook', '//contact.example.com/hook']) {
    assert.equal(contactConnectOrigin({ PUBLIC_CONTACT_ENDPOINT: bad, PUBLIC_TURNSTILE_SITE_KEY: KEY }), '', bad);
  }
});

test('contactConnectOrigin normalizes realistic endpoints and rejects CSP-delimiter hosts', () => {
  const K = { PUBLIC_TURNSTILE_SITE_KEY: 'k' };
  assert.equal(contactConnectOrigin({ PUBLIC_CONTACT_ENDPOINT: 'HTTPS://CONTACT.Test/Hook?x=1', ...K }), 'https://contact.test');
  assert.equal(contactConnectOrigin({ PUBLIC_CONTACT_ENDPOINT: '  http://contact.test:8080/hook ', ...K }), 'http://contact.test:8080');
  for (const bad of ['https://contact.test;evil.com/hook', "https://a'b.com/hook", 'https://a b.com/hook', 'https://a,b.com/hook', 'https://a`b.com/hook']) {
    assert.equal(contactConnectOrigin({ PUBLIC_CONTACT_ENDPOINT: bad, ...K }), '', bad);
  }
});

test('applyContactOrigin injects the endpoint origin and never leaves the placeholder', () => {
  const withOrigin = applyContactOrigin(TEMPLATE, { PUBLIC_CONTACT_ENDPOINT: ENDPOINT, PUBLIC_TURNSTILE_SITE_KEY: KEY });
  assert.equal(withOrigin, "connect-src 'self' https://challenges.cloudflare.com https://contact.example.com;");
  assert.ok(!withOrigin.includes('__CONTACT_ORIGIN__'));

  const withoutOrigin = applyContactOrigin(TEMPLATE, { PUBLIC_CONTACT_ENDPOINT: ENDPOINT });
  assert.equal(withoutOrigin, "connect-src 'self' https://challenges.cloudflare.com;");
  assert.ok(!withoutOrigin.includes('__CONTACT_ORIGIN__'));
});

test('applyContactOrigin leaves headers without the placeholder unchanged', () => {
  const plain = "connect-src 'self';";
  assert.equal(applyContactOrigin(plain, { PUBLIC_CONTACT_ENDPOINT: ENDPOINT, PUBLIC_TURNSTILE_SITE_KEY: KEY }), plain);
});
