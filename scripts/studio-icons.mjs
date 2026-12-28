/**
 * Draws Bertrand Studio's icons and share picture from the live mark, so they always match the site.
 *
 * It opens the running site in a hidden browser (the site loads the real fonts), draws each
 * picture there, and saves it into public/.
 *
 *   1. Start the site:   npm run dev -- --port 4323
 *   2. Run this:         node scripts/studio-icons.mjs            (or pass another address as the first argument)
 *
 * Makes: favicon.svg, favicon.ico, favicon-96x96.png, apple-touch-icon.png,
 *        web-app-manifest-192x192.png, web-app-manifest-512x512.png, og-bertrand-studio.png
 *
 * favicon.svg is a file on its own and cannot load web fonts, so its B is the system's bold.
 * Every PNG uses the real wordmark face.
 */
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const site = process.argv[2] || 'http://localhost:4323';
const pub = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(site + '/', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

// The mark, as the site draws it, and the site's own colours.
const kit = await page.evaluate(() => {
  const css = getComputedStyle(document.documentElement);
  const v = (n) => css.getPropertyValue(n).trim();
  return { mark: document.querySelector('#mark').innerHTML, aurora: document.querySelector('.aurora').innerHTML, ink: v('--ink'), paper: v('--paper'), plate: v('--paper-2'), accent: v('--accent') };
});
const markAt = (stroke, loop) => kit.mark.replace(/stroke-width="[\d.]+"/, `stroke-width="${stroke}"`).replace(/stroke="[^"]+"/, `stroke="${loop}"`);

/** Draw some HTML on a blank page and photograph it. */
async function shoot(file, width, height, html, { transparent = false } = {}) {
  await page.setViewportSize({ width, height });
  await page.evaluate(([h, bg]) => {
    document.body.innerHTML = h;
    document.body.style.cssText = `margin:0;padding:0;background:${bg};overflow:hidden`;
    document.documentElement.style.background = bg;
  }, [html, transparent ? 'transparent' : kit.paper]);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  const buf = await page.screenshot({ omitBackground: transparent, clip: { x: 0, y: 0, width, height } });
  if (file) fs.writeFileSync(path.join(pub, file), buf);
  return buf;
}

/** The mark on paper. `inset` is how much of the square the mark fills; `radius` rounds the corners (0 = square). */
const icon = (size, { inset, radius = 0, stroke }) =>
  `<div style="width:${size}px;height:${size}px;background:${kit.paper};border-radius:${radius * size}px;display:grid;place-items:center">` +
  `<svg viewBox="0 0 300 300" width="${size * inset}" height="${size * inset}">${markAt(stroke, kit.accent)}</svg></div>`;

// Phone and app icons fill the square: the phone rounds the corners itself.
await shoot('apple-touch-icon.png', 180, 180, icon(180, { inset: 0.92, stroke: 13 }));
await shoot('web-app-manifest-192x192.png', 192, 192, icon(192, { inset: 0.74, stroke: 13 }));
await shoot('web-app-manifest-512x512.png', 512, 512, icon(512, { inset: 0.74, stroke: 13 }));
// Browser-tab icons: a rounded paper tile, with a heavier loop so it survives at 16 pixels.
await shoot('favicon-96x96.png', 96, 96, icon(96, { inset: 1, radius: 0.22, stroke: 16 }), { transparent: true });
const ico32 = await shoot(null, 32, 32, icon(32, { inset: 1.04, radius: 0.22, stroke: 19 }), { transparent: true });
const ico16 = await shoot(null, 16, 16, icon(16, { inset: 1.08, radius: 0.22, stroke: 22 }), { transparent: true });

// favicon.ico: a small wrapper around the two PNGs above.
const pngs = [[16, ico16], [32, ico32]];
const head = Buffer.alloc(6 + 16 * pngs.length);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
let offset = head.length;
pngs.forEach(([size, buf], i) => {
  const at = 6 + 16 * i;
  head.writeUInt8(size, at); head.writeUInt8(size, at + 1); head.writeUInt8(0, at + 2); head.writeUInt8(0, at + 3);
  head.writeUInt16LE(1, at + 4); head.writeUInt16LE(32, at + 6); head.writeUInt32LE(buf.length, at + 8); head.writeUInt32LE(offset, at + 12);
  offset += buf.length;
});
fs.writeFileSync(path.join(pub, 'favicon.ico'), Buffer.concat([head, ...pngs.map(([, b]) => b)]));

// favicon.svg: same tile, system bold for the B.
const svgMark = markAt(16, kit.accent).replace(/font-family="[^"]*"/, `font-family="'Helvetica Neue', Arial, sans-serif"`);
fs.writeFileSync(path.join(pub, 'favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" rx="66" fill="${kit.paper}"/>${svgMark}</svg>\n`);

// The share picture (1200 x 630): what shows when a link is sent by text or posted.
// It is the homepage's title plate: paper, the headline in ink, and the aurora down the right side.
// (The icons above stay as they are on purpose: they are the pen's mark, and the pen stays flat orange.)
await shoot('og-bertrand-studio.png', 1200, 630, `
  <div style="position:relative;isolation:isolate;width:1200px;height:630px;background:${kit.plate};color:${kit.ink};overflow:hidden">
    <div class="aurora" style="width:52%;height:112%">${kit.aurora}</div>
    <svg viewBox="0 0 300 300" width="150" height="150" style="position:absolute;right:64px;top:52px;transform:rotate(-8deg)">${markAt(10, kit.ink)}</svg>
    <div style="position:absolute;left:80px;top:76px;font:700 88px/0.95 var(--head);letter-spacing:-0.03em;max-width:700px">Websites and apps for trades and service businesses</div>
    <div style="position:absolute;left:80px;bottom:64px;display:flex;align-items:baseline;gap:28px">
      <span style="font:700 30px/1 var(--display);letter-spacing:0.09em;text-transform:uppercase">Bertrand Studio</span>
      <span style="font:500 26px/1 var(--text)">Sudbury, Ontario</span>
    </div>
    <div style="position:absolute;left:80px;bottom:112px;font:700 28px/1 var(--head)">bertrandstudio.ca</div>
  </div>`);

await browser.close();
console.log('Icons and share picture written to public/');
