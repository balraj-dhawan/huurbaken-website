import { headers } from 'next/headers';
import Link from 'next/link';
import { dictionary } from '@/i18n';
import { isLocale, pathFor } from '@/i18n/routes';
import { Shell } from '@/components/shell';

export default async function Missing() {
  const requested = (await headers()).get('x-hb-locale') ?? '';
  const locale = isLocale(requested) ? requested : 'nl';
  const { ui } = dictionary(locale);
  return (
    <Shell locale={locale} route="missing">
      <title>{`${ui.notFound} | Huurbaken`}</title>
      <meta name="description" content={ui.notFoundBody} />
      <div className="frame inner-intro">
        <div>
          <p className="eyebrow">404</p>
          <h1>{ui.notFound}</h1>
          <p className="hero-lede">{ui.notFoundBody}</p>
          <Link
            className="button button-primary"
            href={pathFor(locale, 'home')}
          >
            {ui.backHome}
          </Link>
        </div>
      </div>
    </Shell>
  );
}
