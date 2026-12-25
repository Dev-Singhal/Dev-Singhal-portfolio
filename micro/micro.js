/* Four micro-interactions from my own products, rebuilt to play with on the Motion page.
   Each lives in a shadow root, so the site's styles and theirs never touch. */
(() => {
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), ease = q => q * q * (3 - 2 * q);
const anim = (el, k, o) => RM ? { finished: Promise.resolve() } : el.animate(k, o);
const here = document.currentScript.src.replace(/[^/]*$/, '');
/* waits that stop the moment someone takes over from the demo */
const wait = (ms, sig) => new Promise((ok, no) => { if (sig?.aborted) return no(sig); const t = setTimeout(ok, ms); sig?.addEventListener('abort', () => { clearTimeout(t); no(sig) }, { once: true }) });
const tween = async (ms, sig, f) => { const s = performance.now(); for (;;) { if (sig.aborted) throw sig; const q = cl((performance.now() - s) / ms, 0, 1); f(ease(q)); if (q >= 1) return; await new Promise(requestAnimationFrame) } };
const BASE = `*{box-sizing:border-box;min-width:0;margin:0}
:host{display:block}button{font:inherit;color:inherit;cursor:var(--cur,pointer);touch-action:manipulation}
:focus-visible{outline:3px solid #6a35ff;outline-offset:3px;box-shadow:0 0 0 3px #fff}
.stage{position:relative;height:100%;overflow:hidden;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;isolation:isolate}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}`;
const root = (host, css, html) => { const r = host.attachShadow({ mode: 'open' }); r.innerHTML = `<style>${BASE}${css}</style><div class="stage">${html}</div>`; return [r.querySelector('.stage'), s => r.querySelector(s), s => [...r.querySelectorAll(s)]] };

/* digits that roll */
function roller(el) { let last = ''; return n => { const s = '₹' + Math.round(n).toLocaleString('en-IN'); if (s === last) return;
  if (s.length !== last.length) el.innerHTML = '<span class="rl" aria-hidden="true">' + [...s].map(c => /\d/.test(c) ? `<u style="transform:translateY(${-c * 1.2}em)">${[0,1,2,3,4,5,6,7,8,9].map(d => `<s>${d}</s>`).join('')}</u>` : `<u>${c}</u>`).join('') + '</span>';
  else [...s].forEach((c, i) => { if (/\d/.test(c)) el.firstChild.children[i].style.transform = `translateY(${-c * 1.2}em)` });
  last = s } }
const ROLL = `.rl{display:inline-flex;height:1.2em;overflow:hidden;line-height:1.2}.rl u{display:block;text-decoration:none;transition:transform .34s cubic-bezier(.22,1.2,.36,1)}.rl u s{display:block;text-decoration:none;height:1.2em}`;

const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s) });

const MAKE = {
/* ---------- Parrot: hold to talk, and the wave becomes your words ---------- */
talk(host) {
  const [S, $, $$] = root(host, `
.stage{background:#0e110f;color:#eef3ee;font:500 16px/1.5 Manrope,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;padding:clamp(16px,3.4vw,28px) 20px 22px}
.note{width:100%;max-width:520px;height:172px;overflow:hidden;background:#1c231e;border:1px solid #2f3831;border-radius:14px;padding:14px 18px}
.note small{display:block;font-size:13px;color:#9fab9f;padding-bottom:9px;border-bottom:1px solid #2f3831;margin-bottom:11px}
.note p{font-size:16px;line-height:1.45}.note p span{display:inline-block}.note p span+.caret{margin-left:.25em}
.caret{display:inline-block;width:2px;height:1.05em;background:#8be04e;vertical-align:-.15em;animation:bl 1.1s steps(1) infinite}@keyframes bl{50%{opacity:0}}
.pw{flex:1;min-height:64px;display:grid;place-items:center}
.pill{height:9px;width:44px;border-radius:99px;background:#050705;border:1px solid #66756a;overflow:hidden;display:flex;align-items:center;justify-content:center;opacity:.8;transition:width .52s cubic-bezier(.34,1.56,.64,1),height .52s cubic-bezier(.34,1.56,.64,1),opacity .3s}
.pill>div{display:none;align-items:center;gap:10px;flex:none;white-space:nowrap;font-size:14px;font-weight:600;animation:rise .36s cubic-bezier(.22,1,.36,1) both .09s}@keyframes rise{from{opacity:0;transform:translateY(5px)}}
.listening,.thinking{width:216px;height:46px;opacity:1}.done{width:122px;height:46px;opacity:1}.short{width:200px;height:46px;opacity:1;border-color:#f5b84a;animation:shk .38s}
.listening .w,.thinking .w,.done .d,.short .m{display:flex}
@keyframes shk{20%{transform:translateX(-6px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(2px)}}
#mac{width:52px;height:34px}#wv{width:132px;height:28px}
.d i{width:20px;height:20px;border-radius:50%;background:#8be04e;display:grid;place-items:center}.d svg{width:12px;stroke:#0e110f;stroke-width:2.6;fill:none;stroke-dasharray:16;animation:dr .42s .12s both}@keyframes dr{from{stroke-dashoffset:16}to{stroke-dashoffset:0}}
#talk{width:100%;max-width:300px;height:58px;flex:none;border-radius:14px;border:1px solid #4b584d;background:#2a332c;color:#eef3ee;font-weight:700;font-size:16px;box-shadow:0 7px 0 #151a16,0 8px 0 #4b584d;transition:transform .09s,box-shadow .09s,background .2s;touch-action:none;margin-bottom:8px}
#talk.on{transform:translateY(6px);box-shadow:0 1px 0 #151a16,0 2px 0 #4b584d;background:#8be04e;color:#0e110f}
.fly{position:absolute;left:0;top:0;border-radius:4px;transform-origin:0 0;pointer-events:none;z-index:3}`,
`<div class="note"><small>Message to Aarav</small><p id="words" aria-live="polite"></p></div>
<div class="pw"><div class="pill" id="pill"><div class="w"><span id="mac"></span><canvas id="wv" width="264" height="56"></canvas></div><div class="d"><i><svg viewBox="0 0 12 12"><path d="M2 6.5l2.6 2.5L10 3.5"/></svg></i>Pasted</div><div class="m">Hold it a little longer</div></div></div>
<button id="talk">Hold to talk</button>`);
  const LINES = [['Kal call karein?', 'Deck bhej dunga.'], ['Flow looks great.', 'Test it Monday?'], ['Train late hai.', 'Ek dosa bacha lena!']];
  const pill = $('#pill'), talk = $('#talk'), W = $('#words'), cv = $('#wv'), cx = cv.getContext('2d'), NB = 24, hist = Array(NB).fill(.06);
  let mode = 'idle', t0 = 0, line = 0, lvl = 0, push = 0, tm = 0, busy = false, mac = null, raf = 0;
  script(here + 'lottie_light.min.js').then(() => script(here + 'parrot-anim.js')).then(() => { mac = lottie.loadAnimation({ container: $('#mac'), renderer: 'svg', loop: true, autoplay: false, animationData: PARROT_ANIM, rendererSettings: { viewBoxSize: '150 262 910 570', preserveAspectRatio: 'xMidYMid meet' } }); if (mode === 'listening') mac.goToAndPlay(0, true) }).catch(() => $('#mac').remove());
  const setP = m => { mode = m; pill.className = 'pill ' + m };
  const say = txt => { W.innerHTML = txt.split(' ').map(w => `<span>${w}</span>`).join(' ') + '<i class="caret"></i>' };
  W.innerHTML = '<i class="caret"></i>';
  function wave(now) {
    if (mode === 'listening') { const s = now / 1000, syl = Math.max(0, Math.sin(s * 9.5 + Math.sin(s * 2.3) * 2)), ph = .35 + .65 * Math.max(0, Math.sin(s * 1.9 + .6)); lvl += ((.12 + syl * ph * (.6 + .4 * Math.random())) - lvl) * .4; if (now - push > 48) { hist.shift(); hist.push(lvl); push = now } mac?.setSpeed(.6 + lvl) }
    if (mode === 'listening' || mode === 'thinking') { cx.clearRect(0, 0, 264, 56); for (let i = 0; i < NB; i++) { if (mode === 'thinking') hist[i] += ((.2 + .2 * Math.sin(now / 1000 * 7 - i * .55)) - hist[i]) * .12; const h = Math.max(6, hist[i] * 52); cx.fillStyle = mode === 'thinking' ? '#36c39a' : `rgba(139,224,78,${.35 + .65 * i / NB})`; cx.beginPath(); cx.roundRect(i * 11 + 2, (56 - h) / 2, 6, h, 3); cx.fill() } }
    raf = requestAnimationFrame(wave) }
  function down() { if (busy || mode === 'listening') return; clearTimeout(tm); t0 = performance.now(); hist.fill(.06); talk.classList.add('on'); talk.textContent = 'Listening, let go to finish'; W.innerHTML = '<i class="caret"></i>'; setP('listening'); mac?.goToAndPlay(0, true) }
  const lift = () => { talk.classList.remove('on'); talk.textContent = 'Hold to talk'; mac?.pause() };
  async function up() { if (mode !== 'listening') return; const held = performance.now() - t0; lift();
    if (held < 350) { setP('short'); tm = setTimeout(() => setP('idle'), 1500); return }
    busy = true; setP('thinking'); await wait(850);
    const L = LINES[line++ % LINES.length]; say(L.slice(0, held < 1300 ? 1 : held < 2500 ? 2 : 3).join(' '));
    const o = S.getBoundingClientRect(), c = cv.getBoundingClientRect(), sp = $$('#words span');
    if (!RM) await Promise.all(sp.map((s, i) => { const r = s.getBoundingClientRect(), b = document.createElement('b'), k = Math.round(i * (NB - 1) / Math.max(1, sp.length - 1)), x0 = c.left - o.left + (k * 11 + 2) / 2, y0 = c.top - o.top + 8, x1 = r.left - o.left, y1 = r.top - o.top + 5, h = r.height - 10; s.style.opacity = 0; b.className = 'fly'; b.style.cssText = `width:${r.width}px;height:${h}px`; S.append(b);
      const sx = 3 / r.width, sy = 12 / h, mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 14;
      return b.animate([{ transform: `translate(${x0}px,${y0}px) scale(${sx},${sy})`, background: '#36c39a' }, { transform: `translate(${mx}px,${my + 30}px) scale(${sx * 1.3},${sy * 1.6})`, offset: .45 }, { transform: `translate(${x1}px,${y1}px) scale(${sx},1)`, offset: .68 }, { transform: `translate(${x1}px,${y1}px) scale(1,1)`, background: '#8be04e' }], { duration: 620, delay: i * 48, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'both' }).finished.then(() => { s.style.opacity = 1; return b.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220 }).finished }).then(() => b.remove()) }));
    setP('done'); busy = false; tm = setTimeout(() => { if (mode === 'done') setP('idle') }, 1700) }
  talk.onpointerdown = e => { if (e.button) return; talk.setPointerCapture(e.pointerId); down() }; talk.onpointerup = talk.onpointercancel = up; talk.oncontextmenu = e => e.preventDefault();
  talk.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) down() } }; talk.onkeyup = e => { if (e.key === ' ' || e.key === 'Enter') up() }; talk.onblur = up;
  return { on() { raf ||= requestAnimationFrame(wave) }, off() { cancelAnimationFrame(raf); raf = 0; if (mode === 'listening') up() },
    async demo(sig) { while (busy) await wait(100, sig); down(); await wait(2700, sig); await up(); await wait(400, sig) },
    stop() { if (mode === 'listening') { lift(); setP('idle') } } };
},

/* ---------- Splittify: the block is the bill ---------- */
split(host) {
  const [, $, $$] = root(host, `
.stage{background:#0b0b0d;color:#f5f3ee;padding:16px 18px 18px;display:flex;flex-direction:column;font:500 16px/1.4 "Space Grotesk",Manrope,sans-serif}
.bill{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px}.bill b{font-size:17px;font-weight:700}.bill small{display:block;font:500 13px/1.4 Manrope,sans-serif;color:#a9a9ae}
#eq{min-height:44px;padding:0 13px;background:#d4ff3d;color:#0b0b0d;border:2.5px solid #000;font-weight:700;font-size:14px;box-shadow:0 0 0 1px #d4ff3d}#eq:active{transform:translate(2px,2px)}
#bands{position:relative;flex:1;color:#0b0b0d;margin-right:34px}
.band{position:absolute;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:0 14px;font-weight:700;overflow:hidden}
.amt{font-family:"JetBrains Mono",ui-monospace,monospace;transform-origin:100% 50%;display:flex}
.hd{position:absolute;left:0;height:44px;margin-top:-22px;touch-action:none;cursor:var(--cur,ns-resize);z-index:2;background:none;border:0;padding:0;width:calc(100% + 34px)}
.hd::before{content:"";position:absolute;left:0;right:20px;top:20px;height:4px;background:#0b0b0d}
.hd i{position:absolute;right:0;top:7px;width:30px;height:30px;background:#f5f3ee;border:2.5px solid #000;display:grid;place-items:center;transition:scale .18s cubic-bezier(.34,1.56,.64,1),background .15s}.hd i::before{content:"";width:12px;height:6px;border:solid #0b0b0d;border-width:2.5px 0;box-sizing:border-box}
.hd:hover i{scale:1.08}.hd.on i{scale:1.22;background:#d4ff3d}${ROLL}`,
`<div class="bill"><div><b>Friday dinner, ₹1,200</b><small id="bst"></small></div><button id="eq">Equal</button></div><div id="bands"></div>`);
  const TOT = 1200, MIN = 130, PPL = [['You', '#d4ff3d'], ['Maya', '#39ff88'], ['Aarav', '#ff5470'], ['Zoya', '#f5f3ee']], B = $('#bands');
  let tgt = [300, 600, 900], pos = tgt.slice(), vel = [0, 0, 0], drag = -1, raf = 0, lt = 0;
  B.innerHTML = PPL.map(([n, c]) => `<div class="band" style="background:${c}"><span>${n}</span><span class="amt"></span></div>`).join('') + tgt.map((_, i) => `<button class="hd" role="slider" aria-orientation="vertical" aria-label="Line between ${PPL[i][0]} and ${PPL[i + 1][0]}" aria-valuemin="0" aria-valuemax="1200"><i></i></button>`).join('');
  const bd = $$('.band'), hds = $$('.hd'), rs = bd.map(b => roller(b.lastChild));
  const shares = a => [a[0], a[1] - a[0], a[2] - a[1], TOT - a[2]];
  function amounts() { const s = shares(tgt); s.forEach((v, i) => rs[i](v)); hds.forEach((h, i) => { h.setAttribute('aria-valuenow', tgt[i]); h.setAttribute('aria-valuetext', `${PPL[i][0]} ₹${s[i]}, ${PPL[i + 1][0]} ₹${s[i + 1]}`) }); $('#bst').textContent = s.every(x => x === 300) ? 'Equal for now. Drag a line' : 'Always adds up to ₹1,200' }
  function setT(i, v) { v = cl(Math.round(v / 10) * 10, MIN * (i + 1), TOT - MIN * (3 - i)); tgt[i] = v; for (let j = i + 1; j < 3; j++) tgt[j] = Math.max(tgt[j], tgt[j - 1] + MIN); for (let j = i - 1; j >= 0; j--) tgt[j] = Math.min(tgt[j], tgt[j + 1] - MIN); amounts() }
  function phys(now) { const dt = Math.min(.032, (now - lt) / 1000 || .016); lt = now; const H = B.clientHeight;
    for (let n = 0; n < 2; n++) pos.forEach((p, i) => { const k = drag === i ? 900 : 260, d = drag === i ? 52 : 17; vel[i] += ((tgt[i] - p) * k - vel[i] * d) * dt / 2; pos[i] = RM ? tgt[i] : p + vel[i] * dt / 2 });
    let y = 0; shares(pos).forEach((v, i) => { const h = Math.max(0, v / TOT * H); bd[i].style.top = y + 'px'; bd[i].style.height = h + .5 + 'px'; bd[i].lastChild.style.transform = `scale(${cl(.75 + v / 300 * .55, .95, 2.2)})`; y += h }); hds.forEach((h, i) => h.style.top = pos[i] / TOT * H + 'px'); raf = requestAnimationFrame(phys) }
  const equal = () => { tgt = [300, 600, 900]; amounts() }, free = () => { drag = -1; hds.forEach(h => h.classList.remove('on')) };
  amounts();
  hds.forEach((h, i) => { let off = 0; h.onpointerdown = e => { if (e.button) return; h.setPointerCapture(e.pointerId); drag = i; h.classList.add('on'); off = e.clientY - B.getBoundingClientRect().top - pos[i] / TOT * B.clientHeight }; h.onpointermove = e => { if (drag === i) setT(i, (e.clientY - off - B.getBoundingClientRect().top) / B.clientHeight * TOT) }; h.onpointerup = h.onpointercancel = free;
    h.onkeydown = e => { const d = { ArrowDown: 10, ArrowRight: 10, ArrowUp: -10, ArrowLeft: -10, PageDown: 100, PageUp: -100 }[e.key]; if (d) { e.preventDefault(); setT(i, tgt[i] + d) } } });
  $('#eq').onclick = equal;
  const go = async (i, b, ms, sig) => { const a = tgt[i]; drag = i; hds[i].classList.add('on'); await tween(ms, sig, q => setT(i, a + (b - a) * q)); free() };
  return { on() { if (!raf) { lt = performance.now(); raf = requestAnimationFrame(phys) } }, off() { cancelAnimationFrame(raf); raf = 0 },
    async demo(sig) { await go(0, 180, 900, sig); await wait(200, sig); await go(1, 1010, 1300, sig); await wait(700, sig); equal(); await wait(900, sig) }, stop: free };
},

/* ---------- Splittify: wipe the debt away ---------- */
settle(host) {
  const [S, $] = root(host, `
.stage{background:#ff5470;color:#0b0b0d;font:500 16px/1.4 "Space Grotesk",Manrope,sans-serif;display:flex;flex-direction:column;align-items:center;padding:34px 18px 22px}
#fill{position:absolute;inset:0 auto 0 0;width:0;background:#39ff88;border-right:4px solid #0b0b0d;z-index:-1}
#who{font-weight:700;font-size:19px}#owe{font-size:84px;line-height:1.2;font-weight:700;letter-spacing:-.04em;margin-top:28px;transition:opacity .15s}
#stamp{position:absolute;top:114px;border:6px solid #0b0b0d;padding:4px 20px;font-size:46px;line-height:1.4;font-weight:700;letter-spacing:-.02em;rotate:-8deg;opacity:0}
#trk{position:relative;width:100%;max-width:370px;height:66px;margin-top:auto;background:#0b0b0d;color:#f5f3ee;display:grid;place-items:center;font-weight:700;padding-left:56px}
#knob{position:absolute;left:6px;top:6px;width:64px;height:54px;border:0;background:#d4ff3d;color:#0b0b0d;touch-action:none;cursor:var(--cur,grab);display:grid;place-items:center}#knob svg{width:24px;fill:none;stroke:currentColor;stroke-width:2.8}
#undo{position:absolute;bottom:32px;min-height:46px;padding:0 20px;background:#0b0b0d;color:#f5f3ee;border:0;font-weight:700;opacity:0;visibility:hidden}
.ok #trk{opacity:0;visibility:hidden;transition:opacity .2s .1s,visibility 0s .3s}.ok #undo{opacity:1;visibility:visible;transition:opacity .3s .5s}.ok #owe{opacity:0}
.sp{position:absolute;width:9px;height:9px;background:#0b0b0d;left:50%;top:150px;pointer-events:none}${ROLL}`,
`<div id="fill"></div><div id="who" aria-live="polite">You owe Maya</div><div id="owe"></div><div id="stamp" aria-hidden="true">Settled</div>
<div id="trk"><span id="tl">Slide to settle</span><button id="knob" role="slider" aria-label="Slide to settle ₹640 with Maya" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><svg viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button></div>
<button id="undo">Undo</button>`);
  const knob = $('#knob'), trk = $('#trk'), fill = $('#fill'), stamp = $('#stamp'), owe = roller($('#owe'));
  let p = 0, pv = 0, pt = 0, hold = false, paid = false, x0 = 0, run = false;
  const room = () => trk.clientWidth - 76, draw = () => { const q = cl(p, 0, 1); knob.style.transform = `translateX(${q * room()}px)`; fill.style.width = q <= 0 ? 0 : q * 100 + '%'; fill.style.borderRightWidth = q <= 0 || q >= 1 ? 0 : '4px'; $('#tl').style.opacity = cl(1 - q * 2.4, 0, 1); owe(640 * (1 - q)); knob.setAttribute('aria-valuenow', Math.round(q * 100)) };
  function spring() { if (run) return; run = true; let l = performance.now(); const f = n => { const dt = Math.min(.03, (n - l) / 1000); l = n; if (hold) { run = false; return } pv += ((pt - p) * 210 - pv * 21) * dt; p = RM ? pt : p + pv * dt; draw(); if (Math.abs(pt - p) < .002 && Math.abs(pv) < .02) { p = pt; pv = 0; run = false; draw(); return } requestAnimationFrame(f) }; requestAnimationFrame(f) }
  function finish() { if (paid) return; paid = true; hold = false; p = pt = 1; pv = 0; draw(); S.classList.add('ok'); $('#who').textContent = "You're square with Maya";
    stamp.style.opacity = 1; anim(stamp, [{ opacity: 0, transform: 'scale(2.6) rotate(10deg)' }, { opacity: 1, transform: 'scale(.92)', offset: .62 }, { transform: 'scale(1.04)', offset: .8 }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.5,0,.9,.4)' });
    if (!RM) setTimeout(() => { S.animate([{ transform: 'none' }, { transform: 'translate(5px,7px)' }, { transform: 'translate(-5px,-3px)' }, { transform: 'translate(3px,2px)' }, { transform: 'none' }], { duration: 260 }); for (let i = 0; i < 14; i++) { const s = document.createElement('i'), a = i / 14 * 6.283 + .2, r = 110 + (i % 3) * 30; s.className = 'sp'; S.append(s); s.animate([{ transform: 'translate(0,0) scale(1)' }, { transform: `translate(${Math.cos(a) * r * 1.35}px,${Math.sin(a) * r * .7}px) rotate(200deg) scale(0)` }], { duration: 620, easing: 'cubic-bezier(.1,.8,.3,1)' }).finished.then(() => s.remove()) } }, 235) }
  function reset() { paid = false; S.classList.remove('ok'); stamp.style.opacity = 0; $('#who').textContent = 'You owe Maya'; pt = 0; spring() }
  knob.onpointerdown = e => { if (paid || e.button) return; knob.setPointerCapture(e.pointerId); hold = true; pv = 0; x0 = e.clientX - cl(p, 0, 1) * room() };
  knob.onpointermove = e => { if (!hold) return; p = cl((e.clientX - x0) / room(), 0, 1); draw(); if (p >= .985) finish() };
  knob.onpointerup = knob.onpointercancel = () => { if (!hold) return; hold = false; if (p > .88) finish(); else { pt = 0; spring() } };
  knob.onkeydown = e => { const d = { ArrowRight: .1, ArrowUp: .1, ArrowLeft: -.1, ArrowDown: -.1, End: 1 }[e.key]; if (d && !paid) { e.preventDefault(); p = cl(p + d, 0, 1); pt = p; draw(); if (p >= .985) { finish(); $('#undo').focus() } } };
  $('#undo').onclick = () => { reset(); knob.focus({ preventScroll: true }) }; draw(); addEventListener('resize', draw);
  const go = async (a, b, ms, sig) => { hold = true; await tween(ms, sig, q => { p = a + (b - a) * q; draw() }); hold = false };
  return { on: draw, off() {},
    async demo(sig) { if (paid) { reset(); await wait(800, sig) } await go(0, .45, 800, sig); pt = 0; pv = 0; spring(); await wait(850, sig); await go(0, 1, 1100, sig); finish(); await wait(2200, sig); reset(); await wait(700, sig) },
    stop() { if (hold) { hold = false; pt = 0; spring() } } };
},

/* ---------- TripMates: faces hop onto the place they pick ---------- */
vote(host) {
  const A = here + '../tmproto/assets/', PLACES = [['goa', 'Goa', 'goa'], ['ladakh', 'Ladakh', 'leh_ladakh'], ['udupi', 'Udupi', 'udupi']], WHO = ['you', 'sameer', 'agastya', 'jiya'];
  const [, $, $$] = root(host, `
.stage{background:#ffdfe7;color:#18181b;font:500 16px/1.4 Manrope,system-ui,sans-serif;padding:18px 12px 8px;display:flex;flex-direction:column}
#t{font-size:20px;line-height:1.25;font-weight:800;text-align:center;letter-spacing:-.02em}#s{font-size:13px;line-height:20px;text-align:center;color:#6b3a48;min-height:20px;white-space:nowrap}
.pl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:auto 0}
.pl button{position:relative;background:#fff;border:2px solid #fff;border-radius:16px;padding:5px 5px 7px;text-align:center;font-weight:800;font-size:14px;color:inherit;transition:transform .5s cubic-bezier(.34,1.56,.64,1),opacity .35s,filter .35s,border-color .25s}
.ph{display:block;width:100%;aspect-ratio:8/7;object-fit:cover;border-radius:11px;margin-bottom:4px;pointer-events:none}
.seats{display:flex;justify-content:center;height:28px;margin-top:4px}.seats .av+.av{margin-left:-12px}
.pl .won{transform:scale(1.06);border-color:#f31260;z-index:1}.pl .lost{transform:scale(.9);opacity:.62;filter:saturate(.35)}
.av{width:28px;height:28px;flex:none;border-radius:50%;border:2px solid #fff;background:#fff;object-fit:cover;position:relative;z-index:4;pointer-events:none}
.tray{display:flex;justify-content:center;align-items:center;gap:8px;height:42px}
.th{animation:th .5s ease-in-out infinite alternate}@keyframes th{from{transform:translateY(2px) rotate(-5deg)}to{transform:translateY(-3px) rotate(5deg)}}`,
`<p id="t">Where to next?</p><p id="s" aria-live="polite">Tap a place to vote</p>
<div class="pl">${PLACES.map(([k, n, f]) => `<button data-k="${k}" aria-pressed="false"><img class="ph" src="${A}destinations/${f}.png" alt="">${n}<div class="seats"></div></button>`).join('')}</div>
<div class="tray" aria-hidden="true">${WHO.map(w => `<img class="av" data-w="${w}" src="${A}${w === 'you' ? 'icons/li_user-circle-2.svg' : `tray/${w}.png`}" alt="">`).join('')}</div>`);
  /* Goa is popular, Udupi can be talked into, Ladakh gets you outvoted */
  const FRIENDS = { goa: { jiya: 'goa', agastya: 'udupi', sameer: 'goa' }, udupi: { jiya: 'goa', agastya: 'udupi', sameer: 'udupi' }, ladakh: { jiya: 'goa', agastya: 'goa', sameer: 'goa' } }, THINK = { jiya: 430, agastya: 640, sameer: 380 };
  const btn = k => $(`[data-k=${k}]`), face = w => $(`[data-w=${w}]`), title = $('#t'), sub = $('#s'); let at = {}, round = 0;
  function hop(w, k) { const el = face(w); el.classList.remove('th'); const a = el.getBoundingClientRect(), sib = $$('.av').filter(x => x !== el), was = sib.map(x => x.getBoundingClientRect().left);
    (k ? btn(k).querySelector('.seats') : $('.tray')).append(el); at[w] = k; const b = el.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
    sib.forEach((x, i) => { const d = was[i] - x.getBoundingClientRect().left; if (Math.abs(d) > 1 && !x.classList.contains('th')) anim(x, [{ transform: `translateX(${d}px)` }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.22,1,.36,1)' }) });
    if (k) { btn(k).style.zIndex = 3; if (!RM) btn(k).animate([{ translate: '0 0' }, { translate: '0 7px' }, { translate: '0 0' }], { duration: 260, delay: 430, easing: 'ease-out' }) }
    return anim(el, [{ transform: `translate(${dx}px,${dy}px) scale(1.1,.8)`, easing: 'cubic-bezier(.2,.7,.4,1)' }, { transform: `translate(${dx * .45}px,${Math.min(dy, 0) - 44 + dy * .1}px) scale(1.22)`, offset: .5, easing: 'cubic-bezier(.6,0,.9,.5)' }, { transform: 'scale(1.25,.72)', offset: .86 }, { transform: 'none' }], { duration: 520 }).finished.then(() => { if (k) btn(k).style.zIndex = '' }) }
  const clear = () => $$('.pl button').forEach(b => { b.className = ''; b.setAttribute('aria-pressed', 'false') });
  function reset() { round++; clear(); $$('.th').forEach(x => x.classList.remove('th')); WHO.forEach(w => { if (at[w]) hop(w, null) }); at = {}; title.textContent = 'Where to next?'; sub.textContent = 'Tap a place to vote' }
  async function vote(k) { const r = ++round; clear(); btn(k).setAttribute('aria-pressed', 'true'); title.textContent = 'Votes are coming in'; sub.textContent = '';
    if (at.you !== k) hop('you', k);
    const mv = ['jiya', 'agastya', 'sameer'].filter(w => at[w] !== FRIENDS[k][w]);
    mv.forEach((w, i) => { if (!at[w]) { face(w).style.animationDelay = -i * .17 + 's'; face(w).classList.add('th') } });
    await wait(620); for (const w of mv) { if (r !== round) return; hop(w, FRIENDS[k][w]); await wait(THINK[w]) } await wait(260); if (r !== round) return;
    const n = {}; Object.values(at).forEach(v => { if (v) n[v] = (n[v] || 0) + 1 }); const win = Object.keys(n).sort((a, b) => n[b] - n[a])[0];
    PLACES.forEach(([q]) => btn(q).classList.add(q === win ? 'won' : 'lost'));
    title.textContent = PLACES.find(q => q[0] === win)[1] + ' it is!'; sub.textContent = `${n[win]} of 4 votes. ` + (win === k ? 'Tap to switch' : 'You were outvoted');
    anim(title, [{ transform: 'scale(.7)', opacity: 0 }, { transform: 'scale(1.08)', opacity: 1, offset: .6 }, { transform: 'none' }], { duration: 380 }) }
  $$('.pl button').forEach(b => b.onclick = () => vote(b.dataset.k));
  return { on() {}, off() {},
    async demo(sig) { if (at.you) { reset(); await wait(700, sig) } vote('goa'); await wait(3400, sig) }, stop() {} };
} };

/* ---------- put them on the page ---------- */
const f = document.createElement('link'); f.rel = 'stylesheet'; f.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=JetBrains+Mono:wght@700&display=swap'; document.head.append(f);
const all = [...document.querySelectorAll('[data-mi]')].map(host => ({ host, btn: host.closest('figure').querySelector('[data-watch]'), ...MAKE[host.dataset.mi](host), seen: false, inView: false, played: RM, ctl: null }));
const label = (m, t) => { m.btn.lastChild.textContent = t };
async function play(m) {
  if (m.ctl) return; m.played = true; m.ctl = new AbortController(); m.btn.disabled = true; label(m, 'Playing');
  try { await m.demo(m.ctl.signal) } catch (e) { m.stop(); if (e !== m.ctl.signal) console.error(e) }
  m.ctl = null; m.btn.disabled = false; label(m, 'Replay'); next();
}
/* each one plays itself once, one at a time, the first time it's properly in view */
const next = () => { if (all.some(m => m.ctl)) return; const m = all.find(m => m.inView && !m.played); if (m) setTimeout(() => { if (m.inView && !m.played && !all.some(x => x.ctl)) play(m) }, 450) };
const io = new IntersectionObserver(es => { es.forEach(e => { const m = all.find(m => m.host === e.target), vis = e.isIntersecting; if (vis !== m.seen) { m.seen = vis; vis ? m.on() : m.off() } m.inView = e.intersectionRatio >= .7; if (!vis) m.ctl?.abort() }); next() }, { threshold: [0, .7] });
all.forEach(m => { io.observe(m.host); m.btn.hidden = false; m.btn.onclick = () => { all.forEach(x => x !== m && x.ctl?.abort()); play(m) };
  /* touching a piece always wins over its demo */
  const take = () => { m.played = true; if (m.ctl) { const c = m.ctl; m.stop(); c.abort() } };
  m.host.shadowRoot.addEventListener('pointerdown', take, true); m.host.shadowRoot.addEventListener('keydown', take, true) });
})();
