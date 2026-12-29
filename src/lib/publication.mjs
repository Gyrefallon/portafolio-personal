export const pagesOrigin = 'https://gyrefallon.github.io';
export const pagesBase = '/portafolio-personal/';

export const serviceKeys = [
  'ai-agents',
  'whatsapp-chatbots',
  'n8n-automation',
  'custom-software'
];

/** Repository-relative routes published under the GitHub Pages base. */
export const pagePaths = {
  home: { es: '', en: 'en/' },
  profile: { es: 'sobre-mi/', en: 'en/about/' },
  'service:ai-agents': { es: 'servicios/agentes-ia/', en: 'en/services/ai-agents/' },
  'service:whatsapp-chatbots': { es: 'servicios/chatbots-whatsapp/', en: 'en/services/whatsapp-chatbots/' },
  'service:n8n-automation': { es: 'servicios/automatizacion-n8n/', en: 'en/services/n8n-automation/' },
  'service:custom-software': { es: 'servicios/software-a-medida/', en: 'en/services/custom-software/' },
  'case:loyalty-platform': { es: 'proyectos/plataforma-fidelizacion/', en: 'en/projects/loyalty-platform/' }
};

/**
 * Lookup from repository-relative pathname to its ES/EN pair for sitemap alternates.
 * Derived directly from pagePaths so localized slugs never drift out of sync.
 */
export const localePairs = Object.fromEntries(
  Object.values(pagePaths).flatMap((pair) => [
    [pair.es, pair],
    [pair.en, pair]
  ])
);

/** @param {URL | string | undefined} site @param {string} base */
export function isPrimaryPublication(site, base) {
  return Boolean(site) && new URL(site).origin === pagesOrigin && base === pagesBase;
}

/** @param {'es' | 'en'} language @param {keyof typeof pagePaths} [page] */
export function canonicalPageUrl(language, page = 'home') {
  return `${pagesOrigin}${pagesBase}${pagePaths[page][language]}`;
}
