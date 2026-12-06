import type { Metadata } from 'next';
import { dictionary } from '../i18n';
import { pathFor, type Locale, type Route } from '../i18n/routes';
import type { Entry } from '../i18n/dictionaries/types';

export const siteOrigin = new URL(
  process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'https://huurbaken.example'),
);

export function alternates(route: Route) {
  return {
    nl: absolute('nl', route),
    en: absolute('en', route),
    'x-default': absolute('nl', route),
  };
}

export function absolute(locale: Locale, route: Route) {
  return new URL(pathFor(locale, route), siteOrigin).href;
}

export function pageMetadata(locale: Locale, route: Route): Metadata {
  const { pages, ui } = dictionary(locale);
  const title = `${pages[route].title.replace(/\.$/, '')} | Huurbaken`;
  const description = route === 'home' ? ui.description : pages[route].body;
  const url = absolute(locale, route);
  const image = new URL(`/${locale}/opengraph-image`, siteOrigin).href;
  return {
    metadataBase: siteOrigin,
    title,
    description,
    alternates: { canonical: url, languages: alternates(route) },
    openGraph: {
      siteName: 'Huurbaken',
      type: 'website',
      locale: locale === 'nl' ? 'nl_NL' : 'en_GB',
      alternateLocale: locale === 'nl' ? 'en_GB' : 'nl_NL',
      url,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    robots: route === 'thanks' ? { index: false, follow: true } : undefined,
  };
}

const context = 'https://schema.org';

export function organization() {
  return {
    '@context': context,
    '@type': 'Organization',
    name: 'Huurbaken',
    url: siteOrigin.href,
    logo: new URL('/logo.svg', siteOrigin).href,
  };
}

export function website(locale: Locale) {
  return {
    '@context': context,
    '@type': 'WebSite',
    name: 'Huurbaken',
    url: absolute(locale, 'home'),
    inLanguage: locale,
  };
}

export function faqPage(items: Entry[]) {
  return {
    '@context': context,
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.title,
      acceptedAnswer: { '@type': 'Answer', text: item.body },
    })),
  };
}

export function breadcrumb(locale: Locale, route: Route) {
  const { nav } = dictionary(locale);
  return {
    '@context': context,
    '@type': 'BreadcrumbList',
    itemListElement: (['home', route] as const).map((key, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: nav[key],
      item: absolute(locale, key),
    })),
  };
}
