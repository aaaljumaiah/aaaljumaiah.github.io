import { cv } from '/cv-core.js';
const d = JSON.parse(document.getElementById('data').textContent), l = document.body.dataset.l, paper = document.getElementById('paper'), ph = document.getElementById('phone');
const $$ = s => [...document.querySelectorAll(s)], par = new URLSearchParams(location.search);
if (par.get('focus')) { const r = document.querySelector(`[name=focus][value="${CSS.escape(par.get('focus'))}"]`); if (r) r.checked = true; }
const draw = () => { paper.innerHTML = cv(d, l, { focus: document.querySelector('[name=focus]:checked').value, hide: $$('[name=sec]:not(:checked)').map(x => x.value), photo: document.getElementById('photo').checked, phone: ph.value.trim(), base: '/' }); };
document.querySelector('.panel').addEventListener('input', draw);
document.getElementById('print').addEventListener('click', () => print());
draw();
