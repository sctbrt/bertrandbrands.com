#!/usr/bin/env node
/**
 * BB-Web-02 copy rule: no em dashes (U+2014) or en dashes (U+2013) anywhere in
 * the redesign tree: copy, code comments, alt text. Runs before every build.
 *
 * Scoped to the BB-Web-02 files only. The rest of the repo predates the rule
 * and is full of them; widening the scope would break the build for the live
 * site's pages. Add paths here as the redesign grows.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SCOPE = [
  'src/web-02',
  'src/pages/web-02',
  'scripts/check-dashes.mjs',
  'scripts/web-02-images.mjs',
  'scripts/web-02-privacy.mjs',
  'scripts/web-02-pdf.mjs',
  'web-02-originals/README.txt',
];
/** Addendum A: file names too. These folders hold images and the PDF, so only their names are read. */
const NAME_ONLY = ['public/assets/work/ncp-electrical', 'public/web-02'];
const EN = String.fromCharCode(0x2013);
const EM = String.fromCharCode(0x2014);
const BAD = new RegExp('[' + EN + EM + ']');

function walk(p, out) {
  const abs = join(ROOT, p);
  const st = statSync(abs);
  if (st.isDirectory()) {
    for (const f of readdirSync(abs)) walk(join(p, f), out);
  } else {
    out.push(p);
  }
  return out;
}

const files = SCOPE.flatMap((p) => {
  try { return walk(p, []); } catch { return []; }
});

const named = NAME_ONLY.flatMap((p) => {
  try { return walk(p, []); } catch { return []; }
});

let hits = 0;
for (const f of [...files, ...named]) {
  if (BAD.test(f)) {
    hits++;
    console.error(`${f}: dash in the file name`);
  }
}
for (const f of files) {
  const lines = readFileSync(join(ROOT, f), 'utf8').split('\n');
  lines.forEach((line, i) => {
    if (BAD.test(line)) {
      hits++;
      const which = line.includes(EM) ? 'em dash' : 'en dash';
      console.error(`${relative(ROOT, join(ROOT, f))}:${i + 1}: ${which}: ${line.trim()}`);
    }
  });
}

if (hits) {
  console.error(`\ncheck-dashes: ${hits} dash${hits === 1 ? '' : 'es'} found in ${files.length} BB-Web-02 files. Use commas, periods, or colons.`);
  process.exit(1);
}
console.log(`check-dashes: clean (${files.length} BB-Web-02 files)`);
