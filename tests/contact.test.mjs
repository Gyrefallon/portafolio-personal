import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HONEYPOT_FIELD, buildMailto, validateContact } from '../src/lib/contact.ts';
import { initContactForm } from '../src/lib/contact-form.ts';
import worker from '../worker/src/index.ts';

const ORIGIN = 'https://example.com';
const RESEND_URL = 'https://api.resend.com/emails';

function makeEnv(overrides = {}) {
  return {
    CONTACT_EMAIL: 'owner@example.com',
    CONTACT_FROM: 'portfolio@resend.dev',
    RESEND_API_KEY: 're_test_key',
    TURNSTILE_SECRET: 'test-secret',
    ALLOWED_ORIGIN: ORIGIN,
    ...overrides
  };
}

function jsonRequest(body, init = {}) {
  return new Request(`${ORIGIN}/`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: ORIGIN },
    body: JSON.stringify(body),
    ...init
  });
}

const validPayload = {
  name: 'Ana Pérez',
  email: 'ana@example.com',
  message: 'Necesito integrar un sistema de facturación con nuestra plataforma.',
  token: 'turnstile-token',
  [HONEYPOT_FIELD]: ''
};

async function withFetch({ turnstile = { success: true, hostname: 'example.com', action: 'contact' }, resend = { id: 'mail_1' }, resendStatus = 200 } = {}, run) {
  const original = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url, init) => {
    const target = String(url);
    calls.push({ url: target, init });
    if (target.startsWith(RESEND_URL)) {
      return new Response(JSON.stringify(resendStatus < 400 ? resend : { message: 'rejected' }), {
        status: resendStatus,
        headers: { 'content-type': 'application/json' }
      });
    }
    return new Response(JSON.stringify(turnstile), { headers: { 'content-type': 'application/json' } });
  };
  try {
    return await run(calls);
  } finally {
    globalThis.fetch = original;
  }
}

const resendCalls = (calls) => calls.filter((call) => call.url.startsWith(RESEND_URL));

test('validation accepts a complete submission and trims it', () => {
  const result = validateContact({ name: '  Ana   Pérez ', email: ' ana@example.com ', message: '  Necesito integrar un sistema de facturación.  ' });
  assert.equal(result.ok, true);
  assert.deepEqual(result.value, {
    name: 'Ana Pérez',
    email: 'ana@example.com',
    message: 'Necesito integrar un sistema de facturación.'
  });
});

test('validation reports a missing or unusable name', () => {
  assert.equal(validateContact({ email: 'a@b.co', message: 'x'.repeat(30) }).errors.name, 'name_required');
  assert.equal(validateContact({ name: 'A', email: 'a@b.co', message: 'x'.repeat(30) }).errors.name, 'name_short');
  assert.equal(validateContact({ name: 'A'.repeat(81), email: 'a@b.co', message: 'x'.repeat(30) }).errors.name, 'name_long');
});

test('validation rejects malformed email addresses', () => {
  for (const email of ['', 'ana', 'ana@', '@example.com', 'ana@example', 'ana @example.com', 'ana@example.com\nBcc: x@y.co']) {
    assert.equal(validateContact({ name: 'Ana', email, message: 'x'.repeat(30) }).errors.email, email ? 'email_invalid' : 'email_required', email);
  }
});

test('validation reports missing, short and oversized messages', () => {
  assert.equal(validateContact({ name: 'Ana', email: 'a@b.co' }).errors.message, 'message_required');
  assert.equal(validateContact({ name: 'Ana', email: 'a@b.co', message: 'muy corto' }).errors.message, 'message_short');
  assert.equal(validateContact({ name: 'Ana', email: 'a@b.co', message: 'x'.repeat(2001) }).errors.message, 'message_long');
});

test('validation strips line breaks from the name so headers cannot be injected', () => {
  const result = validateContact({ name: 'Ana\r\nBcc: evil@example.com', email: 'ana@example.com', message: 'x'.repeat(30) });
  assert.equal(result.ok, true);
  assert.ok(!result.value.name.includes('\n'));
  assert.ok(!result.value.name.includes('\r'));
});

test('validation strips bidi and format controls from the name', () => {
  const result = validateContact({ name: 'Ana\u202EPérez\u200B', email: 'ana@example.com', message: 'x'.repeat(30) });
  assert.equal(result.ok, true);
  assert.ok(!result.value.name.includes('\u202E'));
  assert.ok(!result.value.name.includes('\u200B'));
});

test('validation treats non-object input as an empty submission', () => {
  for (const input of [null, undefined, 'text', 42, []]) {
    const result = validateContact(input);
    assert.equal(result.ok, false);
    assert.deepEqual(Object.keys(result.errors).sort(), ['email', 'message', 'name']);
  }
});

test('mailto fallback carries the submission without dropping line breaks', () => {
  const link = buildMailto({ name: 'Ana Pérez', email: 'ana@example.com', message: 'Línea uno\nLínea dos' }, 'owner@example.com');
  assert.ok(link.startsWith('mailto:owner@example.com?'));
  const params = new URLSearchParams(link.slice(link.indexOf('?') + 1));
  assert.equal(params.get('subject'), 'Contacto desde el portfolio · Ana Pérez');
  assert.match(params.get('body'), /ana@example\.com/);
  assert.match(params.get('body'), /Línea uno\nLínea dos/);
});

test('mailto encodes spaces as %20 and literal plus signs as %2B', () => {
  const link = buildMailto({ name: 'Ana Pérez', email: 'ana@example.com', message: 'Línea uno\nLínea dos + IVA' }, 'owner@example.com');
  assert.equal(link, 'mailto:owner@example.com?subject=Contacto%20desde%20el%20portfolio%20%C2%B7%20Ana%20P%C3%A9rez&body=L%C3%ADnea%20uno%0AL%C3%ADnea%20dos%20%2B%20IVA%0A%0A%E2%80%94%20Ana%20P%C3%A9rez%0Aana%40example.com');
});

test('mailto uses the supplied Spanish or English subject prefix', () => {
  for (const prefix of ['Mensaje del portfolio', 'Contact from the portfolio']) {
    const url = new URL(buildMailto(validPayload, 'owner@example.com', prefix));
    assert.equal(url.searchParams.get('subject'), `${prefix} · Ana Pérez`);
  }
});

test('mailto sanitizes CR and LF in the prefix and name while preserving the message', () => {
  const value = { name: '\rAna\rPérez\nRuiz\r\n', email: 'ana@example.com', message: 'Primer párrafo\nSegundo párrafo' };
  const url = new URL(buildMailto(value, 'owner@example.com', '\n Contact\rfrom\r\nthe\nportfolio\r'));
  assert.equal(url.searchParams.get('subject'), 'Contact from the portfolio · Ana Pérez Ruiz');
  assert.equal(url.searchParams.get('body'), 'Primer párrafo\nSegundo párrafo\n\n— Ana Pérez Ruiz\nana@example.com');
  const defaultUrl = new URL(buildMailto(value, 'owner@example.com', ' \r\n '));
  assert.equal(defaultUrl.searchParams.get('subject'), 'Contacto desde el portfolio · Ana Pérez Ruiz');
});

const englishFormMessages = {
  to: 'owner@example.com',
  subjectPrefix: 'Contact from the portfolio',
  sending: 'Sending…',
  success: 'Message sent',
  failure: 'Could not send the message.',
  mailtoLabel: 'Email me',
  mailtoHelper: 'Your email app will open with a draft.',
  verificationRequired: 'Complete the verification.',
  errors: { email_invalid: 'Check your email address.' }
};

function stubGlobal(t, name, value) {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, name);
  Object.defineProperty(globalThis, name, { value, configurable: true });
  t.after(() => {
    if (descriptor) Object.defineProperty(globalThis, name, descriptor);
    else delete globalThis[name];
  });
}

function makeContactForm(t, { endpoint = '', turnstileToken } = {}) {
  const status = { textContent: '', children: [], appendChild(link) { this.children.push(link); } };
  const note = { textContent: '' };
  const location = { href: '' };
  const fields = new Map();
  let focused = '';
  for (const name of ['name', 'email', 'message']) {
    fields.set(`[name="${name}"]`, {
      ariaInvalid: '',
      setAttribute(attribute, value) { if (attribute === 'aria-invalid') this.ariaInvalid = value; },
      focus() { focused = name; }
    });
    fields.set(`#contact-${name}-error`, { textContent: '' });
  }
  const button = {
    textContent: endpoint ? 'Send message' : 'Draft email', disabled: false, attributes: new Map(),
    setAttribute(name, value) { this.attributes.set(name, value); },
    removeAttribute(name) { this.attributes.delete(name); }
  };
  let submit;
  const form = {
    dataset: { endpoint },
    querySelector(selector) {
      switch (selector) {
        case '#contact-status': return status;
        case '#contact-form-note': return note;
        case 'button[type="submit"]': return button;
        case '.cf-turnstile': return turnstileToken ? {} : null;
        case '[name="cf-turnstile-response"]': return turnstileToken ?? null;
        default: return fields.get(selector) ?? null;
      }
    },
    addEventListener(type, listener) { if (type === 'submit') submit = listener; },
    reset: t.mock.fn()
  };
  stubGlobal(t, 'FormData', class { get(name) { return validPayload[name] ?? null; } });
  stubGlobal(t, 'window', { location });
  stubGlobal(t, 'document', { createElement: (tagName) => ({ tagName }) });
  initContactForm(form, englishFormMessages);
  return {
    form, status, note, location, button, fields, get focused() { return focused; },
    async submit() {
      const preventDefault = t.mock.fn();
      await submit({ preventDefault });
      assert.equal(preventDefault.mock.callCount(), 1);
    }
  };
}

test('contact form drafts a localized email without submitting when endpoint mode is off', async (t) => {
  const client = makeContactForm(t);
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 502 }));
  await client.submit();
  const draft = new URL(client.location.href);
  assert.equal(draft.protocol, 'mailto:');
  assert.equal(draft.pathname, englishFormMessages.to);
  assert.equal(draft.searchParams.get('subject'), 'Contact from the portfolio · Ana Pérez');
  assert.equal(draft.searchParams.get('body'), `${validPayload.message}\n\n— Ana Pérez\nana@example.com`);
  assert.equal(client.note.textContent, englishFormMessages.mailtoHelper);
  assert.equal(client.status.textContent, '');
  assert.equal(fetch.mock.callCount(), 0);
  assert.equal(client.form.reset.mock.callCount(), 0);
});

test('endpoint failure shows a localized mailto fallback without navigating or clearing the form', async (t) => {
  const endpoint = 'https://example.com/contact';
  const client = makeContactForm(t, { endpoint, turnstileToken: { value: validPayload.token } });
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 502 }));
  await client.submit();
  assert.equal(fetch.mock.callCount(), 1);
  const [url, options] = fetch.mock.calls[0].arguments;
  assert.equal(url, endpoint);
  assert.equal(options.method, 'POST');
  assert.deepEqual(JSON.parse(options.body), validPayload);
  assert.equal(client.status.textContent, `${englishFormMessages.failure} `);
  assert.equal(client.status.children.length, 1);
  const [link] = client.status.children;
  assert.equal(link.tagName, 'a');
  assert.equal(link.textContent, englishFormMessages.mailtoLabel);
  const draft = new URL(link.href);
  assert.equal(draft.protocol, 'mailto:');
  assert.equal(draft.pathname, englishFormMessages.to);
  assert.equal(draft.searchParams.get('subject'), 'Contact from the portfolio · Ana Pérez');
  assert.equal(draft.searchParams.get('body'), `${validPayload.message}\n\n— Ana Pérez\nana@example.com`);
  assert.equal(client.location.href, '');
  assert.equal(client.form.reset.mock.callCount(), 0);
  assert.equal(client.button.disabled, false);
  assert.equal(client.button.attributes.has('aria-busy'), false);
  assert.equal(client.button.textContent, 'Send message');
});

test('endpoint validation still blocks missing verification and displays server field errors', async (t) => {
  const turnstileToken = { value: '' };
  const client = makeContactForm(t, { endpoint: 'https://example.com/contact', turnstileToken });
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ errors: { email: 'email_invalid' } }, { status: 422 }));

  await client.submit();
  assert.equal(fetch.mock.callCount(), 0);
  assert.equal(client.status.textContent, englishFormMessages.verificationRequired);
  assert.equal(client.button.disabled, false);
  assert.equal(client.button.attributes.has('aria-busy'), false);
  assert.equal(client.button.textContent, 'Send message');

  turnstileToken.value = validPayload.token;
  await client.submit();
  assert.equal(fetch.mock.callCount(), 1);
  assert.equal(client.fields.get('#contact-email-error').textContent, englishFormMessages.errors.email_invalid);
  assert.equal(client.fields.get('[name="email"]').ariaInvalid, 'true');
  assert.equal(client.focused, 'email');
  assert.equal(client.status.textContent, '');
  assert.equal(client.status.children.length, 0);
  assert.equal(client.location.href, '');
  assert.equal(client.form.reset.mock.callCount(), 0);
  assert.equal(client.button.disabled, false);
  assert.equal(client.button.attributes.has('aria-busy'), false);
  assert.equal(client.button.textContent, 'Send message');
});

test('worker answers the CORS preflight for the allowed origin', async () => {
  const response = await worker.fetch(new Request(`${ORIGIN}/`, { method: 'OPTIONS', headers: { origin: ORIGIN } }), makeEnv());
  assert.equal(response.status, 204);
  assert.equal(response.headers.get('access-control-allow-origin'), ORIGIN);
  assert.match(response.headers.get('access-control-allow-methods'), /POST/);
});

test('worker rejects other methods and other origins', async () => {
  const get = await worker.fetch(new Request(`${ORIGIN}/`, { headers: { origin: ORIGIN } }), makeEnv());
  assert.equal(get.status, 405);
  assert.equal(get.headers.get('allow'), 'POST');

  const foreign = await worker.fetch(jsonRequest(validPayload, { headers: { 'content-type': 'application/json', origin: 'https://evil.example' } }), makeEnv());
  assert.equal(foreign.status, 403);
});

test('worker rejects non-JSON and oversized bodies before validation', async () => {
  const plain = await worker.fetch(
    new Request(`${ORIGIN}/`, { method: 'POST', headers: { 'content-type': 'text/plain', origin: ORIGIN }, body: 'name=ana' }),
    makeEnv()
  );
  assert.equal(plain.status, 415);

  const huge = await worker.fetch(jsonRequest({ ...validPayload, message: 'x'.repeat(20_000) }), makeEnv());
  assert.equal(huge.status, 413);
});

test('worker reports field errors without sending mail', async () => {
  await withFetch({}, async (calls) => {
    const response = await worker.fetch(jsonRequest({ ...validPayload, email: 'not-an-email' }), makeEnv());
    assert.equal(response.status, 422);
    const body = await response.json();
    assert.equal(body.errors.email, 'email_invalid');
    assert.equal(resendCalls(calls).length, 0);
  });
});

test('worker silently accepts a filled honeypot without sending mail', async () => {
  await withFetch({}, async (calls) => {
    const response = await worker.fetch(jsonRequest({ ...validPayload, [HONEYPOT_FIELD]: 'spam-bot' }), makeEnv());
    assert.equal(response.status, 200);
    assert.equal(resendCalls(calls).length, 0);
    assert.equal(calls.length, 0);
  });
});

test('worker ignores a filled legacy company field instead of swallowing the message', async () => {
  await withFetch({}, async (calls) => {
    const response = await worker.fetch(jsonRequest({ ...validPayload, company: 'Acme SL' }), makeEnv());
    assert.equal(response.status, 200);
    assert.equal(resendCalls(calls).length, 1);
  });
});

test('worker rejects a submission whose Turnstile check fails', async () => {
  await withFetch({ turnstile: { success: false, 'error-codes': ['invalid-input-response'] } }, async (calls) => {
    const response = await worker.fetch(jsonRequest(validPayload), makeEnv());
    assert.equal(response.status, 403);
    assert.deepEqual((await response.json()).codes, ['invalid-input-response']);
    assert.equal(resendCalls(calls).length, 0);
    assert.equal(calls.length, 1);
    assert.match(calls[0].url, /siteverify/);
    assert.match(String(calls[0].init.body), /test-secret/);
  });
});

test('worker sends the message once through Resend when Turnstile passes', async () => {
  await withFetch({}, async (calls) => {
    const response = await worker.fetch(jsonRequest(validPayload), makeEnv());
    assert.equal(response.status, 200);
    assert.equal(resendCalls(calls).length, 1);
    const [mail] = resendCalls(calls);
    assert.equal(mail.init.headers.authorization, 'Bearer re_test_key');
    assert.match(mail.init.headers['idempotency-key'], /^[a-f0-9]{64}$/);
    const body = JSON.parse(mail.init.body);
    assert.equal(body.to, 'owner@example.com');
    assert.equal(body.from, 'portfolio@resend.dev');
    assert.equal(body.reply_to, 'ana@example.com');
    assert.match(body.subject, /Ana Pérez/);
    assert.match(body.text, /sistema de facturación/);
    assert.ok(!body.text.includes('turnstile-token'));
  });
});

test('worker sends a stable idempotency key for the same submission', async () => {
  await withFetch({}, async (calls) => {
    await worker.fetch(jsonRequest(validPayload), makeEnv());
    await worker.fetch(jsonRequest(validPayload), makeEnv());
    const keys = resendCalls(calls).map((call) => call.init.headers['idempotency-key']);
    assert.equal(keys.length, 2);
    assert.match(keys[0], /^[a-f0-9]{64}$/);
    assert.equal(keys[0], keys[1]);
  });
});

test('worker reports a delivery failure instead of a false success', async () => {
  await withFetch({ resendStatus: 422 }, async () => {
    const response = await worker.fetch(jsonRequest(validPayload), makeEnv());
    assert.equal(response.status, 502);
    assert.notEqual((await response.json()).ok, true);
  });
});

test('worker refuses to run without the required configuration', async () => {
  for (const missing of ['CONTACT_EMAIL', 'CONTACT_FROM', 'RESEND_API_KEY', 'TURNSTILE_SECRET', 'ALLOWED_ORIGIN']) {
    const response = await worker.fetch(jsonRequest(validPayload), makeEnv({ [missing]: '' }));
    assert.equal(response.status, 500, missing);
  }
});

test('worker cancels a streamed body that exceeds the size limit', async () => {
  let cancelled = false;
  let closed = false;
  const chunk = new TextEncoder().encode('x'.repeat(4096));
  const body = new ReadableStream({
    start(controller) {
      controller.enqueue(chunk);
      controller.enqueue(chunk);
      controller.enqueue(chunk);
      controller.enqueue(chunk);
      controller.enqueue(chunk);
      // Keep the source open briefly so cancellation is observable, then close
      // so an unbounded reader can still finish instead of hanging the test.
      setTimeout(() => {
        if (closed) return;
        closed = true;
        controller.close();
      }, 50);
    },
    cancel() {
      cancelled = true;
      closed = true;
    }
  });
  const request = new Request(`${ORIGIN}/`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: ORIGIN },
    body,
    duplex: 'half'
  });
  const response = await worker.fetch(request, makeEnv());
  assert.equal(response.status, 413);
  assert.equal(cancelled, true, 'the worker must cancel the stream at the limit');
});

test('worker rejects a Turnstile token bound to another action or hostname', async () => {
  for (const turnstile of [
    { success: true, hostname: 'example.com', action: 'other' },
    { success: true, hostname: 'evil.example', action: 'contact' }
  ]) {
    await withFetch({ turnstile }, async (calls) => {
      const response = await worker.fetch(jsonRequest(validPayload), makeEnv());
      assert.equal(response.status, 403, JSON.stringify(turnstile));
      assert.equal(resendCalls(calls).length, 0, JSON.stringify(turnstile));
    });
  }
});

test('worker accepts a maximum-length multibyte message under the 16 KiB cap', async () => {
  await withFetch({}, async (calls) => {
    const message = '漢'.repeat(2000);
    const response = await worker.fetch(jsonRequest({ ...validPayload, message, token: 't'.repeat(3000) }), makeEnv());
    assert.equal(response.status, 200);
    assert.equal(resendCalls(calls).length, 1);
  });
});
