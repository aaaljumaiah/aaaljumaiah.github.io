// العربية والإنجليزية مكتوبة أصلًا، وبقية لغات العالم عبر ترجمة Google
const $ = s => document.querySelector(s), page = document.body.dataset.l, root = document.documentElement;
const RTL = new Set(['iw', 'ur', 'fa', 'fa-AF', 'ps', 'sd', 'ug', 'ckb', 'yi', 'dv', 'ms-Arab', 'pa-Arab', 'bal', 'nqo']);
let items = [];
const load = async () => { if (items.length) return; const d = await (await fetch('/langs.json')).json(); items = [{ c: 'ar', n: 'العربية', ar: 'العربية', en: 'Arabic', h: 1 }, { c: 'en', n: 'English', ar: 'الإنجليزية', en: 'English', h: 1 }, ...d.sort((a, b) => a[page].localeCompare(b[page], page))]; };
const mem = { get: () => { try { return localStorage.getItem('site-lang'); } catch { return null; } }, set: v => { try { v ? localStorage.setItem('site-lang', v) : localStorage.removeItem('site-lang'); } catch {} } };
const cookie = v => { for (const d of ['', `;domain=${location.hostname}`]) document.cookie = `googtrans=${v || ''};path=/${d}${v ? '' : ';expires=Thu, 01 Jan 1970 00:00:00 GMT'}`; };
const sub = location.pathname.replace(/^\/en\//, '/').replace(/^\/en$/, '/');
const dlg = $('#langs'), ul = $('#ll'), q = $('#lq'), bar = $('#tbar');

const draw = () => {
  const k = q.value.trim().toLowerCase(); ul.textContent = '';
  for (const i of items) {
    if (k && ![i.n, i.ar, i.en, i.c].some(x => x && x.toLowerCase().includes(k))) continue;
    const li = document.createElement('li'), b = document.createElement('button'), t = document.createElement('b'), s = document.createElement('small');
    b.type = 'button'; b.lang = i.c; t.textContent = i.n; s.textContent = i.h ? ul.dataset.hand : i[page]; if (i.h) li.className = 'h'; b.append(t, s); b.onclick = () => pick(i.c); li.append(b); ul.append(li);
  }
};
const pick = c => {
  cookie(); if (c === 'ar' || c === 'en') { mem.set(''); location.href = (c === 'en' ? '/en' : '') + sub; return; }
  mem.set(c); const base = RTL.has(c) ? 'ar' : 'en';
  location.href = (base === 'en' ? '/en' : '') + sub + '?lang=' + c;
};
const proxy = c => { location.replace(`https://${location.hostname.replace(/-/g, '--').replace(/\./g, '-')}.translate.goog${location.pathname}?_x_tr_sl=${page}&_x_tr_tl=${c}&_x_tr_hl=${c}`); };
const run = async c => {
  await load();
  const it = items.find(i => i.c === c); if (!it) return;
  const w = bar.querySelector('span'); bar.hidden = false; w.textContent = `${w.dataset.w}: ${it.n}`; bar.querySelector('button').onclick = () => pick(page);
  cookie(`/${page}/${c}`);
  window.gtInit = () => new google.translate.TranslateElement({ pageLanguage: page, autoDisplay: false }, 'gt');
  const s = document.createElement('script'); s.src = 'https://translate.google.com/translate_a/element.js?cb=gtInit'; s.onerror = () => proxy(c); document.head.append(s);
  const t0 = Date.now(), iv = setInterval(() => {
    if (/translated-/.test(root.className)) { clearInterval(iv); w.textContent = it.n; root.lang = c; return; }
    const sel = $('select.goog-te-combo');
    if (sel && sel.options.length > 1) { const o = [...sel.options].find(x => x.value === c); if (!o) { clearInterval(iv); proxy(c); return; } if (sel.value !== c) { sel.value = c; sel.dispatchEvent(new Event('change')); } }
    if (Date.now() - t0 > 12000) { clearInterval(iv); proxy(c); }
  }, 400);
};
$('#langBtn').addEventListener('click', async () => { q.value = ''; dlg.showModal(); await load(); draw(); });
q.addEventListener('input', draw);
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
{
  const want = new URLSearchParams(location.search).get('lang') || mem.get();
  if (want && /^[a-zA-Z-]{2,8}$/.test(want)) { const base = RTL.has(want) ? 'ar' : 'en'; if (base === page) run(want); else if (location.search.includes('lang=')) pick(want); }
}
