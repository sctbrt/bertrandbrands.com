/*
  Builds the Bertrand Studio homepage comp (direction D, "Marked-up manual").
    node scripts/bertrand-studio/build-home.mjs
  Reads home.template.html, draws every illustration ahead of time with the brand-board drawing
  engine (so the page ships plain SVG and runs no drawing code), makes the portrait in AVIF, WebP
  and JPEG at two sizes, copies the NCP screenshots as they are (fine UI text smears if recompressed),
  and writes public/brand-explore/bertrand-studio/home.html.
*/
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';
import sharp from 'sharp';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const out = path.join(root, 'public/brand-explore/bertrand-studio');
const imgDir = path.join(out, 'img');
const work = path.join(root, 'src/assets/work');
mkdirSync(imgDir, { recursive: true });

const ctx = { window: {}, Math, console };
vm.createContext(ctx);
vm.runInContext(readFileSync(path.join(out, 'drawings.js'), 'utf8'), ctx);
const BS = ctx.window.BS;

const INK = '#222222', PAPER = '#F5F2EA', PAPER2 = '#EEEAE0', ACCENT = '#FF5B1A', MARKER = '#BD3E0B', GUIDE = '#A9A8A2';
const DISPLAY = "'halyard-display', 'Helvetica Neue', Arial, sans-serif";
const TEXT = "'aktiv-grotesk', 'Helvetica Neue', Arial, sans-serif";
const HAND = "'questa-sans', 'Helvetica Neue', Arial, sans-serif";
const f = BS.f;

/* ---------- the foreman's pen ---------- */
function pen(seed) {
  const r = BS.rng(seed), J = (a) => (r() * 2 - 1) * a;
  const st = `fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  return {
    loop(cx, cy, rx, ry, w, col = ACCENT) {
      const a0 = r() * 360, P = [];
      for (let i = 0; i <= 64; i++) {
        const a = ((a0 + i * (400 / 64)) * Math.PI) / 180, k = 1 + (i / 64) * 0.07;
        P.push([cx + rx * k * Math.cos(a) + J(rx * 0.012 + 0.6), cy + ry * k * Math.sin(a) + J(ry * 0.012 + 0.6)]);
      }
      return `<polyline points="${BS.ptStr(P)}" ${st} stroke="${col}" stroke-width="${w}"/>`;
    },
    arrow(x1, y1, x2, y2, w, bend = 0.12) {
      const dx = x2 - x1, dy = y2 - y1, mx = (x1 + x2) / 2 - dy * bend, my = (y1 + y2) / 2 + dx * bend;
      const ang = Math.atan2(y2 - my, x2 - mx), h = w * 4.2;
      return `<path d="M${x1} ${y1} Q${f(mx)} ${f(my)} ${x2} ${y2}" ${st} stroke="${ACCENT}" stroke-width="${w}"/>` +
        `<path d="M${f(x2 - h * Math.cos(ang - 0.5))} ${f(y2 - h * Math.sin(ang - 0.5))} L${x2} ${y2} L${f(x2 - h * Math.cos(ang + 0.5))} ${f(y2 - h * Math.sin(ang + 0.5))}" ${st} stroke="${ACCENT}" stroke-width="${w}"/>`;
    },
    label(x, y, t, size) {
      return `<text x="${x}" y="${y}" font-family="${HAND}" font-style="italic" font-size="${size}" fill="${MARKER}">${t}</text>`;
    }
  };
}

/* ---------- the circled B ---------- */
function loopPts(cx, cy, rx, ry, seed) {
  const r = BS.rng(seed), P = [];
  for (let i = 0; i <= 72; i++) {
    const a = ((200 + i * (410 / 72)) * Math.PI) / 180, k = 1 + (i / 72) * 0.09;
    P.push([cx + rx * k * Math.cos(a) + (r() - 0.5) * 2, cy + ry * k * Math.sin(a) + (r() - 0.5) * 2]);
  }
  return BS.ptStr(P);
}
const markBody = (font, w) =>
  `<text x="150" y="208" text-anchor="middle" font-family="${font}" font-weight="700" font-size="164" fill="${INK}">B</text>` +
  `<polyline points="${loopPts(152, 150, 98, 84, 7)}" fill="none" stroke="${ACCENT}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-8 152 150)"/>`;
const MARK_SYMBOL = `<symbol id="mark" viewBox="0 0 300 300">${markBody(DISPLAY, 12)}</symbol>`;
// a favicon cannot load web fonts, so its B falls back to a system bold
writeFileSync(path.join(imgDir, 'favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" rx="66" fill="${PAPER}"/>${markBody("'Helvetica Neue', Arial, sans-serif", 16)}</svg>\n`);

/* ---------- NCP, marked up on the live site ---------- */
// desktop: viewBox 1440 x 1070, screenshot (1440 x 900) placed at y = 170, notes in the paper margin above
function ncpDesk() {
  const p = pen(11), W = 3.4, S = 34, Y = 170;
  return `<svg viewBox="0 0 1440 1070" aria-hidden="true" focusable="false">` +
    p.label(60, 66, 'Says what they do in one line', S) + p.arrow(96, 88, 76, Y + 272, W, 0.14) +
    p.label(600, 56, '24/7 line, first thing you see', S) + p.arrow(820, 76, 900, Y - 2, W) + p.loop(921, Y + 18, 80, 18, W) +
    p.label(1180, 50, 'One clear', S) + p.label(1180, 90, 'next step', S) + p.arrow(1250, 110, 1258, Y + 38, W, -0.1) + p.loop(1259, Y + 81, 98, 34, W) +
    `</svg>`;
}
// phone: viewBox 780 x 2010, screenshot (780 x 1600) placed at y = 170, one note above and one below
function ncpPhone() {
  const p = pen(23), W = 5.2, S = 46, Y = 170;
  return `<svg viewBox="0 0 780 2010" aria-hidden="true" focusable="false">` +
    p.label(150, 70, '24/7 line, first thing you see', S) + p.arrow(360, 92, 420, Y + 4, W, -0.12) + p.loop(495, Y + 36, 118, 26, W) +
    p.label(24, 1950, 'Call button always in reach', S) + p.arrow(140, 1904, 170, Y + 1592, W, -0.1) + p.loop(205, Y + 1530, 186, 58, W) +
    `</svg>`;
}

/* ---------- what you get: a website pulled apart ---------- */
const EXPLODED = BS.svg(BS.OBJ.exploded(), 'sketch', {
  vb: '0 0 780 600', ink: INK, paper: PAPER2, accent: ACCENT, guide: GUIDE, seed: 8,
  label: 'A website pulled apart into five layers: header and call button, headline and job photos, services, contact form, and domain, hosting and speed.',
  under: BS.OBJ.explodedGuides('#8E8D88'),
  // short labels, set large enough to stay readable when the drawing shrinks on a phone; the list beside it gives the detail
  over: BS.OBJ.explodedCallouts(INK, ['Header', 'Headline', 'Services', 'Contact form', 'Hosting'], DISPLAY, true)
    .replace(/font-size="15"/g, 'font-size="24"').replace(/<text x="([\d.]+)" y="([\d.]+)"/g, (m, x, y) => `<text x="${x}" y="${f(+y + 3)}"`) +
    pen(9).loop(395, 150, 40, 20, 2.3)
});

/* ---------- an app for your business: the same app in the office and on site ---------- */
const APP = BS.svg([...BS.place(BS.OBJ.laptop(), 2.6, 0, 50), ...BS.place(BS.OBJ.phoneFlat(), 1.75, 470, 40)], 'sketch', {
  vb: '0 0 720 480', ink: INK, paper: PAPER2, accent: ACCENT, guide: GUIDE, seed: 21,
  label: 'The same business app on a laptop in the office and on a phone on site.',
  over: `<text x="250" y="30" text-anchor="middle" font-family="${DISPLAY}" font-size="24" font-weight="600" fill="${INK}">In the office</text>` +
        `<text x="645" y="30" text-anchor="middle" font-family="${DISPLAY}" font-size="24" font-weight="600" fill="${INK}">On site</text>`
});

/* ---------- who it's for: one drawing per kind of business ---------- */
const TRADES = [['bulb', 'Electricians'], ['wrench', 'Plumbers'], ['level', 'General contractors'], ['hammer', 'Renovation and carpentry'], ['phone', 'Any business customers call']]
  .map(([o, name], i) => `<li>${BS.svg(BS.OBJ[o](), 'sketch', { ink: INK, paper: PAPER, accent: ACCENT, guide: GUIDE, seed: 30 + i, guideRate: 0.45 })
    .replace(/role="img" aria-label=""/, 'aria-hidden="true" focusable="false"')}<span>${name}</span></li>`).join('');

/* ---------- the markup kit: four marks, each with one meaning (real text, so it stays readable) ---------- */
function kit() {
  const st = `fill="none" stroke="${ACCENT}" stroke-linecap="round" stroke-linejoin="round"`;
  const icon = (body) => `<svg viewBox="0 0 48 32" width="40" height="27" aria-hidden="true" focusable="false">${body}</svg>`;
  const items = [
    [`<polyline points="${loopPts(24, 16, 19, 11, 3)}" ${st} stroke-width="2.4" transform="rotate(-6 24 16)"/>`, 'This matters'],
    [`<path d="M14 17 l7 8 l15 -19" ${st} stroke-width="2.8"/>`, 'Done'],
    [`<path d="M8 27 Q16 6 40 7 M32 1 L41 7 L32 13" ${st} stroke-width="2.4"/>`, 'Look here'],
    [`<rect x="4" y="9" width="40" height="5" rx="1" fill="#CFCBC2"/><path d="M3 22 q5 -4 10 0 t10 0 t10 0 t10 0" ${st} stroke-width="2.2"/>`, 'Reword this']
  ];
  return `<ul class="kit" aria-label="The markup kit">${items.map(([b, t]) => `<li>${icon(b)}<span>${t}</span></li>`).join('')}</ul>`;
}

/* ---------- images ---------- */
for (const name of ['ncp-after.jpeg', 'ncp-after-mobile.jpeg', 'ncp-before.jpeg']) copyFileSync(path.join(work, name), path.join(imgDir, name));
const portrait = path.join(work, 'scott-portrait-smiling.png');
for (const w of [480, 840]) {
  await sharp(portrait).resize(w).avif({ quality: 55, effort: 6 }).toFile(path.join(imgDir, `scott-${w}.avif`));
  await sharp(portrait).resize(w).webp({ quality: 78 }).toFile(path.join(imgDir, `scott-${w}.webp`));
}
await sharp(portrait).resize(840).flatten({ background: PAPER2 }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(imgDir, 'scott-840.jpg'));

/* ---------- write the page ---------- */
const tokens = { MARK_SYMBOL, NCP_DESK: ncpDesk(), NCP_PHONE: ncpPhone(), EXPLODED, APP, TRADES, KIT: kit() };
let html = readFileSync(path.join(here, 'home.template.html'), 'utf8');
for (const [k, v] of Object.entries(tokens)) {
  if (!html.includes(`{{${k}}}`)) throw new Error(`template is missing {{${k}}}`);
  html = html.replace(`{{${k}}}`, v);
}
if (/\{\{[A-Z_]+\}\}/.test(html)) throw new Error('unfilled token left in the template');
writeFileSync(path.join(out, 'home.html'), html);
console.log('wrote home.html', (html.length / 1024).toFixed(1) + ' KB');

/* ---------- comparison variant (Dec 27: NCP's orange and the studio's orange clash). Scott chose black and white
   client work instead (now in the template); the blue pen stays only so clash.html can show the other route. ---------- */
// pen-blue: the studio's pen becomes an editor's blue pencil, opposite orange on the colour wheel
const swapPen = (h, p) => h
  .replaceAll('#FF5B1A', p.accent).replaceAll('#BD3E0B', p.marker).replaceAll('#FF7A45', p.hover)
  .replace('--on-accent: var(--ink);', `--on-accent: ${p.on};`);
const VARIANTS = {
  'pen-blue': (h) => swapPen(h, { accent: '#2F5BE0', marker: '#2A52CC', hover: '#2449B8', on: '#FFFFFF' }),
};
for (const [name, fn] of Object.entries(VARIANTS)) {
  const v = fn(html);
  if (v === html) throw new Error(`variant ${name} changed nothing`);
  writeFileSync(path.join(out, `home-${name}.html`), v.replace('<meta name="robots"', `<!-- comparison variant: ${name} -->\n<meta name="robots"`));
  console.log(`wrote home-${name}.html`);
}
