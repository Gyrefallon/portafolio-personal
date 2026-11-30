import type { APIRoute } from 'astro';
import { absoluteUrl, assetUrl } from '../lib/urls';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const sitemap = absoluteUrl(assetUrl('sitemap-index.xml'), site);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
};
