// ألبوم توثيق اللحظات: يفتح من المشروع أو الهاكاثون أو الفعالية
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rtl = document.documentElement.dir === 'rtl', calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const D = JSON.parse($('#albums').textContent), dlg = $('#album'), img = $('.al-s img', dlg), bar = $('.al-t', dlg);
let set = [], at = 0, turn = 0;
const src = f => `/assets/${f}.webp`;
const go = (i, dir = 0) => {
  at = (i + set.length) % set.length; const { t, p: [f, w, h, c] } = set[at], my = ++turn, next = new Image();
  next.src = src(f); $('#alT').textContent = t; $('.al-n', dlg).textContent = `${at + 1} / ${set.length}`; $('.al-c', dlg).textContent = c;
  $$('button', bar).forEach((b, k) => { const on = k === at; b.setAttribute('aria-pressed', on); if (on) bar.scrollTo({ left: b.offsetLeft - (bar.clientWidth - b.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); });
  const put = () => { if (my !== turn) return; img.src = next.src; img.width = w; img.height = h; img.alt = c; if (!calm && dir) img.animate([{ transform: `translateX(${dir * (rtl ? -1 : 1) * 36}px)`, opacity: .2 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.2,.7,.2,1)' }); };
  next.decode().then(put, put);
  for (const k of [1, -1]) new Image().src = src(set[(at + k + set.length) % set.length].p[0]);
};
const open = ids => {
  set = ids.split(',').flatMap(i => D[i].p.map((p, k, a) => ({ t: D[i].t, p, s: `/assets/m-${i}-s.webp`, x: a.length > 1 ? k / (a.length - 1) * 100 : 0 })));
  bar.replaceChildren(...set.map(({ p: [, , , c], s, x }, i) => { const b = document.createElement('button'), m = new Image(150, 150); b.type = 'button'; b.setAttribute('aria-label', c); m.src = s; m.style.objectPosition = `${x}% 0`; m.alt = ''; b.append(m); b.addEventListener('click', () => go(i, i > at ? 1 : i < at ? -1 : 0)); return b; }));
  dlg.classList.toggle('one', set.length < 2); img.removeAttribute('src'); dlg.showModal(); go(0);
};
document.addEventListener('click', e => { const b = e.target.closest('[data-album]'); if (b) open(b.dataset.album); });
$$('[data-al]', dlg).forEach(b => b.addEventListener('click', () => go(at + +b.dataset.al, +b.dataset.al)));
dlg.addEventListener('keydown', e => { const k = { ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1 }[e.key]; if (k) { e.preventDefault(); go(at + k, k); } });
{ let x0 = null; const box = $('.al-s', dlg); box.addEventListener('pointerdown', e => { x0 = e.target === img ? e.clientX : null; }); box.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) { const k = (dx < 0 ? 1 : -1) * (rtl ? -1 : 1); go(at + k, k); } }); box.addEventListener('pointercancel', () => { x0 = null; }); }

/* شريط الفعاليات */
{ const ev = $('#ev'); $$('[data-ev]').forEach(b => b.addEventListener('click', () => { const w = $('li', ev).offsetWidth + 16; ev.scrollBy({ left: b.dataset.ev * w * (rtl ? -1 : 1), behavior: calm ? 'auto' : 'smooth' }); })); }
