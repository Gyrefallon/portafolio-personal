export const pagesOrigin = 'https://gyrefallon.github.io';
export const pagesBase = '/portafolio-personal/';

/** Repository-relative routes published under the GitHub Pages base. */
export const pagePaths = {
  home: { es: '', en: 'en/' },
  profile: { es: 'sobre-mi/', en: 'en/about/' }
};

/** @param {URL | string | undefined} site @param {string} base */
export function isPrimaryPublication(site, base) {
  return Boolean(site) && new URL(site).origin === pagesOrigin && base === pagesBase;
}

/** @param {'es' | 'en'} language @param {'home' | 'profile'} [page] */
export function canonicalPageUrl(language, page = 'home') {
  return `${pagesOrigin}${pagesBase}${pagePaths[page][language]}`;
}
