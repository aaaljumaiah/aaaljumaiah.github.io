// رسمة كل مشروع بألوانه
const phone = (p, alt) => `<div class="phone"><img src="/assets/${p.image}" alt="${alt}" loading="lazy" width="560" height="1000"></div>`;
const browser = (p, alt) => `<div class="browser"><i></i><img src="/assets/${p.image}" alt="${alt}" loading="lazy" width="900" height="725"></div>`;

const nada = () => {
  const pore = (x, y, k) => `<g transform="translate(${x} ${y})"><path d="M0-26 22 0 0 26-22 0Z" fill="#5b2413" opacity=".55"/><path d="M0-15 13 0 0 15-13 0Z" fill="#3f170c" opacity=".6"/>${k % 2 === 0 ? `<path class="drop" style="animation-delay:${(k % 7) * -.6}s" d="M0-6c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13Z" fill="#BFE9F2"/>` : ''}</g>`;
  let g = '', k = 0;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) g += pore(24 + c * 52 + (r % 2 ? 26 : 0), 34 + r * 52, k++);
  return `<svg viewBox="0 0 400 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect class="wall" width="400" height="270"/><path d="M0 0h400v14H0z" fill="#fff" opacity=".22"/><g class="dropw0">${g}</g><g fill="none" stroke="#BFE9F2" stroke-width="5" stroke-linecap="round" class="breeze"><path d="M-20 214c50-26 90 22 140 0s90-20 140 0"/><path d="M60 246c50-26 90 22 140 0s90-20 140 0"/></g></svg>`;
};
const zill = () => `<svg viewBox="0 0 400 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="270" fill="#15171C"/>
<g stroke="#FF8A4C" stroke-width="3" stroke-linecap="round" class="atk">${[[8, 40, 128, 92], [8, 135, 118, 135], [8, 236, 130, 182], [392, 34, 272, 92], [392, 140, 282, 137], [392, 240, 270, 184]].map(([a, b, c, e], i) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${e}" stroke-dasharray="10 14" style="animation-delay:${i * -.25}s"/>`).join('')}</g>
<path class="sh" d="M200 28 276 56v66c0 56-34 94-76 114-42-20-76-58-76-114V56Z" fill="#0F2329" stroke="#4FD1E8" stroke-width="4" stroke-linejoin="round"/>
<path class="sh in" d="M200 50 256 71v50c0 42-24 71-56 88-32-17-56-46-56-88V71Z" fill="none" stroke="#4FD1E8" stroke-opacity=".35" stroke-width="2"/>
<g fill="none" stroke="#4FD1E8" stroke-width="4" stroke-linecap="round"><rect x="164" y="104" width="72" height="44" rx="22"/><path d="M182 118v16M174 126h16"/></g><g fill="#4FD1E8"><circle cx="214" cy="120" r="4"/><circle cx="222" cy="132" r="4"/></g>
<text x="200" y="176" text-anchor="middle" font-size="15" font-weight="600" fill="#4FD1E8" direction="ltr" class="ip" data-ip>•••.•••.•.••</text></svg>`;
const loop = () => {
  const fac = (x, c) => `<g transform="translate(${x} 92)"><path d="M0 92V34l26 16V34l26 16V34l26 16V6h16v86Z" fill="${c}"/><path d="M0 92h94v8H0z" fill="#0E1F35"/><g fill="#EADFC8"><path d="M12 64h12v14H12zM36 64h12v14H36zM60 64h12v14H60z"/></g></g>`;
  return `<svg viewBox="0 0 400 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="270" fill="#DCCFB2"/><path d="M0 192h400v78H0z" fill="#C9B88F"/>${fac(28, '#152B47')}${fac(278, '#2E7A53')}
<g fill="none" stroke="#2E7A53" stroke-width="5" stroke-linecap="round"><path id="lp1" d="M112 82C150 28 250 28 292 80" stroke-dasharray="2 13" class="flow"/><path d="M292 212c-42 38-138 38-180 0" stroke="#152B47" stroke-dasharray="2 13" class="flow"/></g>
<g class="crate"><rect class="cb" x="180" y="26" width="34" height="30" rx="4" fill="#B98A4A"/><path d="M180 41h34M197 26v30" stroke="#8A6330" stroke-width="3"/></g><g class="crate b"><rect x="186" y="226" width="30" height="28" rx="14" fill="#5DAE7E"/></g></svg>`;
};
// محطة جديل: صور المجسم من كل زاوية وفي كل مرحلة بناء، والحركة في turn.js
const PIN = {
  machine: { ar: ['مكينة الإسبريسو', 'مجموعتان، يعني كوبين مع بعض.'], en: ['Espresso machine', 'Two groups, so two cups at once.'] },
  grinder: { ar: ['المطحنة', 'تطحن الحبوب لحظة الطلب.'], en: ['Grinder', 'Grinds the beans to order.'] },
  barista: { ar: ['الباريستا', 'يحضّر كل كوب أمام الضيف.'], en: ['Barista', 'Makes every cup in front of the guest.'] },
  cups: { ar: ['الأكواب', 'ينطبع عليها اسم المناسبة.'], en: ['Cups', 'Printed with the name of the event.'] },
  box: { ar: ['بوكس الضيافة', 'ست حبات حلا مشكّلة.'], en: ['Treat box', 'Six assorted sweets.'] }
};
const turn = (p, l) => `<div class="tt" id="turn"><canvas width="840" height="724" role="img" aria-label="${l === 'ar' ? 'مجسم ثلاثي الأبعاد لمحطة جديل. اسحب لتدويره.' : '3D model of the Jadeel station. Drag to rotate it.'}"></canvas><img class="tt-p" src="/assets/jd-day.webp" width="840" height="724" loading="lazy" alt=""><div class="tt-n" hidden>${Object.entries(PIN).map(([k, v]) => `<button type="button" data-pin="${k}" aria-label="${v[l][0]}: ${v[l][1]}"><i></i><span><b>${v[l][0]}</b>${v[l][1]}</span></button>`).join('')}</div></div>`;
const evac = (l, u) => `<div class="evac" data-safe="${u.evacSafe}" data-fire="${u.evacFire}" data-trap="${u.evacTrap}"><div class="ev-h"><span class="ev-s" role="status">${u.evacSafe}</span><button type="button" data-reset>${u.evacReset}</button></div><div class="grid" id="evac" dir="ltr"></div><p>${u.evac}</p><small>${u.demo}</small></div>`;

export function art(p, l, u) {
  const alt = p.name[l];
  switch (p.art) {
    case 'phone': return p.size === 'full' ? phone(p, alt) : '';
    case 'turn': return turn(p, l);
    case 'evac': return evac(l, u);
    case 'nada': return nada();
    case 'zill': return zill();
    case 'loop': return loop();
  }
  return '';
}
export const shot = (p, l) => !p.image || p.size === 'full' ? '' : p.art === 'phone' ? phone(p, p.name[l]) : browser(p, p.name[l]);
