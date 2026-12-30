// رسمة كل مشروع بألوانه
const phone = (p, alt) => `<div class="phone"><img src="/assets/${p.image}" alt="${alt}" loading="lazy" width="560" height="1000"></div>`;
const browser = (p, alt) => `<div class="browser"><i></i><img src="/assets/${p.image}" alt="${alt}" loading="lazy" width="900" height="725"></div>`;

const nada = () => {
  const pore = (x, y, k) => `<g transform="translate(${x} ${y})"><path d="M0-26 22 0 0 26-22 0Z" fill="#8E3F26"/><path d="M0-15 13 0 0 15-13 0Z" fill="#6B2C19"/>${k % 3 === 0 ? `<path class="drop" style="animation-delay:${(k % 7) * -.6}s" d="M0-6c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13Z" fill="#BFE9F2"/>` : ''}</g>`;
  let g = '', k = 0;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) g += pore(24 + c * 52 + (r % 2 ? 26 : 0), 34 + r * 52, k++);
  return `<svg viewBox="0 0 400 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="270" fill="#D98663"/><path d="M0 0h400v14H0z" fill="#E9A184"/>${g}<g fill="none" stroke="#BFE9F2" stroke-width="5" stroke-linecap="round" class="breeze"><path d="M-20 214c50-26 90 22 140 0s90-20 140 0"/><path d="M60 246c50-26 90 22 140 0s90-20 140 0"/></g></svg>`;
};
const zill = () => `<svg viewBox="0 0 400 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="270" fill="#15171C"/>
<g stroke="#FF8A4C" stroke-width="3" stroke-linecap="round" class="atk">${[[8, 40, 128, 92], [8, 135, 118, 135], [8, 236, 130, 182], [392, 34, 272, 92], [392, 140, 282, 137], [392, 240, 270, 184]].map(([a, b, c, e], i) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${e}" stroke-dasharray="10 14" style="animation-delay:${i * -.25}s"/>`).join('')}</g>
<path d="M200 28 276 56v66c0 56-34 94-76 114-42-20-76-58-76-114V56Z" fill="#0F2329" stroke="#4FD1E8" stroke-width="4" stroke-linejoin="round"/>
<path d="M200 50 256 71v50c0 42-24 71-56 88-32-17-56-46-56-88V71Z" fill="none" stroke="#4FD1E8" stroke-opacity=".35" stroke-width="2"/>
<g fill="none" stroke="#4FD1E8" stroke-width="4" stroke-linecap="round"><rect x="164" y="104" width="72" height="44" rx="22"/><path d="M182 118v16M174 126h16"/></g><g fill="#4FD1E8"><circle cx="214" cy="120" r="4"/><circle cx="222" cy="132" r="4"/></g>
<text x="200" y="176" text-anchor="middle" font-size="15" font-weight="600" fill="#4FD1E8" direction="ltr" class="ip" data-ip>•••.•••.•.••</text></svg>`;
const loop = () => {
  const fac = (x, c) => `<g transform="translate(${x} 92)"><path d="M0 92V34l26 16V34l26 16V34l26 16V6h16v86Z" fill="${c}"/><path d="M0 92h94v8H0z" fill="#0E1F35"/><g fill="#EADFC8"><path d="M12 64h12v14H12zM36 64h12v14H36zM60 64h12v14H60z"/></g></g>`;
  return `<svg viewBox="0 0 400 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="270" fill="#DCCFB2"/><path d="M0 192h400v78H0z" fill="#C9B88F"/>${fac(28, '#152B47')}${fac(278, '#2E7A53')}
<g fill="none" stroke="#2E7A53" stroke-width="5" stroke-linecap="round"><path id="lp1" d="M112 82C150 28 250 28 292 80" stroke-dasharray="2 13" class="flow"/><path d="M292 212c-42 38-138 38-180 0" stroke="#152B47" stroke-dasharray="2 13" class="flow"/></g>
<g class="crate"><rect x="180" y="26" width="34" height="30" rx="4" fill="#B98A4A"/><path d="M180 41h34M197 26v30" stroke="#8A6330" stroke-width="3"/></g><g class="crate b"><rect x="186" y="226" width="30" height="28" rx="14" fill="#5DAE7E"/></g></svg>`;
};
const C = {
  ar: { q: 'تأخر المترو 18 دقيقة، هل أستطيع استرداد المبلغ؟', a: 'التأخير 18 دقيقة، وحد المترو 15 دقيقة فأكثر. رحلتك مؤهلة للمراجعة، وفُتحت لك تذكرة.', src: 'المصدر', c: 'القرار من الكود، لا من النموذج', site: 'متجر العروض', warn: 'انتبه', wt: 'على هذا المتجر بلاغات احتيال سابقة', no: 'لا تكمل', go: 'التفاصيل', num: 'رقم الجوال' },
  en: { q: 'The metro was 18 minutes late. Can I get a refund?', a: 'The delay was 18 minutes and the metro threshold is 15. Your trip qualifies for review, so I opened a ticket.', src: 'Source', c: 'Decided by code, not the model', site: 'Offers store', warn: 'Careful', wt: 'This store has previous fraud reports', no: 'Leave', go: 'Details', num: 'Phone number' }
};
const chat = l => `<div class="chat" aria-hidden="true"><p class="me-b">${C[l].q}</p><p class="bot">${C[l].a}<small>${C[l].src} <bdi dir="ltr">[P03.1]</bdi></small></p><p class="code">${C[l].c}</p></div>`;
const momen = l => `<div class="store" aria-hidden="true"><p class="bar">${C[l].site}</p><p class="inp">${C[l].num}</p><div class="alert"><svg viewBox="0 0 24 24"><path d="M12 3 22 20H2Z" fill="#B3261E"/><path d="M12 10v5M12 17.4v.2" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg><b>${C[l].warn}</b><span>${C[l].wt}</span><i>${C[l].no}</i></div></div>`;
const evac = (l, u) => `<div class="evac" data-safe="${u.evacSafe}" data-fire="${u.evacFire}" data-trap="${u.evacTrap}"><div class="ev-h"><span class="ev-s" role="status">${u.evacSafe}</span><button type="button" data-reset>${u.evacReset}</button></div><div class="grid" id="evac" dir="ltr"></div><p>${u.evac}</p><small>${u.demo}</small></div>`;

export function art(p, l, u) {
  const alt = p.name[l];
  switch (p.art) {
    case 'phone': return phone(p, alt);
    case 'browser': return browser(p, alt);
    case 'evac': return evac(l, u);
    case 'nada': return nada();
    case 'zill': return zill();
    case 'loop': return loop();
    case 'chat': return chat(l);
    case 'momen': return momen(l);
  }
  return '';
}
