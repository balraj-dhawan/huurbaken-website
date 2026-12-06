import type { Metadata } from 'next';
import type { CSSProperties, ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { isLocale, locales } from '@/i18n/routes';
import { palette } from '@/lib/palette';
import { siteOrigin } from '@/lib/seo';
import './site.css';

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  manifest: '/site.webmanifest',
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
};

const paletteProperties = Object.fromEntries(
  Object.entries(palette).map(([name, color]) => [`--${name}`, color]),
) as CSSProperties;

export const dynamicParams = true;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} style={paletteProperties}>
      <head>
        <link
          rel="preload"
          href="/fonts/manrope.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/newsreader.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
