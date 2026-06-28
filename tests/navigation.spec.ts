import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('homepage loads', async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
  });

  test('current service pages load', async ({ page }) => {
    for (const path of ['/services', '/services/website-foundation', '/services/lead-system', '/services/business-systems']) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
    }
  });

  test('legacy compatibility pages load', async ({ page }) => {
    const pages = [
      '/build',
      '/build/starter-onepage',
      '/build/starter-multipage',
      '/build/fullsite-booking',
      '/transform',
      '/transform/foundation-growth',
      '/transform/smb-platform',
      '/transform/brand-platform',
      '/care',
      '/care/bronze',
      '/care/silver',
      '/care/gold',
    ];
    for (const path of pages) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
    }
  });

  test('intake page loads', async ({ page }) => {
    const response = await page.goto('/intake');
    expect(response?.status()).toBe(200);
  });

  test('intake accepts current service params', async ({ page }) => {
    await page.goto('/intake?service=lead-system');
    await expect(page).toHaveTitle(/Start a Project/i);
    await expect(page.locator('input[name="service"][value="lead-system"]')).toBeChecked();
  });

  test('intake falls back safely for unknown service params', async ({ page }) => {
    await page.goto('/intake?service=bad-value');
    await expect(page.locator('input[name="service"][value="not-sure"]')).toBeChecked();
  });

  test('confirmation pages load', async ({ page }) => {
    for (const path of ['/payment-confirmed', '/booking-confirmed', '/snapshot-confirmed', '/thanks']) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
    }
  });

  test('404 page renders', async ({ page }) => {
    const response = await page.goto('/nonexistent-page-xyz');
    expect(response?.status()).toBe(404);
  });
});
