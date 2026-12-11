// Build-time CSP helper for the contact endpoint origin.
// The form only posts directly when BOTH public variables are configured
// (see Contact.astro), so connect-src must allow the endpoint origin under
// exactly the same gate — never a hardcoded Worker host.

// Origin to allow in `connect-src`, or '' when direct delivery is off,
// the endpoint is not a valid http(s) URL, or the site key is missing.
export function contactConnectOrigin(env = process.env) {
  const endpoint = typeof env.PUBLIC_CONTACT_ENDPOINT === 'string' ? env.PUBLIC_CONTACT_ENDPOINT.trim() : '';
  const siteKey = typeof env.PUBLIC_TURNSTILE_SITE_KEY === 'string' ? env.PUBLIC_TURNSTILE_SITE_KEY.trim() : '';
  if (!endpoint || !siteKey) return '';
  try {
    const url = new URL(endpoint);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return '';
    // WHATWG URL tolerates CSP delimiters (`;`, quotes, backtick, comma) in
    // hostnames; the origin is spliced into a CSP directive, so only accept
    // plain DNS labels / IPs / localhost and fail closed on anything else.
    if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*$/.test(url.hostname)) return '';
    return url.origin;
  } catch {
    return '';
  }
}

// Replace every __CONTACT_ORIGIN__ placeholder in the _headers template with
// ` <origin>` (leading space, matching the template token position) or with
// nothing when no origin is allowed. The placeholder must never ship.
export function applyContactOrigin(headersText, env = process.env) {
  const origin = contactConnectOrigin(env);
  return headersText.replaceAll('__CONTACT_ORIGIN__', origin ? ` ${origin}` : '');
}
