/* Isolde: skeleton, cloth, hat and braid physics, her cards and their light (PixiJS v8). Built on Rosy's rig engine. */
const ISOLDE_DATA = {"scale":0.5,"cell":40,"size":[2600,3000],"parts":[{"name":"backHat","x":667,"y":278,"w":1523,"h":803,"z":1,"occ":["111111110000000000000000000000000000000","111111111100000000000000000000000000000","111111111111000000000000000000000000000","111111111111110000000000000000000000000","111111111111111000000000000000000000000","111111111111111110000000000000000000000","111111111111111111000000000000000000000","011111111111111111100000000000000000000","001111111111111111111000000000000000000","001111111111111111111100000000000000000","000111111111111111111110000000000000000","000011111111111111111111100000000000000","000001111111111111111111110000000000000","000000111111111111111111111100000000000","000000011111111111111111111111000000000","000000000111111111111111111111110000000","000000000001111111111111111111111111000","000000000000011111111111111111111111110","000000000000000001111111111111111111111","000000000000000000000011111111111111110","000000000000000000000000000001111000000"]},{"name":"dressBack","x":94,"y":1730,"w":2103,"h":1270,"z":2,"occ":["00000000000000000000011111111000000000000000000000000","00000000000000000001111111111100000000000000000000000","00000000000000000011111111111110000000000000000000000","00000000000000000111111111111110000000000000000000000","00000000000000001111111111111111000000000000000000000","00000000000000011111111111111111100000000000000000000","00000000000000111111111111111111110000000000000000000","00000000000000111111111111111111110000000000000000000","00000000000001111111111111111111110000000000000000000","00000000000011111111111111111111110000000000000000000","00000000000011111111111111111111111000000000000000000","00000000000111111111111111111111111100000000000000000","00000000000111111111111111111111111110000000000000000","00000000001111111111111111111111111111000000000000000","00000000001111111111111111111111111111000000000000000","00000000011111111111111111111111111111100000000000000","00000000011111111111111111111111111111110000000000000","00000000111111111111111111111111111111111000000000000","00000000111111111111111111111111111111111000000000000","00000001111111111111111111111111111111111100000000000","00000001111111111111111111111111111111111110000000000","00000011111111111111111111111111111111111111000000000","00000111111111111111111111111111111111111111100000000","00000111111111111111111111111111111111111111100000000","00001111111111111111111111111111111111111111110000000","00001111111111111111111111111111111111111111111000000","00011111111111111111111111111111111111111111111100000","00011111111111111111111111111111111111111111111100000","00111111111111111111111111111111111111111111111110000","11111111111111111111111111111111111111111111111111000","11111111111111111111111111111111111111111111111111110","11111111111111111111111111111111111111111111111111111"]},{"name":"leg","x":841,"y":2024,"w":511,"h":976,"z":3,"occ":["0000000010000","0000000110000","0000000100000","0000000100000","0000001100000","0000001000000","0000001111000","0000011111100","0000011111110","0000111111110","0000111111110","0000111111110","0001111111110","0001111111110","0001111111110","1111111111111","1111111111111","1111111111110","0111111111110","1111111111100","1111111111100","0111111111110","0111111111110","1111111111100","1111111111000"]},{"name":"dressFront","x":839,"y":1959,"w":514,"h":821,"z":4,"occ":["0000000111000","0000001111100","0000001111100","0000011111100","0000011111100","0000011111100","0000111111110","0000111111110","0000111111110","0001111111110","0001111111110","0011111111110","0011111111111","0011111111111","0011111111111","0111111111111","1111111111111","1111110011011","1000000000000","0000000000000","0010000000000"]},{"name":"bagLine","x":1076,"y":1917,"w":348,"h":329,"z":5,"occ":["001111111","111111111","111111101","110010111","110011111","111111111","111011110","111111000","011000000"]},{"name":"braidR","x":1147,"y":637,"w":1238,"h":1984,"z":6,"occ":["0000000001111000000000000000000","1000000001111100000000000000000","1000000001111100000000000000000","0000000001111100000000000000000","0000000001111100000000000000000","0000000001111110000000000000000","0000000011111110000000000000000","0000000011111110000000000000000","0001100011111111000000000000000","0000000011111111000000000000000","0000000011111111000000000000000","0000000011111111000000000000000","0000000001111111000000000000000","0000000000011111100000000000000","0000000000011111100000000000000","0000000000011111110000000000000","0000000000011111111000000000000","0000000000001111111000000000000","0000000000000111111100000000000","0000000000000011111110000000000","0000000000000001111110000000000","0000000000000001111111000000000","0000000000000001111111100000000","0000000000000000011111110000000","0000000000000000001111111100000","0000000000000000000111111100000","0000000000000000000011111110000","0000000000000000000001111111000","0000000000000000000000011111000","0000000000000000000000001111100","0000000000000000000000000111100","0000000000000000000000000111100","0000000000000000000000000111110","0000000000000000000000000011110","0000000000000000000000000011110","0000000000000000000000000011110","0000000000000000000000000011110","0000000000000000000000000111111","0000000000000000000000000111111","0000000000000000000000000111111","0000000000000000000000000111111","0000000000000000000000000011111","0000000000000000000000110111110","0000000000000000000000111111110","0000000000000000000000011111110","0000000000000000000000001111110","0000000000000000000000001111100","0000000000000000000000001111000","0000000000000000000000001100000","0000000000000000000000001100000"]},{"name":"cardsR","x":1599,"y":2270,"w":501,"h":476,"z":7,"occ":["0000000000000","0000000000000","0000001100000","0000111111000","0001111111100","0001111111100","0001111111100","0011111111000","0011111110000","0011111100000","0011111100000","0000010000000"]},{"name":"armR","x":1521,"y":1515,"w":369,"h":1266,"z":8,"occ":["0011110000","0011110000","0111110000","0111110000","0111110000","0111110000","1111110000","1111110000","1111100000","1111100000","1111100000","1111100000","1111100000","1111100000","1111100000","1111100000","1111100000","1111100000","1111100000","1111100000","1111000000","1111000000","1111000000","1111000000","1111000000","0111000000","1111000000","1111111000","0111111011","0111111110","0001111110","0000011100"]},{"name":"braidL","x":154,"y":399,"w":1492,"h":2107,"z":9,"occ":["00000000000000000000000000011111111000","00000000000000000000000001111111111100","00000000000000000000000011111111111110","00000000000000000000000111111111111110","00000000000000000000000111111111111111","00000000000000000000000111111111111111","00000000000000000000000111111111111111","00000000000000000000000111111111111111","00000000000000000000000111111111111111","00000000000000000000000111111111111111","00000000000000000000000111111111111111","00000000000000000000000111111111111110","00000000000000000000001111111111111110","00000000000000000000001111111111111100","00000000000000000000001111111111111100","00000000000000000000001111111100111000","00000000000000000000001111111100000000","00000000000000000000011111111000000000","00000000000000000000111111111000000000","00000000000000000000111111110000000000","00000000000000000001111111100000000000","00000000000000000001111110000000000000","00000000000000000001111110000000000000","00000000000000000011111110000000000000","00000000000000000111111100000000000000","00000000000000000111111000000000000000","00000000000000001111111000000000000000","00000000000000011111110000000000000000","00000000000000011111100000000000000000","00000000000000111111100000000000000000","00000000000000111111000000000000000000","00000000000001111110000000000000000000","00000000000001111110000000000000000000","00000000000011111100000000000000000000","00000000001111111100000000000000000000","00000000011111111000000000000000000000","00000001111111110000000000000000000000","00000011111111100000000000000000000000","00000111111110000000000000000000000000","00001111111100000000000000000000000000","00011111110000000000000000000000000000","01111111000000000000000000000000000000","01111110000000000000000000000000000000","11111110000000000000000000000000000000","11111110000000000000000000000000000000","01111100000000000000000000000000000000","11111100000000000000000000000000000000","11111000000000000000000000000000000000","11111001000000000000000000000000000000","11111111000000000000000000000000000000","11111110000000000000000000000000000000","11111010000000000000000000000000000000","01111110000000000000000000000000000000"]},{"name":"armLx","x":574,"y":1545,"w":193,"h":189,"z":9.5,"occ":["11111","11111","11111","11111","11110"]},{"name":"body","x":658,"y":1047,"w":1237,"h":887,"z":10,"occ":["0000000000000011111110000000000","0000000001111111111110000000000","0000000111111111111111000000000","0000001111111111111111110000000","0000001111111111111111111110000","0000011111111111111111111111000","0000111111111111111111111111000","0000111111111111111111111111000","0111111111111111111111111111000","0111111111111111111111111111000","1111111111111111111111111111000","1111111111111111111111111111000","1111111111111111111111111111000","1111111111111111111111111111100","1111111111111111111111111111100","1111111111111111111111111111110","1111111111111111111101111111111","0011110111111111111011111111111","0000000111111111111011111111111","0000000000111111110011111011111","0000000000000011110011111011111","0000000000000000000011111011110","0000000000000000000001110000000"]},{"name":"cardsL","x":372,"y":646,"w":513,"h":398,"z":11,"occ":["0000011111000","0000111111000","0011111111000","0011111111100","0111111111100","0111111111110","0111111111110","0001111111000","0000111110000","0000011100000"]},{"name":"armL","x":566,"y":846,"w":310,"h":893,"z":12,"occ":["11100000","11110011","00111111","00111111","00011111","00011111","00001111","00001111","00011110","00011110","00111110","00111110","01111100","01111100","01111100","11111100","11111100","11111100","11111000","11111000","11111100","11111000","11100000"]},{"name":"waist","x":837,"y":1568,"w":680,"h":642,"z":13,"occ":["00111111110000000","00111111111110000","00111111111111111","00111111111111111","01111111111111110","11111111111111110","11111111111111100","11111111111111000","11111111111111000","11111111111111000","11111101111111000","11100001111111000","11000001111110000","00000001111100000","00000000111000000","00000000110000000","00000000000000000"]},{"name":"bag","x":942,"y":1764,"w":651,"h":522,"z":14,"occ":["00000000000000000","00000000000000000","00000000000000000","00000000111100000","00001111111110000","00011111111110000","00011111111110000","00011111111110000","00011111111110000","00011111111111000","00011111111110000","00001111111000000","00001111000000000","00000000000000000"]},{"name":"bust","x":837,"y":1226,"w":761,"h":527,"z":15,"occ":["00000001111111000000","00111111111111100000","01111111111111110000","11111111111111111000","11111111111111111100","11111111111111111110","11111111111111111110","11111111111111111111","11111111111111111111","11111111111111111110","00111111111111111110","00000000111111111110","00000000000111111100","00000000000001110000"]},{"name":"neck","x":1217,"y":827,"w":323,"h":303,"z":16,"occ":["011111100","011111100","011111100","111111111","111111111","111111110","111111110","011111100"]},{"name":"face","x":1135,"y":463,"w":433,"h":531,"z":17,"occ":["01111111100","01111111110","11111111111","11111111111","11111111111","11111111111","11111111111","11111111111","11111111111","01111111111","01111111111","01111111110","00111111100","00001110000"]},{"name":"mouth","x":1276,"y":852,"w":111,"h":70,"z":18,"occ":["111","111"]},{"name":"eyeClosed","x":1128,"y":722,"w":156,"h":101,"z":18.6,"occ":["1111","1111","1100"]},{"name":"underEye","x":1162,"y":733,"w":114,"h":63,"z":19,"occ":["111","111"]},{"name":"eyeWhite","x":1170,"y":725,"w":112,"h":55,"z":20,"occ":["111","111"]},{"name":"iris","x":1213,"y":731,"w":58,"h":51,"z":21,"occ":["11","11"]},{"name":"eyeLine","x":1128,"y":701,"w":159,"h":98,"z":22,"occ":["1111","1111","1110"]},{"name":"pupil","x":1233,"y":745,"w":20,"h":23,"z":23,"occ":["1"]},{"name":"brow","x":1168,"y":647,"w":102,"h":71,"z":24,"occ":["111","110"]},{"name":"bangs","x":1037,"y":394,"w":329,"h":585,"z":25,"occ":["000011110","000111111","001111110","001111100","011111000","011110000","111100000","111100000","111100000","111100000","111100000","111110000","011110000","011100000","001110000"]},{"name":"hairCover","x":1236,"y":409,"w":415,"h":797,"z":26,"occ":["01111111000","11111111100","11111111110","11111111110","11111111111","11111111111","01111111111","01111111111","00111111111","00111111111","00001111111","00000111110","00000111110","00000111110","00000011100","00000001110","00000000110","00000110110","00000111110","00000011110"]},{"name":"hat","x":712,"y":118,"w":1482,"h":914,"z":27,"occ":["00000000000000000000011111100000000000","00000000000000000011111111110000000000","00000000000000000111111111110000000000","11000000000000011111111111111000000000","11111110000000111111111111111000000000","00000111100011111111111111111100000000","00000001111111111111111111111110000000","00000000111111111111111111111111100000","00000000001111111111111111111111110000","10000000000111111111111111000111110000","10000000000001111111111111000000000000","00000000000000111111111111000000000000","00000000000000011111111111000000000000","00000000000000001111111111100000000000","00000000000000000011111111000000000000","00000000000000000001111111100000000000","00000000000000000000111111110000000000","00000000000000000000001111111000000000","00000000000000000000000111111110000000","00000000000000000000000001111111000000","00000000000000000000000000011111111000","00000000000000000000000000000011111110","00000000000000000000000000000000000111"]}]};
(function () {
'use strict';
const TAU = Math.PI * 2, cl = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { x = cl((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
let seed = 20261204; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }, rr = (a, b) => a + (b - a) * rnd();

/* ---------------------------------------------------------------- skeleton */
const bones = [], B = {};
function bone(name, parent, px, py, tipx, tipy, phys) {
  const b = { name, parent: parent ? B[parent] : null, px, py, tipx: tipx == null ? px : tipx, tipy: tipy == null ? py + 60 : tipy,
    tx: 0, ty: 0, rot: 0, sx: 1, sy: 1, pr: 0, ptx: 0, pty: 0, w: [1, 0, 0, 1, 0, 0], s: [1, 0, 0, 1, 0, 0], phys: phys || null, idx: bones.length };
  if (parent && !B[parent]) throw new Error('unknown parent ' + parent);
  bones.push(b); B[name] = b; return b;
}
function chain(name, parent, pts, phys) {
  let p = parent;
  for (let i = 0; i < pts.length - 1; i++) { bone(name + i, p, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], phys && phys[i] ? Object.assign({}, phys[i]) : null); p = name + i; }
}
function calcWorld(b) {
  const p = b.parent, ox = b.px - (p ? p.px : 0) + b.tx + b.ptx, oy = b.py - (p ? p.py : 0) + b.ty + b.pty;
  const r = b.rot + b.pr, c = Math.cos(r), s = Math.sin(r), la = c * b.sx, lb = s * b.sx, lc = -s * b.sy, ld = c * b.sy, w = b.w;
  if (p) { const P = p.w; w[0] = P[0] * la + P[2] * lb; w[1] = P[1] * la + P[3] * lb; w[2] = P[0] * lc + P[2] * ld; w[3] = P[1] * lc + P[3] * ld; w[4] = P[0] * ox + P[2] * oy + P[4]; w[5] = P[1] * ox + P[3] * oy + P[5]; }
  else { w[0] = la; w[1] = lb; w[2] = lc; w[3] = ld; w[4] = ox; w[5] = oy; }
}
function calcSkin(b) { const w = b.w, s = b.s; s[0] = w[0]; s[1] = w[1]; s[2] = w[2]; s[3] = w[3]; s[4] = w[4] - (w[0] * b.px + w[2] * b.py); s[5] = w[5] - (w[1] * b.px + w[3] * b.py); }
const pend = (f, z, max, wind, up) => ({ type: 'pend', k: (TAU * f) * (TAU * f), c: 2 * z * TAU * f, max, wind: wind || 0, up: up == null ? 1 : up });
const blob = (f, z, max, gain) => ({ type: 'blob', k: (TAU * f) * (TAU * f), c: 2 * z * TAU * f, max, gain });

/* ---------------------------------------------------------------- wind */
const wind = { base: 0.16, gust: 0, gustT: -1, gustDur: 1.4, gustAmp: 0, next: 3, scale: 1 };
let T = 0;
const wv = [0, 0];
function windAt(x, y) {
  const W = (wind.base + wind.gust) * wind.scale + P.windAdd;
  wv[0] = W * (1 + 0.45 * Math.sin(T * 4.2 + x * 0.004 + y * 0.0025)) + P.lift * 0.55 * Math.sin(T * 6.5 + x * 0.011 + y * 0.004);
  wv[1] = -P.lift * (1 + 0.35 * Math.sin(T * 5.1 + x * 0.008));
  return wv;
}

/* ---------------------------------------------------------------- physics */
function stepPhys(b, dt) {
  const ph = b.phys;
  if (ph.type === 'blob') {
    b.ptx = b.pty = 0; calcWorld(b); const w = b.w;
    if (!ph.init) { ph.x = w[4]; ph.y = w[5]; ph.vx = ph.vy = 0; ph.init = true; }
    ph.vx += (ph.k * (w[4] - ph.x) - ph.c * ph.vx) * dt; ph.vy += (ph.k * (w[5] - ph.y) - ph.c * ph.vy) * dt;
    ph.x += ph.vx * dt; ph.y += ph.vy * dt;
    let dx = (ph.x - w[4]) * ph.gain, dy = (ph.y - w[5]) * ph.gain; const d = Math.hypot(dx, dy);
    if (d > ph.max) { dx *= ph.max / d; dy *= ph.max / d; }
    b.ptx = dx * 0.6; b.pty = dy; calcWorld(b); return;
  }
  b.pr = 0; calcWorld(b); const w = b.w, lx = b.tipx - b.px, ly = b.tipy - b.py;
  const tx = w[0] * lx + w[2] * ly + w[4], ty = w[1] * lx + w[3] * ly + w[5];
  if (!ph.init) { ph.x = tx; ph.y = ty; ph.vx = ph.vy = 0; ph.init = true; }
  let ax = ph.k * (tx - ph.x) - ph.c * ph.vx, ay = ph.k * (ty - ph.y) - ph.c * ph.vy;
  if (ph.wind) { const v = windAt(ph.x, ph.y); ax += v[0] * ph.wind; ay += v[1] * ph.wind * ph.up; }
  ph.vx += ax * dt; ph.vy += ay * dt; ph.x += ph.vx * dt; ph.y += ph.vy * dt;
  const ux = tx - w[4], uy = ty - w[5], vx = ph.x - w[4], vy = ph.y - w[5];
  let a = Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
  if (a > ph.max || a < -ph.max) {
    a = cl(a, -ph.max, ph.max); const c = Math.cos(a), s = Math.sin(a);
    ph.x = w[4] + ux * c - uy * s; ph.y = w[5] + ux * s + uy * c; ph.vx *= 0.6; ph.vy *= 0.6;
  }
  b.pr = a; calcWorld(b);
}
function updateSkeleton(dt) {
  const sub = dt > 0 ? Math.max(1, Math.ceil(dt / (1 / 120))) : 1, h = dt / sub;
  for (let s = 0; s < sub; s++) for (let i = 0; i < bones.length; i++) { const b = bones[i]; if (b.phys && dt > 0) stepPhys(b, h); else calcWorld(b); }
  for (let i = 0; i < bones.length; i++) calcSkin(bones[i]);
}
function resetPhysics() { for (const b of bones) if (b.phys) { b.phys.init = false; b.pr = 0; b.ptx = b.pty = 0; } }

/* ---------------------------------------------------------------- parts (skinned meshes) */
const K = 5, parts = {}, partList = [];
function distSeg(x, y, x1, y1, x2, y2) { const dx = x2 - x1, dy = y2 - y1, l2 = dx * dx + dy * dy; let t = l2 ? ((x - x1) * dx + (y - y1) * dy) / l2 : 0; t = cl(t, 0, 1); return Math.hypot(x - (x1 + t * dx), y - (y1 + t * dy)); }
function makePart(d, spec, tex, cell) {
  if (spec.cell) cell = spec.cell;
  const nx = spec.cell ? Math.ceil(d.w / cell) : d.occ[0].length, ny = spec.cell ? Math.ceil(d.h / cell) : d.occ.length, map = new Int32Array((nx + 1) * (ny + 1)).fill(-1), pos = [], uv = [], idx = [];
  const pl = spec.place;
  const vid = (i, j) => {
    const m = j * (nx + 1) + i; if (map[m] >= 0) return map[m];
    const lx = Math.min(i * cell, d.w), ly = Math.min(j * cell, d.h); let X = d.x + lx, Y = d.y + ly;
    if (pl) { X = pl.tx + (X - pl.fx) * pl.s; Y = pl.ty + (Y - pl.fy) * pl.s; }
    map[m] = pos.length / 2; pos.push(X, Y); uv.push(lx / d.w, ly / d.h); return map[m];
  };
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (spec.cell || d.occ[j][i] === '1') { const a = vid(i, j), b = vid(i + 1, j), c = vid(i + 1, j + 1), e = vid(i, j + 1); idx.push(a, b, c, a, c, e); }
  const n = pos.length / 2, rest = new Float32Array(pos), bi = new Int16Array(n * K), bw = new Float32Array(n * K);
  // automatic weights: inverse distance to each bone's segment, sharpened by a power
  const inf = (spec.inf || []).map(e => typeof e === 'string' ? [e] : e), pow = spec.pow || 3;
  const acc = new Map();
  for (let v = 0; v < n; v++) {
    const x = rest[2 * v], y = rest[2 * v + 1]; acc.clear();
    for (const e of inf) {
      const b = B[e[0]]; if (!b) throw new Error('bind: no bone ' + e[0]);
      const d0 = e.length >= 5 ? distSeg(x, y, e[1], e[2], e[3], e[4]) : distSeg(x, y, b.px, b.py, b.tipx, b.tipy);
      const w = (e[5] || 1) / Math.pow(d0 + 14, pow); acc.set(b.idx, (acc.get(b.idx) || 0) + w);
    }
    let arr = [...acc.entries()].sort((p, q) => q[1] - p[1]).slice(0, spec.blobs ? K - spec.blobs.length : K);
    let sum = arr.reduce((s, e) => s + e[1], 0); arr = arr.map(e => [e[0], e[1] / sum]);
    if (spec.blobs) for (const bl of spec.blobs) {
      const d2 = (x - bl[1]) * (x - bl[1]) + (y - bl[2]) * (y - bl[2]), wb = bl[4] * Math.exp(-d2 / (bl[3] * bl[3]));
      arr = arr.map(e => [e[0], e[1] * (1 - wb)]); arr.push([B[bl[0]].idx, wb]);
    }
    if (spec.grad) { const g = spec.grad, t = cl((y - g.y0) / (g.y1 - g.y0), 0, 1); arr = [[B[g.a].idx, 1 - t], [B[g.b].idx, t]]; }
    for (let k = 0; k < K; k++) { bi[v * K + k] = k < arr.length ? arr[k][0] : 0; bw[v * K + k] = k < arr.length ? arr[k][1] : 0; }
  }
  const mesh = new PIXI.MeshSimple({ texture: tex, vertices: new Float32Array(pos), uvs: new Float32Array(uv), indices: new Uint32Array(idx) });
  mesh.geometry.batchMode = 'no-batch';
  const p = { name: d.name, d, mesh, n, rest, bi, bw, pos: mesh.vertices, idx };
  parts[d.name] = p; partList.push(p); return p;
}
function skin(p) {
  if (!p.mesh.visible || p.mesh.alpha <= 0) return;
  const v = p.pos, r = p.rest, bi = p.bi, bw = p.bw, n = p.n;
  for (let i = 0; i < n; i++) {
    const x = r[2 * i], y = r[2 * i + 1]; let ox = 0, oy = 0;
    for (let k = 0; k < K; k++) { const w = bw[i * K + k]; if (w === 0) continue; const s = bones[bi[i * K + k]].s; ox += w * (s[0] * x + s[2] * y + s[4]); oy += w * (s[1] * x + s[3] * y + s[5]); }
    v[2 * i] = ox; v[2 * i + 1] = oy;
  }
}

/* ================================================================ Isolde
   Same engine as Rosy, Céleste and Béatrice (bones -> skinned meshes -> pendulum physics -> pose params -> idle + additive clips -> FX).
   The seer: a wide witch's hat, two long braids, a hand of tarot cards in each hand. She speaks with the cards.
   Coordinates are the PSD's own pixels (2600 x 3000).

   How she moves, in layers:
   1. materials: every chain is tuned for what it is (stiff felt, a heavy braid, satin, fine hair), with limits wide enough that
      nothing ever stops dead against them, and what hangs keeps hanging plumb when her body leans (applyPose), instead of
      riding her spine like a stick;
   2. idle: a breath (in a little faster than out, the shoulders a moment after the chest), a weight shift on planted feet with
      hips and shoulders tilting against each other, a gaze that moves with a blink and a head that arrives and settles, hands
      that keep adjusting their cards;
   3. clips: anticipation, the hit, an overshoot and a settle; each part reads the clip a little after the part that carries it
      (DELAY). Held poses are flat on purpose and stay alive through the sustain layer in stepIdle, so a loop has no seam;
   4. light: only hers and only a few pieces: the cards' own glow, the card-shaped double that swells away, threads of light
      that unspool from the cards, a glint running a card's edge, her sigil behind her. Nothing floats; everything thins and fades. */

/* ---------------------------------------------------------------- pose parameters */
const PNAMES = ['rootX', 'rootY', 'rootR', 'hipR', 'waistR', 'chestR', 'chestY', 'neckR', 'headR', 'headX', 'headY', 'turnX', 'turnY',
  'armU', 'elbowU', 'wristU', 'cardsU', 'armD', 'elbowD', 'wristD', 'cardsD', 'hatR', 'hatY',
  'blink', 'brow', 'mouth', 'eyeGlow', 'aura', 'auraD', 'rune', 'surge', 'lift', 'windAdd', 'dim', 'flash', 'shake', 'tremble'];
const P = {}; for (const n of PNAMES) P[n] = 0;
// overlapping action: hips first, then chest, head, arm, hand, cards; the hat last of all
const DELAY = { waistR: .03, chestR: .06, chestY: .05, neckR: .09, headR: .12, headX: .1, headY: .1, turnX: .1, turnY: .11,
  armU: .05, elbowU: .09, wristU: .14, cardsU: .19, armD: .06, elbowD: .1, wristD: .15, cardsD: .2, hatR: .17, hatY: .15, brow: .1, mouth: .12 };
const E = { lin: t => t, io: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, o: t => 1 - Math.pow(1 - t, 3), i: t => t * t * t,
  o5: t => 1 - Math.pow(1 - t, 5), sine: t => .5 - .5 * Math.cos(Math.PI * t), step: t => t < 1 ? 0 : 1,
  /* the curves for a hit. An ease-out starts at full speed, and on screen that is a pop; these start from standstill like
     everything else, are at speed within two frames, and take their time arriving.
     hit: fast out, long settle. over: the same, there early, a tenth too far, and back. over2: too far by a few percent only */
  hit: t => { const x = Math.pow(t, 0.7); return x * x * (3 - 2 * x); },
  over: t => { const x = Math.pow(Math.min(1, t / 0.62), 0.7), s = Math.sin(Math.PI * cl((t - 0.3) / 0.7, 0, 1)); return x * x * (3 - 2 * x) + 0.09 * s * s; },
  over2: t => { const x = Math.pow(Math.min(1, t / 0.7), 0.7), s = Math.sin(Math.PI * cl((t - 0.35) / 0.65, 0, 1)); return x * x * (3 - 2 * x) + 0.035 * s * s; } };

/* ---------------------------------------------------------------- clips (additive reactions) */
const ACT = {};
function defClip(name, def) {
  const tracks = {}, keys = def.keys.slice().sort((a, b) => a[0] - b[0]); let lastT = 0, prevT = 0;
  for (const k of keys) {
    const t = k[0], o = k[1], e = k[2] || 'io'; if (t > lastT) { prevT = lastT; lastT = t; }
    if (o === 0) { for (const p in tracks) tracks[p].push([t, 0, e]); continue; }
    for (const p in o) {
      if (!(p in P)) throw new Error(name + ': unknown param ' + p);
      if (!tracks[p]) { tracks[p] = [[0, 0, 'io']]; if (prevT > 0) tracks[p].push([prevT, 0, 'io']); }   // a part waits for its turn, then eases off from rest: no jump
      tracks[p].push([t, o[p], e]);
    }
  }
  for (const p in tracks) { const tr = tracks[p], last = tr[tr.length - 1]; if (last[1] !== 0) tr.push([Math.max(def.dur, last[0] + 0.4), 0, 'io']); }
  ACT[name] = { name, dur: def.dur, tracks, ev: (def.ev || []).slice().sort((a, b) => a[0] - b[0]), loop: def.loop || null, label: def.label, group: def.group || 'jeu' };
}
const clipOut = {}, resid = {}, residV = {}, lastV = {}, lastOut = {}, tmpPose = {}; for (const n of PNAMES) clipOut[n] = resid[n] = residV[n] = lastV[n] = lastOut[n] = 0;
let cur = null, curT = 0, curEv = 0, residAge = 9, onState = null, hold = false;
function evalTrack(tr, t) {
  if (t <= tr[0][0]) return tr[0][1]; const L = tr.length; if (t >= tr[L - 1][0]) return tr[L - 1][1];
  for (let i = 1; i < L; i++) if (t < tr[i][0]) { const a = tr[i - 1], b = tr[i]; return lerp(a[1], b[1], E[b[2]]((t - a[0]) / (b[0] - a[0]))); }
  return 0;
}
function poseAt(c, t, out) { for (const n of PNAMES) out[n] = 0; for (const p in c.tracks) out[p] = evalTrack(c.tracks[p], t - (DELAY[p] || 0)); }
function jumpTo(t, fire) {
  poseAt(cur, t, tmpPose); for (const n of PNAMES) { resid[n] = lastOut[n] - tmpPose[n]; residV[n] = lastV[n]; } residAge = 0;
  while (curEv < cur.ev.length && cur.ev[curEv][0] <= t) { if (fire) cur.ev[curEv][1](); curEv++; }
  if (!fire) { curEv = 0; while (curEv < cur.ev.length && cur.ev[curEv][0] <= t) curEv++; }
  curT = t;
}
function play(name, from) {
  const c = ACT[name]; if (!c) return false;
  if (cur) { for (const n of PNAMES) { resid[n] = lastOut[n]; residV[n] = lastV[n]; } residAge = 0; }   // the interrupted pose, and its momentum, melt away
  cur = c; curT = 0; curEv = 0;
  if (from) jumpTo(from, true);
  if (onState) onState(name); return true;
}
function stepClip(dt) {
  for (const n of PNAMES) clipOut[n] = 0;
  if (cur) {
    curT += dt;
    if (hold && cur.loop && curT >= cur.loop[1]) jumpTo(cur.loop[0], false);
    while (curEv < cur.ev.length && cur.ev[curEv][0] <= curT) { cur.ev[curEv][1](); curEv++; }
    for (const p in cur.tracks) clipOut[p] = evalTrack(cur.tracks[p], curT - (DELAY[p] || 0));
    if (curT > cur.dur + 0.45) { cur = null; idle.nextGest = T + rr(3, 4.5); if (onState) onState(null); }
  }
  /* the interrupted pose settles like a damped spring that keeps its momentum */
  if (residAge < 0.7) { residAge += dt; const w = 11, t = residAge, e = Math.exp(-w * t);
    for (const n of PNAMES) clipOut[n] += (resid[n] + (residV[n] + w * resid[n]) * t) * e; }
  if (dt > 0) for (const n of PNAMES) lastV[n] = lastV[n] + ((clipOut[n] - lastOut[n]) / dt - lastV[n]) * 0.5;
  for (const n of PNAMES) lastOut[n] = clipOut[n];
}

/* ---------------------------------------------------------------- springs: the click jiggle */
const spr = (f, z) => ({ x: 0, v: 0, k: (TAU * f) * (TAU * f), c: 2 * z * TAU * f });
const SP = { bob: spr(2.0, .22), tilt: spr(2.4, .2), squash: spr(3.2, .18), look: spr(1.7, .24), hat: spr(2.2, .16) };
const soft = (x, m) => m * Math.tanh(x / m);
function stepSpr(s, dt) { s.v += (-s.k * s.x - s.c * s.v) * dt; s.x += s.v * dt; }
function kick(amp) {
  amp = amp == null ? 1 : amp; const side = rnd() < 0.5 ? -1 : 1;
  for (const b of bones) { const ph = b.phys; if (!ph || !ph.init) continue; const nm = b.name;
    /* a braid is one heavy thing: it is thrown one way as a whole, more toward its tip, never link against link */
    if (nm.length === 3 && nm[0] === 'b' && (nm[1] === 'L' || nm[1] === 'R')) { const i = +nm[2]; ph.vx = soft(ph.vx + side * (50 + 34 * i) * amp, 380); ph.vy = soft(ph.vy - 24 * amp, 260); continue; }
    const am = amp * (nm.startsWith('hbL') || nm.startsWith('hbR') || nm.startsWith('pk') ? 0.5 : 1);   // felt gives less than hair (the lock over her eye has no physics: a click does nothing to it)
    if (ph.type === 'blob') { const d = ph.vy > 40 ? 1 : ph.vy < -40 ? -1 : 1; ph.vy = soft(ph.vy + d * (260 + rr(0, 140)) * am, 560); ph.vx = soft(ph.vx + rr(-80, 80) * am, 220); }
    else { const d = Math.abs(ph.vx) > 30 ? Math.sign(ph.vx) : (rnd() < 0.5 ? -1 : 1); ph.vx = soft(ph.vx + d * rr(110, 240) * am, 600); ph.vy = soft(ph.vy + rr(-180, 60) * am, 400); } }
  const pump = (s, base, m) => { const d = Math.abs(s.v) > m * 0.08 ? Math.sign(s.v) : base; s.v = soft(s.v + d * m * 0.42 * amp, m); };
  pump(SP.bob, -1, 560); pump(SP.tilt, rnd() < 0.5 ? -1 : 1, 8); pump(SP.squash, 1, 28); pump(SP.look, 1, 3.2); pump(SP.hat, rnd() < 0.5 ? -1 : 1, 5);
}

/* soft stops: the engine's own limit on a link is a wall. Here, past 40 % of the way to it, a link may only keep swinging outward as
   fast as what is left of the way allows (speed <= 12 x the angle left): it runs out of speed as it runs out of room, and
   eases up to the limit instead of hitting it. Coming back is never slowed. */
function cushion(dt) {
  if (!(dt > 0)) return;
  for (let i = 0; i < bones.length; i++) { const b = bones[i], ph = b.phys; if (!ph || ph.type !== 'pend' || !ph.init) continue;
    const a = b.pr, w = (a - (ph.pa || 0)) / dt; ph.pa = a; const m = Math.abs(a);
    if (m < 0.4 * ph.max || w * a <= 0) continue;
    const ex = Math.abs(w) - 12 * Math.max(0, ph.max - m); if (ex <= 0) continue;
    const d = ex * (w > 0 ? 1 : -1), rx = ph.x - b.w[4], ry = ph.y - b.w[5];   // take the excess turning speed out of the tip's velocity
    ph.vx += d * ry; ph.vy -= d * rx; }
}

/* ---------------------------------------------------------------- idle layer */
const idle = { on: true, gest: true, nextGest: 8, lastG: null,
  ws: 0, wx: 0, wv: 0, nextShift: 3,                    // which leg carries her
  gx: 0, hx: 0, hv: 0, nextLook: 2,                     // where she looks, and her head catching up
  nextBlink: 2, blinkT: -1, dbl: false,
  bp: 0, brS: 0, bd: 1,                                 // the breath: its phase, what the shoulders feel of it, its depth
  lk: 0, lock: 0,                                       // the lock over her eye: a slow copy of her head's lean, and the little it trails by
  shineT: -1, nextShine: 4, rubT: -1, nextRub: 7 };
const GESTS = ['shuffle', 'peek', 'brim', 'sway'];
let lastAct = 0;
function blinkCurve(t) { return t < 0 ? 0 : t < 0.07 ? E.sine(t / 0.07) : t < 0.11 ? 1 : t < 0.26 ? 1 - E.sine((t - 0.11) / 0.15) : 0; }
/* one breath over u = 0..1: in a little faster than out; -1 empty, 1 full, and no corner anywhere */
function breath(u) { u -= Math.floor(u); const w = u < 0.42 ? u / 0.84 : 0.5 + (u - 0.42) / 1.16, s = Math.sin(Math.PI * w); return 2 * s * s - 1; }
const n2 = (a, b, ph) => 0.6 * Math.sin(T * a + ph) + 0.4 * Math.sin(T * b + ph * 2.3);   // two slow waves: a drift that never looks like a loop
function stepIdle(dt) {
  const calm = idle.on && !cur;
  if (calm && idle.gest && T > idle.nextGest) { let g; do g = GESTS[(rnd() * GESTS.length) | 0]; while (g === idle.lastG && GESTS.length > 1); idle.lastG = g; play(g); }
  /* where her attention drifts: the board, the player, her cards. Eyes first: she often blinks as her gaze leaves; then the head
     follows on a soft spring, arrives a hair too far and settles */
  if (idle.on && T > idle.nextLook) { const r = rnd(), g0 = idle.gx; idle.gx = r < 0.45 ? rr(-0.7, -0.25) : r < 0.8 ? rr(-0.12, 0.12) : rr(0.12, 0.35); idle.nextLook = T + rr(3.2, 7.5);
    if (Math.abs(idle.gx - g0) > 0.3 && idle.blinkT < 0 && rnd() < 0.75) { idle.blinkT = 0; idle.dbl = false; idle.nextBlink = T + rr(2.6, 6.2); } }
  { const w = 4.2, z = 0.6; idle.hv += (w * w * (idle.gx - idle.hx) - 2 * z * w * idle.hv) * dt; idle.hx += idle.hv * dt; }
  if (idle.on && T > idle.nextBlink) { idle.blinkT = 0; idle.dbl = rnd() < 0.15; idle.nextBlink = T + rr(2.6, 6.2); }
  let bl = 0; if (idle.blinkT >= 0) { idle.blinkT += dt; bl = blinkCurve(idle.blinkT); if (idle.dbl) bl = Math.max(bl, blinkCurve(idle.blinkT - 0.3)); if (idle.blinkT > 0.75) idle.blinkT = -1; }
  // the air of the room: a soft current always, a draught now and then
  if (T > wind.next) { wind.gustT = 0; wind.gustDur = rr(1.4, 2.6); wind.gustAmp = rr(0.5, 1.0) * (rnd() < 0.3 ? -0.7 : 1); wind.next = T + rr(3.5, 7.5); }
  if (wind.gustT >= 0) { wind.gustT += dt; const u = wind.gustT / wind.gustDur; wind.gust = u < 1 ? wind.gustAmp * Math.pow(Math.sin(u * Math.PI), 2) : 0; if (u >= 1) wind.gustT = -1; }
  if (idle.on && T > idle.nextShine) { idle.shineT = 0; idle.nextShine = T + rr(5, 9); }
  if (idle.shineT >= 0) { idle.shineT += dt; if (idle.shineT > 1.1) idle.shineT = -1; }
  // her thumb fans the raised cards open and shut again, the way a hand plays with what it holds
  if (calm && T > idle.nextRub) { idle.rubT = 0; idle.nextRub = T + rr(6, 12); }
  let rub = 0; if (idle.rubT >= 0) { idle.rubT += dt; const u = idle.rubT / 0.8; if (u >= 1) idle.rubT = -1; else rub = Math.sin(TAU * u) * (1 - u) * ss(0, 0.25, u); }
  for (const k in SP) stepSpr(SP[k], dt);
  /* weight shift: every few seconds she moves her weight to the other leg. Her feet stay where they are: the legs lean over them
     (rootX with rootR), the hip she stands on rises and juts out (hipR against the lean), her waist leans back over her feet and
     her shoulders tilt the other way (an S through her spine, not a slide of the whole figure), and her head stays level.
     It rides a spring with a small overshoot and dips a little on the way, so everything that hangs gets a push. She goes less
     far toward the board than away from it, so the cards in her raised hand stay clear of the board's frame */
  if (calm && T > idle.nextShift) { idle.ws = idle.ws > 0 ? -0.55 : 1; idle.nextShift = T + rr(5, 10); }
  { const w = 2.4, z = .6; idle.wv += (w * w * ((idle.ws || 0) - idle.wx) - 2 * z * w * idle.wv) * dt; idle.wx += idle.wv * dt; }
  const c = clipOut, wx = idle.wx, wv = idle.wv, hx = idle.hx, hv = idle.hv, dip = 9 * Math.pow(Math.min(1, Math.abs(wv) / 2), 1.5);
  /* sustain: while a big win is held the keyed pose stands still and this keeps her alive: a slow rise and fall, the arm drifting
     on an arc (shoulder, elbow and wrist each a beat later), the cards fanning, deeper and faster breath. It runs on the rig's
     own clock, so the clip can loop under it without a seam */
  const sg = cl(c.surge, 0, 1.6), s1 = sg * Math.sin(T * 1.9), s2 = sg * Math.sin(T * 1.9 - 1.1), s3 = sg * Math.sin(T * 1.9 - 2.1), s4 = sg * Math.sin(T * 3.1 + 0.7);
  idle.bd = 1 + 0.5 * Math.min(1, sg); idle.bp += dt / lerp(4.6, 3.0, Math.min(1, sg));
  const br = breath(idle.bp) * idle.bd, brS = breath(idle.bp - 0.07) * idle.bd; idle.brS = brS;
  const sw = Math.sin(T * 0.29), a = T * 0.45, tr = c.tremble;
  P.rootX = c.rootX + 7 * sw + 26 * wx; P.rootY = c.rootY - 2 * br + dip + soft(SP.bob.x, 50) - 5 * s1; P.rootR = c.rootR + 0.003 * Math.sin(T * 0.29 + 0.4) + 0.019 * wx;
  P.hipR = c.hipR - 0.008 * sw - 0.045 * wx; P.waistR = c.waistR + 0.004 * sw + 0.005 * Math.sin(a - 0.6) - 0.018 * wx + 0.004 * s2;
  P.chestR = c.chestR + 0.004 * sw + 0.006 * Math.sin(a - 1.1) - 0.006 * hx + 0.06 * wx + 0.003 * brS + 0.008 * s2;
  P.chestY = c.chestY - 12 * br; P.neckR = c.neckR + 0.006 * Math.sin(a - 1.6) + 0.006 * hx - 0.011 * wx;
  P.headR = c.headR + 0.012 * Math.sin(a - 2.0) + 0.007 * Math.sin(T * 0.21 + 1.7) + 0.022 * hx - 0.012 * hv - 0.007 * wx - 0.008 * wv + soft(SP.tilt.x, 1.1) * 0.09 + tr * 0.004 * Math.sin(T * 33) + 0.01 * s3;
  P.headX = c.headX; P.headY = c.headY;
  // the head travels on a shallow arc when it turns (a small dip on the way), not on a rail
  P.turnX = c.turnX + 0.42 * hx; P.turnY = c.turnY + 0.04 * Math.sin(T * 0.5) + soft(SP.look.x, 0.35) + 0.07 * Math.min(1, Math.abs(hv) / 1.5);
  // the raised hand holds its cards out of habit and never quite still; the low hand hangs with the breath
  /* (kept small on purpose: she holds her cards, she does not fidget with them) */
  P.armU = c.armU + 0.01 * brS + 0.003 * n2(0.6, 0.37, 0) + 0.012 * wx + 0.011 * s1; P.elbowU = c.elbowU - 0.006 * n2(0.53, 0.31, 1.3) - 0.01 * wx - 0.014 * s2;
  P.wristU = c.wristU + 0.01 * n2(0.7, 0.43, 2.1) + 0.015 * rub + 0.022 * s3; P.cardsU = c.cardsU + 0.006 * n2(0.9, 0.51, 3.3) + 0.03 * rub + 0.018 * s4;
  const dn = 0.35 + 0.65 * cl(c.auraD, 0, 1);
  P.armD = c.armD + 0.01 * brS + 0.016 * wx + 0.008 * dn * sg * Math.sin(T * 1.7 + 2.2); P.elbowD = c.elbowD - 0.008 * brS - 0.01 * wx + 0.014 * dn * sg * Math.sin(T * 1.7 + 1.2);
  P.wristD = c.wristD + 0.008 * n2(0.55, 0.33, 0.3) + 0.018 * dn * sg * Math.sin(T * 1.7 + 0.3); P.cardsD = c.cardsD + 0.005 * n2(0.8, 0.47, 1.2) + 0.016 * dn * sg * Math.sin(T * 2.9 + 1.9);
  P.hatR = c.hatR + soft(SP.hat.x, 1) * 0.05 - 0.012 * wv - 0.01 * hv; P.hatY = c.hatY;   // the hat is a beat behind every move of her head
  P.blink = cl(c.blink + bl, 0, 1); P.brow = c.brow; P.mouth = c.mouth; P.eyeGlow = 0;
  P.aura = c.aura; P.auraD = c.auraD; P.rune = c.rune; P.surge = sg; P.lift = c.lift * 0.5; P.windAdd = 0.4 * c.windAdd + 0.12 * sg * (0.5 + 0.5 * Math.sin(T * 2.3));   /* her cloth and hair answer the clips' wind and lift at less than half: calm, not flapping */
  P.dim = c.dim; P.flash = c.flash; P.shake = c.shake; P.tremble = tr;
  /* the long lock over her eye has no physics at all: it trails a quick lean of her head by a hair (never more than 0.02 rad),
     comes back without a bounce, and breathes very slightly. Clicks, wind and lunges do nothing to it */
  { const hw = P.rootR + P.hipR + P.waistR + P.chestR + P.neckR + P.headR; idle.lk += (hw - idle.lk) * (1 - Math.exp(-dt * 7));
    idle.lock = 0.02 * Math.tanh((idle.lk - hw) * 0.35 / 0.02) + 0.004 * Math.sin(T * 0.9 + 0.6); }
}

/* ---------------------------------------------------------------- pose -> bones */
const nz = (a, b, ph) => Math.sin(T * a + ph) + 0.6 * Math.sin(T * b + ph * 1.7);
function applyPose() {
  const p = P;
  B.root.tx = p.rootX; B.root.ty = p.rootY; B.root.rot = p.rootR;
  { const q = soft(SP.squash.x, 1.6) * 0.014; B.root.sy = 1 - q; B.root.sx = 1 + q * 0.6; }
  B.hips.rot = p.hipR; B.waist.rot = p.waistR;
  B.chest.rot = p.chestR; B.chest.ty = p.chestY * 0.35; B.chest.sy = 1 - p.chestY * 0.0012; B.chest.sx = 1 - p.chestY * 0.0005;
  B.neck.rot = p.neckR; B.neck.sx = 1 / B.chest.sx; B.neck.sy = 1 / B.chest.sy;
  B.head.rot = p.headR; B.head.tx = p.headX; B.head.ty = p.headY + p.turnY * 8 + 1.2 * idle.brS;
  // the breath reaches her shoulders a moment after her chest
  B.shoulderU.ty = -2.5 * idle.brS; B.shoulderD.ty = -2.5 * idle.brS;
  // fake turn: the layers of the head slide at different speeds (the face most, the hat and the hair behind it the least)
  B.feat.tx = p.turnX * 14; B.feat.ty = p.turnY * 10; B.hairF.tx = p.turnX * 9; B.hairF.ty = p.turnY * 6; B.hairB.tx = -p.turnX * 8; B.hairB.ty = -p.turnY * 5;
  B.hat.tx = p.turnX * 5; B.hat.rot = p.hatR; B.hat.ty = p.hatY;
  // one eye: the lid comes down over it (the closed lash line is the drawn one, pressed flat)
  B.eye.sy = 1 - 0.45 * ss(0, 0.55, p.blink); B.brow.ty = -p.brow * 12 + p.blink * 4;
  B.mouthB.sy = 1 + p.mouth * 0.35; B.mouthB.sx = 1 - p.mouth * 0.1;
  B.shoulderU.rot = p.armU; B.forearmU.rot = p.elbowU; B.handU.rot = p.wristU; B.cardsU.rot = p.cardsU;
  B.shoulderD.rot = p.armD; B.forearmD.rot = p.elbowD; B.handD.rot = p.wristD; B.cardsD.rot = p.cardsD;
  /* gravity: what hangs keeps hanging when she leans. The braids hang from her head, the skirt and the pouch from her hips: each
     is turned back by most of what its parent has turned, so a tilt of the head swings the braids from their roots (the
     pendulums then add the lag and the swing) instead of carrying them round like rods */
  const hw = p.rootR + p.hipR + p.waistR + p.chestR + p.neckR + p.headR, pw = p.rootR + p.hipR, lf = cl(p.lift, 0, 2);
  B.bL0.rot = -0.85 * hw; B.bR0.rot = -0.85 * hw;
  // the skirt opens out and flutters when her power lifts it (satin: it floats, it does not flap)
  B.skL0.rot = -0.6 * pw + 0.05 * lf; B.skR0.rot = -0.6 * pw - 0.05 * lf; B.skM0.rot = -0.6 * pw; B.df0.rot = -0.6 * pw; B.bg0.rot = -0.85 * pw;
  B.skL1.rot = lf * (0.07 + 0.03 * nz(3.1, 5.3, 0.4)); B.skR1.rot = -lf * (0.07 + 0.03 * nz(2.8, 5.9, 2.2)); B.skM1.rot = lf * 0.03 * nz(3.4, 6.1, 4.1); B.df1.rot = lf * 0.035 * nz(3.7, 6.4, 5.3);
  /* the long lock over her eye is one piece: both of its edges turn by the same small angle (the outer one stands a touch further
     out, so the lock stays a little more open than drawn), the lower half a third more than the upper. It keeps its full width
     whatever happens: it can sway a few pixels, it cannot fold, pinch or crush */
  B.hc0.rot = idle.lock; B.hc1.rot = idle.lock * 0.35; B.hc20.rot = idle.lock - 0.012; B.hc21.rot = idle.lock * 0.35 - 0.01;
}

/* ---------------------------------------------------------------- her light
   Five things, all drawn once on a canvas and reused: no sprite is created and nothing is allocated while she plays.
   Three depths: fxBack, behind all of her (her sigil, the double of her hat); fxMid, behind her body but in front of the underside
   of her brim and of her braids (what comes from the cards: their glow, their doubles, the threads); fxFront, over her, for the
   light on the faces of the cards and the glint on their edge only. Nothing ever crosses her face. */
const tmpM = new PIXI.Matrix(); let shineC, shineBand, app, cvB = null, rB = null, stageB = null, worldB = null, charB = null, world, charC, fxBack, fxMid, fxFront, bgSpr, dimG, flashG,
  texThread, texGlint, runeA, runeB, runeInkA, runeInkB, runeAng = 0, glowUb, glowUf, glowDb, glowDf;
const VIEW = { x: 0, y: 100, w: 2600, h: 2780 };   // ~120 px of her legs stay below the frame, so she can rise without the cut showing
let vk = 1, vox = 0, voy = 0;
/* light that is really light: her canvases are transparent and sit over the room, so PixiJS's own 'add' (which adds alpha as well as
   colour) reaches the screen as a tinted veil, and a blue or violet veil over a bright wall reads darker, not brighter. This
   blend adds colour and leaves alpha alone; on the page that is true additive light, with no CSS blend mode and no extra pass.
   If the renderer's blend table is not where this PixiJS keeps it, the plain 'add' is used and nothing breaks. */
let LIGHT = 'add';
function lightBlend(r) { try { const m = r && r.state && r.state.blendModesMap, gl = r && r.gl; if (!m || !gl) return false; m.light = [gl.ONE, gl.ONE, gl.ZERO, gl.ONE]; return true; } catch (e) { return false; } }
function mkCanvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return PIXI.Texture.from(c); }
/* the two hands of cards in world space, read off the card bones (one shared pair of numbers: copy it before asking again) */
const CU = [612, 890], CD = [1850, 2510], cpt = [0, 0];
function cardPt(w) { const s = (w === 'D' ? B.cardsD : B.cardsU).s, c = w === 'D' ? CD : CU; cpt[0] = s[0] * c[0] + s[2] * c[1] + s[4]; cpt[1] = s[1] * c[0] + s[3] * c[1] + s[5]; return cpt; }
/* light in the shape of what makes it: the silhouette of a hand of cards (or of her hat), crisp for the double that swells away,
   soft for the glow that hugs the cards */
const ECHO = {}, echoes = [];
function mkSil(parent, tex, tint) { const c = new PIXI.Container(), s = new PIXI.Sprite(tex); s.anchor.set(0.5); s.blendMode = LIGHT; s.tint = tint; c.addChild(s); c.visible = false; parent.addChild(c); return { c, s, on: false, t0: 0, life: 1, k: 1, a: 1, e: null }; }
function placeSil(q, e, k, a) { const b = B[e.bone].s; tmpM.set(b[0], b[1], b[2], b[3], b[4], b[5]); q.c.setFromMatrix(tmpM); q.s.position.set(e.cx, e.cy); q.s.scale.set(2 * k); q.s.alpha = a; }
function setGlow(q, e, a, k) { q.c.visible = a > 0.004; if (q.c.visible) placeSil(q, e, k, a); }
function echo(what, k, life, a, solid, tint) {
  const e = ECHO[what]; let q = null; for (let i = 0; i < echoes.length; i++) if (!echoes[i].on) { q = echoes[i]; break; }
  if (!q) return;   // six at once is already more than any clip asks for
  q.on = true; q.t0 = T; q.life = life || 0.9; q.k = k || 1.35; q.a = a == null ? 0.9 : a; q.e = e; q.s.texture = e.tex; q.s.tint = tint != null ? tint : solid ? 0x9f70ff : e.tint; q.c.visible = true;
  /* solid: a pale copy drawn with its own opacity, behind her cards: it shows the same on every browser and over anything (the
     added light can vanish where her canvas is empty, and her cards stand at the board's edge) */
  q.s.blendMode = solid ? 'normal' : LIGHT;
  const par = what === 'hat' ? fxBack : fxMid; if (q.c.parent !== par) par.addChild(q.c);
}
function drawEchoes() {
  for (let i = 0; i < echoes.length; i++) { const q = echoes[i]; if (!q.on) continue; const u = (T - q.t0) / q.life; if (u >= 1 || u < 0) { q.on = false; q.c.visible = false; continue; }
    const slow = q.life > 2, fi = slow ? 0.22 : 0.1;   // a long one is an aura: it grows evenly and comes in softly
    placeSil(q, q.e, lerp(1.04, q.k, slow ? 1 - (1 - u) * (1 - u) : E.o(u)), q.a * (u < fi ? Math.sin(u / fi * Math.PI / 2) : Math.pow(1 - (u - fi) / (1 - fi), 1.6))); }
}
/* threads of light that unspool from a hand of cards and drift up, each a ribbon mesh with a brushed texture flowing along it.
   A thread grows out of the cards, sways on a wave that travels away from her hand, and goes by thinning to nothing */
const TH = [];
function mkThread(parent, who, o) {
  const n = 18, idx = []; for (let i = 0; i < n - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 3, a, a + 3, a + 2); }
  const m = new PIXI.MeshSimple({ texture: texThread, vertices: new Float32Array(n * 4), uvs: new Float32Array(n * 4), indices: new Uint32Array(idx) });
  m.blendMode = LIGHT; m.tint = o.tint; m.visible = false; parent.addChild(m);
  TH.push(Object.assign({ m, n, who, k: 0, pb: m.geometry.getBuffer('aPosition'), ub: m.geometry.getBuffer('aUV'), cx: new Float32Array(n), cy: new Float32Array(n) }, o));
}
function drawThreads() {
  for (let j = 0; j < TH.length; j++) { const th = TH[j], k = th.k, n = th.n; th.m.visible = k > 0.02; if (!th.m.visible) continue;
    const q = cardPt(th.who), ax = q[0], ay = q[1], ang = th.ang + 0.1 * Math.sin(T * 0.7 + th.ph), dx = Math.cos(ang), dy = Math.sin(ang), len = th.len * (0.2 + 0.8 * Math.min(1, k));
    const cx = th.cx, cy = th.cy, v = th.pb.data, uv = th.ub.data, fl = (T * th.flow) % 1;
    for (let i = 0; i < n; i++) { const s = i / (n - 1), al = len * s,
      wob = th.amp * ((0.12 + s) * Math.sin(s * 4.6 - T * th.sp + th.ph) + 0.6 * s * s * Math.sin(s * 2.2 - T * th.sp * 0.55 + th.ph * 1.7));
      cx[i] = ax + dx * al - dy * wob; cy[i] = ay + dy * al + dx * wob; }
    for (let i = 0; i < n; i++) { const s = i / (n - 1), i0 = i ? i - 1 : 0, i1 = i < n - 1 ? i + 1 : i; let tx = cx[i1] - cx[i0], ty = cy[i1] - cy[i0]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
      const w = 0.5 * th.wid * Math.min(1.2, k) * Math.pow(Math.sin(Math.PI * Math.pow(s, 0.62)), 0.8), u = s * th.rep - fl;   // no width at either end: it leaves the cards as a point and dies as one
      v[i * 4] = cx[i] - ty * w; v[i * 4 + 1] = cy[i] + tx * w; v[i * 4 + 2] = cx[i] + ty * w; v[i * 4 + 3] = cy[i] - tx * w;
      uv[i * 4] = u; uv[i * 4 + 1] = 0; uv[i * 4 + 2] = u; uv[i * 4 + 3] = 1; }
    th.pb.update(); th.ub.update(); th.m.alpha = cl(k, 0, 1) * th.a * (0.9 + 0.1 * Math.sin(T * 3.7 + th.ph)); }
}
/* a glint that runs along the edge of the front card of a hand: a thin lens of light, there for a third of a second */
const EDGE = { U: [516, 742, 752, 912], D: [1777, 2400, 1695, 2650] }, glints = [];
function glint(w, life, k) { let q = null; for (let i = 0; i < glints.length; i++) if (!glints[i].on) { q = glints[i]; break; } if (!q) return; q.on = true; q.t0 = T; q.life = life || 0.36; q.w = w === 'D' ? 'D' : 'U'; q.k = k || 1; q.s.visible = true; }
function drawGlints() {
  for (let i = 0; i < glints.length; i++) { const q = glints[i]; if (!q.on) continue; const u = (T - q.t0) / q.life; if (u >= 1 || u < 0) { q.on = false; q.s.visible = false; continue; }
    const e = EDGE[q.w], b = (q.w === 'D' ? B.cardsD : B.cardsU).s, t = E.io(u), x = lerp(e[0], e[2], t), y = lerp(e[1], e[3], t), f = Math.sin(Math.PI * u);
    q.s.position.set(b[0] * x + b[2] * y + b[4], b[1] * x + b[3] * y + b[5]); q.s.rotation = Math.atan2(b[1], b[0]) + Math.atan2(e[3] - e[1], e[2] - e[0]);
    q.s.scale.set(q.kx * q.k * (0.5 + 1.0 * f), q.ky * q.k * (0.5 + 0.5 * f)); q.s.alpha = Math.pow(f, 0.8); }
}
function stepFx(dt) {
  runeAng += dt * (0.2 + 0.12 * cl(P.rune, 0, 1.6));
  // a thread follows her power: quick to come, slower to go
  const tu = cl(P.surge, 0, 1.4) * cl(P.aura, 0, 1), td = cl(P.surge, 0, 1.4) * cl(P.auraD, 0, 1);
  /* the threads of light are switched off: their swaying wave read as wiggle. Her light is the card-shaped aura alone */
  for (let j = 0; j < TH.length; j++) { const th = TH[j]; th.k += (0 - th.k) * (1 - Math.exp(-dt * 6)); }
}
const FX = { echo, glint, shine: () => { if (idle.shineT < 0) idle.shineT = 0; }, jiggle: (a) => kick(a) };

/* ---------------------------------------------------------------- render */
function layout() {
  const cw = app.screen.width, ch = app.screen.height; vk = FIXK || Math.min(cw / VIEW.w, ch / VIEW.h);
  vox = cw / 2 - (VIEW.x + VIEW.w / 2) * vk; voy = ch - (VIEW.y + VIEW.h) * vk;
  bgSpr.width = cw; bgSpr.height = ch; shadeLayout();
}
const RUNE_AT = [1290, 1420], RUNE_K = 2.64, EYE_OPEN = ['eyeWhite', 'iris', 'pupil', 'eyeLine', 'underEye'];
function render() {
  applyPose(); updateSkeleton(0);
  { const shut = P.blink > 0.55; for (let i = 0; i < EYE_OPEN.length; i++) parts[EYE_OPEN[i]].mesh.visible = !shut; parts.eyeClosed.mesh.visible = shut; }
  for (const p of partList) skin(p);
  const sh = P.shake; world.scale.set(vk); world.position.set(vox + (sh ? Math.sin(T * 91) * sh * 18 * vk : 0), voy + (sh ? Math.cos(T * 77) * sh * 22 * vk : 0));
  /* the cards' own light: a soft violet glow in the shape of the fan behind it, and a little light on the faces of the cards.
     It breathes, and grows with the win */
  { const au = cl(P.aura, 0, 3), ad = cl(P.auraD, 0, 3), pu = 0.5 + 0.5 * Math.sin(T * 5.3), pd = 0.5 + 0.5 * Math.sin(T * 5.3 + 2.1);
    setGlow(glowUb, ECHO.Us, cl(au, 0, 1.4) * (0.5 + 0.1 * pu), 1.1 + 0.05 * au + 0.03 * pu); setGlow(glowUf, ECHO.U, cl(au, 0, 1.6) * (0.09 + 0.03 * pu), 1);
    setGlow(glowDb, ECHO.Ds, cl(ad, 0, 1.4) * (0.5 + 0.1 * pd), 1.1 + 0.05 * ad + 0.03 * pd); setGlow(glowDf, ECHO.D, cl(ad, 0, 1.6) * (0.09 + 0.03 * pd), 1); }
  /* her sigil: two wheels turning against each other behind her. It opens as it appears, stands larger and brighter for a mega win,
     and closes as it fades */
  { const r = cl(P.rune, 0, 1.8); runeA.visible = runeB.visible = r > 0.01;
    runeInkA.visible = runeInkB.visible = r > 0.01;
    if (r > 0.01) { const k = RUNE_K * (0.72 + 0.34 * r), a = cl(r, 0, 1) * (0.62 + 0.38 * cl(r - 1, 0, 0.6)) * (0.93 + 0.07 * Math.sin(T * 2.3)), kb = k * (0.94 + 0.06 * cl(r, 0, 1));
      runeA.scale.set(k); runeA.rotation = runeAng; runeA.alpha = a; runeB.scale.set(kb); runeB.rotation = -runeAng * 1.6; runeB.alpha = a * 0.9;
      // the same lines once more in dark ink under the light, so the sigil reads on the bright wall of the room as well as in the dark
      runeInkA.scale.set(k); runeInkA.rotation = runeAng; runeInkA.alpha = a * 0.6; runeInkB.scale.set(kb); runeInkB.rotation = -runeAng * 1.6; runeInkB.alpha = a * 0.5; } }
  drawEchoes(); drawThreads(); drawGlints();
  if (worldB) { worldB.scale.copyFrom(world.scale); worldB.position.copyFrom(world.position);
    if (rB.screen.width !== app.screen.width || rB.screen.height !== app.screen.height) rB.resize(app.screen.width, app.screen.height); rB.render({ container: stageB, clear: true, clearColor: [0, 0, 0, 0] }); }
  // now and then a band of light crosses the faces of the cards in her raised hand
  { const sh = idle.shineT >= 0 ? idle.shineT / 1.1 : -1, w = B.cardsU.s; shineC.visible = sh >= 0 && sh <= 1; if (shineC.visible) { tmpM.set(w[0], w[1], w[2], w[3], w[4], w[5]); shineC.setFromMatrix(tmpM);
    const d = parts.cardsL.d; shineBand.position.set(d.x - 150 + (d.w + 300) * E.io(sh), d.y + d.h / 2); } }
  dimG.visible = flashG.visible = !BOXED; dimG.alpha = BOXED ? 0 : P.dim * 0.6; flashG.alpha = BOXED ? 0 : cl(P.flash, 0, 1) * 0.18;
  if (onFrame) onFrame(P.dim, cl(P.flash, 0, 1));
}
/* a soft, slightly cool shade toward her legs, so she sits in the room's light: it lives in the outline's own shader (no extra pass),
   is fixed to the canvas, starts at her hips (y, in the drawing's pixels) and reaches k at the bottom edge. set('shade', k) changes it; 0 turns it off */
const SHADE = { y: 2150, k: 0.26, u: new Float32Array([2, 1, 0, 0]) };
function shadeLayout() { const y0 = (voy + SHADE.y * vk) / app.screen.height; SHADE.u[0] = y0; SHADE.u[1] = 1 / Math.max(0.05, 1 - y0); SHADE.u[2] = SHADE.k; }
function outlineFilter(o, res) {
  const hex = o.color != null ? o.color : 0x2c2226, th = (o.width || 1.6) * res;
  const fragment = `in vec2 vTextureCoord;
in float vShadeY;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform highp vec4 uInputSize;
uniform highp vec4 uInputClamp;
uniform vec3 uColor;
uniform float uThick;
uniform vec4 uShade;
float at(vec2 o) { return texture(uTexture, clamp(vTextureCoord + o * uInputSize.zw, uInputClamp.xy, uInputClamp.zw)).a; }
void main() {
  vec4 src = texture(uTexture, vTextureCoord);
  src.rgb = mix(vec3(dot(src.rgb, vec3(0.2126, 0.7152, 0.0722))), src.rgb, 1.05);
  float a = 0.0;
  for (int i = 0; i < 8; i++) { float g = float(i) * 0.7853982; vec2 d = vec2(cos(g), sin(g)); a = max(a, at(d * uThick)); }
  a = smoothstep(0.08, 0.55, a);
  float k = a * (1.0 - src.a);
  float sh = clamp((vShadeY - uShade.x) * uShade.y, 0.0, 1.0); sh = sh * sh * (1.6 - 0.6 * sh);   // the room's shade on her legs: nothing at the hips, deepest at the bottom of the frame
  finalColor = vec4((src.rgb + uColor * k) * (1.0 - sh * uShade.z * vec3(1.14, 1.0, 0.64)), src.a + k);
}`;
  const vertex = `in vec2 aPosition;
out vec2 vTextureCoord;
out float vShadeY;
uniform highp vec4 uInputSize;
uniform vec4 uOutputFrame;
uniform vec4 uOutputTexture;
void main() {
  vec2 p = aPosition * uOutputFrame.zw + uOutputFrame.xy;
  vShadeY = p.y / uOutputTexture.y;   // where this pixel is down the canvas (0 top, 1 bottom): the shade stays put when she moves
  p.x = p.x * (2.0 / uOutputTexture.x) - 1.0;
  p.y = p.y * (2.0 * uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;
  gl_Position = vec4(p, 0.0, 1.0);
  vTextureCoord = aPosition * (uOutputFrame.zw * uInputSize.zw);
}`;
  return new PIXI.Filter({ glProgram: PIXI.GlProgram.from({ vertex, fragment, name: 'isolde-outline' }), padding: Math.ceil(th) + 2,
    resources: { outlineUniforms: { uColor: { value: new Float32Array([(hex >> 16 & 255) / 255, (hex >> 8 & 255) / 255, (hex & 255) / 255]), type: 'vec3<f32>' }, uThick: { value: th, type: 'f32' }, uShade: { value: SHADE.u, type: 'vec4<f32>' } } } });
}
let auto = true, last = 0, speed = 1, BOXED = false, onFrame = null, FIXK = 0;
function tick(dt) { T += dt; stepClip(dt); stepIdle(dt); applyPose(); cushion(dt); updateSkeleton(dt); stepFx(dt); }


/* ---------------------------------------------------------------- skeleton (pivots read off the PSD)
   pend(frequency Hz, damping, limit rad, wind, lift): each chain is tuned for what it is made of. The limits are generous on
   purpose: a link that reaches its limit stops dead, which is what reads as stiff; damping and frequency are what hold a chain. */
function build() {
  bone('root', null, 1200, 2150);
  bone('hips', 'root', 1200, 2150, 1210, 1950);
  // the skirt: long satin. It sways with her hips, floats on a draught and lifts when her power rises. Its hem runs off the frame
  const SK = [pend(1.15, 0.55, 0.16, 380, 0.35), pend(0.95, 0.48, 0.3, 800, 0.45)];
  chain('skL', 'hips', [[880, 2010], [520, 2470], [160, 2950]], SK);
  chain('skM', 'hips', [[1120, 2040], [1000, 2520], [900, 2950]], SK);
  chain('skR', 'hips', [[1460, 2010], [1810, 2480], [2140, 2950]], SK);
  chain('df', 'hips', [[1100, 2000], [1090, 2400], [1080, 2770]], [pend(1.3, 0.55, 0.14, 300, 0.35), pend(1.1, 0.48, 0.26, 600, 0.4)]);   // the front panel
  chain('bg', 'hips', [[1270, 1960], [1285, 2240]], [pend(1.5, 0.2, 0.24, 60, 0.3)]);   // the pouch on her belt: a small weight on a strap, it bounces when she moves and the air does nothing to it
  bone('waist', 'hips', 1210, 1950, 1260, 1650);
  bone('chest', 'waist', 1260, 1650, 1360, 1150);
  bone('bustL', 'chest', 1040, 1490, 1040, 1490, blob(2.2, 0.2, 26, 0.9));
  bone('bustR', 'chest', 1410, 1460, 1410, 1460, blob(2.3, 0.2, 26, 0.9));
  bone('neck', 'chest', 1360, 1150, 1365, 1010);
  bone('head', 'neck', 1365, 1010, 1340, 520);
  bone('feat', 'head', 1300, 790, 1300, 790);
  bone('eye', 'feat', 1222, 784, 1222, 784);
  bone('brow', 'feat', 1220, 682, 1220, 682);
  bone('mouthB', 'feat', 1332, 887, 1332, 887);
  bone('hairF', 'head', 1330, 560, 1330, 560);
  bone('hairB', 'head', 1330, 560, 1330, 560);
  // the hat: one bone for the brim behind her head and the crown in front of it, so the two layers always move as one hat.
  // Felt is stiff: the wide brim answers quickly, gives very little and is still again at once; only the folded point is soft enough to nod
  bone('hat', 'head', 1390, 620, 1560, 260);
  const BR = [pend(3.4, 0.7, 0.1, 70, 0.5), pend(3.0, 0.65, 0.14, 110, 0.5)];
  chain('hbL', 'hat', [[1150, 470], [900, 390], [690, 320]], BR);
  chain('hbR', 'hat', [[1650, 780], [1930, 930], [2170, 1030]], BR);
  chain('pk', 'hat', [[1560, 300], [1690, 170], [1900, 330], [1990, 470]], [pend(2.6, 0.62, 0.1, 70, 0.5), pend(2.0, 0.56, 0.18, 140, 0.5), pend(1.6, 0.5, 0.28, 200, 0.5)]);
  // the bang by her open eye: fine hair, it flutters and is still again quickly
  chain('hb', 'hairF', [[1230, 470], [1120, 700], [1090, 960]], [pend(2.0, 0.5, 0.16, 350), pend(2.4, 0.45, 0.24, 600)]);
  /* the long lock over her other eye: thick, lying against her face. No pendulums here: its two edges are turned together, by very
     little, in applyPose (see idle.lock), so it can never fold or pinch */
  chain('hc', 'hairF', [[1430, 480], [1490, 790], [1570, 1190]], null);
  chain('hc2', 'hairF', [[1560, 560], [1620, 850], [1640, 1150]], null);
  /* two heavy braids. A braid hangs from her head like a rope: firm near the root, freer and later toward the tip. Six links in a
     row would whip (each one overshooting the one above), so the frequencies are spread well apart from root to tip and every
     link is well damped: a swing travels down the braid once and dies. The air barely moves them; her body does */
  const BRD = [pend(2.2, 0.7, 0.14, 50, 0.3), pend(1.8, 0.65, 0.18, 80, 0.3), pend(1.45, 0.6, 0.24, 110, 0.3), pend(1.2, 0.56, 0.3, 140, 0.3), pend(1.0, 0.52, 0.36, 160, 0.3), pend(0.88, 0.5, 0.42, 180, 0.3)];
  chain('bL', 'hairB', [[1150, 820], [1090, 1200], [960, 1540], [720, 1760], [470, 1960], [310, 2180], [220, 2460]], BRD);
  chain('bR', 'hairB', [[1600, 820], [1720, 1150], [1880, 1450], [2110, 1750], [2240, 2050], [2265, 2260], [2180, 2560]], BRD);
  // the raised arm with its cards (on the left of the picture), and the one that hangs (on the right)
  bone('shoulderU', 'chest', 930, 1330, 620, 1690);
  bone('forearmU', 'shoulderU', 620, 1690, 735, 1080);
  bone('handU', 'forearmU', 735, 1080, 690, 880);
  bone('cardsU', 'handU', 700, 930, 612, 820);
  bone('shoulderD', 'chest', 1690, 1430, 1590, 2080);
  bone('forearmD', 'shoulderD', 1590, 2080, 1700, 2630);
  bone('handD', 'forearmD', 1700, 2630, 1800, 2720);
  bone('cardsD', 'handD', 1770, 2690, 1850, 2470);
  // the puffed sleeves: light cotton, they give when her arms move
  chain('slU', 'chest', [[860, 1420], [790, 1700]], [pend(2.2, 0.3, 0.14, 220)]);
  chain('slD', 'chest', [[1680, 1600], [1800, 1900]], [pend(2.2, 0.3, 0.14, 220)]);
}
const ch2 = (n, k) => { const o = []; for (let i = 0; i < k; i++) o.push(n + i); return o; };
// bottom rows stay with the root, so the cut at the bottom of the drawing never rises into view
const FLOOR = (x0, x1) => ['root', x0, 2990, x1, 2990, 2.2];
const BUSTS = [['bustL', 1040, 1490, 210, 0.9], ['bustR', 1410, 1460, 210, 0.9]];
const HAT = [['hat', 1000, 560, 1800, 780, 1.6]].concat(ch2('hbL', 2), ch2('hbR', 2), ch2('pk', 3));
const BIND = {
  backHat: { inf: HAT, pow: 3 }, hat: { inf: HAT, pow: 3 },
  dressBack: { inf: [['hips', 900, 2000, 1500, 2000, 1.4]].concat(ch2('skL', 2), ch2('skM', 2), ch2('skR', 2), [FLOOR(100, 2200)]), pow: 3 },
  leg: { inf: [['hips', 900, 2050, 1350, 2050, 1.4], FLOOR(840, 1360)], pow: 2 },
  dressFront: { inf: [['hips', 900, 1990, 1350, 1990, 1.4]].concat(ch2('df', 2)), pow: 3 },
  bagLine: { inf: [['hips', 1080, 1950, 1420, 1950, 1.3], 'bg0'], pow: 3 }, bag: { inf: [['hips', 1080, 1950, 1420, 1950, 1.3], 'bg0'], pow: 3 },
  braidR: { inf: [['hairB', 1480, 700, 1640, 760, 1.4]].concat(ch2('bR', 6)), pow: 3 },
  braidL: { inf: [['hairB', 1100, 700, 1240, 680, 1.4]].concat(ch2('bL', 6)), pow: 3 },
  cardsR: { inf: ['cardsD'] }, cardsL: { inf: ['cardsU'] },
  armR: { inf: [['chest', 1660, 1420, 1720, 1460, 1.0], 'shoulderD', 'forearmD', 'handD'], pow: 3 },
  armL: { inf: [['shoulderU', 780, 1520, 620, 1690, 1.0], 'forearmU', 'handU'], pow: 3 },
  // behind the sleeve: her elbow, swept through the turns of her forearm, so a turning arm never opens a gap at the sleeve
  armLx: { inf: [['shoulderU', 780, 1520, 620, 1690, 1.0]] },
  body: { inf: [['neck', 1360, 1080, 1370, 1150], ['chest', 1260, 1650, 1360, 1180], ['waist', 1100, 1900, 1400, 1900, 0.6], ['shoulderU', 930, 1330, 860, 1420, 0.7], ['shoulderD', 1690, 1430, 1700, 1550, 0.7], 'slU0', 'slD0'], pow: 3 },
  waist: { inf: [['chest', 1150, 1620, 1450, 1620, 0.8], ['waist', 1210, 1950, 1260, 1650], ['hips', 900, 2120, 1450, 2120, 1.0]], pow: 3 },
  bust: { inf: [['chest', 1260, 1650, 1360, 1220]], pow: 3, blobs: BUSTS },
  neck: { inf: [['neck', 1360, 1150, 1365, 1000], ['chest', 1300, 1180, 1440, 1180, 0.6]], pow: 3 },
  face: { inf: ['head'] }, mouth: { inf: ['mouthB'] },
  eyeClosed: { inf: ['feat'], z: 18.6 }, underEye: { inf: ['eye'], z: 18.1 }, eyeWhite: { inf: ['eye'], z: 18.2 }, iris: { inf: ['eye'], z: 18.3 }, pupil: { inf: ['eye'], z: 18.4 }, eyeLine: { inf: ['eye'], z: 18.5 },
  brow: { inf: ['brow'] },
  bangs: { inf: [['hairF', 1150, 460, 1320, 460, 1.3]].concat(ch2('hb', 2)), pow: 3 },
  hairCover: { inf: [['hairF', 1380, 460, 1600, 520, 1.3]].concat(ch2('hc', 2), ch2('hc2', 2)), pow: 3 }
};

/* ---------------------------------------------------------------- reactions
   Signs, to read the keys: rootY and chestY negative = up; hipR/waistR/chestR negative = leaning toward the board; turnX negative
   = facing the board, turnY negative = chin up; armU and elbowU positive bring the raised hand in toward her face, negative send
   it out toward the board; wristU positive stands the cards up, negative tips them at the board; elbowD positive lifts the low hand.
   Every clip is built the same way: a gather (the opposite of what is coming), the hit (fast, the arm arriving a little too far),
   a settle, and a way back down that dips under rest before it comes to rest. */
const ev = (t, f) => [t, f];
function anims() {
  /* Gain: she draws the cards back with a breath, then flicks her wrist and lifts her chin: a pleased little flourish.
     A glint runs the edge of the front card and a faint double of the fan swells away; the cards glow for a moment */
  defClip('win', { label: 'Gain', group: 'jeu', dur: 1.9, keys: [
    [0.2, { rootY: 6, chestY: 6, chestR: 0.012, hipR: -0.008, headR: 0.022, turnY: 0.14, turnX: -0.12, armU: -0.015, elbowU: 0.05, wristU: -0.16, cardsU: -0.1, brow: -0.15 }, 'sine'],
    [0.46, { rootY: -10, chestY: -10, chestR: -0.02, hipR: 0.012, waistR: 0.006, headR: -0.035, turnY: -0.24, turnX: -0.22, brow: 0.4, mouth: 0.25, aura: 0.8 }, 'hit'],
    [0.46, { armU: 0.035, elbowU: -0.07, wristU: 0.3, cardsU: 0.26 }, 'over'],
    [0.82, { rootY: -5, chestY: -6, chestR: -0.012, hipR: 0.006, waistR: 0.003, headR: -0.028, turnY: -0.18, turnX: -0.16, armU: 0.025, elbowU: -0.04, wristU: 0.17, cardsU: 0.12, brow: 0.3, mouth: 0.22, aura: 0.6 }, 'sine'],
    [1.28, { rootY: 2, chestY: 2, chestR: 0.004, hipR: 0, waistR: 0, headR: -0.008, turnY: -0.04, turnX: -0.05, armU: 0, elbowU: 0.01, wristU: -0.03, cardsU: -0.02, brow: 0.1, mouth: 0.08, aura: 0.15 }, 'io'],
    [1.75, 0, 'sine']],
    ev: [ev(0.36, () => kick(0.2)), ev(0.5, () => glint('U')), ev(0.56, () => echo('U', 1.24, 0.7, 0.55))] });
  /* Big win: she gathers under her brim, then her hand of cards sweeps up and out and she comes up with it: chest open, chin high.
     The cards blaze, their double swells away, threads of light unspool from them and her sigil opens behind her; the air her
     power makes lifts her braids, her skirt and the point of her hat. She holds it, breathing, until the win has been counted */
  const BIG = { rootY: -20, chestY: -13, chestR: -0.026, waistR: -0.009, hipR: 0.012, rootX: -6, headR: -0.04, neckR: -0.01, turnY: -0.34, turnX: -0.15, hatR: -0.024, hatY: -2, brow: 0.45, mouth: 0.3,
    armU: 0.12, elbowU: -0.085, wristU: 0.22, cardsU: 0.13, armD: -0.045, elbowD: 0.08, wristD: -0.09, cardsD: -0.07, aura: 1.0, rune: 1, surge: 1, lift: 0.55, windAdd: 0.9, dim: 0.4 };
  defClip('bigWin', { label: 'Big win', group: 'jeu', dur: 3.0, loop: [1.1, 2.1], keys: [
    [0.26, { rootY: 12, chestY: 9, chestR: 0.022, waistR: 0.008, hipR: -0.012, rootX: 6, headR: 0.04, neckR: 0.012, turnY: 0.3, turnX: -0.1, hatR: 0.02, armU: -0.05, elbowU: 0.1, wristU: -0.2, cardsU: -0.14, armD: 0.03, wristD: 0.06, brow: -0.25 }, 'sine'],
    [0.62, { rootY: -26, chestY: -17, chestR: -0.035, waistR: -0.012, hipR: 0.016, rootX: -8, headR: -0.05, neckR: -0.014, turnY: -0.42, turnX: -0.18, hatR: -0.035, hatY: -4, brow: 0.55, mouth: 0.4 }, 'hit'],
    [0.62, { armU: 0.15, elbowU: -0.1, wristU: 0.3, cardsU: 0.2, armD: -0.06, elbowD: 0.1, wristD: -0.12, cardsD: -0.1 }, 'over'],
    [0.62, { aura: 1.2, rune: 0.9, surge: 0.4, lift: 0.75, windAdd: 1.5, dim: 0.4 }, 'hit'],
    [0.85, BIG, 'sine'], [2.1, BIG],
    [2.48, { rootY: 5, chestY: 4, chestR: 0.006, waistR: 0.002, hipR: -0.003, rootX: 1, headR: 0.006, neckR: 0, turnY: 0.06, turnX: -0.06, hatR: 0.008, hatY: 1, brow: 0.12, mouth: 0.1,
      armU: 0.02, elbowU: 0, wristU: 0.08, cardsU: 0.07, armD: 0, elbowD: 0.01, wristD: -0.02, cardsD: -0.02, aura: 0.3, rune: 0.3, surge: 0.15, lift: 0.08, windAdd: 0.15 }, 'io'],
    [2.9, 0, 'sine']],
    ev: [ev(0.46, () => kick(0.35)), ev(0.6, () => { echo('U', 1.6, 1.0, 0.9); glint('U', 0.4, 1.2); }), ev(1.5, () => echo('U', 1.45, 0.9, 0.6)), ev(1.8, () => glint('U'))] });
  /* Mega win: the same phrase, larger, and the low hand comes up too: both hands of cards blaze, threads rise from both, the sigil
     stands larger and brighter behind her, a flash at the top, the wind in everything. From a Big win she is already up: the
     game starts this clip at megaFrom, past the gather */
  const MEGA = { rootY: -34, chestY: -19, chestR: -0.034, waistR: -0.012, hipR: 0.015, rootX: -8, headR: -0.048, neckR: -0.014, turnY: -0.46, turnX: -0.1, hatR: -0.036, hatY: -3, brow: 0.6, mouth: 0.42,
    armU: 0.165, elbowU: -0.1, wristU: 0.26, cardsU: 0.15, armD: -0.31, elbowD: 0.54, wristD: -0.33, cardsD: -0.28, aura: 2.2, auraD: 1.7, rune: 1.6, surge: 1.4, lift: 1.0, windAdd: 1.4, flash: 0, shake: 0, dim: 0.65 };
  defClip('megaWin', { label: 'Mega win', group: 'jeu', dur: 3.9, loop: [1.2, 2.9], keys: [
    [0.28, { rootY: 16, chestY: 12, chestR: 0.03, waistR: 0.012, hipR: -0.016, rootX: 8, headR: 0.05, neckR: 0.015, turnY: 0.36, hatR: 0.028, armU: -0.06, elbowU: 0.13, wristU: -0.24, cardsU: -0.16, armD: 0.06, elbowD: -0.06, wristD: 0.1, cardsD: 0.08, brow: -0.3 }, 'sine'],
    [0.66, { rootY: -42, chestY: -24, chestR: -0.045, waistR: -0.016, hipR: 0.02, rootX: -10, headR: -0.06, neckR: -0.018, turnY: -0.55, turnX: -0.12, hatR: -0.05, hatY: -6, brow: 0.7, mouth: 0.55 }, 'hit'],
    [0.66, { armU: 0.2, elbowU: -0.12, wristU: 0.34, cardsU: 0.22, armD: -0.36, elbowD: 0.62, wristD: -0.4, cardsD: -0.34 }, 'over'],
    [0.66, { aura: 2.4, auraD: 1.8, rune: 1.5, surge: 0.5, lift: 1.3, windAdd: 2.2, flash: 0.35, shake: 0.25, dim: 0.65 }, 'hit'],
    [0.95, MEGA, 'sine'], [2.9, MEGA],
    [3.32, { rootY: 6, chestY: 5, chestR: 0.008, waistR: 0.003, hipR: -0.004, rootX: 2, headR: 0.008, neckR: 0, turnY: 0.08, turnX: -0.04, hatR: 0.01, hatY: 1, brow: 0.15, mouth: 0.12,
      armU: 0.03, elbowU: 0, wristU: 0.1, cardsU: 0.08, armD: -0.05, elbowD: 0.1, wristD: -0.1, cardsD: -0.1, aura: 0.5, auraD: 0.4, rune: 0.4, surge: 0.2, lift: 0.12, windAdd: 0.2 }, 'io'],
    [3.78, 0, 'sine']],
    ev: [ev(0.48, () => kick(0.4)), ev(0.62, () => { echo('U', 1.8, 1.1); echo('D', 1.7, 1.1); glint('U', 0.4, 1.3); }), ev(0.7, () => glint('D', 0.4, 1.3)),
      ev(1.6, () => echo('U', 1.55, 0.9, 0.7)), ev(2.0, () => { glint('U'); kick(0.12); }), ev(2.3, () => echo('D', 1.55, 0.9, 0.7)), ev(2.6, () => glint('D'))] });
  /* Prophecy (Déclenchement): she lifts her chin and her left hand raises its cards a little, as if she read them. A violet aura
     breaks from both hands of cards: a soft double of each swells out fast and fades as it grows, three waves, each wider. Her
     right hand stays still */
  defClip('cast', { label: 'Déclenchement', group: 'jeu', dur: 1.9, keys: [
    [0.42, { rootY: -4, chestY: -4, chestR: -0.008, headR: -0.014, neckR: -0.004, turnX: -0.16, armU: 0.012, elbowU: -0.03, wristU: 0.1, cardsU: 0.12, brow: 0.25, mouth: 0.1, windAdd: 0.25, dim: 0.18 }, 'sine'],
    [1.05, { rootY: -3, chestY: -3, chestR: -0.006, headR: -0.01, neckR: -0.003, turnX: -0.12, armU: 0.008, elbowU: -0.02, wristU: 0.07, cardsU: 0.08, brow: 0.2, mouth: 0.08, windAdd: 0.12, dim: 0.12 }, 'sine'],
    [1.85, 0, 'sine']],
    /* each wave: the sharp double of the cards in added light (the look of her first Prophecy), over a faint violet copy that keeps
       the card shape visible on every browser */
    ev: [ev(0.2, () => { echo('U', 1.5, 0.75, 0.8, 0, 0x5e43a0); echo('D', 1.45, 0.75, 0.72, 0, 0x5e43a0); echo('U', 1.5, 0.75, 0.55, 1, 0x8f72c2); echo('D', 1.45, 0.75, 0.49, 1, 0x8f72c2); }),
      ev(0.34, () => { echo('U', 1.9, 0.85, 0.68, 0, 0x5e43a0); echo('D', 1.8, 0.85, 0.59, 0, 0x5e43a0); echo('U', 1.9, 0.85, 0.41, 1, 0x8f72c2); echo('D', 1.8, 0.85, 0.36, 1, 0x8f72c2); }),
      ev(0.48, () => { echo('U', 2.3, 0.95, 0.52, 0, 0x5e43a0); echo('D', 2.15, 0.95, 0.44, 0, 0x5e43a0); echo('U', 2.3, 0.95, 0.28, 1, 0x8f72c2); echo('D', 2.15, 0.95, 0.25, 1, 0x8f72c2); })] });
  /* personality, between spins */
  defClip('shuffle', { label: 'Mélange ses cartes', group: 'perso', dur: 2.4, keys: [   // she looks down at her low hand and riffles its cards: flicks that die away
    [0.3, { turnX: 0.22, turnY: 0.2, headR: 0.03, neckR: 0.01, chestR: 0.008, armD: -0.03, elbowD: 0.14, wristD: 0.1, cardsD: 0.1 }, 'io'],
    [0.55, { cardsD: -0.14, wristD: 0.04 }, 'hit'], [0.8, { cardsD: 0.13, wristD: 0.1 }, 'hit'], [1.05, { cardsD: -0.1, wristD: 0.05 }, 'hit'], [1.3, { cardsD: 0.09, wristD: 0.09 }, 'hit'],
    [1.7, { turnX: 0.12, turnY: 0.1, headR: 0.02, neckR: 0.005, chestR: 0.004, armD: -0.02, elbowD: 0.08, wristD: 0.04, cardsD: 0, brow: 0.15 }, 'sine'], [2.4, 0, 'io']],
    ev: [ev(0.62, () => glint('D')), ev(1.12, () => glint('D', 0.3, 0.8))] });
  defClip('peek', { label: 'Regarde ses cartes', group: 'perso', dur: 2.8, keys: [   // she turns her raised cards toward her, reads them, and looks back up knowing something
    [0.55, { armU: 0.02, elbowU: 0.12, wristU: -0.24, cardsU: -0.18, turnX: -0.5, turnY: -0.1, headR: 0.05, neckR: 0.015, chestR: -0.01, brow: 0.25 }, 'over2'],
    [1.3, { wristU: -0.2, cardsU: -0.12, turnX: -0.46, turnY: 0.02, headR: 0.04, brow: 0.1 }, 'sine'],
    [1.75, { wristU: -0.22, cardsU: -0.2, turnY: 0.06, brow: 0.3, mouth: 0.12 }, 'sine'],
    [2.2, { armU: 0, elbowU: 0.03, wristU: -0.04, cardsU: 0, turnX: -0.1, turnY: -0.06, headR: 0.01, neckR: 0, chestR: 0, brow: 0.2, mouth: 0.1 }, 'io'], [2.8, 0, 'sine']],
    ev: [ev(1.7, () => FX.shine())] });
  defClip('brim', { label: 'Chapeau', group: 'perso', dur: 2.4, keys: [   // she dips her head: the brim hides her eye, then she looks up from under it
    [0.6, { headR: 0.055, neckR: 0.02, turnY: 0.4, hatR: 0.03, hatY: 2, chestY: 4, chestR: 0.008, brow: -0.25 }, 'io'], [1.2, { headR: 0.05, turnY: 0.36, hatR: 0.026 }, 'sine'],
    [1.75, { headR: -0.025, neckR: -0.006, turnY: -0.14, hatR: -0.022, hatY: -2, chestY: -3, chestR: -0.004, brow: 0.3, mouth: 0.12 }, 'over2'], [2.4, 0, 'io']],
    ev: [ev(1.6, () => kick(0.1))] });
  defClip('sway', { label: 'Balance les tresses', group: 'perso', dur: 2.6, keys: [   // a slow roll of her hips, shoulders against them: the braids and the skirt swing
    [0.65, { rootX: 16, rootY: 3, hipR: -0.028, waistR: 0.012, chestR: 0.02, neckR: -0.008, headR: 0.02 }, 'sine'],
    [1.45, { rootX: -16, rootY: 3, hipR: 0.028, waistR: -0.012, chestR: -0.02, neckR: 0.008, headR: -0.02 }, 'sine'],
    [2.1, { rootX: 5, rootY: 0, hipR: -0.008, waistR: 0.004, chestR: 0.006, neckR: 0, headR: 0.006 }, 'sine'], [2.6, 0, 'sine']] });
}

/* ---------------------------------------------------------------- textures drawn once */
/* a stroke of light: the line, and two wider, fainter passes under it, so it glows without any blur filter */
function ink(c, w, a, path) { for (const [k, al] of [[3.4, 0.09], [1.9, 0.2], [1, 1]]) { c.lineWidth = w * k; c.strokeStyle = 'rgba(255,255,255,' + (a * al).toFixed(3) + ')'; c.beginPath(); path(); c.stroke(); } }
const GLY = [   // the letters round her sigil: six marks, used twice
  c => { c.moveTo(-9, -13); c.lineTo(-9, 13); c.moveTo(-9, -13); c.lineTo(8, -3); c.lineTo(-9, 6); },
  c => { c.moveTo(0, -13); c.lineTo(0, 13); c.moveTo(-8, -6); c.lineTo(8, 4); },
  c => { c.moveTo(-8, 13); c.lineTo(0, -13); c.lineTo(8, 13); c.moveTo(-4, 3); c.lineTo(4, 3); },
  c => { c.arc(0, 0, 8, 0.35, TAU - 0.35); c.moveTo(0, -13); c.lineTo(0, 13); },
  c => { c.moveTo(-8, -12); c.lineTo(8, -12); c.lineTo(-8, 12); c.lineTo(8, 12); },
  c => { c.moveTo(0, -13); c.lineTo(0, 13); c.moveTo(0, -13); c.lineTo(9, -6); c.moveTo(0, -3); c.lineTo(9, 4); }];
function drawWheel(c, s) {   // the outer wheel: two rims, a band of letters between them, ticks like a dial
  const h = s / 2; c.translate(h, h); c.lineCap = 'round'; c.lineJoin = 'round';
  ink(c, 5, 1, () => c.arc(0, 0, h * 0.93, 0, TAU)); ink(c, 2, 0.9, () => c.arc(0, 0, h * 0.87, 0, TAU)); ink(c, 2.4, 0.9, () => c.arc(0, 0, h * 0.705, 0, TAU));
  for (let k = 0; k < 12; k++) { c.save(); c.rotate(k / 12 * TAU); c.translate(0, -h * 0.788); ink(c, 2.6, 0.95, () => GLY[k % 6](c)); c.restore(); }
  for (let k = 0; k < 12; k++) { c.save(); c.rotate((k + 0.5) / 12 * TAU); ink(c, 2, 0.8, () => { c.moveTo(0, -h * 0.845); c.lineTo(0, -h * 0.73); }); c.restore(); }
  for (let k = 0; k < 4; k++) { c.save(); c.rotate(k / 4 * TAU); c.translate(0, -h * 0.93); c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.moveTo(0, -13); c.lineTo(8, 0); c.lineTo(0, 13); c.lineTo(-8, 0); c.closePath(); c.fill(); c.restore(); }
}
function drawStar(c, s) {   // the inner wheel: an eight-pointed star in one line, a ring, and the star off the back of her cards at the centre
  const h = s / 2; c.translate(h, h); c.lineCap = 'round'; c.lineJoin = 'round';
  const g = c.createRadialGradient(0, 0, 0, 0, 0, h * 0.7); g.addColorStop(0, 'rgba(255,255,255,.13)'); g.addColorStop(0.6, 'rgba(255,255,255,.05)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, h * 0.7, 0, TAU); c.fill();
  ink(c, 3, 1, () => { for (let k = 0; k <= 8; k++) { const a = (k * 3 / 8) * TAU - Math.PI / 2, x = Math.cos(a) * h * 0.66, y = Math.sin(a) * h * 0.66; if (k) c.lineTo(x, y); else c.moveTo(x, y); } });
  ink(c, 2, 0.85, () => c.arc(0, 0, h * 0.4, 0, TAU)); ink(c, 1.6, 0.7, () => c.arc(0, 0, h * 0.25, 0, TAU));
  c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); for (let k = 0; k < 16; k++) { const a = k / 16 * TAU - Math.PI / 2, r = h * (k % 2 ? 0.07 : k % 4 ? 0.12 : 0.17); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill();
}

/* ---------------------------------------------------------------- boot */
async function init(opts) {
  const { el, data, texPath } = opts; BOXED = !!opts.transparent; FIXK = opts.scale || 0;
  app = new PIXI.Application();
  await app.init({ resizeTo: el, antialias: !window.LITE, background: opts.transparent ? '#000000' : '#17151b', backgroundAlpha: opts.transparent ? 0 : 1, resolution: opts.resolution || Math.min(window.devicePixelRatio || 1, 2), autoDensity: true, preference: 'webgl' });
  el.appendChild(app.canvas);
  /* depth: the back of her hat, her skirt and her braids live on a second canvas behind the slot board; the rest of her in front */
  if (opts.backEl) { cvB = document.createElement('canvas'); cvB.style.cssText = 'display:block;width:100%;height:100%'; opts.backEl.appendChild(cvB);
    rB = await PIXI.autoDetectRenderer({ canvas: cvB, width: app.screen.width, height: app.screen.height, backgroundAlpha: 0, antialias: !window.LITE, resolution: app.renderer.resolution, autoDensity: false, preference: 'webgl' });
    stageB = new PIXI.Container(); }
  LIGHT = lightBlend(app.renderer) && (!rB || lightBlend(rB)) ? 'light' : 'add';
  const imgs = {}, names = data.parts.map(d => d.name);
  await Promise.all(names.map(n => new Promise((ok, ko) => { const im = new Image(); im.onload = () => { (im.decode ? im.decode().catch(() => 0) : Promise.resolve()).then(() => { imgs[n] = im; ok(); }); };   /* decoded off the main thread before use */ im.onerror = () => ko(new Error('texture ' + n)); im.src = texPath + n + '.webp'; })));
  build(); updateSkeleton(0);
  // a thread of light: brushed strands that wrap round the texture, so it can flow along the ribbon for ever; thinner in places so the flow shows
  texThread = mkCanvasTex(256, 64, (c, w, h) => {
    { const g = c.createLinearGradient(0, 0, 0, h); [[0.15, 0], [0.5, 0.34], [0.85, 0]].forEach(([u, a]) => g.addColorStop(u, 'rgba(255,255,255,' + a + ')')); c.fillStyle = g; c.fillRect(0, 0, w, h); }   // a soft body of light under the strands
    for (let i = 0; i < 9; i++) { const y0 = h * (0.24 + 0.52 * rnd()), am = rr(2, 6), kx = 1 + ((rnd() * 3) | 0), ph = rnd() * TAU, lw = rr(1.4, 4.2), al = rr(0.45, 1);
      for (const [k, a2] of [[3.2, 0.16], [1, 1]]) { c.lineWidth = lw * k; c.strokeStyle = 'rgba(255,255,255,' + (al * a2).toFixed(3) + ')'; c.beginPath();
        for (let x = -8; x <= w + 8; x += 4) { const y = y0 + am * Math.sin(x / w * TAU * kx + ph); if (x === -8) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke(); } }
    c.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 7; i++) { const x = rnd() * w, y = rr(8, h - 8), rx = rr(14, 34), ry = rr(3, 8); for (const d of [-w, 0, w]) { const g = c.createRadialGradient(x + d, y, 0, x + d, y, rx); g.addColorStop(0, 'rgba(0,0,0,.75)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.save(); c.translate(0, y); c.scale(1, ry / rx); c.translate(0, -y); c.beginPath(); c.arc(x + d, y, rx, 0, TAU); c.fill(); c.restore(); } }
    c.globalCompositeOperation = 'destination-in'; const g = c.createLinearGradient(0, 0, 0, h); [[0, 0], [0.22, 0.65], [0.5, 1], [0.78, 0.65], [1, 0]].forEach(([u, a]) => g.addColorStop(u, 'rgba(0,0,0,' + a + ')')); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  texThread.source.style.addressModeU = 'repeat';
  // a lens of light, for the glint on a card's edge
  texGlint = mkCanvasTex(128, 32, (c, w, h) => { c.translate(w / 2, h / 2); c.scale(1, h / w); const g = c.createRadialGradient(0, 0, 0, 0, 0, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.1, 'rgba(255,255,255,.9)'); g.addColorStop(0.38, 'rgba(255,255,255,.2)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, w / 2, 0, TAU); c.fill(); });
  const texWheel = mkCanvasTex(640, 640, drawWheel), texStar8 = mkCanvasTex(640, 640, drawStar);
  /* the silhouette of a part in white: crisp (with a soft edge) for the double that swells away, soft for the glow that hugs the cards */
  const canBlur = (() => { try { return typeof document.createElement('canvas').getContext('2d').filter === 'string'; } catch (e) { return false; } })();
  const sil = (img, blur, pad, crisp) => mkCanvasTex(img.width + pad * 2, img.height + pad * 2, (c, w, h) => {
    if (canBlur) { c.filter = 'blur(' + blur + 'px)'; c.drawImage(img, pad, pad); if (!crisp) c.drawImage(img, pad, pad); c.filter = 'none'; }
    else { c.globalAlpha = crisp ? 0.09 : 0.14; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, r = blur * (i % 2 ? 1.5 : 0.8); c.drawImage(img, pad + Math.cos(a) * r, pad + Math.sin(a) * r); } c.globalAlpha = 1; }   // browsers without canvas blur: the same shape, spread by hand
    if (crisp) c.drawImage(img, pad, pad);
    c.globalCompositeOperation = 'source-in'; c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); });
  for (const [k, part, bone, tint] of [['U', 'cardsL', 'cardsU', 0xc9a6ff], ['D', 'cardsR', 'cardsD', 0xc9a6ff], ['hat', 'hat', 'hat', 0xb894ff]]) {
    const d = data.parts.find(q => q.name === part); ECHO[k] = { tex: sil(imgs[part], 7, 24, true), bone, tint, cx: d.x + d.w / 2, cy: d.y + d.h / 2 };
    if (k !== 'hat') ECHO[k + 's'] = { tex: sil(imgs[part], 20, 60, false), bone, tint, cx: d.x + d.w / 2, cy: d.y + d.h / 2 }; }
  const texBg = mkCanvasTex(256, 256, (c, s) => { const g = c.createLinearGradient(0, 0, 0, s); g.addColorStop(0, '#201d2a'); g.addColorStop(0.6, '#353046'); g.addColorStop(1, '#17151d'); c.fillStyle = g; c.fillRect(0, 0, s, s); });
  bgSpr = new PIXI.Sprite(texBg); app.stage.addChild(bgSpr); bgSpr.visible = !opts.transparent;
  dimG = new PIXI.Graphics().rect(0, 0, 4000, 4000).fill(0x07040a); dimG.alpha = 0; app.stage.addChild(dimG);
  world = new PIXI.Container(); app.stage.addChild(world);
  fxBack = new PIXI.Container(); fxMid = new PIXI.Container(); charC = new PIXI.Container(); fxFront = new PIXI.Container();
  world.addChild(fxBack, fxMid, charC, fxFront);
  if (opts.outline) charC.filters = [outlineFilter(opts.outline, app.renderer.resolution)];
  if (stageB) { worldB = new PIXI.Container(); charB = new PIXI.Container(); world.removeChild(fxBack); worldB.addChild(fxBack, charB); stageB.addChild(worldB);
    if (opts.outline) charB.filters = [outlineFilter(opts.outline, app.renderer.resolution)]; }
  const BACK = new Set(['backHat', 'dressBack', 'braidR', 'braidL']);
  const order = data.parts.slice().sort((a, b) => (BIND[a.name].z || a.z) - (BIND[b.name].z || b.z));
  for (const d of order) { const p = makePart(d, BIND[d.name], PIXI.Texture.from(imgs[d.name]), data.cell); (charB && BACK.has(d.name) ? charB : charC).addChild(p.mesh); }
  // the band of light that crosses her raised cards
  { const d = parts.cardsL.d; shineC = new PIXI.Container(); const m = new PIXI.Sprite(PIXI.Texture.from(imgs.cardsL)); m.position.set(d.x, d.y); m.width = d.w; m.height = d.h;
    const band = mkCanvasTex(256, 64, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.4, 'rgba(255,245,220,.25)'); g.addColorStop(0.5, 'rgba(255,255,255,.75)'); g.addColorStop(0.6, 'rgba(255,245,220,.25)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
    shineBand = new PIXI.Sprite(band); shineBand.anchor.set(0.5); shineBand.width = 160; shineBand.height = 700; shineBand.rotation = 0.5; shineBand.blendMode = 'add';
    shineC.addChild(m, shineBand); shineBand.mask = m; shineC.visible = false; charC.addChildAt(shineC, charC.getChildIndex(parts.cardsL.mesh) + 1); }
  /* her light, back to front: the sigil, the threads, the glow behind each hand of cards, the doubles; and over her, only the light
     on the faces of the cards and the glint on their edge. Twenty-one pieces in all, made here once */
  const add = (tex, tint, parent) => { const s = new PIXI.Sprite(tex); s.anchor.set(0.5); s.blendMode = LIGHT; s.tint = tint; s.visible = false; parent.addChild(s); return s; };
  runeInkA = add(texWheel, 0x2a1050, fxBack); runeInkB = add(texStar8, 0x2a1050, fxBack); runeInkA.blendMode = runeInkB.blendMode = 'normal';
  runeA = add(texWheel, 0xc4a0ff, fxBack); runeB = add(texStar8, 0xffe4b8, fxBack); for (const s of [runeInkA, runeInkB, runeA, runeB]) s.position.set(RUNE_AT[0], RUNE_AT[1]);
  mkThread(fxMid, 'U', { tint: 0xc8b4ff, ang: -1.42, len: 900, wid: 120, amp: 64, ph: 0.4, sp: 2.1, flow: 0.55, rep: 1.4, a: 1, gain: 1 });
  mkThread(fxMid, 'U', { tint: 0xffe2b8, ang: -1.1, len: 680, wid: 74, amp: 48, ph: 2.9, sp: 2.6, flow: 0.7, rep: 1.2, a: 0.8, gain: 0.9 });
  mkThread(fxMid, 'D', { tint: 0xc8b4ff, ang: -1.75, len: 780, wid: 100, amp: 54, ph: 1.7, sp: 2.3, flow: 0.6, rep: 1.3, a: 0.95, gain: 1 });
  glowUb = mkSil(fxMid, ECHO.Us.tex, 0x9a7cff); glowDb = mkSil(fxMid, ECHO.Ds.tex, 0x9a7cff);
  for (let i = 0; i < 12; i++) echoes.push(mkSil(fxMid, ECHO.U.tex, 0xc9a6ff));
  glowUf = mkSil(fxFront, ECHO.U.tex, 0xffe9c8); glowDf = mkSil(fxFront, ECHO.D.tex, 0xffe9c8);
  for (let i = 0; i < 4; i++) { const s = add(texGlint, 0xffffff, fxFront); s.width = 190; s.height = 40; glints.push({ s, on: false, t0: 0, life: 0.36, w: 'U', k: 1, kx: s.scale.x, ky: s.scale.y }); }
  flashG = new PIXI.Graphics().rect(0, 0, 4000, 4000).fill(0xf6eeff); flashG.alpha = 0; flashG.blendMode = 'add'; app.stage.addChild(flashG);
  anims();
  layout(); app.renderer.on('resize', layout);
  for (let i = 0; i < 120; i++) tick(1 / 60); render();
  app.ticker.add(() => { if (!auto) return; const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000) * speed; last = now; if (dt > 0) tick(dt); render(); });
  last = performance.now(); api.ready = true; api._app = app; api._rB = rB; return api;
}
const api = window.Isolde = {
  ready: false, init,
  play(name, from) { lastAct = T; return play(name, from); },
  hold(on) { hold = !!on; },
  poke() { lastAct = T; idle.nextGest = Math.max(idle.nextGest, T + 3.5); },
  /** a click on her: everything jiggles (spammable): her hat, her braids, her cards */
  click() { lastAct = T; kick(0.85); if (!cur) idle.nextGest = Math.max(idle.nextGest, T + 4); },
  get actions() { return Object.values(ACT).map(a => ({ name: a.name, label: a.label, group: a.group, dur: a.dur })); },
  state: () => ({ act: cur && cur.name, held: hold && !!(cur && cur.loop), t: curT }), onState(f) { onState = f; },
  onFrame(f) { onFrame = f; },
  set(k, v) { if (k === 'shade') { SHADE.k = +v || 0; SHADE.u[2] = SHADE.k; } if (k === 'wind') wind.scale = v; if (k === 'speed') speed = v; if (k === 'gestures') idle.gest = v; if (k === 'bg') bgSpr.visible = v; if (k === 'run') { auto = !!v; if (v && !app.ticker.started) { last = performance.now(); app.ticker.start(); } else if (!v && app.ticker.started) app.ticker.stop(); } },
  toView(cx, cy) { return [(cx - vox) / vk, (cy - voy) / vk]; },
  _dbg: { P, B, bones, parts, pose(o) { defClip('__t', { dur: 5, keys: [[0.3, o, 'io'], [5, o]] }); delete ACT.__t.label; play('__t'); }, freeze() { auto = false; },
    clearFx() { for (const q of echoes) { q.on = false; q.c.visible = false; } for (const q of glints) { q.on = false; q.s.visible = false; } for (const th of TH) th.k = 0; },
    still() { idle.on = false; wind.next = 1e9; wind.gust = 0; },
    /* how many light pieces exist, and how many are showing now */
    fx() { let n = 0, on = 0; const walk = c => { for (const ch of c.children) { if (ch.children && ch.children.length && !(ch instanceof PIXI.Sprite) && !(ch instanceof PIXI.MeshSimple)) walk(ch); else { n++; if (ch.visible && ch.parent.visible && ch.alpha > 0.003) on++; } } }; walk(fxBack); walk(fxMid); walk(fxFront); return { made: n, showing: on }; },
    sim(sec, fps) { fps = fps || 60; const n = Math.round(sec * fps); for (let i = 0; i < n; i++) tick(1 / fps); render(); app.render(); } }
};

})();
