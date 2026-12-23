// MOTION KIT de Salma: las 9 técnicas del video de @itskeo5 (23-dic-2026) vueltas piezas que se pueden reusar.
// Todo depende solo del tiempo t (segundos): el mismo t da siempre el mismo cuadro. Nada de Math.random ni relojes.
import * as THREE from '/nm/three/build/three.module.js';
export { THREE };
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, u) => a + (b - a) * u;
export const pr = (t, a, b) => cl((t - a) / (b - a));
export const io = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;      // arranca y frena suave
export const out = u => 1 - Math.pow(1 - u, 4);                                        // llega frenando
export const inn = u => u * u * u;                                                     // sale acelerando
// 1. REBOTE: llega a 1 en ~d segundos y se pasa un poquito (b = cuánto rebota, 0 a .5)
export const spr = (t, t0, d = .6, b = .25) => {
  const x = t - t0; if (x <= 0) return 0; const z = 1 - b * 1.4, w = 6.5 / d / Math.max(z, .35), wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * x) * (Math.cos(wd * x) + z * w / wd * Math.sin(wd * x));
};
export const noise = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
// 2. TEXTO CON MÁSCARA: cada renglón sube desde detrás de un borde y se va hacia arriba (sin pop ni fade)
export function title(parent, rows, css = '') {
  const el = document.createElement('div'); el.className = 'title'; el.style.cssText = css;
  el.innerHTML = rows.map(r => `<div class="ln"><span class="${r.c || ''}" style="font-size:${r.s || 118}px">${r.t}</span></div>`).join('');
  parent.appendChild(el); const sp = [...el.querySelectorAll('span')];
  return { el, sp, at(t, inn_, out_ = 99, gap = .14) { sp.forEach((s, i) => { const a = spr(t, inn_ + i * gap, .5, .16), b = inn(pr(t, out_ + i * .04, out_ + .26 + i * .04)); s.style.transform = `translateY(${(1 - a) * 125 - b * 125}%)`; }); el.style.visibility = t < inn_ || t > out_ + .5 ? 'hidden' : 'visible'; } };
}
// 3. IRIS: una escena nueva nace dentro de un círculo que sale del objeto que se tocó
export const iris = (el, x, y, u, max = 2100) => { el.style.clipPath = u >= 1 ? 'none' : `circle(${Math.max(0, u * max)}px at ${x}px ${y}px)`; el.style.visibility = u <= 0 ? 'hidden' : 'visible'; };
// 4. RUTA: camino por las calles con esquinas redondas. at(s) = punto, dir(s) = hacia dónde va
export function path(pts, r = 1.6) {
  const c = new THREE.CurvePath(), v = pts.map(p => new THREE.Vector3(p[0], 0, p[1])); let last = v[0];
  for (let i = 1; i < v.length - 1; i++) { const a = v[i].clone().lerp(v[i - 1], r / v[i].distanceTo(v[i - 1])), b = v[i].clone().lerp(v[i + 1], r / v[i].distanceTo(v[i + 1])); c.add(new THREE.LineCurve3(last, a)); c.add(new THREE.QuadraticBezierCurve3(a, v[i], b)); last = b; }
  c.add(new THREE.LineCurve3(last, v[v.length - 1])); const len = c.getLength();
  const at = s => c.getPointAt(cl(s / len)); return { len, at, dir: s => at(Math.min(len, s + .25)).sub(at(Math.max(0, s - .25))).normalize() };
}
export function ribbon(p, w, mat, n = 420) { // cinta que se va pintando detrás de lo que avanza
  const pos = [], idx = []; for (let i = 0; i <= n; i++) { const s = p.len * i / n, c = p.at(s), d = p.dir(s); pos.push(c.x - d.z * w / 2, 0, c.z + d.x * w / 2, c.x + d.z * w / 2, 0, c.z - d.x * w / 2); if (i < n) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.frustumCulled = false; mat.side = THREE.DoubleSide; return { mesh: m, to: s => g.setDrawRange(0, Math.floor(cl(s / p.len) * n) * 6) };
}
// 5. CÁMARA QUE PERSIGUE: va detrás con un poquito de retraso; en las curvas gira suave (promedia el rumbo)
export function chase(p, s, back = 9, up = 9, ahead = 4, soft = 5) {
  const d = new THREE.Vector3(), c = new THREE.Vector3(); for (let i = 0; i < 13; i++) { const k = s + lerp(-soft, soft * .55, i / 12); d.add(p.dir(k)); c.add(p.at(cl(k, 0, p.len))); } d.normalize(); c.multiplyScalar(1 / 13).lerp(p.at(s), .6);
  return { pos: c.clone().addScaledVector(d, -back).setY(up), look: c.clone().addScaledVector(d, ahead) };
}
// 6. CAJA QUE SE ARMA: molde plano que se dobla en 3D. fold({spread, side[4], lid}) con valores 0..1
export function foldBox(w, h, d, inner, outer) {
  const g = new THREE.Group(), th = .06, walls = []; const board = (x, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x, th, z), [outer, outer, inner, outer, outer, outer]); m.castShadow = m.receiveShadow = true; return m; };
  const base = board(w, d); g.add(base); let lid;
  [[0, w, d], [Math.PI / 2, d, w], [Math.PI, w, d], [-Math.PI / 2, d, w]].forEach(([yaw, len, dep], i) => { // frente, derecha, atrás, izquierda
    const y = new THREE.Group(); y.rotation.y = yaw; g.add(y); const hinge = new THREE.Group(); hinge.position.z = dep / 2; y.add(hinge); const m = board(len, h); m.position.z = h / 2; hinge.add(m); walls.push(hinge);
    if (i === 2) { lid = new THREE.Group(); lid.position.z = h; hinge.add(lid); const l = board(w, d); l.position.z = d / 2; lid.add(l); } });
  return { g, base, walls, lid, fold({ spread = 1, side = [1, 1, 1, 1], lid: L = 1 }) { g.scale.setScalar(Math.max(.001, lerp(.12, 1, spread))); walls.forEach((k, i) => { k.rotation.x = -side[i] * Math.PI / 2; k.scale.z = Math.max(.001, spread); }); lid.rotation.x = -L * Math.PI / 2; } };
}
// 7. LETRAS QUE VIAJAN: las letras de una frase vuelan y forman otra palabra
export function flyLetter(el, from, to, u, lift = 0) { const s = lerp(1, to.h / from.h, u); el.style.transform = `translate(${lerp(from.x, to.x, u)}px,${lerp(from.y, to.y, u) - Math.sin(Math.PI * cl(u)) * lift}px) scale(${s})`; }
// 8. OBJETO HILO (la gota): estira cuando cae rápido y se aplasta cuando llega
export const dropPath = 'M0,-62 C10,-34 40,-8 40,22 A40,40 0 1 1 -40,22 C-40,-8 -10,-34 0,-62Z';
export function dropGeo(r = .5) { const p = [new THREE.Vector2(0, -r)]; for (let i = 1; i <= 40; i++) { const a = i / 40 * Math.PI; const y = -Math.cos(a), k = Math.max(0, y); p.push(new THREE.Vector2(r * Math.sin(a) * (1 - .45 * k), r * (y + k * k * .9))); } return new THREE.LatheGeometry(p, 48); }
// 9. PROYECTAR: en qué pixel de la pantalla cae un punto 3D (para pasar del dibujo 2D al 3D sin salto)
export const toPx = (v, cam, W = 1080, H = 1920) => { const q = v.clone().project(cam); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H]; };
