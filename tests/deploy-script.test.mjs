import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const script = pkg.scripts['deploy:cloudflare'];

const STRIPPED = ['CLOUDFLARE_API_TOKEN', 'CLOUDFLARE_API_KEY', 'CLOUDFLARE_EMAIL', 'CLOUDFLARE_ACCOUNT_ID'];

test('deploy:cloudflare strips Cloudflare env from BOTH build and wrangler deploy', () => {
  assert.equal(typeof script, 'string');
  const prefix = `env ${STRIPPED.map((name) => `-u ${name}`).join(' ')} sh -c '`;
  assert.ok(script.startsWith(prefix), `script must open with env -u ... sh -c ': ${script}`);
  assert.ok(script.endsWith("'"), 'sh -c payload must be single-quoted and closed');
  const inner = script.slice(prefix.length, -1);
  assert.equal(
    inner,
    'SITE_URL=https://gyrefallon-portfolio.gonzalo-2800.workers.dev SITE_BASE=/ npm run build && ./.wrangler-tools/wrangler deploy'
  );
});

test('deploy:cloudflare keeps the previous build settings and local wrangler launcher', () => {
  assert.match(script, /SITE_URL=https:\/\/gyrefallon-portfolio\.gonzalo-2800\.workers\.dev/);
  assert.match(script, /SITE_BASE=\/ npm run build/);
  assert.match(script, /\.\/\.wrangler-tools\/wrangler deploy/);
});
