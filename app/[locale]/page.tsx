import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { dictionary } from '@/i18n';
import { isLocale, pathFor } from '@/i18n/routes';
import { Arrow, Check } from '@/components/icons';
import { Shell } from '@/components/shell';
import {
  Closing,
  FAQ,
  PropertyCards,
  Steps,
  TextLink,
} from '@/components/sections';
import { LeadForm } from '@/components/lead-form';

import { organization, pageMetadata, website } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return pageMetadata(locale, 'home');
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { form, pages, ui, facts, steps, types, benefits, questions } =
    dictionary(locale);
  return (
    <Shell locale={locale} route="home">
      <JsonLd data={organization()} />
      <JsonLd data={website(locale)} />
      <section className="frame hero">
        <div className="hero-copy">
          <p className="eyebrow">{pages.home.kicker}</p>
          <h1>{pages.home.title}</h1>
          <p className="hero-lede">{pages.home.body}</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="#aanvraag">
              {ui.heroAction}
              <Arrow diagonal />
            </Link>
            <TextLink href={pathFor(locale, 'process')}>{ui.process}</TextLink>
          </div>
        </div>
        <figure className="hero-art">
          <Image
            src="/facades.svg"
            alt={ui.heroAlt}
            width={680}
            height={520}
            unoptimized
            preload
          />
          <figcaption>
            <span>{ui.figure}</span>
            <svg
              aria-hidden="true"
              width="32"
              height="12"
              viewBox="0 0 32 12"
              fill="none"
              stroke="currentColor"
            >
              <path d="M1 2v8m10-6v6m10-6v6m10-8v8M1 10h30" />
            </svg>
          </figcaption>
        </figure>
        <ul className="facts">
          {facts.map((fact) => (
            <li key={fact}>
              <Check />
              {fact}
            </li>
          ))}
        </ul>
      </section>
      <section className="frame section">
        <div className="section-head">
          <div>
            <p className="eyebrow">{pages.process.kicker}</p>
            <h2>{pages.process.title}</h2>
          </div>
          <TextLink href={pathFor(locale, 'process')}>{ui.process}</TextLink>
        </div>
        <Steps items={steps} />
      </section>
      <section className="sage-section">
        <div className="frame section">
          <div className="section-head">
            <div>
              <p className="eyebrow">{pages.properties.kicker}</p>
              <h2>{pages.properties.title}</h2>
            </div>
            <TextLink href={pathFor(locale, 'properties')}>
              {ui.properties}
            </TextLink>
          </div>
          <PropertyCards items={types} />
        </div>
      </section>
      <section className="frame section editorial">
        <h2>{ui.why}</h2>
        <div className="prose-list">
          {benefits.map((entry) => (
            <div key={entry.title}>
              <h3>{entry.title}</h3>
              <p>{entry.body}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="aanvraag" className="sage-section">
        <div className="frame section lead-grid">
          <div>
            <p className="eyebrow">{pages.contact.kicker}</p>
            <h2>{pages.contact.title}</h2>
            <p>{ui.formIntro}</p>
            <TextLink href={pathFor(locale, 'contact')}>{ui.cta}</TextLink>
          </div>
          <LeadForm locale={locale} copy={form} demo={ui.demo} compact />
        </div>
      </section>
      <section className="frame section editorial">
        <div>
          <p className="eyebrow">{pages.faq.kicker}</p>
          <h2>{ui.answer}</h2>
          <TextLink href={pathFor(locale, 'faq')}>{ui.faqLink}</TextLink>
        </div>
        <FAQ items={questions.slice(0, 4)} />
      </section>
      <Closing
        href="#aanvraag"
        heading={ui.closing}
        body={ui.closingBody}
        label={ui.cta}
      />
    </Shell>
  );
}
