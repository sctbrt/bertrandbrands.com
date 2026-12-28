/*
  Bertrand Studio drawing engine: the site's own copy (Dec 27 2026).
  Copied from public/brand-explore/bertrand-studio/drawings.js, which the brand boards still load
  in the browser. This copy never ships to the browser: art.ts runs it once at build time and the
  page gets plain SVG. Edit drawings here for the site; the brand-board copy is a frozen comp.
  Every drawing is a list of shapes. A shape has a tone (0 light, 1 dark), a hatch angle and an
  optional gradient across it, so each renderer can decide how to show light and shade.
*/
(function () {
  'use strict';
  let uid = 0;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const f = (n) => Math.round(n * 100) / 100;

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------- geometry ---------- */
  const rect = (x1, y1, x2, y2, o) => Object.assign({ k: 'rect', x1, y1, x2, y2 }, o);
  const poly = (pts, o) => Object.assign({ k: 'poly', pts }, o);
  const circ = (cx, cy, r, o) => Object.assign({ k: 'circle', cx, cy, r }, o);
  const line = (pts, o) => Object.assign({ k: 'line', pts }, o);

  function arcPts(cx, cy, r, a0, a1, n) {
    const p = [];
    for (let i = 0; i <= n; i++) {
      const a = ((a0 + (a1 - a0) * i / n) * Math.PI) / 180;
      p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    return p;
  }
  function roundRect(x1, y1, x2, y2, r, n = 4) {
    const pts = [];
    const c = [[x2 - r, y1 + r, -90, 0], [x2 - r, y2 - r, 0, 90], [x1 + r, y2 - r, 90, 180], [x1 + r, y1 + r, 180, 270]];
    for (const [cx, cy, a0, a1] of c) pts.push(...arcPts(cx, cy, r, a0, a1, n));
    return pts;
  }
  const rectPts = (s) => [[s.x1, s.y1], [s.x2, s.y1], [s.x2, s.y2], [s.x1, s.y2]];
  const circlePts = (cx, cy, r, n = 44) => arcPts(cx, cy, r, 0, 360, n).slice(0, -1);
  function pts(s) {
    if (s.k === 'rect') return rectPts(s);
    if (s.k === 'circle') return circlePts(s.cx, s.cy, s.r);
    return s.pts;
  }
  function bbox(P) {
    let x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9;
    for (const [x, y] of P) { x1 = Math.min(x1, x); y1 = Math.min(y1, y); x2 = Math.max(x2, x); y2 = Math.max(y2, y); }
    return { x1, y1, x2, y2 };
  }
  const ptStr = (P) => P.map((p) => f(p[0]) + ',' + f(p[1])).join(' ');
  function geomEl(s, attrs = '') {
    if (s.k === 'rect') return `<rect x="${f(s.x1)}" y="${f(s.y1)}" width="${f(s.x2 - s.x1)}" height="${f(s.y2 - s.y1)}" ${attrs}/>`;
    if (s.k === 'circle') return `<circle cx="${f(s.cx)}" cy="${f(s.cy)}" r="${f(s.r)}" ${attrs}/>`;
    return `<polygon points="${ptStr(s.pts)}" ${attrs}/>`;
  }

  /* transform a drawing: fn maps a point; dAng turns the hatch with it */
  function xf(shapes, fn, dAng = 0, scale = 1) {
    return shapes.map((s) => {
      const o = Object.assign({}, s);
      if (s.k === 'rect') { o.k = 'poly'; o.pts = rectPts(s).map(fn); delete o.x1; delete o.y1; delete o.x2; delete o.y2; }
      else if (s.k === 'circle') { const c = fn([s.cx, s.cy]); o.cx = c[0]; o.cy = c[1]; o.r = s.r * scale; }
      else o.pts = s.pts.map(fn);
      o.a = (s.a === undefined ? 45 : s.a) + dAng;
      if (s.w) o.w = s.w * Math.sqrt(scale);
      return o;
    });
  }
  function rot(shapes, deg, cx = 100, cy = 100) {
    const t = (deg * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t);
    return xf(shapes, ([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c], deg);
  }
  function place(shapes, s, tx, ty) {
    return xf(shapes, ([x, y]) => [tx + x * s, ty + y * s], 0, s);
  }

  /* ---------- hatching ---------- */
  function hatchLines(P, ang, toneFn, minS, maxS, wFn) {
    const b = bbox(P);
    const th = (ang * Math.PI) / 180;
    const d = [Math.cos(th), Math.sin(th)], n = [-Math.sin(th), Math.cos(th)];
    const C = [[b.x1, b.y1], [b.x2, b.y1], [b.x2, b.y2], [b.x1, b.y2]];
    const us = C.map((c) => c[0] * n[0] + c[1] * n[1]);
    const vs = C.map((c) => c[0] * d[0] + c[1] * d[1]);
    const umin = Math.min(...us), umax = Math.max(...us);
    const vmin = Math.min(...vs) - 2, vmax = Math.max(...vs) + 2;
    let out = '', u = umin + 0.6, guard = 0;
    while (u < umax && guard++ < 3000) {
      const t = (u - umin) / (umax - umin || 1);
      const tone = toneFn(t);
      const s = minS + Math.pow(1 - tone, 1.5) * (maxS - minS);
      if (tone > 0.03) {
        out += `<line x1="${f(n[0] * u + d[0] * vmin)}" y1="${f(n[1] * u + d[1] * vmin)}" x2="${f(n[0] * u + d[0] * vmax)}" y2="${f(n[1] * u + d[1] * vmax)}" stroke-width="${f(wFn(tone))}"/>`;
      }
      u += s;
    }
    return out;
  }

  /* ---------- renderer 1: engrave ---------- */
  function engrave(shapes, o) {
    let defs = '', body = '';
    shapes.forEach((s, i) => {
      const col = s.accent ? o.accent : o.ink;
      if (s.k === 'line') {
        body += `<polyline points="${ptStr(s.pts)}" fill="none" stroke="${col}" stroke-width="${f(s.w || 1)}" stroke-linecap="round" stroke-linejoin="round"/>`;
        return;
      }
      const id = `${o.id}c${i}`, P = pts(s);
      defs += `<clipPath id="${id}">${geomEl(s)}</clipPath>`;
      if (!s.bg) body += geomEl(s, `fill="${o.paper}"`);
      if (!s.paper) {
        const tone = s.t || 0, g = s.g || 0, ang = s.a === undefined ? 45 : s.a;
        const tf = (t) => clamp(tone + g * (t - 0.5), 0, 1);
        let h = hatchLines(P, ang, tf, 1.2, 7, (tn) => 0.3 + tn * 1.0);
        if (tone > 0.45) h += hatchLines(P, ang + 72, (t) => clamp((tf(t) - 0.45) * 1.8, 0, 1), 1.6, 8, (tn) => 0.28 + tn * 0.6);
        body += `<g clip-path="url(#${id})" stroke="${col}" stroke-linecap="round">${h}</g>`;
      }
      if (!s.bg && !s.noline) body += geomEl(s, `fill="none" stroke="${col}" stroke-width="${f(s.ow || 1.25)}" stroke-linejoin="round"`);
    });
    return { defs, body };
  }

  /* ---------- renderer 2: sketch ---------- */
  function sketch(shapes, o) {
    const r = rng(o.seed || 11);
    const J = (a) => (r() * 2 - 1) * a;
    let defs = '', guides = '', body = '';
    const seg = (p, q, w, op, col) => {
      const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1;
      const ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
      const o1 = 3 + r() * 9, o2 = 3 + r() * 9;
      const a = [p[0] - ux * o1 + nx * J(1.1), p[1] - uy * o1 + ny * J(1.1)];
      const b = [q[0] + ux * o2 + nx * J(1.1), q[1] + uy * o2 + ny * J(1.1)];
      const m = [(a[0] + b[0]) / 2 + nx * J(L * 0.012), (a[1] + b[1]) / 2 + ny * J(L * 0.012)];
      return `<path d="M${f(a[0])} ${f(a[1])} Q${f(m[0])} ${f(m[1])} ${f(b[0])} ${f(b[1])}" stroke="${col}" stroke-width="${f(w)}" opacity="${op}" fill="none" stroke-linecap="round"/>`;
    };
    const outline = (P, closed, col, wScale = 1) => {
      let out = '';
      const n = P.length, segs = closed ? n : n - 1;
      for (let pass = 0; pass < 2; pass++) {
        const w = (pass ? 0.7 : 1.2) * wScale, op = pass ? 0.5 : 0.92;
        let chain = [];
        const flush = () => {
          if (chain.length > 1) out += `<polyline points="${chain.map((p) => f(p[0] + J(0.7)) + ',' + f(p[1] + J(0.7))).join(' ')}" stroke="${col}" stroke-width="${f(w)}" opacity="${op}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
          chain = [];
        };
        for (let i = 0; i < segs; i++) {
          const p = P[i], q = P[(i + 1) % n];
          if (Math.hypot(q[0] - p[0], q[1] - p[1]) > 16) { flush(); out += seg(p, q, w, op, col); }
          else { if (!chain.length) chain.push(p); chain.push(q); }
        }
        flush();
      }
      return out;
    };
    shapes.forEach((s, i) => {
      if (s.bg) return;
      const col = s.accent ? o.accent : o.ink;
      if (s.k === 'line') { body += outline(s.pts, false, col, (s.w || 1) > 1.6 ? 1.3 : 1); return; }
      const P = pts(s);
      if (!s.nofill) body += geomEl(s, `fill="${o.paper}"`);
      if (s.k === 'circle') {
        for (let pass = 0; pass < 2; pass++) {
          const a0 = r() * 360, rr = s.r + J(1.2);
          const loop = arcPts(s.cx + J(1), s.cy + J(1), rr, a0, a0 + 375 + r() * 25, 52).map((p) => [p[0] + J(0.5), p[1] + J(0.5)]);
          body += `<polyline points="${ptStr(loop)}" stroke="${col}" stroke-width="${pass ? 0.7 : 1.2}" opacity="${pass ? 0.5 : 0.92}" fill="none" stroke-linecap="round"/>`;
        }
      } else body += outline(P, true, col);
      const tone = s.t || 0;
      if (!s.paper && tone > 0.4) {
        const id = `${o.id}c${i}`;
        defs += `<clipPath id="${id}">${geomEl(s)}</clipPath>`;
        const b = bbox(P), h = b.y2 - b.y1, sp = tone > 0.62 ? 4.6 : 8;
        let hl = '';
        for (let u = -h; u < b.x2 - b.x1 + h; u += sp + J(1.4)) {
          hl += `<line x1="${f(b.x1 + u + J(2))}" y1="${f(b.y2 + J(2))}" x2="${f(b.x1 + u + h + J(2))}" y2="${f(b.y1 + J(2))}" stroke-width="${f(0.5 + r() * 0.45)}"/>`;
        }
        body += `<g clip-path="url(#${id})" stroke="${col}" opacity="${tone > 0.62 ? 0.72 : 0.42}">${hl}</g>`;
      }
      if (!s.noguide && s.k !== 'circle' && r() < (o.guideRate === undefined ? 0.32 : o.guideRate)) {
        const b = bbox(P), ext = 26 + r() * 48;
        if (r() < 0.55) { const y = r() < 0.5 ? b.y1 : b.y2; guides += `<line x1="${f(b.x1 - ext)}" y1="${f(y)}" x2="${f(b.x2 + ext)}" y2="${f(y)}"/>`; }
        else { const x = r() < 0.5 ? b.x1 : b.x2; guides += `<line x1="${f(x)}" y1="${f(b.y1 - ext)}" x2="${f(x)}" y2="${f(b.y2 + ext)}"/>`; }
      }
    });
    return { defs, body: `<g stroke="${o.guide || '#A3A29C'}" stroke-width="0.6" opacity="0.6">${guides}</g>${body}` };
  }

  /* ---------- renderer 3: catalogue ---------- */
  function catalogue(shapes, o) {
    let defs = '', body = '';
    shapes.forEach((s, i) => {
      if (s.bg) return;
      if (s.k === 'line') {
        body += `<polyline points="${ptStr(s.pts)}" fill="none" stroke="${s.accent ? o.accent : o.ink}" stroke-width="${f(s.w || 0.9)}" stroke-linecap="round" stroke-linejoin="round"/>`;
        return;
      }
      if (s.accent) { body += geomEl(s, `fill="${o.accent}" stroke="${o.ink}" stroke-width="1.3" stroke-linejoin="round"`); return; }
      body += geomEl(s, `fill="${s.fill || o.paper}"`);
      const tone = s.t || 0, g = s.g || 0;
      const tf = (t) => clamp(tone + g * (t - 0.5), 0, 1);
      if (!s.paper && tone + Math.abs(g) / 2 > 0.36) {
        const id = `${o.id}c${i}`;
        defs += `<clipPath id="${id}">${geomEl(s)}</clipPath>`;
        const h = hatchLines(pts(s), s.a === undefined ? 45 : s.a, (t) => (tf(t) > 0.74 ? 1 : tf(t) > 0.38 ? 0.62 : 0), 2.2, 6, () => 0.55);
        body += `<g clip-path="url(#${id})" stroke="${o.ink}">${h}</g>`;
      }
      body += geomEl(s, `fill="none" stroke="${o.ink}" stroke-width="${f(s.ow || 1.45)}" stroke-linejoin="round"`);
    });
    return { defs, body };
  }

  const RENDER = { engrave, sketch, catalogue };
  function svg(shapes, style, opt) {
    const o = Object.assign({ id: 'd' + ++uid }, opt);
    const r = RENDER[style](shapes, o);
    return `<svg viewBox="${o.vb || '0 0 200 200'}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${o.label || ''}"><defs>${r.defs}</defs>${o.under || ''}${r.body}${o.over || ''}</svg>`;
  }

  /* ---------- the drawings ---------- */
  const OBJ = {};

  OBJ.hammer = () => rot([
    poly([[94, 70], [106, 70], [109, 184], [91, 184]], { t: 0.22, a: 90, g: 0.55 }),
    poly(roundRect(89, 132, 111, 188, 6), { t: 0.6, a: 90, g: 0.5 }),
    line([[89, 142], [111, 142]]), line([[89, 152], [111, 152]]), line([[89, 162], [111, 162]]), line([[89, 172], [111, 172]]),
    rect(91, 60, 109, 74, { t: 0.5, a: 0 }),
    rect(56, 36, 122, 64, { t: 0.55, a: 0, g: 0.7 }),
    rect(36, 40, 58, 60, { t: 0.7, a: 0, g: 0.5 }),
    poly([[122, 37], [138, 38], [154, 44], [166, 56], [172, 70], [162, 62], [148, 55], [134, 53], [122, 58]], { t: 0.6, a: 20, g: 0.4 }),
    line([[126, 47], [164, 62]], { w: 0.9 })
  ], -35, 100, 110);

  OBJ.wrench = () => rot([
    poly([[92, 84], [108, 84], [113, 168], [87, 168]], { t: 0.34, a: 90, g: 0.6 }),
    circ(100, 172, 14, { t: 0.34, a: 90, g: 0.6 }),
    circ(100, 175, 5, { paper: true }),
    poly([[64, 34], [76, 16], [86, 16], [86, 44], [114, 44], [114, 16], [124, 16], [136, 34], [136, 62], [118, 86], [82, 86], [64, 62]], { t: 0.5, a: 30, g: 0.5 }),
    rect(90, 54, 110, 68, { t: 0.8, a: 90 }),
    line([[94, 54], [94, 68]], { w: 0.7 }), line([[100, 54], [100, 68]], { w: 0.7 }), line([[106, 54], [106, 68]], { w: 0.7 })
  ], 35, 100, 100);

  OBJ.level = () => rot([
    rect(18, 86, 182, 114, { t: 0.3, a: 0, g: 0.6 }),
    rect(18, 86, 32, 114, { t: 0.78, a: 90 }),
    rect(168, 86, 182, 114, { t: 0.78, a: 90 }),
    rect(84, 90, 116, 110, { paper: true }),
    poly(roundRect(88, 95, 112, 105, 5), { t: 0.12, a: 0, g: 0.3 }),
    circ(100, 100, 3.6, { paper: true }),
    line([[96, 93], [96, 107]], { w: 0.8 }), line([[104, 93], [104, 107]], { w: 0.8 }),
    circ(54, 100, 6, { paper: true }), circ(146, 100, 6, { paper: true })
  ], -8, 100, 100);

  OBJ.bulb = () => rot([
    circ(100, 72, 44, { t: 0.16, a: 30, g: 0.55 }),
    poly([[78, 106], [122, 106], [116, 130], [84, 130]], { t: 0.18, a: 30, g: 0.6 }),
    rect(84, 130, 116, 160, { t: 0.55, a: 90, g: 0.6 }),
    line([[84, 137], [116, 141]], { w: 1 }), line([[84, 145], [116, 149]], { w: 1 }), line([[84, 153], [116, 157]], { w: 1 }),
    poly([[90, 160], [110, 160], [106, 172], [94, 172]], { t: 0.85, a: 0 }),
    line([[93, 106], [93, 82]], { w: 0.9 }), line([[107, 106], [107, 82]], { w: 0.9 }),
    line([[93, 82], [96.5, 75], [100, 82], [103.5, 75], [107, 82]], { w: 1.4, accent: true })
  ], 8, 100, 100);

  const phoneShapes = () => [
    poly(roundRect(62, 12, 138, 188, 14), { t: 0.78, a: 60, g: 0.4 }),
    poly(roundRect(68, 24, 132, 176, 7), { paper: true }),
    rect(72, 30, 128, 38, { t: 0.3, a: 0 }),
    rect(72, 44, 128, 92, { t: 0.5, a: 45, g: 0.5 }),
    line([[72, 100], [124, 100]], { w: 1.6 }), line([[72, 107], [116, 107]], { w: 1.6 }), line([[72, 114], [120, 114]], { w: 0.9 }),
    rect(72, 122, 98, 142, { t: 0.42, a: 45 }), rect(102, 122, 128, 142, { t: 0.42, a: 45 }),
    poly(roundRect(72, 152, 128, 166, 4), { accent: true, t: 0.85, a: 0 }),
    circ(100, 18, 2, { paper: true })
  ];
  OBJ.phone = () => rot(phoneShapes(), -8, 100, 100);
  OBJ.phoneFlat = phoneShapes;

  OBJ.laptop = () => [
    poly(roundRect(30, 36, 170, 130, 6), { t: 0.78, a: 60, g: 0.4 }),
    rect(36, 42, 164, 124, { paper: true }),
    line([[42, 49], [62, 49]], { w: 1.6 }), line([[124, 49], [132, 49]], { w: 0.8 }), line([[136, 49], [144, 49]], { w: 0.8 }), line([[148, 49], [158, 49]], { w: 0.8 }),
    rect(42, 58, 104, 116, { t: 0.5, a: 45, g: 0.5 }),
    line([[110, 62], [156, 62]], { w: 1.8 }), line([[110, 70], [148, 70]], { w: 1.8 }),
    line([[110, 80], [156, 80]], { w: 0.8 }), line([[110, 86], [152, 86]], { w: 0.8 }),
    rect(110, 98, 146, 108, { accent: true, t: 0.85, a: 0 }),
    poly([[16, 132], [184, 132], [198, 150], [2, 150]], { t: 0.3, a: 0, g: 0.6 }),
    rect(2, 150, 198, 155, { t: 0.75, a: 0 }),
    poly([[84, 138], [116, 138], [118, 146], [82, 146]], { t: 0.12, a: 0 })
  ];

  OBJ.workshop = () => [
    rect(0, 0, 600, 400, { bg: true, t: 0.1, a: 0, g: -0.14 }),
    poly([[0, 330], [80, 302], [170, 318], [260, 290], [330, 310], [420, 286], [520, 312], [600, 296], [600, 400], [0, 400]], { t: 0.2, a: 0, g: 0.2, noline: true, noguide: true }),
    rect(404, 92, 430, 150, { t: 0.6, a: 90, g: 0.5 }),
    poly([[66, 186], [300, 62], [534, 186]], { t: 0.55, a: 32, g: 0.3 }),
    rect(60, 186, 540, 196, { t: 0.8, a: 0 }),
    rect(88, 196, 512, 400, { t: 0.2, a: 0, g: 0.3 }),
    poly([[462, 196], [512, 196], [512, 400], [486, 400]], { t: 0.42, a: 0, noline: true, noguide: true }),
    rect(88, 196, 512, 216, { t: 0.8, a: 0, noline: true, noguide: true }),
    circ(300, 140, 22, { paper: true }),
    line([[278, 140], [322, 140]], { w: 1 }), line([[300, 118], [300, 162]], { w: 1 }),
    rect(214, 206, 386, 232, { accent: true, t: 0.72, a: 0 }),
    rect(124, 252, 276, 400, { t: 0.38, a: 0, g: 0.2 }),
    rect(124, 252, 276, 260, { t: 0.85, a: 0, noline: true, noguide: true }),
    line([[124, 282], [276, 282]]), line([[124, 312], [276, 312]]), line([[124, 342], [276, 342]]), line([[124, 372], [276, 372]]),
    rect(136, 262, 170, 274, { paper: true }), rect(183, 262, 217, 274, { paper: true }), rect(230, 262, 264, 274, { paper: true }),
    rect(316, 282, 370, 400, { t: 0.62, a: 90, g: 0.4 }),
    rect(316, 282, 323, 400, { t: 0.92, a: 90, noline: true, noguide: true }),
    rect(326, 294, 360, 336, { paper: true }),
    circ(362, 348, 2.6, { t: 0.95 }),
    line([[343, 262], [343, 270]]), circ(343, 275, 5, { t: 0.25 }),
    rect(404, 256, 484, 330, { paper: true }),
    rect(404, 256, 484, 266, { t: 0.7, a: 0, noline: true, noguide: true }), rect(404, 256, 412, 330, { t: 0.6, a: 90, noline: true, noguide: true }),
    line([[444, 256], [444, 330]]), line([[404, 293], [484, 293]]),
    rect(398, 330, 490, 338, { t: 0.7, a: 0 }),
    rect(20, 400, 580, 414, { t: 0.55, a: -20 }),
    poly([[316, 414], [370, 414], [392, 440], [294, 440]], { t: 0.08, a: 0 }),
    circ(70, 388, 18, { t: 0.45, a: 50, g: 0.5 }), circ(98, 392, 14, { t: 0.45, a: 50, g: 0.5 }),
    poly([[536, 300], [548, 300], [552, 400], [532, 400]], { t: 0.7, a: 90, g: 0.5 }),
    circ(518, 268, 30, { t: 0.42, a: 50, g: 0.5 }), circ(568, 272, 28, { t: 0.42, a: 50, g: 0.5 }),
    circ(542, 236, 36, { t: 0.4, a: 50, g: 0.55 }), circ(540, 288, 26, { t: 0.46, a: 50, g: 0.5 })
  ];

  /* the exploded website: five layers in isometric, top layer first in reading order */
  const ISO = { ox: 262, oy: 34, W: 230, D: 170, gap: 82, th: 8 };
  function isoP(i) {
    const oy = ISO.oy + i * ISO.gap;
    return (u, v) => [ISO.ox + u * 0.866 - v * 0.866, oy + u * 0.5 + v * 0.5];
  }
  /* One list of shapes per layer, top layer first, so each layer can be drawn (and moved) by itself. */
  OBJ.explodedLayers = () => {
    const layers = [
      (P, R, L) => [L(14, 18, 70, 18, 2.4), L(118, 18, 136, 18, 1), L(142, 18, 160, 18, 1), L(166, 18, 184, 18, 1), R(168, 30, 216, 46, { accent: true }), L(0, 60, 230, 60, 0.8)],
      (P, R, L) => [L(14, 24, 150, 24, 2.6), L(14, 38, 118, 38, 2.6), R(14, 62, 108, 152, { t: 0.5, a: 45 }), R(120, 62, 216, 152, { t: 0.5, a: 45 })],
      (P, R, L) => [R(14, 20, 76, 152, { t: 0.0, paper: true }), R(84, 20, 146, 152, { paper: true }), R(154, 20, 216, 152, { paper: true }),
        L(22, 34, 64, 34, 1.6), L(92, 34, 134, 34, 1.6), L(162, 34, 204, 34, 1.6)],
      (P, R, L) => [R(14, 22, 216, 42, { paper: true }), R(14, 52, 216, 72, { paper: true }), R(14, 82, 216, 122, { paper: true }), R(14, 134, 92, 152, { accent: true })],
      (P, R, L) => [L(0, 40, 230, 40, 0.7), L(0, 85, 230, 85, 0.7), L(0, 130, 230, 130, 0.7), L(58, 0, 58, 170, 0.7), L(115, 0, 115, 170, 0.7), L(172, 0, 172, 170, 0.7)]
    ];
    return layers.map((draw, i) => {
      const out = [];
      const P = isoP(i), W = ISO.W, D = ISO.D, th = ISO.th;
      const dn = (p) => [p[0], p[1] + th];
      out.push(poly([P(W, 0), P(W, D), dn(P(W, D)), dn(P(W, 0))], { t: 0.8, a: 90 }));
      out.push(poly([P(0, D), P(W, D), dn(P(W, D)), dn(P(0, D))], { t: 0.45, a: 90 }));
      out.push(poly([P(0, 0), P(W, 0), P(W, D), P(0, D)], i === 4 ? { t: 0.3, a: 30 } : { paper: true }));
      const R = (u1, v1, u2, v2, o) => poly([P(u1, v1), P(u2, v1), P(u2, v2), P(u1, v2)], o);
      const L = (u1, v1, u2, v2, w) => line([P(u1, v1), P(u2, v2)], { w });
      out.push(...draw(P, R, L));
      return out;
    });
  };
  /* the whole drawing in one list, bottom layer first so the upper layers are drawn over it */
  OBJ.exploded = () => OBJ.explodedLayers().reverse().flat();
  OBJ.explodedGuides = (ink) => {
    let s = '';
    for (let i = 0; i < 4; i++) {
      const a = isoP(i), b = isoP(i + 1);
      for (const [u, v] of [[0, 0], [ISO.W, 0], [0, ISO.D], [ISO.W, ISO.D]]) {
        const p = a(u, v), q = b(u, v);
        s += `<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}" stroke="${ink}" stroke-width="0.7" stroke-dasharray="3 3" opacity="0.6"/>`;
      }
    }
    return s;
  };
  OBJ.explodedCallouts = (ink, labels, font, plain) => {
    let s = '';
    labels.forEach((lab, i) => {
      const P = isoP(i), p = P(ISO.W, ISO.D * 0.35);
      const y = p[1] + 2, x2 = 560;
      if (plain) {
        s += `<line x1="${f(p[0] + 4)}" y1="${f(p[1])}" x2="${x2 - 6}" y2="${f(y)}" stroke="${ink}" stroke-width="0.8"/>`;
        s += `<circle cx="${x2 - 4}" cy="${f(y)}" r="2.6" fill="${ink}"/>`;
        s += `<text x="${x2 + 6}" y="${f(y + 5)}" font-family="${font}" font-size="15" font-weight="600" fill="${ink}">${lab}</text>`;
        return;
      }
      s += `<line x1="${f(p[0] + 4)}" y1="${f(p[1])}" x2="${x2 - 14}" y2="${f(y)}" stroke="${ink}" stroke-width="0.8"/>`;
      s += `<circle cx="${x2}" cy="${f(y)}" r="11" fill="none" stroke="${ink}" stroke-width="1"/>`;
      s += `<text x="${x2}" y="${f(y + 4)}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="700" fill="${ink}">${i + 1}</text>`;
      s += `<text x="${x2 + 18}" y="${f(y + 4)}" font-family="${font}" font-size="12.5" fill="${ink}">${lab}</text>`;
    });
    return s;
  };

  /* a guilloche ring, the banknote rosette */
  function guilloche(cx, cy, r0, amp, k, layers, col, w) {
    let s = '';
    for (let j = 0; j < layers; j++) {
      const ph = (j / layers) * Math.PI * 2 / k * 2;
      const P = [];
      for (let i = 0; i <= 720; i++) {
        const t = (i / 720) * Math.PI * 2;
        const rr = r0 + amp * Math.sin(k * t + ph * k);
        P.push([cx + rr * Math.cos(t), cy + rr * Math.sin(t)]);
      }
      s += `<polyline points="${ptStr(P)}" fill="none" stroke="${col}" stroke-width="${w}"/>`;
    }
    return s;
  }

  /* the inside of a drawing without the <svg> around it, for a drawing built from several separately drawn parts */
  function parts(shapes, style, opt) {
    return RENDER[style](shapes, Object.assign({ id: 'd' + ++uid }, opt));
  }

  window.BS = { svg, parts, OBJ, ISO, isoP, rot, place, rng, guilloche, roundRect, arcPts, f, ptStr };
})();
