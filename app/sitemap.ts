import type { MetadataRoute } from 'next';
import { locales, routeKeys } from '@/i18n/routes';
import { absolute, alternates } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    routeKeys
      .filter((route) => route !== 'thanks')
      .map((route) => ({
        url: absolute(locale, route),
        alternates: { languages: alternates(route) },
      })),
  );
}
