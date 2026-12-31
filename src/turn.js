// محطة جديل: مجسم مصوّر من 36 زاوية في خمس مراحل. نجهّز كل مرحلة وقت الحاجة فقط
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, rtl = document.documentElement.dir === 'rtl', thrift = navigator.connection?.saveData;
const box = $('#turn');
if (box) {
  const cv = $('canvas', box), g = cv.getContext('2d'), W = cv.width, H = cv.height, dm = $('[data-demo=jadeel]'), pins = $$('[data-pin]', box), pinBox = $('.tt-n', box), steps = $$('[data-o]', dm), says = $$('[data-s]', dm), nightB = $('[data-night]', dm), playB = $('[data-play]', dm);
  const N = 36, ORDER = ['wire', 'clay', 'mat', 'day', 'day'], still = {}, packs = {}, lru = new Map(); let meta, mode = 'day', step = 4, night = false, a = 0, v = 0, wipe = null, raf = 0, last = 0, run = 0, seen = false, ok = true;
  const pic = src => { const i = new Image(); i.src = src; return i.decode().then(() => i); };
  const first = m => still[m] ||= pic(`/assets/jd-${m}.webp`);
  const info = () => meta ||= fetch('/assets/jd.json').then(r => r.json());
  // كل مرحلة ملف واحد فيه 36 صورة متتالية
  const pack = m => packs[m] ||= Promise.all([info(), fetch(`/assets/jd-${m}.bin`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); })]).then(([j, b]) => { let o = 0; const u = j.s[m].map(n => { const x = new Blob([b.slice(o, o + n)], { type: 'image/avif' }); o += n; return x; }); packs[m].u = u; return u; }).catch(() => { delete packs[m]; });
  const frame = (m, k) => { const key = m + k; let e = lru.get(key); if (e) { lru.delete(key); lru.set(key, e); return e.img; } const u = packs[m]?.u; if (!u) return null; const url = URL.createObjectURL(u[k]); e = { url, img: null }; lru.set(key, e); pic(url).then(i => { e.img = i; wake(); }, () => { ok = false; }); if (lru.size > 84) { const [k0, e0] = lru.entries().next().value; lru.delete(k0); URL.revokeObjectURL(e0.url); } return null; };
  const warm = m => pack(m).then(u => { if (u) for (let k = 0; k < N; k++) setTimeout(() => frame(m, k), k * 24); });
  const near = {}; // أقرب صورة جاهزة لو الزاوية المطلوبة ما وصلت
  const get = (m, k) => { const f = ok && frame(m, k); if (f) return near[m] = f; if (k === 0 && still[m]?.img) return still[m].img; return near[m] || still[m]?.img; };
  for (const m of ['wire', 'clay', 'mat', 'day', 'night']) Object.defineProperty(still, m, { get() { return this['_' + m]; }, set(p) { this['_' + m] = p; p.then(i => { p.img = i; wake(); }).catch(() => {}); } });

  // القرص تحت المحطة بنفس كاميرا التصوير
  const f = H / 2 / Math.tan(12 * Math.PI / 180), el = 13 * Math.PI / 180, D = 7.4, ce = Math.cos(el), se = Math.sin(el);
  const pt = (r, t) => { const x = r * Math.sin(t), z = r * Math.cos(t), y = -.97, d = D - y * se - z * ce; return [W / 2 + x * f / d, H / 2 - (y * ce - z * se) * f / d]; };
  const ring = r => { g.beginPath(); for (let i = 0; i <= 72; i++) { const p = pt(r, i * Math.PI / 36); i ? g.lineTo(...p) : g.moveTo(...p); } g.closePath(); };
  const disc = dark => { const w = -a * Math.PI * 2 / N; const s = g.createRadialGradient(W / 2, H * .8, 40, W / 2, H * .8, W * .5); s.addColorStop(0, dark ? '#8a5a35' : '#7d5142'); s.addColorStop(1, dark ? '#3a1e16' : '#4a2a21'); ring(1.56); g.fillStyle = s; g.fill(); g.lineWidth = 3; g.strokeStyle = '#E6B26E'; g.stroke(); g.lineWidth = 2; g.strokeStyle = 'rgba(230,178,110,.6)'; for (let i = 0; i < N; i++) { const t = i * Math.PI / 18 + w; g.beginPath(); g.moveTo(...pt(1.5, t)); g.lineTo(...pt(i % 9 ? 1.44 : 1.36, t)); g.stroke(); } };

  const cur = () => { const k = Math.round(a) % N; return k < 0 ? k + N : k; };
  const paint = () => {
    const k = cur(); g.clearRect(0, 0, W, H); disc(mode === 'night'); const to = get(mode, k);
    if (wipe) { const from = get(wipe.m, k), e = wipe.t < .5 ? 2 * wipe.t ** 2 : 1 - (-2 * wipe.t + 2) ** 2 / 2, x = rtl ? W - (W + 40) * e + 20 : (W + 40) * e - 20; const cut = (img, l) => { if (!img) return; g.save(); g.beginPath(); l ? g.rect(0, 0, x, H) : g.rect(x, 0, W - x, H); g.clip(); g.drawImage(img, 0, 0, W, H); g.restore(); }; cut(from, rtl); cut(to, !rtl); const gl = g.createLinearGradient(x - 26, 0, x + 26, 0); gl.addColorStop(0, 'rgba(255,214,150,0)'); gl.addColorStop(.5, 'rgba(255,214,150,.55)'); gl.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = gl; g.fillRect(x - 26, 0, 52, H); g.fillStyle = '#FFE6BD'; g.fillRect(x - 1.5, 0, 3, H); }
    else if (to) g.drawImage(to, 0, 0, W, H);
    if (to) box.classList.add('on');
    if (!pinBox.hidden && meta?.j) { const p = meta.j.p[k]; for (const b of pins) { const [x, y] = p[b.dataset.pin]; b.style.left = x + '%'; b.style.top = y + '%'; b.classList.toggle('l', x < 36); b.classList.toggle('r', x > 64); } }
  };
  const tick = now => { raf = 0; const dt = Math.min(50, last ? now - last : 16); last = now; let more = false; if (wipe) { wipe.t += dt / wipe.ms; if (wipe.t >= 1) wipe = null; more = true; } if (!drag && Math.abs(v) > .004) { a += v * dt; v *= Math.pow(.994, dt); more = true; } if (spin) { spin.t = Math.min(1, spin.t + dt / spin.ms); const e = 1 - (1 - spin.t) ** 3; a = spin.a + spin.d * e; if (spin.t === 1) { a = spin.a + spin.d; spin = null; } more = true; } paint(); if (more) raf = requestAnimationFrame(tick); else last = 0; };
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
  let drag = null, spin = null;

  const show = (m, ms = 900) => { if (m === mode) return wake(); first(m); if (!calm) wipe = { m: mode, t: 0, ms }; mode = m; wake(); };
  const go = (i, user) => { step = i; steps.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); says.forEach(p => { p.hidden = +p.dataset.s !== i; }); const last = i === 4; if (!last && night) { night = false; label(); } const m = last && night ? 'night' : ORDER[i]; first(m).then(() => show(m), () => {}); pinBox.hidden = !last; if (user) { run++; pack(m).then(wake); } };
  const label = () => { nightB.textContent = night ? nightB.dataset.b : nightB.dataset.a; nightB.setAttribute('aria-pressed', night); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const story = async () => { const id = ++run; if (night) { night = false; label(); } if (calm) return go(4); pinBox.hidden = true; await Promise.all(['wire', 'clay', 'mat', 'day'].map(first)); if (id !== run) return; const t = Math.round(a / N) * N; if (Math.abs(a - t) > .5) { spin = { a, d: t - a, t: 0, ms: 500 }; wake(); await wait(520); } a = 0; for (const i of [0, 1, 2, 3]) { if (id !== run) return; go(i); await wait(i ? 1900 : 1700); } if (id !== run) return; await Promise.race([pack('day'), wait(2500)]); if (id !== run) return; go(4); if (packs.day?.u) { spin = { a: 0, d: N, t: 0, ms: 2600 }; wake(); } };

  steps.forEach((b, i) => b.addEventListener('click', () => go(i, true)));
  playB.addEventListener('click', story);
  nightB.addEventListener('click', () => { run++; night = !night; label(); const n = night; go(4); night = n; pack(night ? 'night' : 'day').then(wake); });
  pins.forEach(b => b.addEventListener('click', e => { e.stopPropagation(); run++; const o = b.classList.contains('open'); pins.forEach(x => x.classList.remove('open')); b.classList.toggle('open', !o); }));

  // السحب: أفقي يلف المحطة، والعمودي يبقى لتصفح الصفحة
  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, a, px: e.clientX, pt: performance.now(), v: 0 }; spin = null; v = 0; run++; });
  addEventListener('pointermove', e => { if (!drag) return; const k = N / (box.clientWidth * 1.15), dx = e.clientX - drag.x; if (Math.abs(dx) > 4 && !drag.c) { drag.c = true; box.classList.add('used'); try { cv.setPointerCapture(e.pointerId); } catch {} pins.forEach(x => x.classList.remove('open')); pack(mode).then(wake); } const n = performance.now(); if (n > drag.pt) drag.v = drag.v * .5 + (e.clientX - drag.px) * k / (n - drag.pt) * .5; drag.px = e.clientX; drag.pt = n; a = drag.a + dx * k; wake(); });
  const end = () => { if (!drag) return; v = performance.now() - drag.pt < 60 && !calm ? Math.max(-.05, Math.min(.05, drag.v)) : 0; drag = null; last = 0; wake(); }; addEventListener('pointerup', end); addEventListener('pointercancel', end);
  cv.tabIndex = 0; cv.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); run++; a += d; pack(mode).then(wake); wake(); } });

  info().then(j => { meta.j = j; wake(); }).catch(() => {}); pinBox.hidden = false;
  new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); first('day'); if (!thrift) warm('day'); }, { rootMargin: '900px 0px' }).observe(box);
  new IntersectionObserver(([e], o) => { if (!e.isIntersecting || seen) return; seen = true; o.disconnect(); if (run === 0) story(); }, { threshold: .55 }).observe(box);
}

// مشروع التخرج: ساحة موقفي
const pk = $('#park');
if (pk) {
  const t = JSON.parse(pk.dataset.t), msg = $('.gp-b p', pk), btn = $('.gp-b button', pk); let api, prev = 0, vis = false;
  const say = (m, b) => { msg.textContent = m; btn.hidden = !b; if (b) btn.textContent = b; };
  const on = (s, n) => { const x = k => t[k].replace('#', n); if (s === 'pick') { prev ? say(t.bye.replace('#', prev), t.near) : say(t.hi, t.near); if (prev) setTimeout(() => { if (api.state === 'pick') say(t.hi, t.near); }, 2600); } else { prev = n; s === 'booked' ? say(x('booked'), t.scan) : s === 'in' ? say(x('going')) : s === 'parked' ? say(x('parked'), t.pay) : say(t.bye.replace('#', n)); } };
  btn.addEventListener('click', e => { if (!api) return; const s = api.state; api.next(); if (s === 'parked') dispatchEvent(new CustomEvent('burst', { detail: { el: btn, cols: ['#F2C300', '#E8408A', '#fff'], n: 30 } })); });
  let started = false;
  new IntersectionObserver(async ([e], o) => { if (!e.isIntersecting || started) return; started = true; o.disconnect(); try { const { park } = await import('/assets/park.js' + new URL(import.meta.url).search); await document.fonts?.load('800 84px Alexandria', '1P'); api = park({ host: pk, foot: () => $('.gp-b', pk).offsetHeight + 14, onReady: () => pk.classList.add('on'), onState: on }); api.run(vis); } catch { $('.gp-w', pk).textContent = t.no; $('.gp-b', pk).hidden = true; } }, { rootMargin: '700px 0px' }).observe(pk);
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; api?.run(vis); }).observe(pk);
}
