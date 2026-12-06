export const locales = ['nl', 'en'] as const;
export type Locale = (typeof locales)[number];
export const routes = {
  home: { nl: '', en: '' },
  process: { nl: 'hoe-het-werkt', en: 'how-it-works' },
  properties: { nl: 'wat-wij-kopen', en: 'what-we-buy' },
  about: { nl: 'over-ons', en: 'about' },
  faq: { nl: 'veelgestelde-vragen', en: 'faq' },
  contact: { nl: 'contact', en: 'contact' },
  thanks: { nl: 'bedankt', en: 'thank-you' },
  privacy: { nl: 'privacy', en: 'privacy' },
  imprint: { nl: 'colofon', en: 'imprint' },
} as const;
export type Route = keyof typeof routes;
export const routeKeys = Object.keys(routes) as Route[];
export const isLocale = (locale: string): locale is Locale =>
  locale === 'nl' || locale === 'en';
export const otherLocale = (locale: Locale): Locale =>
  locale === 'nl' ? 'en' : 'nl';
export function pathFor(locale: Locale, route: Route) {
  const slug = routes[route][locale];
  return slug ? `/${locale}/${slug}` : `/${locale}`;
}
export function routeFor(locale: Locale, slug = '') {
  return routeKeys.find((route) => routes[route][locale] === slug);
}
export function negotiateLanguage(header: string): Locale {
  const supported = header
    .split(',')
    .map((item) => {
      const [tag, ...params] = item.trim().toLowerCase().split(';');
      const weight = params
        .map((param) => param.trim())
        .find((param) => param.startsWith('q='));
      return {
        locale: tag.split('-')[0],
        quality: weight ? Number(weight.slice(2)) : 1,
      };
    })
    .filter(
      (item) => isLocale(item.locale) && item.quality > 0 && item.quality <= 1,
    )
    .sort((a, b) => b.quality - a.quality);
  return supported[0]?.locale === 'en' ? 'en' : 'nl';
}
