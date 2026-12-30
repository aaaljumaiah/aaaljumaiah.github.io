// يبني السيرة الذاتية من نفس بيانات الموقع. يستخدمه البناء والمتصفح معًا.
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const T = {
  ar: { summary: 'نبذة', exp: 'الخبرات', proj: 'المشاريع', results: 'المراكز والجوائز', edu: 'التعليم', certs: 'الشهادات والبرامج', skills: 'المهارات', vol: 'العمل التطوعي', langs: 'اللغات', now: 'الآن', hours: 'ساعة تطوعية موثقة', outof: 'من إجمالي' },
  en: { summary: 'Summary', exp: 'Experience', proj: 'Projects', results: 'Awards', edu: 'Education', certs: 'Certifications and programs', skills: 'Skills', vol: 'Volunteering', langs: 'Languages', now: 'Present', hours: 'certified volunteer hours', outof: 'of' }
};
export const month = (d, l) => { const [y, m] = d.split('-').map(Number); return new Intl.DateTimeFormat(l === 'ar' ? 'ar-u-ca-gregory-nu-latn' : 'en', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, 1))); };
const FOCUS = {
  all: null,
  ai: { skills: ['ai', 'software', 'cyber', 'it'], proj: ['tibyan', 'darb', 'najat', 'mawrid', 'misnad'], cert: ['ai', 'cloud'] },
  cyber: { skills: ['cyber', 'it', 'ai', 'software'], proj: ['zill', 'momen', 'najat', 'darb', 'tibyan'], cert: ['cyber', 'cloud'] },
  it: { skills: ['it', 'cyber', 'software', 'ai'], proj: ['miras', 'mirsah', 'najat', 'darb'], cert: ['cyber', 'cloud'] },
  software: { skills: ['software', 'ai', 'it', 'cyber'], proj: ['darb', 'misnad', 'miras', 'mirsah', 'tibyan'], cert: ['ai', 'cloud'] }
};
export function cv(d, l, o = {}) {
  const t = T[l], f = FOCUS[o.focus] || null, x = v => esc(v?.[l] ?? v ?? '');
  const off = new Set(o.hide || []);
  const span = e => `${month(e.from, l)} – ${e.to ? month(e.to, l) : t.now}`;
  const skills = f ? f.skills.map(i => d.skills.find(s => s.id === i)) : d.skills;
  const top = f ? f.proj.map(i => d.projects.find(p => p.id === i)) : ['mirsah', 'tibyan', 'najat', 'misnad', 'darb', 'miras'].map(i => d.projects.find(p => p.id === i));
  const exp = f ? [...d.experience].sort((a, b) => b.focus.includes(o.focus) - a.focus.includes(o.focus)) : d.experience;
  const certs = (f ? d.certs.filter(c => f.cert.includes(c.cat)) : d.certs).slice(0, 7);
  const sec = (id, title, body) => off.has(id) ? '' : `<section data-s="${id}"><h2>${title}</h2>${body}</section>`;
  const contact = [d.email, o.phone, d.linkedin.replace('https://www.', ''), d.url.replace('https://', '')].filter(Boolean);
  return `<header>${o.photo ? `<img src="${o.base || ''}assets/avatar.jpg" alt="" width="84" height="84">` : ''}<div><h1 class="notranslate" translate="no">${x(d.fullName)}</h1><p class="r">${x(d.role)}</p><p class="c">${x(d.location)}${contact.map(c => ` <i>|</i> <bdi dir="ltr">${esc(c)}</bdi>`).join('')}</p></div></header>
${sec('summary', t.summary, `<p>${x(d.lead)}</p>`)}
${sec('results', t.results, `<ul>${d.ranks.map(r => `<li><b>${x(r.title)}</b>${l === 'ar' ? '،' : ','} ${x(r.event)}. ${x(r.note)} <span>${month(r.date, l)}</span></li>`).join('')}${d.awards.slice(0, 3).map(a => `<li><b>${x(a.big)}</b>${l === 'ar' ? '،' : ','} ${x(a.line)}. ${x(a.org)} <span>${month(a.date, l)}</span></li>`).join('')}</ul>`)}
${sec('exp', t.exp, exp.map(e => `<div class="e"><h3>${x(e.title)} <span>${span(e)}</span></h3><p class="o">${x(e.org)}</p><ul>${e.points[l].map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>`).join(''))}
${sec('proj', t.proj, `<ul>${top.map(p => `<li><b>${x(p.name)}</b> (${x(p.tag)}): ${x(p.line)} <em>${x(p.badge)}</em></li>`).join('')}</ul>`)}
${sec('edu', t.edu, d.education.map(e => `<div class="e"><h3>${x(e.title)} <span>${span(e)}</span></h3><p class="o">${x(e.org)}</p></div>`).join(''))}
${sec('skills', t.skills, `<dl>${skills.map(s => `<div><dt>${x(s.name)}</dt><dd><bdi dir="ltr">${s.items.map(esc).join(', ')}</bdi></dd></div>`).join('')}<div><dt>${t.langs}</dt><dd>${x(d.languages)}</dd></div></dl>`)}
${sec('certs', t.certs, `<p><b><bdi dir="ltr">${d.proCerts.map(esc).join(' · ')}</bdi></b></p><ul>${certs.map(c => `<li>${x(c.name)}${l === 'ar' ? '،' : ','} ${x(c.org)} <span>${month(c.date, l)}</span></li>`).join('')}</ul>`)}
${sec('vol', t.vol, `<p><b><bdi dir="ltr">${d.volunteer.hours}+</bdi></b> ${t.hours}.</p><ul>${[...d.volunteer.clubs].reverse().map(c => `<li><b>${x(c.role)}</b>${l === 'ar' ? '،' : ','} ${x(c.name)}. ${x(c.cast ? c.cast.title : c.text)}${c.cast ? (l === 'ar' ? ': إعداد وتصميم.' : ': preparation and design.') : ''}${c.shot ? ` ${x(c.shot.title)}${l === 'ar' ? '، ' : ': '}${l === 'ar' ? x(c.shot.text) : 'photography.'}` : ''}${c.tk ? ` ${x(c.tk.title)}${l === 'ar' ? ': ' : ': '}${x(c.tk.text)}` : ''} <span>${x(c.year)}</span></li>`).join('')}</ul>`)}`;
}
