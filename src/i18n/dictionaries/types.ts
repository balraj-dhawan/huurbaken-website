import type { Route } from '../routes';

export type Entry = { title: string; body: string };
export type PageCopy = Entry & { kicker: string; sections: Entry[] };
export type ErrorCode =
  | 'required'
  | 'postcode'
  | 'units'
  | 'email'
  | 'phone'
  | 'contact'
  | 'notes'
  | 'consent'
  | 'spam'
  | 'fast'
  | 'invalid';
export type Dictionary = {
  pages: Record<Route, PageCopy>;
  nav: Record<Route, string>;
  ui: {
    main: string;
    skip: string;
    menu: string;
    close: string;
    legal: string;
    demo: string;
    cta: string;
    process: string;
    properties: string;
    backHome: string;
    reference: string;
    contactDetails: string;
    notFound: string;
    notFoundBody: string;
    heroAction: string;
    heroAlt: string;
    figure: string;
    why: string;
    answer: string;
    faqLink: string;
    formIntro: string;
    footerPitch: string;
    closing: string;
    closingBody: string;
    example: string;
    description: string;
  };
  facts: [string, string, string];
  steps: Entry[];
  types: Entry[];
  benefits: Entry[];
  questions: Entry[];
  form: {
    labels: Record<
      | 'type'
      | 'city'
      | 'postcode'
      | 'units'
      | 'tenancy'
      | 'reason'
      | 'timeline'
      | 'notes'
      | 'name'
      | 'email'
      | 'phone'
      | 'method'
      | 'consent'
      | 'website',
      string
    >;
    options: {
      type: string[];
      tenancy: string[];
      reason: string[];
      timeline: string[];
      method: string[];
    };
    errors: Record<ErrorCode, string>;
    steps: [string, string, string];
    progress: string;
    next: string;
    back: string;
    submit: string;
    sending: string;
    optional: string;
    select: string;
    privacy: string;
    network: string;
    rate: string;
    contactHint: string;
  };
};
