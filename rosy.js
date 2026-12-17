/* Rosy: skeleton, physics and reactions (PixiJS). Same rig as "Rosy · squelette animé". */
const ROSY_DATA = {"scale":0.5,"cell":40,"size":[2600,3000],"parts":[{"name":"wingR","x":1436,"y":394,"w":951,"h":2415,"z":1,"occ":["000000110000000000000000","000000111000000000000000","000000011110000000000000","000000001110000000000000","000000001111000000000000","000000001111100000000000","000000001111110000000000","000000001111110000000000","000000001111111000000000","000000001111111100000000","000000001111111110000000","000000001111111110000000","000000011111111111000000","000000111111111111000000","011101111111111111100000","111111111111111111100000","111111111111111111110000","111111111111111111111000","111111111111111111111000","111111111111111111111000","111111111111111111111100","111111111111111111111100","001111111111111111111100","001111111111111111111100","001111111111111111111110","001111111111111111111110","000111111011111111111110","000101111001110111111110","000001110000110011111110","000000110000110011111111","000000100000100011111111","000000100000000011111111","000000000000000011111111","000000000000000001111111","000000000000000001111111","000000000000000001111111","000000000000000001111111","000000000000000001111111","000000000000000011111111","000000000000000011110111","000000000000000011110011","000000000000000011110011","000000000000000011110011","000000000000000011100011","000000000000000011100010","000000000000000011100010","000000000000000011100000","000000000000000111000000","000000000000000111000000","000000000000000111000000","000000000000000111000000","000000000000000110000000","000000000000000110000000","000000000000001110000000","000000000000001100000000","000000000000001100000000","000000000000001100000000","000000000000011000000000","000000000000011000000000","000000000000010000000000","000000000000110000000000"]},{"name":"wingL","x":274,"y":338,"w":1139,"h":2493,"z":2,"occ":["00000000000000000111000000000","00000000000000001111000000000","00000000000000011110000000000","00000000000000111110000000000","00000000000001111110000000000","00000000000001111100000000000","00000000000011111100000000000","00000000000111111100000000000","00000000001111111100000000000","00000000011111111100000000000","00000000011111111100000000000","00000000111111111110000000000","00000001111111111110000000000","00000001111111111111000000000","00000011111111111111100000000","00000111111111111111111111110","00000111111111111111111111111","00001111111111111111111111111","00001111111111111111111111111","00011111111111111111111111111","00011111111111111111111111111","00011111111111111111111111111","00111111111111111111111111100","00111111111111111111111111100","00111111111111111111111111000","01111111111111111111111111000","01111111111111111111111111000","01111111111111111001111111000","01111111111101111001111001000","01111111111001110000111000000","11111111111000110000111000000","11111111110000100000011000000","11111111110000000000001000000","11111111110000000000000000000","11111111100000000000000000000","11111111100000000000000000000","11111111100000000000000000000","11111111100000000000000000000","11111111100000000000000000000","11111111100000000000000000000","11111111100000000000000000000","11101111100000000000000000000","11100111100000000000000000000","11100111100000000000000000000","11100111100000000000000000000","11100111110000000000000000000","01100011110000000000000000000","01100011110000000000000000000","01100001110000000000000000000","00100001110000000000000000000","00000001110000000000000000000","00000001111000000000000000000","00000000111000000000000000000","00000000111000000000000000000","00000000111000000000000000000","00000000111000000000000000000","00000000011100000000000000000","00000000011100000000000000000","00000000011100000000000000000","00000000001100000000000000000","00000000001110000000000000000","00000000000110000000000000000","00000000000010000000000000000"]},{"name":"hornL","x":1065,"y":199,"w":127,"h":257,"z":3,"occ":["1100","1100","1100","1110","1111","1111","0110"]},{"name":"hornR","x":1493,"y":152,"w":101,"h":254,"z":4,"occ":["110","111","111","111","111","111","010"]},{"name":"hat","x":1037,"y":228,"w":657,"h":433,"z":5,"occ":["00001111111110000","00011111111111000","00111111111111100","00111111111111110","11111111111111110","11111111111111111","11111100000111111","11111000000011111","11110000000001111","11100000000000111","11100000000000000"]},{"name":"hairBack","x":1051,"y":342,"w":648,"h":601,"z":6,"occ":["00001111111100000","00011111111110000","00111111111111000","00111111111111100","01111111111111100","01111111111111110","11111111111111110","11111111111111110","11111111111111110","11111111111111111","11111111111111111","11111111111111111","11111111111111111","11111111111111110","01111111111111000","00000011000000000"]},{"name":"legL","x":1065,"y":2393,"w":307,"h":607,"z":7,"occ":["01111110","11111111","11111111","11111111","11111111","11111111","11111111","11111111","11111111","11111111","11111111","11111111","11111110","11111110","11111110","11111110"]},{"name":"legR","x":1520,"y":2364,"w":286,"h":636,"z":8,"occ":["11111110","11111110","11111110","11111111","11111111","11111111","11111111","11111111","11111110","11111110","11111110","11111110","11111110","11111110","11111110","11111100"]},{"name":"armR","x":1488,"y":932,"w":405,"h":1255,"z":9,"occ":["11111000000","11111000000","11111000000","00111100000","00111100000","00011110000","00011111000","00011111000","00011111110","00001111110","00001111110","00001111110","00001111110","00001111110","00001111100","00001111100","00001111100","00000111100","00000111110","00000111110","00000111110","00000011110","00000011110","00000011110","00000001110","00000001110","00000001111","00000001111","00000001111","00000001111","00000001110","00000000110"]},{"name":"body","x":1135,"y":777,"w":643,"h":1025,"z":10,"occ":["00000111110000000","00000111110000000","00000111110000000","00000111110000000","00000111110000000","01111111111000000","11111111111110000","11111111111110000","11111111111110000","11111111111111000","11111111111111100","11111111111111110","11111111111111110","11111111111111110","11111111111111111","01111111111111111","01111111111111110","01111111111111110","00111111111111100","00111111111111100","00011111111111000","00011111111111000","00011111111111000","00011111111111000","00001111111111000","00000001111110000"]},{"name":"armL","x":850,"y":880,"w":567,"h":882,"z":11,"occ":["000011110000000","000111111000000","000111111110000","001111111111000","001111111111000","011111111111000","011111111111000","011111111111100","111111111111100","111111111111100","111111111111110","111111111111110","111111111111110","111111110011110","000000000001110","000000000001110","000000000001110","000000000001110","000000000000111","000000000000111","000000000000111","000000000000111","000000000000010"]},{"name":"forearmL","x":829,"y":1347,"w":242,"h":254,"z":12,"occ":["0111110","0111111","1111110","1111110","1111100","1111100","0111000"]},{"name":"skirt","x":551,"y":1880,"w":1650,"h":902,"z":13,"occ":["000000000000001111111111000000000000000000","000000000000111111111111111110000000000000","000000000001111111111111111111100000000110","000000000011111111111111111111110000001110","000000000111111111111111111111110000001110","000000011111111111111111111111111000001100","000000111111111111111111111111111100000000","000011111111111111111111111111111110000000","000111111111111111111111111111111111000000","001111111111111111111111111111111111100000","011111111111111111111111111111111111110000","111111111111111111111111111111111111111000","111111111111111111111111111111111111111100","111111111111111111111111111111111111111110","111111111111111111111111111111111111111111","011111111111111111111111111111111111111110","001111111111111111111111111111111111111110","000111111111111111111111111111111111111100","000000011111111111111111111111111111111000","000000000111111111111111111111111111110000","000000000001111111111111111111111100000000","000000000000001111111111111111100000000000","000000000000000000011111111000000000000000"]},{"name":"belt","x":1251,"y":1499,"w":463,"h":222,"z":14,"occ":["011111111111","111111111111","111111111111","111111111111","111111111111","111100000011"]},{"name":"apron","x":639,"y":1597,"w":1467,"h":955,"z":15,"occ":["0000000000000000111111111110000000000","0000000000000011111111111111000000000","0000000000000111111111111111100000000","0000000000001111111111111111100000000","0000000000011111111111111111110000000","0000000000111111111111111111110000000","0000000011111111111111111111111000000","0000000111111111111111111111111000000","0000001111111111111111111111111100000","0000011111111111111111111111111110000","0000111111111111111111111111111110000","0000111111111111111111111111111111000","0111111111111111111111111111111111000","1111111111111111111111111111111111100","1111111111111111111111111111111111100","1111111111111111111111111111111111110","1111111111111111111111111111111111110","0111111111111111111111111111111111111","0011111111111111111111111111111111111","0000111111100111111111111111111111111","0000000000000111111111111111111111110","0000000000000011111111111111111111100","0000000000000000111111111111111111000","0000000000000000011111111110111100000"]},{"name":"broom","x":792,"y":1597,"w":226,"h":1403,"z":16,"occ":["000111","000111","000111","000111","000111","001111","001111","001111","001110","001110","001110","001110","001110","001110","001110","011110","011110","011100","011100","011100","011100","011100","011100","011100","011100","111100","111000","111000","111000","111000","111000","111000","111000","111000","111000","110000"]},{"name":"face","x":1170,"y":363,"w":454,"h":569,"z":17,"occ":["011111111000","111111111100","111111111110","111111111110","111111111110","111111111110","111111111111","111111111111","111111111111","111111111111","111111111110","011111111110","001111111100","000111111000","000001110000"]},{"name":"mouthNeutral","x":1396,"y":849,"w":58,"h":40,"z":18,"occ":["11"]},{"name":"mouthSmile","x":1368,"y":843,"w":102,"h":44,"z":19,"occ":["111","010"]},{"name":"mouthSurprise","x":1377,"y":820,"w":86,"h":80,"z":20,"occ":["111","111"]},{"name":"mouthSmirk","x":1358,"y":824,"w":136,"h":42,"z":21,"occ":["1111","0100"]},{"name":"hand","x":832,"y":1448,"w":278,"h":317,"z":22,"occ":["0111110","1111111","1111111","1111111","1111111","1111111","0111111","0011110"]},{"name":"fringe","x":1135,"y":340,"w":478,"h":414,"z":23,"occ":["000111111100","001111111110","011111111110","111111111111","111111111111","111111111111","111111111111","111111111111","111111110111","111111110000","000001111000"]},{"name":"hairTop","x":1111,"y":292,"w":542,"h":675,"z":24,"occ":["00011111110000","00111111111100","01111111111100","01111111111110","11111000111110","11110000011111","11100000001111","11100000000111","11100000000111","11100000000111","11100000000111","11110000001111","11110000001111","11111000000111","11111000001111","01111000001110","01111100011100"]},{"name":"lashLowL","x":1210,"y":700,"w":148,"h":61,"z":25,"occ":["1111","1110"]},{"name":"lashLowR","x":1451,"y":658,"w":123,"h":67,"z":26,"occ":["0011","1110"]},{"name":"whiteL","x":1223,"y":691,"w":133,"h":62,"z":27,"occ":["1111","1111"],"contour":[[1227,704,720],[1231,701,724],[1235,700,730],[1239,699,734],[1243,699,737],[1247,698,739],[1251,697,741],[1255,696,744],[1259,695,747],[1263,695,748],[1267,694,750],[1271,693,750],[1275,693,751],[1279,692,751],[1283,692,751],[1287,691,751],[1291,691,750],[1295,691,749],[1299,691,748],[1303,692,747],[1307,692,746],[1311,693,745],[1315,694,743],[1319,695,742],[1323,697,740],[1327,699,738],[1331,702,736],[1335,703,734],[1339,705,730],[1343,709,727],[1347,714,724],[1351,717,722]]},{"name":"whiteR","x":1452,"y":647,"w":121,"h":76,"z":28,"occ":["1110","1110"],"contour":[[1456,697,710],[1460,689,711],[1464,684,713],[1468,679,715],[1472,674,717],[1476,670,719],[1480,666,719],[1484,663,719],[1488,661,719],[1492,659,719],[1496,658,719],[1500,657,719],[1504,656,718],[1508,655,717],[1512,654,716],[1516,653,715],[1520,652,714],[1524,652,713],[1528,651,711],[1532,651,709],[1536,650,707],[1540,649,704],[1544,649,701],[1548,648,697],[1552,648,692],[1556,648,685],[1560,650,674],[1564,655,667]]},{"name":"pupilL","x":1259,"y":684,"w":63,"h":57,"z":29,"occ":["11","11"]},{"name":"pupilR","x":1474,"y":653,"w":61,"h":58,"z":30,"occ":["11","11"]},{"name":"glintL","x":1275,"y":693,"w":30,"h":31,"z":31,"occ":["1"]},{"name":"glintR","x":1486,"y":662,"w":29,"h":30,"z":32,"occ":["1"]},{"name":"lashL","x":1201,"y":659,"w":154,"h":105,"z":33,"occ":["1111","1111","1110"]},{"name":"lashR","x":1450,"y":622,"w":143,"h":134,"z":34,"occ":["1111","1111","1111","0001"]},{"name":"browL","x":1188,"y":627,"w":146,"h":29,"z":35,"occ":["1111"]},{"name":"browR","x":1434,"y":578,"w":166,"h":41,"z":36,"occ":["11110","00000"]},{"name":"closedL","x":1204,"y":687,"w":151,"h":61,"z":37,"occ":["1111","1111"]},{"name":"closedR","x":1455,"y":650,"w":138,"h":134,"z":38,"occ":["1111","1110","0001","0001"]},{"name":"wingOpenR","x":1137,"y":73,"w":1047,"h":1345,"z":39,"occ":["000000000000000111000000000","000000000000000011100000000","000000000000000011110000000","000000000000000011111000000","000000000000000111111100000","000000000000001111111100000","000000000000011111111110000","000000000000111111111110000","000000000001111111111111000","111110000111111111111111000","111111111111111111111111100","111111111111111111111111100","111111111111111111111111100","111111111111111111111111110","111111111111111111111111110","111111111111111111111111110","001111111111100110110111110","000111111111000100010111110","000011111100000000000111111","000011111000000000000111111","000001110000000000000111111","000001110000000000000111111","000001100000000000000111111","000001000000000000000111011","000000000000000000000111010","000000000000000000000110010","000000000000000000000110000","000000000000000000001110000","000000000000000000001110000","000000000000000000001100000","000000000000000000001100000","000000000000000000011100000","000000000000000000011000000","000000000000000000011000000"]},{"name":"wingOpenL","x":37,"y":69,"w":1047,"h":1399,"z":40,"occ":["000000001110000000000000000","000000011100000000000000000","000000011100000000000000000","000000111110000000000000000","000001111110000000000000000","000011111111000000000000000","000011111111100000000000000","000111111111110000000000000","001111111111111000000000000","001111111111111110000011110","011111111111111111111111110","011111111111111111111111111","011111111111111111111111111","011111111111111111111111111","111111111111111111111111111","111111111111111111111111110","111111110011001111111111100","111111010001000111111110000","111110000000000011111110000","111110000000000001111100000","111110000000000000111100000","111110000000000000011100000","111110000000000000011100000","101110000000000000001100000","101110000000000000000000000","110110000000000000000000000","000110000000000000000000000","000110000000000000000000000","000111000000000000000000000","000011000000000000000000000","000011000000000000000000000","000011000000000000000000000","000011000000000000000000000","000001100000000000000000000","000001100000000000000000000"]}]};
/* Rosy rig engine for PixiJS v8.
   Structure: skeleton (bones) -> skinned meshes (parts) -> physics (pendulums) -> pose params (P)
   -> idle layer + additive reaction clips -> effects. Everything lives in the artwork's own
   coordinate space (2600 x 3000 px), so pivots can be read straight off the PSD. */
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
  /* past its limit the free end is drawn back by a stiff spring (no teleport, no cut in speed), and the angle that is
     shown eases into the limit, so a fast swing (a wing flap, a hop) never stops dead with a jolt */
  const m = ph.max, aa = Math.abs(a);
  if (aa > m) { const over = (aa - m) * Math.sign(a), c = Math.cos(-over), s = Math.sin(-over), kk = 1 - Math.exp(-dt * 30), dv = Math.exp(-dt * 5);
    ph.x += (w[4] + vx * c - vy * s - ph.x) * kk; ph.y += (w[5] + vx * s + vy * c - ph.y) * kk; ph.vx *= dv; ph.vy *= dv; }
  const knee = 0.7 * m; if (aa > knee) a = Math.sign(a) * (knee + (m - knee) * Math.tanh((aa - knee) / (m - knee)));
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

/* ---------------------------------------------------------------- pose parameters */
const PNAMES = ['rootY', 'hipX', 'hipY', 'hipR', 'waistR', 'chestR', 'chestX', 'chestY', 'shrug', 'neckR', 'headR', 'headX', 'headY', 'turnX', 'turnY',
  'lookX', 'lookY', 'blinkL', 'blinkR', 'browLy', 'browLr', 'browRy', 'browRr', 'pupilS', 'eyeWide', 'irisAmt', 'irisHue', 'eyeGlow', 'mouthY',
  'wSpread', 'wSpreadL', 'wSpreadR', 'wFlexL', 'wFlexR', 'wOpen', 'broomR', 'broomY', 'broomX', 'armRr',
  'lean', 'lift', 'windAdd', 'aura', 'auraHue', 'shake', 'flash', 'dim', 'tremble'];
const P = {}; for (const n of PNAMES) P[n] = 0;
// follow-through: each parameter reads a clip slightly later than the part that carries it (hips lead)
const DELAY = { lean: .04, waistR: .03, chestR: .06, chestX: .05, chestY: .05, shrug: .08, neckR: .09, headR: .12, headX: .1, headY: .1, turnX: .08, turnY: .08,
  browLy: .05, browLr: .05, browRy: .05, browRr: .05, wSpread: .07, wSpreadL: .07, wSpreadR: .07, wFlexL: .14, wFlexR: .14, armRr: .1 };
const E = { lin: t => t, io: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, o: t => 1 - Math.pow(1 - t, 3), i: t => t * t * t,
  o5: t => 1 - Math.pow(1 - t, 5), snap: t => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t),
  back: t => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  el: t => t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -9 * t) * Math.sin((t * 8 - 0.75) * (TAU / 3)) + 1 };

/* ---------------------------------------------------------------- clips (additive reactions) */
const ACT = {};
function defClip(name, def) {
  const tracks = {}, keys = def.keys.slice().sort((a, b) => a[0] - b[0]); let lastT = 0, prevT = 0;
  for (const k of keys) {
    const t = k[0], o = k[1], e = k[2] || 'io'; if (t > lastT) { prevT = lastT; lastT = t; }
    if (o === 0) { for (const p in tracks) tracks[p].push([t, 0, e]); continue; }
    for (const p in o) {
      if (!(p in P)) throw new Error(name + ': unknown param ' + p);
      if (!tracks[p]) { tracks[p] = [[0, 0, 'io']]; if (prevT > 0) tracks[p].push([prevT, 0, 'io']); }
      tracks[p].push([t, o[p], e]);
    }
  }
  for (const p in tracks) { const tr = tracks[p], last = tr[tr.length - 1]; if (last[1] !== 0) tr.push([Math.max(def.dur, last[0] + 0.3), 0, 'io']); }
  ACT[name] = { name, dur: def.dur, tracks, ev: (def.ev || []).slice().sort((a, b) => a[0] - b[0]), eyes: !!def.eyes, loop: def.loop || null, gold: def.gold || false, label: def.label, group: def.group || 'jeu' };
}
const clipOut = {}; for (const n of PNAMES) clipOut[n] = 0;
const resid = {}, residV = {}, lastV = {}; for (const n of PNAMES) resid[n] = residV[n] = lastV[n] = 0;
let cur = null, curT = 0, curEv = 0, residAge = 9, residGold = false, onState = null;
function evalTrack(tr, t) {
  if (t <= tr[0][0]) return tr[0][1]; const L = tr.length; if (t >= tr[L - 1][0]) return tr[L - 1][1];
  for (let i = 1; i < L; i++) if (t < tr[i][0]) { const a = tr[i - 1], b = tr[i]; return lerp(a[1], b[1], E[b[2]]((t - a[0]) / (b[0] - a[0]))); }
  return 0;
}
let hold = false;   // the game holds her up while the cascade keeps connecting
const tmpPose = {}, lastOut = {}; for (const n of PNAMES) lastOut[n] = 0;
function poseAt(c, t, out) { for (const n of PNAMES) out[n] = 0; for (const p in c.tracks) out[p] = evalTrack(c.tracks[p], t - (DELAY[p] || 0)); }
/* move the playhead without a pop: the gap between where she is and where the clip is melts away */
function jumpTo(t, fire) {
  poseAt(cur, t, tmpPose);
  for (const n of PNAMES) { resid[n] = lastOut[n] - tmpPose[n]; residV[n] = lastV[n]; } residAge = 0; residGold = cur.gold;
  while (curEv < cur.ev.length && cur.ev[curEv][0] <= t) { if (fire) cur.ev[curEv][1](); curEv++; }
  if (!fire) { curEv = 0; while (curEv < cur.ev.length && cur.ev[curEv][0] <= t) curEv++; }
  curT = t;
}
function play(name, from) {
  const c = ACT[name]; if (!c) return false;
  if (cur) { for (const n of PNAMES) { resid[n] = lastOut[n]; residV[n] = lastV[n]; } residAge = 0; residGold = cur.gold; } // carry the interrupted pose, and its momentum, and let it melt away
  setMouth('Neutral');
  cur = c; curT = 0; curEv = 0; idle.nextGest = T + rr(9, 16);
  if (from) jumpTo(from, true);
  if (onState) onState(name); return true;
}
function stepClip(dt) {
  for (const n of PNAMES) clipOut[n] = 0;
  if (cur) {
    curT += dt;
    if (hold && cur.loop && curT >= cur.loop[1]) jumpTo(cur.loop[0], false);   // keep hovering
    while (curEv < cur.ev.length && cur.ev[curEv][0] <= curT) { cur.ev[curEv][1](); curEv++; }
    for (const p in cur.tracks) clipOut[p] = evalTrack(cur.tracks[p], curT - (DELAY[p] || 0));
    if (curT > cur.dur + 0.35) { cur = null; if (onState) onState(null); }
  }
  /* the interrupted pose settles like a damped spring that keeps its momentum: no freeze, no jolt when a clip starts over */
  if (residAge < 0.7) { residAge += dt; const w = 11, t = residAge, e = Math.exp(-w * t);
    for (const n of PNAMES) clipOut[n] += (resid[n] + (residV[n] + w * resid[n]) * t) * e; }
  const gd = (cur && cur.gold) || (residAge < 0.35 ? residGold : false);
  clipOut.auraHue = 0; clipOut.irisHue = 0;
  if (dt > 0) for (const n of PNAMES) lastV[n] = lastV[n] + ((clipOut[n] - lastOut[n]) / dt - lastV[n]) * 0.5;
  for (const n of PNAMES) lastOut[n] = clipOut[n];
}

/* ---------------------------------------------------------------- idle layer */
const idle = { nextBlink: 2, blinkT: -1, dbl: false, gx: 0, gy: 0, sx: 0, sy: 0, nextLook: 1.5, hx: 0, hy: 0, nextTw: 5, twT: -1, twSide: 0, nextGest: 12, gest: true,
  ptr: null, ptrT: -9, on: true, own: 0, nextDoze: 90 };
const GESTS = ['glance', 'glance', 'glance', 'tap', 'tap'];
let lastAct = 0;   // last time the game or the player did something
const rage = { on: false, w: 0 };
let mouthTarget = 'mouthNeutral', mouthFrom = 'mouthNeutral', mouthPop = 1;
function blinkCurve(t) { return t < 0 ? 0 : t < 0.07 ? E.i(t / 0.07) : t < 0.11 ? 1 : t < 0.26 ? 1 - E.o((t - 0.11) / 0.15) : 0; }
function stepIdle(dt) {
  const ownT = cur && cur.eyes ? 1 : 0;
  idle.own += (ownT - idle.own) * (1 - Math.exp(-dt * (ownT ? 16 : 3.2)));   // the idle gaze fades back in instead of popping
  const own = idle.own;
  // gaze: quick eye saccades, the head follows a fraction, slowly
  if (idle.on && T > idle.nextLook && !ownT) {
    const r = rnd();   // she looks around on her own: the reels, the player, the room, up, down
    if (r < 0.3) { idle.gx = rr(-0.95, -0.45); idle.gy = rr(-0.1, 0.35); }
    else if (r < 0.5) { idle.gx = rr(-0.12, 0.12); idle.gy = rr(-0.05, 0.1); }
    else if (r < 0.7) { idle.gx = rr(0.35, 0.9); idle.gy = rr(-0.25, 0.25); }
    else if (r < 0.85) { idle.gx = rr(-0.6, 0.6); idle.gy = rr(-0.45, -0.2); }
    else { idle.gx = rr(-0.7, 0.3); idle.gy = rr(0.3, 0.55); }
    idle.nextLook = T + rr(1.6, 4.6); if (rnd() < 0.35) idle.nextBlink = Math.min(idle.nextBlink, T + 0.02);
  }
  const ks = 1 - Math.exp(-dt * 26);
  idle.sx += (idle.gx - idle.sx) * ks; idle.sy += (idle.gy - idle.sy) * ks;
  /* the head follows the gaze on a soft spring: it eases into the turn and settles, it never starts at full speed */
  { const w = 4.2; idle.hvx = (idle.hvx || 0) + (w * w * (idle.gx - idle.hx) - 2 * w * (idle.hvx || 0)) * dt; idle.hvy = (idle.hvy || 0) + (w * w * (idle.gy - idle.hy) - 2 * w * (idle.hvy || 0)) * dt;
    idle.hx += idle.hvx * dt; idle.hy += idle.hvy * dt; }
  // blink
  if (idle.on && T > idle.nextBlink && !ownT) { idle.blinkT = 0; idle.dbl = rnd() < 0.16; idle.nextBlink = T + rr(2.4, 6.2); }
  let bl = 0; if (idle.blinkT >= 0) { idle.blinkT += dt; bl = blinkCurve(idle.blinkT); if (idle.dbl) bl = Math.max(bl, blinkCurve(idle.blinkT - 0.3)); if (idle.blinkT > 0.7) idle.blinkT = -1; }
  // one-wing twitch
  if (idle.on && T > idle.nextTw && !cur) { idle.twT = 0; idle.twSide = rnd() < 0.5 ? 0 : 1; idle.nextTw = T + rr(4.5, 10); }
  let tw = 0; if (idle.twT >= 0) { idle.twT += dt; const u = idle.twT / 0.55; tw = u < 1 ? Math.sin(u * Math.PI) * Math.sin(u * Math.PI * 3) * 0.6 + Math.sin(u * Math.PI) * 0.5 : 0; if (u >= 1) idle.twT = -1; }
  // little personality gestures when nothing happens
  if (idle.on && idle.gest && !cur && T - lastAct > 90 && T > idle.nextDoze) { idle.nextDoze = T + rr(180, 320); play('doze'); }   // only when nothing has happened for a long while
  if (idle.on && idle.gest && !cur && !rage.on && T > idle.nextGest) play(GESTS[(rnd() * GESTS.length) | 0]);
  // gusts
  if (T > wind.next) { wind.gustT = 0; wind.gustDur = rr(1.1, 2.0); wind.gustAmp = rr(0.5, 1.0) * (rnd() < 0.25 ? -0.7 : 1); wind.next = T + rr(4, 9); }
  if (wind.gustT >= 0) { wind.gustT += dt; const u = wind.gustT / wind.gustDur; wind.gust = u < 1 ? wind.gustAmp * Math.pow(Math.sin(u * Math.PI), 2) : 0; if (u >= 1) wind.gustT = -1; }
  // dragon-maid mode
  rage.w += ((rage.on ? 1 : 0) - rage.w) * (1 - Math.exp(-dt * (rage.on ? 9 : 3.5)));
  const R = rage.w, c = clipOut, g = 1 - own;
  // base motion: slow weight shift drawn as offset circles so nothing moves in lockstep
  const a = T * 0.62, sw = Math.sin(a), sw1 = Math.sin(a - 0.7), sw2 = Math.sin(a - 1.5), sw3 = Math.sin(a * 2 + 0.6);
  const tr = c.tremble;
  P.rootY = c.rootY + R * (-26 + 9 * Math.sin(T * 1.9));
  P.hipX = c.hipX + 7 * sw; P.hipY = c.hipY + 2.2 * sw3; P.hipR = c.hipR + 0.006 * sw;
  P.waistR = c.waistR + 0.008 * sw1; P.chestR = c.chestR + 0.011 * sw1 - 0.012 * idle.hx * g; P.chestX = c.chestX; P.chestY = c.chestY;
  P.shrug = c.shrug; P.lean = c.lean; P.neckR = c.neckR + 0.010 * sw2;
  P.headR = c.headR + 0.016 * sw2 + 0.03 * idle.hx * g + tr * 0.004 * Math.sin(T * 31); P.headX = c.headX; P.headY = c.headY;
  P.turnX = c.turnX + 0.42 * idle.hx * g; P.turnY = c.turnY + 0.35 * idle.hy * g + R * 0.22;
  P.lookX = cl(c.lookX + idle.sx * g, -1.2, 1.2); P.lookY = cl(c.lookY + idle.sy * g - R * 0.05, -1.2, 1.2);
  P.blinkL = cl(c.blinkL + bl * g, 0, 1); P.blinkR = cl(c.blinkR + bl * g, 0, 1);
  P.browLy = c.browLy + R * 7; P.browRy = c.browRy + R * 7; P.browLr = c.browLr + R * 0.16; P.browRr = c.browRr - R * 0.16;
  P.pupilS = c.pupilS; P.eyeWide = c.eyeWide; P.irisAmt = cl(c.irisAmt + R, 0, 1); P.irisHue = R > 0.5 ? 0 : c.irisHue; P.eyeGlow = cl(c.eyeGlow + R * 0.75, 0, 1); P.mouthY = c.mouthY;
  const beat = Math.sin(T * TAU * 0.5), beat2 = Math.sin(T * TAU * 0.5 - 1.0);
  P.wSpread = c.wSpread + 0.018 * Math.sin(T * 0.9) + tr * 0.022 * Math.sin(T * 39) + R * (0.05 + 0.11 * beat);
  P.wSpreadL = c.wSpreadL + (idle.twSide === 0 ? tw * 0.11 : 0); P.wSpreadR = c.wSpreadR + (idle.twSide === 1 ? tw * 0.11 : 0);
  P.wFlexL = c.wFlexL + 0.02 * Math.sin(T * 0.9 - 0.8) + (idle.twSide === 0 ? tw * 0.12 : 0) + R * 0.13 * beat2;
  P.wFlexR = c.wFlexR + 0.02 * Math.sin(T * 0.9 - 1.1) + (idle.twSide === 1 ? tw * 0.12 : 0) + R * 0.13 * beat2;
  P.wOpen = cl(c.wOpen + R, 0, 1.25);
  P.broomR = c.broomR + 0.004 * sw1 + tr * 0.003 * Math.sin(T * 47); P.broomY = c.broomY; P.broomX = c.broomX; P.armRr = c.armRr;
  P.lift = cl(c.lift + R * 0.85, 0, 1.6); P.windAdd = c.windAdd; P.aura = cl(c.aura + R, 0, 1.3); P.auraHue = R > 0.5 ? 0 : c.auraHue;
  P.shake = c.shake; P.flash = c.flash; P.dim = cl(c.dim + R * 0.55, 0, 1); P.tremble = tr;
}

/* ---------------------------------------------------------------- pose -> bones */
const EYE = { L: { travel: 42 }, R: { travel: 46 } };
function applyPose() {
  const p = P, br = Math.sin(T * TAU / 3.9), br2 = Math.sin(T * TAU / 3.9 - 0.9);
  B.root.ty = p.rootY;
  B.hips.tx = p.hipX; B.hips.ty = p.hipY; B.hips.rot = p.hipR;
  { const k = cl(p.hipY, -12, 90) / 636; B.legs.sy = 1 - k; B.legs.sx = 1 + k * 0.35; B.legs.tx = p.hipX * 0.35; }
  B.waist.rot = p.waistR;
  B.chest.rot = p.chestR; B.chest.tx = p.chestX; B.chest.ty = p.chestY - 3.4 * br + 34 * p.lean; B.chest.sy = 1 + 0.011 * br - 0.11 * p.lean; B.chest.sx = 1 + 0.006 * br;
  B.shoulderL.ty = p.shrug - 2.4 * br2; B.armRb.rot = p.armRr;
  B.neck.rot = p.neckR; B.neck.sx = 1 / B.chest.sx; B.neck.sy = 1 / B.chest.sy; B.head.rot = p.headR; B.head.tx = p.headX; B.head.ty = p.headY + 1.2 * br2 + p.turnY * 8 + 30 * p.lean; B.head.sy = (1 - Math.abs(p.turnY) * 0.012) * (1 + 0.035 * p.lean); B.head.sx = 1 + 0.035 * p.lean;
  // fake head turn: layers of the head slide at different speeds (parallax)
  B.feat.tx = p.turnX * 15; B.feat.ty = p.turnY * 13; B.fringeRoot.tx = p.turnX * 21; B.fringeRoot.ty = p.turnY * 8;
  B.backRoot.tx = -p.turnX * 13; B.backRoot.ty = -p.turnY * 7; B.hatB.tx = -p.turnX * 5; B.hatB.ty = -p.turnY * 10; B.hornsB.tx = -p.turnX * 9; B.hornsB.ty = -p.turnY * 13;
  for (const s of ['L', 'R']) {
    const pu = B['pupil' + s]; pu.tx = cl(p.lookX * 7 + p.turnX * 2, -9, 9); pu.ty = cl(p.lookY * 5, -6, 6); pu.sx = pu.sy = 1 + p.pupilS;
    const bk = p['blink' + s], wd = p.eyeWide * (1 - bk), eb = B['eye' + s]; eb.sy = 1 + 0.34 * wd; eb.sx = 1 + 0.06 * wd;
    B['lid' + s].ty = bk * EYE[s].travel - 11 * wd; B['lid' + s].rot = (s === 'L' ? -1 : 1) * 0.11 * wd;
    const bw = B['brow' + s]; bw.ty = p['brow' + s + 'y'] + bk * 6; bw.rot = p['brow' + s + 'r'];
  }
  B.mouthB.ty = p.mouthY; { // mouth swap: the wider mouth is squeezed to the narrower one's width and flattened, so the change is not seen
    const r = MOUTH_W[mouthTarget] / MOUTH_W[mouthFrom], u = Math.min(1, mouthPop / MOUTH_D);
    if (r < 1) { const e = E.io(u); B.mouthB.sx = lerp(1, r, e); B.mouthB.sy = lerp(1, 0.5, e); }
    else if (r > 1) { const e = E.o(u); B.mouthB.sx = lerp(1 / r, 1, e); B.mouthB.sy = lerp(0.5, 1, e); }
    else B.mouthB.sx = B.mouthB.sy = 1; }
  // wings: the closed drawing swings out, then hands over to the open drawing mid-move
  const e = cl(p.wOpen / 0.45, 0, 1), o = cl((p.wOpen - 0.45) / 0.55, 0, 1.3), SL = p.wSpread + p.wSpreadL, SR = p.wSpread + p.wSpreadR;
  B.wLa.rot = -(SL + 0.38 * e); B.wLa.sx = B.wLa.sy = 1 - 0.1 * e; B.wLb.rot = p.wFlexL + 0.5 * SL - 0.1 * e;
  B.wRa.rot = (SR + 0.38 * e); B.wRa.sx = B.wRa.sy = 1 - 0.1 * e; B.wRb.rot = -(p.wFlexR + 0.5 * SR - 0.1 * e);
  const oo = Math.min(o, 1);
  B.oLa.rot = SL * 0.9 + 0.40 * (1 - oo); B.oLa.sx = B.oLa.sy = 0.8 + 0.2 * o; B.oLb.rot = p.wFlexL * 0.9 - 0.3 * (1 - oo);
  B.oRa.rot = -SR * 0.9 - 0.40 * (1 - oo); B.oRa.sx = B.oRa.sy = 0.8 + 0.2 * o; B.oRb.rot = -(p.wFlexR * 0.9 - 0.3 * (1 - oo));
  B.broomB.rot = p.broomR; B.broomB.ty = p.broomY; B.broomB.tx = p.broomX;
  // skirt fans out when wind comes from below
  for (let k = 0; k < 7; k++) { const sd = (k - 3) / 3, b0 = B['sk' + k + '0']; b0.rot = -sd * p.lift * 0.15; b0.sy = 1 - 0.05 * p.lift * (1 - Math.abs(sd)); }
  for (let k = 0; k < 5; k++) { const sd = (k - 2) / 2, b0 = B['ap' + k + '0']; b0.rot = -sd * p.lift * 0.11; b0.sy = 1 - 0.04 * p.lift * (1 - Math.abs(sd)); }
}

/* ---------------------------------------------------------------- rendering */
let app, world, charC, fxBack, fxFront, dbg, bgSpr, dimG, flashG, auraSpr, auraSpr2, texBlob, texStar;
const eyes = {}, VIEW = { x: 120, y: 30, w: 2560, h: 2850 };
let optBones = false, optMesh = false, vk = 1, vox = 0, voy = 0;
const pool = [];
function mkCanvasTex(size, draw) { const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size); return PIXI.Texture.from(c); }
function spawn(tex, x, y, o) {
  let q = pool.find(e => e.life <= 0);
  if (!q) { if (pool.length > 260) return; q = { spr: new PIXI.Sprite(tex), life: 0 }; q.spr.anchor.set(0.5); q.spr.blendMode = 'add'; pool.push(q); }
  q.spr.texture = tex; (o.front ? fxFront : fxBack).addChild(q.spr);
  Object.assign(q, { x, y, vx: o.vx || 0, vy: o.vy || 0, g: o.g || 0, drag: o.drag || 0, life: o.life, max: o.life, s0: o.s0, s1: o.s1 == null ? o.s0 : o.s1, rot: o.rot || 0, vr: o.vr || 0, a: o.a == null ? 1 : o.a, wob: o.wob || 0, ph: rnd() * TAU, tw: o.tw || 0 });
  q.spr.tint = o.tint == null ? 0xffffff : o.tint; q.spr.visible = true;
}
function stepFx(dt) {
  for (const q of pool) {
    if (q.life <= 0) continue; q.life -= dt; if (q.life <= 0) { q.spr.visible = false; continue; }
    const u = 1 - q.life / q.max; q.vy += q.g * dt; q.vx *= 1 - q.drag * dt; q.vy *= 1 - q.drag * dt;
    q.x += (q.vx + Math.sin(T * 3 + q.ph) * q.wob) * dt; q.y += q.vy * dt; q.rot += q.vr * dt;
    const s = lerp(q.s0, q.s1, u), al = q.a * (u < 0.15 ? u / 0.15 : 1 - Math.pow((u - 0.15) / 0.85, 2)) * (q.tw ? 0.6 + 0.4 * Math.sin(T * q.tw + q.ph) : 1);
    q.spr.position.set(q.x, q.y); q.spr.scale.set(s); q.spr.rotation = q.rot; q.spr.alpha = al;
  }
  for (let i = rings.length - 1; i >= 0; i--) { const r = rings[i]; r.t += dt; if (r.t > r.dur) { r.g.destroy(); rings.splice(i, 1); continue; } const u = r.t / r.dur, e = E.o5(u); r.g.clear().ellipse(r.x, r.y, r.r0 + (r.r1 - r.r0) * e, (r.r0 + (r.r1 - r.r0) * e) * r.flat).stroke({ width: r.w * (1 - u) + 2, color: r.color, alpha: (1 - u) * 0.9 }); }
  // aura wisps rise while the aura is on
  if (P.aura > 0.05) { wispAcc += dt * 46 * P.aura; while (wispAcc > 1) { wispAcc--; const red = P.auraHue < 0.5; spawn(texBlob, rr(900, 2100), rr(1500, 2750), { vy: rr(-520, -260), vx: rr(-40, 40), wob: 120, life: rr(0.9, 1.7), s0: rr(1.0, 2.0), s1: 0.2, a: 0.34 * Math.min(1, P.aura), tint: red ? (rnd() < 0.3 ? 0xff7a3d : 0xe0182a) : (rnd() < 0.4 ? 0xfff0b0 : 0xffc23a) }); } }
}
const rings = []; let wispAcc = 0;
function ring(x, y, color, r1, dur, flat) { const g = new PIXI.Graphics(); g.blendMode = 'add'; fxFront.addChild(g); rings.push({ g, x, y, color, r0: 30, r1: r1 || 900, dur: dur || 0.6, t: 0, w: 26, flat: flat == null ? 0.28 : flat }); }
function sparkle(n, x, y, o) {
  o = o || {}; const sp = o.speed || 900, tint = o.tints || [0xffe9a8, 0xffc94d, 0xffffff];
  for (let i = 0; i < n; i++) { const a = o.fan ? -Math.PI / 2 + rr(-o.fan, o.fan) : rr(0, TAU), v = sp * rr(0.35, 1); spawn(texStar, x + rr(-40, 40), y + rr(-40, 40), { vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o.g == null ? 900 : o.g, drag: 1.4, life: rr(0.6, 1.4), s0: rr(0.5, 1.5), s1: 0.1, vr: rr(-4, 4), tint: tint[(rnd() * tint.length) | 0], front: rnd() < 0.5, tw: 22 }); }
}
function dust(x, y) { for (let i = 0; i < 9; i++) spawn(texBlob, x + rr(-30, 30), y + rr(-10, 10), { vx: rr(-260, 260), vy: rr(-120, -20), drag: 3, life: rr(0.35, 0.7), s0: 0.35, s1: 1.1, a: 0.16, tint: 0xd9cfc4, front: true }); }
const FX = { sparkle, ring, dust, tapDust: () => dust(868, 2835), slam: (c) => { ring(868, 2820, c || 0xffd27a, 1500, 0.75); dust(868, 2835); },
  burst: (n, o) => sparkle(n || 40, 1480, 1500, o), fountain: (n) => sparkle(n || 10, rr(900, 2050), 2500, { fan: 0.5, speed: 1700, g: 1300 }) };

function hex(c) { return (Math.round(c[0]) << 16) | (Math.round(c[1]) << 8) | Math.round(c[2]); }
function mix3(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
function tp(s, x, y) { return [s[0] * x + s[2] * y + s[4], s[1] * x + s[3] * y + s[5]]; }
function drawEyes() {
  for (const sd of ['L', 'R']) {
    const e = eyes[sd], bk = P['blink' + sd], cA = ss(0.8, 0.92, bk), s = B['eye' + sd].s, off = bk * EYE[sd].travel * 1.25 / B['eye' + sd].sy;
    parts['lash' + sd].mesh.alpha = 1 - cA; parts['lashLow' + sd].mesh.alpha = 1 - ss(0.25, 0.6, bk); parts['closed' + sd].mesh.alpha = cA; e.c.visible = bk < 0.82;
    if (!e.c.visible) { e.glow.alpha = P.eyeGlow * 0.25; continue; }
    // eyelid mask: the white's own top edge, pushed down with the lid. The iris is covered, never squashed.
    const ct = e.contour, pts = [];
    for (let i = 0; i < ct.length; i++) { const q = tp(s, ct[i][0], Math.min(ct[i][1] + off - 2, ct[i][2] + 2)); pts.push(q[0], q[1]); }
    for (let i = ct.length - 1; i >= 0; i--) { const q = tp(s, ct[i][0], ct[i][2] + 5); pts.push(q[0], q[1]); }
    e.mask.clear().poly(pts).fill(0xffffff);
    const pb = B['pupil' + sd], cx = pb.w[4], cy = pb.w[5], sc = 1 + P.pupilS, am = P.irisAmt;
    e.iris.clear();
    if (am > 0.01) {
      const col = mix3([232, 26, 38], [255, 196, 46], P.irisHue), col2 = mix3([255, 120, 90], [255, 240, 170], P.irisHue), r = 25 * sc;
      e.iris.circle(cx, cy, r).fill({ color: hex(col), alpha: am });
      e.iris.circle(cx, cy + r * 0.25, r * 0.72).fill({ color: hex(col2), alpha: am * 0.55 });
      const slit = 1 - P.irisHue; // red = demon slit, gold = round pupil
      e.iris.ellipse(cx, cy, lerp(9, 4.2, slit) * sc, lerp(9, 19, slit) * sc).fill({ color: 0x1c0d10, alpha: am });
      e.iris.circle(cx, cy, r).stroke({ width: 3.5, color: 0x2a1416, alpha: am });
    }
    e.glow.position.set(cx, cy); e.glow.alpha = P.eyeGlow * 0.55; e.glow.tint = hex(mix3([255, 40, 50], [255, 205, 80], P.irisHue));
  }
}
const MOUTHS = ['mouthNeutral', 'mouthSmile', 'mouthSurprise', 'mouthSmirk'];
const MOUTH_W = { mouthNeutral: 58, mouthSmile: 102, mouthSurprise: 86, mouthSmirk: 136 }, MOUTH_D = 0.11;
function stepMouth(dt) { mouthPop += dt;
  // shrinking: the old mouth is shown until it has reached the new one's width; growing: the new one is shown from the start
  const shrink = MOUTH_W[mouthTarget] < MOUTH_W[mouthFrom], sw = shrink ? MOUTH_D : 0, k = cl((mouthPop - sw + 0.02) / 0.04, 0, 1);
  for (const m of MOUTHS) { const p = parts[m].mesh, a = m === mouthTarget ? k : m === mouthFrom ? 1 - k : 0; p.alpha = a; p.visible = a > 0.01; }
  if (mouthPop > MOUTH_D + 0.05) mouthFrom = mouthTarget; }
function setMouth(n) { const t = 'mouth' + n; if (t !== mouthTarget) { mouthFrom = mouthTarget; mouthTarget = t; mouthPop = 0; } }
function drawDebug() {
  dbg.clear(); if (!optBones && !optMesh) return;
  if (optMesh) { for (const p of partList) { if (!p.mesh.visible || p.mesh.alpha < 0.5) continue; const v = p.pos, ix = p.idx; for (let i = 0; i < ix.length; i += 3) { const a = ix[i] * 2, b = ix[i + 1] * 2, c = ix[i + 2] * 2; dbg.moveTo(v[a], v[a + 1]).lineTo(v[b], v[b + 1]).lineTo(v[c], v[c + 1]).lineTo(v[a], v[a + 1]); } } dbg.stroke({ width: 1.5, color: 0x7fd4ff, alpha: 0.35 }); }
  if (optBones) {
    const closedOn = P.wOpen < 0.5;
    for (const b of bones) { if (b.name === 'root') continue; if ((/^o[LR][abc]$/.test(b.name) && closedOn) || (/^w[LR][abc]$/.test(b.name) && !closedOn)) continue;
      const w = b.w, lx = b.tipx - b.px, ly = b.tipy - b.py, tx = w[0] * lx + w[2] * ly + w[4], ty = w[1] * lx + w[3] * ly + w[5];
      dbg.moveTo(w[4], w[5]).lineTo(tx, ty); }
    dbg.stroke({ width: 7, color: 0xffd34d, alpha: 0.9 });
    for (const b of bones) { if (b.name === 'root') continue; if ((/^o[LR][abc]$/.test(b.name) && closedOn) || (/^w[LR][abc]$/.test(b.name) && !closedOn)) continue; dbg.circle(b.w[4], b.w[5], b.phys ? 13 : 11).fill({ color: b.phys ? 0x58e6a0 : 0xff5a4d, alpha: 0.95 }); }
  }
}
function layout() {
  const cw = app.screen.width, ch = app.screen.height; vk = FIXK || Math.min(cw / VIEW.w, ch / VIEW.h) * (cw < ch * 0.7 ? 1.25 : 1);
  vox = cw / 2 - (VIEW.x + VIEW.w / 2) * vk; voy = ch - (VIEW.y + VIEW.h) * vk;
  bgSpr.width = cw; bgSpr.height = ch; shadeLayout();
}
function render() {
  applyPose(); updateSkeleton(0);
  const e = cl(P.wOpen, 0, 1);
  const oA = ss(0.36, 0.48, e), cA = 1 - ss(0.5, 0.6, e);
  for (const n of ['wingOpenL', 'wingOpenR']) { parts[n].mesh.alpha = oA; parts[n].mesh.visible = oA > 0.01; }
  for (const n of ['wingL', 'wingR']) { parts[n].mesh.alpha = cA; parts[n].mesh.visible = cA > 0.01; }
  drawEyes();
  for (const p of partList) skin(p);
  drawDebug();
  const sh = P.shake; world.scale.set(vk); world.position.set(vox + (sh ? Math.sin(T * 91) * sh * 26 * vk : 0), voy + (sh ? Math.cos(T * 77) * sh * 34 * vk : 0));
  const au = Math.min(1, P.aura), red = P.auraHue < 0.5;
  auraSpr.visible = auraSpr2.visible = au > 0.01; auraSpr.alpha = au * (0.85 + 0.1 * Math.sin(T * 5)); auraSpr2.alpha = au * 0.6;
  auraSpr.tint = red ? 0xe01428 : 0xffc440; auraSpr2.tint = red ? 0xff6a30 : 0xfff2b8;
  auraSpr.scale.set(17 + 0.7 * Math.sin(T * 2.3), 21 + 0.8 * Math.sin(T * 1.7)); auraSpr2.scale.set(10, 15 + 0.6 * Math.sin(T * 3.1));
  dimG.visible = flashG.visible = !BOXED; dimG.alpha = BOXED ? 0 : P.dim * 0.62; flashG.alpha = BOXED ? 0 : cl(P.flash, 0, 1) * 0.5; if (onFrame) onFrame(P.dim, cl(P.flash, 0, 1));
}
/* a thin line around her whole silhouette, in the colour of her own line art, so she sits with the drawn symbols */
/* a soft, slightly cool shade toward her legs, so she sits in the room's light: it lives in the outline's own shader (no extra pass),
   is fixed to the canvas, starts at her hips (y, in the drawing's pixels) and reaches k at the bottom edge. set('shade', k) changes it; 0 turns it off */
const SHADE = { y: 1780, k: 0.26, u: new Float32Array([2, 1, 0, 0]) };
function shadeLayout() { const y0 = (voy + SHADE.y * vk) / app.screen.height; SHADE.u[0] = y0; SHADE.u[1] = 1 / Math.max(0.05, 1 - y0); SHADE.u[2] = SHADE.k; }
function outlineFilter(o, res) {
  const hex = o.color != null ? o.color : 0x322523, th = (o.width || 1.6) * res;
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
  src.rgb = mix(vec3(dot(src.rgb, vec3(0.2126, 0.7152, 0.0722))), src.rgb, 1.05);   // +5% saturation, done here instead of a CSS filter on the whole canvas
  float a = 0.0;
  for (int i = 0; i < 8; i++) { float g = float(i) * 0.7853982; vec2 d = vec2(cos(g), sin(g));   // 8 taps: plenty for a thin line, 4x cheaper
    a = max(a, at(d * uThick)); }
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
  return new PIXI.Filter({ glProgram: PIXI.GlProgram.from({ vertex, fragment, name: 'rosy-outline' }), padding: Math.ceil(th) + 2,
    resources: { outlineUniforms: { uColor: { value: new Float32Array([(hex >> 16 & 255) / 255, (hex >> 8 & 255) / 255, (hex & 255) / 255]), type: 'vec3<f32>' }, uThick: { value: th, type: 'f32' }, uShade: { value: SHADE.u, type: 'vec4<f32>' } } } });
}
let auto = true, last = 0, speed = 1, BOXED = false, onFrame = null, FIXK = 0;
function tick(dt) { T += dt; stepClip(dt); stepIdle(dt); applyPose(); updateSkeleton(dt); stepMouth(dt); stepFx(dt); }

/* ---------------------------------------------------------------- boot */
async function init(opts) {
  const { el, data, texPath } = opts; BOXED = !!opts.transparent; FIXK = opts.scale || 0;
  app = new PIXI.Application();
  await app.init({ resizeTo: el, antialias: !window.LITE, background: opts.transparent ? '#000000' : '#17151b', backgroundAlpha: opts.transparent ? 0 : 1, resolution: opts.resolution || Math.min(window.devicePixelRatio || 1, 2), autoDensity: true, preference: 'webgl' });
  el.appendChild(app.canvas);
  const imgs = {};
  await Promise.all(data.parts.map(d => new Promise((ok, ko) => { const im = new Image(); im.onload = () => { (im.decode ? im.decode().catch(() => 0) : Promise.resolve()).then(() => { imgs[d.name] = window.__tone && !/mask/.test(d.name) ? window.__tone(im) : im; ok(); }); };   /* decoded off the main thread before use */ im.onerror = () => ko(new Error('texture ' + d.name)); im.src = texPath + d.name + '.webp'; })));
  window.RosyRig.build();
  texBlob = mkCanvasTex(128, (c, s) => { const g = c.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, s, s); });
  texStar = mkCanvasTex(96, (c, s) => { const h = s / 2; c.translate(h, h); const g = c.createRadialGradient(0, 0, 0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? h * 0.13 : h; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); });
  const texBg = mkCanvasTex(256, (c, s) => { const g = c.createLinearGradient(0, 0, 0, s); g.addColorStop(0, '#22202a'); g.addColorStop(0.62, '#3a3440'); g.addColorStop(0.8, '#2b2731'); g.addColorStop(1, '#19171d'); c.fillStyle = g; c.fillRect(0, 0, s, s); const r = c.createRadialGradient(s / 2, s * 0.45, 0, s / 2, s * 0.45, s * 0.6); r.addColorStop(0, 'rgba(255,225,200,.16)'); r.addColorStop(1, 'rgba(255,225,200,0)'); c.fillStyle = r; c.fillRect(0, 0, s, s); });
  bgSpr = new PIXI.Sprite(texBg); app.stage.addChild(bgSpr);
  dimG = new PIXI.Graphics().rect(0, 0, 4000, 4000).fill(0x07040a); dimG.alpha = 0; app.stage.addChild(dimG);
  world = new PIXI.Container(); app.stage.addChild(world);
  fxBack = new PIXI.Container(); charC = new PIXI.Container(); fxFront = new PIXI.Container(); dbg = new PIXI.Graphics();
  world.addChild(fxBack, charC, fxFront, dbg);
  if (opts.outline) charC.filters = [outlineFilter(opts.outline, app.renderer.resolution)];
  auraSpr = new PIXI.Sprite(texBlob); auraSpr2 = new PIXI.Sprite(texBlob);
  for (const a of [auraSpr, auraSpr2]) { a.anchor.set(0.5); a.blendMode = 'add'; a.position.set(1480, 1650); a.visible = false; fxBack.addChild(a); }
  // meshes, in PSD order (open wings sit with the closed ones, behind everything)
  const BIND = window.RosyRig.BIND, order = data.parts.slice().sort((a, b) => (BIND[a.name].z || a.z) - (BIND[b.name].z || b.z));
  const eyeParts = { whiteL: 'L', pupilL: 'L', glintL: 'L', whiteR: 'R', pupilR: 'R', glintR: 'R' };
  for (const sd of ['L', 'R']) { const c = new PIXI.Container(), m = new PIXI.Graphics(), iris = new PIXI.Graphics(), glow = new PIXI.Sprite(texBlob); glow.anchor.set(0.5); glow.blendMode = 'add'; glow.scale.set(1.5); glow.alpha = 0; eyes[sd] = { c, mask: m, iris, glow }; }
  for (const d of order) {
    const p = makePart(d, BIND[d.name], PIXI.Texture.from(imgs[d.name]), data.cell);
    const sd = eyeParts[d.name];
    if (sd) { const e = eyes[sd]; if (!e.c.parent) { charC.addChild(e.c, e.mask); e.c.mask = e.mask; } if (d.name.startsWith('glint')) e.c.addChild(e.iris); e.c.addChild(p.mesh); if (d.name.startsWith('white')) e.contour = d.contour; }
    else charC.addChild(p.mesh);
  }
  for (const sd of ['L', 'R']) charC.addChild(eyes[sd].glow);
  for (const m of MOUTHS) parts[m].mesh.alpha = m === mouthTarget ? 1 : 0;
  flashG = new PIXI.Graphics().rect(0, 0, 4000, 4000).fill(0xfff6e0); flashG.alpha = 0; flashG.blendMode = 'add'; app.stage.addChild(flashG);
  window.RosyAnims.build({ defClip, FX, setMouth, setRage: v => { rage.on = v; if (onState) onState(cur && cur.name); }, rage, play });
  layout(); app.renderer.on('resize', layout);
  for (let i = 0; i < 90; i++) tick(1 / 60); render();
  app.ticker.add(() => { if (!auto) return; const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000) * speed; last = now; if (dt > 0) tick(dt); render(); });
  last = performance.now(); api.ready = true; api._app = app; return api;
}
const api = window.Rosy = {
  ready: false, init,
  play(name, from) { lastAct = T; return play(name, from); },
  /** hold her in the air (big and mega wins loop their hover) until released */
  hold(on) { hold = !!on; },
  /** the game ticks this on every spin so she only dozes off when nothing happens */
  poke() { lastAct = T; },
  /** dragon-maid mode on/off, with its transformation */
  bonus(on) { if (on === rage.on) return; play(on ? 'rageIn' : 'rageOut'); },
  get actions() { return Object.values(ACT).map(a => ({ name: a.name, label: a.label, group: a.group, dur: a.dur })); },
  state: () => ({ act: cur && cur.name, rage: rage.on, held: hold && !!(cur && cur.loop), t: curT }), onState(f) { onState = f; },
  /** host page hook: (dim 0..1, flash 0..1) every frame, so the page can dim or flash its own scene */
  onFrame(f) { onFrame = f; },
  pointer(nx, ny) { idle.ptr = [cl(nx, -1, 1), cl(ny, -1, 1)]; idle.ptrT = T; },
  set(k, v) { if (k === 'shade') { SHADE.k = +v || 0; SHADE.u[2] = SHADE.k; } if (k === 'wind') wind.scale = v; if (k === 'speed') speed = v; if (k === 'bones') optBones = v; if (k === 'mesh') optMesh = v; if (k === 'gestures') idle.gest = v; if (k === 'bg') bgSpr.visible = v; },
  toView(cx, cy) { return [(cx - vox) / vk, (cy - voy) / vk]; },
  _dbg: { P, B, bones, parts, FORCE: null, freeze() { auto = false; }, still() { idle.on = false; wind.next = 1e9; wind.gust = 0; idle.gx = idle.gy = 0; },
    sim(sec, fps) { fps = fps || 60; const n = Math.round(sec * fps); for (let i = 0; i < n; i++) tick(1 / fps); render(); app.render(); },
    rest() { for (const n of PNAMES) P[n] = 0; resetPhysics(); T = 0; render(); app.render(); } }
};
window.RosyCore = { bone, chain, pend, blob, B, bones };
})();

/* Rosy skeleton: bones (pivots read off the PSD, in artwork pixels) and what each drawing is bound to. */
(function () {
'use strict';
// open wings were drawn on their own canvas: pin their shoulder joint onto the closed wings' joint
const OPEN_L = { fx: 1000, fy: 560, tx: 1410, ty: 1200, s: 1.3 }, OPEN_R = { fx: 1190, fy: 560, tx: 1515, ty: 1190, s: 1.3 };
const pl = (o, x, y) => [o.tx + (x - o.fx) * o.s, o.ty + (y - o.fy) * o.s];

function build() {
  const { bone, chain, pend, blob } = window.RosyCore;
  /* --- spine: hips lead, everything above follows */
  bone('root', null, 0, 0);
  bone('hips', 'root', 1500, 1780, 1500, 1640);
  bone('legs', 'root', 1300, 3000, 1300, 2364);
  bone('waist', 'hips', 1500, 1640, 1485, 1420);
  bone('chest', 'waist', 1485, 1420, 1450, 960);
  bone('bust', 'chest', 1650, 1330, 1650, 1330, blob(2.3, 0.26, 16, 0.9));
  bone('neck', 'chest', 1440, 940, 1438, 880);
  bone('head', 'neck', 1438, 880, 1400, 520);
  /* --- head layers (parallax gives the fake turn) */
  bone('feat', 'head', 1400, 700, 1400, 700);
  bone('fringeRoot', 'head', 1390, 420, 1390, 420);
  bone('backRoot', 'head', 1375, 480, 1375, 480);
  bone('hatB', 'head', 1370, 380, 1370, 300);
  bone('hornsB', 'head', 1340, 380, 1340, 300);
  bone('eyeL', 'feat', 1290, 722, 1290, 722); bone('eyeR', 'feat', 1512, 685, 1512, 685);
  bone('lidL', 'feat', 1290, 690, 1290, 690); bone('lidR', 'feat', 1510, 650, 1510, 650);
  bone('pupilL', 'feat', 1290, 712, 1290, 712); bone('pupilR', 'feat', 1504, 682, 1504, 682);
  bone('browL', 'feat', 1262, 642, 1262, 642); bone('browR', 'feat', 1518, 598, 1518, 598);
  bone('mouthB', 'feat', 1425, 866, 1425, 866);
  /* --- hair: light fringe, medium side locks, heavy back */
  const FR = [pend(2.3, 0.30, 0.30, 900), pend(2.7, 0.26, 0.42, 1500)];
  chain('frL', 'fringeRoot', [[1225, 470], [1195, 620], [1165, 750]], FR);
  chain('frC', 'fringeRoot', [[1390, 470], [1392, 620], [1400, 750]], FR);
  chain('frR', 'fringeRoot', [[1545, 470], [1572, 610], [1600, 735]], FR);
  const LK = [pend(1.9, 0.30, 0.32, 1100), pend(2.2, 0.26, 0.5, 1900)];
  chain('lkL', 'head', [[1140, 560], [1132, 760], [1150, 960]], LK);
  chain('lkR', 'head', [[1630, 560], [1640, 740], [1626, 900]], LK);
  const BK = [pend(1.35, 0.34, 0.22, 700), pend(1.6, 0.30, 0.34, 1300)];
  chain('bkL', 'backRoot', [[1110, 560], [1092, 760], [1128, 930]], BK);
  chain('bkC', 'backRoot', [[1375, 600], [1375, 780], [1375, 940]], BK);
  chain('bkR', 'backRoot', [[1650, 560], [1668, 760], [1622, 930]], BK);
  /* --- wings: shoulder -> wrist claw -> finger -> tip. Closed and open drawings each get a chain. */
  bone('wLa', 'chest', 1380, 1100, 890, 400);
  bone('wLb', 'wLa', 890, 400, 420, 1300, pend(1.5, 0.45, 0.16, 500));
  bone('wLc', 'wLb', 420, 1300, 600, 2700, pend(1.1, 0.34, 0.26, 1500));
  bone('wRa', 'chest', 1540, 1090, 1780, 440);
  bone('wRb', 'wRa', 1780, 440, 2230, 1300, pend(1.5, 0.45, 0.16, 500));
  bone('wRc', 'wRb', 2230, 1300, 2000, 2700, pend(1.1, 0.34, 0.26, 1500));
  const oL = [pl(OPEN_L, 1000, 560), pl(OPEN_L, 350, 130), pl(OPEN_L, 70, 700), pl(OPEN_L, 270, 1440)];
  const oR = [pl(OPEN_R, 1190, 560), pl(OPEN_R, 1880, 130), pl(OPEN_R, 2150, 700), pl(OPEN_R, 1930, 1400)];
  bone('oLa', 'chest', oL[0][0], oL[0][1], oL[1][0], oL[1][1]);
  bone('oLb', 'oLa', oL[1][0], oL[1][1], oL[2][0], oL[2][1], pend(1.6, 0.42, 0.2, 700));
  bone('oLc', 'oLb', oL[2][0], oL[2][1], oL[3][0], oL[3][1], pend(1.3, 0.34, 0.32, 1500));
  bone('oRa', 'chest', oR[0][0], oR[0][1], oR[1][0], oR[1][1]);
  bone('oRb', 'oRa', oR[1][0], oR[1][1], oR[2][0], oR[2][1], pend(1.6, 0.42, 0.2, 700));
  bone('oRc', 'oRb', oR[2][0], oR[2][1], oR[3][0], oR[3][1], pend(1.3, 0.34, 0.32, 1500));
  /* --- arms: her visible hand is locked on the broom, which stands on the ground */
  bone('shoulderL', 'chest', 1160, 1015, 985, 1310);
  bone('broomB', 'root', 850, 3250, 955, 1650);
  bone('handB', 'broomB', 960, 1600, 950, 1420);
  bone('armRb', 'chest', 1730, 1150, 1840, 2120, pend(1.2, 0.5, 0.05, 300));
  /* --- skirt: fan of pendulum chains from the waist to the hem (black skirt 7, apron 5) */
  const SK = [pend(1.25, 0.36, 0.20, 1300, 0.5), pend(1.0, 0.28, 0.40, 3400, 0.7)];
  const skTop = [[1180, 1920], [1250, 1930], [1340, 1940], [1460, 1950], [1580, 1965], [1660, 1980], [1730, 1990]];
  const skHem = [[600, 2420], [900, 2650], [1150, 2730], [1480, 2775], [1800, 2700], [2050, 2600], [2180, 2450]];
  for (let k = 0; k < 7; k++) { const a = skTop[k], h = skHem[k]; chain('sk' + k, 'hips', [a, [(a[0] + h[0]) / 2, (a[1] + h[1]) / 2], h], SK); }
  const AP = [pend(1.45, 0.36, 0.18, 1100, 0.5), pend(1.2, 0.28, 0.36, 3000, 0.7)];
  const apTop = [[1290, 1730], [1380, 1730], [1480, 1730], [1580, 1730], [1680, 1730]];
  const apHem = [[700, 2200], [1000, 2330], [1300, 2480], [1600, 2500], [1900, 2380]];
  for (let k = 0; k < 5; k++) { const a = apTop[k], h = apHem[k]; chain('ap' + k, 'hips', [a, [(a[0] + h[0]) / 2, (a[1] + h[1]) / 2], h], AP); }
}

const BUST = ['bust', 1650, 1330, 230, 0.85];
const ch2 = (n, k) => { const o = []; for (let i = 0; i < k; i++) o.push(n + i + '0', n + i + '1'); return o; };
const BIND = {
  wingOpenR: { z: 0.1, place: OPEN_R, inf: ['oRa', 'oRb', 'oRc'], pow: 3 },
  wingOpenL: { z: 0.2, place: OPEN_L, inf: ['oLa', 'oLb', 'oLc'], pow: 3 },
  wingR: { inf: ['wRa', 'wRb', 'wRc'], pow: 3 }, wingL: { inf: ['wLa', 'wLb', 'wLc'], pow: 3 },
  hornL: { inf: ['hornsB'] }, hornR: { inf: ['hornsB'] }, hat: { inf: ['hatB'] },
  hairBack: { inf: [['backRoot', 1150, 470, 1600, 470], 'bkL0', 'bkL1', 'bkC0', 'bkC1', 'bkR0', 'bkR1'], pow: 3 },
  legL: { inf: ['legs'] }, legR: { inf: ['legs'] },
  armR: { inf: [['chest', 1560, 960, 1720, 1280], ['armRb', 1740, 1260, 1840, 2150]], pow: 3, blobs: [BUST] },
  body: { inf: [['hips', 1380, 1800, 1700, 1800], ['waist', 1420, 1620, 1640, 1620], ['chest', 1480, 1420, 1450, 1000], ['chest', 1200, 1050, 1700, 1050], ['neck', 1440, 930, 1440, 790]], pow: 3, blobs: [BUST] },
  armL: { inf: [['shoulderL', 1150, 1010, 985, 1300], ['shoulderL', 900, 930, 1100, 930], ['handB', 930, 1410, 970, 1450], ['chest', 1300, 1080, 1440, 1740]], pow: 3, blobs: [BUST] },
  forearmL: { inf: ['handB'] }, hand: { inf: ['handB'] }, broom: { inf: ['broomB'] },
  skirt: { inf: [['hips', 1160, 1900, 1740, 1990]].concat(ch2('sk', 7)), pow: 3 },
  belt: { inf: [['chest', 1280, 1500, 1700, 1500, 1.6], ['waist', 1300, 1630, 1700, 1630], ['hips', 1300, 1760, 1700, 1760, 0.6]], pow: 2 },
  apron: { inf: [['hips', 1270, 1720, 1700, 1720]].concat(ch2('ap', 5)), pow: 3 },
  face: { inf: ['head'] },
  mouthNeutral: { inf: ['mouthB'] }, mouthSmile: { inf: ['mouthB'] }, mouthSurprise: { inf: ['mouthB'] }, mouthSmirk: { inf: ['mouthB'] },
  fringe: { inf: [['fringeRoot', 1200, 400, 1560, 400], 'frL0', 'frL1', 'frC0', 'frC1', 'frR0', 'frR1'], pow: 3 },
  hairTop: { inf: [['head', 1150, 520, 1250, 345], ['head', 1250, 345, 1520, 335], ['head', 1520, 335, 1640, 520], 'lkL0', 'lkL1', 'lkR0', 'lkR1'], pow: 3 },
  lashLowL: { inf: ['eyeL'] }, lashLowR: { inf: ['eyeR'] }, whiteL: { inf: ['eyeL'] }, whiteR: { inf: ['eyeR'] },
  pupilL: { inf: ['pupilL'] }, pupilR: { inf: ['pupilR'] }, glintL: { inf: ['pupilL'] }, glintR: { inf: ['pupilR'] },
  lashL: { cell: 10, grad: { a: 'lidL', b: 'eyeL', y0: 704, y1: 752 } }, lashR: { cell: 10, grad: { a: 'lidR', b: 'eyeR', y0: 662, y1: 722 } }, browL: { inf: ['browL'] }, browR: { inf: ['browR'] },
  closedL: { inf: ['feat'] }, closedR: { inf: ['feat'] }
};
window.RosyRig = { build, BIND };
})();

/* Rosy reactions. Each clip is a list of poses added on top of the idle:
   [time, {param: offset}, ease]. A parameter first seen in a pose starts moving at the previous pose's time,
   and `0` as the pose means "everything back to idle". Follow-through delays are applied by the engine. */
(function () {
'use strict';
function build(api) {
  const { defClip, FX, setMouth, setRage } = api;
  const M = (t, n) => [t, () => setMouth(n)];
  const both = (v) => ({ blinkL: v, blinkR: v });

  /* ============================ game reactions ============================ */
  defClip('win', { label: 'Gain', group: 'jeu', dur: 2.1, keys: [
    /* the body hops and the wings open; the head and the lean follow on their own slower, rounder curves (no snap of the neck) */
    [0.16, { hipY: 14, chestY: 6, wSpread: -0.08 }, 'io'],
    [0.42, { rootY: -22, hipY: -22, chestY: -12, wSpread: 0.40, wFlexL: 0.24, wFlexR: 0.24, browLy: -8, browRy: -8, irisAmt: 0.85, eyeGlow: 0.3 }, 'io'],
    [0.66, { rootY: 0, hipY: 6, wSpread: 0.16, wFlexL: 0.05, wFlexR: 0.05 }, 'io'],
    [0.9, { hipY: -12, wSpread: 0.34, wFlexL: 0.2, wFlexR: 0.2 }, 'io'],
    [1.20, { hipY: 0, chestY: 0, wSpread: 0.10, wFlexL: 0, wFlexR: 0 }],
    [1.70, { irisAmt: 0.85, eyeGlow: 0.3, browLy: -8, browRy: -8, wSpread: 0.06 }],
    [0, { turnY: 0, chestR: 0, lean: 0, headR: 0 }, 'io'],   /* their curves start at the clip's start, so the first move is a slow swing, not a jump */
    [0.24, { turnY: 0.1, chestR: 0.012 }, 'io'],
    [0.62, { turnY: -0.24, chestR: -0.02, lean: -0.16, headR: -0.035 }, 'io'],
    [1.25, { turnY: -0.15, chestR: 0, lean: -0.04, headR: -0.03 }, 'io'],
    [1.75, { turnY: -0.08, lean: 0, headR: -0.03 }, 'io'],
    [2.10, 0]], ev: [M(0.3, 'Smile'), M(1.75, 'Neutral')] });

  {
    const ev = [M(0.5, 'Smile'), M(4.0, 'Neutral'), [0.47, () => FX.slam(0xff5a4a)]];
    defClip('bigWin', { label: 'Big win', group: 'jeu', dur: 4.4, eyes: true, loop: [1.30, 2.10], keys: [
      [0.30, Object.assign({ lean: 0.6, hipY: 36, chestY: 14, chestR: 0.05, headY: 8, turnY: 0.7, wSpread: -0.15, wFlexL: -0.1, wFlexR: -0.1, broomY: -90, broomR: -0.03, shrug: -20, browLy: 6, browRy: 6,
        wOpen: 0, rootY: 0, irisAmt: 0, eyeGlow: 0, lift: 0, pupilS: 0, headR: 0 }, both(1)), 'o'],
      [0.46, { broomY: 0, broomR: 0, shake: 0, wOpen: 0 }, 'i'],
      [0.49, { shake: 1 }, 'lin'],
      [0.54, Object.assign({ lean: -0.5, rootY: -70, hipY: -34, chestY: -18, chestR: -0.07, headY: -6, turnY: -0.75, headR: -0.05, wOpen: 1.2, wSpread: 0.22, wFlexL: 0.2, wFlexR: 0.2,
        browLy: 2, browRy: -1, browLr: 0.07, browRr: -0.07, pupilS: -0.2, irisAmt: 1, eyeGlow: 0.8, lift: 1.3, shrug: 0 }, both(0)), 'o5'],
      [0.80, { wOpen: 1, shake: 0 }, 'o'],
      [0.95, { rootY: -18, hipY: -10, wSpread: -0.06, wFlexL: -0.12, wFlexR: -0.12, pupilS: 0.06, turnY: -0.4, chestR: -0.02 }],
      [1.30, { rootY: -52, hipY: -26, wSpread: 0.28, wFlexL: 0.22, wFlexR: 0.22, turnY: -0.6, chestR: -0.06 }, 'o'],
      [1.75, { rootY: -12, hipY: -6, wSpread: -0.04, wFlexL: -0.1, wFlexR: -0.1, turnY: -0.3, headR: 0.04, chestR: -0.02 }],
      [2.10, { rootY: -40, hipY: -20, wSpread: 0.24, wFlexL: 0.2, wFlexR: 0.2, turnY: -0.5, chestR: -0.05 }, 'o'],
      [2.60, { lean: -0.25, rootY: -8, hipY: -4, wSpread: 0.06, wFlexL: 0, wFlexR: 0, turnY: -0.2, lift: 0.7 }],
      [3.20, { lean: 0, wOpen: 1, irisAmt: 1, eyeGlow: 0.6, lift: 0.4, browLy: 2, browRy: -1, browLr: 0.07, browRr: -0.07, headR: 0.04, pupilS: 0.06, rootY: 0, hipY: 0, chestY: -6, chestR: -0.02, headY: 0 }],
      [3.34, { hipY: 16, lean: 0.25, wSpread: -0.1 }, 'i'],
      [3.46, { wOpen: 0, lift: 0 }, 'i'],
      [3.80, { hipY: 0, lean: 0, wSpread: 0.12 }, 'o'],
      [4.40, 0]], ev });
  }
  {
    // mega win: she leaves the ground and stays up, wings beating slowly, until a final landing
    const ev = [M(0.6, 'Smile'), M(6.1, 'Neutral'), [0.57, () => FX.slam(0xff5a4a)], [5.38, () => FX.slam(0xff5a4a)]];
    const up = { irisAmt: 1, eyeGlow: 1, lift: 1.4, browLy: 2, browRy: -1, browLr: 0.07, browRr: -0.07, chestY: -16 };
    const keys = [
      [0.40, Object.assign({ lean: 0.7, hipY: 44, chestY: 18, chestR: 0.06, headY: 10, turnY: 0.85, wSpread: -0.17, wFlexL: -0.12, wFlexR: -0.12, broomY: -100, broomR: -0.035, shrug: -22, browLy: 7, browRy: 7, tremble: 0.7,
        wOpen: 0, rootY: 0, irisAmt: 0, eyeGlow: 0, lift: 0, pupilS: 0, headR: 0 }, both(1)), 'o'],
      [0.56, { broomY: 0, broomR: 0, shake: 0, tremble: 0, wOpen: 0 }, 'i'],
      [0.59, { shake: 1.2 }, 'lin'],
      [0.66, Object.assign({ lean: -0.55, rootY: -120, hipY: -30, chestR: -0.08, headY: -8, turnY: -0.85, headR: -0.05, wOpen: 1.25, wSpread: 0.26, wFlexL: 0.22, wFlexR: 0.22, pupilS: -0.22, shrug: 0 }, up, both(0)), 'o5'],
      [0.95, { wOpen: 1, shake: 0 }, 'o']];
    let t = 1.15;
    for (let i = 0; i < 4; i++) {
      keys.push([t, { rootY: -84, hipY: -8, wSpread: -0.08, wFlexL: -0.14, wFlexR: -0.14, turnY: -0.45, chestR: -0.02, headR: i % 2 ? 0.04 : -0.03, pupilS: 0.06 }]);
      keys.push([t + 0.42, { rootY: -128, hipY: -26, wSpread: 0.30, wFlexL: 0.24, wFlexR: 0.24, turnY: -0.7, chestR: -0.06 }, 'o']);
      t += 1.0;
    }
    keys.push([5.10, Object.assign({ lean: -0.3, rootY: -100, hipY: -10, wSpread: 0.1, wFlexL: 0, wFlexR: 0, turnY: -0.3, wOpen: 1, shake: 0 }, up)]);
    keys.push([5.36, { lean: 0.4, rootY: 0, hipY: 26, chestY: 10, turnY: 0.3, chestR: 0.02, wOpen: 1 }, 'i']);
    keys.push([5.47, { wOpen: 0 }, 'i']);
    keys.push([5.40, { shake: 0.8 }, 'lin']);
    keys.push([5.80, { lean: 0, hipY: 0, chestY: 0, turnY: 0, shake: 0, lift: 0.3, wSpread: 0.14 }, 'o']);
    keys.push([6.60, 0]);
    defClip('megaWin', { label: 'Méga win', group: 'jeu', dur: 6.6, eyes: true, loop: [1.15, 3.15], keys, ev });
  }

  const sag = { lean: 0.5, chestY: 14, hipY: 36, hipX: 14, turnY: 0.85, turnX: 0.4, headR: 0.11, headY: 8, wSpread: -0.2, wFlexL: -0.28, wFlexR: -0.28, shrug: 8, lookX: 0.8, lookY: 0.4, browLr: 0.07, browRr: -0.07, browLy: 4, browRy: 4 };
  defClip('lose', { label: 'Perte', group: 'jeu', dur: 2.6, eyes: true, keys: [
    [0.25, { lookX: -0.9, lookY: 0.2, turnX: -0.3 }, 'o'],
    [0.55, both(0)],
    [0.72, Object.assign({ chestY: -8, browLy: 4, browRy: 4 }, both(1))],
    [1.25, Object.assign({}, sag, both(1))],
    [1.45, both(0)],
    [2.05, Object.assign({}, sag, { chestY: 12, hipY: 34 })],
    [2.60, 0]] });

  const castUp = { broomY: -110, broomR: -0.04, chestY: -12, rootY: -14, lean: -0.3, turnY: -0.3, wSpread: 0.3, wFlexL: 0.2, wFlexR: 0.2, irisAmt: 1, eyeGlow: 0.8, browLy: 5, browRy: 5, browLr: 0.14, browRr: -0.14, aura: 0.6, dim: 0.5, shrug: -26, lookX: 0, lookY: 0, lift: 0.5 };
  defClip('cast', { label: 'D\u00e9clenchement', group: 'jeu', dur: 2.3, eyes: true, keys: [
    [0.28, castUp, 'o'],
    [0.50, Object.assign({}, castUp, { tremble: 0.8, flash: 0, shake: 0, hipY: 0 })],
    [0.57, { broomY: 0, broomR: 0, chestY: 12, rootY: 0, hipY: 18, lean: 0.35, turnY: 0.25, tremble: 0, shrug: 0 }, 'i'],
    [0.60, { flash: 0.6, shake: 1, lift: 1.8, wSpread: 0.5, wFlexL: 0.3, wFlexR: 0.3 }, 'lin'],
    [1.00, { flash: 0, shake: 0, hipY: 0, chestY: 0, lean: 0, turnY: 0 }, 'o'],
    [1.50, { lift: 1.3, wSpread: 0.3, wFlexL: 0.1, wFlexR: 0.1, irisAmt: 1, eyeGlow: 0.6, aura: 0.6, dim: 0.4, browLy: 5, browRy: 5, browLr: 0.14, browRr: -0.14 }],
    [2.30, 0]], ev: [[0.57, () => FX.slam(0xff4a4a)]] });

  /* ============================ personality ============================ */
  /* one gesture: the head eases out into the tilt and the eye shuts on the way; a beat; then it eases back.
     One key out, one key back, so the head never stops or starts abruptly. */
  const tilt = { headR: 0.15, neckR: 0.045, chestR: 0.012, turnX: 0.2, hipX: 4, browLy: -5, browRy: 3 };
  defClip('wink', { label: 'Clin d\u2019\u0153il', group: 'perso', dur: 2.1, eyes: true, keys: [
    [0.01, { headR: 0, neckR: 0, chestR: 0, turnX: 0, hipX: 0, browLy: 0, browRy: 0 }],   // so the tilt starts right away
    [0.75, tilt, 'o'],
    [0.98, tilt],
    [0.22, { blinkR: 0, blinkL: 0 }], [0.46, { blinkR: 1, blinkL: 0.15 }, 'io'], [0.92, { blinkR: 1, blinkL: 0.15 }], [1.12, { blinkR: 0, blinkL: 0 }, 'io'],
    [2.10, 0, 'io']], ev: [M(0.25, 'Smile'), M(1.5, 'Neutral')] });

  {
    const keys = [[0.20, Object.assign({ lean: -0.3, turnY: -0.3, headR: -0.03, browLy: -7, browRy: -7, chestY: -6 }, both(1)), 'o']];
    for (let i = 0; i < 8; i++) keys.push([0.32 + i * 0.17, i % 2 ? { chestY: -7, shrug: -9, wSpread: 0.10, hipY: -4 } : { chestY: 6, shrug: 2, wSpread: 0.02, hipY: 3 }]);
    keys.push([1.75, Object.assign({ lean: -0.3, turnY: -0.3, headR: -0.03, browLy: -7, browRy: -7 }, both(1))], [1.90, both(0)], [2.30, 0]);
    defClip('laugh', { label: 'Rire', group: 'perso', dur: 2.3, eyes: true, keys, ev: [M(0.1, 'Smile'), M(1.95, 'Neutral')] });
  }

  defClip('nod', { label: 'Oui', group: 'perso', dur: 1.3, keys: [
    [0.18, Object.assign({ turnY: 0.7, headY: 8 }, both(1)), 'o'],
    [0.38, Object.assign({ turnY: -0.15, headY: -2 }, both(0))],
    [0.60, { turnY: 0.55, headY: 6 }],
    [0.85, { turnY: 0, headY: 0 }],
    [1.30, 0]] });

  {
    const hold = { lookX: 0, headR: 0.045, browRy: -9, browLy: 3, turnX: 0.1 }, keys = [[0.20, hold, 'o']], ev = [];
    for (const t of [0.42, 0.68, 0.94]) { keys.push([t - 0.12, { broomY: -26 }, 'o'], [t, { broomY: 0 }, 'i']); ev.push([t, () => FX.tapDust()]); }
    keys.push([1.55, hold], [2.10, 0]);
    defClip('tap', { label: 'Impatiente', group: 'perso', dur: 2.1, eyes: true, keys, ev });
  }

  const nodOff = Object.assign({ lean: 0.5, turnY: 0.9, headY: 18, headR: 0.09, chestY: 10, wSpread: -0.1, wFlexL: -0.12, wFlexR: -0.12, hipX: 10 }, both(1));
  defClip('doze', { label: 'Somnole', group: 'perso', dur: 5.0, eyes: true, keys: [
    [0.80, both(1)],
    [2.80, nodOff, 'i'],
    [3.00, Object.assign({}, nodOff, { browLy: 0, browRy: 0, pupilS: 0, rootY: 0 })],
    [3.08, Object.assign({ lean: -0.15, turnY: -0.2, headY: -4, headR: 0, chestY: -8, wSpread: 0.3, wFlexL: 0.2, wFlexR: 0.2, browLy: -12, browRy: -12, pupilS: -0.2, hipX: 0, rootY: -12 }, both(0)), 'snap'],
    [3.40, { rootY: 0, wSpread: 0.08, lookX: -0.8 }],
    [3.90, { lookX: 0.8, pupilS: 0, browLy: -4, browRy: -4 }],
    [4.40, { lean: 0, lookX: 0, wSpread: 0, wFlexL: 0, wFlexR: 0, turnY: 0, chestY: 0, headY: 0 }],
    [5.00, 0]] });

  const glr = { lean: 0.2, turnY: 0.3, headY: 4, lookX: 0, lookY: -0.25, browLy: 8, browRy: 8, browLr: 0.16, browRr: -0.16, irisAmt: 1, eyeGlow: 0.9, wSpread: 0.2, wFlexL: 0.1, wFlexR: 0.1, dim: 0.7, chestY: -6, shrug: -8 };
  defClip('glare', { label: 'Regard noir', group: 'perso', dur: 1.8, eyes: true, keys: [[0.35, glr, 'o'], [1.25, glr], [1.80, 0]] });

  const gL = { lookX: -1, lookY: 0.05, turnX: -0.85, headR: -0.055, chestR: -0.02, hipX: -6 }, gR = { lookX: 1, lookY: 0.05, turnX: 0.85, headR: 0.055, chestR: 0.02, hipX: 6 };
  defClip('glance', { label: 'Coup d\u2019\u0153il', group: 'perso', dur: 2.0, eyes: true, keys: [
    [0.10, { lookX: -1, lookY: 0.05 }, 'snap'],
    [0.32, gL, 'o'],
    [0.74, gL],
    [0.84, { lookX: 1 }, 'snap'],
    [1.08, gR, 'o'],
    [1.50, gR],
    [2.00, 0]] });

}
window.RosyAnims = { build };
})();

