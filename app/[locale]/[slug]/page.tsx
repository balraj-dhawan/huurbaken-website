import Link from 'next/link';
import { notFound } from 'next/navigation';
import { dictionary } from '@/i18n';
import { isLocale, pathFor, routeFor, routeKeys, routes } from '@/i18n/routes';
import { Arrow } from '@/components/icons';
import { Shell } from '@/components/shell';
import { Closing, FAQ, PropertyCards, Steps } from '@/components/sections';
import { LeadForm } from '@/components/lead-form';
import { LeadConfirmation } from '@/components/lead-confirmation';

import { breadcrumb as breadcrumbData, faqPage, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';

type Props = { params: Promise<{ locale: string; slug: string }> };
export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;
  if (!isLocale(locale)) return [];
  return routeKeys
    .filter((route) => route !== 'home')
    .map((route) => ({ slug: routes[route][locale] }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const route = routeFor(locale, slug);
  if (!route || route === 'home') notFound();
  return pageMetadata(locale, route);
}

export default async function InnerPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const route = routeFor(locale, slug);
  if (!route || route === 'home') notFound();

  const { form, pages, nav, ui, steps, types, questions } = dictionary(locale);
  const page = pages[route];
  const intro = (
    <>
      <p className="eyebrow">{page.kicker}</p>
      <h1>{page.title}</h1>
      <p className="hero-lede">{page.body}</p>
    </>
  );
  const breadcrumb = (
    <div className="breadcrumbs">
      <Link prefetch={false} href={pathFor(locale, 'home')}>
        {nav.home}
      </Link>
      <span aria-hidden="true">/</span>
      <span>{nav[route]}</span>
    </div>
  );

  return (
    <Shell locale={locale} route={route}>
      <JsonLd data={breadcrumbData(locale, route)} />
      {route === 'faq' && <JsonLd data={faqPage(questions)} />}
      {route === 'contact' ? (
        <div className="frame contact-page">
          {breadcrumb}
          <div className="contact-grid">
            <div className="contact-intro">
              {intro}
              <aside>
                <p className="eyebrow">{ui.example}</p>
                <h2>{ui.contactDetails}</h2>
                <p>contact@huurbaken.example</p>
              </aside>
            </div>
            <LeadForm locale={locale} copy={form} demo={ui.demo} />
          </div>
        </div>
      ) : (
        <>
          <div className="frame inner-intro">
            {breadcrumb}
            <div>{intro}</div>
          </div>
          <section className="frame inner-content" aria-label={page.kicker}>
            {route === 'process' && <Steps items={steps} heading="h2" />}
            {route === 'properties' && (
              <PropertyCards items={types} heading="h2" />
            )}
            {route === 'faq' && <FAQ items={questions} />}
            {route === 'thanks' && (
              <div className="confirmation">
                <p>{ui.reference}</p>
                <LeadConfirmation />
              </div>
            )}
            {!!page.sections.length && (
              <div className="prose-list">
                {page.sections.map((item) => (
                  <div key={item.title}>
                    <h2>{item.title}</h2>
                    <p>{item.body}</p>
                  </div>
                ))}
              </div>
            )}
            {route === 'thanks' && (
              <Link
                className="button button-primary"
                href={pathFor(locale, 'home')}
              >
                {ui.backHome}
                <Arrow />
              </Link>
            )}
          </section>
          {route !== 'thanks' && (
            <Closing
              href={pathFor(locale, 'contact')}
              heading={ui.closing}
              body={ui.closingBody}
              label={ui.cta}
            />
          )}
        </>
      )}
    </Shell>
  );
}
