/**
 * Bertrand Studio artwork, drawn at build time.
 *
 * Runs the drawing engine (drawings.js) once, in Node, and hands the page finished SVG strings,
 * so visitors download plain markup and no drawing code. Ported from the homepage comp's
 * build script (scripts/bertrand-studio/build-home.mjs, Dec 27 2026); from here on this file is
 * the source of truth for the site's drawings.
 *
 * Board D, "Marked-up manual" (locked Dec 27): ink drawings on shop paper, marked up with one
 * safety-orange pen. Every mark means something (Scott's rule): a loop means "this matters",
 * an arrow means "look here".
 */
import vm from 'node:vm';
import engineSource from './drawings.js?raw';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Engine = any;

const ctx: { window: { BS?: Engine } } & Record<string, unknown> = { window: {}, Math, console };
vm.createContext(ctx);
vm.runInContext(engineSource, ctx);
const BS: Engine = ctx.window.BS;

export const colours = {
  ink: '#222222',
  paper: '#F5F2EA',
  paper2: '#EEEAE0',
  accent: '#FF5B1A',
  marker: '#BD3E0B',
  guide: '#A9A8A2',
};
const { ink: INK, paper: PAPER, paper2: PAPER2, accent: ACCENT, marker: MARKER, guide: GUIDE } = colours;
const DISPLAY = "'halyard-display', 'Helvetica Neue', Arial, sans-serif";
const HAND = "'questa-sans', 'Helvetica Neue', Arial, sans-serif";
const f: (n: number) => number = BS.f;

/* ---------- the studio's pen: loops, arrows and handwritten notes ---------- */
function pen(seed: number) {
  const r = BS.rng(seed);
  const J = (a: number) => (r() * 2 - 1) * a;
  const st = `fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  return {
    loop(cx: number, cy: number, rx: number, ry: number, w: number, col = ACCENT) {
      const a0 = r() * 360;
      const P: number[][] = [];
      for (let i = 0; i <= 64; i++) {
        const a = ((a0 + i * (400 / 64)) * Math.PI) / 180, k = 1 + (i / 64) * 0.07;
        P.push([cx + rx * k * Math.cos(a) + J(rx * 0.012 + 0.6), cy + ry * k * Math.sin(a) + J(ry * 0.012 + 0.6)]);
      }
      return `<polyline points="${BS.ptStr(P)}" ${st} stroke="${col}" stroke-width="${w}"/>`;
    },
    arrow(x1: number, y1: number, x2: number, y2: number, w: number, bend = 0.12) {
      const dx = x2 - x1, dy = y2 - y1, mx = (x1 + x2) / 2 - dy * bend, my = (y1 + y2) / 2 + dx * bend;
      const ang = Math.atan2(y2 - my, x2 - mx), h = w * 4.2;
      return `<path d="M${x1} ${y1} Q${f(mx)} ${f(my)} ${x2} ${y2}" ${st} stroke="${ACCENT}" stroke-width="${w}"/>` +
        `<path d="M${f(x2 - h * Math.cos(ang - 0.5))} ${f(y2 - h * Math.sin(ang - 0.5))} L${x2} ${y2} L${f(x2 - h * Math.cos(ang + 0.5))} ${f(y2 - h * Math.sin(ang + 0.5))}" ${st} stroke="${ACCENT}" stroke-width="${w}"/>`;
    },
    label(x: number, y: number, t: string, size: number) {
      return `<text x="${x}" y="${y}" font-family="${HAND}" font-style="italic" font-size="${size}" fill="${MARKER}">${t}</text>`;
    },
  };
}

/* ---------- the circled B: the studio's mark ---------- */
function loopPts(cx: number, cy: number, rx: number, ry: number, seed: number) {
  const r = BS.rng(seed);
  const P: number[][] = [];
  for (let i = 0; i <= 72; i++) {
    const a = ((200 + i * (410 / 72)) * Math.PI) / 180, k = 1 + (i / 72) * 0.09;
    P.push([cx + rx * k * Math.cos(a) + (r() - 0.5) * 2, cy + ry * k * Math.sin(a) + (r() - 0.5) * 2]);
  }
  return BS.ptStr(P);
}
const markBody = (font: string, w: number, loop = ACCENT) =>
  `<text x="150" y="208" text-anchor="middle" font-family="${font}" font-weight="700" font-size="164" fill="${INK}">B</text>` +
  `<polyline points="${loopPts(152, 150, 98, 84, 7)}" fill="none" stroke="${loop}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-8 152 150)"/>`;

/**
 * The mark as reusable symbols: `<svg><use href="#mark"/></svg>`.
 * `#mark-ink` is the same mark with the loop in ink, for when it sits on the orange title plate.
 */
export const markSymbol =
  `<symbol id="mark" viewBox="0 0 300 300">${markBody(DISPLAY, 12)}</symbol>` +
  `<symbol id="mark-ink" viewBox="0 0 300 300">${markBody(DISPLAY, 9, INK)}</symbol>`;

/** The mark as a standalone SVG file body (favicon.svg, app icons). A file cannot load web fonts, so its B is a system bold. */
export const markFile = (bg = PAPER) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" rx="66" fill="${bg}"/>${markBody("'Helvetica Neue', Arial, sans-serif", 16)}</svg>`;

/** Tab icon. A favicon cannot load web fonts, so its B falls back to a system bold. */
export const faviconHref = 'data:image/svg+xml,' + encodeURIComponent(markFile());

/* ---------- NCP Electrical, marked up on their live site ---------- */
/** Computer: viewBox 1440 x 1070, the screenshot (1440 x 900) sits at y = 170, notes in the paper margin above. */
export function ncpDesk() {
  const p = pen(11), W = 3.4, S = 34, Y = 170;
  return `<svg viewBox="0 0 1440 1070" aria-hidden="true" focusable="false">` +
    p.label(60, 66, 'Says what they do in one line', S) + p.arrow(96, 88, 76, Y + 272, W, 0.14) +
    p.label(600, 56, '24/7 line, first thing you see', S) + p.arrow(820, 76, 900, Y - 2, W) + p.loop(921, Y + 18, 80, 18, W) +
    p.label(1180, 50, 'One clear', S) + p.label(1180, 90, 'next step', S) + p.arrow(1250, 110, 1258, Y + 38, W, -0.1) + p.loop(1259, Y + 81, 98, 34, W) +
    `</svg>`;
}
/** Phone: viewBox 780 x 2010, the screenshot (780 x 1600) sits at y = 170, one note above and one below. */
export function ncpPhone() {
  const p = pen(23), W = 5.2, S = 46, Y = 170;
  return `<svg viewBox="0 0 780 2010" aria-hidden="true" focusable="false">` +
    p.label(150, 70, '24/7 line, first thing you see', S) + p.arrow(360, 92, 420, Y + 4, W, -0.12) + p.loop(495, Y + 36, 118, 26, W) +
    p.label(24, 1950, 'Call button always in reach', S) + p.arrow(140, 1904, 170, Y + 1592, W, -0.1) + p.loop(205, Y + 1530, 186, 58, W) +
    `</svg>`;
}

/* ---------- door 1: a website, pulled apart ----------
   Five sheets, each drawn as its own group, so the stack can start closed and spring apart when it is
   scrolled to (Scott, Dec 27: "the diagram could expand vertically to show header, headline, services,
   contact form"). What ships in the page is the finished, open drawing. WebsiteDrawing.astro closes it
   only when it is able to animate it, so with no script, with motion turned off, or on paper, it is
   simply the open drawing. The motion itself is in studio.css ("the website drawing pulls apart").
     --lift  how far a sheet sits from its open place while the stack is closed
     --n     its turn when the labels come in (0 = the top sheet) */
const SHEETS = ['Header', 'Headline', 'Services', 'Contact form', 'Hosting'];
const SHUT_GAP = 13;   // how far apart the sheets sit when the stack is closed
export const websiteDrawing: string = (() => {
  const { W, D, gap } = BS.ISO as { W: number; D: number; gap: number };
  const middle = (SHEETS.length - 1) / 2;   // the stack closes onto its middle sheet
  const shapes = BS.OBJ.explodedLayers();
  let defs = '', sheets = '', notes = '';
  for (let i = SHEETS.length - 1; i >= 0; i--) {   // bottom sheet first, so the ones above are drawn over it
    const lift = `--lift:${f((middle - i) * (gap - SHUT_GAP))}px`;
    const part = BS.parts(shapes[i], 'sketch', { id: `web${i}`, ink: INK, paper: PAPER2, accent: ACCENT, guide: GUIDE, seed: 8 + i * 5 });
    defs += part.defs;
    // The pen circles the call button on the top sheet. One path, so it can be drawn on last.
    const circled = i === 0
      ? pen(9).loop(395, 150, 40, 20, 2.3).replace(/<polyline points="([^"]+)"/, (_m: string, pts: string) =>
          `<path class="x-pen" pathLength="1" d="M${pts.split(' ').map((pt) => pt.replace(',', ' ')).join(' L')}"`)
      : '';
    sheets += `<g class="x-sheet" style="${lift}">${part.body}${circled}</g>`;
    // Its label: short, and set large enough to stay readable when the drawing shrinks on a phone. The list beside it gives the detail.
    const from = BS.isoP(i)(W, D * 0.35), y = from[1] + 2, x = 560;
    notes += `<g class="x-note" style="${lift};--n:${i}">` +
      `<path class="x-lead" pathLength="1" d="M${f(from[0] + 4)} ${f(from[1])} L${x - 6} ${f(y)}" fill="none" stroke="${INK}" stroke-width="0.8"/>` +
      `<circle class="x-dot" cx="${x - 4}" cy="${f(y)}" r="2.6" fill="${INK}"/>` +
      `<text class="x-word" x="${x + 6}" y="${f(y + 8)}" font-family="${DISPLAY}" font-size="24" font-weight="600" fill="${INK}">${SHEETS[i]}</text></g>`;
  }
  const label = 'A website pulled apart into five layers: header and call button, headline and job photos, services, contact form, and domain, hosting and speed.';
  return `<svg viewBox="0 0 780 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}"><defs>${defs}</defs>` +
    `<g class="x-rails">${BS.OBJ.explodedGuides('#8E8D88')}</g>${sheets}${notes}</svg>`;
})();

/* ---------- door 2: an app for your business, the same app in the office and on site ---------- */
export const appDrawing: string = BS.svg([...BS.place(BS.OBJ.laptop(), 2.6, 0, 50), ...BS.place(BS.OBJ.phoneFlat(), 1.75, 470, 40)], 'sketch', {
  vb: '0 0 720 480', ink: INK, paper: PAPER2, accent: ACCENT, guide: GUIDE, seed: 21,
  label: 'The same business app on a laptop in the office and on a phone on site.',
  over: `<text x="250" y="30" text-anchor="middle" font-family="${DISPLAY}" font-size="24" font-weight="600" fill="${INK}">In the office</text>` +
        `<text x="645" y="30" text-anchor="middle" font-family="${DISPLAY}" font-size="24" font-weight="600" fill="${INK}">On site</text>`,
});

/* ---------- who it's for: one drawing per kind of business (the name beside it is the text) ---------- */
export const trades: { name: string; svg: string }[] = (
  [['bulb', 'Electricians'], ['wrench', 'Plumbers'], ['level', 'General contractors'], ['hammer', 'Renovation and carpentry'], ['phone', 'Any business customers call']] as const
).map(([o, name], i) => ({
  name,
  svg: BS.svg(BS.OBJ[o](), 'sketch', { ink: INK, paper: PAPER, accent: ACCENT, guide: GUIDE, seed: 30 + i, guideRate: 0.45 })
    .replace(/role="img" aria-label=""/, 'aria-hidden="true" focusable="false"'),
}));

/* ---------- the markup kit: four marks, each with one meaning ---------- */
const kitStroke = `fill="none" stroke="${ACCENT}" stroke-linecap="round" stroke-linejoin="round"`;
const kitIcon = (body: string) => `<svg viewBox="0 0 48 32" width="40" height="27" aria-hidden="true" focusable="false">${body}</svg>`;
export const kit: { label: string; svg: string }[] = [
  { label: 'This matters', svg: kitIcon(`<polyline points="${loopPts(24, 16, 19, 11, 3)}" ${kitStroke} stroke-width="2.4" transform="rotate(-6 24 16)"/>`) },
  { label: 'Done', svg: kitIcon(`<path d="M14 17 l7 8 l15 -19" ${kitStroke} stroke-width="2.8"/>`) },
  { label: 'Look here', svg: kitIcon(`<path d="M8 27 Q16 6 40 7 M32 1 L41 7 L32 13" ${kitStroke} stroke-width="2.4"/>`) },
  { label: 'Reword this', svg: kitIcon(`<rect x="4" y="9" width="40" height="5" rx="1" fill="#CFCBC2"/><path d="M3 22 q5 -4 10 0 t10 0 t10 0 t10 0" ${kitStroke} stroke-width="2.2"/>`) },
];

/** The pen's tick, small, for lists of what a job includes. Same mark as "Done" in the kit above. */
export const tick = `<svg viewBox="0 0 48 32" width="26" height="18" aria-hidden="true" focusable="false"><path d="M14 17 l7 8 l15 -19" ${kitStroke} stroke-width="3.4"/></svg>`;
