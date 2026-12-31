// يبني الموقع الثابت في dist/ من content/site.json و data/github.json
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';
import { cv, esc, month } from './src/cv.mjs';
import { art, shot } from './src/art.mjs';
import { demo } from './src/demos.mjs';
import { langs } from './src/langs.mjs';

const d = JSON.parse(readFileSync('content/site.json', 'utf8'));
const gh = JSON.parse(readFileSync('data/github.json', 'utf8'));
const U = {
  ar: { dir: 'rtl', other: 'en', otherName: 'English', projects: 'المشاريع', work: 'الخبرات', vol: 'التطوع', certs: 'الشهادات', contact: 'تواصل', cv: 'السيرة الذاتية', menu: 'القائمة', lang: 'ترجمة', skip: 'تخطَّ إلى المحتوى',
    see: 'شاهد مشاريعي', ptitle: 'أحد عشر مشروعًا، لكل منها عالمه', fresh: 'جديد', psub: 'اضغط أي مشروع ليملأ المكان بلونه.', enter: 'ادخل المشروع', rankSee: 'شاهد المشروع', skTitle: 'المهارات', yrs: 'السنة', drag: 'اسحب الشهادة أو استخدم الأسهم', problem: 'المشكلة', solution: 'الحل', role: 'دوري', details: 'التفاصيل', close: 'إغلاق', more: 'بقية المشاريع', prev: 'السابق', next: 'التالي',
    wtitle: 'الخبرات', now: 'الآن', skills: 'المهارات', edu: 'التعليم', ctitle: 'الشهادات والبرامج', cpro: 'شهادات مهنية', all: 'الكل', ai: 'ذكاء وبيانات', cyber: 'أمن سيبراني', cloud: 'سحابة ومنصات', other: 'مهني', cmore: 'كل الشهادات على LinkedIn', view: 'اعرض الشهادة', cred: 'رقم الاعتماد',
    hours: 'ساعة تطوعية موثقة', roles: 'مشاركات أخرى', clubs: 'الأندية والجهات', snap: 'التقط صورة', nextv: 'المقطع التالي', ranksM: 'الجوائز', more: 'المزيد', moreA: 'جوائز وتكريمات أخرى', here: 'أنت هنا', voices: 'التوصيات', logo: 'شعار', hack: 'الهاكاثونات', hackS: 'الشعار، والمشروع الذي شاركت به، وصور من المكان.', mom: 'توثيق اللحظات', momS: 'صور من فعاليات وبرامج حضرتها أو عملت فيها.', live: 'من GitHub مباشرة', livesub: 'يتحدّث هذا القسم تلقائيًا مع كل عمل جديد على مشاريعي.', updated: 'آخر تحديث', code: 'الكود', open: 'فتح', news: 'آخر الأخبار',
    say: 'لنعمل معًا', copy: 'انسخ البريد', copied: 'تم النسخ', share: 'شارك الموقع', shared: 'تم نسخ الرابط', vcard: 'احفظ جهة الاتصال', scan: 'امسح الرمز لفتح الموقع', foot: 'البيانات محدثة بتاريخ', ltitle: 'اختر لغتك', lsearch: 'ابحث عن لغة', lhand: 'نسخة أصلية', lnote: 'بقية اللغات ترجمة آلية من Google.', lwait: 'جاري الترجمة', lback: 'رجوع للأصل',
    evac: 'اضغط أي مكان في المبنى لإشعال حريق، وشاهد كيف تتغير المسارات.', evacReset: 'إعادة', evacSafe: 'كل المسارات سالكة', evacTrap: 'مناطق محاصرة', evacFire: 'حريق نشط، المسار يتغيّر', demo: 'محاكاة مبسطة لفكرة المشروع' },
  en: { dir: 'ltr', other: 'ar', otherName: 'العربية', projects: 'Projects', work: 'Experience', vol: 'Volunteering', certs: 'Certificates', contact: 'Contact', cv: 'Résumé', menu: 'Menu', lang: 'Translate', skip: 'Skip to content',
    see: 'See my projects', ptitle: 'Eleven projects, each with its own world', fresh: 'New', psub: 'Tap any project and let its colour take over.', enter: 'Open the project', rankSee: 'See the project', drag: 'Drag the certificate or use the arrows', problem: 'Problem', solution: 'Solution', role: 'My role', details: 'Details', close: 'Close', more: 'More projects', prev: 'Previous', next: 'Next',
    wtitle: 'Experience', now: 'Present', skills: 'What I can do', edu: 'Education', ctitle: 'Certificates and programs', cpro: 'Professional certifications', all: 'All', ai: 'AI and data', cyber: 'Cybersecurity', cloud: 'Cloud and platforms', other: 'Career', cmore: 'All certificates on LinkedIn', view: 'View certificate', cred: 'Credential ID',
    hours: 'certified volunteer hours', roles: 'Also volunteered with', clubs: 'Clubs and teams', snap: 'Take a photo', nextv: 'Next clip', ranksM: 'Awards', more: 'More', moreA: 'More awards and recognition', here: 'You are here', voices: 'Reviews', logo: 'Logo of', hack: 'Hackathons', hackS: 'The logo, the project I entered with, and photos from the day.', mom: 'Moments', momS: 'Photos from events and programs I attended or worked on.', live: 'Live from GitHub', livesub: 'This section updates itself whenever I work on a project.', updated: 'Last updated', code: 'Code', open: 'Open it', news: 'Latest news',
    say: "Let's work together", copy: 'Copy email', copied: 'Copied', share: 'Share this site', shared: 'Link copied', vcard: 'Save contact', scan: 'Scan to open this site', foot: 'Data updated on', ltitle: 'Choose your language', lsearch: 'Search for a language', lhand: 'Original', lnote: 'Other languages are machine translated by Google.', lwait: 'Translating', lback: 'Back to original',
    evac: 'Tap anywhere in the building to start a fire and watch the routes change.', evacReset: 'Reset', evacSafe: 'All routes are clear', evacTrap: 'Areas cut off', evacFire: 'Active fire, rerouting', demo: 'Simplified simulation of the idea' }
};
const day = (s, l) => s.length < 8 ? month(s, l) : new Intl.DateTimeFormat(l === 'ar' ? 'ar-u-ca-gregory-nu-latn' : 'en', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(s));
const ver = Date.now().toString(36);
const icon = {
  globe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
  arrow: '<svg class="flip" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  out: '<svg class="flip" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 16 17 7M9 7h8v8"/></svg>',
  medal: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/></svg>',
  cam: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h4l1.5-2.5h5L16 8h4v11H4Z"/><circle cx="12" cy="13.2" r="3.4"/></svg>',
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

// صور التوثيق: زر داخل المشروع أو الخبرة أو الشهادة يفتح ألبومه
const pics = (n, l) => l === 'en' ? `${n} photo${n > 1 ? 's' : ''}` : n === 1 ? 'صورة' : n === 2 ? 'صورتان' : `${n} ${n < 11 ? 'صور' : 'صورة'}`;
const shots = ids => ids.flatMap(i => d.albums[i].photos);
// المصغّرات في شريط واحد لكل ألبوم، ونعرض مربعها بـ object-position
const thumb = f => { const [, k, i] = f.match(/^m-(.+)-(\d+)$/), n = d.albums[k].photos.length; return `src="/assets/m-${k}-s.webp" style="object-position:${n > 1 ? +((i - 1) / (n - 1) * 100).toFixed(3) : 0}% 0"`; };
const mom = (ids, l) => { if (!ids) return ''; const p = shots(ids); return `<button type="button" class="mo" data-album="${ids.join()}" aria-haspopup="dialog"><span class="mo-t">${p.slice(0, 3).map(([f]) => `<img ${thumb(f)} width="150" height="150" loading="lazy" alt="">`).join('')}</span><span class="mo-x"><b>${U[l].mom}</b><small>${pics(p.length, l)}</small></span></button>`; };
const hacks = l => { const u = U[l], x = v => esc(v[l]); return `<section class="hk" id="hackathons" data-bg="#151013" data-ink="#FFFFFF" aria-labelledby="hkh"><div class="wrap"><h2 id="hkh">${u.hack}</h2><p class="hk-s">${u.hackS}</p>
<ul class="hk-g">${d.hackathons.map(h => { const p = d.projects.find(q => q.id === h.project), n = h.albums && shots(h.albums).length; return `<li><div class="hk-l" style="background:${h.bg}"><img src="/assets/hk-${h.id}.svg" alt="${u.logo} ${x(h.name)}" loading="lazy" class="l-${h.id}"></div><h3>${x(h.name)}</h3><time datetime="${h.date}">${month(h.date, l)}</time>${p || n ? `<p class="hk-a">${p ? `<a href="#${p.id}" class="notranslate" translate="no" style="background:${p.theme.bg};color:${p.theme.ink}">${x(p.name)}${icon.arrow}</a>` : ''}${n ? `<button type="button" data-album="${h.albums.join()}" aria-haspopup="dialog">${icon.cam}${pics(n, l)}</button>` : ''}</p>` : ''}</li>`; }).join('')}</ul>
<div class="ev-h"><div><h3>${u.mom}</h3><p class="hk-s">${u.momS}</p></div><p class="arrows"><button type="button" data-ev="-1" aria-label="${u.prev}">${icon.arrow}</button><button type="button" data-ev="1" aria-label="${u.next}">${icon.arrow}</button></p></div></div>
<ul class="ev" id="ev">${d.events.map(i => { const a = d.albums[i], [f, w, h, ca, ce] = a.photos[0]; return `<li><button type="button" data-album="${i}" aria-haspopup="dialog"><img src="/assets/${f}.webp" width="${w}" height="${h}" loading="lazy" alt="${esc(l === 'ar' ? ca : ce)}"><strong>${x(a.title)}</strong><small>${pics(a.photos.length, l)}</small></button></li>`; }).join('')}</ul></section>`; };
const album = l => { const u = U[l]; return `<dialog class="alb" id="album" aria-labelledby="alT"><div class="al-h"><strong id="alT"></strong><bdi class="al-n" dir="ltr"></bdi><button type="button" class="m-x" data-close aria-label="${u.close}">${icon.close}</button></div><div class="al-s"><button type="button" data-al="-1" aria-label="${u.prev}">${icon.arrow}</button><img alt="" draggable="false"><button type="button" data-al="1" aria-label="${u.next}">${icon.arrow}</button></div><p class="al-c" aria-live="polite"></p><div class="al-t"></div></dialog>
<script type="application/json" id="albums">${JSON.stringify(Object.fromEntries(Object.entries(d.albums).map(([k, a]) => [k, { t: a.title[l], p: a.photos.map(([f, w, h, ca, ce]) => [f, w, h, l === 'ar' ? ca : ce]) }]))).replace(/</g, '\\u003c')}</script>`; };

// عدسة الكاميرا وشاشة المقاطع في بطاقات التطوع
const iris = t => `<button type="button" class="iris" aria-label="${t}"><svg viewBox="-60 -60 120 120" aria-hidden="true"><defs><clipPath id="ir"><circle r="47"/></clipPath></defs><circle r="56" class="ir-r"/><g clip-path="url(#ir)"><circle r="47" fill="#0084BD"/><g class="ir-g"><ellipse rx="15" ry="38"/><ellipse rx="38" ry="38"/><path d="M-38 0H38M-33-19H33M-33 19H33"/></g><circle cx="-14" cy="-16" r="7" fill="#F0536B"/><circle cx="17" cy="-4" r="8" fill="#FFC83D"/><circle cx="-7" cy="18" r="8" fill="#5BD08A"/><g class="ir-b">${[0, 1, 2, 3, 4, 5].map(i => `<path style="--r:${i * 60}deg" fill="${i % 2 ? '#0B2A3C' : '#12405A'}" d="M-90 0H90V90H-90Z"/>`).join('')}</g></g></svg></button>`;
const reel = t => `<button type="button" class="reel" aria-label="${t}"><span class="rl-s"><i><svg viewBox="0 0 24 24"><path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3ZM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6"/></svg></i><i><svg viewBox="0 0 24 24"><path d="M4 8h4l1.5-2.5h5L16 8h4v11H4ZM12 16.5a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"/></svg></i><i><svg viewBox="0 0 24 24"><path d="M4 10v4h3l6 4V6L7 10ZM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg></i></span><b class="rl-p"></b><svg class="rl-h" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20Z"/></svg></button>`;
const SECT = u => [['ranks', u.ranksM, '#F2B632', '#1B1404'], ['projects', u.projects, '#FFFFFF', '#151013'], ['hackathons', u.hack, '#D5DAE0', '#15181C'], ['work', u.work, '#B5162F', '#FFFFFF'], ['study', u.edu, '#F0536B', '#24040B'], ['volunteer', u.vol, '#0077AC', '#FFFFFF'], ['certs', u.certs, '#F0E2C8', '#151013'], ['contact', u.contact, '#151013', '#FFFFFF'], ['voices', u.voices, '#F2B632', '#1B1404']];

const nav = l => { const u = U[l], h = l === 'en' ? '/en/' : '/'; return `<a class="skip" href="#main">${u.skip}</a>
<header class="nav" id="nav"><a class="brand" href="${h}" aria-label="${esc(d.name[l])}"><svg viewBox="0 0 40 40" aria-hidden="true"><use href="#mono"/></svg><span class="notranslate" translate="no">${esc(d.name[l])}</span></a>
<nav aria-label="${u.menu}">${[['ranks', u.ranksM], ['projects', u.projects], ['hackathons', u.hack], ['work', u.work], ['volunteer', u.vol], ['certs', u.certs], ['contact', u.contact], ['voices', u.voices]].map(([i, t]) => `<a href="#${i}">${t}</a>`).join('')}</nav>
<div class="tools"><button type="button" class="lang" id="langBtn" aria-haspopup="dialog" aria-label="${u.lang}">${icon.globe}<span>${u.lang}</span></button><a class="cvb" href="${h}cv/">${u.cv}</a><button type="button" class="burger" id="menuBtn" aria-haspopup="dialog" aria-controls="menu" aria-label="${u.menu}"><i></i><i></i><i></i></button></div></header>
<dialog class="menu" id="menu" aria-label="${u.menu}"><div class="m-top"><strong>${u.menu}</strong><button type="button" class="m-x" data-close aria-label="${u.close}">${icon.close}</button></div>
<ul>${SECT(u).map(([i, t, bg, ink], n) => `<li style="--n:${n};--b:${bg};--i:${ink}"><a href="#${i}"><span>${t}</span><small>${u.here}</small></a></li>`).join('')}</ul>
<p class="m-b"><a href="${h}cv/">${u.cv}</a><a href="${l === 'ar' ? '/en/' : '/'}" lang="${u.other}" hreflang="${u.other}">${u.otherName}</a><button type="button" id="menuLang">${icon.globe}${u.lang}</button></p></dialog>`; };

const links = (p, l) => p.links.map((k, i) => `<a class="btn ${i ? 'ghost' : ''}" href="${esc(k.href)}" target="_blank" rel="noopener">${esc(k.label[l])}${icon.out}</a>`).join('');
const facts = (p, l) => `<dl class="facts"><div><dt>${U[l].problem}</dt><dd>${esc(p.problem[l])}</dd></div><div><dt>${U[l].solution}</dt><dd>${esc(p.solution[l])}</dd></div><div><dt>${U[l].role}</dt><dd>${esc(p.role[l])}</dd></div></dl>`;
const stack = p => `<ul class="stack" dir="ltr">${p.stack.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`;

// مشروع التخرج داخل التعليم: الشعاران، والمجسم، والمرحلتان
const G = {
  ar: { hi: 'اضغط نقطة صفراء واحجز موقفك.', near: 'احجز لي موقفًا', booked: 'الموقف # محجوز لك. وصلت؟ امسح الرمز.', scan: 'امسح رمز الدخول', going: 'البوابة تفتح، اتجه إلى الموقف #.', parked: 'أنت في الموقف #. 5 ساعات × 20 ريالًا = 100 ريال.', pay: 'ادفع وامسح للخروج', bye: 'طريق السلامة، الموقف # متاح من جديد.', aria: 'مجسم ثلاثي الأبعاد لساحة مواقف. اسحب لتدويره، واضغط نقطة صفراء لحجز موقف.', wait: 'نجهز الساحة', no: 'متصفحك لا يدعم العرض ثلاثي الأبعاد.' },
  en: { hi: 'Tap a yellow dot to reserve a spot.', near: 'Reserve one for me', booked: 'Spot # is yours. Arrived? Scan the code.', scan: 'Scan to enter', going: 'The gate is opening. Head to spot #.', parked: 'You are in spot #. 5 hours × SAR 20 = SAR 100.', pay: 'Pay and scan to exit', bye: 'Safe travels. Spot # is free again.', aria: '3D model of a parking lot. Drag to rotate it, tap a yellow dot to reserve a spot.', wait: 'Setting up the lot', no: 'Your browser does not support 3D.' }
};
const grad = l => { const g = d.gradProject, t = G[l], x = v => esc(v[l]); return !g ? '' : `<div class="gp" id="mawqifi"><div class="gp-h"><p class="gp-l"><img src="/assets/logo-mawqifi.svg" width="64" height="64" alt="${U[l].logo} ${x(g.name)}" loading="lazy"><b class="notranslate" translate="no">${x(g.name)}</b><img class="ks" src="/assets/ksu.webp" width="420" height="163" alt="${U[l].logo} ${l === 'ar' ? 'جامعة الملك سعود' : 'King Saud University'}" loading="lazy"></p><p class="gp-s">${x(g.line)}<small>${x(g.org)}</small></p></div>
<div class="gp-c" id="park" role="group" aria-label="${t.aria}" data-t="${esc(JSON.stringify(t))}"><p class="gp-w">${t.wait}</p><div class="gp-b"><p aria-live="polite">${t.hi}</p><button type="button" class="btn">${t.near}</button></div></div><p class="gp-m">${U[l].demo}</p>
<div class="gp-p">${g.parts.map(p => `<section><h3>${x(p.title)}</h3><p>${x(p.sub)}</p><ul>${p.points[l].map(q => `<li>${esc(q)}</li>`).join('')}</ul>${stack(p)}</section>`).join('')}</div></div>`; };

// التوصيات والتقييم
const V = {
  ar: { title: 'توصيات', all: 'كل التوصيات', write: 'اكتب شيئًا لعبدالرحمن', ph: 'رأيك في عمله، موقف جمعكما، أو كلمة تشجيع', name: 'اسمك', role: 'صفتك (اختياري)', rolePh: 'زميل، أستاذ، مدير', send: 'انشر التوصية', sending: 'لحظة', note: 'تظهر توصيتك باسمك في الموقع مباشرة.', left: 'حرف متبقٍ',
    empty: 'أول توصية هنا بقلمك', emptyBtn: 'اكتبها الآن', thanks: 'وصلت توصيتك، شكرًا', held: 'وصلت. فيها رابط، فتظهر بعد مراجعة عبدالرحمن.', again: 'اكتب توصية أخرى', read: 'اقرأها كاملة', fail: 'ما وصلت، تأكد من اتصالك وجرّب مرة ثانية.', many: 'وصلت للحد اليومي، جرّب غدًا.', needName: 'اكتب اسمك أولًا.', needText: 'اكتب التوصية أولًا.', loadFail: 'تعذّر تحميل التوصيات الآن.', retry: 'حاول مرة ثانية',
    rate: 'قيّم الموقع', words: ['يحتاج شغل', 'ماشي الحال', 'حلو', 'متعوب عليه', 'فنان'], star: ['نجمة واحدة', 'نجمتان', 'ثلاث نجوم', 'أربع نجوم', 'خمس نجوم'], of: 'من 5', saved: 'وصل تقييمك، شكرًا. تقدر تغيّره متى ما حبيت.', first: 'كن أول من يقيّم', n: { one: 'مقيّم واحد', two: 'مقيّمان', few: '# مقيّمين', many: '# مقيّمًا', other: '# مقيّم' },
    live: 'ظاهرة في موقعك', hidden: 'مخفية عن موقعك', hide: 'أخفها', show: 'أظهرها', bad: 'الرابط غير صحيح.' },
  en: { title: 'Recommendations', all: 'All recommendations', write: 'Write something for Abdulrahman', ph: 'What you think of his work, a moment you shared, or a kind word', name: 'Your name', role: 'Who you are (optional)', rolePh: 'Colleague, professor, manager', send: 'Post recommendation', sending: 'One moment', note: 'Your words appear on the site right away, with your name.', left: 'characters left',
    empty: 'The first one here is yours', emptyBtn: 'Write it now', thanks: 'It arrived, thank you', held: 'It arrived. It contains a link, so it appears after Abdulrahman reviews it.', again: 'Write another', read: 'Read it all', fail: 'It did not go through. Check your connection and try again.', many: 'You have reached today’s limit. Try again tomorrow.', needName: 'Add your name first.', needText: 'Write your recommendation first.', loadFail: 'Recommendations could not load right now.', retry: 'Try again',
    rate: 'Rate this site', words: ['Needs work', 'Getting there', 'Nice', 'Real effort', 'Masterpiece'], star: ['One star', 'Two stars', 'Three stars', 'Four stars', 'Five stars'], of: 'out of 5', saved: 'Your rating is in, thank you. You can change it any time.', first: 'Be the first to rate', n: { one: '1 rating', other: '# ratings' },
    live: 'Visible on your site', hidden: 'Hidden from your site', hide: 'Hide it', show: 'Show it', bad: 'This link is not valid.' }
};
const FACE = ['<path d="M36 43l9 3M64 43l-9 3"/><circle cx="42" cy="51" r="3.2"/><circle cx="58" cy="51" r="3.2"/><path d="M42 66q8-8 16 0"/>', '<circle cx="42" cy="49" r="3.2"/><circle cx="58" cy="49" r="3.2"/><path d="M42 63h16"/>', '<circle cx="42" cy="48" r="3.2"/><circle cx="58" cy="48" r="3.2"/><path d="M42 60q8 6 16 0"/>', '<circle cx="42" cy="47" r="3.4"/><circle cx="58" cy="47" r="3.4"/><path d="M39 57q11 14 22 0"/>', '<path d="M37 49q5-7 10 0M53 49q5-7 10 0"/><path class="mo" d="M38 57h24q-1 15-12 15t-12-15Z"/>'];
const STAR = 'M50.0 13.0L62.3 35.0L87.1 39.9L70.0 58.5L72.9 83.6L50.0 73.0L27.1 83.6L30.0 58.5L12.9 39.9L37.7 35.0Z', TINT = [['#F0536B', '#24040B'], ['#D58A55', '#1C0F05'], ['#8FD0EE', '#06293B'], ['#6FD39B', '#062417'], ['#F2B632', '#1B1404']];
const voices = (d, l) => { const v = V[l], e = esc; return !d.voices?.api ? '' : `
<section class="voices" id="voices" data-bg="#FFFFFF" data-ink="#151013" data-api="${e(d.voices.api)}" aria-labelledby="vch"><div class="wrap"><div class="vc-h"><h2 id="vch">${v.title}</h2><button type="button" class="btn ghost" id="vcAll" hidden>${v.all} <bdi></bdi></button></div>
<div class="vc-g" id="vcList" aria-live="polite" aria-busy="true"><i class="sk1"></i><i class="sk1"></i><i class="sk1"></i></div>
<form class="vc-f" id="vcForm" novalidate><h3 id="vcw">${v.write}</h3><textarea id="vcx" maxlength="500" rows="4" aria-labelledby="vcw" placeholder="${v.ph}"></textarea>
<div class="vc-i"><label>${v.name}<input id="vcn" maxlength="60" autocomplete="name"></label><label>${v.role}<input id="vcr" maxlength="60" placeholder="${v.rolePh}"></label><label class="hp" aria-hidden="true">Website<input id="vcz" tabindex="-1" autocomplete="off"></label><button class="btn" type="submit">${v.send}</button></div>
<p class="vc-n"><span>${v.note}</span><span id="vcc"><bdi>500</bdi> ${v.left}</span></p><p class="vc-e" id="vce" role="alert"></p></form></div></section>

<section class="rate" id="rate" data-bg="#8E0F27" data-ink="#FFFFFF" style="--c:#8E0F27;--k:#FFFFFF" aria-labelledby="rth"><div class="wrap"><h2 class="rt-w" id="rth" aria-live="polite">${v.rate}</h2>
<div class="rt-s" role="radiogroup" aria-labelledby="rth">${v.words.map((w, i) => `<button type="button" role="radio" aria-checked="false" tabindex="${i ? -1 : 0}" data-s="${i + 1}" data-c="${TINT[i][0]}" data-k="${TINT[i][1]}" style="--t:${TINT[i][0]};--f:${TINT[i][1]}" aria-label="${v.star[i]}: ${w}"><svg viewBox="0 0 100 100" aria-hidden="true"><path class="st" d="${STAR}"/><g class="fc">${FACE[i]}</g></svg><span>${w}</span></button>`).join('')}</div>
<p class="rt-a"><b id="rtv" dir="ltr" hidden></b><span id="rtn"></span></p><p class="rt-m" id="rtm" role="status"></p></div></section>
<dialog class="vc-d" id="vcD" aria-labelledby="vcdh"><div class="vc-dh"><h2 id="vcdh">${v.title}</h2><button type="button" class="m-x" data-close aria-label="${U[l].close}">${icon.close}</button></div><div class="vc-dl"></div></dialog>
<dialog class="vc-rv" id="vcRv"><button type="button" class="x" data-close aria-label="${U[l].close}">${icon.close}</button><blockquote></blockquote><p class="who"></p><p class="stt" role="status"></p><p class="acts"><button type="button" class="btn"></button></p></dialog>
<script type="application/json" id="vcT">${JSON.stringify(v).replace(/</g, '\\u003c')}</script>`; };

function page(l) {
  const u = U[l], x = v => esc(v[l]), sep = l === 'ar' ? '، ' : ', ';
  const full = d.projects.filter(p => p.size === 'full'), cards = d.projects.filter(p => p.size === 'card');
  const title = `${d.name[l]} | ${d.role[l]}`;
  const first = d.projects.find(p => p.id === 'nada');
  const shown = [...d.certs.filter(c => c.image).slice(0, 2), { ...d.ranks[2], name: { ar: `${d.ranks[2].title.ar}، ${d.ranks[2].event.ar}`, en: `${d.ranks[2].title.en}, ${d.ranks[2].event.en}` }, org: d.ranks[2].note }, ...d.certs.filter(c => c.image).slice(2)];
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
<p class="acts"><a class="btn" href="#projects">${u.see}${icon.arrow}</a><a class="btn ghost" href="${l === 'en' ? '/en/' : '/'}cv/">${u.cv}</a></p>${d.projects.filter(p => p.isNew).map(p => `<a class="newp" href="#${p.id}" style="--ac:${p.theme.accent};--on:${p.theme.onAccent};--bg:${p.theme.bg}"><img src="/assets/${p.logo}" width="64" height="64" alt="${u.logo} ${x(p.name)}"><span><b>${u.fresh}</b><strong class="notranslate" translate="no">${x(p.name)}</strong></span>${icon.arrow}</a>`).join('')}</div>
<img class="me" src="/assets/portrait.webp" width="1100" height="1305" alt="${x(d.fullName)}" fetchpriority="high">
</div>
</section>
<section class="agal" id="ranks" data-bg="${d.ranks[0].color}" data-ink="${d.ranks[0].ink}" style="--c:${d.ranks[0].color};--k:${d.ranks[0].ink}" aria-labelledby="rk"><div class="cord" aria-hidden="true"></div><div class="wrap"><div class="rk-h"><h2 id="rk">${u.ranksM}</h2><p>${x(d.ranksTitle)}</p></div>
<div class="pod" role="tablist" aria-labelledby="rk">${d.ranks.map((r, i) => `<button type="button" role="tab" id="rt${r.n}" aria-controls="rp${r.n}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''} data-c="${r.color}" data-k="${r.ink}"><b class="notranslate" translate="no">${r.n}</b><span>${x(r.title)}</span></button>`).join('')}<button type="button" role="tab" id="rtm" class="mb" aria-controls="rpm" aria-selected="false" tabindex="-1" data-c="#151013" data-k="#FFFFFF"><b class="notranslate" translate="no" dir="ltr">+${d.awards.length}</b><span>${u.more}</span></button></div>
<div class="pds">${d.ranks.map((r, i) => `<div role="tabpanel" id="rp${r.n}" aria-labelledby="rt${r.n}"${i ? ' hidden' : ''}><h3>${x(r.event)}</h3><p>${x(r.note)}</p><time datetime="${r.date}">${month(r.date, l)}</time><p class="acts">${r.project ? `<a class="btn" href="#${r.project}">${u.rankSee}${icon.arrow}</a>` : ''}${r.image ? `<button type="button" class="btn ghost" data-zoom="/assets/${r.image}" data-cap="${x(r.title)}${sep}${x(r.event)}">${u.view}</button>` : ''}</p></div>`).join('')}</div>
<div class="mr" role="tabpanel" id="rpm" aria-labelledby="rtm" hidden><h3>${u.moreA}</h3><ul>${d.awards.map((a, i) => `<li style="--bg:${a.bg};--ink:${a.ink};--n:${i}"><strong>${x(a.big)}</strong><p>${x(a.line)}</p><p class="mr-o"><b>${x(a.org)}</b>${a.date ? `<time datetime="${a.date}">${month(a.date, l)}</time>` : ''}</p>${a.project ? `<a href="#${a.project}" class="mr-a">${u.rankSee}${icon.arrow}</a>` : a.image ? `<button type="button" class="mr-a" data-zoom="/assets/${a.image}" data-cap="${x(a.big)}${sep}${x(a.org)}">${u.view}${icon.out}</button>` : ''}</li>`).join('')}</ul></div></div></section>

<section class="pintro" id="projects" data-bg="${first.theme.bg}" data-ink="${first.theme.ink}" style="--c:${first.theme.bg};--k:${first.theme.ink}"><div class="wrap"><h2>${u.ptitle}</h2><p class="lp0">${u.psub}</p>
<div class="launch"><ul class="lz">${d.projects.map(p => `<li><a href="#${p.id}" class="notranslate${p === first ? ' on' : ''}" translate="no" data-id="${p.id}" style="${style(p.theme)}">${x(p.name)}</a></li>`).join('')}</ul>
<div class="lps">${d.projects.map(p => `<div class="lp" data-for="${p.id}"${p === first ? '' : ' hidden'} style="--ac:${p.theme.accent};--on:${p.theme.onAccent}"><p class="tag">${x(p.tag)}</p><strong class="notranslate${p.name[l].length > 12 ? ' lg' : ''}" translate="no">${x(p.name)}</strong><p class="line">${x(p.line)}</p><a class="btn" href="#${p.id}">${u.enter}${icon.arrow}</a></div>`).join('')}</div></div></div></section>

${full.map((p, i) => `<article class="world${p.art === 'turn' ? ' wt' : ''}" id="${p.id}" data-bg="${p.theme.bg}" data-ink="${p.theme.ink}" style="${style(p.theme)};--pv:${i ? full[i - 1].theme.bg : first.theme.bg}"><div class="wrap">
<div class="w-t">${p.logo ? `<p class="w-l"><img src="/assets/${p.logo}" width="64" height="64" alt="" loading="lazy"><span class="badge">${x(p.badge)}</span></p>` : `<p class="badge">${x(p.badge)}</p>`}<h3 class="notranslate" translate="no">${x(p.name)}</h3><p class="tag">${x(p.tag)}</p><p class="line">${x(p.line)}</p>${p.art === 'turn' ? `</div><div class="w-f">` : ''}${facts(p, l)}${p.extra ? `<p class="extra">${x(p.extra)}</p>` : ''}${stack(p)}${p.links.length ? `<p class="acts">${links(p, l)}</p>` : ''}${mom(p.moments, l)}</div>
<div class="w-a">${art(p, l, u)}${demo(p, l, u)}</div></div></article>`).join('\n')}

<section class="shelf" data-bg="#FFFFFF" data-ink="#151013" aria-labelledby="mr"><div class="wrap sh"><h2 id="mr">${u.more}</h2><p class="arrows"><button type="button" data-go="-1" aria-label="${u.prev}">${icon.arrow}</button><button type="button" data-go="1" aria-label="${u.next}">${icon.arrow}</button></p></div>
<ul class="rail" id="rail" tabindex="0" aria-label="${u.more}">${cards.map(p => `<li id="${p.id}" style="${style(p.theme)}"><div class="c-a">${art(p, l, u)}${demo(p, l, u)}</div><div class="c-t"><p class="tag">${x(p.tag)}</p><h3 class="notranslate" translate="no">${x(p.name)}</h3><p class="line">${x(p.line)}</p><p class="acts"><button type="button" class="btn" data-open="dlg-${p.id}">${u.details}</button>${links({ links: p.links.slice(0, 1).map(k => k) }, l).replace('class="btn "', 'class="btn ghost"')}</p></div></li>`).join('')}</ul></section>
${cards.map(p => `<dialog class="sheet" id="dlg-${p.id}" style="${style(p.theme)}" aria-labelledby="t-${p.id}"><button type="button" class="x" data-close aria-label="${u.close}">${icon.close}</button><p class="badge">${x(p.badge)}</p><h3 id="t-${p.id}" class="notranslate" translate="no">${x(p.name)}</h3><p class="line">${x(p.line)}</p>${p.image ? `<div class="shot">${shot(p, l)}</div>` : ''}${facts(p, l)}${p.event ? `<p class="extra">${x(p.event)}</p>` : ''}${stack(p)}${p.links.length ? `<p class="acts">${links(p, l)}</p>` : ''}${mom(p.moments, l)}</dialog>`).join('\n')}

${hacks(l)}

<section class="work" id="work" data-bg="#FFFFFF" data-ink="#151013" aria-labelledby="wk"><div class="wrap"><h2 id="wk">${u.wtitle}</h2></div>
<ol class="xp">${[...d.experience].sort((a, b) => a.strength - b.strength).map((e, i) => { const [bg, ink] = [['#8E0F27', '#FFFFFF'], ['#151013', '#FFFFFF'], ['#F0E2C8', '#151013']][i] || ['#FFFFFF', '#151013']; return `<li class="x${i + 1}" data-bg="${bg}" data-ink="${ink}" style="--bg:${bg};--ink:${ink}"><div class="wrap"><div><h3>${x(e.short)}</h3><p class="x-r">${x(e.title)}</p></div><div class="x-b"><p class="when"><time>${month(e.from, l)}</time> – ${e.to ? `<time>${month(e.to, l)}</time>` : `<b>${u.now}</b>`}</p>${e.org[l].startsWith(e.short[l]) && !e.org[l].includes('(') ? '' : `<p class="org">${x(e.org)}</p>`}<ul>${e.points[l].map(p => `<li>${esc(p)}</li>`).join('')}</ul>${mom(e.moments, l)}</div></div></li>`; }).join('')}</ol></section>

<section class="study" id="study" data-bg="#151013" data-ink="#FFFFFF"><div class="wrap"><h2>${u.edu}</h2>
<ol class="steps">${[...d.education].reverse().map((e, i) => `<li class="s${i + 1}${e.to ? '' : ' on'}"><p class="yr" dir="ltr">${e.to ? `${e.from.slice(0, 4)} – ${e.to.slice(0, 4)}` : e.from.slice(0, 4)}</p><h3>${x(e.title)}</h3><p>${x(e.org)}</p>${e.to ? '' : `<b class="nowb">${u.now}</b>`}</li>`).join('')}</ol>
${grad(l)}
<h2 class="skh">${u.skills}</h2><dl class="sk">${d.skills.map(s => `<div><dt>${x(s.name)}</dt><dd dir="ltr" class="notranslate" translate="no">${s.items.map(i => `<span>${esc(i)}</span>`).join('')}</dd></div>`).join('')}</dl></div></section>

<section class="vol" id="volunteer" data-bg="#8E0F27" data-ink="#FFFFFF"><div class="wrap"><div class="v-h"><h2>${x(d.volunteer.title)}</h2><p class="hrs"><b><bdi dir="ltr">${d.volunteer.hours}+</bdi></b> ${u.hours}</p></div>
<nav class="cl-n" aria-label="${u.clubs}">${d.volunteer.clubs.map(c => `<a href="#club-${c.id}" data-club="${c.id}"><i style="--cb:${c.bg};--cc:${c.bg2}"><img src="/assets/club-${c.id}.svg" alt=""></i><strong>${x(c.name).split(/[،,]/)[0]}</strong><span>${esc(c.year[l] || c.year)}</span></a>`).join('')}</nav>
<div class="clubs">${d.volunteer.clubs.map((c, i) => `<article class="club" id="club-${c.id}" style="--i:${i};--cb:${c.bg};--cc:${c.bg2};--ci:${c.ink}"><div class="cl-t"><p class="cl-w"><b>${esc(c.year[l] || c.year)}</b><span>${x(c.name)}</span></p>${c.before ? `<p class="cl-b">${x(c.before)}${icon.arrow}</p>` : ''}<h3>${x(c.role)}</h3><p class="cl-x">${x(c.text)}</p>${c.facts ? `<ul class="cl-f">${c.facts.map(([n, t]) => `<li><b dir="ltr">${n}</b>${x(t)}</li>`).join('')}</ul>` : ''}${c.award ? `<p class="cl-a">${icon.medal}${x(c.award)}</p>` : ''}</div><button type="button" class="cl-l" aria-label="${u.logo} ${x(c.name)}"><img src="/assets/club-${c.id}.svg" alt="" loading="lazy"></button>${c.cast ? `<div class="cast"><div><h4>${x(c.cast.title)}</h4><p>${x(c.cast.text)}</p></div><div class="wv" aria-hidden="true">${'<i></i>'.repeat(56)}</div></div>` : ''}${c.shot ? `<div class="cast sm"><div><h4>${x(c.shot.title)}</h4><p>${x(c.shot.text)}</p></div>${iris(u.snap)}</div>` : ''}${c.tk ? `<div class="cast sm"><div><h4>${x(c.tk.title)}</h4><p>${x(c.tk.text)}</p></div>${reel(u.nextv)}</div>` : ''}</article>`).join('')}</div>
<h3 class="signed">${x(d.volunteer.signed)}</h3>
<div class="letters">${d.volunteer.letters.map(c => `<figure><button type="button" data-zoom="/assets/${c.image}" data-cap="${x(c.title)}${sep}${x(c.term)}" aria-label="${u.view}: ${x(c.title)}"><img src="/assets/${c.image}" width="798" height="572" loading="lazy" alt="${x(c.title)}${sep}${x(c.term)}. ${x(d.volunteer.signed)}"></button><figcaption><strong>${x(c.title)}</strong><span>${x(c.term)}</span></figcaption></figure>`).join('')}</div>
<h3 class="rh">${u.roles}</h3><ul class="roles">${d.volunteer.roles.map(r => `<li><strong>${x(r.title)}</strong><span>${x(r.org)}</span><small>${x(r.note)}</small></li>`).join('')}</ul></div></section>

<section class="certs" id="certs" data-bg="#F0E2C8" data-ink="#151013"><div class="wrap"><h2>${u.ctitle}</h2>
<div class="c-top"><div class="deckw"><div class="deck" id="deck" role="group" aria-label="${u.drag}">${shown.map((c, i) => `<figure data-i="${i}"><button type="button" data-zoom="/assets/${c.image}" data-cap="${x(c.name)}" aria-label="${u.view}: ${x(c.name)}"><img src="/assets/${c.image}" width="792" height="560" loading="lazy" alt="" draggable="false"></button></figure>`).join('')}</div>
<div class="deckc"><p class="arrows"><button type="button" data-deck="-1" aria-label="${u.prev}">${icon.arrow}</button><button type="button" data-deck="1" aria-label="${u.next}">${icon.arrow}</button></p><div aria-live="polite">${shown.map((c, i) => `<p data-cap-i="${i}"${i ? ' hidden' : ''}><strong>${x(c.name)}</strong><span>${x(c.org)}${l === 'ar' ? '،' : ','} ${month(c.date, l)}${c.id ? ` · ${u.cred} <bdi dir="ltr">${esc(c.id)}</bdi>` : ''}</span></p>`).join('')}</div></div></div>
<div class="pro"><h3>${u.cpro}</h3><ul dir="ltr">${d.proCerts.map(c => `<li class="notranslate" translate="no">${esc(c)}</li>`).join('')}</ul></div></div>
<div class="filters" role="group">${['all', 'ai', 'cyber', 'cloud', 'other'].map((c, i) => `<button type="button" data-f="${c}" aria-pressed="${!i}">${u[c]} <bdi>${c === 'all' ? d.certs.length + 1 : d.certs.filter(v => v.cat === c).length + (c === 'ai')}</bdi></button>`).join('')}</div>
<ul class="clist" id="clist">${[...d.certs, { ...shown[2], cat: 'ai', name: d.ranks[2].event, org: { ar: `${d.ranks[2].title.ar}، ${d.ranks[2].note.ar}`, en: `${d.ranks[2].title.en}, ${d.ranks[2].note.en}` } }].sort((a, c) => c.date.localeCompare(a.date)).map(c => `<li data-c="${c.cat}"><time datetime="${c.date}">${month(c.date, l)}</time><div><strong>${x(c.name)}</strong><span>${x(c.org)}${c.id ? ` · ${u.cred} <bdi dir="ltr">${esc(c.id)}</bdi>` : ''}</span></div>${c.image ? `<button type="button" class="mini" data-zoom="/assets/${c.image}" data-cap="${x(c.name)}" aria-label="${u.view}: ${x(c.name)}"><img src="/assets/${c.image}" width="112" height="78" loading="lazy" alt=""></button>` : c.moments ? `<button type="button" class="mini mp" data-album="${c.moments.join()}" aria-haspopup="dialog" aria-label="${u.mom}: ${x(c.name)}"><img src="/assets/${shots(c.moments)[0][0]}.webp" width="112" height="78" loading="lazy" alt="">${icon.cam}</button>` : ''}</li>`).join('')}</ul>
<p class="acts"><a class="btn" href="${d.linkedin}/details/certifications/" target="_blank" rel="noopener">${u.cmore} (${d.certsTotal})${icon.out}</a></p></div></section>

<section class="live" id="live" data-bg="#151013" data-ink="#FFFFFF"><div class="wrap two"><div><h2>${u.live}</h2><p class="ls">${u.livesub}</p><ul class="repos" id="repos">${gh.repos.map(r => `<li data-r="${esc(r.name)}"><h3 dir="ltr" class="notranslate" translate="no">${esc(r.name)}</h3><p>${esc(d.repoNotes[r.name]?.[l] || r.description || '')}</p><p class="meta"><span class="lng">${esc(r.language || '')}</span><span>${u.updated}: <time datetime="${esc(r.pushed)}">${esc(new Intl.DateTimeFormat(l === 'ar' ? 'ar-u-ca-gregory-nu-latn' : 'en', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(r.pushed)))}</time></span></p><p class="rl"><a href="https://github.com/${d.github}/${esc(r.name)}" target="_blank" rel="noopener">${u.code}</a>${r.page ? `<a href="${esc(r.page)}" target="_blank" rel="noopener">${u.open}</a>` : ''}</p></li>`).join('')}</ul></div>
<div><h2>${u.news}</h2><ul class="news">${d.news.map(n => `<li><time datetime="${n.date}">${day(n.date, l)}</time><p>${x(n.text)}</p></li>`).join('')}</ul></div></div></section>

<section class="contact" id="contact" data-bg="#8E0F27" data-ink="#FFFFFF"><div class="wrap"><div><h2>${u.say}</h2><p class="open">${x(d.openTo)}</p>
<p class="mail"><a href="mailto:${d.email}" dir="ltr">${d.email}</a></p>
<p class="acts"><button type="button" class="btn" id="copy" data-v="${d.email}" data-ok="${u.copied}">${u.copy}</button><a class="btn ghost" href="${d.linkedin}" target="_blank" rel="noopener">LinkedIn${icon.out}</a><a class="btn ghost" href="https://github.com/${d.github}" target="_blank" rel="noopener">GitHub${icon.out}</a></p>
<p class="acts"><button type="button" class="btn ghost" id="share" data-ok="${u.shared}">${u.share}</button><a class="btn ghost" href="/abdulrahman-aljumaiah.vcf" download>${u.vcard}</a></p></div>
<figure class="qr"><img src="/assets/qr.svg" width="180" height="180" alt="${u.scan}" loading="lazy"><figcaption>${u.scan}</figcaption></figure></div></section>
${voices(d, l)}
</main>
<footer><p>${x(d.fullName)} · ${x(d.location)}</p><p>${u.foot} <time datetime="${d.updated}">${esc(new Intl.DateTimeFormat(l === 'ar' ? 'ar-u-ca-gregory-nu-latn' : 'en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(d.updated)))}</time></p></footer>
${album(l)}
${tail(l)}
<script type="module" src="/main.js?${ver}"></script>
<script type="module" src="/play.js?${ver}"></script>
<script type="module" src="/turn.js?${ver}"></script>
<script type="module" src="/moments.js?${ver}"></script>${d.voices?.api ? `
<script type="module" src="/voices.js?${ver}"></script>` : ''}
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
  const slim = { ...d, news: undefined, repoNotes: undefined, albums: undefined, hackathons: undefined, events: undefined };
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
for (const f of ['style.css', 'cv.css', 'main.js', 'play.js', 'turn.js', 'moments.js', 'voices.js', 'lang.js', 'cv-page.js']) cpSync(`src/${f}`, `dist/${f}`);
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
