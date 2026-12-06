# Huurbaken architecture

## Summary

I built Huurbaken as a Dutch and English site for a fictional buyer of rented homes and residential buildings in Germany. It explains the sale process and guides property owners from an enquiry to a confirmation reference. I kept the routes and lead endpoint in `app`, and the shared components, dictionaries and validation in `src`.

## Architecture

I use the Next.js App Router to render the editorial pages, metadata, footer, illustrations and FAQ on the server. Client components handle the menu, language selection, condensed header, forms and confirmation reference. I used the browser's native disclosure control for the FAQ.

```mermaid
flowchart LR
    Request --> Proxy["Next Proxy"]
    Proxy -->|"Root request: cookie or Accept-Language"| Redirect["Locale redirect"]
    Proxy -->|"Localized path"| Layout["Locale layout sets html lang"]
    Layout --> Route["Home or localized slug"]
    Route --> Shell
    Route --> Missing["Localized 404 for unknown slug"]
```

```mermaid
flowchart LR
    Form["Compact or three-step React Hook Form"] --> Zod["Shared Zod schema"]
    Zod --> API["POST /api/lead"]
    API --> Guard["Per-instance limit and body size"]
    Guard --> Validation["Shared Zod validation"]
    Validation --> Webhook["Optional HTTPS webhook with timeout"]
    Validation --> Log["Redacted demo log"]
    Webhook --> Success["Confirmation and reference"]
    Log --> Success
```

```mermaid
flowchart TD
    Layout --> Shell
    Shell --> Header
    Shell --> Main
    Shell --> Footer
    Header --> LanguageSwitch
    Header --> MobileDialog
    Main --> EditorialSections
    Main --> LeadForm
    Main --> LeadConfirmation
```

## Language and design

I use one typed dictionary interface for page copy, form labels and errors. A shared slug map pairs equivalent pages, so switching languages preserves the current page. The root route uses the `hb_locale` cookie or weighted `Accept-Language`, with Dutch as the fallback. The 404 boundary uses the requested locale and returns HTTP 404. Canonical URLs identify the current page, while hreflang identifies its counterparts and points x-default at Dutch.

I based the original mark and hero illustration on a roof, doorway and cross-shaped transom. The facade extends that geometry with window bays, dimension lines and a stepped gable. A 12-column hero and 1280 px maximum content width align the illustration with the headline. I drew the Newsreader wordmark as SVG outlines at weight 550 and used Manrope for body text and controls. The fonts are self-hosted, preloaded and use `font-display: swap`. The [brand guide](../brand/README.md) has the full palette, measured contrasts and asset usage guidance.

I used visible focus indicators, a skip link and a modal mobile menu with Escape, focus containment, return focus and scroll locking. The compact form needs no animation. The full form loads Motion Mini when a step changes and respects the reduced-motion setting. Navigation avoids speculative route fetches. I used the same palette for the site and its Open Graph artwork.

I generate per-locale metadata and social images, hreflang, robots and sitemap endpoints. The confirmation page is noindex and stays out of the sitemap. The site origin comes from `SITE_URL`, the Vercel production hostname or the demo domain. I render Organization, WebSite, BreadcrumbList and FAQPage structured data on the relevant pages.

## Lead flow and API contract

I built a compact Home form and a three-step Contact form with React Hook Form and one shared Zod Mini schema. The full form requires a five-digit German postcode and a tenancy status. Buildings and portfolios require a unit count from 1 to 9999. Notes are limited to 1000 characters. The forms require consent and at least one valid contact channel. They show localized errors and focus the first invalid field.

I keep drafts and current steps in session storage by tab and form mode. After success, the form clears the draft and keeps the reference for the confirmation page. The Node endpoint accepts JSON up to 16 KiB, revalidates with the shared schema, checks an empty honeypot and a three-second minimum dwell time, and allows eight requests per IP per ten minutes per instance.

Send a compact enquiry with `POST /api/lead` and `Content-Type: application/json`. The timestamp represents the form start time in milliseconds.

```json
{
  "mode": "compact",
  "type": "house",
  "city": "Potsdam",
  "postcode": "",
  "units": "",
  "tenancy": "",
  "reason": "",
  "timeline": "",
  "notes": "",
  "name": "Demo Owner",
  "email": "owner@example.test",
  "phone": "",
  "method": "",
  "consent": true,
  "website": "",
  "startedAt": 1760000000000
}
```

| HTTP status | Response |
| --- | --- |
| 200 | `{"ok":true,"reference":"HB-2026-2B8D91"}` |
| 400 | `{"ok":false,"errors":{"consent":"consent"}}` |
| 429 | `{"ok":false,"code":"rate"}` with a Retry-After header |
| 502 | `{"ok":false,"code":"delivery"}` when the configured webhook fails |

I generate the reference from the UTC year and six random hexadecimal characters. The default demo logs the reference and delivery mode. Set `LEAD_WEBHOOK_URL` to a server-side HTTPS receiver to deliver the validated fields and reference. I omit the honeypot and timing fields from that payload, reject redirects and apply a five-second timeout. A receiver can store the lead in a CRM or route it to an internal email workflow.

## Run locally

Use Node 24 and run:

```sh
npm ci
npm run dev
```

To serve a production build, run `npm run build` followed by `npm start`. The demo needs no environment variables. For Vercel, import the repository with the Next.js preset and Node 24. Vercel provides HTTPS, and `SITE_URL` can set the final origin for a custom domain.

## Testing and performance

I check lint, generated route types, unit behavior and the production build with:

```sh
npm ci
npm run lint
npm run typecheck
npm test
npm run build
```

After building, install the Playwright browser with `npx playwright install chromium` and run `npx playwright test`. In the original local production checks, the unit suite reported 15 passing tests and Playwright reported 16 passing tests with two project-specific skips. I ran the browser suite with `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium npx playwright test` after the bundled browser dependency installer required elevated OS access. I checked the localized routes, form validation and retry, keyboard focus, the viewport matrix and the lead API. A local HTTPS fixture exercised webhook success, invalid input, upstream rejection, timeout and rate limiting.

I measured the following local lab results using Lighthouse 13.7.0 and Chromium 156. Scores vary by host and run.

| Route and preset        | Performance | Accessibility | Best Practices | SEO |   LCP | CLS |    TBT |
| ----------------------- | ----------: | ------------: | -------------: | --: | ----: | --: | -----: |
| Dutch Home, mobile      |         100 |           100 |            100 | 100 | 0.9 s |   0 |  50 ms |
| Dutch Contact, mobile   |         100 |           100 |            100 | 100 | 0.8 s |   0 |  50 ms |
| English Home, mobile    |         100 |           100 |            100 | 100 | 0.9 s |   0 |  60 ms |
| English Contact, mobile |          98 |           100 |            100 | 100 | 0.8 s |   0 | 150 ms |
| Dutch Home, desktop     |         100 |           100 |            100 | 100 | 0.3 s |   0 |   0 ms |

## Limitations and next steps

I kept the demo free of a persistent server-side lead store. The rate limit is per instance and the client-supplied timestamp provides basic bot friction. The reference is available in the tab after a successful enquiry. The legal copy is fictional, and local checks do not establish full WCAG conformance or deployed behavior.

My next steps would be a durable lead store with a deletion schedule, shared rate limiting and durable idempotency, and an authenticated CRM receiver. I would also validate the legal copy with counsel, test additional browsers and assistive technology, and measure real-user performance and indexing after publication.
