import { expect, test } from '@playwright/test';
import { locales, pathFor, routeKeys } from '../../src/i18n/routes';

for (const locale of locales) {
  test(`${locale}: all localized routes and page titles`, async ({ page }) => {
    for (const route of routeKeys) {
      const response = await page.goto(pathFor(locale, route));
      expect(response?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(
        page.getByRole('banner').getByRole('link', {
          name: locale === 'nl' ? 'English' : 'Nederlands',
        }),
      ).toBeVisible();
      await expect(page).toHaveTitle(/Huurbaken/);
    }
  });
}

test('language switch preserves the page and stores the selection', async ({
  page,
}) => {
  await page.goto('/nl/hoe-het-werkt');
  await page.getByRole('banner').getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en\/how-it-works$/);
  await page.goto('/');
  await expect(page).toHaveURL(/\/en$/);
});

test('404s are localized and return the correct HTTP status', async ({
  page,
}) => {
  for (const locale of locales) {
    const response = await page.goto(`/${locale}/does-not-exist`);
    expect(response?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page).toHaveTitle(/Huurbaken/);
    await expect(page.locator('h1')).toHaveText(
      locale === 'en'
        ? 'This page could not be found.'
        : 'Deze pagina bestaat niet.',
    );
  }
});

test('Dutch enquiry validates, restores progress and submits once', async ({
  page,
}) => {
  await page.goto('/nl/contact');
  let requests = 0;
  page.on('request', (request) => {
    if (request.url().endsWith('/api/lead') && request.method() === 'POST')
      requests++;
  });
  await page.getByRole('button', { name: 'Volgende stap' }).click();
  await expect(page.getByText('Vul dit veld in.').first()).toBeVisible();
  await expect(page.getByLabel('Pandtype')).toBeFocused();
  await page.getByLabel('Pandtype').selectOption('building');
  await page.getByLabel('Plaats').fill('Potsdam');
  await page.getByLabel('Duitse postcode').fill('14467');
  await page.getByLabel('Aantal eenheden').fill('3');
  await page.getByLabel('Verhuursituatie').selectOption('let');
  await page.getByRole('button', { name: 'Volgende stap' }).click();
  await page.getByLabel('Reden voor verkoop').selectOption('retirement');
  await page.reload();
  await expect(page.getByLabel('Reden voor verkoop')).toHaveValue('retirement');
  await page.getByRole('button', { name: 'Volgende stap' }).click();
  await page.getByLabel('Volledige naam').fill('Demo Owner');
  await page.getByLabel('E-mailadres').fill('owner@example.test');
  await page.getByLabel('Contactvoorkeur').selectOption('email');
  await page.getByRole('checkbox').check();
  // Ensure the real anti-spam dwell time elapses in fast local runs.
  await expect
    .poll(() =>
      page.evaluate(() => {
        const draft = JSON.parse(
          sessionStorage.getItem('hb-draft-full') ?? '{}',
        );
        return Date.now() - (draft.values?.startedAt ?? Date.now());
      }),
    )
    .toBeGreaterThan(3100);
  await page.getByRole('button', { name: 'Verstuur aanvraag' }).click();
  await expect(page).toHaveURL(/\/nl\/bedankt$/);
  await expect(page.locator('#lead-reference')).toHaveText(
    /^HB-\d{4}-[0-9A-F]{6}$/,
  );
  expect(requests).toBe(1);
});

test('English compact enquiry validates and accepts phone-only contact', async ({
  page,
}) => {
  await page.goto('/en');
  const form = page.locator('.lead-form');
  await form.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(form.getByText('Complete this field.').first()).toBeVisible();
  await expect(form.getByLabel('Property type')).toBeFocused();
  await form.getByLabel('Property type').selectOption('house');
  await form.getByLabel('Town or city').fill('Potsdam');
  await form.getByLabel('Full name').fill('Demo Owner');
  await form.getByLabel('Phone number').fill('+49 30 0000000');
  await form.getByRole('checkbox').check();
  await expect
    .poll(() =>
      page.evaluate(() => {
        const draft = JSON.parse(
          sessionStorage.getItem('hb-draft-compact') ?? '{}',
        );
        return Date.now() - (draft.values?.startedAt ?? Date.now());
      }),
    )
    .toBeGreaterThan(3100);
  await form.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(page).toHaveURL(/\/en\/thank-you$/);
  await expect(page.locator('#lead-reference')).toHaveText(
    /^HB-\d{4}-[0-9A-F]{6}$/,
  );
});

test('mobile menu traps focus, closes with Escape and switches to the counterpart', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en/what-we-buy');
  const trigger = page.getByRole('button', { name: 'Open menu' });
  await trigger.click();
  const menu = page.getByRole('dialog');
  const close = menu.getByRole('button', { name: 'Close menu' });
  await expect(close).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(
    menu.getByRole('link', { name: 'Start an enquiry' }),
  ).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(close).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await menu.getByRole('link', { name: 'Nederlands' }).click();
  await expect(page).toHaveURL(/\/nl\/wat-wij-kopen$/);
});

test('breadcrumb links have a 44px mobile tap target', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Mobile target requirement.');
  await page.setViewportSize({ width: 360, height: 800 });
  for (const locale of locales) {
    await page.goto(pathFor(locale, 'imprint'));
    const target = page.locator('.breadcrumbs').getByRole('link');
    const box = await target.boundingBox();
    expect(box?.width).toBeGreaterThanOrEqual(44);
    expect(box?.height).toBeGreaterThanOrEqual(44);
  }
});

test('all routes fit six viewport widths and capture the requested screens', async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== 'desktop',
    'Desktop project runs the complete breakpoint matrix.',
  );
  test.setTimeout(180_000);
  for (const width of [360, 390, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
    for (const locale of locales) {
      for (const route of routeKeys) {
        await page.goto(pathFor(locale, route));
        await page.evaluate(() => document.fonts.ready);
        const dimensions = await page.evaluate(() => ({
          content: document.documentElement.scrollWidth,
          viewport: innerWidth,
        }));
        expect(
          dimensions.content,
          `${locale}/${route} at ${width}px`,
        ).toBeLessThanOrEqual(dimensions.viewport);
        if (
          process.env.CAPTURE_SCREENSHOTS &&
          locale === 'nl' &&
          ['home', 'contact'].includes(route) &&
          [390, 768, 1440].includes(width)
        ) {
          await page.screenshot({
            path: `docs/screenshots/${route}-${width}.png`,
            fullPage: true,
            animations: 'disabled',
          });
        }
      }
    }
  }
});
