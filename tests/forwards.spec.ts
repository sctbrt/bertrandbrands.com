import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import { studioForward } from '../studio-forward.js';

/**
 * Old addresses. Two layers:
 *   1. studio-forward.js sends the old domain to bertrandstudio.ca (keeps the path).
 *   2. astro.config.ts sends each retired page to its closest new page.
 */

// The forwarding map, read straight from the config so this test can never drift from it.
const config = fs.readFileSync(new URL('../astro.config.ts', import.meta.url), 'utf8');
const forwards = [...config.matchAll(/'(\/[^']*)': \{ destination: '([^']+)', status: (\d+) \}/g)].map((m) => ({ from: m[1], to: m[2] }));

test.describe('the old domain forwards to the new one', () => {
  const cases: [string, string | null][] = [
    ['https://bertrandbrands.ca/', 'https://bertrandstudio.ca/'],
    ['https://bertrandbrands.ca/sudbury?utm_source=google', 'https://bertrandstudio.ca/sudbury?utm_source=google'],
    ['https://www.bertrandbrands.ca/care/gold', 'https://bertrandstudio.ca/care/gold'],
    ['https://brands.bertrandgroup.ca/', 'https://bertrandstudio.ca/'],
    ['https://www.bertrandstudio.ca/apps', 'https://bertrandstudio.ca/apps'],
    // Already in the right place.
    ['https://bertrandstudio.ca/apps', null],
    ['http://localhost:4321/intake', null],
    // Private client pages stay where clients' links and sign-ins expect them.
    ['https://bertrandbrands.ca/ncp', null],
    ['https://bertrandbrands.ca/welcome/mike-fulcher', null],
    ['https://bertrandbrands.ca/questionnaire', null],
    ['https://bertrandbrands.ca/questionnaire-confirmed', null],
    ['https://bertrandbrands.ca/booking/schedule', null],
    ['https://bertrandbrands.ca/booking/access?token=abc', null],
    ['https://bertrandbrands.ca/payment-confirmed?service=x', null],
    // Files those pages load are never forwarded.
    ['https://bertrandbrands.ca/_astro/index.abc123.css', null],
    ['https://bertrandbrands.ca/og-image.png', null],
    // A look-alike path is not a private page.
    ['https://bertrandbrands.ca/ncpx', 'https://bertrandstudio.ca/ncpx'],
  ];
  for (const [from, want] of cases) {
    test(`${from} -> ${want ?? 'stays'}`, () => {
      const url = new URL(from);
      expect(studioForward(url.hostname, url)).toBe(want);
    });
  }
});

test('the forwarding map covers every page the old site had', () => {
  expect(forwards.length).toBeGreaterThan(80);
  const from = forwards.map((f) => f.from);
  for (const old of ['/intake', '/sudbury', '/compare', '/build', '/transform', '/care', '/care/gold', '/bpos', '/therakeep', '/scottbertrand', '/group', '/sitemapX', '/work/ncp-back-office']) {
    expect(from, old).toContain(old);
  }
});

test('every forward lands on a real page (and a real spot on it)', async ({ page }) => {
  const targets = [...new Set(forwards.map((f) => f.to).filter((to) => to.startsWith('/')))];
  for (const to of targets) {
    const [path, spot] = to.split('#');
    const response = await page.goto(path || '/');
    expect(response?.status(), to).toBe(200);
    if (spot) await expect(page.locator(`#${spot}`), to).toHaveCount(1);
  }
});

test('an old address ends up on the new page', async ({ page }) => {
  // The dev server forwards with a tiny page; Vercel does it with a proper 301. Either way you land here.
  for (const [from, to] of [['/intake', '/quote'], ['/sudbury', '/websites'], ['/bpos', '/apps'], ['/work', '/work/ncp-electrical']]) {
    await page.goto(from);
    await expect(page).toHaveURL(new RegExp(`${to}$`));
  }
});
