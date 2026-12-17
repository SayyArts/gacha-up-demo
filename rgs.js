/* ---------- Engine RGS: the launch link, the wallet calls, and the round "books" the game plays back ----------
   Every outcome comes from the RGS. A round is a list of events (the book the RGS returns in round.state, or in a replay);
   the game never decides a result itself once it runs on Engine. The same file builds those books from the game's math
   (tools/export_books.js), so what the math writes and what the front plays are the same thing.
   Docs: studio.engine.io/docs/rgs, /rgs/wallet, /approval-guidelines/game-replay-requirements */
(function (root) {
  /* ---- the round's events: written by record(), read back by player() ---- */
  const snapRun = S => ({ kind: S.kind, tier: S.tier, rar: S.rar.slice(), gauge: S.gauge, since: S.since, total: S.total, left: S.left,
    played: S.played, capLeft: S.capLeft, cap: S.cap, done: S.done, mystery: !!S.mystery });
  /* the game's modes and the names they carry in the math files, the RGS and the replay link (no restricted words: Stake.us) */
  const MODES = { base: 'BASE', boost: 'TICKET_BOOST', isolde: 'ISOLDE_ASCENSION', single: 'DAILY_PULL', run: 'GACHA_RUN', mystery: 'MYSTERY_PULL' };
  const BY_NAME = {}; for (const k in MODES) BY_NAME[MODES[k]] = k;
  const modeOf = name => { const n = String(name || '').toUpperCase(); if (BY_NAME[n]) return BY_NAME[n];
    const a = { SPIN: 'base', BOOST: 'boost', ISOLDE: 'isolde', SINGLE: 'single', DAILY: 'single', GACHA: 'run', RUN: 'run', MYSTERY: 'mystery' }; return a[n] || null; };
  const START = { single: 'buy_single', run: 'buy_gacha', mystery: 'mystery', isolde: 'isolde' };

  /* plays one whole round with the math G and writes down every result it hands the game, in order */
  function record(G, mode) {
    const events = [];
    const track = S => { events.push({ type: 'run', s: snapRun(S) }); const sp = S.spin; S.spin = f => { const book = sp(f); events.push({ type: 'spin', book, s: snapRun(S) }); return book; }; return S; };
    let total = 0;
    if (mode === 'base' || mode === 'boost') {
      const b = G.baseSpin(mode); events.push({ type: 'base', book: b }); total = b.win;
      if (b.trigger) { const R = track(G.start(b.trigger, G.CAP - b.win)); while (!R.done) R.spin(); total += R.total; } }
    else { const R = track(G.start(START[mode])); while (!R.done) R.spin(); total = R.total; }
    total = Math.round(total * 100) / 100;
    events.push({ type: 'final', amount: Math.round(total * 100) });
    return { events, payoutMultiplier: Math.round(total * 100) }; }

  /* a stand-in for the math that hands back a recorded round, result by result, in the order the game asks for them */
  function player(events, G) {
    let i = 0;
    const next = type => { while (events[i] && events[i].type === 'final') i++; const e = events[i];
      if (!e || e.type !== type) throw new Error('round data: expected ' + type + ', found ' + (e ? e.type : 'nothing')); i++; return e; };
    const mkRun = s0 => { const S = Object.assign({}, s0, { rar: s0.rar.slice() });
      S.need = () => S.tier < 3 ? G.P.gauges[S.tier] : 0; S.mult = () => G.P.mults[S.tier];
      S.spin = () => { const e = next('spin'); Object.assign(S, e.s, { rar: e.s.rar.slice() }); return e.book; }; return S; };
    const fin = events.find(e => e.type === 'final');
    return { baseSpin: () => next('base').book, start: () => mkRun(next('run').s), Run: () => mkRun(next('run').s),
      get done() { let j = i; while (events[j] && events[j].type === 'final') j++; return j >= events.length; },
      payout: fin ? fin.amount / 100 : null }; }

  /* ---- currencies: symbol, decimals, symbol after the amount (Engine's table; unknown codes show after the amount) ---- */
  const CUR = {};
  ('USD $ 2|CAD CA$ 2|JPY ¥ 0|EUR € 2|RUB ₽ 2|CNY CN¥ 2|PHP ₱ 2|INR ₹ 2|IDR Rp 0|KRW ₩ 0|BRL R$ 2|MXN MX$ 2|DKK kr 2 a|PLN zł 2 a|VND ₫ 0 a|TRY ₺ 2|' +
   'CLP CLP 0 a|ARS ARS 2 a|PEN S/ 2|NGN ₦ 2|SAR SAR 2 a|ILS ₪ 2|AED AED 2 a|TWD NT$ 2|NOK kr 2 a|KWD KD 3|JOD JD 3|CRC ₡ 2|TND TND 3 a|SGD SG$ 2|' +
   'MYR RM 2|OMR OMR 3 a|QAR QAR 2 a|BHD BD 3|PKR ₨ 2|EGP EGP 2 a|NZD NZ$ 2|BOB Bs 2|GHS GH₵ 2|KES KSh 2|MAD MAD 2 a|BAM KM 2|ISK kr 0 a|TZS TSh 2|' +
   'UGX USh 0|XOF CFA 0 a|AUD A$ 2|BWP P 2|GEL ₾ 2|HNL L 2|JMD J$ 2|KGS KGS 2 a|MZN MZN 2 a|PGK K 2|TMT TMT 2 a|TTD TT$ 2|UAH ₴ 2|XCD EC$ 2|' +
   'APE APE 4 a|BCH BCH 6 a|BNB BNB 6 a|BTC BTC 6 a|BUSD BUSD 2 a|CRO CRO 4 a|DAI DAI 2 a|DOGE DOGE 4 a|EOS EOS 4 a|ETH ETH 6 a|LINK LINK 4 a|' +
   'LTC LTC 6 a|POL POL 4 a|SAND SAND 4 a|SHIB SHIB 0 a|SOL SOL 6 a|TRUMP TRUMP 4 a|TRX TRX 4 a|UNI UNI 4 a|USDC USDC 2 a|USDT USDT 2 a|XRP XRP 4 a|' +
   'XGC GC 2 a|XSC SC 2 a|XEC SC 2 a|XRC SC 2 a|WRW SC 2 a').split('|').forEach(t => { const [c, s, d, a] = t.split(' '); CUR[c] = [s, +d, a ? 1 : 0]; });
  const curMeta = code => { code = String(code || 'USD').toUpperCase(); return (CUR[code] || CUR[{ SC: 'XSC', GC: 'XGC' }[code]] || [code, 2, 1]).slice(); };
  const SOCIAL_CUR = /^(XGC|XSC|XEC|XRC|WRW|SC|GC)$/i;

  /* ---- the launch link ---- */
  const isBrowser = typeof location !== 'undefined';
  const Q = isBrowser ? new URLSearchParams(location.search) : new URLSearchParams('');
  const yes = v => /^(1|true)$/i.test(v || '');
  const P = { sessionID: Q.get('sessionID') || '', rgs: Q.get('rgs_url') || '', lang: Q.get('lang') || 'en', currency: Q.get('currency') || '',
    device: Q.get('device') || '', social: yes(Q.get('social')), demo: yes(Q.get('demo')), replay: yes(Q.get('replay')),
    game: Q.get('game') || '', version: Q.get('version') || '', mode: Q.get('mode') || '', event: Q.get('event') || '', amount: Q.get('amount') || '' };
  const base = () => { const h = P.rgs.trim(); return /^https?:\/\//i.test(h) ? h.replace(/\/+$/, '') : 'https://' + h.replace(/\/+$/, ''); };
  /* on Engine the game always has a session; without one (the design board) it plays its own math as a demo */
  const online = !!(P.sessionID || P.rgs) && !P.replay;

  /* ---- the wallet: every call is a JSON POST to rgs_url; money is in millionths (1000000 = 1.00) ---- */
  class RgsError extends Error { constructor(code, status, msg) { super(msg || code); this.code = code; this.status = status; } }
  async function post(path, body, tries) {
    let r; try { r = await fetch(base() + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); }
    catch (e) { throw new RgsError('NETWORK', 0, String(e && e.message || e)); }
    let j = null; try { j = await r.json(); } catch (e) { j = null; }
    if (r.ok && j) return j;
    const code = (j && j.error) || (r.status === 423 ? 'PAUSED' : r.status === 429 ? 'ERR_ACT' : r.status >= 500 ? 'ERR_GEN' : r.ok ? 'BAD_JSON' : 'ERR_VAL');
    if (code === 'ERR_ACT' && (tries || 0) < 2) { await new Promise(f => setTimeout(f, 900)); return post(path, body, (tries || 0) + 1); }
    throw new RgsError(code, r.status, j && j.message); }
  const M6 = 1e6, toAmt = v => Math.round(v * M6), fromAmt = n => (+n || 0) / M6;
  const authenticate = () => post('/wallet/authenticate', { sessionID: P.sessionID });
  const play = (amount, mode) => post('/wallet/play', { sessionID: P.sessionID, amount, mode });
  const endRound = () => post('/wallet/end-round', { sessionID: P.sessionID });
  const balance = () => post('/wallet/balance', { sessionID: P.sessionID });
  const event = ev => post('/bet/event', { sessionID: P.sessionID, event: String(ev).slice(0, 32) || '0' });
  /* a replay needs no session: GET /bet/replay/{game}/{version}/{mode}/{event} */
  async function fetchReplay() {
    const u = base() + '/bet/replay/' + [P.game, P.version, P.mode, P.event].map(encodeURIComponent).join('/');
    let r; try { r = await fetch(u); } catch (e) { throw new RgsError('NETWORK', 0); }
    if (!r.ok) throw new RgsError(r.status === 404 ? 'NOT_FOUND' : 'ERR_GEN', r.status);
    return r.json(); }
  /* the events of a round, wherever they arrive: round.state on Engine (a list), or a whole book */
  const eventsOf = st => Array.isArray(st) ? st : st && Array.isArray(st.events) ? st.events : st && Array.isArray(st.state) ? st.state : null;

  root.RGS = { P, online, MODES, modeOf, record, player, eventsOf, CUR, curMeta, SOCIAL_CUR, toAmt, fromAmt, RgsError,
    authenticate, play, endRound, balance, event, fetchReplay, base };
})(typeof window !== 'undefined' ? window : globalThis);
