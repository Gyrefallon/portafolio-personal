import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const pagesSite = 'https://gyrefallon.github.io';
const site = process.env.SITE_URL || pagesSite;
// An explicit empty SITE_BASE keeps root deployments at '/', not the Pages base.
const directory = (process.env.SITE_BASE ?? (new URL(site).origin === pagesSite ? 'portafolio-personal' : ''))
  .replace(/^\/+|\/+$/g, '');
const base = directory ? `/${directory}/` : '/';

export default defineConfig({
  output: 'static',
  site,
  base,
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [sitemap({
    i18n: { defaultLocale: 'es', locales: { es: 'es-ES', en: 'en-US' } }
  })],
  vite: {
    plugins: [tailwindcss()]
  }
});
