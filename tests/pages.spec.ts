import { test, expect } from '@playwright/test';

/**
 * Every public Bertrand Studio page, on a computer and on a phone.
 * These are the rules the site promises to keep, so a failure here is a real problem:
 * one clear heading, nothing running off the side of the screen, no broken pictures,
 * the phone number always there, no prices, and the right address for search engines.
 */
const ORIGIN = 'https://bertrandstudio.ca';

const pages = [
  '/',
  '/websites',
  '/apps',
  '/work/ncp-electrical',
  '/quote',
  '/websites-for-electricians-sudbury',
  '/websites-for-plumbers-sudbury',
  '/websites-for-general-contractors-sudbury',
  '/websites-for-hvac-companies-sudbury',
  '/privacy',
  '/thanks',
];

for (const path of pages) {
  test(`${path} holds the site's rules`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(e.message));

    const response = await page.goto(path, { waitUntil: 'networkidle' });
    expect(response?.status()).toBe(200);

    await expect(page.locator('#main h1, main h1')).toHaveCount(1);
    await expect(page).toHaveTitle(/Bertrand Studio/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', ORIGIN + path);
    // A page search engines list needs a proper description (the thank-you page is not listed).
    if (path !== '/thanks') await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{50,}/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', `${ORIGIN}/og-bertrand-studio.png`);

    // The phone number is always in reach.
    expect(await page.locator('a[href="tel:+17054133705"]').count()).toBeGreaterThan(0);

    // Scroll the whole page so lazy pictures load, then check none are broken.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
      window.scrollTo(0, 0);
    });
    await page.waitForLoadState('networkidle');
    const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
    expect(broken).toEqual([]);

    // Nothing runs off the side of the screen.
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);

    // No prices: not in the words, and not in the data search engines read.
    const text = await page.locator('body').innerText();
    expect(text).not.toMatch(/\$\s?\d/);
    const html = await page.content();
    expect(html).not.toMatch(/"price"|priceCurrency|priceRange/);

    // The old name appears only where the name change is explained.
    if (path !== '/privacy') expect(text).not.toContain('Bertrand Brands');

    expect(errors).toEqual([]);
  });
}

test('search engines are told not to list the thank-you page', async ({ page }) => {
  await page.goto('/thanks');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
});

test('an unknown address gets the page-not-found page, with ways back', async ({ page }) => {
  const response = await page.goto('/no-such-page');
  expect(response?.status()).toBe(404);
  await expect(page.locator('#main h1, main h1')).toHaveText("That page isn't here");
  await expect(page.locator('main a[href="/websites"]').first()).toBeVisible();
});

// Honesty: NCP Electrical is an electrician. The other trade pages must say so plainly.
for (const path of [
  '/websites-for-plumbers-sudbury',
  '/websites-for-general-contractors-sudbury',
  '/websites-for-hvac-companies-sudbury',
]) {
  test(`${path} does not pass NCP off as that trade`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('main')).toContainText(/NCP Electrical is an electrical contractor, not an? /);
    await expect(page.locator('main')).toContainText('a fellow Sudbury trade');
  });
}

test("a client's app screens show in their own colours", async ({ page }) => {
  await page.goto('/apps', { waitUntil: 'networkidle' });
  const img = page.locator('.screen.cw img').first();
  await img.scrollIntoViewIfNeeded();
  await expect(img).toHaveCSS('filter', 'none');
});

test('on a phone the call button turns violet while an app screen is in view', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) > 640, 'phone layout');
  await page.goto('/apps', { waitUntil: 'networkidle' });
  const call = page.locator('.callbar .btn-call');
  await expect(page.locator('.callbar')).not.toHaveClass(/is-cool/);
  await page.locator('.phones.cw').scrollIntoViewIfNeeded();
  await expect(page.locator('.callbar')).toHaveClass(/is-cool/);
  await expect(call).toHaveCSS('background-color', 'rgb(124, 58, 237)');
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator('.callbar')).not.toHaveClass(/is-cool/);
});
