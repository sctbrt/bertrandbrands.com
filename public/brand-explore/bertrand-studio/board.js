/*
  Bertrand Studio brand boards. Each board is one whole look: idea, mark, colour, type,
  drawings and three real uses. Copy is placeholder in Scott's voice. Never "BS".
*/
(function () {
  'use strict';
  const { svg, OBJ, rng, guilloche, f, ptStr } = window.BS;

  const HEADLINE = 'Websites and apps for trades and service businesses.';
  const BODY = 'I build websites and the tools behind them for people who work with their hands. You deal with one person from the first call to launch day, and you get something made for your business, not a template.';
  const PHONE = '(705) 413-3705';
  const EMAIL = 'hello@bertrandgroup.ca';

  const TOOLS = [
    ['hammer', 'Claw hammer'], ['wrench', 'Adjustable wrench'], ['phone', 'Phone'],
    ['level', 'Spirit level'], ['bulb', 'Light bulb'], ['laptop', 'Laptop']
  ];

  /* ---------- the foreman's orange pen (B and D) ---------- */
  function pen(c, font, seed) {
    const r = rng(seed), J = (a) => (r() * 2 - 1) * a;
    const st = `fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"`;
    const loop = (cx, cy, rx, ry) => {
      const a0 = r() * 360, P = [];
      for (let i = 0; i <= 64; i++) {
        const a = ((a0 + i * (400 / 64)) * Math.PI) / 180, k = 1 + (i / 64) * 0.07;
        P.push([cx + rx * k * Math.cos(a) + J(1.2), cy + ry * k * Math.sin(a) + J(1.2)]);
      }
      return `<polyline points="${ptStr(P)}" ${st} stroke-width="2.3"/>`;
    };
    const arrow = (x1, y1, x2, y2) => {
      const mx = (x1 + x2) / 2 + J(16), my = (y1 + y2) / 2 + J(10);
      const ang = Math.atan2(y2 - my, x2 - mx), h = 11;
      return `<path d="M${x1} ${y1} Q${f(mx)} ${f(my)} ${x2} ${y2}" ${st} stroke-width="2"/>` +
        `<path d="M${f(x2 - h * Math.cos(ang - 0.5))} ${f(y2 - h * Math.sin(ang - 0.5))} L${x2} ${y2} L${f(x2 - h * Math.cos(ang + 0.5))} ${f(y2 - h * Math.sin(ang + 0.5))}" ${st} stroke-width="2"/>`;
    };
    const squiggle = (x1, x2, y) => {
      let d = `M${x1} ${y}`;
      for (let x = x1; x < x2; x += 12) d += ` q6 ${f(-4 + J(1.2))} 12 0`;
      return `<path d="${d}" ${st} stroke-width="2"/>`;
    };
    const tick = (x, y) => `<path d="M${x} ${y} l8 9 l17 -24" ${st} stroke-width="2.6"/>`;
    const label = (x, y, t) => `<text x="${x}" y="${y}" font-family="${font}" font-style="italic" font-size="18" fill="${c}">${t}</text>`;
    return { loop, arrow, squiggle, tick, label };
  }
  function markups(c, font) {
    const { loop, arrow, squiggle, tick, label } = pen(c, font, 5);
    return loop(645, 318, 64, 23) + arrow(588, 398, 630, 348) + label(530, 418, 'Call button') + label(530, 440, 'on every screen') +
      label(28, 112, 'Real job photos, never stock') + arrow(110, 122, 168, 212) +
      label(300, 92, 'Say what you do in one line') + arrow(356, 102, 350, 198) + squiggle(284, 408, 242) +
      tick(388, 322);
  }
  function markupsD(c, font) {
    const { loop, arrow, tick, label } = pen(c, font, 9);
    return loop(395, 150, 40, 20) + label(452, 52, 'Call button on every screen') + arrow(470, 64, 432, 138) +
      label(8, 166, 'Real job photos') + arrow(88, 176, 196, 204) +
      label(8, 318, 'One short form') + arrow(70, 328, 168, 374) + tick(226, 366);
  }

  /* ---------- the boards (D mixes B and C) ---------- */
  const BOARDS = {
    a: {
      letter: 'A', name: 'Copperplate', style: 'engrave',
      idea: 'Engraved like a banknote and printed from copper, the metal every electrician and plumber works with. The phone and the laptop get the same patient linework as the hammer.',
      c: { paper: '#F2EDE3', ink: '#1B1F27', accent: '#B0643A', soft: '#DDD5C6' },
      swatches: [['Bone', '#F2EDE3', 'Paper'], ['Engraver\u2019s ink', '#1B1F27', 'Type and linework'], ['Copper', '#B0643A', 'One accent: the seal, call buttons'], ['Plate', '#DDD5C6', 'Panels and rules']],
      font: { display: "'kepler-std-display', Georgia, serif", dw: 400, text: "'aktiv-grotesk', 'Helvetica Neue', Arial, sans-serif", wm: "'kepler-std-extended-display', Georgia, serif", names: ['Kepler Display 400, headlines and wordmark', 'Aktiv Grotesk 400 and 700, everything else'] },
      hero: (c) => svg(OBJ.workshop(), 'engrave', { vb: '0 0 600 440', ink: c.ink, paper: c.paper, accent: c.accent, label: 'Engraved workshop' }),
      heroNote: 'Hero drawing: a shop in Northern Ontario, engraved',
      borrowed: 'The 1976 Apple logo: fine engraved lines and a drawing that tells a story. Canadian banknotes for the guilloche ring.',
      fits: 'Engraving says patience and skill without a word of copy. Copper ties the craft of engraving to the trades themselves.',
      watch: 'Too much engraving reads antique. It stays current only with modern subjects and plain sans text around it. Each client drawing takes real time.'
    },
    b: {
      letter: 'B', name: 'Marked up', style: 'sketch',
      idea: 'The studio shows its thinking. Drawings keep their construction lines, and safety orange marks up the work the way a foreman marks up a plan.',
      c: { paper: '#FAFAF7', ink: '#262626', accent: '#FF5B1A', soft: '#9A9A96' },
      swatches: [['Paper', '#FAFAF7', 'Background'], ['Graphite', '#262626', 'Type and line'], ['Pencil', '#9A9A96', 'Construction lines'], ['Safety orange', '#FF5B1A', 'One accent: markups, call buttons']],
      font: { display: "'aktiv-grotesk', 'Helvetica Neue', Arial, sans-serif", dw: 700, text: "'aktiv-grotesk', 'Helvetica Neue', Arial, sans-serif", wm: "'aktiv-grotesk', 'Helvetica Neue', Arial, sans-serif", mark: "'questa-sans', 'Helvetica Neue', Arial, sans-serif", names: ['Aktiv Grotesk 700, headlines and wordmark', 'Aktiv Grotesk 400, text', 'Questa Sans italic, the orange markups'] },
      hero: (c) => svg([...window.BS.place(OBJ.laptop(), 2.6, 0, 50), ...window.BS.place(OBJ.phoneFlat(), 1.75, 470, 40)], 'sketch',
        { vb: '0 0 720 480', ink: c.ink, paper: c.paper, accent: c.accent, guide: '#A9A8A2', seed: 21, over: markups(c.accent, "'questa-sans', sans-serif"), label: 'Sketched website, marked up' }),
      heroNote: 'Hero drawing: a client site, sketched and marked up',
      borrowed: 'The chair poster: a loose, sure hand with the guide lines left in, objects in a labelled grid.',
      fits: 'It feels like a person thinking, not a template. Safety orange is a colour every trade already reads as \u201cpay attention here.\u201d',
      watch: 'Loose drawings can look unfinished to some owners. Type and layout must stay crisp so only the drawings are loose.'
    },
    c: {
      letter: 'C', name: 'Field manual', style: 'catalogue',
      idea: 'Bertrand Studio as a mid-century tool catalogue. A website is drawn like any tool: exploded into numbered parts, so a client can see what they are buying.',
      c: { paper: '#EFE9DC', ink: '#161616', accent: '#D2321E', soft: '#E2D3A9' },
      swatches: [['Manual paper', '#EFE9DC', 'Background'], ['Press black', '#161616', 'Type and line'], ['Signal red', '#D2321E', 'One accent: the tag, call buttons'], ['Manila', '#E2D3A9', 'Tags and panels']],
      font: { display: "'halyard-display', 'Helvetica Neue', Arial, sans-serif", dw: 600, text: "'forma-djr-text', 'Helvetica Neue', Arial, sans-serif", wm: "'halyard-display', 'Helvetica Neue', Arial, sans-serif", names: ['Halyard Display 600 and 700, headlines, wordmark, part numbers', 'Forma DJR Text 400, everything else'] },
      hero: (c) => svg(OBJ.exploded(), 'catalogue', {
        vb: '0 0 780 600', ink: c.ink, paper: c.paper, accent: c.accent, label: 'A website, exploded',
        under: OBJ.explodedGuides(c.ink),
        over: OBJ.explodedCallouts(c.ink, ['Header and call button', 'Headline and job photos', 'Services', 'Contact form', 'Domain, hosting and speed'], "'halyard-display', sans-serif")
      }),
      heroNote: 'Fig. 1  A website, exploded',
      borrowed: 'Mid-century tool catalogues and technical manuals: numbered figures, exploded views, parts lists. The architectural feel, kept light.',
      fits: 'It explains the work instead of decorating it. Owners who buy tools from catalogues read this layout instantly.',
      watch: 'Mid-century type can tip into costume. Signal red must stay a single accent, and the manual details stay small.'
    },
    d: {
      letter: 'D', name: 'Marked-up manual', style: 'sketch',
      idea: 'B and C together. Marked up\u2019s loose hand and orange notes, with Field manual\u2019s pulled-apart website and type. The studio shows its thinking and explains what a client is buying.',
      c: { paper: '#F5F2EA', ink: '#222222', accent: '#FF5B1A', soft: '#9A9A96' },
      swatches: [['Shop paper', '#F5F2EA', 'Background'], ['Graphite', '#222222', 'Type and line'], ['Pencil', '#9A9A96', 'Construction lines'], ['Safety orange', '#FF5B1A', 'One accent: mark, notes, call buttons']],
      font: { display: "'halyard-display', 'Helvetica Neue', Arial, sans-serif", dw: 600, text: "'aktiv-grotesk', 'Helvetica Neue', Arial, sans-serif", wm: "'halyard-display', 'Helvetica Neue', Arial, sans-serif", names: ['Halyard Display 600 and 700, headlines, wordmark and labels', 'Aktiv Grotesk 400, text', 'Questa Sans italic, the orange markups'] },
      hero: (c) => svg(OBJ.exploded(), 'sketch', {
        vb: '0 0 780 600', ink: c.ink, paper: c.paper, accent: c.accent, guide: '#A9A8A2', seed: 8, label: 'A website, exploded and marked up',
        under: OBJ.explodedGuides('#8E8D88'),
        over: OBJ.explodedCallouts(c.ink, ['Header and call button', 'Headline and job photos', 'Services', 'Contact form', 'Domain, hosting and speed'], "'halyard-display', sans-serif", true) +
          markupsD(c.accent, "'questa-sans', sans-serif")
      }),
      heroNote: 'Hero drawing: a website pulled apart into what the client gets, marked up',
      borrowed: 'From B: the loose hand, the guide lines left in, the orange notes. From C: the pulled-apart website and Halyard type.',
      fits: 'The drawings feel like a person thinking, and the labelled website shows what an owner is paying for. Every mark on the page tells them something.',
      watch: 'Two ideas at once can get busy. Keep orange notes to one or two per drawing, and nothing goes on the page just for decoration.'
    }
  };

  /* ---------- marks ---------- */
  function markA(c, F, size = 300) {
    return `<svg viewBox="0 0 300 300" width="${size}" height="${size}" role="img" aria-label="Bertrand Studio seal">
      <circle cx="150" cy="150" r="138" fill="${c.paper}" stroke="${c.ink}" stroke-width="1"/>
      ${guilloche(150, 150, 122, 8, 42, 16, c.accent, 0.5)}
      <circle cx="150" cy="150" r="108" fill="${c.paper}" stroke="${c.ink}" stroke-width="0.9"/>
      ${guilloche(150, 150, 98, 4, 30, 8, c.ink, 0.35)}
      <circle cx="150" cy="150" r="88" fill="${c.paper}" stroke="${c.ink}" stroke-width="0.7"/>
      <text x="150" y="190" text-anchor="middle" font-family="${F.display}" font-size="118" fill="${c.ink}">B</text>
    </svg>`;
  }
  function markB(c, F, size = 300) {
    return `<svg viewBox="0 0 300 300" width="${size}" height="${size}" role="img" aria-label="Bertrand Studio mark" class="mark-b">
      <g class="guides" stroke="#A9A8A2" stroke-width="0.7" fill="none"></g>
      <text class="bb" x="92" y="232" font-family="${F.display}" font-weight="700" font-size="210" fill="${c.ink}">B</text>
      <g class="orange" fill="none" stroke="${c.accent}" stroke-width="2.4" stroke-linecap="round"></g>
    </svg>`;
  }
  function markC(c, F, size = 300) {
    const tag = window.BS.ptStr([[70, 104], [96, 80], [252, 80], [252, 214], [96, 214], [70, 190]]);
    return `<svg viewBox="0 0 300 300" width="${size}" height="${size}" role="img" aria-label="Bertrand Studio tag">
      <g transform="rotate(-7 150 150)">
        <path d="M60 147 C 20 120, 18 60, 64 40" fill="none" stroke="${c.ink}" stroke-width="1.4"/>
        <polygon points="${tag}" fill="${c.accent}" stroke="${c.ink}" stroke-width="1.4"/>
        <circle cx="92" cy="147" r="11" fill="${c.paper}" stroke="${c.ink}" stroke-width="1.4"/>
        <circle cx="92" cy="147" r="5" fill="none" stroke="${c.ink}" stroke-width="1"/>
        <text x="182" y="186" text-anchor="middle" font-family="${F.display}" font-weight="700" font-size="104" fill="${c.paper}">B</text>
        <text x="244" y="206" text-anchor="end" font-family="${F.display}" font-weight="600" font-size="11" letter-spacing="1" fill="${c.paper}">NO. 26</text>
      </g>
    </svg>`;
  }
  /* D's mark: a crisp B with the foreman's orange circle around it (the one thing that matters) */
  function loopPts(cx, cy, rx, ry, seed) {
    const r = rng(seed), P = [];
    for (let i = 0; i <= 72; i++) {
      const a = ((200 + i * (410 / 72)) * Math.PI) / 180, k = 1 + (i / 72) * 0.09;
      P.push([cx + rx * k * Math.cos(a) + (r() - 0.5) * 2, cy + ry * k * Math.sin(a) + (r() - 0.5) * 2]);
    }
    return ptStr(P);
  }
  function markD(c, F, size = 300) {
    return `<svg viewBox="0 0 300 300" width="${size}" height="${size}" role="img" aria-label="Bertrand Studio mark">
      <g stroke="#A9A8A2" stroke-width="0.7" fill="none"><line x1="20" y1="92" x2="280" y2="92"/><line x1="20" y1="208" x2="280" y2="208"/><line x1="108" y1="40" x2="108" y2="262"/><line x1="196" y1="40" x2="196" y2="262"/></g>
      <text x="150" y="208" text-anchor="middle" font-family="${F.display}" font-weight="700" font-size="164" fill="${c.ink}">B</text>
      <polyline points="${loopPts(152, 150, 98, 84, 7)}" fill="none" stroke="${c.accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-8 152 150)"/>
    </svg>`;
  }
  const MARK = { a: markA, b: markB, c: markC, d: markD };

  /* a strip of brand pattern, one per direction */
  function markupKit(c, F) {
    const st = `fill="none" stroke="${c.accent}" stroke-linecap="round" stroke-linejoin="round"`;
    const lab = (x, t) => `<text x="${x}" y="72" text-anchor="middle" font-family="${F.text}" font-size="11" fill="${c.ink}">${t}</text>`;
    return `<svg viewBox="0 0 360 80" width="100%" role="img" aria-label="Markup kit: four marks and what each means">
      <polyline points="${loopPts(45, 30, 26, 17, 3)}" ${st} stroke-width="2.2" transform="rotate(-6 45 30)"/>${lab(45, 'This matters')}
      <path d="M123 31 l8 9 l17 -24" ${st} stroke-width="2.6"/>${lab(135, 'Done')}
      <path d="M204 44 Q214 18 242 18 M233 11 L243 18 L233 25" ${st} stroke-width="2.2"/>${lab(225, 'Look here')}
      <rect x="290" y="20" width="50" height="6" rx="1" fill="#CFCBC2"/><path d="M288 36 q6 -4 12 0 t12 0 t12 0 t12 0 t6 0" ${st} stroke-width="2"/>${lab(315, 'Reword this')}
    </svg>`;
  }
  function pattern(k, c, F) {
    if (k === 'd') return markupKit(c, F);
    let g = '';
    if (k === 'a') {
      for (let j = 0; j < 16; j++) {
        const P = [];
        for (let x = 0; x <= 360; x += 2) P.push([x, 36 + 22 * Math.sin((x / 46) * Math.PI * 2 + (j / 16) * Math.PI * 2) * Math.sin((x / 360) * Math.PI)]);
        g += `<polyline points="${ptStr(P)}" fill="none" stroke="${c.accent}" stroke-width="0.55"/>`;
      }
      g += `<line x1="0" y1="4" x2="360" y2="4" stroke="${c.ink}" stroke-width=".6"/><line x1="0" y1="68" x2="360" y2="68" stroke="${c.ink}" stroke-width=".6"/>`;
    } else if (k === 'b') {
      for (let x = 6; x < 360; x += 24) g += `<line x1="${x}" y1="0" x2="${x}" y2="72" stroke="#A9A8A2" stroke-width=".6"/>`;
      for (let y = 6; y < 72; y += 24) g += `<line x1="0" y1="${y}" x2="360" y2="${y}" stroke="#A9A8A2" stroke-width=".6"/>`;
      g += `<path d="M78 40 l8 9 l17 -24" fill="none" stroke="${c.accent}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
      g += `<ellipse cx="222" cy="34" rx="34" ry="16" fill="none" stroke="${c.accent}" stroke-width="2.2" transform="rotate(-4 222 34)"/>`;
      g += `<path d="M290 52 q8 -4 16 0 t16 0 t16 0" fill="none" stroke="${c.accent}" stroke-width="2" stroke-linecap="round"/>`;
    } else {
      g += `<line x1="0" y1="50" x2="360" y2="50" stroke="${c.ink}" stroke-width="1.2"/>`;
      for (let x = 0, i = 0; x <= 360; x += 6, i++) {
        const long = i % 5 === 0;
        g += `<line x1="${x}" y1="50" x2="${x}" y2="${long ? 34 : 42}" stroke="${c.ink}" stroke-width="${long ? 1 : 0.7}"/>`;
        if (long && i % 10 === 0) g += `<text x="${x + 2}" y="28" font-family="${F.display}" font-weight="600" font-size="10" fill="${c.ink}">${i / 10}</text>`;
      }
      g += `<polygon points="186,56 194,68 178,68" fill="${c.accent}"/>`;
    }
    return `<svg viewBox="0 0 360 72" width="100%" role="img" aria-label="Brand pattern">${g}</svg>`;
  }
  function lockup(k, B) {
    const F = B.font;
    const wm = k === 'a' ? `font-family:${F.wm};letter-spacing:.16em;text-transform:uppercase;font-size:15px` :
      k === 'b' ? `font-family:${F.wm};font-weight:700;letter-spacing:-.02em;font-size:20px` :
        `font-family:${F.wm};font-weight:700;letter-spacing:.07em;text-transform:uppercase;font-size:15px`;
    return `<div class="lockup">${MARK[k](B.c, F, 58)}<span class="lk-rule"></span><span style="${wm}">Bertrand Studio</span></div>`;
  }

  function wordmark(k, B) {
    const F = B.font;
    if (k === 'a') return `<p class="wm" style="font-family:${F.wm};letter-spacing:.16em;text-transform:uppercase;font-size:27px">Bertrand Studio</p>`;
    if (k === 'b') return `<p class="wm wm-b" style="font-family:${F.wm};font-weight:700;letter-spacing:-.02em;font-size:38px">Bertrand Studio</p>`;
    return `<p class="wm" style="font-family:${F.wm};font-weight:700;letter-spacing:.07em;text-transform:uppercase;font-size:27px">Bertrand Studio</p>`;
  }

  function appIcon(k, B, px) {
    const c = B.c, F = B.font;
    if (k === 'a') return `<svg viewBox="0 0 120 120" width="${px}" height="${px}"><rect width="120" height="120" rx="27" fill="${c.ink}"/>${guilloche(60, 60, 44, 4, 26, 10, c.accent, 0.6)}<circle cx="60" cy="60" r="36" fill="${c.ink}"/><text x="60" y="80" text-anchor="middle" font-family="${F.display}" font-size="56" fill="${c.paper}">B</text></svg>`;
    if (k === 'b') return `<svg viewBox="0 0 120 120" width="${px}" height="${px}"><rect width="120" height="120" rx="27" fill="${c.accent}"/><line x1="10" y1="88" x2="110" y2="88" stroke="${c.paper}" stroke-width="1" opacity=".55"/><line x1="10" y1="30" x2="110" y2="30" stroke="${c.paper}" stroke-width="1" opacity=".55"/><line x1="38" y1="12" x2="38" y2="108" stroke="${c.paper}" stroke-width="1" opacity=".55"/><text x="35" y="88" font-family="${F.display}" font-weight="700" font-size="80" fill="${c.paper}">B</text></svg>`;
    if (k === 'd') return `<svg viewBox="0 0 120 120" width="${px}" height="${px}"><rect x=".5" y=".5" width="119" height="119" rx="27" fill="${c.paper}" stroke="rgba(0,0,0,.14)"/><text x="60" y="83" text-anchor="middle" font-family="${F.display}" font-weight="700" font-size="66" fill="${c.ink}">B</text><polyline points="${loopPts(61, 60, 40, 35, 7)}" fill="none" stroke="${c.accent}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-8 61 60)"/></svg>`;
    return `<svg viewBox="0 0 120 120" width="${px}" height="${px}"><rect width="120" height="120" rx="27" fill="${c.accent}"/><circle cx="26" cy="26" r="7" fill="${c.paper}"/><circle cx="26" cy="26" r="3" fill="${c.accent}"/><text x="64" y="86" text-anchor="middle" font-family="${F.display}" font-weight="700" font-size="70" fill="${c.paper}">B</text></svg>`;
  }

  /* ---------- business cards ---------- */
  function cards(k, B) {
    const c = B.c, F = B.font;
    const base = `background:${c.paper};color:${c.ink};font-family:${F.text}`;
    if (k === 'a') return `
      <div class="card" style="${base}"><div class="card-front">${markA(c, F, 86)}<span style="font-family:${F.wm};letter-spacing:.16em;text-transform:uppercase;font-size:14px">Bertrand Studio</span></div></div>
      <div class="card" style="${base}"><div class="card-back"><p style="font-family:${F.display};font-size:22px">Scott Bertrand</p><p class="small">${HEADLINE}</p><hr style="border-color:${c.accent}"><p class="small">${PHONE}<br>${EMAIL}</p></div></div>`;
    if (k === 'b') return `
      <div class="card" style="${base}"><div class="card-front"><span class="card-wm-b" style="font-family:${F.wm};font-weight:700;font-size:26px;letter-spacing:-.02em">Bertrand Studio<i></i></span></div></div>
      <div class="card" style="${base}"><div class="card-back"><p style="font-weight:700;font-size:18px">Scott Bertrand</p><p class="small">${HEADLINE}</p><p class="small"><span class="circled" style="--acc:${c.accent}">${PHONE}</span><br>${EMAIL}</p></div></div>`;
    if (k === 'd') return `
      <div class="card" style="${base}"><div class="card-front">${markD(c, F, 96)}<span style="font-family:${F.wm};font-weight:700;letter-spacing:.07em;text-transform:uppercase;font-size:14px">Bertrand Studio</span></div></div>
      <div class="card" style="${base}"><div class="card-back"><p style="font-family:${F.display};font-weight:600;font-size:18px">Scott Bertrand</p>
        <p class="small">${HEADLINE}</p>
        <p class="small"><span class="circled" style="--acc:${c.accent}">${PHONE}</span><br>${EMAIL}</p></div></div>`;
    return `
      <div class="card" style="${base}"><div class="card-front card-front-c"><span style="background:${c.accent};color:${c.paper};font-family:${F.wm};font-weight:700;letter-spacing:.07em;font-size:15px;padding:6px 10px">BERTRAND STUDIO</span><span class="small" style="font-family:${F.display};font-weight:600;letter-spacing:.08em">FIG. B  SUDBURY, ONTARIO</span></div></div>
      <div class="card" style="${base}"><div class="card-back"><p style="font-family:${F.display};font-weight:600;font-size:18px">Scott Bertrand</p>
        <table class="parts" style="font-family:${F.text}"><tr><td>01</td><td>Websites</td></tr><tr><td>02</td><td>Apps</td></tr><tr><td>03</td><td>Brand and graphics</td></tr></table>
        <p class="small">${PHONE}<br>${EMAIL}</p></div></div>`;
  }

  /* ---------- website first screen ---------- */
  function webMock(k, B) {
    const c = B.c, F = B.font;
    const wmStyle = k === 'b' ? `font-family:${F.wm};font-weight:700;letter-spacing:-.02em;font-size:16px` :
      k === 'a' ? `font-family:${F.wm};letter-spacing:.16em;text-transform:uppercase;font-size:12px` :
        `font-family:${F.wm};font-weight:700;letter-spacing:.07em;text-transform:uppercase;font-size:12px`;
    const btn = k === 'b' ? `background:${c.ink};color:${c.paper}` : `background:${c.accent};color:${c.paper}`;
    return `<div class="web" style="background:${c.paper};color:${c.ink};font-family:${F.text}">
      <div class="web-bar"><span style="${wmStyle}">Bertrand Studio</span><span class="web-nav"><span>Work</span><span>Services</span><span>About</span><b>${PHONE}</b></span></div>
      <div class="web-hero">
        <div class="web-copy">
          <h3 style="font-family:${F.display};font-weight:${F.dw};${k === 'b' ? 'letter-spacing:-.025em;' : ''}">${HEADLINE}</h3>
          <p>Trades first. Every service business welcome. Built in Sudbury, one business at a time.</p>
          <span class="web-btns"><span class="web-btn" style="${btn}">Call the studio</span><span class="web-link">See the work</span></span>
        </div>
        <div class="web-art">${B.hero(c)}</div>
      </div>
    </div>`;
  }

  /* ---------- build ---------- */
  function build(k) {
    const B = BOARDS[k], c = B.c, F = B.font;
    document.title = `${B.letter}. ${B.name} | Bertrand Studio brand board`;
    const root = document.getElementById('board');
    root.style.setProperty('--paper', c.paper);
    root.style.setProperty('--ink', c.ink);
    root.style.setProperty('--accent', c.accent);
    root.style.setProperty('--text', F.text);
    root.style.setProperty('--display', F.display);

    const cat = TOOLS.map(([o, name], i) =>
      `<figure class="tool">${svg(OBJ[o](), B.style, { ink: c.ink, paper: c.paper, accent: c.accent, seed: 30 + i, guideRate: 0.45, label: name })}
       <figcaption>${k === 'c' ? `<b style="font-family:${F.display};font-weight:600">No. 0${i + 1}</b> ` : ''}${name}</figcaption></figure>`).join('');

    const sw = B.swatches.map(([n, hex, role]) =>
      `<div class="sw"><span class="chip" style="background:${hex}"></span><b>${n}</b><span>${hex}</span><span>${role}</span></div>`).join('');

    const others = Object.keys(BOARDS).filter((x) => x !== k).map((x) =>
      `<a href="${x}-${BOARDS[x].name.toLowerCase().replace(/ /g, '-')}.html">${BOARDS[x].letter}. ${BOARDS[x].name}</a>`).join('');

    root.innerHTML = `
      <header class="b-head">
        <p class="b-letter" style="font-family:${F.display};font-weight:${F.dw}">${B.letter}</p>
        <div><h1 style="font-family:${F.display};font-weight:${F.dw}">${B.name}</h1><p class="b-idea">${B.idea}</p></div>
        <nav class="b-nav"><a href="index.html">All boards</a>${others}</nav>
      </header>
      <section class="grid">
        <figure class="tile span8 t-hero">${B.hero(c)}<figcaption>${B.heroNote}</figcaption></figure>
        <div class="tile span4 t-mark">
          <p class="t-label">Mark</p>
          <div class="mark-wrap">${MARK[k](c, F, 260)}</div>
          ${wordmark(k, B)}
          <p class="small muted">A division of Bertrand Group Canada</p>
          <p class="t-label t-sub">Lockup</p>${lockup(k, B)}
          <p class="t-label t-sub">${k === 'd' ? 'Markup kit' : 'Pattern'}</p>${pattern(k, c, F)}
          <div class="icons">${appIcon(k, B, 72)}${appIcon(k, B, 48)}${appIcon(k, B, 32)}<span class="small muted">App icon</span></div>
        </div>
        <div class="tile span5 t-colour"><p class="t-label">Colour</p><div class="sws">${sw}</div></div>
        <div class="tile span7 t-type"><p class="t-label">Type</p>
          <p class="spec-d" style="font-family:${F.display};font-weight:${F.dw};${k === 'b' ? 'letter-spacing:-.025em;' : ''}">${HEADLINE}</p>
          <p class="spec-t">${BODY}</p>
          <ul class="spec-n">${F.names.map((n) => `<li>${n}</li>`).join('')}</ul>
        </div>
        <div class="tile span12 t-cat"><p class="t-label">A catalogue of the trades. Websites and apps are tools too, so they are drawn like tools.</p><div class="tools">${cat}</div></div>
        <div class="tile span8 t-web"><p class="t-label">Website, first screen</p>${webMock(k, B)}</div>
        <div class="tile span4 t-card"><p class="t-label">Business card, front and back</p><div class="cards">${cards(k, B)}</div></div>
        <div class="tile span12 t-notes">
          <div><p class="t-label">Borrowed from</p><p>${B.borrowed}</p></div>
          <div><p class="t-label">Why it fits</p><p>${B.fits}</p></div>
          <div><p class="t-label">Watch out</p><p>${B.watch}</p></div>
        </div>
      </section>
      <p class="foot">Brand board ${B.letter} of ${Object.keys(BOARDS).length}. Brainstorm comp, December 27, 2026. Copy is placeholder. Every font is already in the studio\u2019s Adobe Fonts kit.</p>`;

    if (k === 'b') document.fonts.ready.then(() => finishMarkB(c));
  }

  /* B's mark: pencil construction drawn around the real letter once the font has loaded */
  function finishMarkB(c) {
    document.querySelectorAll('svg.mark-b').forEach((s) => {
      const t = s.querySelector('.bb'), bb = t.getBBox(), g = s.querySelector('.guides'), o = s.querySelector('.orange');
      const top = bb.y + bb.height * 0.2, base = bb.y + bb.height * 0.8, mid = (top + base) / 2;
      const L = (x1, y1, x2, y2) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`;
      g.innerHTML = L(14, top, 286, top) + L(14, base, 286, base) + L(30, mid, 270, mid) +
        L(bb.x + 8, 20, bb.x + 8, 282) + L(bb.x + bb.width - 6, 34, bb.x + bb.width - 6, 270) +
        `<circle cx="${f(bb.x + bb.width * 0.62)}" cy="${f((top + mid) / 2)}" r="${f((mid - top) / 2 + 4)}"/>` +
        `<circle cx="${f(bb.x + bb.width * 0.64)}" cy="${f((mid + base) / 2)}" r="${f((base - mid) / 2 + 5)}"/>`;
      o.innerHTML = `<path d="M${f(bb.x - 6)} ${f(base + 14)} q ${f(bb.width / 2)} 7 ${f(bb.width + 14)} -3"/>`;
    });
  }

  /* index page */
  function index() {
    const root = document.getElementById('index');
    root.innerHTML = Object.keys(BOARDS).map((k) => {
      const B = BOARDS[k], c = B.c;
      return `<a class="pick" href="${k}-${B.name.toLowerCase().replace(/ /g, '-')}.html" style="background:${c.paper};color:${c.ink}">
        <div class="pick-art">${B.hero(c)}</div>
        <p class="pick-name" style="font-family:${B.font.display};font-weight:${B.font.dw}">${B.letter}. ${B.name}</p>
        <p class="pick-idea" style="font-family:${B.font.text}">${B.idea}</p></a>`;
    }).join('');
  }

  window.BSBoard = { build, index };
})();
