import { test, expect } from '@playwright/test';

/** Getting around: the header on a computer, the Menu and the call bar on a phone. */
const isPhone = (width?: number) => (width ?? 1280) < 700;

test('on a computer the header has the pages, the phone number and Get a quote', async ({ page }) => {
  test.skip(isPhone(page.viewportSize()?.width), 'computer layout');
  await page.goto('/apps');
  const nav = page.locator('.hdr .nav');
  await expect(nav.getByRole('link', { name: 'Websites' })).toHaveAttribute('href', '/websites');
  await expect(nav.getByRole('link', { name: 'Apps' })).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('.hdr a[href="tel:+17054133705"]').first()).toBeVisible();
  await page.locator('.hdr .hdr-quote').click();
  await expect(page).toHaveURL(/\/quote$/);
});

test('on a phone the pages are behind Menu, which opens and closes', async ({ page }) => {
  test.skip(!isPhone(page.viewportSize()?.width), 'phone layout');
  await page.goto('/websites', { waitUntil: 'networkidle' });
  await expect(page.locator('.hdr .nav')).toBeHidden();
  const menu = page.locator('.menu');
  await page.locator('.menu summary').click();
  await expect(menu).toHaveAttribute('open', '');
  await expect(page.locator('.menu-panel a')).toHaveCount(6);
  await page.keyboard.press('Escape');
  await expect(menu).not.toHaveAttribute('open', '');
  await page.locator('.menu summary').click();
  await page.locator('.menu-panel a', { hasText: 'Apps' }).click();
  await expect(page).toHaveURL(/\/apps$/);
});

test('on a phone the call bar stays on screen with Call and Get a quote', async ({ page }) => {
  test.skip(!isPhone(page.viewportSize()?.width), 'phone layout');
  await page.goto('/');
  const bar = page.locator('.callbar');
  await expect(bar).toHaveCSS('position', 'fixed');
  await expect(bar.locator('a[href="tel:+17054133705"]')).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(bar.getByRole('link', { name: 'Get a quote' })).toBeVisible();
});

test('the keyboard reaches a skip link first', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveText(/skip/i);
});

test('the homepage links through to every other page', async ({ page }) => {
  await page.goto('/');
  for (const href of ['/websites', '/apps', '/work/ncp-electrical', '/quote', '/privacy',
    '/websites-for-electricians-sudbury', '/websites-for-plumbers-sudbury', '/websites-for-general-contractors-sudbury', '/websites-for-hvac-companies-sudbury']) {
    expect(await page.locator(`a[href="${href}"]`).count(), href).toBeGreaterThan(0);
  }
});

test('the website drawing starts closed and pulls apart when it is scrolled to', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const drawing = page.locator('.pull');
  await expect(drawing).toHaveClass(/is-shut/);
  await drawing.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.querySelector('.pull')!.scrollIntoView({ block: 'center' }));
  await expect(drawing).toHaveClass(/is-live/);
  await expect(drawing).not.toHaveClass(/is-shut/);
  // every label ends up showing
  for (const word of await drawing.locator('.x-word').all()) await expect(word).toHaveCSS('opacity', '1');
});

test('with motion turned off the website drawing is simply open', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/websites', { waitUntil: 'networkidle' });
  await expect(page.locator('.pull')).not.toHaveClass(/is-shut|is-live/);
  await expect(page.locator('.pull .x-word')).toHaveCount(5);
});
