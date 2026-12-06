import { describe, expect, it } from 'vitest';
import { nl } from '../../src/i18n/dictionaries/nl';
import { en } from '../../src/i18n/dictionaries/en';
import {
  locales,
  negotiateLanguage,
  otherLocale,
  pathFor,
  routeFor,
  routeKeys,
  routes,
} from '../../src/i18n/routes';
import {
  leadOptions,
  leadSchema,
  type LeadInput,
} from '../../src/lib/lead-schema';
import { createReference, referencePattern } from '../../src/lib/reference';
import {
  alternates,
  breadcrumb,
  faqPage,
  organization,
  website,
} from '../../src/lib/seo';

function flatten(entry: unknown, prefix = ''): string[] {
  if (typeof entry === 'string') {
    expect(entry.trim(), prefix).not.toBe('');
    return [prefix];
  }
  return Object.entries(entry as object).flatMap(([key, value]) =>
    flatten(value, `${prefix}.${key}`),
  );
}

it('keeps dictionary keys, nonempty strings and option counts in parity', () => {
  expect(flatten(nl).sort()).toEqual(flatten(en).sort());
  for (const key of Object.keys(leadOptions) as (keyof typeof leadOptions)[]) {
    expect(nl.form.options[key]).toHaveLength(leadOptions[key].length);
  }
});

it('maps unique route counterparts in both directions', () => {
  for (const locale of locales) {
    expect(new Set(routeKeys.map((route) => routes[route][locale])).size).toBe(
      routeKeys.length,
    );
    for (const route of routeKeys) {
      const counterpart = otherLocale(locale);
      expect(pathFor(counterpart, route)).toBe(
        route === 'home'
          ? `/${counterpart}`
          : `/${counterpart}/${routes[route][counterpart]}`,
      );
      expect(routeFor(locale, routes[route][locale])).toBe(route);
    }
  }
});

it('negotiates supported languages by quality and defaults to Dutch', () => {
  expect(negotiateLanguage('fr-FR,en-GB;q=0.8,nl;q=0.4')).toBe('en');
  expect(negotiateLanguage('en;q=0,nl;q=0.5')).toBe('nl');
  expect(negotiateLanguage('de, fr')).toBe('nl');
});

function validLead(): LeadInput {
  return {
    mode: 'full',
    type: 'building',
    city: 'Potsdam',
    postcode: '14467',
    units: '3',
    tenancy: 'let',
    reason: '',
    timeline: '',
    notes: '',
    name: 'Demo Owner',
    email: 'owner@example.test',
    phone: '',
    method: 'email',
    consent: true,
    website: '',
    startedAt: Date.now() - 4000,
  };
}

describe('lead schema', () => {
  it('accepts a valid full payload and a compact phone-only payload', () => {
    expect(leadSchema.safeParse(validLead()).success).toBe(true);
    expect(
      leadSchema.safeParse({
        ...validLead(),
        mode: 'compact',
        email: '',
        phone: '+49 30 000000',
        method: '',
        postcode: '',
        units: '',
        tenancy: '',
      }).success,
    ).toBe(true);
  });

  it.each([
    ['consent', false, 'consent'],
    ['email', 'incorrect', 'email'],
    ['phone', '123', 'phone'],
    ['postcode', 'ABC', 'postcode'],
    ['units', '0', 'units'],
    ['notes', 'x'.repeat(1001), 'notes'],
    ['website', 'filled', 'spam'],
    ['startedAt', Date.now(), 'fast'],
  ])('rejects invalid %s with %s input', (field, value, code) => {
    const result = leadSchema.safeParse({ ...validLead(), [field]: value });
    expect(result.success).toBe(false);
    if (!result.success)
      expect(result.error.issues).toContainEqual(
        expect.objectContaining({ path: [field], message: code }),
      );
  });

  it('requires the preferred contact channel to be provided', () => {
    const result = leadSchema.safeParse({ ...validLead(), method: 'phone' });
    expect(result.success).toBe(false);
    if (!result.success)
      expect(result.error.issues).toContainEqual(
        expect.objectContaining({ path: ['phone'], message: 'contact' }),
      );
  });
});

it('generates reference numbers in the documented format', () => {
  expect(createReference()).toMatch(referencePattern);
});

it('builds localized schema.org objects and alternates', () => {
  expect(organization()).toMatchObject({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Huurbaken',
    logo: expect.stringMatching(/\/logo\.svg$/),
  });
  expect(website('en')).toMatchObject({
    '@type': 'WebSite',
    inLanguage: 'en',
    url: expect.stringMatching(/\/en$/),
  });
  expect(faqPage(nl.questions)).toMatchObject({
    '@type': 'FAQPage',
    mainEntity: nl.questions.map((item) => ({
      '@type': 'Question',
      name: item.title,
      acceptedAnswer: { '@type': 'Answer', text: item.body },
    })),
  });
  expect(breadcrumb('nl', 'process')).toMatchObject({
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: nl.nav.home },
      {
        '@type': 'ListItem',
        position: 2,
        name: nl.nav.process,
        item: expect.stringMatching(/\/nl\/hoe-het-werkt$/),
      },
    ],
  });
  expect(alternates('process')).toEqual({
    nl: expect.stringMatching(/\/nl\/hoe-het-werkt$/),
    en: expect.stringMatching(/\/en\/how-it-works$/),
    'x-default': expect.stringMatching(/\/nl\/hoe-het-werkt$/),
  });
});
