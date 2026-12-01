import type { APIRoute } from 'astro';
import { isPrimaryPublication } from '../lib/publication.mjs';
import { absoluteUrl, assetUrl } from '../lib/urls';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const sitemap = isPrimaryPublication(site, import.meta.env.BASE_URL)
    ? `\nSitemap: ${absoluteUrl(assetUrl('sitemap-index.xml'), site)}\n`
    : '';
  return new Response(`User-agent: *\nAllow: /\n${sitemap}`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
};
