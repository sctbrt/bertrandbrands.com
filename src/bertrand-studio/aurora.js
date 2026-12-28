/*
  The aurora: the studio's one big piece of colour (Scott, Dec 28 2026: "use the aurora as a motif").
  A curtain of upright rays in the studio's orange (ember at the hem, safety orange, a pale glow that thins
  into the paper), with fainter curtains further back: one more in orange, and one in violet thinning to blue,
  so the light cools as it goes away from you. Sudbury's northern sky, drawn the way the pen draws.
  Made once at build time and placed in every title plate by Aurora.astro. Fixed seeds, so it never changes.
*/
function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function f(n) { return Math.round(n * 10) / 10; }
/* a slow, smooth wander between 0 and 1 */
function wander(r) { var a = r() * 6.283, b = r() * 6.283, c = r() * 6.283; return function (u, k) { return 0.5 + 0.5 * (0.55 * Math.sin(u * k * 6.283 + a) + 0.3 * Math.sin(u * k * 2.3 * 6.283 + b) + 0.15 * Math.sin(u * k * 5.3 * 6.283 + c)); }; }

var X0 = 60, X1 = 1010;                       /* the curtain's far end (left) and near end (right) */
function U(x) { return (x - X0) / (X1 - X0); }
/* the hem: one smooth line a curtain stands on. It starts high and far away and sweeps down toward you. */
var front = {
  hem: function (u) { return 130 + 805 * Math.pow(u, 1.45) + (8 + 38 * u) * Math.sin(u * 8.8 + 0.9); },
  rise: function (u) { return 20 + 950 * Math.pow(u, 1.3); },
  fade: function (u) { return Math.min(1, Math.pow(Math.max(0, u - 0.1) / 0.42, 2)); }          /* it thins out toward the far end */
};
var behind = {
  hem: function (u) { return 40 + 550 * Math.pow(u, 1.3) + (6 + 24 * u) * Math.sin(u * 6.1 + 2.6); },
  rise: function (u) { return 20 + 560 * Math.pow(u, 1.2); },
  fade: function (u) { return Math.min(1, Math.pow(Math.max(0, u - 0.22) / 0.45, 2)); }
};

/* one layer of upright rays. Each ray's foot follows the hem exactly, so the hem stays one clean line. */
function layer(c, o) {
  var r = rng(o.seed), fold = wander(r), tall = wander(r), out = '', x = X0;
  while (x < X1) {
    var u = U(x), w = o.w[0] + r() * (o.w[1] - o.w[0]);
    var h = c.rise(u) * (1 - o.riseVar + 2 * o.riseVar * tall(u, o.beams)) * (1 - o.hJit / 2 + r() * o.hJit);
    var a = o.alpha * c.fade(u) * (o.floor + (1 - o.floor) * fold(u, o.folds)) * (1 - o.jit + r() * o.jit);
    var keep = o.thin ? r() < Math.min(1, u / o.thin) : true;       /* toward the far end, fewer rays */
    if (a > 0.02 && keep) {
      var y1 = c.hem(u), y2 = c.hem(U(x + w)), top = Math.min(y1, y2) - h;
      out += '<path d="M' + f(x) + ' ' + f(y1) + 'L' + f(x + w) + ' ' + f(y2) + 'V' + f(top) + 'H' + f(x) + 'Z" opacity="' + a.toFixed(2) + '"/>';
    }
    x += o.step ? o.step[0] + r() * (o.step[1] - o.step[0]) : w - 0.4;
  }
  return out;
}
var back = layer(behind, { seed: 5, w: [4, 4], riseVar: 0.25, beams: 3.3, hJit: 0, folds: 1.9, alpha: 0.6, floor: 0.4, jit: 0 });
var backRays = layer(behind, { seed: 61, w: [2.5, 8], step: [6, 14], riseVar: 0.4, beams: 5.1, hJit: 0.16, folds: 1.9, alpha: 0.5, floor: 0.06, jit: 0.8, thin: 0.4 });
var body = layer(front, { seed: 11, w: [4, 4], riseVar: 0.2, beams: 2.6, hJit: 0, folds: 2.4, alpha: 0.96, floor: 0.5, jit: 0 });
var rays = layer(front, { seed: 23, w: [2.5, 9], step: [4, 9], riseVar: 0.42, beams: 6.5, hJit: 0.16, folds: 2.4, alpha: 0.8, floor: 0.06, jit: 0.8, thin: 0.3 });
var deep = layer(front, { seed: 31, w: [3, 11], step: [10, 28], riseVar: 0.3, beams: 4.2, hJit: 0.2, folds: 3.1, alpha: 0.42, floor: 0, jit: 0.8 });
var lite = layer(front, { seed: 47, w: [1.5, 5], step: [12, 34], riseVar: 0.3, beams: 5.5, hJit: 0.2, folds: 3.7, alpha: 0.4, floor: 0.1, jit: 0.8 });

/* the cool curtain: the same aurora further off, higher and smaller, in violet thinning to blue */
var BX0 = -60, BX1 = 880;
function BU(x) { return (x - BX0) / (BX1 - BX0); }
function bhem(u) { return 90 + 640 * Math.pow(u, 1.45) + (5 + 22 * u) * Math.sin(u * 7.1 + 2.2); }
function brise(u) { return 30 + 560 * Math.pow(u, 1.05); }
function bfade(u) { return Math.min(1, Math.pow(u / 0.4, 2)); }
function backLayer(o) {
  var r = rng(o.seed), fold = wander(r), tall = wander(r), out = '', x = BX0;
  while (x < BX1) {
    var u = BU(x), w = o.w[0] + r() * (o.w[1] - o.w[0]);
    var h = brise(u) * (1 - o.riseVar + 2 * o.riseVar * tall(u, o.beams)) * (1 - o.hJit / 2 + r() * o.hJit);
    var a = o.alpha * bfade(u) * (o.floor + (1 - o.floor) * fold(u, o.folds)) * (1 - o.jit + r() * o.jit);
    var keep = o.thin ? r() < Math.min(1, u / o.thin) : true;
    if (a > 0.02 && keep) {
      var y1 = bhem(u), y2 = bhem(BU(x + w)), top = Math.min(y1, y2) - h;
      out += '<path d="M' + f(x) + ' ' + f(y1) + 'L' + f(x + w) + ' ' + f(y2) + 'V' + f(top) + 'H' + f(x) + 'Z" opacity="' + a.toFixed(2) + '"/>';
    }
    x += o.step ? o.step[0] + r() * (o.step[1] - o.step[0]) : w - 0.4;
  }
  return out;
}
var bBody = backLayer({ seed: 71, w: [4, 4], riseVar: 0.22, beams: 2.2, hJit: 0, folds: 2.0, alpha: 0.5, floor: 0.3, jit: 0 });
var bRays = backLayer({ seed: 83, w: [2.5, 8], step: [4, 9], riseVar: 0.42, beams: 5.5, hJit: 0.16, folds: 2.0, alpha: 0.6, floor: 0.06, jit: 0.8, thin: 0.3 });
/* Cut a layer of rays into bands, left to right, so the page can brighten and dim them one after another:
   a slow wave of light travelling along the curtain. Without motion they are simply the same rays. */
function bands(paths, n, kind) {
  var list = paths.split('<path').filter(Boolean), size = Math.ceil(list.length / n), out = '';
  for (var i = 0; i < n; i++) {
    var part = list.slice(i * size, (i + 1) * size);
    if (part.length) out += '<g class="au-band au-band-' + kind + '" style="--i:' + i + '"><path' + part.join('<path') + '</g>';
  }
  return out;
}

/** The finished drawing, as one SVG string. */
export const aurora =
  '<svg viewBox="0 0 1000 1000" preserveAspectRatio="none" focusable="false">' +
  '<defs>' +
  '<linearGradient id="au-front" x1="0" y1="1" x2="0" y2="0">' +
  '<stop offset="0" stop-color="#BD3E0B"/><stop offset=".06" stop-color="#D9480F"/><stop offset=".15" stop-color="#FF5B1A"/>' +
  '<stop offset=".5" stop-color="#FF5B1A" stop-opacity=".96"/><stop offset=".72" stop-color="#FF7A45" stop-opacity=".66"/>' +
  '<stop offset=".9" stop-color="#FF9E73" stop-opacity=".26"/><stop offset="1" stop-color="#FFB48C" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="au-back" x1="0" y1="1" x2="0" y2="0">' +
  '<stop offset="0" stop-color="#FF5B1A"/><stop offset=".3" stop-color="#FF7A45" stop-opacity=".8"/>' +
  '<stop offset=".7" stop-color="#FF9E73" stop-opacity=".35"/><stop offset="1" stop-color="#FFB48C" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="au-deep" x1="0" y1="1" x2="0" y2="0">' +
  '<stop offset="0" stop-color="#A93508"/><stop offset=".12" stop-color="#BD3E0B" stop-opacity=".9"/>' +
  '<stop offset=".38" stop-color="#D9480F" stop-opacity=".45"/><stop offset=".7" stop-color="#FF5B1A" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="au-lite" x1="0" y1="1" x2="0" y2="0">' +
  '<stop offset="0" stop-color="#EEEAE0" stop-opacity="0"/><stop offset=".1" stop-color="#EEEAE0" stop-opacity=".6"/>' +
  '<stop offset=".6" stop-color="#EEEAE0" stop-opacity=".4"/><stop offset="1" stop-color="#EEEAE0" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="au-cool" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#8B5CF6" stop-opacity=".9"/><stop offset=".25" stop-color="#8B5CF6" stop-opacity=".8"/><stop offset=".6" stop-color="#3B6FF0" stop-opacity=".5"/><stop offset=".85" stop-color="#7FA2FF" stop-opacity=".2"/><stop offset="1" stop-color="#7FA2FF" stop-opacity="0"/></linearGradient>' +
  '<filter id="au-fine" x="-8%" y="-8%" width="116%" height="116%"><feGaussianBlur stdDeviation="1.5 0.6"/></filter>' +
  '<filter id="au-soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5 14"/></filter>' +
  '</defs>' +
  '<g class="au-back"><g fill="url(#au-back)" filter="url(#au-soft)">' + back + '</g><g fill="url(#au-back)" filter="url(#au-fine)">' + backRays + '</g></g>' +
  '<g class="au-back au-cool"><g fill="url(#au-cool)">' + bands(bBody, 12, 'c') + '</g><g fill="url(#au-cool)" filter="url(#au-fine)">' + bRays + '</g></g>' +
  '<g class="au-front">' +
  '<g fill="url(#au-front)">' + bands(body, 18, 'a') + '</g>' +
  '<g fill="url(#au-front)" filter="url(#au-fine)">' + bands(rays, 12, 'b') + '</g>' +
  '<g fill="url(#au-deep)" filter="url(#au-fine)">' + deep + '</g>' +
  '<g fill="url(#au-lite)" filter="url(#au-fine)">' + lite + '</g></g>' +
  '</svg>';

/** The same aurora after dark, for the closing band: its own ids (so both can sit on one page), and without the
    paper-coloured glints, which only make sense on paper. */
export const auroraNight = aurora
  .replace(/<g fill="url\(#au-lite\)"[^>]*>(?:<path[^>]*\/>)*<\/g>/, '')
  .replace(/au-(front|back|deep|lite|cool|fine|soft)/g, 'aun-$1');

/** The cool curtain by itself: the violet and blue that hang behind the orange, with the orange taken away. It goes
    behind a client's app screens when they show in colour, so the only orange in view is the client's (Scott, Dec 28).
    Its own ids, so it can share a page with the other two. */
export const auroraCool = aurora
  .replace(/<g class="au-back"><g fill="url\(#au-back\)".*?<\/g><\/g>(?=<g class="au-back au-cool">)/, '')
  .replace(/<g class="au-front">.*<\/g>(?=<\/svg>)/, '')
  .replace(/<linearGradient id="au-(front|back|deep|lite)".*?<\/linearGradient>/g, '')
  .replace(/class="au-back au-cool"/, 'class="auc-curtain"')
  .replace(/au-(cool|fine|soft)/g, 'auc-$1');
