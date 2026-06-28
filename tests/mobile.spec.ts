import { test, expect } from '@playwright/test';

test.describe('Mobile', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('mobile menu toggles', async ({ page }) => {
    await page.goto('/services');
    const toggle = page.locator('.header__toggle');
    await expect(toggle).toBeVisible();
    await toggle.click();
    const nav = page.locator('.header__nav');
    await expect(nav).toHaveClass(/is-open/);
    await page.keyboard.press('Escape');
    await expect(nav).not.toHaveClass(/is-open/);
  });

  test('phone CTA exists in mobile nav', async ({ page }) => {
    await page.goto('/services');
    await page.locator('.header__toggle').click();
    const callLink = page.locator('.header__link--cta-call');
    await expect(callLink).toBeVisible();
    await expect(callLink).toHaveAttribute('href', /^tel:/);
  });

  test('theme control exists in mobile nav', async ({ page }) => {
    await page.goto('/services');
    await page.locator('.header__toggle').click();
    await expect(page.locator('.header__nav.is-open [data-theme-toggle]')).toBeVisible();
  });
});

test.describe('Device capability routing', () => {
  test.describe('tablet touch', () => {
    test.use({ viewport: { width: 1194, height: 834 }, hasTouch: true, isMobile: false });

    test('uses the app drawer and swipeable service paths', async ({ page }) => {
      await page.goto('/services');

      await expect(page.locator('html')).toHaveAttribute('data-experience', 'app');
      await expect(page.locator('.header__toggle')).toBeVisible();
      await expect(page.locator('.header__nav')).toBeHidden();

      await page.locator('.header__toggle').click();
      await page.waitForTimeout(700);
      const drawerMetrics = await page.evaluate(() => {
        const glass = document.querySelector('.header__glass')?.getBoundingClientRect();
        const nav = document.querySelector('.header__nav')?.getBoundingClientRect();
        const pill = document.querySelector('.header__nav-pill')?.getBoundingClientRect();

        return {
          glassX: Math.round(glass?.x || 0),
          glassWidth: Math.round(glass?.width || 0),
          navHeight: Math.round(nav?.height || 0),
          pillX: Math.round(pill?.x || 0),
          pillWidth: Math.round(pill?.width || 0),
        };
      });

      expect(drawerMetrics.navHeight).toBeGreaterThanOrEqual(800);
      expect(Math.abs(drawerMetrics.glassX - drawerMetrics.pillX)).toBeLessThanOrEqual(2);
      expect(Math.abs(drawerMetrics.glassWidth - drawerMetrics.pillWidth)).toBeLessThanOrEqual(2);

      const ledger = page.locator('.offer-ledger');
      await expect(ledger).toHaveCSS('display', 'flex');
      await expect(ledger).toHaveCSS('overflow-x', 'auto');
    });
  });

  test.describe('desktop cursor', () => {
    test.use({ viewport: { width: 1366, height: 900 }, hasTouch: false, isMobile: false });

    test('keeps the website navigation and grid experience', async ({ page }) => {
      await page.goto('/?skip');

      await expect(page.locator('html')).toHaveAttribute('data-experience', 'web');
      await expect(page.locator('.header__toggle')).toBeHidden();
      await expect(page.locator('.header__nav')).toBeVisible();
      await expect(page.locator('.service-doors')).toHaveCSS('display', 'grid');
      await expect(page.locator('.service-doors')).toHaveCSS('overflow-x', 'visible');
    });
  });
});
