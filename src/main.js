const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const root = document.documentElement, L = document.body.dataset.l;

/* لون الشريط العلوي يتبع القسم الظاهر */
{
  const meta = $('meta[name=theme-color]'), parts = $$('[data-bg]'); let last;
  const paint = () => {
    let cur = parts[0];
    for (const p of parts) if (p.getBoundingClientRect().top <= 84) cur = p;
    if (cur === last) return; last = cur;
    root.style.setProperty('--nb', cur.dataset.bg); root.style.setProperty('--ni', cur.dataset.ink); meta.content = cur.dataset.bg;
  };
  let q = false; addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; paint(); }); } }, { passive: true }); paint();
}

/* قماش الشماغ: نسيج مبروم يُحسب خيطًا خيطًا في كرت الشاشة */
{
  const c = $('#cloth'), hero = c.parentElement, me = $('.me'), gl = c.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  const V = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const F = `precision highp float;uniform vec2 r,m,f;uniform float t,d,s;
float h(vec2 p){float a=sin(p.x*.0062+p.y*.0031+t*.42+sin(p.y*.0047+t*.23)*1.5);a+=.55*sin(p.x*.0121-p.y*.0066-t*.5+a);a+=.22*sin(p.x*.026+p.y*.015+t*.8);vec2 q=p-m;a+=1.1*exp(-dot(q,q)/26000.)*sin(length(q)*.035-t*2.6);return a;}
void main(){vec2 p=gl_FragCoord.xy/d;float e=3.,a=h(p);vec2 g=vec2(h(p+vec2(e,0.))-a,h(p+vec2(0.,e))-a)/e;
vec2 u=(p+g*620.)/s,i=floor(u),l=fract(u);
float top=step(mod(i.x-i.y,4.),1.5),w=step(mod(i.x,8.),3.5),v=step(mod(i.y,8.),3.5),k=mix(v,w,top),y=mix(l.y,l.x,top);
float th=.72+.28*sin(3.1416*y),li=clamp(.74+dot(g,vec2(-30.,24.)),.4,1.5);
float near=1.-smoothstep(.15,1.,length((p-f)/vec2(min(r.x/d*.42,520.),520.)));
vec3 red=vec3(.62,.065,.16),deep=vec3(.44,.03,.10),white=vec3(.98,.93,.92);
vec3 col=mix(red,mix(deep,white,near*.82),k)*th*li;col+=vec3(.22,.05,.07)*pow(max(li-.95,0.),2.)*2.;gl_FragColor=vec4(col,1.);}`;
  const mk = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(x); return x; };
  if (gl) try {
    const pr = gl.createProgram(); gl.attachShader(pr, mk(gl.VERTEX_SHADER, V)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, F)); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
    const U = Object.fromEntries(['r', 'm', 'f', 't', 'd', 's'].map(n => [n, gl.getUniformLocation(pr, n)]));
    let W = 0, H = 0, D = 1, on = true, raf = 0, mx = -900, my = -900, tx = -900, ty = -900;
    const size = () => { D = Math.min(devicePixelRatio || 1, 1.75); W = c.clientWidth; H = c.clientHeight; c.width = W * D; c.height = H * D; gl.viewport(0, 0, c.width, c.height); const b = me.getBoundingClientRect(), k = c.getBoundingClientRect(); gl.uniform2f(U.f, b.left - k.left + b.width / 2, H - (b.top - k.top + b.height * .42)); gl.uniform1f(U.d, D); gl.uniform2f(U.r, c.width, c.height); gl.uniform1f(U.s, W < 820 ? 3.6 : 5); };
    const draw = ms => { mx += (tx - mx) * .06; my += (ty - my) * .06; gl.uniform2f(U.m, mx, my); gl.uniform1f(U.t, 6 + ms / 1000); gl.drawArrays(gl.TRIANGLES, 0, 3); cancelAnimationFrame(raf); raf = on && !calm ? requestAnimationFrame(draw) : 0; };
    const fit = () => { size(); draw(0); setTimeout(() => { if (calm) draw(0); }, 250); };
    new ResizeObserver(fit).observe(hero); me.addEventListener('load', fit);
    new IntersectionObserver(([e]) => { on = e.isIntersecting && !document.hidden; if (on && !raf) raf = requestAnimationFrame(draw); }).observe(hero);
    hero.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); tx = e.clientX - b.left; ty = H - (e.clientY - b.top); if (mx < -800) { mx = tx; my = ty; } });
  } catch (e) { console.warn('cloth', e); c.remove(); } else c.remove();
}

/* محاكاة الإخلاء: أقصر طريق آمن من كل نقطة */
{
  const box = $('#evac');
  if (box) {
    const M = ['####E######', '#....#....#', '#.##...##.#', 'E....#....#', '#.##.#.##.E', '#.#......##', '#....#....#', '######E####'], C = 11, N = M.length * C;
    const at = i => M[i / C | 0][i % C], wrap = box.closest('.evac'), st = $('.ev-s', wrap), nb = i => [i % C < C - 1 ? i + 1 : -1, i + C < N ? i + C : -1, i % C ? i - 1 : -1, i - C >= 0 ? i - C : -1];
    let fire = new Set(), grow = 0, seen = false;
    box.innerHTML = Array.from({ length: N }, (_, i) => at(i) === '#' ? '<i></i>' : `<button type="button" data-i="${i}" class="${at(i) === 'E' ? 'ex' : ''}" aria-label="${i % C + 1},${(i / C | 0) + 1}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button>`).join('');
    const cell = $$('button', box).reduce((o, b) => (o[b.dataset.i] = b, o), {});
    const solve = () => {
      const near = new Set([...fire].flatMap(nb)), dist = Array(N).fill(1e9), next = Array(N).fill(-1), Q = [];
      for (let i = 0; i < N; i++) if (at(i) === 'E' && !fire.has(i)) { dist[i] = 0; Q.push(i); }
      while (Q.length) { Q.sort((a, b) => dist[a] - dist[b]); const i = Q.shift(); for (const j of nb(i)) if (j >= 0 && at(j) !== '#' && !fire.has(j)) { const w = dist[i] + (near.has(j) ? 7 : 1); if (w < dist[j]) { dist[j] = w; next[j] = i; Q.push(j); } } }
      let cut = 0;
      for (const i in cell) { const b = cell[i], k = +i, ex = at(k) === 'E'; b.className = [ex && !fire.has(k) ? 'ex' : '', fire.has(k) ? 'fire' : '', near.has(k) && !fire.has(k) && !ex ? 'near' : '', dist[k] >= 1e9 && !fire.has(k) ? 'cut' : ''].join(' ').trim(); if (dist[k] >= 1e9 && !fire.has(k)) cut++;
        const dir = ex ? [k % C === C - 1 ? 1 : 0, k + C >= N ? 1 : 0, k % C === 0 ? 1 : 0, k < C ? 1 : 0].indexOf(1) : nb(k).indexOf(next[k]); if (dir >= 0) b.firstChild.style.rotate = dir * 90 + 'deg'; }
      wrap.classList.toggle('hot', fire.size > 0); st.textContent = !fire.size ? wrap.dataset.safe : cut ? wrap.dataset.trap : wrap.dataset.fire;
    };
    const ignite = i => { fire.add(i); grow = 3; solve(); };
    box.addEventListener('click', e => { const b = e.target.closest('button'); if (b) ignite(+b.dataset.i); });
    $('[data-reset]', wrap).addEventListener('click', () => { fire.clear(); grow = 0; solve(); });
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: .4 }).observe(box);
    setInterval(() => { if (!seen || calm || !grow || fire.size > 12) return; const o = [...fire].flatMap(nb).filter(j => j >= 0 && at(j) === '.' && !fire.has(j)); if (o.length) fire.add(o[Math.random() * o.length | 0]); grow--; solve(); }, 1900);
    ignite(5 * C + 5); grow = 0;
  }
}

/* الشريط الأفقي */
{
  const rail = $('#rail'), step = k => { const w = $('li', rail).offsetWidth + 18; rail.scrollBy({ left: k * w * (root.dir === 'rtl' ? -1 : 1), behavior: calm ? 'auto' : 'smooth' }); };
  $$('[data-go]').forEach(b => b.addEventListener('click', () => step(+b.dataset.go)));
  rail.addEventListener('keydown', e => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k && e.target === rail) { e.preventDefault(); step(root.dir === 'rtl' ? -k : k); } });
  $$('.chips a').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t?.parentElement === rail) { e.preventDefault(); t.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center', inline: 'center' }); } }));
}

/* النوافذ */
const show = d => { d.showModal(); d.scrollTop = 0; };
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'), z = e.target.closest('[data-zoom]');
  if (o) show(document.getElementById(o.dataset.open));
  if (z) { const d = $('#zoom'); $('img', d).src = z.dataset.zoom; $('img', d).alt = z.dataset.cap; $('p', d).textContent = z.dataset.cap; show(d); }
  if (e.target.closest('[data-close]') || e.target.matches('dialog')) e.target.closest('dialog')?.close();
});

/* فلترة الشهادات */
$$('.filters button').forEach(b => b.addEventListener('click', () => { $$('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('#clist li').forEach(li => { li.hidden = b.dataset.f !== 'all' && li.dataset.c !== b.dataset.f; }); }));

/* نسخ ومشاركة */
const flash = (b, t) => { const o = b.textContent; b.textContent = t; setTimeout(() => { b.textContent = o; }, 1800); };
$('#copy').addEventListener('click', async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText(b.dataset.v); flash(b, b.dataset.ok); } catch { location.href = 'mailto:' + b.dataset.v; } });
$('#share').addEventListener('click', async e => { const b = e.currentTarget, u = location.origin + location.pathname; if (navigator.share) { try { await navigator.share({ title: document.title, url: u }); } catch {} } else try { await navigator.clipboard.writeText(u); flash(b, b.dataset.ok); } catch {} });

/* آخر نشاط مباشرة من GitHub وقت فتح القسم */
{
  const list = $('#repos'), go = async () => {
    try {
      const r = await fetch('https://api.github.com/users/aaaljumaiah/repos?per_page=100&sort=pushed'); if (!r.ok) return;
      for (const x of await r.json()) { const li = $(`[data-r="${CSS.escape(x.name)}"]`, list); if (!li) continue; const t = $('time', li); t.dateTime = x.pushed_at; t.textContent = new Intl.DateTimeFormat(L === 'ar' ? 'ar-u-ca-gregory-nu-latn' : 'en', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(x.pushed_at)); }
    } catch {}
  };
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); go(); } }, { rootMargin: '300px' }); io.observe(list);
}

/* عنوان اللاعب المخفي في رسمة ظِلّ */
if (!calm) { const ip = $('.ip'); let k = 0; if (ip) setInterval(() => { ip.textContent = ['203.0.113.7', '2•3.0.•13.7', '•••.•••.•.••', '•••.•••.•.••'][k++ % 4]; }, 900); }
