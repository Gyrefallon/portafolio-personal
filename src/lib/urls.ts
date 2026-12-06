// Astro normalizes BASE_URL according to the configured deployment base.
export function pageUrl(language: 'es' | 'en'): string {
  return assetUrl(language === 'en' ? 'en/' : '');
}

export function profilePageUrl(language: 'es' | 'en'): string {
  return assetUrl(language === 'en' ? 'en/about/' : 'sobre-mi/');
}

export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

export function absoluteUrl(path: string, site: URL | string | undefined): string {
  if (!site) throw new Error('Astro `site` is required to generate absolute URLs.');
  return new URL(path, site).toString();
}
