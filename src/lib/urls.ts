import { pagePaths } from './publication.mjs';

export type PageKey = keyof typeof pagePaths;
export type ServiceKey = 'ai-agents' | 'whatsapp-chatbots' | 'n8n-automation' | 'custom-software';

// Astro normalizes BASE_URL according to the configured deployment base.
export function pageUrl(language: 'es' | 'en', page: PageKey = 'home'): string {
  return assetUrl(pagePaths[page][language]);
}

export function profilePageUrl(language: 'es' | 'en'): string {
  return pageUrl(language, 'profile');
}

export function servicePageKey(service: ServiceKey): PageKey {
  return `service:${service}`;
}

export function servicePageUrl(language: 'es' | 'en', service: ServiceKey): string {
  return pageUrl(language, servicePageKey(service));
}

export function caseStudyUrl(language: 'es' | 'en'): string {
  return pageUrl(language, 'case:loyalty-platform');
}

export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

export function absoluteUrl(path: string, site: URL | string | undefined): string {
  if (!site) throw new Error('Astro `site` is required to generate absolute URLs.');
  return new URL(path, site).toString();
}
