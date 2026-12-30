// التوصيات والتقييم: القراءة والإرسال، وكل نص من الزوار يُعرض نصًا خامًا
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sec = $('#voices'), api = sec.dataset.api, T = JSON.parse($('#vcT').textContent), L = document.body.dataset.l, rtl = document.documentElement.dir === 'rtl', calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const mem = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
let me = mem.get('vid'); if (!me) { me = crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2); mem.set('vid', me); }
const get = () => fetch(api, { credentials: 'omit' }).then(r => r.json());
const post = b => fetch(api, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ ...b, c: me }) }).then(r => r.json());
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const when = d => { try { return new Intl.DateTimeFormat(L === 'ar' ? 'ar-u-ca-gregory-nu-latn' : 'en', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(d)); } catch { return ''; } };
const party = (e, cols, n) => dispatchEvent(new CustomEvent('burst', { detail: { el: e, cols, n } }));
const list = $('#vcList'), all = $('#vcAll'), dlg = $('#vcD'), form = $('#vcForm');
let recs = [];

const sign = v => { const f = el('footer'), n = el('strong', 'notranslate', v.n); n.translate = false; n.dir = 'auto'; f.append(n); if (v.r) { const r = el('span', '', v.r); r.dir = 'auto'; f.append(r); } f.append(el('span', '', when(v.d))); return f; };
const quote = v => { const q = el('blockquote', '', v.x); q.dir = 'auto'; return q; };
const openAll = hit => { const box = $('.vc-dl', dlg); box.textContent = ''; recs.forEach((v, i) => { const a = el('article', i === hit ? 'hit' : ''); a.append(quote(v), sign(v)); box.append(a); }); dlg.showModal(); dlg.scrollTop = 0; if (hit > 0) $('.hit', box)?.scrollIntoView({ block: 'center' }); };
const draw = (d, fresh) => {
  recs = d.recs || []; list.textContent = ''; list.setAttribute('aria-busy', 'false');
  if (!recs.length) { const e = el('div', 'vc-0'), b = el('button', 'btn', T.emptyBtn); b.type = 'button'; b.onclick = () => { $('#vcx').focus({ preventScroll: true }); form.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); }; e.append(el('p', '', T.empty), b); list.append(e); }
  recs.slice(0, 3).forEach((v, i) => {
    const n = v.x.length, a = el('article', 'vc ' + (n < 60 ? 's' : n < 150 ? 'm' : '') + (fresh && !i ? ' new' : '')), q = quote(v); a.append(q); list.append(a);
    if (q.scrollHeight > q.clientHeight + 4) { const b = el('button', 'rd', T.read); b.type = 'button'; b.onclick = () => openAll(i); a.append(b); }
    a.append(sign(v));
  });
  all.hidden = recs.length < 4; $('bdi', all).textContent = recs.length; score(d);
};
all.addEventListener('click', () => openAll(-1));

/* التقييم */
const rate = $('#rate'), word = $('#rth'), stars = $$('.rt-s button', rate), msg = $('#rtm'), plural = new Intl.PluralRules(L);
let mine = Math.min(5, Math.max(0, +mem.get('stars') || 0)), busy = false;
const score = d => { const v = $('#rtv'), n = $('#rtn'); v.hidden = !d.count; v.textContent = d.count ? d.avg.toFixed(1) : ''; n.textContent = d.count ? `${T.of}${L === 'ar' ? '، ' : ', '}${(T.n[plural.select(d.count)] || T.n.other).replace('#', d.count)}` : T.first; };
const say = t => { if (word.textContent === t) return; word.textContent = t; word.classList.remove('pop'); void word.offsetWidth; word.classList.add('pop'); };
const paint = s => { stars.forEach((b, i) => { b.classList.toggle('on', i < s); b.classList.toggle('top', i === s - 1); b.setAttribute('aria-checked', i === mine - 1); b.tabIndex = i === (mine ? mine - 1 : 0) ? 0 : -1; if (s) b.style.setProperty('--h', stars[s - 1].dataset.c); }); say(s ? T.words[s - 1] : T.rate); };
const flood = (b, ev) => {
  const c = b.dataset.c, k = b.dataset.k, h = rate.getBoundingClientRect(), r = b.getBoundingClientRect(), x = (ev?.clientX || r.left + r.width / 2) - h.left, y = (ev?.clientY || r.top + r.height / 2) - h.top;
  rate.dataset.bg = c; rate.dataset.ink = k; rate.style.setProperty('--k', k); rate.classList.add('done'); dispatchEvent(new Event('repaint'));
  if (calm || !ev) { rate.style.setProperty('--c', c); return; }
  const f = el('i', 'fl'); f.style.background = c; rate.append(f);
  f.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${Math.hypot(Math.max(x, h.width - x), Math.max(y, h.height - y))}px at ${x}px ${y}px)` }], { duration: 620, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both' }).finished.then(() => { if (rate.dataset.bg === c) rate.style.setProperty('--c', c); f.remove(); });
};
const choose = async (b, ev) => {
  const s = +b.dataset.s, was = mine; if (busy) return; busy = true; mine = s; paint(s); flood(b, ev || {}); party(b, [b.dataset.c, '#fff', b.dataset.k], 16 + s * 10); msg.textContent = T.sending;
  try { const d = await post({ k: 'rate', s }); if (!d.ok) throw d.why; mem.set('stars', s); score(d); msg.textContent = T.saved; } catch (e) { mine = was; msg.textContent = e === 'many' ? T.many : T.fail; }
  busy = false;
};
stars.forEach((b, i) => {
  b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') paint(i + 1); });
  b.addEventListener('click', e => choose(b, e.clientX ? e : null));
  b.addEventListener('focus', () => { if (b.matches(':focus-visible')) paint(i + 1); });
  b.addEventListener('keydown', e => { const k = { ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1, ArrowUp: 1, ArrowDown: -1 }[e.key]; if (k) { e.preventDefault(); stars[Math.min(4, Math.max(0, i + k))].focus(); } });
});
$('.rt-s', rate).addEventListener('pointerleave', () => paint(mine)); $('.rt-s', rate).addEventListener('focusout', e => { if (!e.relatedTarget?.closest?.('.rt-s')) paint(mine); });
if (mine) { paint(mine); flood(stars[mine - 1]); }

/* الكتابة */
{
  const x = $('#vcx'), n = $('#vcn'), r = $('#vcr'), err = $('#vce'), left = $('#vcc bdi'), btn = $('button[type=submit]', form), kids = [...form.childNodes];
  x.addEventListener('input', () => { left.textContent = 500 - x.value.length; err.textContent = ''; }); n.addEventListener('input', () => { err.textContent = ''; });
  form.addEventListener('submit', async e => {
    e.preventDefault(); const tx = x.value.trim(), nm = n.value.trim();
    if (tx.length < 5) { err.textContent = T.needText; x.focus(); return; } if (nm.length < 2) { err.textContent = T.needName; n.focus(); return; }
    btn.disabled = true; btn.textContent = T.sending; err.textContent = '';
    try {
      const d = await post({ k: 'rec', n: nm, r: r.value.trim(), x: tx, h: $('#vcz').value }); if (!d.ok) throw d.why;
      form.classList.add('ok'); const p = el('p', d.held ? 'sm' : '', d.held ? T.held : `${T.thanks}${L === 'ar' ? ' يا ' : ', '}${nm}`), b = el('button', 'btn', T.again); b.type = 'button';
      b.onclick = () => { form.classList.remove('ok'); form.replaceChildren(...kids); x.value = ''; left.textContent = 500; x.focus(); }; form.replaceChildren(p, b);
      if (d.recs) { draw(d, !d.held); if (!d.held) list.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); } party(form, ['#8E0F27', '#F2B632', '#F0536B', '#fff'], 46);
    } catch (w) { err.textContent = w === 'many' ? T.many : w === 'short' ? T.needText : T.fail; }
    btn.disabled = false; btn.textContent = T.send;
  });
}

/* رابط الإيميل: يفتح التوصية لصاحب الموقع ليخفيها أو يظهرها */
const review = async () => {
  const m = location.hash.match(/^#review=([\w-]{8})\.([a-f0-9]{32})$/); if (!m) return;
  history.replaceState(null, '', location.pathname); const d = $('#vcRv'), b = $('.acts button', d), st = $('.stt', d), ask = o => post({ i: m[1], t: m[2], ...o });
  const put = v => { if (!v.ok) { st.textContent = T.bad; b.hidden = true; return; } $('blockquote', d).textContent = v.x; $('.who', d).textContent = [v.n, v.r].filter(Boolean).join(L === 'ar' ? '، ' : ', '); st.textContent = v.live ? T.live : T.hidden; b.hidden = false; b.textContent = v.live ? T.hide : T.show; b.onclick = async () => { b.disabled = true; b.textContent = T.sending; try { put(await ask({ k: 'set', y: v.live ? 0 : 1 })); } catch { st.textContent = T.fail; b.textContent = v.live ? T.hide : T.show; } b.disabled = false; }; if (v.all) draw(v.all); };
  st.textContent = T.sending; b.hidden = true; d.showModal(); try { put(await ask({ k: 'see' })); } catch { st.textContent = T.fail; }
};
addEventListener('hashchange', review); review();

/* التحميل عند الاقتراب من القسم */
const load = async () => { try { draw(await get()); } catch { list.textContent = ''; const e = el('div', 'vc-0'), b = el('button', 'btn', T.retry); b.type = 'button'; b.onclick = load; e.append(el('p', '', T.loadFail), b); list.append(e); } };
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); load(); } }, { rootMargin: '1800px 0px' }).observe(sec);
