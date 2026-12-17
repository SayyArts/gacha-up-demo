/* Gacha Up · living background (PixiJS v8)
   The painted room from background_1.psd, layer by layer: banners and ferns moving in a light wind, the fire flickering and lighting
   the room, a shaft of light from the round window and the dust that drifts through it, the training dummy breathing, and the crystal ball on the table:
   a slow mysterious liquid inside that takes the colour of a heroine's power, and that hops a little on some wins.
   Art coordinates are the PSD's (3300x2152); textures are exported at 0.72 and scaled back up. */
(() => {
  const ART_W = 3300, ART_H = 2152, S = 0.72;
  const L = {"base":{"x":0,"y":0,"w":3300,"h":2152},"fire_hole":{"x":860,"y":1388,"w":233,"h":356},"fire_a":{"x":809,"y":1377,"w":352,"h":457},"fire_b":{"x":837,"y":1576,"w":262,"h":302},"fire_c":{"x":903,"y":1648,"w":182,"h":159},
    "shelf":{"x":0,"y":917,"w":409,"h":453},"dummy_shadow":{"x":372,"y":981,"w":230,"h":888,"op":0.47},"dummy":{"x":352,"y":875,"w":373,"h":966},
    "banner_l":{"x":0,"y":0,"w":166,"h":400},"banner_m":{"x":785,"y":0,"w":372,"h":637},"banner_r":{"x":3085,"y":0,"w":215,"h":421},
    "fern_a":{"x":68,"y":193,"w":434,"h":548,"top":[367,203]},"fern_b":{"x":541,"y":296,"w":350,"h":457,"top":[701,311]},"fern_c":{"x":2720,"y":264,"w":485,"h":592,"top":[2948,267]},
    "moss":{"x":2254,"y":431,"w":401,"h":399,"top":[2513,613]},"globe":{"x":-484,"y":1354,"w":1063,"h":708}};
  const ORDER = ['base', 'night_base', 'fire_hole', 'fire_mask', 'fire_a', 'fire_b', 'fire_c', 'shelf', 'dummy_shadow', 'dummy', 'banner_l', 'banner_m', 'fern_a', 'fern_b', 'fern_c', 'moss', 'banner_r', 'globe'];
  const GS = 1;   // the crystal ball's size, as painted
  const WINDOW = { x: 2181, y: 380, r: 250 }, FIRE = { x: 985, y: 1650 }, GLOBE = { x: 44, y: 1676, r: 292, foot: 2056 };
  const cl = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;

  let app = null, world, t = 0, ready = false, el = null;
  const parts = {}, meshes = [], air = [], embers = [], smoke = [], leaves = [];
  /* phones: the room keeps only its cloth in the wind (banners, ferns, moss) and the night's circle. The fire, its light, embers,
     smoke, dust, motes, leaves and the potion's glow are left out, and the room's motion is worked out 15 times a second */
  const LEAN = !!window.LITE; let lacc = 0;
  let potion = null, leafTex = null, leafHost = null, nextLeaf = 4, airBeam = null, airNear = null;
  let motesC = null; const mots = []; let circG = null, circBeam = null, circBeam2 = null; const circ = { t: -1, k: 0, hold: 0, col: 0xffffff, cur: 0xffffff, next: 8 };
  let nightBase = null, circleC = null, ringS = null, coreS = null, floorGlow = null, wallGlow = null; const reds = []; const night = { n: 0, to: 0 };
  const CIRCLE = { x: 1798, y: 1986, rx: 1086, ry: 222 }, NIGHT_TINT = [0x72, 0x7e, 0xb8];
  let buildCircle = null, liquid = null, globeG = null, gShadow = null, shaft = null, glowA = null, glowB = null;

  // a small canvas texture helper
  const CIRC_N = window.LITE ? 1024 : 2048;
  const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return PIXI.Texture.from(c); };

  /* ---------- wind: a gentle base and slow gusts that come and go ---------- */
  const wind = time => .6 + .25 * Math.sin(time * .31) + .2 * Math.sin(time * .13 + 1.7) + .6 * Math.max(0, Math.sin(time * .21 + .4)) ** 6 + .35 * Math.max(0, Math.sin(time * .47 + 2.2)) ** 10;

  /* ---------- a plane mesh whose vertices move every frame ---------- */
  function plane(tex, d, vx, vy, deform) {
    const m = new PIXI.MeshPlane({ texture: tex, verticesX: vx, verticesY: vy });
    m.scale.set(1 / S); m.position.set(d.x, d.y);
    const buf = m.geometry.getBuffer('aPosition'), base = Float32Array.from(buf.data), tw = tex.width, th = tex.height;
    meshes.push({ m, buf, base, tw, th, deform, d });
    return m;
  }
  function stepMeshes(time) {
    const w = wind(time);
    for (const o of meshes) { const { buf, base, tw, th, deform } = o, a = buf.data;
      for (let i = 0; i < base.length; i += 2) { const r = deform(base[i] / tw, base[i + 1] / th, time, w); a[i] = base[i] + r[0] * S; a[i + 1] = base[i + 1] + r[1] * S; }
      buf.update(); }
  }

  /* ---------- the liquid in the crystal ball ---------- */
  const LIQ_V = `in vec2 aPosition;in vec2 aUV;out vec2 vUV;uniform mat3 uProjectionMatrix;uniform mat3 uWorldTransformMatrix;uniform mat3 uTransformMatrix;
void main(){mat3 mvp=uProjectionMatrix*uWorldTransformMatrix*uTransformMatrix;gl_Position=vec4((mvp*vec3(aPosition,1.0)).xy,0.0,1.0);vUV=aUV;}`;
  const LIQ_F = `in vec2 vUV;uniform float uTime;uniform float uGlow;uniform vec3 uA;uniform vec3 uB;uniform vec3 uPA;uniform vec3 uPB;uniform float uP;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){v+=a*nz(p);p=m*p;a*=.5;}return v;}
void main(){vec2 p=vUV*2.-1.;float d=length(p);if(d>1.)discard;
  float t=uTime*.12;float an=atan(p.y,p.x);vec2 q=p*1.6;
  q=mat2(cos(t),-sin(t),sin(t),cos(t))*q;
  vec2 w=vec2(fbm(q+vec2(t*.7,-t*.4)),fbm(q+vec2(4.1,1.7)-t*.5));
  float f=fbm(q*1.3+2.4*w+vec2(0.,uTime*.05));
  float swirl=fbm(vec2(an*1.2+t*2.,d*3.-t*1.5)+w*1.5);
  vec3 col=mix(uB*.55,uB*1.25,smoothstep(.2,.75,f));
  col=mix(col,uA,smoothstep(.45,.95,f*.7+swirl*.5)*.85);
  col+=uA*pow(max(0.,1.-d),2.2)*(.35+.9*uGlow);
  vec3 pc=mix(uPB*.55,uPB*1.25,smoothstep(.2,.75,f));
  pc=mix(pc,uPA,smoothstep(.45,.95,f*.7+swirl*.5)*.85);
  pc+=uPA*pow(max(0.,1.-d),2.2)*(.35+.9*uGlow);
  float bloom=smoothstep(0.,.22,uP*1.35-d+(f-.5)*.55+(swirl-.5)*.3);
  col=mix(col,pc,bloom);
  col*=mix(1.,.35,smoothstep(.55,1.,d));
  float edge=smoothstep(1.,.93,d);
  gl_FragColor=vec4(col*edge,edge*.94);}`;
  const COL = { idle: [[.62, .45, 1.], [.12, .1, .38]], crit: [[1., .26, .42], [.42, .03, .12]], celeste: [[1., .86, .42], [.55, .3, .04]], rosy: [[1., .24, .3], [.46, .03, .08]], seraphine: [[.45, 1., .85], [.04, .3, .32]], isolde: [[.95, .55, 1.], [.3, .08, .45]] };
  const liq = { a: COL.idle[0].slice(), b: COL.idle[1].slice(), pa: COL.rosy[0].slice(), pb: COL.rosy[1].slice(), p: 0, pt: -1, glow: 0 };

  /* ---------- the hop: anticipation, a stretchy jump, a squashy landing, a little wobble ---------- */
  const hop = { t: -1, h: 46 };
  function hopPose(u) {      // u in seconds since the hop started → [lift, scaleX, scaleY]
    if (u < 0) return [0, 1, 1];
    if (u < .1) { const k = Math.sin(u / .1 * Math.PI / 2); return [0, 1 + .06 * k, 1 - .08 * k]; }
    if (u < .34) { const k = (u - .1) / .24, e = 1 - (1 - k) ** 2; return [hop.h * e, 1 - .05 * (1 - k), 1 + .08 * (1 - k)]; }
    if (u < .56) { const k = (u - .34) / .22, e = k * k; return [hop.h * (1 - e), 1 - .04 * k, 1 + .06 * k]; }
    const k = u - .56, s = Math.exp(-k * 7) * Math.cos(k * 26); return [0, 1 + .08 * s, 1 - .1 * s];
  }

  async function init(opts) {
    el = opts.el;
    try {
      app = new PIXI.Application();
      await app.init({ width: el.clientWidth || 1920, height: el.clientHeight || 1080, backgroundAlpha: 0, antialias: false, autoDensity: true, preference: 'webgl',
        resolution: Math.min(1.5, (opts.resolution || 1)) });
    } catch (e) { console.warn('background: no WebGL, keeping the still picture', e); app = null; return null; }
    app.canvas.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:block';
    /* the dummy and the crystal ball are switched off, so they are not downloaded; the night picture comes a moment after the game opens, it is only for the bonus */
    const SKIP = new Set(['dummy', 'dummy_shadow', 'globe']), LATER = new Set(['night_base']);
    const tex = {}; await Promise.all(ORDER.map(async n => { tex[n] = SKIP.has(n) || LATER.has(n) ? PIXI.Texture.EMPTY : await PIXI.Assets.load(`assets/bg1/${n}.webp`); }));
    setTimeout(() => PIXI.Assets.load('assets/bg1/night_base.webp').then(t => { if (nightBase) nightBase.texture = t; }).catch(() => 0), 2500);
    world = new PIXI.Container(); app.stage.addChild(world); layout();   /* early, so the dust knows what part of the room is on screen */
    const add = (n, obj) => { parts[n] = obj; world.addChild(obj); return obj; };
    const sprite = n => { const s = new PIXI.Sprite(tex[n]); s.scale.set(1 / S); s.position.set(L[n].x, L[n].y); return s; };

    // light textures
    const dot = canvasTex(64, 64, (x, w) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
    const warm = canvasTex(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,170,80,.9)'); g.addColorStop(.4, 'rgba(255,120,40,.35)'); g.addColorStop(1, 'rgba(255,100,30,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
    const beam = canvasTex(256, 1024, (x, w, h) => {
      for (let y = 0; y < h; y++) { const v = y / h, half = w * (.28 + .2 * v), a = Math.pow(1 - v, 1.25) * Math.min(1, v * 9) * .8;
        const g = x.createLinearGradient(w / 2 - half, 0, w / 2 + half, 0); g.addColorStop(0, 'rgba(255,238,190,0)'); g.addColorStop(.5, `rgba(255,238,190,${a})`); g.addColorStop(1, 'rgba(255,238,190,0)');
        x.fillStyle = g; x.fillRect(0, y, w, 1); } });
    const shadowTex = canvasTex(256, 64, (x) => { const g = x.createRadialGradient(128, 32, 0, 128, 32, 128); g.addColorStop(0, 'rgba(20,12,8,.75)'); g.addColorStop(.55, 'rgba(20,12,8,.3)'); g.addColorStop(1, 'rgba(20,12,8,0)'); x.setTransform(1, 0, 0, .25, 0, 24); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });

    add('base', sprite('base'));
    // the bonus room at night: the same room in moonlight, a summoning circle glowing on the floor, red light on the walls
    nightBase = new PIXI.Sprite(tex.night_base); nightBase.scale.set(2); nightBase.alpha = 0; world.addChild(nightBase);
    const gauss = (rgb, a0) => canvasTex(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); for (let i = 0; i <= 12; i++) { const u = i / 12; g.addColorStop(u, `rgba(${rgb},${a0 * Math.exp(-u * u * 5.5) * (1 - u)})`); } x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
    const soft = gauss('255,255,255', 1), softBlue = gauss('130,165,255', .9);
    const blueTex = canvasTex(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(120,160,255,.9)'); g.addColorStop(.45, 'rgba(90,120,255,.3)'); g.addColorStop(1, 'rgba(80,100,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
    const redTex = canvasTex(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,50,80,.85)'); g.addColorStop(.5, 'rgba(230,30,70,.28)'); g.addColorStop(1, 'rgba(200,20,60,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
    floorGlow = new PIXI.Sprite(softBlue); floorGlow.anchor.set(.5); floorGlow.position.set(CIRCLE.x, CIRCLE.y); floorGlow.scale.set(CIRCLE.rx * 2.6 / 256, CIRCLE.ry * 3.4 / 256); floorGlow.blendMode = 'add'; floorGlow.alpha = 0; world.addChild(floorGlow);
    wallGlow = new PIXI.Sprite(softBlue); wallGlow.anchor.set(.5); wallGlow.position.set(CIRCLE.x, CIRCLE.y - 520); wallGlow.scale.set(14, 6); wallGlow.blendMode = 'add'; wallGlow.alpha = 0; world.addChild(wallGlow);
    for (const [x, y, sx, sy, ph] of [[230, 1000, 6, 9, 0], [1560, 1080, 5, 8, 1.7], [2900, 1050, 6, 9, 3.1], [930, 560, 7, 4, 4.4], [2350, 1240, 6, 5, 2.2]]) { const r = new PIXI.Sprite(redTex); r.anchor.set(.5); r.position.set(x, y); r.scale.set(sx, sy); r.blendMode = 'add'; r.alpha = 0; world.addChild(r); reds.push({ s: r, ph }); }
    circleC = new PIXI.Container(); circleC.position.set(CIRCLE.x, CIRCLE.y); circleC.scale.set(CIRCLE.rx / 1000, CIRCLE.ry / 1000); circleC.alpha = 0; world.addChild(circleC);
    /* the incantation circle is two 2048px textures drawn on a canvas: built once the game is quiet, not while it opens */
    ringS = new PIXI.Sprite(PIXI.Texture.EMPTY); coreS = new PIXI.Sprite(PIXI.Texture.EMPTY);
    /* built in small steps, each in a quiet moment, so no single frame pays for it; the bonus finishes whatever is left at once */
    const CS = [() => { ringS.texture = circleTex('ring'); ringS.scale.set(2048 / CIRC_N); }, () => { coreS.texture = circleTex('core'); coreS.scale.set(2048 / CIRC_N); }];
    /* once built, its pictures are sent to the graphics chip at once (they would otherwise go up the first time the bonus shows
       the circle: a visible hitch as the bonus opens) */
    const upAll = () => { try { const T = app.renderer.texture, w = o => { const t = o.texture; if (t && t.source && t.source.resource && T.getGlSource) T.getGlSource(t.source); if (o.children) o.children.forEach(w); }; w(circleC); if (circG) w(circG); } catch (e) {} };
    buildCircle = () => { while (CS.length) CS.shift()(); upAll(); };
    const idleStep = () => { if (!CS.length) return upAll(); CS.shift()(); (window.requestIdleCallback || (f => setTimeout(f, 200)))(idleStep, { timeout: 3000 }); };
    /* built behind the loading screen when there is one; otherwise in quiet moments */
    if (window.SUSU_LOADING) setTimeout(() => { if (window.SUSU_LOADING) buildCircle(); else idleStep(); }, 0);
    else setTimeout(() => (window.requestIdleCallback || (f => setTimeout(f, 200)))(idleStep, { timeout: 3000 }), 6000);
    for (const c of [ringS, coreS]) { c.anchor.set(.5); c.blendMode = 'add'; circleC.addChild(c); }
    /* a soft glow of the circle itself (a blurred copy under it), and a column of light that rises from it into the room
       when it casts: on connections, on a heroine's power, and now and then by itself */
    circG = new PIXI.Container(); circG.position.copyFrom(circleC.position); circG.scale.copyFrom(circleC.scale); circG.alpha = 0;
    const gR = new PIXI.Sprite(PIXI.Texture.EMPTY), gC = new PIXI.Sprite(PIXI.Texture.EMPTY); for (const c of [gR, gC]) { c.anchor.set(.5); c.blendMode = 'add'; circG.addChild(c); }
    try { circG.filters = [new PIXI.BlurFilter({ strength: 14, quality: 3 })]; } catch (e) {}
    world.addChildAt(circG, world.getChildIndex(circleC));
    /* the glow is the circle blurred once, ahead of time (a blurred picture turns exactly like a blurred turning picture), instead of a
       full-screen blur pass every frame; browsers without canvas filters keep the live blur */
    /* baked at half size: once blurred the glow holds no fine detail, so a quarter of the pixels shows the same picture */
    const bake = tex => { try { const src = tex.source.resource, c = document.createElement('canvas'); c.width = src.width / 2; c.height = src.height / 2; const x = c.getContext('2d');
        if (!('filter' in x)) return null; x.filter = `blur(${Math.round(15 * src.width / 2048)}px)`; x.drawImage(src, 0, 0, c.width, c.height); return PIXI.Texture.from(c); } catch (e) { return null; } };
    let br = null; CS.push(() => { br = bake(ringS.texture); }, () => { const bc = br && bake(coreS.texture);
      if (br && bc) { gR.texture = br; gC.texture = bc; circG.filters = null; gR.scale.set(4096 / CIRC_N); gC.scale.set(4096 / CIRC_N); }
      else { gR.texture = ringS.texture; gC.texture = coreS.texture; gR.scale.set(2048 / CIRC_N); gC.scale.set(2048 / CIRC_N); } });
    circG._r = gR; circG._c = gC;
    const colTex = canvasTex(128, 1024, (x, w, h) => { for (let y = 0; y < h; y++) { const v = y / h, a = Math.pow(v, 1.6) * Math.min(1, (1 - v) * 14);
        const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, `rgba(255,255,255,${a})`); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, y, w, 1); } });
    /* a cone: narrow at the circle, opening as it rises, so its light spills past the board onto the walls */
    const coneTex = canvasTex(512, 1024, (x, w, h) => { for (let y = 0; y < h; y++) { const v = y / h, half = w * (.5 - .36 * v), a = (.55 + .45 * Math.pow(v, 1.4)) * Math.min(1, (1 - v) * 10) * Math.min(1, v * 2 + .45);
        const g = x.createLinearGradient(w / 2 - half, 0, w / 2 + half, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, `rgba(255,255,255,${a})`); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, y, w, 1); } });
    circBeam = new PIXI.Sprite(coneTex); circBeam.anchor.set(.5, 1); circBeam.position.set(CIRCLE.x, CIRCLE.y + 20); circBeam.blendMode = 'add'; circBeam.alpha = 0; circBeam.width = 3000; circBeam.height = 2100; world.addChild(circBeam);
    /* little magic motes drifting about the room at night, glowing softly in the circle's colour */
    motesC = new PIXI.Container(); motesC.alpha = 0; world.addChild(motesC);
    for (let i = 0; i < 10; i++) { const m = new PIXI.Sprite(soft); m.anchor.set(.5); m.blendMode = 'add'; motesC.addChild(m);
      mots.push({ s: m, x: Math.random() * ART_W, y: 500 + Math.random() * 1600, vx: (Math.random() - .5) * 14, vy: -8 - Math.random() * 18, r: 10 + Math.random() * 22, ph: Math.random() * 6, f: .6 + Math.random() * 1.6 }); }
    circBeam2 = new PIXI.Sprite(colTex); circBeam2.anchor.set(.5, 1); circBeam2.position.set(CIRCLE.x, CIRCLE.y + 20); circBeam2.blendMode = 'add'; circBeam2.alpha = 0; circBeam2.width = CIRCLE.rx * .5; circBeam2.height = 2100; world.addChild(circBeam2);
    // the fire: the dark hearth, then three flame layers that lick upward
    add('fire_hole', sprite('fire_hole'));
    const flame = (amp, sp, ph) => (u, v, time) => { const top = Math.pow(1 - v, 1.5); return [top * amp * (Math.sin(time * sp + v * 8 + ph) * .65 + Math.sin(time * sp * 1.9 + v * 15 + ph * 2) * .35), -top * amp * .5 * (.5 + .5 * Math.sin(time * sp * 1.3 + ph))]; };
    // the flames stay inside the hearth's opening, as in the painting (they were clipped to it)
    const fireC = new PIXI.Container(); world.addChild(fireC); const fmask = new PIXI.Sprite(tex.fire_mask); fmask.scale.set(1 / S); fmask.position.set(L.fire_hole.x, L.fire_hole.y); fireC.addChild(fmask); fireC.mask = fmask;   // the mask is white: masks read the red channel
    for (const [n, a, sp, ph, vx, vy] of [['fire_a', 16, 6.1, 0, 8, 10], ['fire_b', 13, 7.3, 1.7, 8, 10], ['fire_c', 9, 8.9, 3.1, 6, 8]]) { const m = plane(tex[n], L[n], vx, vy, flame(a, sp, ph)); parts[n] = m; fireC.addChild(m); }
    // the fire lights the room a little
    glowA = new PIXI.Sprite(warm); glowA.anchor.set(.5); glowA.position.set(FIRE.x, FIRE.y - 40); glowA.scale.set(5.2); glowA.blendMode = 'add'; world.addChild(glowA);
    glowB = new PIXI.Sprite(warm); glowB.anchor.set(.5); glowB.position.set(FIRE.x + 40, 1900); glowB.scale.set(6.5, 1.4); glowB.blendMode = 'add'; world.addChild(glowB);
    add('shelf', sprite('shelf'));
    // the dummy and its shadow, breathing slowly from the foot of the stake
    const dsh = sprite('dummy_shadow'); dsh.alpha = L.dummy_shadow.op; dsh.blendMode = 'multiply'; dsh.anchor.set(.5, 1); dsh.position.set(L.dummy_shadow.x + L.dummy_shadow.w / 2, L.dummy_shadow.y + L.dummy_shadow.h); add('dummy_shadow', dsh);
    const dm = sprite('dummy'); dm.anchor.set(.5, 1); dm.position.set(L.dummy.x + L.dummy.w / 2, L.dummy.y + L.dummy.h); add('dummy', dm);
    dm.visible = dsh.visible = false;   // the training dummy is left out: it took too much room on the left
    // banners, fixed at the top, the cloth waving more toward the tips
    const banner = (amp, ph) => (u, v, time, w) => { const k = Math.pow(v, 1.5); return [k * amp * (.55 + .45 * w) * (Math.sin(time * 1.25 - v * 3.2 + ph) * .7 + Math.sin(time * 2.3 - v * 5.5 + u * 2 + ph) * .3), k * amp * .12 * Math.sin(time * 1.6 + u * 3 + ph)]; };
    add('banner_l', plane(tex.banner_l, L.banner_l, 6, 14, banner(30, 0)));
    add('banner_m', plane(tex.banner_m, L.banner_m, 10, 18, banner(44, 1.3)));
    // ferns: fronds sway around where they hang from
    const fern = (d, amp, ph) => (u, v, time, w) => { const x = d.x + u * d.w, y = d.y + v * d.h, dx = x - d.top[0], dy = y - d.top[1], r = Math.min(1, Math.hypot(dx, dy) / Math.max(d.w, d.h)), k = Math.pow(r, 1.35);
      const s = (Math.sin(time * 1.1 + r * 2.6 + ph) * .55 + Math.sin(time * 2.4 + r * 5 + ph * 1.7) * .25) * (.45 + .55 * w);
      return [k * amp * s, k * amp * .35 * Math.sin(time * 1.3 + r * 3 + ph) * (.4 + .6 * w)]; };
    add('fern_a', plane(tex.fern_a, L.fern_a, 14, 16, fern(L.fern_a, 38, 0)));
    add('fern_b', plane(tex.fern_b, L.fern_b, 12, 14, fern(L.fern_b, 34, 2.1)));
    add('fern_c', plane(tex.fern_c, L.fern_c, 14, 16, fern(L.fern_c, 40, 4.2)));
    add('moss', plane(tex.moss, L.moss, 10, 6, (u, v, time, w) => [Math.pow(v, 1.4) * 9 * Math.sin(time * 1.4 + u * 4) * (.5 + .5 * w), 0]));
    add('banner_r', plane(tex.banner_r, L.banner_r, 6, 14, banner(30, 2.6)));

    // the shaft of light from the round window
    shaft = new PIXI.Sprite(beam); shaft.anchor.set(.5, 0); shaft.position.set(WINDOW.x, WINDOW.y); shaft.rotation = BEAM.ang; shaft.scale.set(3.6, 2.2); shaft.blendMode = 'add'; world.addChild(shaft);
    /* the air of the room. Dust is only seen where light catches it, so there is very little of it: a few fine motes that show while
       they cross the window's shaft and fade as they leave it, and a few large blurred ones close to the lens, barely there.
       Each one eases in, lives a while and eases out (nothing blinks), and they all ride the same slow curling air (see stepAir).
       The textures are drawn once, small: soft uneven flecks and blurred discs, never a hard-edged circle, never a halo. */
    const fleck = (l) => canvasTex(16, 16, (x) => { const im = x.createImageData(16, 16), d = im.data;
      for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) { const px = i - 7.5, py = j - 7.5; let a = 0;
        for (const [ox, oy, sg, w] of l) a += w * Math.exp(-((px - ox) ** 2 + (py - oy) ** 2) / (2 * sg * sg));
        const r = Math.hypot(px, py), e = cl((7.5 - r) / 2.5, 0, 1), o = (j * 16 + i) * 4; d[o] = d[o + 1] = d[o + 2] = 255; d[o + 3] = Math.round(255 * Math.min(1, a) * e * e * (3 - 2 * e)); }
      x.putImageData(im, 0, 0); });
    const disc = (p1, p2, p3, g) => canvasTex(64, 64, (x) => { const im = x.createImageData(64, 64), d = im.data;
      for (let j = 0; j < 64; j++) for (let i = 0; i < 64; i++) { const px = i - 31.5, py = j - 31.5, th = Math.atan2(py, px), R = 28 * (1 + .05 * Math.sin(2 * th + p1) + .032 * Math.sin(3 * th + p2) + .018 * Math.sin(5 * th + p3));
        const q = cl((Math.hypot(px, py) / R - .42) / .58, 0, 1), o = (j * 64 + i) * 4; d[o] = d[o + 1] = d[o + 2] = 255;
        d[o + 3] = Math.round(255 * (1 - q * q * (3 - 2 * q)) * (.84 + .16 * (px * Math.cos(g) + py * Math.sin(g)) / 28)); }
      x.putImageData(im, 0, 0); });
    const fleckT = [fleck([[0, 0, 1.9, 1]]), fleck([[-1.2, .5, 1.5, .85], [1.2, -.5, 1.5, .85]]), fleck([[-.4, .3, 1.8, 1], [1.9, -1.3, 1.1, .6]])], discT = [disc(.4, 2.1, 4.4, .8), disc(3.3, .7, 1.9, 3.6)];
    airBeam = new PIXI.Container(); airBeam.tint = 0xfff1d2; world.addChild(airBeam);
    const mote = (host, tex, kind, i, n) => { const sp = new PIXI.Sprite(tex); sp.anchor.set(.5); sp.blendMode = 'add'; sp.alpha = 0; host.addChild(sp);
      const m = { s: sp, kind, big: i % 2, x: 0, y: 0, age: 0, life: 1, sz: 1, a: 0, ph: Math.random() * 6.3, dep: 1, vr: 0 }; seedMote(m, (i + Math.random() * .6) / n); air.push(m); };
    for (let i = 0; i < 11; i++) mote(airBeam, fleckT[i % 3], 0, i, 11);    // fine, in focus
    for (let i = 0; i < 5; i++) mote(airBeam, fleckT[i % 3], 1, i, 5);      // a little nearer: larger, softer, fainter
    const motes = new PIXI.Container(); world.addChild(motes);
    for (let i = 0; i < 16; i++) { const s = new PIXI.Sprite(dot); s.anchor.set(.5); s.blendMode = 'add'; s.tint = 0xffa24a; motes.addChild(s); embers.push({ s, life: Math.random() * 1.6, max: 1.2 + Math.random() * .8, x: 0, y: 0, vx: 0, vy: 0 }); }
    // thin smoke drifting up from the hearth
    for (let i = 0; i < 7; i++) { const s = new PIXI.Sprite(dot); s.anchor.set(.5); s.tint = 0xd8cfc4; motes.addChild(s); smoke.push({ s, life: i * .9, max: 6 + Math.random() * 2, x: 0, y: 0 }); }
    // the potion on the shelf glows softly
    potion = new PIXI.Sprite(dot); potion.anchor.set(.5); potion.position.set(285, 1142); potion.blendMode = 'add'; potion.tint = 0xc56bff; world.addChild(potion);
    // now and then a leaflet lets go of a fern and drifts down
    leafTex = canvasTex(40, 18, (x) => { x.translate(20, 9); x.fillStyle = '#7fa53a'; x.strokeStyle = '#2f3b14'; x.lineWidth = 1.6; x.beginPath(); x.ellipse(0, 0, 16, 6, 0, 0, Math.PI * 2); x.fill(); x.stroke(); x.beginPath(); x.moveTo(-14, 0); x.lineTo(14, 0); x.lineWidth = 1; x.stroke(); });

    // the crystal ball: its shadow on the table, then the ball (liquid inside the glass) that can hop
    leafHost = new PIXI.Container(); world.addChild(leafHost);
    gShadow = new PIXI.Sprite(shadowTex); gShadow.anchor.set(.5); gShadow.position.set(GLOBE.x + 10, GLOBE.foot - 4); gShadow.scale.set(2.9, 1.5); gShadow.alpha = .85; world.addChild(gShadow);
    globeG = new PIXI.Container(); globeG.pivot.set(GLOBE.x, GLOBE.foot); globeG.position.set(GLOBE.x, GLOBE.foot); world.addChild(globeG);
    const geom = new PIXI.Geometry({ attributes: { aPosition: [-1, -1, 1, -1, 1, 1, -1, 1], aUV: [0, 0, 1, 0, 1, 1, 0, 1] }, indexBuffer: [0, 1, 2, 0, 2, 3] });
    const shader = PIXI.Shader.from({ gl: { vertex: LIQ_V, fragment: LIQ_F }, resources: { u: { uTime: { value: 0, type: 'f32' }, uGlow: { value: 0, type: 'f32' }, uA: { value: liq.a, type: 'vec3<f32>' }, uB: { value: liq.b, type: 'vec3<f32>' }, uPA: { value: liq.pa, type: 'vec3<f32>' }, uPB: { value: liq.pb, type: 'vec3<f32>' }, uP: { value: 0, type: 'f32' } } } });
    liquid = new PIXI.Mesh({ geometry: geom, shader }); liquid.position.set(GLOBE.x, GLOBE.y); liquid.scale.set(GLOBE.r * .955); globeG.addChild(liquid);
    const glass = sprite('globe'); globeG.addChild(glass); parts.globe = glass;
    globeG.visible = gShadow.visible = false;   // the crystal ball is left out too (its code stays, ready to come back)
    airNear = new PIXI.Container(); airNear.tint = 0xffefd4; world.addChild(airNear);
    for (let i = 0; i < 6; i++) mote(airNear, discT[i % 2], 2, i, 6);        // close to the lens: large, out of focus, very faint

    if (LEAN) for (const o of [fireC, glowA, glowB, motes, airBeam, airNear, leafHost, potion, motesC]) o.visible = false;
    layout(); addEventListener('resize', layout); addEventListener('stagelayout', layout);
    for (const o of world.children) if (!o.visible) o._keepOff = true;   /* what is switched off stays off */
    app.ticker.add(tick);
    ready = true;
    return api;
  }

  function circleTex(kind) {
    let seed = kind === 'ring' ? 11 : 29; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, TAU = Math.PI * 2;
    /* drawn at half size in light mode: a quarter of the work and memory, the glow hides the difference */
    const N = CIRC_N, q = N / 2048;
    return canvasTex(N, N, (x) => { x.scale(q, q); x.translate(1024, 1024); x.lineCap = x.lineJoin = 'round'; x.shadowColor = 'rgba(110,150,255,1)';
      const ring = (r, lw) => { x.lineWidth = lw; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.stroke(); };
      const glyph = (sz) => { const n = 2 + ((rnd() * 3) | 0); x.beginPath(); for (let i = 0; i < n; i++) { const a = [rnd() - .5, rnd() - .5], b = [rnd() - .5, rnd() - .5]; x.moveTo(a[0] * sz, a[1] * sz); if (rnd() < .3) x.arc(a[0] * sz, a[1] * sz, sz * .18, 0, TAU); else x.lineTo(b[0] * sz, b[1] * sz); } x.stroke(); };
      const band = (r, n, sz, lw) => { x.lineWidth = lw; const s0 = seed; for (let i = 0; i < n; i++) { x.save(); x.rotate(i / n * TAU); x.translate(0, -r); glyph(sz); x.restore(); } seed = s0; };
      const draw = () => {
        if (kind === 'ring') { ring(990, 12); ring(955, 4); band(925, 84, 34, 4.5); ring(893, 4); ring(860, 9); }
        else { ring(720, 8); ring(690, 3); band(660, 60, 24, 3.5); ring(630, 3);
          // a seven-pointed star, with a small circle at each point
          x.lineWidth = 6; x.beginPath(); for (let i = 0; i <= 7; i++) { const a = -Math.PI / 2 + i * 3 / 7 * TAU, px = Math.cos(a) * 630, py = Math.sin(a) * 630; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke();
          for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i + .5) / 7 * TAU; x.save(); x.translate(Math.cos(a) * 470, Math.sin(a) * 470); x.lineWidth = 5; x.beginPath(); x.arc(0, 0, 62, 0, TAU); x.stroke(); x.lineWidth = 4; x.rotate(a + Math.PI / 2); glyph(54); x.restore(); }
          ring(270, 7); ring(230, 3); band(250, 30, 16, 3); ring(120, 4); }
      };
      x.strokeStyle = 'rgba(160,190,255,.55)'; x.shadowBlur = 46 * q; draw(); x.strokeStyle = '#e8f0ff'; x.shadowBlur = 14 * q; draw(); });
  }
  /* the shaft's geometry in art space: it leaves the window at BEAM.ang, BEAM.len long, its lit half-width growing from 28 % to 48 % of BEAM.w */
  const BEAM = { ang: .62, len: 1024 * 2.2, w: 256 * 3.6 }, BCA = Math.cos(BEAM.ang), BSA = Math.sin(BEAM.ang);
  const view = { x0: 0, y0: 0, x1: ART_W, y1: ART_H, px: 2 };   // what the screen shows of the room, and the size of one drawn pixel, in art units (set by layout)
  /* a mote starts a new life (always while it is invisible). k: how far into its life it starts, when the room opens.
     kind 0 and 1 live in and around the shaft; kind 2 anywhere in view, close to the lens */
  function seedMote(m, k) {
    const r = Math.random;
    if (m.kind === 2) { m.x = lerp(view.x0 - 80, view.x1 + 80, r()); m.y = lerp(view.y0 + 60, view.y1 - 40, r()); m.life = 17 + r() * 12; if (m.big) { m.sz = 150 + r() * 90; m.a = .07 + r() * .025; m.dep = 2; } else { m.sz = 70 + r() * 55; m.a = .1 + r() * .04; m.dep = 1.5; } m.vr = (r() - .5) * .08; m.s.rotation = r() * 6.3; }
    else { const u = .04 + .92 * r(), v = (r() * 2 - 1) * 1.12, half = BEAM.w * (.28 + .2 * u) * v, al = u * BEAM.len;
      m.x = WINDOW.x - BSA * al + BCA * half; m.y = WINDOW.y + BCA * al + BSA * half; m.life = 11 + r() * 9; m.s.rotation = r() * 6.3; m.vr = 0;
      if (m.kind) { m.sz = 20 + r() * 10; m.a = .28 + r() * .17; m.dep = 1.25; } else { m.sz = 11 + r() * 5; m.a = .6 + r() * .35; m.dep = 1; } }
    m.age = (k || 0) * m.life;
  }
  /* the slow air: one gentle, divergence-free swirl for the whole room (the curl of a stream function that changes slowly), so the
     motes curl together the way air moves, plus a little of the wind's gusts and a trace of settling. The fine motes move a few
     art px a second (at most about one screen pixel a frame at 15 frames a second), the near ones up to twice that. Nothing is allocated here. */
  const AK1 = 6.283 / 1500, AK2 = 6.283 / 980, AK3 = 6.283 / 2300;
  function stepAir(dt) {
    const gust = (wind(t) - .6) * 4, nn = night.n, sh = shaft.alpha / .8;
    for (let i = 0; i < air.length; i++) { const m = air[i], sp = m.s;
      m.age += dt; if (m.age >= m.life) seedMote(m, 0);
      const a1 = m.x * AK1 + t * .11, b1 = m.y * AK2 + t * .07 + 1.3, c1 = (m.x + m.y) * AK3 - t * .05 + m.ph * .15;
      m.x += (-Math.sin(a1) * Math.sin(b1) * 9 + Math.cos(c1) * 5 + gust + Math.sin(t * .23 + m.ph) * 1.6) * m.dep * dt;
      m.y += (-Math.cos(a1) * Math.cos(b1) * 6 - Math.cos(c1) * 5 + 1.4 + Math.cos(t * .19 + m.ph * 1.7) * 1.6) * m.dep * dt;
      const k = m.age / m.life, f = k < .24 ? k / .24 : k > .66 ? (1 - k) / .34 : 1; let e = f * f * (3 - 2 * f);
      if (m.kind === 2) { sp.rotation += m.vr * dt; sp.scale.set(m.sz / 64); e *= 1 - .45 * nn; }
      else { /* how much of the shaft's light reaches it: full on the axis, none at the edge, rising just under the window and thinning along the shaft */
        const dx = m.x - WINDOW.x, dy = m.y - WINDOW.y, u = (dy * BCA - dx * BSA) / BEAM.len, q = 1 - Math.abs(dx * BCA + dy * BSA) / (BEAM.w * (.28 + .2 * u));
        if (u <= 0 || u >= 1 || q <= 0) { e = 0; if (q < -.35 || u < -.04 || u > 1.04) m.age = m.life; }   // well outside the light: it starts again inside, unseen
        else e *= q * q * (3 - 2 * q) * Math.min(1, u * 7) * (1 - u * u) * sh;
        sp.scale.set(Math.max(m.sz, view.px * (m.kind ? 10 : 5.5)) / 16); }
      sp.position.set(m.x, m.y); sp.alpha = m.a * e; }
  }

  function layout() {
    if (!app) return; const W = window.SCW || window.STW || 1920, H = window.SCH || window.STH || 1080, port = !!window.PORT;   /* the room fills the whole screen, past the game's frame */
    app.renderer.resize(W, H);
    const k = Math.max(W / ART_W, H / ART_H); world.scale.set(k);
    world.position.set((W - ART_W * k) * (port ? .02 : .5), (H - ART_H * k) * (port ? .5 : .72));
    view.x0 = -world.position.x / k; view.y0 = -world.position.y / k; view.x1 = view.x0 + W / k; view.y1 = view.y0 + H / k; view.px = 1 / (k * app.renderer.resolution);
  }

  const mixTint = (k) => (Math.round(255 + (NIGHT_TINT[0] - 255) * k) << 16) | (Math.round(255 + (NIGHT_TINT[1] - 255) * k) << 8) | Math.round(255 + (NIGHT_TINT[2] - 255) * k);
  const lerpCol = (a, b, k) => { const c = (s) => [(s >> 16) & 255, (s >> 8) & 255, s & 255], A = c(a), B = c(b); return (Math.round(A[0] + (B[0] - A[0]) * k) << 16) | (Math.round(A[1] + (B[1] - A[1]) * k) << 8) | Math.round(A[2] + (B[2] - A[2]) * k); };
  const ITEMS = ['shelf', 'dummy', 'banner_l', 'banner_m', 'banner_r', 'fern_a', 'fern_b', 'fern_c', 'moss', 'globe'];
  let spin = 0;
  /* the circle casts: col is the light's colour, k how strong, hold how long it stays lit */
  function castCircle(col, k, hold) { if (circ.t >= 0 && circ.t < .18 + circ.hold && k < circ.k) return; circ.t = 0; circ.k = k; circ.hold = hold; circ.col = col; }
  function stepNight(dt) {
    const prev = night.n; night.n += (night.to - night.n) * (1 - Math.exp(-dt * 2.6)); if (Math.abs(night.to - night.n) < .002) night.n = night.to;
    const n = night.n; nightBase.alpha = n; parts.base.alpha = n >= .999 ? 0 : 1;   /* the night room is opaque: the day room under it is not drawn */
    if (n !== prev || n > 0) { const tint = mixTint(n); for (const k of ITEMS) parts[k].tint = tint; parts.fire_hole.tint = lerpCol(0xffffff, 0x2a2c40, n); parts.dummy_shadow.alpha = .47 * (1 - .4 * n);
      shaft.tint = lerpCol(0xffffff, 0x8fb0ff, n); airBeam.tint = lerpCol(0xfff1d2, 0xc9d8ff, n); airNear.tint = lerpCol(0xffefd4, 0xb9c8f2, n); }
    const pulse = .82 + .18 * Math.sin(t * 1.3);
    /* the cast: a quick rise, a hold for powers, a slow fade; the colour eases toward the cast's and back to its own */
    circ.boost = Math.max(0, (circ.boost || 0) - dt * .06);   // the connection glow fades slowly
    let e = 0; if (circ.t >= 0) { circ.t += dt; const u = circ.t; e = u < .18 ? u / .18 : u < .18 + circ.hold ? 1 : Math.max(0, 1 - (u - .18 - circ.hold) / 1.5); e = e * e * (3 - 2 * e); if (e <= 0 && u > .2) circ.t = -1; }
    circ.cur = lerpCol(0xffffff, circ.col, Math.min(1, e * 1.2)); const ek = e * circ.k;
    spin += dt * (1 + 6 * ek);
    const bo = circ.boost || 0; circleC.alpha = n * Math.min(1, pulse * (1 + bo) + .5 * ek); ringS.rotation = spin * .02; coreS.rotation = -spin * .035; ringS.tint = coreS.tint = circ.cur;
    const sc = 1 + .04 * ek; circleC.scale.set(CIRCLE.rx / 1000 * sc, CIRCLE.ry / 1000 * sc);
    if (circG) { circG.alpha = n * ((.55 + .12 * Math.sin(t * 1.3)) * (1 + bo) + .9 * ek); circG.scale.copyFrom(circleC.scale); circG._r.rotation = ringS.rotation; circG._c.rotation = coreS.rotation; circG._r.tint = circG._c.tint = circ.cur;
      circBeam.alpha = n * .75 * ek; circBeam.tint = circ.cur; circBeam.width = 2600 + 600 * ek; circBeam2.alpha = n * .6 * ek * (.85 + .15 * Math.sin(t * 9)); circBeam2.tint = lerpCol(circ.cur, 0xffffff, .5); }
    floorGlow.alpha = n * ((.6 + .12 * Math.sin(t * 1.3)) * (1 + bo) + .4 * ek); floorGlow.tint = circ.cur;
    if (motesC && !LEAN) { motesC.alpha = n; if (n > .01) for (const m of mots) { m.x += (m.vx + Math.sin(t * .4 + m.ph) * 10) * dt; m.y += m.vy * dt * (1 + 2 * ek);
        if (m.y < 250) { m.y = 2100; m.x = Math.random() * ART_W; } if (m.x < -40) m.x += ART_W + 80; if (m.x > ART_W + 40) m.x -= ART_W + 80;
        const tw = .5 + .5 * Math.sin(t * m.f + m.ph); m.s.position.set(m.x, m.y); m.s.scale.set(m.r * 2.2 * (.8 + .4 * tw) / 128); m.s.alpha = (.25 + .55 * tw) * (1 + .8 * ek); m.s.tint = lerpCol(0xc7b8ff, circ.cur, .6 * Math.min(1, ek * 2) + .25); } }
    wallGlow.alpha = n * (.16 + .05 * Math.sin(t * 1.3 + .5) + .55 * ek); wallGlow.tint = circ.cur;
    for (const r of reds) r.s.alpha = n * (.17 + .07 * Math.sin(t * .7 + r.ph));
    return 1 - n;
  }
  function tick(tk) {
    let dt = Math.min(.1, tk.deltaMS / 1000); if (LEAN) { lacc += dt; if (lacc < 1 / 16) return; dt = Math.min(.1, lacc); lacc = 0; }
    t += dt; const day = stepNight(dt);
    /* a layer at zero alpha is skipped entirely: by day the night's blurred circle, beams and glows cost nothing */
    for (const o of world.children) if (!o._keepOff) o.visible = o.alpha > .003;
    stepMeshes(t);
    // fire light flicker
    const fl = .5 + .25 * Math.sin(t * 9.1) + .15 * Math.sin(t * 13.7 + 1) + .1 * Math.sin(t * 23 + 2);
    glowA.alpha = (.2 + .07 * fl) * day; glowB.alpha = (.12 + .05 * fl) * day;
    parts.fire_c.alpha = (.82 + .18 * fl) * day; parts.fire_b.alpha = (.92 + .08 * Math.sin(t * 7.7)) * day; parts.fire_a.alpha = day;
    // the dummy breathes
    const br = Math.sin(t * 1.25), wv = wind(t), sway = .02 * Math.sin(t * .9) * (.55 + .45 * wv) + .012 * Math.sin(t * 1.7 + 1) * wv + .006 * (wv - .6);
    parts.dummy.scale.set((1 - .003 * br) / S, (1 + .009 * br) / S); parts.dummy.rotation = sway;
    parts.dummy_shadow.scale.set((1 - .002 * br) / S, (1 + .007 * br) / S); parts.dummy_shadow.skew.x = -sway * .9;
    // the shaft breathes a little, as clouds pass; the dust in it follows the light
    const cloud = .8 + .12 * Math.sin(t * .23) + .08 * Math.sin(t * .61 + 1) - .3 * Math.max(0, Math.sin(t * .09 + 2)) ** 8; shaft.alpha = cloud * (1 - .55 * night.n);
    const wv2 = wind(t);
    if (LEAN) return;
    stepAir(dt);
    for (const p of smoke) { p.life += dt; if (p.life > p.max) { p.life = 0; p.max = 6 + Math.random() * 2; p.x = FIRE.x + (Math.random() - .5) * 60; p.y = 1420; }
      const k = p.life / p.max; p.s.position.set(p.x + Math.sin(t * .7 + p.max) * 30 * k + (wv2 - .6) * 60 * k, p.y - 260 * k); p.s.scale.set((40 + 140 * k) / 32); p.s.alpha = Math.sin(k * Math.PI) * .07 * day; }
    potion.scale.set((150 + 14 * Math.sin(t * 1.9)) / 32); potion.alpha = .22 + .08 * Math.sin(t * 1.9) + .04 * Math.sin(t * 5.3);
    if ((nextLeaf -= dt) < 0) { nextLeaf = 5 + Math.random() * 7; const f = [L.fern_a, L.fern_b, L.fern_c][(Math.random() * 3) | 0], sp = new PIXI.Sprite(leafTex); sp.anchor.set(.5); leafHost.addChild(sp);
      leaves.push({ s: sp, x: f.x + f.w * (.2 + Math.random() * .6), y: f.y + f.h * (.55 + Math.random() * .35), r: Math.random() * 6, life: 0, ph: Math.random() * 6 }); }
    for (let i = leaves.length - 1; i >= 0; i--) { const l = leaves[i]; l.life += dt; l.x += (Math.sin(l.life * 1.6 + l.ph) * 50 + (wv2 - .4) * 40) * dt; l.y += (55 + 25 * Math.sin(l.life * 3.2 + l.ph)) * dt;
      l.s.position.set(l.x, l.y); l.s.rotation = Math.sin(l.life * 1.6 + l.ph) * .9 + l.r; l.s.scale.set(1.3, 1.3 * (.55 + .45 * Math.cos(l.life * 3.2 + l.ph))); l.s.alpha = Math.min(1, l.life * 3) * Math.max(0, 1 - l.life / 1.5);
      if (l.life > 1.5 || l.y > 2030) { l.s.destroy(); leaves.splice(i, 1); } }
    for (const e of embers) { e.life += dt; if (e.life > e.max) { e.life = 0; e.max = 1.1 + Math.random() * .9; e.x = FIRE.x + (Math.random() - .5) * 120; e.y = 1560 + Math.random() * 40; e.vx = (Math.random() - .5) * 30; e.vy = -(60 + Math.random() * 70); }
      e.x += (e.vx + Math.sin(t * 3 + e.max * 9) * 18) * dt; e.y += e.vy * dt; const k = e.life / e.max; e.s.position.set(e.x, e.y); e.s.scale.set((5 - 3 * k) / 32); e.s.alpha = Math.sin(Math.min(1, k) * Math.PI) * .8 * day; }
    // the crystal ball: colour easing back to its own when a power has passed, and the hop
    // the power colour blooms out from the centre in .45 s, holds a moment, and recedes in about a second
    if (liq.pt >= 0) { liq.pt += dt; const u = liq.pt; liq.p = u < .45 ? 1 - (1 - u / .45) ** 3 : u < 1.05 ? 1 : Math.max(0, 1 - ((u - 1.05) / 1.0) ** 1.4); if (u > 2.1) { liq.pt = -1; liq.p = 0; } }
    liq.glow = Math.max(0, liq.glow - dt * 1.1);
    const U = liquid.shader.resources.u.uniforms; U.uTime = t; U.uGlow = liq.glow; U.uP = liq.p;
    const [lift, sx, sy] = hopPose(hop.t < 0 ? -1 : (hop.t += dt));
    if (hop.t > 1.4) hop.t = -1;
    globeG.position.y = GLOBE.foot - lift * GS; globeG.scale.set(sx * GS, sy * GS);
    gShadow.scale.set(2.9 * GS * (1 - lift / hop.h * .25), 1.5 * GS * (1 - lift / hop.h * .2)); gShadow.alpha = .85 - lift / hop.h * .35;
  }

  const api = {
    init,
    /* stop drawing while something covers the whole room (the bonus card); the last frame stays */
    pause(v) { if (!app) return; if (v) app.ticker.stop(); else app.ticker.start(); },
    /* a ceiling on how often the room is redrawn (0 = every frame): its motion is slow, 30 a second is plenty on a modest machine */
    fps(v) { if (!app) return; if (window.__gate) { app.ticker.maxFPS = 0; window.__gate(app.renderer, v || 0); } else app.ticker.maxFPS = v || 0; },   /* drawn on every Nth screen frame exactly (see __gate) */
    // a heroine used her power: the liquid takes her colour, then slowly returns to its own
    power(kind) { castCircle({ rosy: 0xff3a50, celeste: 0xffd060, seraphine: 0x5a8cff, isolde: 0xb060ff }[kind] || 0xff3a50, 1, .9); const c = COL[kind] || COL.crit; for (let i = 0; i < 3; i++) { liq.pa[i] = c[0][i]; liq.pb[i] = c[1][i]; } liq.glow = 1; liq.pt = liq.p > .5 ? .45 : 0; },
    night(on, instant) { if (on && buildCircle) buildCircle(); night.to = on ? 1 : 0; if (instant) night.n = night.to; },
    hop(h) { if (hop.t >= 0 && hop.t < .9) return; hop.h = h || 46; hop.t = 0; },
    // game events, the same ones the characters react to
    cue(ev, n) { if (!ready) return;
      if (ev === 'hit') { if (n >= 3) this.hop(n > 3 ? 70 : 56); else if (Math.random() < .32) this.hop(38); }
 },
    /* each connection: the circle glows about 10 % more (it fades back slowly) */
    circleGlow() { circ.boost = Math.min(.8, (circ.boost || 0) + .1); },
    get app() { return app; }
  };
  window.BGFX = api;
})();
