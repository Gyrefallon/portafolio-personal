import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { isPrimaryPublication, pagesBase, pagesOrigin } from './src/lib/publication.mjs';

const site = process.env.SITE_URL || pagesOrigin;
// An explicit empty SITE_BASE keeps root deployments at '/', not the Pages base.
const directory = (process.env.SITE_BASE ?? (new URL(site).origin === pagesOrigin ? pagesBase : ''))
  .replace(/^\/+|\/+$/g, '');
const base = directory ? `/${directory}/` : '/';

export default defineConfig({
  output: 'static',
  site,
  base,
  trailingSlash: 'always',
  compressHTML: true,
  integrations: isPrimaryPublication(site, base) ? [sitemap({
    i18n: { defaultLocale: 'es', locales: { es: 'es-ES', en: 'en-US' } }
  })] : [],
  vite: {
    plugins: [tailwindcss()]
  }
});
