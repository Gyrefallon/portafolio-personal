import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { isPrimaryPublication, pagesBase, pagesOrigin } from './src/lib/publication.mjs';

const site = process.env.SITE_URL || pagesOrigin;
// An explicit empty SITE_BASE keeps root deployments at '/', not the Pages base.
const directory = (process.env.SITE_BASE ?? (new URL(site).origin === pagesOrigin ? pagesBase : ''))
  .replace(/^\/+|\/+$/g, '');
const base = directory ? `/${directory}/` : '/';

// Locale pairs published under the Pages base. The recruiter profile uses a
// different slug per language, so the sitemap cannot infer its alternates.
const localePairs = {
  '': { es: '', en: 'en/' },
  'en/': { es: '', en: 'en/' },
  'sobre-mi/': { es: 'sobre-mi/', en: 'en/about/' },
  'en/about/': { es: 'sobre-mi/', en: 'en/about/' }
};

export default defineConfig({
  output: 'static',
  site,
  base,
  trailingSlash: 'always',
  compressHTML: true,
  integrations: isPrimaryPublication(site, base) ? [sitemap({
    i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } },
    serialize(item) {
      const { pathname } = new URL(item.url);
      const pair = pathname.startsWith(base) ? localePairs[pathname.slice(base.length)] : undefined;
      if (!pair) return item;
      return {
        ...item,
        links: [
          { lang: 'es', url: `${pagesOrigin}${base}${pair.es}` },
          { lang: 'en', url: `${pagesOrigin}${base}${pair.en}` }
        ]
      };
    }
  })] : [],
  vite: {
    plugins: [tailwindcss()]
  }
});
