// تجربة صغيرة تعمل داخل كل مشروع. كل النصوص هنا، والحركة في play.js
const t = (l, ar, en) => l === 'ar' ? ar : en;
const opts = (name, list) => `<div class="opts" role="group">${list.map((x, i) => `<button type="button" data-${name}="${i}" aria-pressed="false">${x}</button>`).join('')}</div>`;
const says = (list, first = '') => `<div class="says" aria-live="polite">${first ? `<p data-s="-1">${first}</p>` : ''}${list.map((x, i) => `<p data-s="${i}" hidden>${x}</p>`).join('')}</div>`;
const wrap = (id, l, u, body) => `<div class="dm" data-demo="${id}">${body}<small class="sim">${u.demo}</small></div>`;

const D = {
  mirsah: l => `<p class="dq">${t(l, 'أي مادة لم تفهمها؟', 'Which subject lost you?')}</p>
${opts('o', [t(l, 'التفاضل', 'Calculus'), t(l, 'الفيزياء', 'Physics'), t(l, 'البرمجة', 'Programming'), t(l, 'الإحصاء', 'Statistics')])}
<div class="wire" aria-hidden="true"><b>${t(l, 'أنت', 'You')}</b><svg viewBox="0 0 200 40" preserveAspectRatio="none"><path d="M0 20C50-10 80 50 120 20S170 0 200 20" pathLength="100"/></svg><b class="pr">${t(l, 'مختص', 'Expert')}</b></div>
${says([['الرياضيات', 'Mathematics'], ['الفيزياء', 'Physics'], ['علوم الحاسب', 'Computer Science'], ['الإحصاء', 'Statistics']].map(([a, e]) => t(l, `<strong>عضو هيئة تدريس متطوع من قسم ${a}</strong> ينتظرك في قاعة افتراضية، والجلسة 30 دقيقة مجانًا.`, `<strong>A volunteer professor from ${e}</strong> is waiting in a virtual room. The session is 30 minutes, free.`)), t(l, 'اختر مادة لنصلك بمن يشرحها.', 'Pick one and we connect you to someone who can explain it.'))}`,

  tibyan: l => `<div class="says" aria-live="polite"><p data-s="0"><strong>${t(l, 'من التقرير الطبي', 'From the medical report')}</strong>${t(l, 'التهاب حاد في الجيوب الأنفية الفكية مع احتقان في الغشاء المخاطي.', 'Acute maxillary sinusitis with mucosal congestion.')}</p>
<p data-s="1" hidden><strong>${t(l, 'بلغة واضحة، بانتظار الطبيب', 'In plain words, waiting for the doctor')}</strong>${t(l, 'لديك التهاب في الجيوب المجاورة لأنفك، وهو سبب الضغط في وجهك وانسداد أنفك.', 'The spaces beside your nose are inflamed. That is why your face feels pressure and your nose is blocked.')}</p>
<p data-s="2" hidden class="sent"><strong>${t(l, 'اعتمدها الطبيب ووصلت المريض', 'Approved by the doctor and delivered')}</strong>${t(l, 'لديك التهاب في الجيوب المجاورة لأنفك، وهو سبب الضغط في وجهك وانسداد أنفك.', 'The spaces beside your nose are inflamed. That is why your face feels pressure and your nose is blocked.')}</p></div>
<ol class="dots" aria-hidden="true"><li class="on"></li><li></li><li></li></ol>
<button type="button" class="go" data-next data-t0="${t(l, 'بسّط التقرير', 'Simplify the report')}" data-t1="${t(l, 'اعتمد بصفتك الطبيب', 'Approve as the doctor')}" data-t2="${t(l, 'أعد التجربة', 'Try again')}">${t(l, 'بسّط التقرير', 'Simplify the report')}</button>`,

  nada: l => `<label class="rng"><span><b>${t(l, 'جدار حار', 'Hot wall')}</b><b>${t(l, 'جدار مبرّد', 'Cooled wall')}</b></span><input type="range" min="0" max="100" value="35" aria-label="${t(l, 'كمية الماء داخل الألواح', 'Water inside the panels')}"></label><p class="hint">${t(l, 'اسحب لتمرّر ماء المكيفات داخل الألواح.', 'Drag to run the air-conditioner water through the panels.')}</p>`,

  zill: l => `${says([t(l, 'الدرع يعمل: العنوان مخفي والهجمات تُمتص.', 'Shield on: address hidden, attacks absorbed.'), t(l, 'الدرع متوقف: العنوان مكشوف واللاعب انقطع.', 'Shield off: address exposed and the player drops.')]).replace('data-s="0" hidden', 'data-s="0"')}
<div class="pair"><button type="button" class="go" data-hit>${t(l, 'أطلق هجمة', 'Launch an attack')}</button><button type="button" class="go alt" data-shield data-on="${t(l, 'أوقف الدرع', 'Turn shield off')}" data-off="${t(l, 'شغّل الدرع', 'Turn shield on')}">${t(l, 'أوقف الدرع', 'Turn shield off')}</button></div>`,

  misnad: l => `${opts('o', [t(l, 'نجد الغذائية', 'Najd Foods'), t(l, 'مسار للمقاولات', 'Masar Contracting'), t(l, 'واحة التقنية', 'Tech Oasis')])}
<label class="rng"><span><b>${t(l, 'مبلغ التمويل', 'Loan amount')}</b><b class="amt" dir="ltr"></b></span><input type="range" min="50" max="1000" step="50" value="200" aria-label="${t(l, 'مبلغ التمويل بآلاف الريالات', 'Loan amount in thousands of riyals')}"></label>
<div class="gauge"><svg viewBox="0 0 200 112" aria-hidden="true"><path class="g0" d="M16 100a84 84 0 0 1 168 0" pathLength="100"/><path class="g1" d="M16 100a84 84 0 0 1 168 0" pathLength="100"/></svg><p><b class="sc" dir="ltr">0</b><span class="tr" aria-live="polite" data-t="${t(l, 'خطر منخفض|خطر متوسط|خطر مرتفع|خطر مرتفع جدًا', 'Low risk|Medium risk|High risk|Very high risk')}"></span></p></div>`,

  miras: l => { const s = [['التقديم', 'المستفيد', 'Filed', 'Beneficiary'], ['الفرز', 'موظف الفرز', 'Triage', 'Triage officer'], ['الدراسة', 'الباحث', 'Study', 'Researcher'], ['إفادة الجهة', 'مقدم الخدمة', 'Provider reply', 'Service provider'], ['القرار', 'اللجنة', 'Decision', 'Committee'], ['الإغلاق', 'رئيس الفريق', 'Closed', 'Team lead']];
    return `<ol class="track">${s.map((x, i) => `<li><button type="button" data-o="${i}" aria-pressed="${!i}" aria-label="${t(l, x[0], x[2])}"></button></li>`).join('')}</ol>
<div class="says" aria-live="polite">${s.map((x, i) => `<p data-s="${i}"${i ? ' hidden' : ''}><strong class="big">${t(l, x[0], x[2])}</strong>${t(l, `المسؤول الآن: ${x[1]}`, `Owner now: ${x[3]}`)}</p>`).join('')}</div>
<button type="button" class="go" data-step data-next="${t(l, 'انقل الشكوى', 'Move the complaint')}" data-again="${t(l, 'شكوى جديدة', 'New complaint')}">${t(l, 'انقل الشكوى', 'Move the complaint')}</button>`; },

  darb: l => `<div class="chat"><p class="me-b" hidden></p>
${[[t(l, 'التأخير 18 دقيقة، وحد المترو 15 دقيقة فأكثر. رحلتك مؤهلة للمراجعة، وفُتحت لك تذكرة.', 'The delay was 18 minutes and the metro threshold is 15. Your trip qualifies for review, so a ticket is open.'), 1], [t(l, 'التأخير 9 دقائق، وهو أقل من حد المترو 15 دقيقة. رحلتك غير مؤهلة للاسترداد.', 'The delay was 9 minutes, below the 15 minute metro threshold. This trip does not qualify.'), 1], [t(l, 'لا يوجد في السياسة ما يجيب عن هذا السؤال، لذلك لن أخمّن.', 'Nothing in the policy answers this, so I will not guess.'), 0]].map(([a, s], i) => `<p class="bot" data-s="${i}" hidden>${a}${s ? `<small>${t(l, 'المصدر', 'Source')} <bdi dir="ltr">[P03.1]</bdi></small>` : ''}</p>`).join('')}</div>
<p class="hint">${t(l, 'اسأل المساعد:', 'Ask the assistant:')}</p>
${opts('o', [t(l, 'تأخر المترو 18 دقيقة', 'Metro was 18 min late'), t(l, 'تأخر المترو 9 دقائق', 'Metro was 9 min late'), t(l, 'ما أفضل مطعم قريب؟', 'Best restaurant nearby?')])}`,

  mawrid: l => `<p class="hint">${t(l, 'اختر المخلفات، وشاهد من يحتاج إليها:', 'Pick the waste and see who needs it:')}</p>
${opts('o', [t(l, 'نشارة خشب', 'Sawdust'), t(l, 'قصاصات حديد', 'Steel offcuts'), t(l, 'بلاستيك صناعي', 'Industrial plastic')])}
${says([t(l, '<strong>مصنع ألواح مضغوطة</strong> يستخدمها مادة أولى.', '<strong>A particle board factory</strong> uses it as raw material.'), t(l, '<strong>مصهر حديد</strong> يعيد صهرها وتشكيلها.', '<strong>A steel mill</strong> melts and reforms it.'), t(l, '<strong>مصنع أنابيب</strong> يحوّله إلى منتج جديد.', '<strong>A pipe factory</strong> turns it into a new product.')], t(l, 'مخلفات هنا، ومادة خام هناك.', 'Waste here, raw material there.'))}`,

  jadeel: l => { const s = [['الهيكل', 'Frame', 'Blender', 'رسمت المحطة بمقاساتها: 2.4 متر طولًا، ومتر عمقًا، و2.3 متر ارتفاعًا.', 'Drew the station to size: 2.4 m long, 1 m deep and 2.3 m high.'], ['المجسم', 'Model', 'Blender', 'بنيت كل قطعة وحدها: الكشك، والمكينة، والمطحنة، والأكواب، وحتى الباريستا.', 'Built every piece on its own: the kiosk, machine, grinder, cups, even the barista.'], ['الخامات', 'Materials', 'Blender', 'أعطيت كل سطح خامته: نحاس للأعمدة، وستيل للمكينة، وخشب جوز للرفوف.', 'Gave each surface its material: brass columns, a steel machine, walnut shelves.'], ['الإضاءة', 'Lighting', 'Blender', 'حسبت الضوء والظل مسبقًا وحفظتهما داخل الصور، فتفتح بسرعة على الجوال.', 'Pre-computed light and shadow and stored them in images, so it opens fast on a phone.'], ['التجربة', 'Experience', 'Three.js', 'نقلتها إلى الويب: لفّها، واضغط أي نقطة، وبدّل بين النهار والمساء.', 'Brought it to the web: spin it, tap any dot, switch between day and evening.']];
    return `<div class="stp" role="group" aria-label="${t(l, 'مراحل البناء', 'Build stages')}">${s.map((x, i) => `<button type="button" data-o="${i}" aria-pressed="${i === 4}">${t(l, x[0], x[1])}</button>`).join('')}</div>
<div class="says" aria-live="polite">${s.map((x, i) => `<p data-s="${i}"${i === 4 ? '' : ' hidden'}><bdi dir="ltr" class="via">${x[2]}</bdi>${t(l, x[3], x[4])}</p>`).join('')}</div>
<div class="pair"><button type="button" class="go" data-play>${t(l, 'شاهد مراحل البناء', 'Watch it get built')}</button><button type="button" class="go alt" data-night data-a="${t(l, 'مساء', 'Evening')}" data-b="${t(l, 'نهار', 'Day')}">${t(l, 'مساء', 'Evening')}</button></div>`; },

  momen: l => `${opts('o', [t(l, 'متجر عليه بلاغات', 'Store with reports'), t(l, 'متجر سليم', 'Clean store')])}
<div class="store"><p class="bar" data-a="${t(l, 'متجر العروض', 'Offers store')}" data-b="${t(l, 'متجر الحي', 'Neighbourhood store')}">${t(l, 'متجر العروض', 'Offers store')}</p><p class="inp">${t(l, 'رقم الجوال', 'Phone number')}</p>
<div class="says" aria-live="polite"><p data-s="-1">${t(l, 'اختر متجرًا لترى متى يظهر التنبيه.', 'Pick a store to see when the alert appears.')}</p><p class="alert" data-s="0" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 22 20H2Z" fill="#B3261E"/><path d="M12 10v5M12 17.4v.2" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg><b>${t(l, 'توقف قبل أن تكمل', 'Stop before you go on')}</b><span>${t(l, 'على هذا المتجر بلاغات احتيال سابقة.', 'This store has previous fraud reports.')}</span></p>
<p class="fine" data-s="1" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#0F6B4A"/><path d="m7.5 12.4 3 3 6-6.4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${t(l, 'لا توجد بلاغات', 'No reports')}</b><span>${t(l, 'لم يُسجَّل عليه أي بلاغ احتيال.', 'No fraud has been reported on it.')}</span></p></div></div>`
};
export const demo = (p, l, u) => D[p.id] ? wrap(p.id, l, u, D[p.id](l)) : '';
