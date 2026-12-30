// كل ما هو تفاعلي: رشة الألوان، المراكز، بوابة المشاريع، تجربة كل مشروع، وعرض الشهادات
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)').matches, rtl = root.dir === 'rtl';
const ease = 'cubic-bezier(.2,.7,.2,1)';
root.classList.add('js');

/* رشة ألوان بخيوط وأسنان الشماغ */
const burst = (() => {
  let cv, g, bits = [], raf = 0, D = 1;
  const fit = () => { D = Math.min(devicePixelRatio || 1, 1.5); cv.width = innerWidth * D; cv.height = innerHeight * D; };
  const tick = () => {
    g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight);
    bits = bits.filter(b => b.t < b.life);
    for (const b of bits) {
      b.t++; b.vx *= .972; b.vy = b.vy * .972 + .19; b.x += b.vx; b.y += b.vy; b.r += b.vr;
      g.save(); g.translate(b.x, b.y); g.rotate(b.r); g.globalAlpha = Math.min(1, (b.life - b.t) / 16); g.fillStyle = g.strokeStyle = b.c; const s = b.s;
      if (b.k === 0) { g.beginPath(); g.moveTo(-s, -s * .5); g.lineTo(0, -s * .5); g.lineTo(s, s * .5); g.lineTo(0, s * .5); g.fill(); }
      else if (b.k === 1) { g.fillRect(-s * .42, -s * .42, s * .84, s * .84); }
      else { g.lineWidth = 3.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-s * 1.7, 0); g.quadraticCurveTo(-s * .5, -s * Math.sin(b.t * .12), 0, 0); g.quadraticCurveTo(s * .5, s * Math.sin(b.t * .12), s * 1.7, 0); g.stroke(); }
      g.restore();
    }
    if (bits.length) raf = requestAnimationFrame(tick); else { raf = 0; cv.remove(); }
  };
  return (x, y, cols, n = 34, pow = 1) => {
    if (calm) return;
    if (!cv) { cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:70'; g = cv.getContext('2d'); }
    if (!cv.isConnected) { document.body.append(cv); fit(); }
    if (innerWidth < 600) n = Math.round(n * .7);
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = (3 + Math.random() * 11) * pow; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4 * pow, r: a, vr: (Math.random() - .5) * .3, s: 7 + Math.random() * 11, c: cols[i % cols.length], k: i % 3, t: 0, life: 46 + Math.random() * 40 }); }
    if (!raf) raf = requestAnimationFrame(tick);
  };
})();
const mid = e => { const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; };
const at = (ev, el) => ev && ev.clientX ? [ev.clientX, ev.clientY] : mid(el);
const vars = el => { const c = getComputedStyle(el); return ['--ac', '--ink', '--bg', '--ac'].map(v => c.getPropertyValue(v).trim()); };

/* لون يغمر القسم من نقطة اللمس */
const flood = (host, x, y, bg, ink) => {
  const b = host.getBoundingClientRect(), px = x - b.left, py = y - b.top, r = Math.hypot(Math.max(px, b.width - px), Math.max(py, b.height - py));
  host.style.setProperty('--k', ink); host.dataset.bg = bg; host.dataset.ink = ink; dispatchEvent(new Event('repaint'));
  if (calm) { host.style.setProperty('--c', bg); return; }
  const f = document.createElement('i'); f.className = 'fl'; f.style.background = bg; host.append(f);
  f.animate([{ clipPath: `circle(0px at ${px}px ${py}px)` }, { clipPath: `circle(${r}px at ${px}px ${py}px)` }], { duration: 620, easing: ease, fill: 'both' }).finished.then(() => { if (host.dataset.bg === bg) host.style.setProperty('--c', bg); f.remove(); });
};
const pressed = (list, on) => list.forEach(b => b.setAttribute('aria-pressed', b === on));
const say = (box, i) => $$('[data-s]', box).forEach(p => { const on = +p.dataset.s === i; p.hidden = !on; p.classList.toggle('pop', on); });

/* المراكز */
{
  const sec = $('#ranks'), tabs = $$('[role=tab]', sec), go = (t, ev, focus) => {
    if (t.getAttribute('aria-selected') === 'true') { const [x, y] = at(ev, t); burst(x, y, [t.dataset.k, '#fff', '#8E0F27'], 30); return; }
    tabs.forEach(b => { const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; document.getElementById(b.getAttribute('aria-controls')).hidden = !on; });
    const [fx, fy] = at(ev, t); sec.classList.toggle('more', t.id === 'rtm');
    flood(sec, fx, fy, t.dataset.c, t.dataset.k); burst(fx, fy, t.id === 'rtm' ? ['#F2B632', '#F0536B', '#0077AC', '#fff'] : [t.dataset.c, t.dataset.k, '#fff', '#8E0F27'], t.id === 'rtm' ? 60 : 40); if (focus) t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', e => go(t, e));
    t.addEventListener('keydown', e => { const k = { ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1 }[e.key]; if (k) { e.preventDefault(); go(tabs[(i + k + tabs.length) % tabs.length], null, true); } });
  });
}

/* بوابة المشاريع: كل اسم يغمر المكان بلونه */
{
  const sec = $('#projects'), as = $$('.lz a', sec), next = $('.world'); let cur = $('.lz a.on', sec), wait;
  const jump = id => { const t = document.getElementById(id), rail = $('#rail'), card = t.parentElement === rail; t.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: card ? 'center' : 'start', inline: 'center' }); };
  const pick = (a, ev) => {
    if (cur === a) return false; cur = a; const c = getComputedStyle(a), v = n => c.getPropertyValue(n).trim(), [x, y] = at(ev, a);
    as.forEach(b => b.classList.toggle('on', b === a)); $$('.lp', sec).forEach(p => { p.hidden = p.dataset.for !== a.dataset.id; }); next.style.setProperty('--pv', v('--bg'));
    flood(sec, x, y, v('--bg'), v('--ink')); burst(x, y, [v('--ac'), v('--bg'), v('--ink')], 30); return true;
  };
  as.forEach(a => {
    a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { clearTimeout(wait); wait = setTimeout(() => pick(a, e), 110); } });
    a.addEventListener('pointerleave', () => clearTimeout(wait));
    a.addEventListener('focus', () => { if (a.matches(':focus-visible')) pick(a); });
    a.addEventListener('click', e => { e.preventDefault(); clearTimeout(wait); if (!pick(a, e)) jump(a.dataset.id); });
  });
  sec.addEventListener('click', e => { const b = e.target.closest('.lp .btn'); if (b) { e.preventDefault(); jump(b.getAttribute('href').slice(1)); } });
  const seen = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; seen.unobserve(e.target); const h = $('h3', e.target), [x, y] = mid(h), [a, i] = vars(e.target); burst(x, y, [a, i, a], 42, 1.15); }), { threshold: .45, rootMargin: '0px 0px -12% 0px' });
  $$('.world').forEach(w => seen.observe($('.w-t', w).closest('.world')));
}

/* تجربة كل مشروع */
const play = {
  mirsah(d, spark) { const o = $$('[data-o]', d); o.forEach((b, i) => b.addEventListener('click', e => { pressed(o, b); d.classList.remove('met'); void d.offsetWidth; d.classList.add('met'); say(d, i); setTimeout(() => spark({ clientX: mid($('.pr', d))[0], clientY: mid($('.pr', d))[1] }), calm ? 0 : 760); })); },
  tibyan(d, spark) { const b = $('[data-next]', d), dots = $$('.dots li', d); let s = 0; b.addEventListener('click', e => { s = (s + 1) % 3; say(d, s); dots.forEach((x, i) => x.classList.toggle('on', i <= s)); b.textContent = b.dataset['t' + s]; if (s === 2) spark(e, 40); }); },
  nada(d) { const r = $('input', d), card = d.parentElement, set = () => card.style.setProperty('--w', r.value / 100); r.addEventListener('input', set); set(); },
  zill(d, spark) {
    const card = d.parentElement, sh = $('[data-shield]', d), ip = $('.ip', card); let on = true, k = 0;
    const text = () => { ip.textContent = on ? '•••.•••.•.••' : '203.0.113.7'; }; text();
    sh.addEventListener('click', () => { on = !on; card.classList.toggle('offs', !on); sh.textContent = on ? sh.dataset.on : sh.dataset.off; say(d, on ? 0 : 1); text(); });
    $('[data-hit]', d).addEventListener('click', () => { card.classList.remove('hit'); void card.offsetWidth; card.classList.add('hit'); const [x, y] = mid($('.sh', card)); spark({ clientX: x, clientY: y }, on ? 44 : 20, on ? null : ['#FF5A3C', '#FF8A4C']); });
  },
  misnad(d, spark) {
    const S = [{ vol: 38, adtv: 3.4e6, loss: 0, flt: 41, halt: 0 }, { vol: 44, adtv: 8.9e5, loss: 29, flt: 24, halt: 0 }, { vol: 78, adtv: 4.2e5, loss: 46, flt: 19, halt: 2 }], c = (x, a, b) => Math.min(b, Math.max(a, x));
    const o = $$('[data-o]', d), r = $('input', d), sc = $('.sc', d), tr = $('.tr', d), g = $('.g1', d), names = tr.dataset.t.split('|'), cols = ['#5BD08A', '#F2C14E', '#F09A56', '#FF6B6B']; let cur = 0;
    const run = () => { const s = S[cur], V = r.value * 1000, days = c(Math.ceil(V / (.1 * s.adtv)), 1, 20), v = Math.min(100, 25 * c((s.vol - 25) / 65, 0, 1) + 20 * c(days / 12, 0, 1) + 20 * c(s.loss / 60, 0, 1) + 12 * c((40 - s.flt) / 30, 0, 1) + 8 * c(s.halt / 3, 0, 1) + 12), t = v <= 30 ? 0 : v <= 50 ? 1 : v <= 70 ? 2 : 3; $('.amt', d).textContent = 'SAR ' + V.toLocaleString('en-US'); sc.textContent = Math.round(v); if (tr.textContent !== names[t]) tr.textContent = names[t]; g.style.setProperty('--g', v); g.style.setProperty('--gc', cols[t]); };
    o.forEach((b, i) => b.addEventListener('click', e => { cur = i; pressed(o, b); run(); spark(e, 18); })); r.addEventListener('input', run); pressed(o, o[0]); run();
  },
  miras(d, spark) {
    const o = $$('[data-o]', d), li = o.map(b => b.parentElement), st = $('[data-step]', d); let s = 0;
    const set = (i, e) => { s = i; pressed(o, o[i]); li.forEach((x, k) => x.classList.toggle('done', k < i)); say(d, i); st.textContent = i === 5 ? st.dataset.again : st.dataset.next; if (i === 5) spark(e, 40); };
    o.forEach((b, i) => b.addEventListener('click', e => set(i, e))); st.addEventListener('click', e => set((s + 1) % 6, e));
  },
  darb(d, spark) { const o = $$('[data-o]', d), me = $('.me-b', d), ask = (b, i, e) => { pressed(o, b); me.hidden = false; me.textContent = b.textContent; me.classList.remove('pop'); void me.offsetWidth; me.classList.add('pop'); $$('.bot', d).forEach(p => { p.hidden = true; }); setTimeout(() => { const p = $(`.bot[data-s="${i}"]`, d); p.hidden = false; p.classList.add('pop'); if (e) spark(e, 16); }, e && !calm ? 420 : 0); }; o.forEach((b, i) => b.addEventListener('click', e => ask(b, i, e))); ask(o[0], 0); },
  mawrid(d, spark) { const o = $$('[data-o]', d), card = d.parentElement, box = $('.cb', card); o.forEach((b, i) => b.addEventListener('click', e => { pressed(o, b); box.setAttribute('fill', ['#C79A56', '#7E8B99', '#4A90C2'][i]); card.classList.remove('ship'); void card.getBoundingClientRect(); card.classList.add('ship'); say(d, i); setTimeout(() => { const [x, y] = mid($('svg', card)); spark({ clientX: x + (card.offsetWidth * .3), clientY: y }, 24); }, calm ? 0 : 1100); })); },
  momen(d, spark) { const o = $$('[data-o]', d), bar = $('.bar', d); o.forEach((b, i) => b.addEventListener('click', e => { pressed(o, b); bar.textContent = i ? bar.dataset.b : bar.dataset.a; say(d, i); const s = $('.store', d); s.classList.remove('shake'); if (!i) { void s.offsetWidth; s.classList.add('shake'); } else spark(e, 26); })); }
};
$$('[data-demo]').forEach(d => { const host = d.closest('.world,.rail>li'); play[d.dataset.demo]?.(d, (e, n = 26, cols) => { const [x, y] = at(e, d), v = vars(host); burst(x, y, cols || [v[0], v[1], v[0]], n, .8); }); });
$('#evac')?.addEventListener('click', e => { if (e.target.closest('button')) burst(e.clientX, e.clientY, ['#FF7A33', '#FFB02E', '#FF5A1F'], 22, .7); });

/* التعليم يصعد عند الوصول إليه */
{ const s = $('.steps'), io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { s.classList.add('in'); io.disconnect(); } }, { threshold: .15 }); io.observe(s); }

/* رزمة الشهادات */
{
  const deck = $('#deck'), f = $$('figure', deck), caps = $$('[data-cap-i]'); let top = 0, sx = 0, dx = 0, live = null, moved = false;
  const lay = () => { f.forEach((x, i) => { const p = (i - top + f.length) % f.length; x.dataset.pos = Math.min(p, 3); x.style.transform = ''; x.style.opacity = ''; const b = $('button', x); b.tabIndex = p ? -1 : 0; x.inert = !!p; }); caps.forEach((c, i) => { c.hidden = i !== top; }); };
  const step = k => { top = (top + k + f.length) % f.length; lay(); };
  $$('[data-deck]').forEach(b => b.addEventListener('click', () => step(+b.dataset.deck)));
  deck.addEventListener('pointerdown', e => { live = f[top]; sx = e.clientX; dx = 0; moved = false; });
  addEventListener('pointermove', e => { if (!live) return; dx = e.clientX - sx; if (Math.abs(dx) > 6) { moved = true; live.classList.add('drag'); live.style.transform = `translateX(${dx}px) rotate(${dx / 26}deg)`; } });
  const end = () => { if (!live) return; const x = live; live = null; x.classList.remove('drag'); if (Math.abs(dx) > 80) { x.style.transform = `translateX(${Math.sign(dx) * 130}%) rotate(${Math.sign(dx) * 16}deg)`; x.style.opacity = '0'; setTimeout(() => step(1), calm ? 0 : 230); } else x.style.transform = ''; };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  deck.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  lay();
}

/* الأندية: الشعار ينقلك لبطاقته، والموجة تستجيب للمسك */
{
  const box = $('.clubs'), cards = $$('.club', box), gap = () => parseFloat(getComputedStyle(box).rowGap) || 0;
  const cols = { unit: ['#fff', '#7FD1F2'], marsam: ['#ED1449', '#F5E749', '#5AE8FC', '#A8C81B', '#DD589A', '#F9B428'], dsa: ['#0084BD', '#F0536B', '#5BD08A', '#fff'], spp: ['#fff', '#7FB0FF'], econ: ['#fff', '#4FD1B5'], risalah: ['#fff', '#1789BA'], mutanffas: ['#fff', '#FFC2AE'] };
  const top = c => { let y = box.getBoundingClientRect().top + scrollY; for (const k of cards) { if (k === c) break; y += k.offsetHeight + gap(); } return y - (parseFloat(getComputedStyle(c).top) || 80); };
  const fit = () => { box.classList.remove('flat'); box.classList.toggle('flat', cards.slice(0, -1).some(c => c.offsetHeight + parseFloat(getComputedStyle(c).top) > innerHeight - 6)); }; fit(); addEventListener('resize', fit); document.fonts?.ready.then(fit);
  $$('.cl-n a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const c = document.getElementById('club-' + a.dataset.club), [x, y] = at(e, a); burst(x, y, cols[a.dataset.club], 24); scrollTo({ top: top(c), behavior: calm ? 'auto' : 'smooth' }); }));
  cards.forEach(c => $('.cl-l', c).addEventListener('click', e => { const [x, y] = at(e, e.currentTarget); burst(x, y, cols[c.id.slice(5)], 44, 1.2); }));
  const wv = $('.wv'), bars = $$('i', wv), n = bars.length, h = new Float32Array(n).fill(.08); let on = false, raf = 0, px = -1, amp = 0;
  const voice = (i, t) => { const s = 1.05 + .45 * Math.sin(t * .9) * Math.sin(t * 2.3 + 1); return .1 + s * Math.abs(Math.sin(i * .55 + t * 3.1) * .5 + Math.sin(i * .21 - t * 2.2) * .5) * (1 - Math.abs(i / (n - 1) - .5) * .9); };
  const draw = ms => { const t = ms / 1000; amp *= .985; for (let i = 0; i < n; i++) { const near = px < 0 ? 0 : Math.exp(-((i / (n - 1) - px) ** 2) / .012) * amp; h[i] += (Math.min(1, voice(i, t) + near) - h[i]) * .18; bars[i].style.transform = `scaleY(${h[i].toFixed(3)})`; } raf = on && !calm ? requestAnimationFrame(draw) : 0; };
  const touch = e => { const b = wv.getBoundingClientRect(), k = (e.clientX - b.left) / b.width; px = rtl ? 1 - k : k; amp = 1; };
  wv.addEventListener('pointermove', touch); wv.addEventListener('pointerdown', touch);
  draw(1400); if (calm) for (let i = 0; i < 20; i++) draw(1400);
  new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf && !calm) raf = requestAnimationFrame(draw); }).observe(wv);
}

/* العدسة: لقطة وفلاش. والمقاطع: تتقلب وحدها أو باللمس */
{
  const ir = $('.iris'), card = ir.closest('.club'), rl = $('.reel'), rc = rl.closest('.club');
  ir.addEventListener('click', e => { ir.classList.add('shut'); setTimeout(() => { ir.classList.remove('shut'); if (!calm) { card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash'); } const [x, y] = mid(ir); burst(x, y, ['#0084BD', '#F0536B', '#5BD08A', '#fff'], 34, 1.1); }, 130); });
  card.addEventListener('animationend', e => { if (e.animationName === 'fla') card.classList.remove('flash'); });
  let k = 0, p = 0, on = false, last = 0, raf = 0; const LEN = 2600;
  const to = n => { k = n % 3; p = 0; rl.style.setProperty('--k', k); };
  const run = t => { const dt = Math.min(60, t - (last || t)); last = t; p += dt / LEN; if (p >= 1) to(k + 1); rl.style.setProperty('--p', p.toFixed(3)); raf = on ? requestAnimationFrame(run) : 0; };
  rl.addEventListener('click', e => { to(k + 1); rl.classList.remove('like'); void rl.offsetWidth; rl.classList.add('like'); const [x, y] = mid(rl); burst(x, y, ['#fff', '#1789BA', '#F0536B', '#F2B632'], 26); });
  if (!calm) new IntersectionObserver(([e]) => { on = e.isIntersecting; last = 0; if (on && !raf) raf = requestAnimationFrame(run); }, { threshold: .3 }).observe(rl); else rl.style.setProperty('--p', .6);
}

/* قائمة الجوال */
{
  const m = $('#menu'), btn = $('#menuBtn'), as = $$('li a', m), nav = $('#nav');
  btn.addEventListener('click', () => {
    let cur = null; for (const a of as) { const s = document.getElementById(a.hash.slice(1)); if (s.getBoundingClientRect().top <= 90) cur = a; }
    as.forEach(a => a === cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); m.showModal(); m.scrollTop = 0;
  });
  as.forEach(a => a.addEventListener('click', e => { e.preventDefault(); m.close(); const t = document.getElementById(a.hash.slice(1)); history.replaceState(null, '', a.hash); t.scrollIntoView({ behavior: 'instant', block: 'start' }); if (!calm) burst(innerWidth / 2, 90, [getComputedStyle(a).backgroundColor, '#fff', '#F2B632'], 26); }));
  $('#menuLang').addEventListener('click', () => { m.close(); $('#langBtn').click(); });
  matchMedia('(min-width:1161px)').addEventListener('change', e => { if (e.matches && m.open) m.close(); });
}

addEventListener('burst', e => { const [x, y] = mid(e.detail.el); burst(x, y, e.detail.cols, e.detail.n); });
