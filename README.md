# Gonzalo Peña Páez · Portfolio

Bilingual static Astro portfolio. Spanish is at the deployment base and English is under `en/`. The site includes a contact form (client-side validated, with an honest `mailto:` fallback) plus direct email and LinkedIn links. GitHub Pages is the primary publication target at `https://gyrefallon.github.io/portafolio-personal/`; Cloudflare Workers static assets remain supported at `https://gyrefallon-portfolio.gonzalo-2800.workers.dev/`.

Styling uses Tailwind CSS v4 compiled through `@tailwindcss/vite`. Design tokens live in `src/styles/global.css`, the section components under `src/components/sections/`, and the visual rules are described in `DESIGN.md`.

## Local setup

Use Node.js 22.23.4 or newer (required by Astro 7) and npm. Install locally and run:

```sh
npm install --cache .npm-cache --no-audit --no-fund
npm run dev
```

Run the public-output checks and a production build:

```sh
npm test
npm run build
```

The tests check both rendered language pages. The SEO tests build in temporary directories for the default and explicit Pages settings, a Cloudflare root build and a custom preview. Generated files, dependencies and the local npm cache are ignored by Git. Astro telemetry is disabled in the project scripts.

## Deployment

`.github/workflows/deploy.yml` runs the tests and publishes to GitHub Pages. Cloudflare applies the security headers in `public/_headers`; GitHub Pages ignores that file. At build time a small Astro hook (`contactCspHeaders` in `astro.config.mjs`, logic in `src/lib/contact-csp.mjs`) replaces the `__CONTACT_ORIGIN__` placeholder in the CSP `connect-src`: it becomes the origin of `PUBLIC_CONTACT_ENDPOINT` only when both `PUBLIC_CONTACT_ENDPOINT` and `PUBLIC_TURNSTILE_SITE_KEY` are set (the same gate the form uses), and is removed otherwise. The placeholder and any hardcoded Worker origin must never ship.

Build for either target without deploying:

```sh
SITE_URL=https://gyrefallon.github.io SITE_BASE=portafolio-personal npm run build
SITE_URL=https://gyrefallon-portfolio.gonzalo-2800.workers.dev SITE_BASE= npm run build
```

`npm run build` defaults to the Pages origin and `/portafolio-personal/`. For another `SITE_URL` the default base is `/`; set `SITE_BASE` explicitly for a preview prefix. An explicitly empty `SITE_BASE` means the origin root. These values resolve internal links and assets. Only the exact Pages origin and `/portafolio-personal/` base are indexable and emit a bilingual sitemap. Cloudflare and other previews emit `noindex, follow`, canonicalize each locale to Pages, and do not advertise a sitemap. The Cloudflare asset header `X-Robots-Tag` reinforces that policy; GitHub Pages does not interpret `_headers`. Non-primary copies remain crawlable so crawlers can see `noindex`. To regenerate the 1200 × 630 social image after editing the SVG, run `rsvg-convert scripts/og-image.svg -o public/og-image.png`.

To deploy to Cloudflare from this machine, use the project-local Wrangler (it keeps its Cloudflare session isolated):

```sh
npm run deploy:cloudflare
```

That script builds with `SITE_URL=https://gyrefallon-portfolio.gonzalo-2800.workers.dev` and `SITE_BASE=/`, then deploys `dist/` with `wrangler deploy` using `wrangler.jsonc` as an assets-only Worker. The project-local Wrangler lives in `.wrangler-tools/` (pinned to 4.160.1) and is ignored by Git, so this is a local command. It isolates the Cloudflare session under `.wrangler-home/` and strips ambient `CLOUDFLARE_*` values (`env -u … sh -c '…'`) from the environment of both the build and the `wrangler deploy`, so an ambient token or account can never leak into either step. On a fresh clone `./.wrangler-tools/wrangler` does not exist yet; install the pinned Wrangler there first (or use the dashboard Git integration below). For automatic deploys, connect the repository to the project from the Cloudflare dashboard (Git integration / Workers Builds), use `npm run build` as the build command, `npx wrangler deploy` as the deploy command (the build platform provides Wrangler), and set the same environment variables in the project. The pinned local launcher remains the recommended manual path.

Set the optional `PUBLIC_CONTACT_ENDPOINT` and `PUBLIC_TURNSTILE_SITE_KEY` at build time (GitHub Actions repository variables or Cloudflare project environment variables). Without both, the published form uses the `mailto:` fallback and renders no Turnstile widget.

## Contact architecture

The form never delivers mail by itself and the static site holds no secrets.

- `src/lib/contact.ts` is shared validation (name 2–80, email ≤ 254, message 20–2000) with error codes, used by the browser form, the Worker and the tests. `buildMailto()` builds the fallback link.
- `src/lib/contact-form.ts` wires the form: validates with the shared module, shows localized errors, focuses the first invalid field, and posts JSON `{name, email, message, token}` plus the shared `HONEYPOT_FIELD` to the configured endpoint.
- `worker/src/index.ts` (Cloudflare Worker, deployed separately from the static site) enforces the order CORS preflight → method → origin → configuration → 415/413/400 → honeypot → field validation → Turnstile `siteverify` → Resend send, and returns 502 if Resend rejects. It never echoes the secret or the token. The honeypot field is the shared `HONEYPOT_FIELD` (`b7f3a2`), deliberately non-semantic so browser autofill cannot trip it (a legacy filled `company` field is ignored and the message is delivered normally); a filled honeypot answers success while sending nothing.
- `worker/wrangler.example.toml` documents the deployable configuration; the real `worker/wrangler.toml` stays local and ignored by Git. There is no Email binding: delivery uses the Resend HTTP API with a Bearer key, so no custom domain is required.

### Build-time variables (public, safe to expose)

- `PUBLIC_CONTACT_ENDPOINT` — full URL of the deployed Worker (for example `https://portfolio-contact.<account>.workers.dev/`). When unset, the JavaScript path opens the visitor's mail app via `buildMailto`; without JavaScript the form shows a direct email link. Success is never faked.
- `PUBLIC_TURNSTILE_SITE_KEY` — Turnstile site key. Direct delivery requires it: the widget renders only with this key and the Worker verifies a token on every submission. Without it the form cannot deliver directly and stays on the `mailto:` fallback.

### Worker variables (runtime, non-secret)

- `CONTACT_EMAIL` — recipient (owner's address).
- `CONTACT_FROM` — Resend sender, for example `portfolio@resend.dev`.
- `ALLOWED_ORIGIN` — exact origin allowed to call the Worker. Use `https://gyrefallon.github.io` for Pages or `https://gyrefallon-portfolio.gonzalo-2800.workers.dev` for Cloudflare, without a path or trailing slash.
- `RESEND_API_KEY` *(secret)* — set from the repository root with `./.wrangler-tools/wrangler secret put --config worker/wrangler.toml RESEND_API_KEY`; the launcher pins and isolates Wrangler. Do not use `npx wrangler` for project values. The Worker sends it only as an `authorization: Bearer` header to `api.resend.com`.
- `TURNSTILE_SECRET` *(secret)* — set with the same pinned launcher and `--config worker/wrangler.toml TURNSTILE_SECRET`.

### Prerequisites to enable direct delivery

- A Turnstile widget (site key + secret) is required for direct delivery: the Worker always verifies a token, so a configured endpoint without a site key will reject every submission. Without an endpoint the form stays on the `mailto:` fallback.
- A Resend account with the API key as a Worker secret; `CONTACT_FROM` must be the Resend sandbox sender or a verified domain sender.
- The Worker's `ALLOWED_ORIGIN` must exactly match the origin that serves the form.

### Known limitations

- The Worker has no rate limiting: Turnstile is the only throttling layer, the provider enforces single-use tokens, and the Worker keeps no local replay state.
