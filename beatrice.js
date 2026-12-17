/* Béatrice: skeleton, cloth and hair physics, the sword, its smear and its aura (PixiJS v8). Built on Rosy's rig engine. */
const BEATRICE_DATA = {"scale":0.5,"cell":40,"size":[2600,3000],"parts":[{"name":"backCape","x":3,"y":953,"w":1998,"h":1993,"z":1,"occ":["00000000000000000000000000000001111111111100000000","00000000000000000000000000000011111111111100000000","00000000000000000000000000000111111111111100000000","00000000000000000000000000001111111111111110000000","00000000000000000000000000001111111111111110000000","00000000000000000000000000011111111111111111000000","00000000000000000000000000111111111111111111000000","00000000000000000000000001111111111111111111000000","00000000000000000000000011111111111111111111100000","00000000000000000000001111111111111111111111100000","00000000000000000000011111111111111111111111100000","00000000000000000001111111111111111111111111110000","00000000000000000011111111111111111111111111110000","00000000000000000011111111111111111111111111110000","00000000000000000111111111111111111111111111111000","00000000000000001111111111111111111111111111111000","00000000000000011111111111111111111111111111111000","00000000000000111111111111111111111111111111111000","00000000000001111111111111111111111111111111111100","00000000000011111111111111111111111111111111111100","00000000000111111111111111111111111111111111111100","00000000000111111111111111111111111111111111111110","00000000001111111111111111111111111111111111111110","00000000011111111111111111111111111111111111111110","00000000011111111111111111111111111111111111111110","00000000111111111111111111111111111111111111111110","00000001111111111111111111111111111111111111111111","00000001111111111111111111111111111111111111111111","00000011111111111111111111111111111111111111111111","00000111111111111111111111111111111111111111111111","00000111111111111111111111111111111111111111111111","00001111111111111111111111111111111111111111111111","00001111111111111111111111111111111111111111111111","00011111111111111111111111111111111111111111111111","10011111111111111111111111111111111111111111111111","11111111111111111111111111111111111111111111111111","11111111111111111111111111111111111111111111111111","11111111111111111111111111111111111111111111111111","11111111111111111111111111111111100011111111111111","11111111111111111111111111111111000001111111111111","11111111111111111111111111111100000000111111111111","11111111111111111110001111100000000000011111111111","11100111111111111100000000000000000000001111111111","10000111111111111000000000000000000000000011100000","00000011111111110000000000000000000000000000000000","00000000111111000000000000000000000000000000000000","00000000001000000000000000000000000000000000000000","00000000000000000000000000000000000000000000000000","00000000000000000000000000000000000000000000000100","00000000000000000000000000000000000000000000001110"]},{"name":"blade","x":335,"y":445,"w":1285,"h":1001,"z":2,"occ":["000000000000000000000000000011110","000000000000000000000000001111111","000000000000000000000000011111111","000000000000000000000000111111111","000000000000000000000001111111110","000000000000000000000111111111000","000000000000000000001111111110000","000000000000000000011111111100000","000000000000000001111111110000000","000000000000000011111111100000000","000000000000000111111111000000000","000000000000011111111110000000000","000000000000111111111000000000000","000000000001111111110000000000000","000000000111111111100000000000000","000000001111111110000000000000000","000000011111111100000000000000000","000001111111111000000000000000000","000011111111100000000000000000000","000111111111000000000000000000000","001111111110000000000000000000000","011111111000000000000000000000000","111111110000000000000000000000000","111111100000000000000000000000000","111110000000000000000000000000000","111100000000000000000000000000000"]},{"name":"backHair","x":1010,"y":458,"w":597,"h":510,"z":3,"occ":["000111111111000","001111111111100","011111111111110","111111111111111","111111111111111","111111111111111","111111111111111","111111111111111","111111111111111","111111111111111","111111111111111","111111111111111","111111111110000"]},{"name":"neck","x":1264,"y":764,"w":177,"h":237,"z":4,"occ":["11111","11111","11111","11111","11111","11111"]},{"name":"armL","x":778,"y":972,"w":475,"h":522,"z":5,"occ":["000000011111","000000111111","000001111111","000001111111","000011111110","000111111100","000111111100","001111111000","111111111000","111111111000","111111110000","111111100000","111111000000","001110000000"]},{"name":"forearmL","x":626,"y":1290,"w":316,"h":495,"z":6,"occ":["00111111","01111111","11111111","11111111","11111111","11111111","11111111","11111111","11111111","01111111","00111111","00011111","00001111"]},{"name":"clothes","x":908,"y":874,"w":705,"h":1030,"z":7,"occ":["000000001111111110","000000011111111111","000001111111111111","000011111111111111","000011111111111111","000111111111111111","000111111111111111","000111111111111111","000111111111111111","000111111111111111","000111111111111111","000111111111111111","000111111111111111","000111111111111110","000111111111111110","000111111111111100","000111111111111100","001111111111111000","011111111111111000","111111111111111100","111111111111111100","111111111111111100","111111111111111100","111111111111111100","111111111111111100","001111111111111000"]},{"name":"legs","x":701,"y":1686,"w":1064,"h":1314,"z":8,"occ":["000111111111111111111000000","001111111111111111111100000","011111111111111111111100000","111111111111111111111110000","111111111111111111111110000","111111111111111111111110000","111111111111111111111110000","111111111111111111111111000","111111111111111111111111000","111111111111111111111111000","111111111111111111111111100","111111111111111111111111110","111111111111111111111111111","111111111111111111111111110","111111111111111111111111110","111111111111111111111111110","111111111111111111111111110","111111111111111111111111110","111111111111111111111111110","111111111111011111111111100","111111111110011111111111100","111111111110001111111111100","111111111110001111111111100","111111111110001111111111100","111111111110000111111111100","011111111110000111111111100","011111111110000111111111110","011111111110000011111111110","011111111110000011111111110","111111111111000011111111111","111111111110000011111111111","011111111110000001111111111","011111111110000000111111111"]},{"name":"fingersL","x":825,"y":1663,"w":156,"h":187,"z":9,"occ":["1111","1111","1111","1111","1111"]},{"name":"tasset","x":604,"y":1869,"w":294,"h":852,"z":10,"occ":["11110000","11110110","11111111","11111111","11111111","11111111","11111111","11111111","11111111","11111110","11111100","11111000","11111000","11110000","11110000","11110000","11110000","11110000","11110000","11110000","01111000","00111000"]},{"name":"bag","x":1402,"y":1847,"w":316,"h":345,"z":11,"occ":["11111111","11111111","11111111","11111111","11111111","11111111","11111111","11111111","01111111"]},{"name":"chest","x":957,"y":961,"w":658,"h":699,"z":12,"occ":["00001111111000000","00001111111110000","00001111111111000","00011111111111100","01111111111111100","11111111111111110","11111111111111111","11111111111111111","11111111111111111","11111111111111111","11111111111111111","11111111111111111","11111111111111110","01111111111111110","01111111111111100","11111111111111100","11111111111111110","01111111000011100"]},{"name":"frontCape","x":3,"y":956,"w":2185,"h":2001,"z":13,"occ":["0000000000000000000000000000000000000011111000000000000","0000000000000000000000000000000000000011111100000000000","0000000000000000000000000000000000000011111100000000000","0000000000000000000000000000000000000011111110000000000","0000000000000000000000000000000000000001111110000000000","0000000000000000000000000000000000000001111111000000000","0000000000000000000000000000000000000001111111000000000","0000000000000000000000000000000000000001111111100000000","0000000000000000000000000000000000000001111111100000000","0000000000000000000000000000000000000000111111110000000","0000000000000000000000000000000000000000111111110000000","0000000000000000000000000000000000000000111111110000000","0000000000000000000000000000000000000000111111111000000","0000000000000000000000000000000000000000111111111000000","0000000000000000000000000000000000000000011111111100000","0000000000000000000000000000000000000000011111111100000","0000000000000000000000000000000000000000011111111100000","0000000000000000000000000000000000000000011111111110000","0000000000000000000000000000000000000000011111111110000","0000000000000000000000000000000000000000011111111110000","0000000000000000000000000000000000000000001111111111000","0000000000000000000000000000000000000000001111111111000","0000000000000000000000000000000000000000001111111111000","0000000000000000000000000000000000000000001111111111100","0000000000000000000000000000000000000000001111111111100","0000000000000000000000000000000000000000001111111111100","0000000000000000000000000000000000000000000111111111110","0000000000000000000000000000000000000000000111111111110","0000000000000000000000000000000000000000000111111111110","0000000000000000000000000000000000000000000111111111110","0000000000000000000000000000000000000000000111111111110","0000000000000000000000000000000000000000000111111111110","0000000000000000000000000000000000000000000111111111111","0000000000000000000000000000000000000000000111111111111","1000000000000000000000000000000000000000000111111111111","1100000000000000000000000000000000000000000011111111111","1100000000000000000000000000000000000000000011111111111","1100000000000000000000000000000000000000000011111111111","1100000000000000000000000000000000000000000011111111111","1100000000000000000000000000000000000000000011111111111","1100000000000000000000000000000000000000000011111111111","1100000000000000000000000000000000000000000011111111111","1100000000000000000000000000000000000000000011111111111","1000000000000000000000000000000000000000000011111111111","0000000000000000000000000000000000000000000001111111111","0000000000000000000000000000000000000000000001111111111","0000000000000000000000000000000000000000000001111111110","0000000000000000000000000000000000000000000001111110000","0000000000000000000000000000000000000000000001111100000","0000000000000000000000000000000000000000000001111000000","0000000000000000000000000000000000000000000000110000000"]},{"name":"face","x":1083,"y":466,"w":415,"h":461,"z":14,"occ":["11111111110","11111111111","11111111111","11111111111","11111111111","11111111111","11111111111","11111111111","11111111111","11111111110","11111111000","01111110000"]},{"name":"mouth","x":1212,"y":797,"w":93,"h":74,"z":15,"occ":["111","111"]},{"name":"shadowBangs","x":1087,"y":470,"w":324,"h":300,"z":16,"occ":["111111111","111111111","111111111","111111111","111111111","111111111","111111111","111000000"]},{"name":"hair","x":884,"y":386,"w":729,"h":547,"z":17,"occ":["0001111111111000000","0000111111111110000","0000111111111111000","0001111111111111100","0011111101111111110","0011111001111111111","0111111000111111111","0111110000011111111","0111110000011111111","1111110000111111111","1111110000111111111","1111110000011011111","0111111000000001110","0011110000000000000"]},{"name":"armR","x":1389,"y":623,"w":589,"h":546,"z":18,"occ":["000000000111111","000000001111111","000000011111111","000001111111111","001111111111111","011111111111111","111111111111110","111111111111100","111111111111000","111111111110000","111111111110000","111111111100000","111111111000000","110111110000000"]},{"name":"forearmR","x":1617,"y":329,"w":445,"h":529,"z":19,"occ":["111110000000","111110000000","111111000000","111111111110","111111111111","011111111111","001111111111","001111111111","001111111111","000111111111","000111111111","000011111111","000001111110","000000011100"]},{"name":"handle","x":1398,"y":131,"w":643,"h":584,"z":20,"occ":["00000000000011111","00000000000111111","00000000001111111","10000000111111111","11110001111111110","11111111111110000","11111111111100000","01111111111000000","00111111100000000","00011111100000000","00011111100000000","00111111100000000","00011111100000000","00000111100000000","00000011100000000"]},{"name":"fingersR","x":1569,"y":313,"w":166,"h":203,"z":21,"occ":["11111","11111","11111","11111","11111","01111"]},{"name":"bangs","x":1033,"y":444,"w":313,"h":411,"z":22,"occ":["01111111","11111111","11111111","11111111","11111111","11111111","11111111","11111100","11110000","11110000","11110000"]},{"name":"eyeLow","x":1124,"y":663,"w":229,"h":142,"z":23,"occ":["000111","011111","111110","111000"]},{"name":"eyeWhite","x":1136,"y":682,"w":199,"h":115,"z":24,"occ":["01111","10111","11000"]},{"name":"pupil","x":1141,"y":663,"w":205,"h":141,"z":25,"occ":["001111","101111","110110","110000"]},{"name":"eyeLine","x":1095,"y":636,"w":272,"h":185,"z":26,"occ":["0011111","1111111","1111111","1111000","1110000"]},{"name":"brows","x":1058,"y":535,"w":267,"h":223,"z":27,"occ":["0000111","0001111","0001111","1111111","1111100","1111000"]},{"name":"eyeClosed","x":1085,"y":645,"w":308,"h":191,"z":26.5,"occ":["11111111","11111111","11111111","11111111","11111111"]}]};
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

/* ================================================================ Béatrice
   Same engine as Rosy, Céleste and Isolde (bones -> skinned meshes -> pendulum physics -> pose params -> idle + additive clips -> FX).
   The knight: a long sword on her shoulder, a heavy cape, a short bob. She speaks with the blade.
   Coordinates are the PSD's own pixels (2600 x 3000).

   How she moves, in layers:
   1. materials: every chain is tuned for what it is (heavy wool, light short hair, a steel plate on a strap, a pouch); the limits
      are wide and guarded by soft stops, so nothing stops dead; her armour does not wobble; what hangs keeps hanging plumb when
      she leans (applyPose);
   2. idle: a breath that lifts her pauldrons, a weight shift on planted feet with hips and shoulders tilting against each other,
      a gaze that moves with a blink and a head that arrives and settles, fingers that drum on her hip, a blade that shifts on
      her shoulder when her weight does;
   3. clips: a coil, the hit (hips, chest, arm, wrist, each a little later), a settle; held poses are flat on purpose and stay
      alive through the sustain layer in stepIdle, so a loop has no seam;
   4. light: all of it belongs to the blade and all of it sits behind her: the smear of a cut, a glow along the steel with tongues
      of light running guard to tip, a glint on the edge, a flare at the tip, thin sparks shed from the edge that fall and die. */

/* ---------------------------------------------------------------- pose parameters */
const PNAMES = ['tap', 'rootX', 'rootY', 'rootR', 'hipR', 'waistR', 'chestR', 'chestY', 'neckR', 'headR', 'headX', 'headY', 'turnX', 'turnY',
  'armL', 'elbowL', 'wristL', 'armR', 'elbowR', 'wristR', 'sword', 'front',
  'blink', 'brow', 'mouth', 'aura', 'smear', 'surge', 'lift', 'windAdd', 'dim', 'flash', 'shake', 'tremble'];
const P = {}; for (const n of PNAMES) P[n] = 0;
// overlapping action: hips, chest, head; the sword arm goes shoulder, elbow, wrist (steel does not trail far: the delays are short)
const DELAY = { waistR: .03, chestR: .05, chestY: .05, neckR: .08, headR: .1, headX: .09, headY: .09, turnX: .09, turnY: .09,
  armL: .05, elbowL: .09, wristL: .13, elbowR: .03, wristR: .06, sword: .08, brow: .08, mouth: .1 };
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
  for (const p in tracks) { const tr = tracks[p], last = tr[tr.length - 1]; if (last[1] !== 0) tr.push([Math.max(def.dur, last[0] + 0.3), 0, 'io']); }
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
// the sword's angle wraps: a full turn and none look the same, so an interrupted cut never unwinds a whole turn backwards
const wrapSword = () => { lastOut.sword = Math.atan2(Math.sin(lastOut.sword), Math.cos(lastOut.sword)); };
function play(name, from) {
  const c = ACT[name]; if (!c) return false;
  if (cur) { wrapSword(); for (const n of PNAMES) { resid[n] = lastOut[n]; residV[n] = lastV[n]; } resid.front = 0; residAge = 0; }   // the interrupted pose, and its momentum, melt away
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
    if (curT > cur.dur + 0.35) { cur = null; idle.nextGest = T + rr(3, 4); if (onState) onState(null); }   // 3 to 4 s of nothing, then a bit of personality
  }
  /* the interrupted pose settles like a damped spring that keeps its momentum */
  if (residAge < 0.7) { residAge += dt; const w = 11, t = residAge, e = Math.exp(-w * t);
    for (const n of PNAMES) clipOut[n] += (resid[n] + (residV[n] + w * resid[n]) * t) * e; }
  if (dt > 0) for (const n of PNAMES) lastV[n] = lastV[n] + ((clipOut[n] - lastOut[n]) / dt - lastV[n]) * 0.5;
  for (const n of PNAMES) lastOut[n] = clipOut[n];
}

/* ---------------------------------------------------------------- springs: the click jiggle */
const spr = (f, z) => ({ x: 0, v: 0, k: (TAU * f) * (TAU * f), c: 2 * z * TAU * f });
const SP = { bob: spr(2.1, .22), tilt: spr(2.6, .2), squash: spr(3.4, .18), look: spr(1.8, .24) };
const soft = (x, m) => m * Math.tanh(x / m);
function stepSpr(s, dt) { s.v += (-s.k * s.x - s.c * s.v) * dt; s.x += s.v * dt; }
function kick(amp) {
  amp = amp == null ? 1 : amp; const side = rnd() < 0.5 ? -1 : 1;
  for (const b of bones) { const ph = b.phys; if (!ph || !ph.init) continue; const nm = b.name;
    /* the cape is one heavy cloth: a push takes it one way as a whole, more toward the hem, never one fold against the next */
    if (nm[0] === 'c' && (nm[1] === 'b' || nm[1] === 'f')) { const i = +nm[nm.length - 1]; ph.vx = soft(ph.vx + side * (120 + 110 * i) * amp, 520); ph.vy = soft(ph.vy - 50 * amp, 300); continue; }
    if (ph.type === 'blob') { const d = ph.vy > 40 ? 1 : ph.vy < -40 ? -1 : 1; ph.vy = soft(ph.vy + d * 70 * amp, 160); ph.vx = soft(ph.vx + rr(-20, 20) * amp, 60); continue; }   // a breastplate: it takes the knock, it does not wobble
    const am = amp * (nm === 'ts1' ? 0 : 1), d = Math.abs(ph.vx) > 30 ? Math.sign(ph.vx) : (rnd() < 0.5 ? -1 : 1); ph.vx = soft(ph.vx + d * rr(120, 260) * am, 620); ph.vy = soft(ph.vy + rr(-200, 60) * am, 420); }
  const pump = (s, base, m) => { const d = Math.abs(s.v) > m * 0.08 ? Math.sign(s.v) : base; s.v = soft(s.v + d * m * 0.42 * amp, m); };
  pump(SP.bob, -1, 600); pump(SP.tilt, rnd() < 0.5 ? -1 : 1, 9); pump(SP.squash, 1, 30); pump(SP.look, 1, 3.6);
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
const idle = { on: true, gest: true, nextGest: 9, lastG: null,
  ws: 0, wx: 0, wv: 0, nextShift: 3,                    // which leg carries her
  gx: 0, hx: 0, hv: 0, nextLook: 2,                     // where she looks, and her head catching up
  nextBlink: 2, blinkT: -1, dbl: false,
  bp: 0, brS: 0, bd: 1,                                 // the breath: its phase, what the shoulders feel of it, its depth
  shineT: -1, nextShine: 3, tapT: -1, taps: 0, nextTap: 6, tap: 0 };
const GESTS = ['glance', 'shoulder', 'flick', 'smirk', 'roll', 'pouch'];
let lastAct = 0;
function blinkCurve(t) { return t < 0 ? 0 : t < 0.06 ? E.sine(t / 0.06) : t < 0.1 ? 1 : t < 0.24 ? 1 - E.sine((t - 0.1) / 0.14) : 0; }
/* one breath over u = 0..1: in a little faster than out; -1 empty, 1 full, and no corner anywhere */
function breath(u) { u -= Math.floor(u); const w = u < 0.42 ? u / 0.84 : 0.5 + (u - 0.42) / 1.16, s = Math.sin(Math.PI * w); return 2 * s * s - 1; }
const n2 = (a, b, ph) => 0.6 * Math.sin(T * a + ph) + 0.4 * Math.sin(T * b + ph * 2.3);   // two slow waves: a drift that never looks like a loop
function stepIdle(dt) {
  const calm = idle.on && !cur;
  if (calm && idle.gest && T > idle.nextGest) { let g; do g = GESTS[(rnd() * GESTS.length) | 0]; while (g === idle.lastG && GESTS.length > 1); idle.lastG = g; play(g); }
  /* where her attention drifts: the board on her left, the player, a little off to the side. Eyes first: she often blinks as her
     gaze leaves; then the head follows on a spring, arrives a hair too far and settles */
  if (idle.on && T > idle.nextLook) { const r = rnd(), g0 = idle.gx; idle.gx = r < 0.5 ? rr(-0.8, -0.3) : r < 0.8 ? rr(-0.15, 0.15) : rr(0.15, 0.4); idle.nextLook = T + rr(3.2, 7.5);
    if (Math.abs(idle.gx - g0) > 0.3 && idle.blinkT < 0 && rnd() < 0.75) { idle.blinkT = 0; idle.dbl = false; idle.nextBlink = T + rr(2.4, 6); } }
  { const w = 4.6, z = 0.62; idle.hv += (w * w * (idle.gx - idle.hx) - 2 * z * w * idle.hv) * dt; idle.hx += idle.hv * dt; }   // she turns her head a little sharper than the seer does
  if (idle.on && T > idle.nextBlink) { idle.blinkT = 0; idle.dbl = rnd() < 0.16; idle.nextBlink = T + rr(2.4, 6); }
  let bl = 0; if (idle.blinkT >= 0) { idle.blinkT += dt; bl = blinkCurve(idle.blinkT); if (idle.dbl) bl = Math.max(bl, blinkCurve(idle.blinkT - 0.28)); if (idle.blinkT > 0.7) idle.blinkT = -1; }
  // the air of the room: a soft current always, a draught now and then
  if (T > wind.next) { wind.gustT = 0; wind.gustDur = rr(1.4, 2.6); wind.gustAmp = rr(0.5, 1.0) * (rnd() < 0.3 ? -0.7 : 1); wind.next = T + rr(3.5, 7.5); }
  if (wind.gustT >= 0) { wind.gustT += dt; const u = wind.gustT / wind.gustDur; wind.gust = u < 1 ? wind.gustAmp * Math.pow(Math.sin(u * Math.PI), 2) : 0; if (u >= 1) wind.gustT = -1; }
  // the fingers of the hand on her hip drum now and then: two to four taps, when nothing else is going on
  if (calm && T > idle.nextTap) { idle.tapT = 0; idle.taps = 2 + ((rnd() * 3) | 0); idle.nextTap = T + rr(7, 14); }
  let tp = 0; if (idle.tapT >= 0) { idle.tapT += dt; const u = idle.tapT / 0.17, k = Math.floor(u); if (k >= idle.taps) idle.tapT = -1; else { const s = Math.sin(Math.PI * (u - k)); tp = s * s * (1 - 0.12 * k); } }
  idle.tap = tp;
  if (idle.on && T > idle.nextShine) { idle.shineT = 0; idle.nextShine = T + rr(5, 9); }
  if (idle.shineT >= 0) { idle.shineT += dt; if (idle.shineT > 1.1) idle.shineT = -1; }
  for (const k in SP) stepSpr(SP[k], dt);
  /* weight shift: every few seconds she moves her weight to the other leg. Her feet stay where they are: the legs lean over them
     (rootX with rootR), the hip she stands on rises and juts out (hipR against the lean), her waist leans back over her feet and
     her shoulders tilt the other way (an S through her spine, not a slide of the whole figure), and her head stays level.
     It rides a spring with a small overshoot and dips a little on the way, so the cape, the pouch and the tasset get a push */
  if (calm && T > idle.nextShift) { idle.ws = idle.ws > 0 ? -0.8 : 1; idle.nextShift = T + rr(5, 10); }
  { const w = 2.4, z = .6; idle.wv += (w * w * ((idle.ws || 0) - idle.wx) - 2 * z * w * idle.wv) * dt; idle.wx += idle.wv * dt; }
  const c = clipOut, wx = idle.wx, wv = idle.wv, hx = idle.hx, hv = idle.hv, dip = 8 * Math.pow(Math.min(1, Math.abs(wv) / 2), 1.5);
  /* sustain: while a big win is held the keyed pose stands still and this keeps her alive: she rises and settles slowly, the raised
     arm drifts (shoulder, elbow and wrist each a beat later), the blade hums with its power, her breath is deeper and faster.
     It runs on the rig's own clock, so the clip can loop under it without a seam */
  const sg = cl(c.surge, 0, 1.6), s1 = sg * Math.sin(T * 1.7), s2 = sg * Math.sin(T * 1.7 - 1.1), s3 = sg * Math.sin(T * 1.7 - 2.1);
  idle.bd = 1 + 0.5 * Math.min(1, sg); idle.bp += dt / lerp(4.4, 2.9, Math.min(1, sg));
  const br = breath(idle.bp) * idle.bd, brS = breath(idle.bp - 0.07) * idle.bd; idle.brS = brS;
  const sw = Math.sin(T * 0.31), a = T * 0.5, tr = c.tremble;
  P.rootX = c.rootX + 6 * sw + 26 * wx; P.rootY = c.rootY - 2 * br + dip + soft(SP.bob.x, 50) - 4 * s1; P.rootR = c.rootR + 0.003 * Math.sin(T * 0.31 + 0.4) + 0.015 * wx;
  P.hipR = c.hipR - 0.007 * sw - 0.039 * wx; P.waistR = c.waistR + 0.004 * sw + 0.005 * Math.sin(a - 0.6) - 0.016 * wx + 0.003 * s2;
  P.chestR = c.chestR + 0.003 * sw + 0.006 * Math.sin(a - 1.1) - 0.006 * hx + 0.058 * wx + 0.003 * brS + 0.006 * s2;
  P.chestY = c.chestY - 11 * br; P.neckR = c.neckR + 0.006 * Math.sin(a - 1.6) + 0.006 * hx - 0.011 * wx;
  P.headR = c.headR + 0.012 * Math.sin(a - 2.0) + 0.007 * Math.sin(T * 0.23 + 1.7) + 0.025 * hx - 0.012 * hv - 0.007 * wx - 0.008 * wv + soft(SP.tilt.x, 1.1) * 0.1 + tr * 0.004 * Math.sin(T * 33) + 0.008 * s3;
  P.headX = c.headX; P.headY = c.headY;
  // the head travels on a shallow arc when it turns (a small dip on the way), not on a rail
  P.turnX = c.turnX + 0.45 * hx; P.turnY = c.turnY + 0.05 * Math.sin(T * 0.5) + soft(SP.look.x, 0.35) + 0.07 * Math.min(1, Math.abs(hv) / 1.5);
  // the hand on her hip: the elbow opens a little as she breathes in and follows her weight
  P.armL = c.armL - 0.012 * brS + 0.02 * wx; P.elbowL = c.elbowL + 0.01 * brS - 0.012 * wx; P.wristL = c.wristL + 0.008 * n2(0.5, 0.31, 1.1);
  /* the sword arm rides her breath; the blade is heavy and rests on her shoulder: it tips a little when her weight moves and
     takes a moment to lie still again. The -0.2 keeps it a little steeper than drawn, so its tip clears the board */
  P.armR = c.armR + 0.012 * brS + 0.005 * n2(0.7, 0.41, 0) + 0.01 * wx + 0.014 * s1; P.elbowR = c.elbowR - 0.009 * brS + 0.02 * s2;
  P.wristR = c.wristR - 0.2 + 0.008 * n2(0.6, 0.37, 1) - 0.014 * wv + 0.022 * s3;
  P.sword = c.sword + 0.004 * n2(0.9, 0.53, 2.2) + sg * 0.005 * Math.sin(T * 31); P.front = c.front;
  P.blink = cl(c.blink + bl, 0, 1); P.tap = cl(c.tap + idle.tap, 0, 1.2); P.brow = c.brow; P.mouth = c.mouth;
  P.aura = c.aura; P.smear = c.smear; P.surge = sg; P.lift = c.lift; P.windAdd = c.windAdd + 0.35 * sg * (0.5 + 0.5 * Math.sin(T * 2.3));
  P.dim = c.dim; P.flash = c.flash; P.shake = c.shake; P.tremble = tr;
}

/* ---------------------------------------------------------------- pose -> bones */
const nz = (a, b, ph) => Math.sin(T * a + ph) + 0.6 * Math.sin(T * b + ph * 1.7);
const W8 = [0.4, 0.9, 1.4];   // the lower the fold of the cape, the more a wind takes it
function applyPose() {
  const p = P;
  B.root.tx = p.rootX; B.root.ty = p.rootY; B.root.rot = p.rootR;
  { const q = soft(SP.squash.x, 1.6) * 0.014; B.root.sy = 1 - q; B.root.sx = 1 + q * 0.6; }
  B.hips.rot = p.hipR; B.waist.rot = p.waistR;
  // her breath lifts the breastplate and the pauldrons; steel does not swell, so the plate itself hardly stretches
  B.chest.rot = p.chestR; B.chest.ty = p.chestY * 0.4; B.chest.sy = 1 - p.chestY * 0.0006; B.chest.sx = 1 - p.chestY * 0.0002;
  B.neck.rot = p.neckR; B.neck.sx = 1 / B.chest.sx; B.neck.sy = 1 / B.chest.sy;
  B.head.rot = p.headR; B.head.tx = p.headX; B.head.ty = p.headY + p.turnY * 8 + 1.2 * idle.brS;
  B.shoulderL.ty = -2.5 * idle.brS; B.shoulderR.ty = -2.5 * idle.brS;
  // fake turn: the layers of the head slide at different speeds
  B.feat.tx = p.turnX * 14; B.feat.ty = p.turnY * 10; B.hairF.tx = p.turnX * 8; B.hairF.ty = p.turnY * 6; B.hairB.tx = -p.turnX * 10; B.hairB.ty = -p.turnY * 6;
  const bk = 1 - 0.3 * ss(0, 0.55, p.blink); B.eyeA.sy = bk; B.eyeB.sy = bk; B.brow.ty = -p.brow * 14 + p.blink * 5;   // the lids start to come down, then the closed drawing takes over
  B.mouthB.sy = 1 + p.mouth * 0.35; B.mouthB.sx = 1 - p.mouth * 0.12;
  B.shoulderL.rot = p.armL; B.forearmL.rot = p.elbowL; B.handL.rot = p.wristL; B.fingersB.rot = -0.16 * p.tap; B.fingersB.ty = -6 * p.tap;
  B.shoulderR.rot = p.armR; B.forearmR.rot = p.elbowR; B.handR.rot = p.wristR; B.sword.rot = p.sword;
  // the side locks sit a little closer to her cheeks than drawn
  B.hl0.rot = -0.07; B.hl1.rot = -0.03; B.hr0.rot = 0.06; B.hr1.rot = 0.03;
  /* gravity: what hangs keeps hanging when she leans. The cape hangs from her shoulders, the tasset and the pouch from her belt:
     each is turned back by most of what its parent has turned (the pendulums then add the lag and the swing).
     A big win's wind takes the cape on top of that: its tails swing out and up, the hem fluttering most */
  const cw = p.rootR + p.hipR + p.waistR + p.chestR, pw = p.rootR + p.hipR, lf = cl(p.lift, 0, 2), g = -0.8 * cw;
  B.cb10.rot = g + lf * W8[0] * (0.26 + 0.1 * nz(5.1, 9.3, 0)); B.cb11.rot = lf * W8[1] * (0.26 + 0.1 * nz(5.1, 9.3, 1.3)); B.cb12.rot = lf * W8[2] * (0.26 + 0.11 * nz(5.1, 9.3, 2.6));
  B.cb20.rot = g + lf * W8[0] * (0.2 + 0.1 * nz(6.2, 10.7, 2)); B.cb21.rot = lf * W8[1] * (0.2 + 0.11 * nz(6.2, 10.7, 3)); B.cb22.rot = lf * W8[2] * (0.2 + 0.12 * nz(6.2, 10.7, 4));
  B.cb30.rot = g - lf * W8[0] * (0.18 + 0.1 * nz(5.7, 11.9, 4)); B.cb31.rot = -lf * W8[1] * (0.18 + 0.11 * nz(5.7, 11.9, 4.8)); B.cb32.rot = -lf * W8[2] * (0.18 + 0.12 * nz(5.7, 11.9, 5.6));
  B.cf0.rot = g - lf * W8[0] * (0.2 + 0.1 * nz(4.6, 8.8, 6)); B.cf1.rot = -lf * W8[1] * (0.2 + 0.11 * nz(4.6, 8.8, 7.1)); B.cf2.rot = -lf * W8[2] * (0.2 + 0.12 * nz(4.6, 8.8, 8.2));
  B.ts0.rot = -0.6 * pw; B.bg0.rot = -0.85 * pw;
}

/* ---------------------------------------------------------------- her light
   All of it belongs to the blade, and all of it lives in fxBack: the deepest layer, behind her cape, her head and the board.
   Thirty-odd pieces, made once at boot; nothing is created or allocated while she plays. */
const tmpM = new PIXI.Matrix(); let shineC, shineBand, app, cvB = null, rB = null, stageB = null, worldB = null, charB = null, world, charC, fxBack, fxFront, bgSpr, dimG, flashG,
  texSmear, smearMesh, ghostA, ghostB, shadeS, haloS, coreS, flareH, flareC;
const VIEW = { x: 0, y: 100, w: 2600, h: 2780 };   // ~120 px of her shins stay below the frame, so she can rise without the cut showing
let vk = 1, vox = 0, voy = 0;
/* light that is really light: her canvases are transparent and sit over the room, so PixiJS's own 'add' (which adds alpha as well as
   colour) reaches the screen as a tinted veil, and a blue or violet veil over a bright wall reads darker, not brighter. This
   blend adds colour and leaves alpha alone; on the page that is true additive light, with no CSS blend mode and no extra pass.
   If the renderer's blend table is not where this PixiJS keeps it, the plain 'add' is used and nothing breaks. */
let LIGHT = 'add';
function lightBlend(r) { try { const m = r && r.state && r.state.blendModesMap, gl = r && r.gl; if (!m || !gl) return false; m.light = [gl.ONE, gl.ONE, gl.ZERO, gl.ONE]; return true; } catch (e) { return false; } }
function mkCanvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return PIXI.Texture.from(c); }
/* the blade in world space, read off the sword bone (one shared pair of numbers: copy it before asking again) */
const HILT = [1660, 430], TIP = [370, 1430], GUARD = [1505, 548], BLADE_A = Math.atan2(TIP[1] - GUARD[1], TIP[0] - GUARD[0]), bpt = [0, 0];
function bladePt(t) { const w = B.sword.s, x = lerp(GUARD[0], TIP[0], t), y = lerp(GUARD[1], TIP[1], t); bpt[0] = w[0] * x + w[2] * y + w[4]; bpt[1] = w[1] * x + w[3] * y + w[5]; return bpt; }
function bladeAng() { const w = B.sword.s; return Math.atan2(w[1], w[0]) + BLADE_A; }
/* the smear of a cut: a ribbon between where the tip and the middle of the blade have been over the last instant, painted with a
   speed-blur texture (a hot edge on the cutting side, streaks that break up toward the tail). The blade's last positions are
   kept in a small ring and filled in along the swing, so even a cut that takes a few frames draws a smooth crescent */
const SMN = 48, SMH = 32, SM_LIFE = 0.16, smT = new Float32Array(SMH), smX = new Float32Array(SMH), smY = new Float32Array(SMH), smA = new Float32Array(SMH), smK = new Float32Array(SMH), smOn = new Uint8Array(SMH),
  pX = new Float32Array(SMN), pY = new Float32Array(SMN), pA = new Float32Array(SMN), pK = new Float32Array(SMN), pAge = new Float32Array(SMN);
let smHead = 0, smCount = 0, smPos = null, smUv = null;
function stepSmear() {
  const w = B.sword.s; smHead = (smHead + SMH - 1) % SMH; smT[smHead] = T; smX[smHead] = w[0] * HILT[0] + w[2] * HILT[1] + w[4]; smY[smHead] = w[1] * HILT[0] + w[3] * HILT[1] + w[5];
  smA[smHead] = Math.atan2(w[1], w[0]); smK[smHead] = Math.hypot(w[0], w[1]); smOn[smHead] = P.smear > 0.02 ? 1 : 0; if (smCount < SMH) smCount++;
  while (smCount > 2 && T - smT[(smHead + smCount - 1) % SMH] > SM_LIFE) smCount--;
  let any = false; for (let i = 0; i < smCount; i++) if (smOn[(smHead + i) % SMH]) { any = true; break; }
  smearMesh.visible = any && smCount > 1; if (!smearMesh.visible) { ghostA.visible = ghostB.visible = false; return; }
  let n = 0;   // walk the ring from now into the past, splitting each step along the arc
  for (let i = 0; i < smCount - 1 && n < SMN; i++) { const a = (smHead + i) % SMH, b = (smHead + i + 1) % SMH; let da = smA[b] - smA[a]; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU;
    const sub = Math.max(1, Math.min(8, Math.ceil(Math.abs(da) / 0.06)));
    for (let s = 0; s < sub && n < SMN; s++) { const u = s / sub; pX[n] = lerp(smX[a], smX[b], u); pY[n] = lerp(smY[a], smY[b], u); pA[n] = smA[a] + da * u; pK[n] = lerp(smK[a], smK[b], u); pAge[n] = cl((T - lerp(smT[a], smT[b], u)) / SM_LIFE, 0, 1); n++; } }
  const v = smPos.data, uv = smUv.data, tx = (TIP[0] - HILT[0]) * 1.04, ty = (TIP[1] - HILT[1]) * 1.04;
  for (let i = 0; i < SMN; i++) { const j = Math.min(i, n - 1), c = Math.cos(pA[j]) * pK[j], s = Math.sin(pA[j]) * pK[j], mt = 0.3 + 0.6 * pAge[j] * pAge[j],   // the crescent tapers toward its tail
      mx = lerp(GUARD[0], TIP[0], mt) - HILT[0], my = lerp(GUARD[1], TIP[1], mt) - HILT[1], u = i < n ? pAge[j] : 1;
    v[i * 4] = pX[j] + c * tx - s * ty; v[i * 4 + 1] = pY[j] + s * tx + c * ty; v[i * 4 + 2] = pX[j] + c * mx - s * my; v[i * 4 + 3] = pY[j] + s * mx + c * my;
    uv[i * 4] = u; uv[i * 4 + 1] = 0; uv[i * 4 + 2] = u; uv[i * 4 + 3] = 1; }
  smPos.update(); smUv.update(); smearMesh.alpha = cl(P.smear, 0, 1) * 0.85;
  // two ghosts of the blade a moment behind it: the motion blur on the steel itself (the real blade, turned about the hilt to where it was)
  { const on = P.smear > 0.05; ghostA.visible = on && n > 2; ghostB.visible = on && n > 5;
    if (ghostA.visible) { ghostA.position.set(pX[2], pY[2]); ghostA.rotation = pA[2]; ghostA.scale.set(pK[2]); ghostA.alpha = 0.32 * cl(P.smear, 0, 1); }
    if (ghostB.visible) { ghostB.position.set(pX[5], pY[5]); ghostB.rotation = pA[5]; ghostB.scale.set(pK[5]); ghostB.alpha = 0.16 * cl(P.smear, 0, 1); } }
}
/* sparks: thin streaks of light shed from the cutting edge. They leave with a share of the blade's own speed, fall, thin out and are
   gone in under half a second. A few drip off the edge while the blade burns; a cut throws a spray of them along its arc */
const EMB = [], TINT = [0xffffff, 0xd8ecff, 0xa9d4ff, 0xcfe6ff];
let embAcc = 0, pgx = 0, pgy = 0, ptx = 0, pty = 0, vgx = 0, vgy = 0, vtx = 0, vty = 0, bladeInit = false;
function ember(u, k) {
  let q = null; for (let i = 0; i < EMB.length; i++) if (EMB[i].life <= 0) { q = EMB[i]; break; } if (!q) return;
  const p = bladePt(u), ang = bladeAng(), sd = rnd() < 0.5 ? -1 : 1, out = rr(40, 170) * sd, al = rr(-70, 70), nx = -Math.sin(ang), ny = Math.cos(ang), ax = Math.cos(ang), ay = Math.sin(ang);
  q.x = p[0] + nx * sd * 8; q.y = p[1] + ny * sd * 8; q.vx = lerp(vgx, vtx, u) * 0.4 + nx * out + ax * al; q.vy = lerp(vgy, vty, u) * 0.4 + ny * out + ay * al - 60;
  q.max = q.life = rr(0.3, 0.55); q.k = (k || 1) * rr(0.9, 1.7); q.s.tint = TINT[(rnd() * 4) | 0]; q.s.visible = true;
}
function shed(n, u0) { for (let i = 0; i < n; i++) ember(rr(u0 == null ? 0.15 : u0, 1), 1); }
function stepFx(dt) {
  // how fast each end of the blade is moving (what a spark inherits)
  { const g = bladePt(0), gx = g[0], gy = g[1], t = bladePt(1), tx = t[0], ty = t[1]; if (bladeInit && dt > 0) { vgx = (gx - pgx) / dt; vgy = (gy - pgy) / dt; vtx = (tx - ptx) / dt; vty = (ty - pty) / dt; } pgx = gx; pgy = gy; ptx = tx; pty = ty; bladeInit = true; }
  const au = cl(P.aura, 0, 3), sm = cl(P.smear, 0, 1);
  embAcc += dt * ((au > 0.25 ? 3 + 4.5 * Math.min(au, 2.6) : 0) + 110 * sm); while (embAcc > 1) { embAcc--; ember(sm > 0.1 ? rr(0.35, 1) : rr(0.08, 0.95), 1); }
  for (let i = 0; i < EMB.length; i++) { const q = EMB[i]; if (q.life <= 0) continue; q.life -= dt; if (q.life <= 0) { q.s.visible = false; continue; }
    const f = q.life / q.max, d = 1 - 1.3 * dt; q.vy += 1300 * dt; q.vx *= d; q.vy *= d; q.x += q.vx * dt; q.y += q.vy * dt;
    const sp = Math.hypot(q.vx, q.vy); q.s.position.set(q.x, q.y); q.s.rotation = Math.atan2(q.vy, q.vx); q.s.scale.set(q.k * (0.55 + Math.min(1.7, sp * 0.0016)), q.k * (0.3 + 0.7 * f));   /* it stretches with its speed, up to a point: it stays a spark, not a scratch across the screen */ q.s.alpha = Math.pow(f, 0.7) * (f > 0.85 ? (1 - f) / 0.15 : 1); }
}
/* a glint that runs the cutting edge from the guard to the tip: a thin lens of light, there for a third of a second */
const glints = [];
function run(life, k) { let q = null; for (let i = 0; i < glints.length; i++) if (!glints[i].on) { q = glints[i]; break; } if (!q) return; q.on = true; q.t0 = T; q.life = life || 0.34; q.k = k || 1; q.s.visible = true; }
/* the flare when the blade arrives: a thin streak of light across the steel just above the guard, like a lens catching it (the tip
   of a raised blade is above the top of the screen, the guard never is); it is widest at once, then narrows to a line and fades */
let flT = -1, flK = 1;
function flare(k) { flT = 0; flK = k || 1; }
const LICK = [];
function drawLight(dt) {
  const au = cl(P.aura, 0, 3), on = au > 0.01, ang = bladeAng(), nx = -Math.sin(ang), ny = Math.cos(ang);
  shadeS.visible = haloS.visible = coreS.visible = on;
  /* the aura: a soft glow along the steel with a bright line at its heart, and three tongues of light that keep running from the
     guard to the tip, each one fading in, stretching and thinning out as it goes. All of it grows with the win */
  if (on) { const m = bladePt(0.42), mx = m[0], my = m[1], a1 = cl(au, 0, 1.2);
    // under the light, a deep blue shadow of the same shape: light needs dark around it to read on the bright wall of the room
    shadeS.position.set(mx, my); shadeS.rotation = ang; shadeS.scale.set((1900 / 256) * (1 + 0.05 * au), (260 + 250 * au) / 256); shadeS.alpha = a1 * 0.24;
    haloS.position.set(mx, my); haloS.rotation = ang; haloS.scale.set((1760 / 256) * (1 + 0.05 * au), ((170 + 230 * au) / 256) * (0.93 + 0.07 * Math.sin(T * 9))); haloS.alpha = a1 * 0.9 * (0.88 + 0.12 * Math.sin(T * 13));
    coreS.position.set(mx, my); coreS.rotation = ang; coreS.scale.set(1560 / 256, ((70 + 70 * au) / 256) * (0.9 + 0.1 * Math.sin(T * 11 + 1))); coreS.alpha = Math.min(1, a1); }
  for (let i = 0; i < LICK.length; i++) { const s = LICK[i]; s.visible = on; if (!on) continue;
    const ph = (T * (0.5 + 0.14 * Math.min(au, 2)) + i / LICK.length) % 1, f = Math.sin(Math.PI * ph), p = bladePt(0.05 + 0.86 * ph), sd = i % 2 ? 1 : -1, off = sd * (12 + 9 * Math.min(au, 2.5));
    s.position.set(p[0] + nx * off, p[1] + ny * off); s.rotation = ang; s.scale.set(((430 + 150 * au) / 256) * (0.55 + 0.75 * ph), sd * ((74 + 44 * au) / 64) * (0.35 + 0.65 * f)); s.alpha = Math.min(1, cl(au, 0, 1.2) * Math.pow(f, 1.1)); }
  for (let i = 0; i < glints.length; i++) { const q = glints[i]; if (!q.on) continue; const u = (T - q.t0) / q.life; if (u >= 1 || u < 0) { q.on = false; q.s.visible = false; continue; }
    const f = Math.sin(Math.PI * u), p = bladePt(0.03 + 0.94 * E.io(u)); q.s.position.set(p[0], p[1]); q.s.rotation = ang; q.s.scale.set(q.kx * q.k * (0.5 + 1.1 * f), q.ky * q.k * (0.5 + 0.5 * f)); q.s.alpha = Math.pow(f, 0.8); }
  if (flT >= 0) { flT += dt; const u = flT / 0.6; if (u >= 1) { flT = -1; flareH.visible = flareC.visible = false; }
    else { const p = bladePt(0.07), g = E.hit(Math.min(1, u / 0.18)), d = Math.pow(1 - u, 1.4); flareH.visible = flareC.visible = true;
      flareH.position.set(p[0], p[1]); flareH.rotation = 0; flareH.scale.set(flareH.kx * flK * (0.25 + 0.75 * g) * (0.7 + 0.3 * d), flareH.ky * flK * (0.3 + 0.7 * d)); flareH.alpha = d * g;
      flareC.position.set(p[0], p[1]); flareC.rotation = ang; flareC.scale.set(flareC.kx * flK * (0.6 + 0.4 * g), flareC.ky * flK * (0.4 + 0.6 * d)); flareC.alpha = d * g * 0.9; } }
}
const FX = { run, shed, flare, jiggle: (a) => kick(a) };

/* ---------------------------------------------------------------- render */
function layout() {
  const cw = app.screen.width, ch = app.screen.height; vk = FIXK || Math.min(cw / VIEW.w, ch / VIEW.h);
  vox = cw / 2 - (VIEW.x + VIEW.w / 2) * vk; voy = ch - (VIEW.y + VIEW.h) * vk;
  bgSpr.width = cw; bgSpr.height = ch; shadeLayout();
}
let lastDraw = 0; const EYE_OPEN = ['eyeLow', 'eyeWhite', 'pupil', 'eyeLine'];
function render() {
  applyPose(); updateSkeleton(0);
  { const shut = P.blink > 0.55; for (let i = 0; i < EYE_OPEN.length; i++) parts[EYE_OPEN[i]].mesh.visible = !shut; parts.eyeClosed.mesh.visible = shut; }
  for (const p of partList) skin(p);
  const sh = P.shake; world.scale.set(vk); world.position.set(vox + (sh ? Math.sin(T * 91) * sh * 18 * vk : 0), voy + (sh ? Math.cos(T * 77) * sh * 22 * vk : 0));
  { const dt = Math.max(0, Math.min(0.1, T - lastDraw)); lastDraw = T; drawLight(dt); }
  if (worldB) { worldB.scale.copyFrom(world.scale); worldB.position.copyFrom(world.position);
    if (rB.screen.width !== app.screen.width || rB.screen.height !== app.screen.height) rB.resize(app.screen.width, app.screen.height); rB.render({ container: stageB, clear: true, clearColor: [0, 0, 0, 0] }); }
  // now and then a band of light crosses her breastplate
  { const sh = idle.shineT >= 0 ? idle.shineT / 1.1 : -1, w = B.chest.s; shineC.visible = sh >= 0 && sh <= 1; if (shineC.visible) { tmpM.set(w[0], w[1], w[2], w[3], w[4], w[5]); shineC.setFromMatrix(tmpM);
    const d = parts.chest.d; shineBand.position.set(d.x - 200 + (d.w + 400) * E.io(sh), d.y + d.h / 2); } }
  dimG.visible = flashG.visible = !BOXED; dimG.alpha = BOXED ? 0 : P.dim * 0.6; flashG.alpha = BOXED ? 0 : cl(P.flash, 0, 1) * 0.18;
  if (onFrame) onFrame(P.dim, cl(P.flash, 0, 1));
}
/* a soft, slightly cool shade toward her legs, so she sits in the room's light: it lives in the outline's own shader (no extra pass),
   is fixed to the canvas, starts at her hips (y, in the drawing's pixels) and reaches k at the bottom edge. set('shade', k) changes it; 0 turns it off */
const SHADE = { y: 1800, k: 0.3, u: new Float32Array([2, 1, 0, 0]) };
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
  return new PIXI.Filter({ glProgram: PIXI.GlProgram.from({ vertex, fragment, name: 'beatrice-outline' }), padding: Math.ceil(th) + 2,
    resources: { outlineUniforms: { uColor: { value: new Float32Array([(hex >> 16 & 255) / 255, (hex >> 8 & 255) / 255, (hex & 255) / 255]), type: 'vec3<f32>' }, uThick: { value: th, type: 'f32' }, uShade: { value: SHADE.u, type: 'vec4<f32>' } } } });
}
let auto = true, last = 0, speed = 1, BOXED = false, onFrame = null, FIXK = 0;
function tick(dt) { T += dt; stepClip(dt); stepIdle(dt); applyPose(); cushion(dt); updateSkeleton(dt); stepFx(dt); stepSmear(); }


/* ---------------------------------------------------------------- skeleton (pivots read off the PSD)
   pend(frequency Hz, damping, limit rad, wind, lift): each chain is tuned for what it is made of. The limits are generous on
   purpose: a link that reaches its limit stops dead, which is what reads as stiff; damping and frequency are what hold a chain. */
function build() {
  bone('root', null, 1250, 1800);
  bone('hips', 'root', 1250, 1800, 1250, 1620);
  // the tasset on her thigh: a steel plate on a strap. It swings from the strap as one piece (the plate itself does not bend) and the air does nothing to it
  chain('ts', 'hips', [[770, 1880], [700, 2300], [650, 2720]], [pend(1.3, 0.2, 0.16, 60, 0.2), pend(5.0, 0.7, 0.04, 0)]);
  chain('bg', 'hips', [[1560, 1860], [1590, 2190]], [pend(1.3, 0.16, 0.24, 60, 0.3)]);   // the pouch on her belt: a small weight on a strap, it bounces when she moves
  bone('waist', 'hips', 1250, 1620, 1270, 1300);
  bone('chest', 'waist', 1270, 1300, 1320, 950);
  bone('bustL', 'chest', 1150, 1200, 1150, 1200, blob(3.0, 0.5, 3, 0.25));   // a breastplate: it does not wobble
  bone('bustR', 'chest', 1420, 1190, 1420, 1190, blob(3.1, 0.5, 3, 0.25));
  bone('neck', 'chest', 1320, 950, 1312, 870);
  bone('head', 'neck', 1312, 880, 1230, 480);
  bone('feat', 'head', 1250, 700, 1250, 700);
  bone('eyeA', 'feat', 1162, 778, 1162, 778);   // the eye on her right, smaller (the head is turned)
  bone('eyeB', 'feat', 1302, 690, 1302, 690);
  bone('brow', 'feat', 1200, 640, 1200, 640);
  bone('mouthB', 'feat', 1258, 832, 1258, 832);
  bone('hairF', 'head', 1250, 560, 1250, 560);
  bone('hairB', 'head', 1250, 560, 1250, 560);
  // her bob: short, light hair. It flutters in any draught and is still again quickly; the lock away from her face is the freest
  const HS = [pend(1.6, 0.3, 0.3, 900), pend(1.9, 0.26, 0.42, 1300)];
  const HF = [pend(2.0, 0.3, 0.2, 520), pend(2.4, 0.26, 0.3, 800)];   // the locks and bangs by her eyes: they flutter, but the wind never pins them across her face
  chain('hl', 'hairF', [[1000, 520], [945, 710], [930, 905]], HF);
  chain('hr', 'hairF', [[1530, 560], [1585, 745], [1605, 920]], HS);
  chain('ba', 'hairF', [[1120, 500], [1095, 680], [1095, 840]], HF);
  chain('bb', 'hairF', [[1280, 490], [1292, 660], [1300, 800]], HF);
  chain('ah', 'hairF', [[1165, 470], [1150, 420], [1120, 380]], [pend(2.4, 0.22, 0.6, 380, 0.6), pend(2.8, 0.2, 0.85, 520, 0.6)]);   // the little antenna on top: a spring
  chain('bk', 'hairB', [[1080, 620], [1040, 950]], [pend(1.6, 0.32, 0.2, 600)]);
  chain('bk2', 'hairB', [[1540, 640], [1575, 955]], [pend(1.6, 0.32, 0.2, 600)]);
  // the arm on her hip
  bone('shoulderL', 'chest', 1090, 1070, 790, 1420);
  bone('forearmL', 'shoulderL', 790, 1420, 900, 1740);
  bone('handL', 'forearmL', 900, 1740, 905, 1840);
  bone('fingersB', 'handL', 905, 1700, 900, 1830);   // her fingers drumming on her hip
  // the sword arm, and the sword in her fist
  bone('shoulderR', 'chest', 1520, 980, 1920, 700);
  bone('forearmR', 'shoulderR', 1920, 700, 1660, 440);
  bone('handR', 'forearmR', 1660, 440, 1620, 370);
  bone('sword', 'handR', HILT[0], HILT[1], TIP[0], TIP[1]);
  /* the cape: heavy wool, pinned at her shoulders. Slow, well damped (it lags behind her, swings once and settles), and free at the
     hem, where it folds. The front panel with the gold trim hangs on its own */
  const CP = [pend(0.8, 0.5, 0.16, 220, 0.5), pend(0.68, 0.46, 0.26, 420, 0.5), pend(0.58, 0.42, 0.38, 620, 0.5)];
  chain('cb1', 'chest', [[1430, 990], [1080, 1520], [580, 2110], [120, 2660]], CP);
  chain('cb2', 'chest', [[1540, 1000], [1360, 1700], [1010, 2400], [800, 2900]], CP);
  chain('cb3', 'chest', [[1650, 1000], [1710, 1700], [1820, 2300], [1960, 2860]], CP);
  chain('cf', 'chest', [[1690, 1010], [1860, 1700], [2010, 2300], [2150, 2900]], [pend(0.85, 0.5, 0.14, 180, 0.5), pend(0.72, 0.46, 0.24, 360, 0.5), pend(0.62, 0.42, 0.34, 540, 0.5)]);
}
const ch2 = (n, k) => { const o = []; for (let i = 0; i < k; i++) o.push(n + i); return o; };
// bottom rows stay with the root, so the cut at the bottom of the drawing never rises into view
const FLOOR = (x0, x1) => ['root', x0, 2990, x1, 2990, 2.2];
const BUSTS = [['bustL', 1150, 1200, 170, 0.9], ['bustR', 1420, 1190, 170, 0.9]];
const BIND = {
  backCape: { inf: [['chest', 1380, 990, 1700, 1010, 1.6]].concat(ch2('cb1', 3), ch2('cb2', 3), ch2('cb3', 3)), pow: 3 },
  blade: { inf: ['sword'], z: -1 }, handle: { inf: ['sword'] },
  backHair: { inf: [['head', 1100, 560, 1520, 560, 1.4], 'bk0', 'bk20'], pow: 3 },
  neck: { inf: [['neck', 1320, 950, 1312, 860], ['chest', 1300, 1000, 1360, 1000, 0.6]], pow: 3 },
  armL: { inf: [['chest', 1120, 1040, 1180, 1100, 1.2], 'shoulderL', ['forearmL', 790, 1420, 820, 1480, 0.5]], pow: 3 },
  forearmL: { inf: [['shoulderL', 830, 1360, 790, 1420, 0.6], 'forearmL', 'handL'], pow: 3 },
  fingersL: { inf: ['fingersB'] },
  clothes: { inf: [['neck', 1320, 900, 1320, 960], ['chest', 1270, 1300, 1320, 980], ['waist', 1250, 1620, 1270, 1320], ['hips', 1100, 1800, 1400, 1800]], pow: 3 },
  legs: { inf: [['hips', 900, 1800, 1600, 1800, 1.4], FLOOR(700, 1770)], pow: 2 },
  tasset: { inf: [['hips', 760, 1870, 860, 1880, 1.5]].concat(ch2('ts', 2)), pow: 3 },
  bag: { inf: [['hips', 1450, 1850, 1700, 1860, 1.4], 'bg0'], pow: 3 },
  chest: { inf: [['chest', 1270, 1300, 1320, 980], ['waist', 1100, 1600, 1450, 1600, 0.7]], pow: 3, blobs: BUSTS },
  frontCape: { inf: [['chest', 1640, 990, 1720, 1020, 1.6]].concat(ch2('cf', 3), ch2('cb1', 3)), pow: 3 },
  face: { inf: ['head'] }, mouth: { inf: ['mouthB'] },
  shadowBangs: { inf: [['head', 1100, 480, 1400, 480, 1.2], 'ba0', 'ba1', 'bb0', 'bb1'], pow: 3 },
  hair: { inf: [['hairF', 1000, 470, 1550, 470, 1.4]].concat(ch2('hl', 2), ch2('hr', 2), ch2('ah', 2)), pow: 3 },
  armR: { inf: [['chest', 1460, 980, 1560, 1040, 1.1], 'shoulderR', ['forearmR', 1920, 700, 1880, 660, 0.5]], pow: 3 },
  forearmR: { inf: [['shoulderR', 1860, 740, 1920, 700, 0.5], 'forearmR'], pow: 3 },
  fingersR: { inf: ['handR'] },
  bangs: { inf: [['hairF', 1060, 450, 1330, 450, 1.3]].concat(ch2('ba', 2), ch2('bb', 2)), pow: 3 },
  eyeLow: { inf: ['eyeA', 'eyeB'], pow: 6, z: 16.1 }, eyeWhite: { inf: ['eyeA', 'eyeB'], pow: 6, z: 16.2 }, pupil: { inf: ['eyeA', 'eyeB'], pow: 6, z: 16.3 }, eyeLine: { inf: ['eyeA', 'eyeB'], pow: 6, z: 16.4 },
  brows: { inf: ['brow'] }, eyeClosed: { inf: ['feat'], z: 16.5 }
};

/* ---------------------------------------------------------------- reactions
   Signs, to read the keys: rootY and chestY negative = up; hipR/waistR/chestR negative = leaning toward the board; turnX negative
   = facing the board, turnY negative = chin up; armR negative carries the sword arm up and back; elbowR and wristR positive
   swing the blade up and over her head (all three together stand it up to the sky). The sword turns with her fist (the wrist),
   never inside it, so the grip always holds.
   Every clip is built the same way: a coil (the opposite of what is coming), the hit (fast; hips, chest, then the arm from the
   shoulder out), a settle, and a way back in which the blade lands on her shoulder and she takes its weight. */
const ev = (t, f) => [t, f];
function anims() {
  /* Gain: the sword stays on her shoulder, untouched. A small breath in, then she lifts her chin with a confident smirk, holds
     it a beat and settles. No glint, no glow, no sparks: the blade's light is kept for her power and the big wins */
  defClip('win', { label: 'Gain', group: 'jeu', dur: 1.3, keys: [
    [0.16, { rootY: 4, chestY: 3, chestR: 0.01, hipR: -0.004, turnY: 0.08, headR: 0.015, brow: -0.15 }, 'sine'],
    [0.42, { rootY: -6, chestY: -6, chestR: -0.014, hipR: 0.008, turnY: -0.24, turnX: 0.08, headR: -0.035, brow: 0.35, mouth: 0.32 }, 'hit'],
    [0.85, { rootY: -3, chestY: -4, chestR: -0.008, hipR: 0.004, turnY: -0.18, turnX: 0.06, headR: -0.025, brow: 0.22, mouth: 0.28 }, 'sine'],
    [1.12, { rootY: 2, chestY: 2, chestR: 0.002, hipR: 0, turnY: 0.02, turnX: 0.01, headR: 0, brow: 0.06, mouth: 0.1 }, 'io'],
    [1.3, 0, 'sine']],
    ev: [ev(0.22, () => kick(0.1)), ev(1.04, () => kick(0.06))] });
  /* Big win: she coils (the blade pressed down, her weight low), then swings the sword up off her shoulder to the sky in one arc,
     rising with it; it arrives a touch too far and stands. The steel burns, tongues of light run up it, sparks drip from the
     edge, a wind takes her cape. She holds it, breathing hard, until the win is counted; then the blade comes down onto her
     shoulder and she takes its weight */
  const BIG = { armR: -0.29, elbowR: 1.18, wristR: 1.08, rootY: -18, chestY: -13, chestR: -0.024, waistR: -0.008, hipR: 0.01, rootX: -4, turnY: -0.44, turnX: 0.12, headR: -0.04, neckR: -0.01, armL: -0.03,
    brow: 0.45, mouth: 0.28, aura: 1.0, surge: 1, lift: 0.6, windAdd: 0.9, smear: 0, dim: 0.4 };
  defClip('bigWin', { label: 'Big win', group: 'jeu', dur: 2.9, loop: [1.0, 2.0], keys: [
    [0.22, { armR: 0.08, elbowR: -0.06, wristR: -0.14, rootY: 10, chestY: 8, chestR: 0.022, waistR: 0.008, hipR: -0.01, rootX: 5, turnY: 0.14, headR: 0.03, neckR: 0.01, armL: 0.02, brow: -0.3 }, 'sine'],
    [0.42, { smear: 0.55 }, 'sine'],
    [0.6, { rootY: -24, chestY: -17, chestR: -0.032, waistR: -0.011, hipR: 0.014, rootX: -6, turnY: -0.52, turnX: 0.15, headR: -0.05, neckR: -0.013, armL: -0.04, brow: 0.55, mouth: 0.35 }, 'hit'],
    [0.6, { armR: -0.3, elbowR: 1.2, wristR: 1.1 }, 'over2'],
    [0.6, { aura: 1.15, surge: 0.4, lift: 0.8, windAdd: 1.6, dim: 0.4 }, 'hit'],
    [0.64, { smear: 0 }, 'sine'],
    [0.82, BIG, 'sine'], [2.0, BIG],
    [2.44, { armR: 0.03, elbowR: -0.02, wristR: -0.06, rootY: 7, chestY: 6, chestR: 0.006, waistR: 0.002, hipR: -0.003, rootX: 1, turnY: 0.06, turnX: 0.03, headR: 0.008, neckR: 0, armL: 0.01,
      brow: 0.1, mouth: 0.1, aura: 0.25, surge: 0.1, lift: 0.06, windAdd: 0.1 }, 'io'],
    [2.82, 0, 'sine']],
    ev: [ev(0.34, () => kick(0.3)), ev(0.6, () => { flare(1); shed(8, 0.4); }), ev(0.7, () => run(0.4, 1.1)), ev(1.5, () => run(0.36)), ev(2.42, () => kick(0.12))] });
  /* Mega win: the same phrase, larger: the steel roars, a flash and a jolt at the top, gusts throw her cape up. From a Big win her
     blade is already up: the game starts this clip at megaFrom, past the coil and the swing */
  const MEGA = { armR: -0.34, elbowR: 1.2, wristR: 1.1, rootY: -30, chestY: -19, chestR: -0.032, waistR: -0.011, hipR: 0.014, rootX: -6, turnY: -0.56, turnX: 0.14, headR: -0.05, neckR: -0.013, armL: -0.05,
    brow: 0.6, mouth: 0.4, aura: 2.4, surge: 1.4, lift: 1.1, windAdd: 1.5, flash: 0, shake: 0, smear: 0, dim: 0.65 };
  defClip('megaWin', { label: 'Mega win', group: 'jeu', dur: 3.7, loop: [1.1, 2.8], keys: [
    [0.25, { armR: 0.1, elbowR: -0.07, wristR: -0.16, rootY: 15, chestY: 11, chestR: 0.03, waistR: 0.011, hipR: -0.014, rootX: 7, turnY: 0.2, headR: 0.04, neckR: 0.012, armL: 0.03, brow: -0.35 }, 'sine'],
    [0.46, { smear: 0.7 }, 'sine'],
    [0.65, { rootY: -38, chestY: -24, chestR: -0.042, waistR: -0.014, hipR: 0.018, rootX: -8, turnY: -0.66, turnX: 0.16, headR: -0.06, neckR: -0.016, armL: -0.06, brow: 0.7, mouth: 0.5 }, 'hit'],
    [0.65, { armR: -0.36, elbowR: 1.22, wristR: 1.12 }, 'over2'],
    [0.65, { aura: 2.6, surge: 0.5, lift: 1.4, windAdd: 2.4, flash: 0.35, shake: 0.3, dim: 0.65 }, 'hit'],
    [0.69, { smear: 0 }, 'sine'],
    [0.95, MEGA, 'sine'], [2.8, MEGA],
    [3.26, { armR: 0.04, elbowR: -0.03, wristR: -0.07, rootY: 9, chestY: 7, chestR: 0.008, waistR: 0.003, hipR: -0.004, rootX: 2, turnY: 0.08, turnX: 0.03, headR: 0.01, neckR: 0, armL: 0.01,
      brow: 0.12, mouth: 0.12, aura: 0.4, surge: 0.15, lift: 0.1, windAdd: 0.15 }, 'io'],
    [3.64, 0, 'sine']],
    ev: [ev(0.36, () => kick(0.45)), ev(0.62, () => { flare(1.35); shed(12, 0.3); }), ev(0.74, () => run(0.4, 1.3)), ev(1.6, () => { run(0.36, 1.1); shed(5, 0.3); }), ev(2.3, () => run(0.36, 1.1)), ev(3.24, () => kick(0.15))] });
  /* her power (Déclenchement): she coils, weight back and low, the blade pressed down; then her hips turn, her chest follows and
     the blade whips up over her head in one rising cut toward the top right, the smear behind it and sparks flying off its edge.
     It carries a little further by its own weight, she holds it an instant, then lays it back on her shoulder.
     The cut passes at about 0.3 to 0.45 s: the game starts the slash across the board at 0.45 */
  defClip('cast', { label: 'Déclenchement', group: 'jeu', dur: 1.15, keys: [
    [0.2, { wristR: -0.3, armR: 0.07, elbowR: -0.06, chestR: 0.04, waistR: 0.014, hipR: -0.016, rootX: 10, rootY: 9, chestY: 5, turnX: -0.3, turnY: 0.12, headR: 0.03, brow: -0.4, mouth: 0.15 }, 'sine'],
    [0.27, { smear: 1 }, 'sine'],
    [0.4, { chestR: -0.055, waistR: -0.02, hipR: 0.02, rootX: -16, rootY: -8, chestY: -8, turnX: -0.55, turnY: -0.1, headR: 0.045, neckR: 0.01, brow: -0.6, mouth: 0.5, windAdd: 1.6, shake: 0.2, flash: 0.15, dim: 0.35 }, 'hit'],
    [0.4, { armR: -0.25, elbowR: 1.2, wristR: 1.5 }, 'hit'],
    [0.52, { smear: 0 }, 'sine'],
    [0.54, { armR: -0.27, elbowR: 1.24, wristR: 1.58, chestR: -0.062, rootX: -18, shake: 0, flash: 0 }, 'sine'],
    [0.72, { armR: -0.24, elbowR: 1.16, wristR: 1.42, chestR: -0.045, waistR: -0.016, hipR: 0.014, rootX: -13, rootY: -5, chestY: -5, turnX: -0.45, turnY: -0.06, headR: 0.035, neckR: 0.008, brow: -0.4, mouth: 0.15, windAdd: 0.5, dim: 0.2 }, 'sine'],
    [1.03, { armR: 0.02, elbowR: -0.02, wristR: -0.06, chestR: 0.006, waistR: 0, hipR: -0.003, rootX: 2, rootY: 5, chestY: 4, turnX: -0.15, turnY: 0.04, headR: 0, neckR: 0, brow: -0.1, mouth: 0, windAdd: 0, dim: 0 }, 'io'],
    [1.15, 0, 'sine']],
    ev: [ev(0.18, () => kick(0.15)), ev(0.44, () => { flare(1.1); kick(0.3); }), ev(0.56, () => run(0.3, 1.1)), ev(1.02, () => kick(0.1))] });
  /* personality, between spins */
  defClip('glance', { label: 'Regard au plateau', group: 'perso', dur: 2.8, keys: [
    [0.5, { turnX: -0.9, headR: 0.06, neckR: 0.02, chestR: -0.015, brow: -0.2 }, 'over2'], [1.9, { turnX: -0.85, headR: 0.05, neckR: 0.018, chestR: -0.012, brow: -0.15 }, 'sine'], [2.8, 0, 'io']] });
  defClip('shoulder', { label: 'Épée sur l’épaule', group: 'perso', dur: 2.2, keys: [   // she shrugs the blade up and lets it drop back into place
    [0.3, { armR: -0.12, elbowR: 0.08, wristR: -0.05, chestY: -4, rootY: -3 }, 'sine'], [0.56, { armR: 0.05, elbowR: -0.03, wristR: 0.04, chestY: 5, rootY: 4 }, 'hit'],
    [0.92, { armR: -0.02, elbowR: 0, wristR: -0.02, chestY: -1, rootY: 0 }, 'sine'], [2.2, 0, 'io']],
    ev: [ev(0.56, () => { kick(0.15); run(0.34, 0.9); })] });
  defClip('flick', { label: 'Mèche', group: 'perso', dur: 2.0, keys: [   // a toss of her head: the hair goes after it
    [0.24, { headR: 0.09, neckR: 0.03, turnX: -0.3 }, 'sine'], [0.46, { headR: -0.1, neckR: -0.03, turnX: 0.25, turnY: -0.2 }, 'hit'], [0.95, { headR: -0.03, neckR: -0.008, turnX: 0.1, turnY: -0.1 }, 'sine'], [2.0, 0, 'io']],
    ev: [ev(0.42, () => kick(0.3))] });
  defClip('smirk', { label: 'Sourire en coin', group: 'perso', dur: 2.6, keys: [
    [0.5, { turnY: -0.4, headR: -0.06, brow: 0.7, mouth: 0.3, chestY: -8, turnX: 0.2 }, 'over2'], [1.8, { turnY: -0.35, headR: -0.05, brow: 0.6, mouth: 0.26, chestY: -6, turnX: 0.18 }, 'sine'], [2.6, 0, 'io']],
    ev: [ev(0.5, () => kick(0.12))] });
  /* a shift of her hips, one way and back: the pouch and the tasset swing on their straps, the cape sways */
  defClip('pouch', { label: 'Sacoche', group: 'perso', dur: 2.0, keys: [
    [0.3, { rootX: 12, rootY: 3, hipR: -0.03, waistR: 0.012, chestR: 0.016 }, 'sine'], [0.64, { rootX: -14, rootY: 2, hipR: 0.034, waistR: -0.014, chestR: -0.018 }, 'hit'],
    [1.12, { rootX: 3, rootY: 0, hipR: -0.008, waistR: 0.003, chestR: 0.004 }, 'sine'], [2.0, 0, 'io']] });
  /* bored: a slow roll of the head, the hair follows */
  defClip('roll', { label: 'Roule la tête', group: 'perso', dur: 2.8, keys: [
    [0.6, { headR: 0.1, neckR: 0.04, turnY: 0.15 }, 'sine'], [1.2, { headR: 0.02, neckR: 0.01, turnY: -0.35, turnX: 0.2 }, 'sine'], [1.8, { headR: -0.09, neckR: -0.03, turnY: -0.05, turnX: 0.05 }, 'sine'], [2.8, 0, 'io']],
    ev: [ev(0.6, () => kick(0.1)), ev(1.8, () => kick(0.1))] });
}

/* ---------------------------------------------------------------- boot */
async function init(opts) {
  const { el, data, texPath } = opts; BOXED = !!opts.transparent; FIXK = opts.scale || 0;
  app = new PIXI.Application();
  await app.init({ resizeTo: el, antialias: !window.LITE, background: opts.transparent ? '#000000' : '#17151b', backgroundAlpha: opts.transparent ? 0 : 1, resolution: opts.resolution || Math.min(window.devicePixelRatio || 1, 2), autoDensity: true, preference: 'webgl' });
  el.appendChild(app.canvas);
  /* depth: the back of her cape, her blade and all of its light live on a second canvas behind the slot board; the rest of her in front */
  if (opts.backEl) { cvB = document.createElement('canvas'); cvB.style.cssText = 'display:block;width:100%;height:100%'; opts.backEl.appendChild(cvB);
    /* her far layers have their own small renderer drawing straight into the back canvas: every layer is drawn once, in one of the
       two canvases, and nothing is copied from one canvas to another */
    rB = await PIXI.autoDetectRenderer({ canvas: cvB, width: app.screen.width, height: app.screen.height, backgroundAlpha: 0, antialias: true, resolution: app.renderer.resolution, autoDensity: false, preference: 'webgl' });
    stageB = new PIXI.Container(); }
  LIGHT = lightBlend(app.renderer) && (!rB || lightBlend(rB)) ? 'light' : 'add';
  const imgs = {};
  await Promise.all(data.parts.map(d => new Promise((ok, ko) => { const im = new Image(); im.onload = () => { (im.decode ? im.decode().catch(() => 0) : Promise.resolve()).then(() => { imgs[d.name] = im; ok(); }); };   /* decoded off the main thread before use */ im.onerror = () => ko(new Error('texture ' + d.name)); im.src = texPath + d.name + '.webp'; })));
  build(); updateSkeleton(0);
  /* the smear texture: u = age along the swing (0 = the blade now), v = from the tip (0) to the middle of the blade (1).
     A hot white edge on the cutting side, cool steel-blue body, and speed streaks that break into spikes toward the tail */
  texSmear = mkCanvasTex(512, 128, (c, w, h) => {
    const body = c.createLinearGradient(0, 0, 0, h); body.addColorStop(0, 'rgba(235,245,255,1)'); body.addColorStop(0.05, 'rgba(170,210,255,.95)'); body.addColorStop(0.2, 'rgba(90,155,255,.85)'); body.addColorStop(0.5, 'rgba(50,100,240,.45)'); body.addColorStop(1, 'rgba(40,80,220,0)');
    c.fillStyle = body; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { const y = Math.pow(rnd(), 1.6) * h * 0.9, len = w * rr(0.35, 1), th = rr(1, 3.5), a = rr(0.25, 0.7);
      const g = c.createLinearGradient(0, 0, len, 0); g.addColorStop(0, 'rgba(215,235,255,' + a + ')'); g.addColorStop(1, 'rgba(150,200,255,0)'); c.fillStyle = g;
      c.beginPath(); c.moveTo(0, y - th); c.lineTo(len, y); c.lineTo(0, y + th); c.closePath(); c.fill(); }
    c.globalCompositeOperation = 'destination-in'; const f = c.createLinearGradient(0, 0, w, 0); f.addColorStop(0, 'rgba(0,0,0,1)'); f.addColorStop(0.35, 'rgba(0,0,0,.85)'); f.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = f; c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 18; i++) { const y = rr(0, h), x0 = rr(w * 0.45, w * 0.9); c.fillStyle = 'rgba(0,0,0,.9)'; c.beginPath(); c.moveTo(w, y - rr(4, 12)); c.lineTo(x0, y); c.lineTo(w, y + rr(4, 12)); c.closePath(); c.fill(); } });
  // a long soft glow, for the halo along the steel and the bright line at its heart
  const texBlade = mkCanvasTex(256, 256, (c, s) => { const g = c.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); for (let i = 0; i <= 16; i++) { const u = i / 16; g.addColorStop(u, 'rgba(255,255,255,' + (Math.exp(-u * u * 5.5) * (1 - u * u)).toFixed(4) + ')'); } c.fillStyle = g; c.fillRect(0, 0, s, s); });
  /* a tongue of light: a few brushed strands that start as a point, swell and close to a point again, brightest toward the head
     (the end that travels toward the tip of the blade) */
  const texLick = mkCanvasTex(256, 64, (c, w, h) => {
    const leaf = (yc, th, a) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.3, 'rgba(255,255,255,' + (a * 0.45).toFixed(3) + ')'); g.addColorStop(0.72, 'rgba(255,255,255,' + a.toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g; c.beginPath(); c.moveTo(0, h / 2); c.bezierCurveTo(w * 0.3, yc - th, w * 0.75, yc - th, w, h / 2); c.bezierCurveTo(w * 0.75, yc + th, w * 0.3, yc + th, 0, h / 2); c.closePath(); c.fill(); };
    leaf(h / 2, h * 0.42, 0.2); leaf(h / 2, h * 0.26, 0.3);
    for (let i = 0; i < 7; i++) leaf(h * (0.22 + 0.56 * rnd()), rr(1.2, 3.4), rr(0.45, 1)); });
  // a spark: a thin streak with its bright head in front
  const texEmber = mkCanvasTex(64, 10, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.6, 'rgba(255,255,255,.6)'); g.addColorStop(0.92, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,.2)');
    c.fillStyle = g; c.beginPath(); c.moveTo(0, h / 2); c.quadraticCurveTo(w * 0.7, 0, w, h / 2); c.quadraticCurveTo(w * 0.7, h, 0, h / 2); c.closePath(); c.fill(); });
  // a lens of light, for the glint on the edge and the flare at the tip
  const texGlint = mkCanvasTex(128, 32, (c, w, h) => { c.translate(w / 2, h / 2); c.scale(1, h / w); const g = c.createRadialGradient(0, 0, 0, 0, 0, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.1, 'rgba(255,255,255,.9)'); g.addColorStop(0.38, 'rgba(255,255,255,.2)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, w / 2, 0, TAU); c.fill(); });
  const texBg = mkCanvasTex(256, 256, (c, s) => { const g = c.createLinearGradient(0, 0, 0, s); g.addColorStop(0, '#201d2a'); g.addColorStop(0.6, '#353046'); g.addColorStop(1, '#17151d'); c.fillStyle = g; c.fillRect(0, 0, s, s); });
  bgSpr = new PIXI.Sprite(texBg); app.stage.addChild(bgSpr); bgSpr.visible = !opts.transparent;
  dimG = new PIXI.Graphics().rect(0, 0, 4000, 4000).fill(0x07040a); dimG.alpha = 0; app.stage.addChild(dimG);
  world = new PIXI.Container(); app.stage.addChild(world);
  fxBack = new PIXI.Container(); charC = new PIXI.Container(); fxFront = new PIXI.Container();   // fxFront stays empty: nothing of hers is ever drawn over her
  world.addChild(fxBack, charC, fxFront);
  if (opts.outline) charC.filters = [outlineFilter(opts.outline, app.renderer.resolution)];
  if (stageB) { worldB = new PIXI.Container(); charB = new PIXI.Container(); world.removeChild(fxBack); worldB.addChild(fxBack, charB); stageB.addChild(worldB);
    if (opts.outline) charB.filters = [outlineFilter(opts.outline, app.renderer.resolution)]; }
  const BACK = new Set(['backCape', 'blade']);
  const order = data.parts.slice().sort((a, b) => (BIND[a.name].z || a.z) - (BIND[b.name].z || b.z));
  for (const d of order) { const p = makePart(d, BIND[d.name], PIXI.Texture.from(imgs[d.name]), data.cell); (charB && BACK.has(d.name) ? charB : charC).addChild(p.mesh); }
  // the band of light that crosses her breastplate now and then
  { const d = parts.chest.d; shineC = new PIXI.Container(); const m = new PIXI.Sprite(PIXI.Texture.from(imgs.chest)); m.position.set(d.x, d.y); m.width = d.w; m.height = d.h;
    const band = mkCanvasTex(256, 64, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.4, 'rgba(255,250,235,.25)'); g.addColorStop(0.5, 'rgba(255,255,255,.8)'); g.addColorStop(0.6, 'rgba(255,250,235,.25)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
    shineBand = new PIXI.Sprite(band); shineBand.anchor.set(0.5); shineBand.width = 220; shineBand.height = 1000; shineBand.rotation = 0.45; shineBand.blendMode = 'add';
    shineC.addChild(m, shineBand); shineBand.mask = m; shineC.visible = false; charC.addChildAt(shineC, charC.getChildIndex(parts.chest.mesh) + 1); }
  /* her light, deepest first: the smear of a cut and the two ghosts of the blade, the glow along the steel, the tongues of light, the
     bright line, the sparks, the glint on the edge and the flare by the guard. Thirty-seven pieces, all behind her */
  { const idx = []; for (let i = 0; i < SMN - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 3, a, a + 3, a + 2); }
    smearMesh = new PIXI.MeshSimple({ texture: texSmear, vertices: new Float32Array(SMN * 4), uvs: new Float32Array(SMN * 4), indices: new Uint32Array(idx) });
    smearMesh.blendMode = LIGHT; smearMesh.visible = false; fxBack.addChild(smearMesh); smPos = smearMesh.geometry.getBuffer('aPosition'); smUv = smearMesh.geometry.getBuffer('aUV'); }
  const gh = () => { const s = new PIXI.Sprite(PIXI.Texture.from(imgs.blade)), d = parts.blade.d; s.width = d.w; s.height = d.h;
    const c = new PIXI.Container(); s.position.set(d.x - HILT[0], d.y - HILT[1]); c.addChild(s); c.visible = false; s.blendMode = LIGHT; fxBack.addChild(c); return c; };
  ghostA = gh(); ghostB = gh();
  const add = (tex, tint, w, h) => { const s = new PIXI.Sprite(tex); s.anchor.set(0.5); s.blendMode = LIGHT; s.tint = tint; s.visible = false; if (w) { s.width = w; s.height = h; } s.kx = s.scale.x; s.ky = s.scale.y; fxBack.addChild(s); return s; };
  shadeS = add(texBlade, 0x0b1c46); shadeS.blendMode = 'normal';
  haloS = add(texBlade, 0x5d9bff);
  for (const t of [0x9fd0ff, 0xffffff, 0x7fb8ff]) LICK.push(add(texLick, t));
  coreS = add(texBlade, 0xe8f4ff);
  for (let i = 0; i < 24; i++) EMB.push({ s: add(texEmber, 0xffffff), life: 0, max: 1, x: 0, y: 0, vx: 0, vy: 0, k: 1 });
  for (let i = 0; i < 2; i++) { const s = add(texGlint, 0xffffff, 420, 46); glints.push({ s, on: false, t0: 0, life: 0.34, k: 1, kx: s.kx, ky: s.ky }); }
  flareH = add(texGlint, 0xcfe4ff, 1150, 34); flareC = add(texGlint, 0xffffff, 330, 70);
  flashG = new PIXI.Graphics().rect(0, 0, 4000, 4000).fill(0xfff8e8); flashG.alpha = 0; flashG.blendMode = 'add'; app.stage.addChild(flashG);
  anims();
  layout(); app.renderer.on('resize', layout);
  for (let i = 0; i < 120; i++) tick(1 / 60); render();
  app.ticker.add(() => { if (!auto) return; const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000) * speed; last = now; if (dt > 0) tick(dt); render(); });
  last = performance.now(); api.ready = true; api._app = app; api._rB = rB; return api;
}
const api = window.Beatrice = {
  ready: false, init,
  play(name, from) { lastAct = T; return play(name, from); },
  hold(on) { hold = !!on; },
  poke() { lastAct = T; idle.nextGest = Math.max(idle.nextGest, T + 3.5); },
  /** a click on her: everything jiggles (spammable), and she startles if she was idle */
  click() { lastAct = T; kick(0.85); if (!cur) idle.nextGest = Math.max(idle.nextGest, T + 4); },
  get actions() { return Object.values(ACT).map(a => ({ name: a.name, label: a.label, group: a.group, dur: a.dur })); },
  state: () => ({ act: cur && cur.name, held: hold && !!(cur && cur.loop), t: curT }), onState(f) { onState = f; },
  onFrame(f) { onFrame = f; },
  set(k, v) { if (k === 'shade') { SHADE.k = +v || 0; SHADE.u[2] = SHADE.k; } if (k === 'wind') wind.scale = v; if (k === 'speed') speed = v; if (k === 'gestures') idle.gest = v; if (k === 'bg') bgSpr.visible = v; if (k === 'run') { auto = !!v; if (v && !app.ticker.started) { last = performance.now(); app.ticker.start(); } else if (!v && app.ticker.started) app.ticker.stop(); } },
  toView(cx, cy) { return [(cx - vox) / vk, (cy - voy) / vk]; },
  _dbg: { P, B, bones, parts, pose(o) { defClip('__t', { dur: 5, keys: [[0.3, o, 'io'], [5, o]] }); play('__t'); }, sm: () => ({ vis: smearMesh.visible, a: smearMesh.alpha, n: smCount }), freeze() { auto = false; },
    clearFx() { for (const q of EMB) { q.life = 0; q.s.visible = false; } for (const q of glints) { q.on = false; q.s.visible = false; } flT = -1; flareH.visible = flareC.visible = false; },
    still() { idle.on = false; wind.next = 1e9; wind.gust = 0; },
    /* how many light pieces exist, how many are showing now, and whether anything at all is drawn over her (it never should be) */
    fx() { let n = 0, on = 0; const walk = c => { for (const ch of c.children) { if (ch.children && ch.children.length && !(ch instanceof PIXI.Sprite) && !(ch instanceof PIXI.MeshSimple)) walk(ch); else { n++; if (ch.visible && ch.parent.visible && ch.alpha > 0.003) on++; } } }; walk(fxBack); return { made: n, showing: on, overHer: fxFront.children.length }; },
    sim(sec, fps) { fps = fps || 60; const n = Math.round(sec * fps); for (let i = 0; i < n; i++) tick(1 / fps); render(); app.render(); } }
};

})();
