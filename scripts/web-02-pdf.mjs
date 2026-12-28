#!/usr/bin/env node
/**
 * Makes the NCP Electrical case study PDF (BB-Web-02 Addendum A).
 *
 *   npm run web02:pdf
 *
 * Run it after changing the case study copy in src/web-02/content.ts or after
 * placing new pictures (npm run web02:images). The build stops with a plain
 * message if the PDF is out of date, so it cannot ship saying something
 * different from the page.
 *
 * How it works: it opens a private copy of the site on this computer, loads
 * the case study page and prints it to a Letter PDF using the page's own print
 * rules (light paper, the results beside the quick facts on page 1, the email
 * and page address on the last page). Because the PDF is the page printed,
 * the words always match.
 *
 * Needs an internet connection: the page's fonts come from Google Fonts.
 */
import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dev } from 'astro';
import { chromium } from '@playwright/test';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const STAMP_FILE = join(ROOT, 'src/web-02/pdf-stamp.json');
const MAX_BYTES = 5 * 1024 * 1024;
const PAGES_WANTED = [4, 6];
/* Pictures go in at 1280 px wide at most: sharp on paper, and it keeps the file small. */
const PDF_IMAGE_WIDTH = 1280;

/* The preview address prefix lives in paths.ts; read it so this never drifts. */
const BASE = readFileSync(join(ROOT, 'src/web-02/paths.ts'), 'utf8').match(/export const BASE = '([^']*)'/)?.[1] ?? '';
const PAGE = `${BASE}/work/ncp-electrical`;

function fail(msg) {
  console.error(`\nweb-02 PDF: ${msg}`);
  process.exitCode = 1;
}

console.log('Opening a private preview of the site on this computer...');
process.env.WEB02_MAKING_PDF = '1';
const server = await dev({
  root: ROOT,
  logLevel: 'error',
  server: { host: '127.0.0.1', port: 4329 },
  devToolbar: { enabled: false },
});
const origin = `http://127.0.0.1:${server.address.port}`;
let browser;

try {
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 816, height: 1056 } });
  const res = await page.goto(origin + PAGE, { waitUntil: 'networkidle' });
  if (!res || !res.ok()) throw new Error(`the case study page did not load (${res ? res.status() : 'no answer'}).`);
  await page.emulateMedia({ media: 'print' });

  /* Use the JPEG copy of each picture: a PDF keeps JPEGs as they are, but
     turns WebP into far bigger files. Every picture loads now, not on scroll. */
  await page.evaluate((maxW) => {
    for (const s of document.querySelectorAll('picture source')) s.remove();
    for (const img of document.images) {
      const options = (img.getAttribute('srcset') || '')
        .split(',')
        .map((c) => c.trim().split(/\s+/))
        .filter((c) => c[0] && c[1])
        .map(([url, w]) => ({ url, w: parseInt(w, 10) }))
        .sort((a, b) => a.w - b.w);
      if (options.length) {
        const pick = [...options].reverse().find((o) => o.w <= maxW) || options[0];
        img.removeAttribute('srcset');
        img.removeAttribute('sizes');
        img.src = pick.url;
      }
      img.loading = 'eager';
    }
  }, PDF_IMAGE_WIDTH);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 30000 });
  await page.evaluate(() => document.fonts.ready);

  const info = await page.evaluate(() => {
    const el = document.querySelector('[data-pdf-stamp]');
    const a = document.querySelector('a[download]');
    return {
      stamp: el ? el.getAttribute('data-pdf-stamp') : '',
      href: a ? a.getAttribute('href') : '',
      broken: [...document.images].filter((i) => !i.naturalWidth).map((i) => i.getAttribute('src')),
      pictures: document.images.length,
      boxes: document.querySelectorAll('.case-img--empty').length,
      fontsMissing: ['Space Grotesk', 'JetBrains Mono', 'Fraunces'].filter(
        (f) => ![...document.fonts].some((ff) => ff.family.replace(/"/g, '') === f && ff.status === 'loaded'),
      ),
    };
  });

  if (!info.stamp) throw new Error('the page has no content stamp. Was the case study page changed?');
  if (!info.href || !info.href.endsWith('.pdf')) throw new Error('could not find the download button on the page.');
  if (info.broken.length) throw new Error(`these pictures did not load: ${info.broken.join(', ')}`);
  if (info.fontsMissing.length) {
    throw new Error(`these fonts did not load: ${info.fontsMissing.join(', ')}. Check the internet connection and run it again.`);
  }

  const out = join(ROOT, 'public', info.href);
  mkdirSync(dirname(out), { recursive: true });
  await page.pdf({
    path: out,
    format: 'Letter',
    printBackground: true,
    preferCSSPageSize: true,
    tagged: true,
    outline: true,
  });

  const bytes = statSync(out).size;
  const raw = readFileSync(out, 'latin1');
  const pages = (raw.match(/\/Type\s*\/Page(?![a-zA-Z])/g) || []).length;
  const mb = (bytes / 1024 / 1024).toFixed(2);

  console.log(`\nCase study PDF made: ${relative(ROOT, out)}`);
  console.log(`  ${pages} pages, ${mb} MB`);
  console.log(`  Pictures in place: ${info.pictures} of 8${info.boxes ? ` (${info.boxes} still show as grey boxes)` : ''}`);

  if (bytes > MAX_BYTES) {
    fail(`the PDF is ${mb} MB; it must be under 5 MB. Tell Claude so the pictures can be made smaller.`);
  } else {
    writeFileSync(
      STAMP_FILE,
      JSON.stringify({ note: 'Written by npm run web02:pdf. Do not edit by hand.', stamp: info.stamp, pages, bytes }, null, 2) + '\n',
    );
    if (pages < PAGES_WANTED[0] || pages > PAGES_WANTED[1]) {
      console.warn(`  Note: the brief asks for ${PAGES_WANTED[0]} to ${PAGES_WANTED[1]} pages. Tell Claude so the layout can be adjusted.`);
    }
    console.log('  The build will now accept it. Build the site next.');
  }
} catch (err) {
  fail(err.message);
} finally {
  if (browser) await browser.close();
  await server.stop();
}
