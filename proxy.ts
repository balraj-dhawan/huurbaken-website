import { NextRequest, NextResponse } from 'next/server';
import { isLocale, negotiateLanguage } from './src/i18n/routes';

export function proxy(request: NextRequest) {
  const saved = request.cookies.get('hb_locale')?.value ?? '';
  const current = request.nextUrl.pathname.split('/')[1];
  if (isLocale(current)) {
    const headers = new Headers(request.headers);
    headers.set('x-hb-locale', current);
    return NextResponse.next({ request: { headers } });
  }

  const locale = isLocale(saved)
    ? saved
    : negotiateLanguage(request.headers.get('accept-language') ?? '');
  const url = request.nextUrl.clone();
  url.pathname = current ? `/${locale}${url.pathname}` : `/${locale}`;
  const response = NextResponse.redirect(url);
  response.headers.set('Vary', 'Accept-Language, Cookie');
  if (!isLocale(saved))
    response.cookies.set('hb_locale', locale, {
      path: '/',
      maxAge: 31536000,
      sameSite: 'lax',
    });
  return response;
}

export const config = {
  matcher: [
    '/((?!api|_next|sitemap.xml|robots.txt|opengraph-image|.*\\..*).*)',
  ],
};
