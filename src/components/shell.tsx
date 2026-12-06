import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { dictionary } from '@/i18n';
import { pathFor, type Locale, type Route } from '@/i18n/routes';
import { Arrow } from './icons';
import {
  CondenseHeader,
  LanguageSwitch,
  MobileNav,
  type CurrentRoute,
} from './navigation';

const primary = ['process', 'properties', 'about', 'faq'] as const;

export function Shell({
  locale,
  route,
  children,
}: {
  locale: Locale;
  route: CurrentRoute;
  children: ReactNode;
}) {
  const { ui, nav } = dictionary(locale);
  return (
    <>
      <a className="skip-link" href="#main">
        {ui.skip}
      </a>
      <header className="site-header">
        <CondenseHeader />
        <div className="frame header-inner">
          <Link
            prefetch={false}
            className="brand"
            href={pathFor(locale, 'home')}
          >
            <Image
              src="/logo.svg"
              width={184}
              height={34}
              alt="Huurbaken"
              unoptimized
            />
          </Link>
          <nav aria-label={ui.main} className="desktop-nav">
            {primary.map((item) => (
              <Link
                prefetch={false}
                key={item}
                href={pathFor(locale, item)}
                aria-current={item === route ? 'page' : undefined}
              >
                {nav[item]}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <LanguageSwitch locale={locale} route={route} />
            <Link
              prefetch={false}
              className="button button-header"
              aria-label={ui.cta}
              href={route === 'home' ? '#aanvraag' : pathFor(locale, 'contact')}
            >
              <span>{ui.cta}</span>
              <Arrow diagonal />
            </Link>
            <MobileNav
              locale={locale}
              route={route}
              labels={ui}
              items={(['home', ...primary, 'contact'] as const).map((item) => ({
                route: item,
                label: nav[item],
              }))}
            />
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <div className="frame">
          <div className="footer-grid">
            <div>
              <Link
                prefetch={false}
                className="brand"
                href={pathFor(locale, 'home')}
              >
                <Image
                  src="/logo-reversed.svg"
                  width={184}
                  height={34}
                  alt="Huurbaken"
                  unoptimized
                />
              </Link>
              <p>{ui.footerPitch}</p>
            </div>
            <nav aria-label={ui.main}>
              {[...primary, 'contact'].map((item) => (
                <Link
                  prefetch={false}
                  key={item}
                  href={pathFor(locale, item as Route)}
                >
                  {nav[item as Route]}
                </Link>
              ))}
            </nav>
            <nav aria-label={ui.legal}>
              {(['privacy', 'imprint'] as const).map((item) => (
                <Link prefetch={false} key={item} href={pathFor(locale, item)}>
                  {nav[item]}
                </Link>
              ))}
            </nav>
          </div>
          <div className="footer-bottom">
            <span>© Huurbaken</span>
            <p>{ui.demo}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
