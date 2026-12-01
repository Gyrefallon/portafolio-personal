export const pagesOrigin = 'https://gyrefallon.github.io';
export const pagesBase = '/portafolio-personal/';

/** @param {URL | string | undefined} site @param {string} base */
export function isPrimaryPublication(site, base) {
  return Boolean(site) && new URL(site).origin === pagesOrigin && base === pagesBase;
}

/** @param {'es' | 'en'} language */
export function canonicalPageUrl(language) {
  return `${pagesOrigin}${pagesBase}${language === 'en' ? 'en/' : ''}`;
}
