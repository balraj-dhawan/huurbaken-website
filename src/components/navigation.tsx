'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Locale, Route } from '@/i18n/routes';
import { otherLocale, pathFor } from '@/i18n/routes';
import { Arrow } from './icons';

export type NavigationLabels = {
  main: string;
  menu: string;
  close: string;
  cta: string;
};
export type CurrentRoute = Route | 'missing';
export type NavItem = { route: Route; label: string };

export function LanguageSwitch({
  locale,
  route,
}: {
  locale: Locale;
  route: CurrentRoute;
}) {
  const target = otherLocale(locale);
  const pathname = usePathname();
  const href =
    route === 'missing'
      ? `/${target}/${pathname.split('/').slice(2).join('/')}`
      : pathFor(target, route);
  const codes = `${locale.toUpperCase()} / ${target.toUpperCase()}`;
  const language = target === 'nl' ? 'Nederlands' : 'English';

  return (
    <Link
      prefetch={false}
      className="language"
      href={href}
      hrefLang={target}
      lang={target}
      aria-label={`${codes} · ${language}`}
      onClick={() => {
        document.cookie = `hb_locale=${target}; Path=/; Max-Age=31536000; SameSite=Lax`;
      }}
    >
      <span aria-hidden="true">{locale.toUpperCase()}</span>
      <span aria-hidden="true">/</span>
      <strong>{target.toUpperCase()}</strong>
    </Link>
  );
}

export function CondenseHeader() {
  useEffect(() => {
    const header = document.querySelector('.site-header');
    const update = () =>
      header?.toggleAttribute('data-condensed', window.scrollY > 80);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return null;
}

export function MobileNav({
  locale,
  route,
  items,
  labels,
}: {
  locale: Locale;
  route: CurrentRoute;
  items: NavItem[];
  labels: NavigationLabels;
}) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  function openMenu() {
    dialog.current?.showModal();
    setOpen(true);
  }

  useEffect(() => {
    if (!open) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const desktop = window.matchMedia('(min-width: 1050px)');
    const closeOnDesktop = () => {
      if (desktop.matches) dialog.current?.close();
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      document.body.style.overflow = before;
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [open]);

  return (
    <div className="mobile-nav">
      <button
        className="menu-button"
        type="button"
        ref={trigger}
        onClick={openMenu}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={labels.menu}
      >
        <svg
          width="23"
          height="23"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M3 8h18M3 16h18" />
        </svg>
      </button>
      <dialog
        id="mobile-menu"
        ref={dialog}
        aria-label={labels.main}
        onClose={() => {
          setOpen(false);
          trigger.current?.focus();
        }}
        onKeyDown={(event) => {
          if (event.key !== 'Tab') return;
          const focusable =
            dialog.current?.querySelectorAll<HTMLElement>('button, a[href]');
          if (!focusable?.length) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          }
          if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }}
      >
        <div className="dialog-top">
          <span>Huurbaken</span>
          <button
            type="button"
            className="menu-button"
            aria-label={labels.close}
            onClick={() => dialog.current?.close()}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              stroke="currentColor"
              fill="none"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="m5 5 14 14M19 5 5 19" />
            </svg>
          </button>
        </div>
        <nav aria-label={labels.main}>
          {items.map((item) => (
            <Link
              prefetch={false}
              key={item.route}
              href={pathFor(locale, item.route)}
              aria-current={route === item.route ? 'page' : undefined}
              onClick={() => dialog.current?.close()}
            >
              {item.label}
              <Arrow diagonal />
            </Link>
          ))}
        </nav>
        <div
          className="dialog-bottom"
          onClick={(event) => {
            if ((event.target as HTMLElement).closest('a'))
              dialog.current?.close();
          }}
        >
          <LanguageSwitch locale={locale} route={route} />
          <Link
            prefetch={false}
            className="button button-primary"
            href={pathFor(locale, 'contact')}
          >
            {labels.cta}
            <Arrow />
          </Link>
        </div>
      </dialog>
    </div>
  );
}
