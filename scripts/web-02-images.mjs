#!/usr/bin/env node
/**
 * BB-Web-02: turns Scott's original NCP images into the web copies.
 *
 *   npm run web02:images
 *
 * Claude looks at every original for private details before running this.
 * For each image in the ncpImages list in src/web-02/content.ts, it:
 *   1. finds the original in web-02-originals/ncp-electrical/ by name (the
 *      extension can differ: a PNG can fill a .jpg slot),
 *   2. turns it upright and drops all hidden metadata (camera, GPS, dates,
 *      editing software),
 *   3. writes WebP copies with JPEG fallbacks at up to three widths into
 *      public/assets/work/ncp-electrical/,
 *   4. records what it placed in src/web-02/placed-images.json, which the
 *      pages read. An image not recorded there shows as a grey box.
 * It warns, without stopping, when an original is smaller than the minimum
 * size or a different shape from its slot.
 */
import sharp from 'sharp';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, parse } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ncpImages } from '../src/web-02/content.ts';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const IN = join(ROOT, 'web-02-originals/ncp-electrical');
const OUT_DIR = 'assets/work/ncp-electrical';
const OUT = join(ROOT, 'public', OUT_DIR);
const MANIFEST = join(ROOT, 'src/web-02/placed-images.json');
const WIDTHS = [640, 1280, 2400];
const IMAGE_TYPES = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff']);

mkdirSync(OUT, { recursive: true });
const originals = existsSync(IN)
  ? readdirSync(IN).filter((f) => IMAGE_TYPES.has(parse(f).ext.toLowerCase()))
  : [];
const placed = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};

let made = 0;
for (const [code, def] of Object.entries(ncpImages)) {
  const base = parse(def.file).name;
  const original = originals.find((f) => parse(f).name.toLowerCase() === base.toLowerCase());
  if (!original) {
    console.log(`${code}  ${def.file}: no original yet, stays a grey box`);
    continue;
  }

  const src = join(IN, original);
  const meta = await sharp(src).metadata();
  const sideways = (meta.orientation ?? 1) >= 5;
  const w = sideways ? meta.height : meta.width;
  const h = sideways ? meta.width : meta.height;

  const [rw, rh] = def.ratio.split(':').map(Number);
  if (Math.abs(w / h - rw / rh) / (rw / rh) > 0.02) {
    console.warn(`${code}  ${original}: is ${w} x ${h}, not the ${def.ratio} shape of its slot. It will be cropped to fit on the page.`);
  }
  if (w < def.min[0] || h < def.min[1]) {
    console.warn(`${code}  ${original}: is ${w} x ${h}, smaller than the ${def.min[0]} x ${def.min[1]} minimum. It may look soft on large screens.`);
  }

  for (const f of readdirSync(OUT)) {
    if (f.startsWith(`${base}-`)) rmSync(join(OUT, f));
  }

  const top = Math.min(w, WIDTHS[WIDTHS.length - 1]);
  const widths = [...new Set([...WIDTHS.filter((x) => x < top), top])];
  for (const width of widths) {
    // sharp writes no metadata unless asked to, so every copy leaves clean.
    const resized = () => sharp(src).rotate().resize({ width, withoutEnlargement: true });
    await resized().webp({ quality: 78 }).toFile(join(OUT, `${base}-${width}.webp`));
    await resized().flatten({ background: '#0a0a0a' }).jpeg({ quality: 80, mozjpeg: true }).toFile(join(OUT, `${base}-${width}.jpg`));
  }

  placed[code] = { base: `/${OUT_DIR}/${base}`, widths, width: top, height: Math.round((top * h) / w) };
  console.log(`${code}  ${original}: placed at ${widths.join(', ')} px wide`);
  made++;
}

writeFileSync(MANIFEST, JSON.stringify(placed, null, 2) + '\n');
console.log(`\n${made} image${made === 1 ? '' : 's'} placed. Next run npm run web02:pdf so the PDF gets the new pictures, then build; the build checks every copy for leftover metadata.`);
