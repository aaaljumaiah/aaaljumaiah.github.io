// مجسم موقفي: ساحة مواقف تفاعلية بخطوات التطبيق نفسها. يُجمَّع مع three إلى assets/park.js
import * as T from 'three';
const Y = '#F2C300', N = '#1D0C7B', P = '#E8408A', V = (x, y, z) => new T.Vector3(x, y, z);

export function park({ host, foot, onReady, onPick, onState }) {
  const cv = document.createElement('canvas'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'low-power' });
  R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.setClearColor(0, 0);
  const S = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 1, 200);
  { // انعكاسات خفيفة للسيارات
    const e = new T.Scene(), box = (c, i, p, s) => { const m = new T.Mesh(new T.BoxGeometry(...s), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(...p); e.add(m); };
    box('#2a2150', 1, [0, 0, 0], [40, 40, 40]); box('#ffffff', 5, [0, 17, 4], [16, 1, 9]); box('#ffd9a8', 3, [-16, 7, 8], [1, 8, 14]); box('#b9c6ff', 2, [16, 6, -6], [1, 9, 16]); box('#6a5f86', 1, [0, -8, 0], [38, 1, 38]);
    const g = new T.PMREMGenerator(R); S.environment = g.fromScene(e, .03).texture; S.environmentIntensity = .75;
  }
  S.add(new T.HemisphereLight('#dfe4ff', '#3b2f55', 1.15));
  const sun = new T.DirectionalLight('#fff0d8', 3); sun.position.set(-13, 22, 12); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -19, right: 19, top: 15, bottom: -15, near: 4, far: 60 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .035; sun.shadow.radius = 4; S.add(sun);

  const M = (c, r = .8, m = 0, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...o });
  const add = (geo, mat, p, par = S, cast = true) => { const m = new T.Mesh(geo, mat); m.position.set(...p); m.castShadow = cast; m.receiveShadow = true; par.add(m); return m; };
  const rr = (w, h, r) => { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
  const slab = (w, d, h, r, mat, y, p = S) => { const g = new T.ExtrudeGeometry(rr(w, d, r), { depth: h, bevelEnabled: true, bevelSize: .1, bevelThickness: .1, bevelSegments: 3, curveSegments: 10 }); g.rotateX(-Math.PI / 2); return add(g, mat, [0, y, 0], p); };

  // الأرض
  const W = 25, D = 17.2, BW = 3.3, n = 6, ZB = 5.3;
  slab(W + 1.5, D + 1.5, .5, 1.5, M('#CFC7E8', .85), -.82); const asphalt = M('#3B3750', .92); slab(W, D, .12, 1, asphalt, -.26);
  for (const q of [-1, 1]) { slab(5.4, 6.2, .5, .9, M('#CFC7E8', .85), -.824).position.x = q * 14.6; slab(6, 4.7, .12, .5, asphalt, -.262).position.x = q * 13.7; }
  const white = M('#F4F1FF', .7), line = (w, d, x, z, m = white) => add(new T.BoxGeometry(w, .02, d), m, [x, -.03, z], S, false);
  const bx = i => (i - (n - 1) / 2) * BW, top = -.04;
  for (const s of [-1, 1]) { for (let i = 0; i <= n; i++) line(.11, 5, bx(i) - BW / 2, s * ZB); line(n * BW + .11, .11, 0, s * (ZB + 2.5)); }
  for (let x = -9.6; x <= 9.7; x += 2.4) line(1.15, .13, x, 0, M(Y, .6));
  // أرقام المواقف
  const num = (t, x, z, r) => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.font = '800 84px Alexandria,Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 64, 70); const x2 = new T.CanvasTexture(c); x2.colorSpace = T.SRGBColorSpace; const m = new T.Mesh(new T.PlaneGeometry(1.25, 1.25), new T.MeshStandardMaterial({ map: x2, transparent: true, roughness: .8, polygonOffset: true, polygonOffsetFactor: -1 })); m.rotation.x = -Math.PI / 2; m.rotation.z = r; m.position.set(x, -.015, z); m.receiveShadow = true; S.add(m); };

  // السيارات
  const wheelG = new T.CylinderGeometry(.36, .36, .26, 22).rotateX(Math.PI / 2), hubG = new T.CylinderGeometry(.19, .19, .27, 14).rotateX(Math.PI / 2), tyre = M('#17151C', .9), hub = M('#C9CAD3', .35, .7), glass = M('#1B1B2B', .12, .1), lampW = M('#fff', .3, 0, { emissive: '#FFF3D0', emissiveIntensity: .7 }), lampR = M('#D8203A', .3, 0, { emissive: '#D8203A', emissiveIntensity: .5 });
  const sh = pts => { const s = new T.Shape(); s.moveTo(...pts[0]); for (const p of pts.slice(1)) p.length === 4 ? s.quadraticCurveTo(...p) : s.lineTo(...p); return s; };
  const ext = (s, d, b) => { const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 4, curveSegments: 10 }); g.translate(0, 0, -d / 2); return g; };
  const bodyG = ext(sh([[-2.02, .34], [-2.06, .8], [-2.02, .98, -1.8, 1], [-1.2, 1.05], [.95, 1.04], [1.75, .93], [2.04, .86, 2.05, .66], [2.02, .34]]), 1.5, .11);
  const cabG = ext(sh([[-1.62, 1], [-1.2, 1.46], [-1.08, 1.56, -.86, 1.57], [.12, 1.57], [.34, 1.56, .48, 1.46], [1.06, 1]]), 1.24, .08), roofG = ext(sh([[-1.12, 1.56], [-1.04, 1.66, -.84, 1.67], [.1, 1.67], [.3, 1.66, .4, 1.56]]), 1.2, .07);
  const car = c => { const g = new T.Group(), p = M(c, .3, .15, { envMapIntensity: 1.3 }); add(bodyG, p, [0, 0, 0], g); add(cabG, glass, [0, 0, 0], g); add(roofG, p, [0, 0, 0], g); for (const x of [-1.27, 1.27]) for (const z of [-.8, .8]) { add(wheelG, tyre, [x, .36, z], g); add(hubG, hub, [x, .36, z * 1.01], g, false); } for (const z of [-.6, .6]) { add(new T.BoxGeometry(.08, .16, .34), lampW, [2.12, .74, z], g, false); add(new T.BoxGeometry(.08, .15, .36), lampR, [-2.13, .8, z], g, false); } add(new T.BoxGeometry(.1, .14, .7), M('#2a2836', .6), [2.1, .5, 0], g, false); return g; };

  // النخيل
  const trunk = M('#8A6248', .95), leaf = M('#3F9A63', .75, 0, { side: T.DoubleSide }), leafG = (() => { const g = new T.PlaneGeometry(2.1, .5, 8, 2); const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i) + 1.05, y = a.getY(i); a.setXYZ(i, x, .34 * Math.sin(x * 1.25) - .3 * x * x * .62 - Math.abs(y) * .35, y * Math.sin(Math.min(1, x / 2.1) * 2.8 + .22)); } g.computeVertexNormals(); return g; })();
  const palm = (x, z, h = 3) => { const g = new T.Group(); for (let i = 0; i < 6; i++) add(new T.CylinderGeometry(.15 - i * .008, .19 - i * .008, h / 6, 9), trunk, [Math.sin(i * .3) * .06, h / 12 + i * h / 6, 0], g); for (let i = 0; i < 9; i++) { const l = add(leafG, leaf, [.08, h, 0], g); l.rotation.y = i * Math.PI * 2 / 9; } g.position.set(x, -.22, z); S.add(g); };
  const pot = (x, z) => { const m = add(new T.CylinderGeometry(.8, .66, .5, 20), M('#F4F1FF', .7), [x, .1, z]); palm(x, z, 2.7 + Math.abs(x) % 1); return m; };

  // لوحة P
  { const g = new T.Group(); add(new T.CylinderGeometry(.09, .09, 3.4, 12), M('#D9D5EA', .4, .5), [0, 1.7, 0], g); const b = new T.Mesh(ext(rr(1.9, 1.9, .34), .16, .04), M('#5B45E0', .4)); b.position.y = 3.9; b.castShadow = true; g.add(b); const c = document.createElement('canvas'); c.width = c.height = 256; const q = c.getContext('2d'); q.fillStyle = '#fff'; q.font = '800 200px Alexandria,Arial'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('P', 128, 140); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; for (const s of [1, -1]) { const m = new T.Mesh(new T.PlaneGeometry(1.7, 1.7), new T.MeshBasicMaterial({ map: t, transparent: true })); m.position.set(0, 3.9, s * .135); if (s < 0) m.rotation.y = Math.PI; g.add(m); } g.position.set(-11.2, -.1, -6.2); g.rotation.y = .5; S.add(g); }

  // البوابات: قارئ الرمز والذراع
  const arms = [], qrT = (() => { const c = document.createElement('canvas'); c.width = c.height = 90; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 90, 90); g.fillStyle = '#1D0C7B'; const f = (x, y) => { g.fillRect(x, y, 24, 24); g.fillStyle = '#fff'; g.fillRect(x + 5, y + 5, 14, 14); g.fillStyle = '#1D0C7B'; g.fillRect(x + 8, y + 8, 8, 8); }; f(8, 8); f(58, 8); f(8, 58); for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) if ((i * 7 + j * 5 + i * j) % 3 === 0 && !((i < 4 && j < 4) || (i > 5 && j < 4) || (i < 4 && j > 5))) g.fillRect(10 + i * 8, 10 + j * 8, 7, 7); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; })();
  const screens = [];
  const gate = (x, z, dir) => {
    const g = new T.Group(); const post = new T.Mesh(ext(rr(.62, 1.5, .14), .5, .04), M(N, .45)); post.position.y = .72; post.castShadow = true; g.add(post);
    const pv = new T.Group(); pv.position.set(0, 1.2, dir * .3); g.add(pv); const L = 4.3; for (let i = 0; i < 6; i++) add(new T.BoxGeometry(.14, .2, L / 6), i % 2 ? M(P, .5) : M('#fff', .5), [0, 0, dir * (L / 12 + i * L / 6)], pv); arms.push([pv, dir]);
    const rd = new T.Group(); add(new T.CylinderGeometry(.07, .07, 1.05, 10), M('#D9D5EA', .4, .5), [0, .5, 0], rd); const head = new T.Mesh(ext(rr(.92, 1.12, .14), .1, .03), M(Y, .45)); head.position.y = 1.5; head.castShadow = true; rd.add(head); for (const s of [1, -1]) { const m = new T.Mesh(new T.PlaneGeometry(.7, .7), new T.MeshBasicMaterial({ map: qrT })); m.position.set(0, 1.5, s * .09); if (s < 0) m.rotation.y = Math.PI; rd.add(m); screens.push(m); } rd.position.set(-1.7, 0, dir * .25); rd.rotation.y = -.7; g.add(rd);
    g.position.set(x, -.12, z); S.add(g);
  };
  gate(-10.9, 2.35, -1); gate(10.9, 2.35, -1);
  for (const [x, z] of [[-11.2, 6.4], [11.3, 6.6], [11.3, -6.4]]) pot(x, z);

  // المواقف
  const cols = ['#E9E6F4', '#4A6FD0', '#C8473F', '#23222E', '#7FB8C9', '#A9A3BC', '#EDEAF6', '#D98A3D'], taken = { 0: 0, 2: 1, 3: 2, 5: 3, 7: 4, 8: 5, 10: 6 }, bays = [], hits = [];
  const dotG = new T.SphereGeometry(.42, 24, 18), ringG = new T.RingGeometry(.62, .8, 40), dotM = new T.MeshStandardMaterial({ color: Y, emissive: Y, emissiveIntensity: .55, roughness: .4 }), pickM = new T.MeshStandardMaterial({ color: P, emissive: P, emissiveIntensity: .7, roughness: .4 });
  for (let i = 0; i < n * 2; i++) {
    const s = i < n ? -1 : 1, k = i % n, x = bx(k), z = s * ZB, b = { i, no: i + 1, x, z, s, free: !(i in taken) };
    num(String(i + 1), x, s * 2.05, 0);
    if (!b.free) { const c = car(cols[taken[i]]); c.position.set(x, top, z + s * .1); c.rotation.y = s > 0 ? Math.PI / 2 : -Math.PI / 2; if (i % 3 !== 2) c.rotation.y += Math.PI; S.add(c); }
    else {
      b.dot = new T.Mesh(dotG, dotM); b.dot.castShadow = true; b.dot.position.set(x, 1.1, z); S.add(b.dot); b.ring = new T.Mesh(ringG, new T.MeshBasicMaterial({ color: Y, transparent: true, side: T.DoubleSide, depthWrite: false })); b.ring.rotation.x = -Math.PI / 2; b.ring.position.set(x, .01, z); S.add(b.ring);
      b.pad = new T.Mesh(new T.PlaneGeometry(BW - .28, 4.7), new T.MeshBasicMaterial({ color: Y, transparent: true, opacity: 0, depthWrite: false })); b.pad.rotation.x = -Math.PI / 2; b.pad.position.set(x, -.02, z); S.add(b.pad);
      const h = new T.Mesh(new T.BoxGeometry(BW, 2.4, 5), new T.MeshBasicMaterial({ visible: false })); h.position.set(x, 1, z); h.userData.b = b; S.add(h); hits.push(h);
    }
    bays.push(b);
  }
  // سيارة الزائر
  const me = car(Y); me.position.set(-15, top, .95); S.add(me); me.visible = false;
  const lane = .95, path = b => { const z1 = b.z + b.s * .1, r = 3.2, c = new T.CurvePath(), a = b.x - r; c.add(new T.LineCurve3(V(-15, top, lane), V(a, top, lane))); c.add(new T.CubicBezierCurve3(V(a, top, lane), V(a + r * .62, top, lane), V(b.x, top, lane + (z1 - lane) * .18), V(b.x, top, lane + (z1 - lane) * .52))); c.add(new T.LineCurve3(V(b.x, top, lane + (z1 - lane) * .52), V(b.x, top, z1))); return c; };
  const put = (c, u) => { c.getPointAt(Math.min(1, Math.max(0, u)), me.position); const t = c.getTangentAt(Math.min(1, Math.max(0, u))); me.rotation.y = Math.atan2(-t.z, t.x); };

  // الحالة
  let st = 'pick', cur = null, curve = null, t = 0, az = .42, azT = .42, sway = 0, w = 1, h = 1, on = false, raf = 0, last = 0, dirty = 2; const open = [0, 0];
  const ez = x => x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2, set = s => { st = s; t = 0; onState(s, cur && cur.no); wake(); };
  const reserve = b => { if (st !== 'pick' || !b || !b.free) return; cur = b; curve = path(b); me.visible = true; me.position.set(-15, top, lane); me.rotation.y = 0; set('booked'); };
  const api = { next() { if (st === 'pick') reserve(bays.find(b => b.free && b.i === 9) || bays.find(b => b.free)); else if (st === 'booked') set('in'); else if (st === 'parked') set('out'); }, resize, run(v) { on = v; if (v) wake(); }, get state() { return st; }, get size() { return me.visible ? me.scale.x : 0; }, canvas: cv };
  function resize() { w = host.clientWidth; h = host.clientHeight; if (!w || !h) return; R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.setSize(w, h, false); cam.aspect = w / h; place(); wake(); }
  const pt = V(0, 0, 0), corners = [[-13.3, 0, 9.2], [13.3, 0, 9.2], [-13.3, 0, -9.2], [13.3, 0, -9.2], [-17.2, 0, 2.6], [17.2, 0, 2.6], [-17.2, 0, -2.6], [17.2, 0, -2.6], [-11.2, 4.9, -6.2], [11.3, 3.4, -6.4], [11.3, 3.4, 6.6], [-11.2, 3.4, 6.4]].map(p => V(...p));
  function place() { // نبعد الكاميرا حتى تدخل الساحة كلها في الإطار، ونوسّطها
    const tall = cam.aspect < 1.15, el = tall ? .8 : .6, z = (tall ? .93 : 0) + az, dir = V(Math.sin(z) * Math.cos(el), Math.sin(el), Math.cos(z) * Math.cos(el)), c = V(0, .2, 0); const pad = foot ? foot() : 0, vh = 1.94 * (h - pad) / h; let lo = 20, hi = 170, bx0; cam.clearViewOffset();
    const fit = d => { cam.position.copy(c).addScaledVector(dir, d); cam.lookAt(c); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const p of corners) { pt.copy(p).project(cam); x0 = Math.min(x0, pt.x); x1 = Math.max(x1, pt.x); y0 = Math.min(y0, pt.y); y1 = Math.max(y1, pt.y); } bx0 = [(x0 + x1) / 2, (y0 + y1) / 2]; return x1 - x0 < 1.93 && y1 - y0 < vh; };
    for (let i = 0; i < 16; i++) { const d = (lo + hi) / 2; fit(d) ? hi = d : lo = d; } fit(hi); cam.setViewOffset(w, h, bx0[0] * w / 2, -bx0[1] * h / 2 + pad / 2, w, h); cam.updateMatrixWorld();
  }
  let clock = 0;
  function step(dt) {
    clock += dt; t += dt;
    if (st === 'in') { me.scale.setScalar(Math.min(1, me.scale.x + dt * 3)); open[0] += ((t > .5 && t < 3.4 ? 1 : 0) - open[0]) * Math.min(1, dt * 6); const u = calm ? 1 : ez(Math.min(1, Math.max(0, (t - .9) / 3.6))); put(curve, u); if (t > 4.7 || calm) { put(curve, 1); me.scale.setScalar(1); set('parked'); } }
    else if (st === 'out') { const L = 3.2 / 1; const uB = Math.max(0, (cur.x - L + 15) / curve.getLength()); if (t < 1.9) put(curve, 1 - (1 - uB) * ez(Math.min(1, t / 1.8))); else { const k = ez(Math.min(1, (t - 1.9) / 3)), x0 = cur.x - L; me.position.set(x0 + (15 - x0) * k, top, lane); me.rotation.y = 0; me.scale.setScalar(Math.max(.001, 1 - ez(Math.min(1, Math.max(0, (t - 4.6) / .5))))); } open[1] += ((t > 1.7 && t < 4.5 ? 1 : 0) - open[1]) * Math.min(1, dt * 6); if (t > 5.2 || calm) { me.visible = false; const b = cur; cur = null; set('pick'); } }
    else { open[0] += (0 - open[0]) * Math.min(1, dt * 5); open[1] += (0 - open[1]) * Math.min(1, dt * 5); if (st === 'booked' && !calm) me.scale.setScalar(.001 + .999 * ez(Math.min(1, t / .5))); else if (st === 'booked') me.scale.setScalar(1); }
    arms.forEach(([p, d], i) => { p.rotation.x = d * -1.32 * open[i] * -1 * -1; });
    for (const b of bays) if (b.free) { const mine = b === cur, busy = mine && st !== 'booked'; b.dot.visible = !busy; b.ring.visible = !busy; b.dot.material = mine ? pickM : dotM; b.dot.position.y = 1.1 + (calm ? 0 : Math.sin(clock * 2.4 + b.i) * .12); const k = calm ? .3 : (clock * .7 + b.i * .21) % 1; b.ring.scale.setScalar(.8 + k * 1.1); b.ring.material.opacity = (1 - k) * (cur && !mine ? .25 : .9); b.ring.material.color.set(mine ? P : Y); const o = mine ? .42 : b.hov ? .3 : 0; b.pad.material.color.set(mine ? P : Y); b.pad.material.opacity += (o - b.pad.material.opacity) * Math.min(1, dt * 8); b.dot.scale.setScalar(cur && !mine ? .7 : 1); }
    if (!drag && !calm) sway += dt; const a = azT + (calm ? 0 : Math.sin(sway * .35) * .05); if (Math.abs(a - az) > .0004) { az += (a - az) * Math.min(1, dt * 7); place(); }
  }
  function tick(now) { raf = 0; const dt = Math.min(.05, last ? (now - last) / 1000 : .016); last = now; step(dt); R.render(S, cam); if (on && !document.hidden && (!calm || --dirty > 0)) raf = requestAnimationFrame(tick); else last = 0; }
  function wake() { dirty = 40; if (on && !raf) raf = requestAnimationFrame(tick); }
  document.addEventListener('visibilitychange', wake);

  // اللمس والسحب
  let drag = null; const ray = new T.Raycaster(), at = e => { const r = cv.getBoundingClientRect(); ray.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam); const q = ray.intersectObjects(hits)[0]; return q && q.object.userData.b; };
  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, a: azT, m: false }; });
  addEventListener('pointermove', e => { if (drag) { const dx = e.clientX - drag.x; if (Math.abs(dx) > 6) { if (!drag.m) { drag.m = true; try { cv.setPointerCapture(e.pointerId); } catch {} } azT = Math.max(-.5, Math.min(1.1, drag.a - dx * .006)); wake(); } } else if (e.target === cv && e.pointerType === 'mouse') { const b = st === 'pick' ? at(e) : null; bays.forEach(x => { x.hov = x === b; }); cv.style.cursor = b ? 'pointer' : 'grab'; wake(); } });
  const up = e => { if (drag && !drag.m && e.type === 'pointerup' && e.target === cv) { const b = at(e); if (b) { reserve(b); onPick && onPick(e); } } drag = null; }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
  host.prepend(cv); resize(); new ResizeObserver(resize).observe(host); step(.016); R.render(S, cam); onReady(); return api;
}
