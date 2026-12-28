#!/usr/bin/env node
/**
 * BB-Web-02 privacy check for image files (Addendum A). Runs before every
 * build, after check-dashes. The words on the page are checked inside the
 * build itself, by src/web-02/checks.ts.
 *
 * Every file in public/assets/work/ncp-electrical/ must
 *   1. have been placed by the image script (npm run web02:images), so it
 *      was looked at before it went up, and
 *   2. carry no hidden metadata: no camera details, GPS, dates or editing
 *      history.
 * The case study PDF (npm run web02:pdf) must be under 5 MB and must be the
 * only file in the preview folder, so nothing unchecked goes up beside it.
 *
 * Any problem stops the build and names the file.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, parse } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIR = join(ROOT, 'public/assets/work/ncp-electrical');
const MANIFEST = join(ROOT, 'src/web-02/placed-images.json');

const placed = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};
const expected = new Set();
for (const img of Object.values(placed)) {
  const name = img.base.split('/').pop();
  for (const w of img.widths) {
    expected.add(`${name}-${w}.webp`);
    expected.add(`${name}-${w}.jpg`);
  }
}

const files = existsSync(DIR) ? readdirSync(DIR).filter((f) => !f.startsWith('.')) : [];
const problems = [];

for (const f of files) {
  if (!expected.has(f)) {
    problems.push(`${f}: was not placed by the image script. Remove it, or put the original in web-02-originals/ncp-electrical/ and run npm run web02:images.`);
  }
}
for (const name of expected) {
  if (!files.includes(name)) problems.push(`${name}: is listed in placed-images.json but missing. Run npm run web02:images again.`);
}

if (files.length) {
  const { default: sharp } = await import('sharp');
  for (const f of files) {
    if (!['.jpg', '.jpeg', '.png', '.webp', '.avif', '.tif', '.tiff', '.gif'].includes(parse(f).ext.toLowerCase())) continue;
    const meta = await sharp(join(DIR, f)).metadata();
    const hidden = ['exif', 'iptc', 'xmp'].filter((k) => meta[k]);
    if (hidden.length) problems.push(`${f}: still carries hidden ${hidden.join(' and ').toUpperCase()} metadata.`);
  }
}

/* The PDF. Its words are the case study page's own, checked in the build. */
const BASE = readFileSync(join(ROOT, 'src/web-02/paths.ts'), 'utf8').match(/export const BASE = '([^']*)'/)?.[1] ?? '';
const PDF = join(ROOT, 'public', BASE, 'work/ncp-electrical.pdf');
const stampFile = join(ROOT, 'src/web-02/pdf-stamp.json');
const stamped = existsSync(stampFile) && JSON.parse(readFileSync(stampFile, 'utf8')).stamp;
if (existsSync(PDF)) {
  const mb = statSync(PDF).size / 1024 / 1024;
  if (mb >= 5) problems.push(`ncp-electrical.pdf: is ${mb.toFixed(1)} MB; it must be under 5 MB.`);
} else if (stamped) {
  problems.push('ncp-electrical.pdf: is missing. Run npm run web02:pdf.');
}
if (BASE) {
  const previewDir = join(ROOT, 'public', BASE);
  const stray = [];
  const walk = (d) => {
    if (!existsSync(d)) return;
    for (const f of readdirSync(d)) {
      const abs = join(d, f);
      if (statSync(abs).isDirectory()) walk(abs);
      else if (abs !== PDF && !f.startsWith('.')) stray.push(abs.slice(ROOT.length));
    }
  };
  walk(previewDir);
  for (const f of stray) problems.push(`${f}: only the case study PDF belongs in public${BASE}. Remove this file.`);
}

if (problems.length) {
  console.error('web-02 privacy: these files cannot ship yet.\n  ' + problems.join('\n  '));
  process.exit(1);
}
console.log(`web-02 privacy: clean (${files.length} image file${files.length === 1 ? '' : 's'}, PDF ${existsSync(PDF) ? 'checked' : 'not made yet'})`);
