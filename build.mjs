// يبني الموقع الثابت في dist/ من content/site.json و data/github.json
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';
import { cv, esc, month } from './src/cv.mjs';
import { art } from './src/art.mjs';
import { langs } from './src/langs.mjs';

const d = JSON.parse(readFileSync('content/site.json', 'utf8'));
const gh = JSON.parse(readFileSync('data/github.json', 'utf8'));
const U = {
  ar: { dir: 'rtl', other: 'en', otherName: 'English', projects: 'المشاريع', work: 'الخبرات', vol: 'التطوع', certs: 'الشهادات', contact: 'تواصل', cv: 'السيرة الذاتية', menu: 'القائمة', lang: 'ترجمة', skip: 'تخطَّ إلى المحتوى',
    see: 'شاهد مشاريعي', ptitle: 'عشرة مشاريع، لكل منها عالمه', psub: 'اضغط اسم المشروع للانتقال إليه.', problem: 'المشكلة', solution: 'الحل', role: 'دوري', details: 'التفاصيل', close: 'إغلاق', more: 'بقية المشاريع', prev: 'السابق', next: 'التالي',
    wtitle: 'الخبرات', now: 'الآن', skills: 'المهارات', edu: 'التعليم', ctitle: 'الشهادات والبرامج', cpro: 'شهادات مهنية', all: 'الكل', ai: 'ذكاء وبيانات', cyber: 'أمن سيبراني', cloud: 'سحابة ومنصات', other: 'مهني', cmore: 'كل الشهادات على LinkedIn', view: 'اعرض الشهادة', cred: 'رقم الاعتماد',
    hours: 'ساعة تطوعية موثقة', roles: 'المناصب', live: 'من GitHub مباشرة', livesub: 'يتحدّث هذا القسم تلقائيًا مع كل عمل جديد على مشاريعي.', updated: 'آخر تحديث', code: 'الكود', open: 'فتح', news: 'آخر الأخبار',
    say: 'لنعمل معًا', copy: 'انسخ البريد', copied: 'تم النسخ', share: 'شارك الموقع', shared: 'تم نسخ الرابط', vcard: 'احفظ جهة الاتصال', scan: 'امسح الرمز لفتح الموقع', foot: 'البيانات محدثة بتاريخ', ltitle: 'اختر لغتك', lsearch: 'ابحث عن لغة', lhand: 'نسخة أصلية', lnote: 'بقية اللغات ترجمة آلية من Google.', lwait: 'جاري الترجمة', lback: 'رجوع للأصل',
    evac: 'اضغط أي مكان في المبنى لإشعال حريق، وشاهد كيف تتغير المسارات.', evacReset: 'إعادة', evacSafe: 'كل المسارات سالكة', evacTrap: 'مناطق محاصرة', evacFire: 'حريق نشط، المسار يتغيّر', demo: 'محاكاة مبسطة لفكرة المشروع' },
  en: { dir: 'ltr', other: 'ar', otherName: 'العربية', projects: 'Projects', work: 'Experience', vol: 'Volunteering', certs: 'Certificates', contact: 'Contact', cv: 'Résumé', menu: 'Menu', lang: 'Translate', skip: 'Skip to content',
    see: 'See my projects', ptitle: 'Ten projects, each with its own world', psub: 'Tap a name to jump straight to it.', problem: 'Problem', solution: 'Solution', role: 'My role', details: 'Details', close: 'Close', more: 'More projects', prev: 'Previous', next: 'Next',
    wtitle: 'Where I have worked', now: 'Present', skills: 'What I can do', edu: 'Education', ctitle: 'Certificates and programs', cpro: 'Professional certifications', all: 'All', ai: 'AI and data', cyber: 'Cybersecurity', cloud: 'Cloud and platforms', other: 'Career', cmore: 'All certificates on LinkedIn', view: 'View certificate', cred: 'Credential ID',
    hours: 'certified volunteer hours', roles: 'Positions', live: 'Live from GitHub', livesub: 'This section updates itself whenever I work on a project.', updated: 'Last updated', code: 'Code', open: 'Open it', news: 'Latest news',
    say: "Let's work together", copy: 'Copy email', copied: 'Copied', share: 'Share this site', shared: 'Link copied', vcard: 'Save contact', scan: 'Scan to open this site', foot: 'Data updated on', ltitle: 'Choose your language', lsearch: 'Search for a language', lhand: 'Original', lnote: 'Other languages are machine translated by Google.', lwait: 'Translating', lback: 'Back to original',
    evac: 'Tap anywhere in the building to start a fire and watch the routes change.', evacReset: 'Reset', evacSafe: 'All routes are clear', evacTrap: 'Areas cut off', evacFire: 'Active fire, rerouting', demo: 'Simplified simulation of the idea' }
};
const day = (s, l) => s.length < 8 ? month(s, l) : new Intl.DateTimeFormat(l === 'ar' ? 'ar-u-ca-gregory-nu-latn' : 'en', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(s));
const ver = Date.now().toString(36);
const icon = {
  globe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
  arrow: '<svg class="flip" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  out: '<svg class="flip" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 16 17 7M9 7h8v8"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
};
const style = t => `--bg:${t.bg};--ink:${t.ink};--sub:${t.sub};--ac:${t.accent};--on:${t.onAccent};--pn:${t.panel}`;

function head(l, { title, desc, path, extra = '' }) {
  const o = U[l].other, p = x => d.url + (x === 'en' ? '/en' : '') + path;
  return `<!doctype html>
<html lang="${l}" dir="${U[l].dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#8E0F27">
<link rel="canonical" href="${p(l)}"><link rel="alternate" hreflang="${l}" href="${p(l)}"><link rel="alternate" hreflang="${o}" href="${p(o)}">
<meta property="og:type" content="profile"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${p(l)}"><meta property="og:image" content="${d.url}/assets/share-${l}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="${l === 'ar' ? 'ar_SA' : 'en_US'}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/assets/icon-180.png">
<link rel="preload" href="/assets/alexandria-${l === 'ar' ? 'arabic' : 'latin'}-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/${extra || 'style'}.css?${ver}">`;
}

const nav = l => { const u = U[l], h = l === 'en' ? '/en/' : '/'; return `<a class="skip" href="#main">${u.skip}</a>
<header class="nav" id="nav"><a class="brand" href="${h}" aria-label="${esc(d.name[l])}"><svg viewBox="0 0 40 40" aria-hidden="true"><use href="#mono"/></svg><span class="notranslate" translate="no">${esc(d.name[l])}</span></a>
<nav aria-label="${u.menu}">${[['projects', u.projects], ['work', u.work], ['volunteer', u.vol], ['certs', u.certs], ['contact', u.contact]].map(([i, t]) => `<a href="#${i}">${t}</a>`).join('')}</nav>
<div class="tools"><button type="button" class="lang" id="langBtn" aria-haspopup="dialog">${icon.globe}<span>${u.lang}</span></button><a class="cvb" href="${h}cv/">${u.cv}</a></div></header>`; };

const links = (p, l) => p.links.map((k, i) => `<a class="btn ${i ? 'ghost' : ''}" href="${esc(k.href)}" target="_blank" rel="noopener">${esc(k.label[l])}${icon.out}</a>`).join('');
const facts = (p, l) => `<dl class="facts"><div><dt>${U[l].problem}</dt><dd>${esc(p.problem[l])}</dd></div><div><dt>${U[l].solution}</dt><dd>${esc(p.solution[l])}</dd></div><div><dt>${U[l].role}</dt><dd>${esc(p.role[l])}</dd></div></dl>`;
const stack = p => `<ul class="stack" dir="ltr">${p.stack.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`;

function page(l) {
  const u = U[l], x = v => esc(v[l]);
  const full = d.projects.filter(p => p.size === 'full'), cards = d.projects.filter(p => p.size === 'card');
  const title = `${d.name[l]} | ${d.role[l]}`;
  const ld = { '@context': 'https://schema.org', '@type': 'Person', name: d.fullName.en, alternateName: d.fullName.ar, url: d.url, image: `${d.url}/assets/avatar.jpg`, jobTitle: d.role.en, email: `mailto:${d.email}`, address: { '@type': 'PostalAddress', addressLocality: 'Riyadh', addressCountry: 'SA' }, sameAs: [d.linkedin, `https://github.com/${d.github}`], alumniOf: 'King Saud University', knowsLanguage: ['ar', 'en'] };
  return `${head(l, { title, desc: d.lead[l], path: '/' })}
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body data-l="${l}">
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><g id="mono"><rect width="40" height="40" rx="9" fill="currentColor"/><g fill="var(--mono,#8E0F27)"><path d="M8 9h9v4h-5v4h5v4H8zM23 9h9v12h-4v-8h-5z"/><rect x="8" y="25" width="24" height="2.6" rx="1.3"/><rect x="8" y="29.4" width="24" height="2.6" rx="1.3"/></g></g></defs></svg>
${nav(l)}
<main id="main">
<section class="hero" id="top" data-bg="#8E0F27" data-ink="#FFFFFF">
<canvas id="cloth" aria-hidden="true"></canvas>
<div class="hero-in">
<div class="hero-t"><h1 class="notranslate" translate="no">${x(d.name)}</h1><p class="hrole">${x(d.role)}</p><p class="hlead">${x(d.lead)}</p>
<p class="acts"><a class="btn" href="#projects">${u.see}${icon.arrow}</a><a class="btn ghost" href="${l === 'en' ? '/en/' : '/'}cv/">${u.cv}</a></p></div>
<img class="me" src="/assets/portrait.webp" width="802" height="891" alt="${x(d.fullName)}" fetchpriority="high">
</div>
</section>
<section class="agal" data-bg="#151013" data-ink="#FFFFFF" aria-labelledby="rk"><div class="cord" aria-hidden="true"></div><div class="wrap"><h2 id="rk">${x(d.ranksTitle)}</h2>
<ul class="ranks">${d.ranks.map(r => `<li>${r.project ? `<a href="#${r.project}">` : '<div>'}<b aria-hidden="true">${r.n}</b><span><strong>${x(r.title)}</strong><em>${x(r.event)}</em><small>${x(r.note)}</small><time datetime="${r.date}">${month(r.date, l)}</time></span>${r.project ? '</a>' : '</div>'}</li>`).join('')}</ul></div></section>

<section class="pintro" id="projects" data-bg="#FFFFFF" data-ink="#151013"><div class="wrap"><h2>${u.ptitle}</h2><p>${u.psub}</p>
<ul class="chips">${d.projects.map(p => `<li><a href="#${p.id}" class="notranslate" translate="no" style="${style(p.theme)}">${x(p.name)}</a></li>`).join('')}</ul></div></section>

${full.map(p => `<article class="world" id="${p.id}" data-bg="${p.theme.bg}" data-ink="${p.theme.ink}" style="${style(p.theme)}"><div class="wrap">
<div class="w-t"><p class="badge">${x(p.badge)}</p><h3 class="notranslate" translate="no">${x(p.name)}</h3><p class="tag">${x(p.tag)}</p><p class="line">${x(p.line)}</p>${facts(p, l)}${p.extra ? `<p class="extra">${x(p.extra)}</p>` : ''}${stack(p)}${p.links.length ? `<p class="acts">${links(p, l)}</p>` : ''}</div>
<div class="w-a">${art(p, l, u)}</div></div></article>`).join('\n')}

<section class="shelf" data-bg="#FFFFFF" data-ink="#151013" aria-labelledby="mr"><div class="wrap sh"><h2 id="mr">${u.more}</h2><p class="arrows"><button type="button" data-go="-1" aria-label="${u.prev}">${icon.arrow}</button><button type="button" data-go="1" aria-label="${u.next}">${icon.arrow}</button></p></div>
<ul class="rail" id="rail" tabindex="0" aria-label="${u.more}">${cards.map(p => `<li id="${p.id}" style="${style(p.theme)}"><div class="c-a">${art(p, l, u)}</div><div class="c-t"><p class="tag">${x(p.tag)}</p><h3 class="notranslate" translate="no">${x(p.name)}</h3><p class="line">${x(p.line)}</p><p class="acts"><button type="button" class="btn" data-open="dlg-${p.id}">${u.details}</button>${links({ links: p.links.slice(0, 1).map(k => k) }, l).replace('class="btn "', 'class="btn ghost"')}</p></div></li>`).join('')}</ul></section>
${cards.map(p => `<dialog class="sheet" id="dlg-${p.id}" style="${style(p.theme)}" aria-labelledby="t-${p.id}"><button type="button" class="x" data-close aria-label="${u.close}">${icon.close}</button><p class="badge">${x(p.badge)}</p><h3 id="t-${p.id}" class="notranslate" translate="no">${x(p.name)}</h3><p class="line">${x(p.line)}</p>${facts(p, l)}${p.event ? `<p class="extra">${x(p.event)}</p>` : ''}${stack(p)}${p.links.length ? `<p class="acts">${links(p, l)}</p>` : ''}</dialog>`).join('\n')}

<section class="work" id="work" data-bg="#FFFFFF" data-ink="#151013"><div class="wrap"><h2>${u.wtitle}</h2>
<ol class="tl">${d.experience.map(e => `<li${e.to ? '' : ' class="on"'}><p class="when"><time>${month(e.from, l)}</time> – ${e.to ? `<time>${month(e.to, l)}</time>` : `<b>${u.now}</b>`}</p><div><h3>${x(e.title)}</h3><p class="org">${x(e.org)}</p><ul>${e.points[l].map(p => `<li>${esc(p)}</li>`).join('')}</ul></div></li>`).join('')}</ol>
<div class="two"><div><h2>${u.skills}</h2><dl class="sk">${d.skills.map(s => `<div><dt>${x(s.name)}</dt><dd dir="ltr" class="notranslate" translate="no">${s.items.map(i => `<span>${esc(i)}</span>`).join('')}</dd></div>`).join('')}</dl></div>
<div><h2>${u.edu}</h2><ul class="edu">${d.education.map(e => `<li><p class="when">${month(e.from, l)} – ${e.to ? month(e.to, l) : u.now}</p><h3>${x(e.title)}</h3><p>${x(e.org)}</p></li>`).join('')}</ul></div></div></div></section>

<section class="vol" id="volunteer" data-bg="#8E0F27" data-ink="#FFFFFF"><div class="wrap"><div class="v-h"><h2>${x(d.volunteer.title)}</h2><p class="hrs"><b><bdi dir="ltr">${d.volunteer.hours}+</bdi></b> ${u.hours}</p></div>
<div class="letters">${d.volunteer.letters.map(c => `<figure><button type="button" data-zoom="/assets/${c.image}" data-cap="${x(c.title)}، ${x(c.term)}" aria-label="${u.view}: ${x(c.title)}"><img src="/assets/${c.image}" width="798" height="572" loading="lazy" alt="${x(c.title)}، ${x(c.term)}. ${x(d.volunteer.signed)}"></button><figcaption><strong>${x(c.title)}</strong><span>${x(c.term)}</span></figcaption></figure>`).join('')}</div>
<p class="signed">${x(d.volunteer.signed)}</p>
<h3 class="rh">${u.roles}</h3><ul class="roles">${d.volunteer.roles.map(r => `<li><strong>${x(r.title)}</strong><span>${x(r.org)}</span><small>${x(r.note)}</small></li>`).join('')}</ul></div></section>

<section class="certs" id="certs" data-bg="#F0E2C8" data-ink="#151013"><div class="wrap"><h2>${u.ctitle}</h2>
<div class="pro"><h3>${u.cpro}</h3><ul dir="ltr">${d.proCerts.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
<div class="filters" role="group">${['all', 'ai', 'cyber', 'cloud', 'other'].map((c, i) => `<button type="button" data-f="${c}" aria-pressed="${!i}">${u[c]}</button>`).join('')}</div>
<ul class="clist" id="clist">${d.certs.map(c => `<li data-c="${c.cat}"><time datetime="${c.date}">${month(c.date, l)}</time><div><strong>${x(c.name)}</strong><span>${x(c.org)}${c.id ? ` · ${u.cred} <bdi dir="ltr">${esc(c.id)}</bdi>` : ''}</span></div>${c.image ? `<button type="button" class="mini" data-zoom="/assets/${c.image}" data-cap="${x(c.name)}" aria-label="${u.view}: ${x(c.name)}"><img src="/assets/${c.image}" width="112" height="78" loading="lazy" alt=""></button>` : ''}</li>`).join('')}
<li data-c="ai"><time datetime="2026-09">${month('2026-09', l)}</time><div><strong>${x(d.ranks[2].event)}</strong><span>${x(d.ranks[2].title)}${l === 'ar' ? '،' : ','} ${x(d.ranks[2].note)}</span></div><button type="button" class="mini" data-zoom="/assets/guard-3rd.webp" data-cap="${x(d.ranks[2].title)}" aria-label="${u.view}: ${x(d.ranks[2].event)}"><img src="/assets/guard-3rd.webp" width="112" height="78" loading="lazy" alt=""></button></li></ul>
<p class="acts"><a class="btn" href="${d.linkedin}/details/certifications/" target="_blank" rel="noopener">${u.cmore} (${d.certsTotal})${icon.out}</a></p></div></section>

<section class="live" id="live" data-bg="#151013" data-ink="#FFFFFF"><div class="wrap two"><div><h2>${u.live}</h2><p class="ls">${u.livesub}</p><ul class="repos" id="repos">${gh.repos.map(r => `<li data-r="${esc(r.name)}"><h3 dir="ltr" class="notranslate" translate="no">${esc(r.name)}</h3><p>${esc(d.repoNotes[r.name]?.[l] || r.description || '')}</p><p class="meta"><span class="lng">${esc(r.language || '')}</span><span>${u.updated}: <time datetime="${esc(r.pushed)}">${esc(new Intl.DateTimeFormat(l === 'ar' ? 'ar-u-ca-gregory-nu-latn' : 'en', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(r.pushed)))}</time></span></p><p class="rl"><a href="https://github.com/${d.github}/${esc(r.name)}" target="_blank" rel="noopener">${u.code}</a>${r.page ? `<a href="${esc(r.page)}" target="_blank" rel="noopener">${u.open}</a>` : ''}</p></li>`).join('')}</ul></div>
<div><h2>${u.news}</h2><ul class="news">${d.news.map(n => `<li><time datetime="${n.date}">${day(n.date, l)}</time><p>${x(n.text)}</p></li>`).join('')}</ul></div></div></section>

<section class="contact" id="contact" data-bg="#8E0F27" data-ink="#FFFFFF"><div class="wrap"><div><h2>${u.say}</h2><p class="open">${x(d.openTo)}</p>
<p class="mail"><a href="mailto:${d.email}" dir="ltr">${d.email}</a></p>
<p class="acts"><button type="button" class="btn" id="copy" data-v="${d.email}" data-ok="${u.copied}">${u.copy}</button><a class="btn ghost" href="${d.linkedin}" target="_blank" rel="noopener">LinkedIn${icon.out}</a><a class="btn ghost" href="https://github.com/${d.github}" target="_blank" rel="noopener">GitHub${icon.out}</a></p>
<p class="acts"><button type="button" class="btn ghost" id="share" data-ok="${u.shared}">${u.share}</button><a class="btn ghost" href="/abdulrahman-aljumaiah.vcf" download>${u.vcard}</a></p></div>
<figure class="qr"><img src="/assets/qr.svg" width="180" height="180" alt="${u.scan}" loading="lazy"><figcaption>${u.scan}</figcaption></figure></div></section>
</main>
<footer><p>${x(d.fullName)} · ${x(d.location)}</p><p>${u.foot} <time datetime="${d.updated}">${esc(new Intl.DateTimeFormat(l === 'ar' ? 'ar-u-ca-gregory-nu-latn' : 'en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(d.updated)))}</time></p></footer>
${tail(l)}
<script type="module" src="/main.js?${ver}"></script>
</body></html>`;
}

const tail = l => { const u = U[l]; return `<dialog class="zoom" id="zoom"><button type="button" class="x" data-close aria-label="${u.close}">${icon.close}</button><img alt=""><p></p></dialog>
<dialog class="langs notranslate" id="langs" translate="no" aria-labelledby="lt"><button type="button" class="x" data-close aria-label="${u.close}">${icon.close}</button><h2 id="lt">${u.ltitle}</h2><input type="search" id="lq" placeholder="${u.lsearch}" aria-label="${u.lsearch}" autocomplete="off"><ul id="ll" data-hand="${u.lhand}"></ul><p class="ln">${u.lnote}</p></dialog>
<div id="gt" hidden></div><div class="tbar notranslate" id="tbar" translate="no" hidden><span data-w="${u.lwait}"></span><button type="button">${u.lback}</button></div>
<script type="module" src="/lang.js?${ver}"></script>`; };

function cvPage(l) {
  const u = U[l], a = l === 'ar', c = a
    ? { t: 'السيرة الذاتية', h: 'السيرة الذاتية حسب الوظيفة', f: 'التركيز', o: [['all', 'شاملة'], ['ai', 'ذكاء اصطناعي'], ['cyber', 'أمن سيبراني'], ['it', 'دعم وبنية تحتية'], ['software', 'هندسة برمجيات']], s: 'الأقسام', p: 'الصورة', n: 'رقم الجوال (يظهر في ورقتك فقط ولا يُنشر)', b: 'اطبع أو احفظ PDF', d: 'حمّل PDF الجاهز', back: 'الموقع' }
    : { t: 'Résumé', h: 'Tailor my résumé to the role', f: 'Focus', o: [['all', 'General'], ['ai', 'AI'], ['cyber', 'Cybersecurity'], ['it', 'IT and infrastructure'], ['software', 'Software engineering']], s: 'Sections', p: 'Photo', n: 'Phone number (stays on your page, never published)', b: 'Print or save PDF', d: 'Download ready PDF', back: 'Website' };
  const secs = a ? { summary: 'نبذة', results: 'المراكز', exp: 'الخبرات', proj: 'المشاريع', edu: 'التعليم', skills: 'المهارات', certs: 'الشهادات', vol: 'التطوع' } : { summary: 'Summary', results: 'Awards', exp: 'Experience', proj: 'Projects', edu: 'Education', skills: 'Skills', certs: 'Certificates', vol: 'Volunteering' };
  const slim = { ...d, news: undefined, repoNotes: undefined };
  return `${head(l, { title: `${c.t} | ${d.name[l]}`, desc: d.lead[l], path: '/cv/', extra: 'cv' })}
</head>
<body data-l="${l}">
<aside class="panel"><p class="top"><a href="${a ? '/' : '/en/'}">${c.back}</a><a href="${a ? '/en/cv/' : '/cv/'}" lang="${u.other}">${u.otherName}</a><button type="button" id="langBtn">${icon.globe}${u.lang}</button></p>
<h1>${c.h}</h1>
<fieldset><legend>${c.f}</legend>${c.o.map(([v, t], i) => `<label class="pill"><input type="radio" name="focus" value="${v}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset>
<fieldset><legend>${c.s}</legend>${Object.entries(secs).map(([v, t]) => `<label class="pill"><input type="checkbox" name="sec" value="${v}" checked><span>${t}</span></label>`).join('')}<label class="pill"><input type="checkbox" id="photo"><span>${c.p}</span></label></fieldset>
<label class="ph">${c.n}<input type="tel" id="phone" dir="ltr" autocomplete="tel" maxlength="20"></label>
<p class="do"><button type="button" id="print">${c.b}</button><a href="/cv-${l}.pdf" download="CV-Abdulrahman-Aljumaiah-${l}.pdf">${c.d}</a></p></aside>
<main class="paper" id="paper">${cv(d, l)}</main>
${tail(l)}
<script type="application/json" id="data">${JSON.stringify(slim).replace(/</g, '\\u003c')}</script>
<script type="module" src="/cv-page.js?${ver}"></script>
</body></html>`;
}

rmSync('dist', { recursive: true, force: true });
for (const p of ['dist/cv', 'dist/en/cv']) mkdirSync(p, { recursive: true });
cpSync('assets', 'dist/assets', { recursive: true });
for (const f of ['style.css', 'cv.css', 'main.js', 'lang.js', 'cv-page.js']) cpSync(`src/${f}`, `dist/${f}`);
cpSync('src/cv.mjs', 'dist/cv-core.js');
for (const l of ['ar', 'en']) {
  const b = l === 'en' ? 'dist/en/' : 'dist/';
  writeFileSync(`${b}index.html`, page(l));
  writeFileSync(`${b}cv/index.html`, cvPage(l));
  try { cpSync(`assets/cv-${l}.pdf`, `dist/cv-${l}.pdf`); } catch {}
}
writeFileSync('dist/404.html', page('ar').replace('<title>', '<title>404 | '));
writeFileSync('dist/.nojekyll', '');
writeFileSync('dist/langs.json', JSON.stringify(langs));
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${d.url}/sitemap.xml\n`);
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', '/en/', '/cv/', '/en/cv/'].map(p => `<url><loc>${d.url}${p}</loc><lastmod>${d.updated}</lastmod></url>`).join('')}</urlset>\n`);
writeFileSync('dist/abdulrahman-aljumaiah.vcf', ['BEGIN:VCARD', 'VERSION:3.0', 'N;CHARSET=UTF-8:Aljumaiah;Abdulrahman;Saleh;;', `FN;CHARSET=UTF-8:${d.name.en} | ${d.name.ar}`, `TITLE;CHARSET=UTF-8:${d.role.en}`, `EMAIL;TYPE=INTERNET:${d.email}`, `URL:${d.url}`, `URL:${d.linkedin}`, 'ADR;TYPE=HOME;CHARSET=UTF-8:;;;Riyadh;;;Saudi Arabia', 'END:VCARD', ''].join('\r\n'));
console.log('built dist/');
