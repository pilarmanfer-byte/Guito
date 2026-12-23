'use strict';
// Todo el arte está dibujado aquí: pegatinas de papel recortado con borde blanco.
const E = (x, y, rx, ry = rx, rot = 0) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, rot, 0, TAU); return p; };
const R = (x, y, w, h, r = 6) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
const S = d => new Path2D(d);
function rutaEstrella(cx, cy, r, r2 = r * .5, n = 5) {
  const p = new Path2D();
  for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r2 : r; p.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); }
  p.closePath(); return p;
}
// partes: [color, ruta, interior?]; las interiores no llevan borde blanco.
function pegatina(c, partes, borde = 5, color = '#fff') {
  c.lineJoin = 'round'; c.lineWidth = borde * 2; c.strokeStyle = color;
  for (const p of partes) if (!p[2]) c.stroke(p[1]);
  for (const p of partes) { c.fillStyle = p[0]; c.fill(p[1]); }
}
function texto(c, s, x, y, t, color = CREMA, al = 'center', borde = null) {
  s = tr(s);
  c.font = `${t}px "Lilita One", "Arial Rounded MT Bold", sans-serif`; c.textAlign = al; c.textBaseline = 'middle';
  if (borde) { c.lineJoin = 'round'; c.lineWidth = t * .24; c.strokeStyle = borde; c.strokeText(s, x, y); }
  c.fillStyle = color; c.fillText(s, x, y);
}
function caja(c, x, y, w, h, color, r = 24, canto = 8, sombra = 'rgba(42,26,74,.35)') {
  c.fillStyle = sombra; c.beginPath(); c.roundRect(x, y + canto, w, h, r); c.fill();
  c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}

// ---------- Iconos (caja de -50 a 50) ----------
const NEGRO = '#2a1a4a';
const carita = (x, y, k = 1) => [[NEGRO, E(x - 9 * k, y, 3.6 * k, 4.6 * k), 1], [NEGRO, E(x + 9 * k, y, 3.6 * k, 4.6 * k), 1], [NEGRO, S(`M${x - 5 * k} ${y + 7 * k}q${5 * k} ${7 * k} ${10 * k} 0q${-5 * k} ${3 * k} ${-10 * k} 0z`), 1]];
const ICONOS = {
  estrella: [['#ffc21a', rutaEstrella(0, 3, 46, 25)], ['#ffdf70', rutaEstrella(0, 3, 27, 14), 1], ...carita(0, 1, .9)],
  gema: [['#22c7d6', S('M-26-34H26L46-8 0 46-46-8z')], ['#8cf0f2', S('M-26-34H26L18-8H-18z'), 1], ['#13a3b8', S('M-18-8H18L0 46z'), 1]],
  corazon: [['#ff4d78', S('M0 44C-70-4-46-46-20-42-6-40 0-26 0-24 0-26 6-40 20-42 46-46 70-4 0 44z')], ['#ff9ab3', E(-22, -20, 9, 12, .6), 1]],
  sol: [['#ff9d1c', rutaEstrella(0, 0, 50, 36, 12)], ['#ffcf33', E(0, 0, 32), 1], ...carita(0, -2, 1.2)],
  nube: [['#f2f8ff', S('M-34 26a20 20 0 0 1-2-40 26 26 0 0 1 46-10 21 21 0 0 1 30 20 15 15 0 0 1-4 30z')], ['#d3e5fb', S('M-34 26a20 20 0 0 1-18-14q46 14 100-4a15 15 0 0 1-12 18z'), 1], ...carita(-2, 0)],
  arbol: [['#8a5230', R(-8, 6, 16, 44, 4)], ['#27a35b', S('M0-50C24-52 34-34 30-24 50-16 44 16 20 16H-20C-44 16-50-16-30-24-34-34-24-52 0-50z')], ['#43c478', E(-10, -28, 13, 9, -.4), 1], ['#ff5a4e', E(16, -12, 5), 1], ['#ff5a4e', E(-18, 2, 5), 1], ['#ff5a4e', E(6, -32, 5), 1]],
  casa: [['#fff0c9', R(-32, -10, 64, 60, 4)], ['#ff5a4e', S('M-46-6L0-48 46-6z')], ['#7a4a9e', R(-9, 16, 18, 34, 6), 1], ['#58c5ff', R(-27, 6, 14, 14, 3), 1], ['#58c5ff', R(14, 6, 14, 14, 3), 1]],
  flor: [['#24a35b', S('M-4 0H4V50H-4z')], ['#24a35b', E(14, 32, 13, 6, -.5)], ...[0, 1, 2, 3, 4, 5].map(i => ['#ff6fae', E(Math.cos(i * TAU / 6) * 22, -16 + Math.sin(i * TAU / 6) * 22, 13)]), ['#ffcf33', E(0, -16, 15), 1], ...carita(0, -18, .7)],
  mariposa: [['#a45cff', E(-24, -14, 23, 21, .5)], ['#a45cff', E(24, -14, 23, 21, -.5)], ['#ff8a3c', E(-18, 20, 16, 17)], ['#ff8a3c', E(18, 20, 16, 17)], ['#e2c6ff', E(-26, -15, 9), 1], ['#e2c6ff', E(26, -15, 9), 1], [NEGRO, R(-5, -30, 10, 60, 5), 1]],
  pez: [['#ff8a3c', S('M20 0L50-26 46 0 50 26z')], ['#ffa952', E(-6, 0, 40, 27)], ['#ff7424', S('M-8-26Q6-48 20-20z'), 1], ['#ffd9a8', S('M4-25Q16 0 4 25-6 28-10 26 4 0-8-27z'), 1], ['#fff', E(-26, -6, 8), 1], [NEGRO, E(-28, -6, 4), 1], [NEGRO, S('M-40 8q8 6 14 0-6 2-14 0z'), 1]],
  cohete: [['#ffb01f', S('M-12 30Q0 62 12 30z')], ['#2f8fff', S('M-18 4L-38 34-14 30zM18 4L38 34 14 30z')], ['#fff4dc', S('M0-52C30-26 26 14 14 34H-14C-26 14-30-26 0-52z')], ['#ff5a4e', S('M0-52Q17-38 21-20H-21Q-17-38 0-52z'), 1], ['#2a1a4a', E(0, -2, 12), 1], ['#7fe0ff', E(0, -2, 8.5), 1]],
  seta: [['#ffe9c4', S('M-15 0H15L20 46H-20z')], ['#ff5a4e', S('M-48 6C-46-60 46-60 48 6 20 16-20 16-48 6z')], ['#fff', E(-22, -16, 9), 1], ['#fff', E(12, -28, 10), 1], ['#fff', E(28, -4, 7), 1], ...carita(0, 24, .9)],
  arcoiris: [...[['#ff5a4e', 48], ['#ffc21a', 39], ['#1fb879', 30], ['#2f8fff', 21]].map(([k, r], i) => [k, S(`M${-r} 26A${r} ${r} 0 0 1 ${r} 26z`), i]), ['#fff', S('M-12 26A12 12 0 0 1 12 26z'), 1], ['#f2f8ff', E(-34, 28, 17, 11)], ['#f2f8ff', E(34, 28, 17, 11)]],
  palmera: [['#b0713c', S('M-6 50Q-10 0 4-26L12-22Q4 4 10 50z')], ...[[-28, -28, -.4], [30, -24, .5], [-18, -40, .5], [22, -42, -.5]].map(([x, y, r]) => ['#1fa866', E(x, y, 25, 9, r)]), ['#7a4a24', E(4, -20, 6), 1]],
  pino: [['#7a4a2c', R(-7, 28, 14, 22, 3)], ['#1c8a72', S('M0-50L22-18H12L32 8H20L40 34H-40L-20 8H-32L-12-18H-22z')], ['#fff', S('M0-50L15-28Q6-22 0-29-6-22-15-28z'), 1]],
  farola: [['#6a55c9', R(-5, -30, 10, 80, 4)], ['#ffe066', E(0, -34, 16)], ['#fff7cf', E(-4, -38, 5), 1]],
  piruleta: [['#fff4dc', R(-4, 0, 8, 50, 4)], ['#ff6fae', E(0, -18, 30)], ['#fff', S('M0-18Q-6-40 14-44A30 30 0 0 1 28-10Q14-4 0-18zM0-18Q6 4-14 8A30 30 0 0 1-28-26Q-14-32 0-18z'), 1]],
  cristal: [['#7c6bff', S('M-14 50L-34 10-18-20 2 14 4 50z')], ['#b79cff', S('M-6 50L-10-24 8-50 26-18 18 50z')], ['#e3d6ff', S('M8-50L-10-24 4-16z'), 1]],
  cono: [['#ff7424', S('M-9-46H9L26 36H-26z')], ['#ff7424', R(-40, 34, 80, 14, 5)], ['#fff', S('M-15-18H15L20 4H-20z'), 1]],
  rayo: [['#ffc21a', S('M12-50L-30 8H-4L-14 50 32-12H6z')]],
  copa: [['#e79a00', S('M-30-36H-48Q-46 2-14 6L-14-6Q-32-8-34-24H-30zM30-36H48Q46 2 14 6L14-6Q32-8 34-24H30z')], ['#ffc21a', S('M-32-44H32Q34 12 6 18V32H22V46H-22V32H-6V18Q-34 12-32-44z')], ['#ffe58a', R(-20, -36, 9, 34, 4), 1]],
  escudo: [['#2f8fff', S('M0-46Q22-32 42-34 44 24 0 48-44 24-42-34-22-32 0-46z')], ['#9fd2ff', S('M0-32V34Q-32 14-30-24-14-24 0-32z'), 1]],
  triple: [['#ff6fae', E(-26, 12, 18)], ['#ffc21a', E(0, -18, 18)], ['#1fb879', E(26, 12, 18)]],
  varita: [['#7a4a9e', S('M-44 38L-36 46 10 0 2-8z')], ['#ffc21a', rutaEstrella(16, -16, 32, 16)]],
  goma: [['#ff8fb5', S('M-40 14L6-34Q12-40 18-34L38-14Q44-8 38-2L-6 40H-20L-40 22Q-44 18-40 14z')], ['#fff4dc', S('M-40 14L-18-9 14 21-6 40H-20L-40 22Q-44 18-40 14z'), 1]],
  volver: [['#2f8fff', S('M-44-8L-10-40V-22C30-24 46 0 40 38 30 14 14 6-10 8V26z')]],
  papelera: [['#8b7bb0', R(-28, -20, 56, 66, 8)], ['#6a55a0', R(-38, -34, 76, 14, 5)], ['#6a55a0', R(-12, -46, 24, 14, 4)], ['#c9bfe2', R(-16, -8, 7, 42, 3), 1], ['#c9bfe2', R(9, -8, 7, 42, 3), 1]],
  guardar: [['#1fb879', R(-42, 14, 84, 32, 8)], ['#1fb879', S('M-12-46H12V-14H30L0 20-30-14H-12z')], ['#fff', R(-24, 28, 48, 7, 3), 1]],
  fondo: [['#58c5ff', R(-46, -36, 92, 72, 8)], ['#ffc21a', E(22, -14, 11), 1], ['#1fb879', S('M-46 36V16L-18-14 6 14 20 0 46 24V28Q46 36 38 36z'), 1]],
  casita: [['#ffc21a', S('M-44 0L0-42 44 0H32V42H-32V0z')], ['#fff4dc', R(-10, 12, 20, 30, 4), 1]],
  otra: [['#ffc21a', S('M34-40V-8H2L14-19A24 24 0 1 0 24 8H42A42 42 0 1 1 26-31z')]],
  seguir: [['#ff5a4e', S('M-26-40Q-26-48-18-43L38-6Q44 0 38 6L-18 43Q-26 48-26 40z')]],
  juntos: [['#ff4d78', S('M0 44C-70-4-46-46-20-42-6-40 0-26 0-24 0-26 6-40 20-42 46-46 70-4 0 44z')], ['#fff', rutaEstrella(0, -4, 20, 10), 1]],
  mosaico: [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => [['#ff5a4e', '#ffc21a', '#1fb879', '#ffc21a', '#2f8fff', '#ff5a4e', '#1fb879', '#ff5a4e', '#ffc21a'][i], R(-45 + (i % 3) * 31, -45 + Math.floor(i / 3) * 31, 28, 28, 5)]),
  pincel: [['#b0713c', S('M44-46L50-40 6 14-6 2z')], ['#c7bddb', S('M-6 2L6 14-4 24-16 12z')], ['#ff5a4e', S('M-16 12L-4 24Q-14 48-46 44-30 36-30 24-28 12-16 12z')]]
};
Object.assign(ICONOS, {
  bicho: [['#9b5cff', S('M-42 40C-50-60 50-60 42 40 32 52 24 36 14 46 4 54-4 54-14 46-24 36-32 52-42 40z')], ...carita(0, -8, 1.5)],
  bota: [['#ff5a4e', S('M-26-44H8V-2Q38 2 44 28H-26z')], ['#fff4dc', R(-32, -48, 46, 14, 6)], [NEGRO, R(-30, 26, 78, 14, 6)]],
  volante: [[NEGRO, E(0, 0, 46)], [CREMA, E(0, 0, 33), 1], [NEGRO, S('M-36-8H36V8H9L7 36H-7L-9 8H-36z'), 1], [CORAL, E(0, 0, 11), 1]],
  matraz: [['#bdeeff', S('M-14-46H14V-14L42 34Q46 48 30 48H-30Q-46 48-42 34L-14-14z')], ['#1fb879', S('M-27 9H27L42 34Q46 48 30 48H-30Q-46 48-42 34z'), 1], ['#fff', R(-20, -50, 40, 11, 5)], ['#b6f7d3', E(-10, 28, 7), 1], ['#b6f7d3', E(12, 36, 5), 1], ['#b6f7d3', E(8, 18, 4), 1]],
  altavoz: [['#2f8fff', S('M-46-14H-26L4-40V40L-26 14H-46z')], ['#2f8fff', S('M14-20Q32 0 14 20L22 27Q46 0 22-27z')]],
  raiz: [['#43c478', S('M-4-50H4V-18H-4z')], ['#43c478', E(-15, -40, 14, 7, .5)], ['#43c478', E(15, -40, 14, 7, -.5)], ['#c98448', S('M-8-20H8Q8 4 6 10L30 26 26 32 5 20 4 50H-4L-5 20-26 32-30 26-6 10Q-8 4-8-20z')]],
  tallo: [['#ff6fae', E(-12, -38, 11)], ['#ff6fae', E(12, -38, 11)], ['#ffcf33', E(0, -36, 9), 1], ['#1f9a52', S('M-8-28H8V50H-8z')], ['#43c478', E(-22, 4, 17, 8, .5)], ['#43c478', E(22, 18, 17, 8, -.5)]],
  semilla: [['#a0673c', S('M0-46Q34-8 28 18 20 46 0 46-20 46-28 18-34-8 0-46z')], ['#c98f5e', E(-9, 10, 6, 17, .2), 1]],
  estomago: [['#ff8f9f', S('M-20-50H-4Q-4-30 6-26 46-34 44 8 38 48-8 44-30 42-42 50L-48 36Q-34 24-20 26-26 4-22-18-18-30-20-50z')], ['#ffc0c9', S('M14-14Q34-12 32 8 28 24 14 28 26 10 14-14z'), 1]],
  diana: [['#ff5a4e', E(0, 0, 46)], ['#fff', E(0, 0, 34), 1], ['#ff5a4e', E(0, 0, 22), 1], ['#ffc21a', E(0, 0, 10), 1]],
  ojo: [['#fff', S('M-50 0Q0-56 50 0 0 56-50 0z')], ['#2f8fff', E(0, 0, 22), 1], [NEGRO, E(0, 0, 11), 1], ['#fff', E(6, -7, 5), 1]],
  pincho: [['#8b5fd6', S('M-44 50L-30 2-18 50zM-22 50L0-18 22 50zM18 50L30 2 44 50z')], ['#c6a8ff', S('M-8 26L0-18 2 26z'), 1]]
});
const cache = {};
function sprite(clave, fn) {
  if (cache[clave]) return cache[clave];
  const s = document.createElement('canvas'); s.width = s.height = 320;
  const c = s.getContext('2d'); c.translate(160, 160); c.scale(2.4, 2.4); fn(c); // caja útil: ±66
  return cache[clave] = s;
}
const spriteIcono = n => sprite(n, c => pegatina(c, ICONOS[n]));
const K_SP = 320 / 2.4 / 100;
// tam = tamaño de la caja de 100 unidades en píxeles
function pintaSprite(c, s, x, y, tam, rot = 0, sx = 1, sy = 1) {
  const l = tam * K_SP;
  if (!rot && sx === 1 && sy === 1) { c.drawImage(s, x - l / 2, y - l / 2, l, l); return; }
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); c.drawImage(s, -l / 2, -l / 2, l, l); c.restore();
}
const icono = (c, n, x, y, tam, rot, sx, sy) => pintaSprite(c, spriteIcono(n), x, y, tam, rot, sx, sy);

// Dibujo de una palabra: icono propio o emoji convertido en pegatina con borde blanco
function spriteEmoji(e) {
  if (cache['e' + e]) return cache['e' + e];
  const base = document.createElement('canvas'); base.width = base.height = 320; const b = base.getContext('2d');
  b.font = '200px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; b.textAlign = 'center'; b.textBaseline = 'middle'; b.fillStyle = TINTA; b.fillText(e, 160, 172);
  const sil = document.createElement('canvas'); sil.width = sil.height = 320; const k = sil.getContext('2d'); k.drawImage(base, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#fff'; k.fillRect(0, 0, 320, 320);
  return sprite('e' + e, c => { c.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 24; i++) c.drawImage(sil, Math.cos(i * TAU / 24) * 11, Math.sin(i * TAU / 24) * 11); c.drawImage(base, 0, 0); });
}
const dibujoPalabra = (c, d, x, y, tam, rot) => pintaSprite(c, ICONOS[d] ? spriteIcono(d) : spriteEmoji(d), x, y, tam, rot);

// ---------- Personajes ----------
const PERSONAJES = [
  { n: 'Gato', c: '#ff9838', d: '#e0701a', b: '#fff0d4' },
  { n: 'Rana', c: '#46c44f', d: '#2a9a3b', b: '#e2f7a8' },
  { n: 'Conejo', c: '#ff9cc4', d: '#e8699f', b: '#fff2f7' },
  { n: 'Oso', c: '#a56a3f', d: '#7d4b28', b: '#f3d3a4' },
  { n: 'Dino', c: '#1fb5b0', d: '#ffb01f', b: '#d2f7e4' },
  { n: 'Pingüino', c: '#4557b8', d: '#ff9d1c', b: '#ffffff' },
  { n: 'Esqueleto' }, { n: 'Caca' }, { n: 'Creeper' }, { n: 'Macarrón' }
];
const DETRAS = [
  [['#e0701a', S('M22-22Q52-18 46-46 40-52 38-44 40-30 22-32z')], ['#ff9838', S('M-34-72L-31-108-6-92zM34-72L31-108 6-92z')], ['#ffd0d8', S('M-28-84L-27-100-14-91zM28-84L27-100 14-91z'), 1]],
  [['#46c44f', E(-19, -95, 14)], ['#46c44f', E(19, -95, 14)]],
  [['#ff9cc4', E(-15, -110, 10, 28, -.15)], ['#ff9cc4', E(15, -110, 10, 28, .15)], ['#ffd6e6', E(-15, -110, 5, 20, -.15), 1], ['#ffd6e6', E(15, -110, 5, 20, .15), 1]],
  [['#a56a3f', E(-27, -92, 13)], ['#a56a3f', E(27, -92, 13)], ['#f3b98a', E(-27, -92, 7), 1], ['#f3b98a', E(27, -92, 7), 1]],
  [['#1fb5b0', S('M-14-30Q-50-30-52-6-36-2-14-12z')], ['#ffb01f', S('M-34-88L-16-112-6-96 8-116 14-94 32-104 30-82z')]],
  [['#4557b8', S('M-6-92Q-8-112 6-114 0-104 8-92z')], ['#4557b8', E(-28, -34, 9, 20, .5)], ['#4557b8', E(28, -34, 9, 20, -.5)]]
];
const CABEZA = E(0, -68, 37, 31), CUERPO = E(0, -28, 26, 26), BARRIGA = E(2, -25, 17, 18), CARA_P = S('M4-60C-20-96-34-62-22-50-10-40 22-40 30-50 40-66 24-92 4-60z');
// Personajes con forma propia. cuerpo(): piezas que no salen cuando solo se ve la cabeza;
// cara: [x, y, separación de ojos]; delante(): complementos que van por encima de todo.
const HUESO = '#fbf8ff', brazos = (col, x, y, p, f) => [[col, E(-x, y - (f ? 12 : 0) + p * .3, 6, 11, f ? -.8 : .4)], [col, E(x, y - (f ? 12 : 0) - p * .3, 6, 11, f ? .8 : -.4)]];
const pies = (col, p, x = 13) => [[col, E(-x + p, -5 - Math.max(0, p) * .5, 12, 7)], [col, E(x - p, -5 - Math.max(0, -p) * .5, 12, 7)]];
const cuadros = (col, l) => l.map(([x, y, t]) => [col, R(x, y, t, t, 1), 1]);
const ESPECIALES = {
  6: { // esqueleto con lacito
    borde: '#6a55c9', cara: [2, -70, 15], mejilla: 'rgba(255,111,174,.55)',
    cuerpo: (p, f) => [...pies(HUESO, p, 12), [HUESO, R(-4.5, -44, 9, 34, 4)], ...brazos(HUESO, 25, -32, p, f), [HUESO, R(-21, -43, 42, 8, 4)], [HUESO, R(-18, -32, 36, 8, 4)], [HUESO, E(0, -14, 16, 7)]],
    cabeza: [[HUESO, E(0, -73, 37, 30)], [HUESO, R(-20, -58, 42, 18, 8)]],
    delante: () => [['#ff4d78', S('M-22-98L-44-110Q-48-98-42-86zM-22-98L-2-112Q4-100-2-88z')], ['#ff9ab3', E(-22, -98, 6)]]
  },
  7: { // caca con sombrero de copa
    borde: '#fff', cara: [3, -56, 14], mejilla: 'rgba(255,120,130,.6)',
    cuerpo: (p, f) => [...pies('#6b3f22', p, 16), ...brazos('#8f5a33', 40, -26, p, f), ['#8f5a33', E(0, -22, 42, 17)]],
    cabeza: [['#a0673c', E(0, -50, 35, 21)], ['#b0764a', E(0, -76, 24, 15)], ['#c48a5c', E(-10, -81, 8, 4, -.3), 1]],
    delante: () => [['#3b2a75', R(-15, -124, 32, 34, 4)], ['#ff5a4e', R(-15, -101, 32, 9, 1), 1], ['#3b2a75', R(-27, -93, 56, 8, 4)]]
  },
  8: { // creeper con paraguas
    borde: '#fff', cara: [0, -70, 15], cuadrado: true,
    cuerpo: (p, f) => [...(f === null ? [] : [['#ff4d78', S('M-10-104Q-6-140 34-142 74-140 78-104 67-112 56-104 45-112 34-104 23-112 12-104 1-112-10-104z')], ['#ffc21a', S('M12-104Q14-134 34-142 54-134 56-104 45-112 34-104 23-112 12-104z'), 1]]),
      ['#2f9e3f', R(-24 + p * .6, -14, 20, 14, 3)], ['#2f9e3f', R(4 - p * .6, -14, 20, 14, 3)], ['#4cc552', R(-18, -44, 36, 34, 3)], ...cuadros('#7be07a', [[-14, -30, 8], [4, -22, 8]]), ...cuadros('#36a845', [[6, -36, 7], [-8, -20, 6]])],
    cabeza: [['#4cc552', R(-33, -96, 66, 56, 5)], ...cuadros('#7be07a', [[-29, -92, 10], [12, -92, 8], [22, -56, 8], [-6, -88, 6]]), ...cuadros('#36a845', [[-30, -54, 8], [22, -84, 8], [2, -94, 7]])],
    delante: sola => sola ? [] : [['#7a4a2c', R(32, -108, 5, 84, 2)], ['#7a4a2c', S('M32-26H37Q37-16 44-18L46-13Q32-8 32-26z')], ['#4cc552', R(24, -46, 18, 13, 3)]]
  },
  9: { // macarrón con bolso
    borde: '#fff', cara: [2, -66, 13], mejilla: 'rgba(255,90,90,.45)',
    cuerpo: (p, f) => [...pies('#e39a1c', p, 12), ...brazos('#ffc94a', 31, -36, p, f), ['#ffc94a', S('M-27-48H27Q28-24 24-8H-24Q-28-24-27-48z')], ['#eda92b', S('M-16-46h4v36h-4zM-2-46h4v36h-4zM12-46h4v36h-4z'), 1]],
    cabeza: [['#ffc94a', S('M-24-102L26-108Q29-70 27-42H-27Q-29-72-24-102z')], ['#eda92b', S('M-17-100h4v14h-4zM-1-102h4v15h-4zM15-103h4v14h-4z'), 1], ['#ffe08a', E(1, -105, 26, 9, -.12)], ['#b9711a', E(1, -105, 17, 5, -.12), 1]],
    delante: sola => sola ? [] : [['#c2306a', S('M22-28Q36-62 50-28L45-28Q36-50 27-28z')], ['#ff5c9a', R(18, -30, 36, 25, 7)], ['#ff8fbb', R(18, -30, 36, 10, 5), 1], ['#ffc21a', E(36, -20, 4), 1]]
  }
};
function especial(c, X, T, paso, o) {
  // El paraguas no cabe en el kart: se guarda (null) cuando se ve de espaldas
  pegatina(c, [...(o.cabeza ? [] : X.cuerpo(paso, o.espalda ? null : !!o.feliz)), ...X.cabeza], o.borde ?? 4, X.borde);
  const [x, y, sep] = X.cara;
  if (!o.espalda) {
    const cierra = T % 3.4 < .12, hueso = X.borde !== '#fff'; c.lineCap = 'round'; c.strokeStyle = NEGRO; c.lineWidth = 3.5;
    for (const d of [-1, 1]) {
      const ex = x + sep * d; c.beginPath();
      if (o.ay) { c.moveTo(ex - 5, y - 5); c.lineTo(ex + 5, y + 5); c.moveTo(ex + 5, y - 5); c.lineTo(ex - 5, y + 5); c.stroke(); }
      else if (o.feliz || cierra) { c.arc(ex, y + 3, 7, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
      else {
        c.fillStyle = NEGRO; if (X.cuadrado) c.rect(ex - 8, y - 9, 16, 16); else c.ellipse(ex, y, hueso ? 10 : 6, hueso ? 12 : 8, 0, 0, TAU); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); if (X.cuadrado) c.rect(ex, y - 7, 5, 5); else c.arc(ex + 2.5, y - 3.5, hueso ? 3.6 : 2.6, 0, TAU); c.fill();
      }
    }
    if (X.mejilla) { c.fillStyle = X.mejilla; c.beginPath(); c.ellipse(x - sep - 10, y + 13, 6, 4, 0, 0, TAU); c.ellipse(x + sep + 10, y + 13, 6, 4, 0, 0, TAU); c.fill(); }
    c.fillStyle = NEGRO;
    if (X.cuadrado) { if (o.feliz) { c.fillRect(-13, y + 10, 6, 7); c.fillRect(7, y + 10, 6, 7); c.fillRect(-9, y + 15, 18, 8); } else { c.fillRect(-5, y + 8, 10, 9); c.fillRect(-10, y + 13, 20, 7); c.fillRect(-10, y + 18, 6, 6); c.fillRect(4, y + 18, 6, 6); } }
    else {
      if (hueso) { c.beginPath(); c.moveTo(x, y + 8); c.lineTo(x - 4, y + 14); c.lineTo(x + 4, y + 14); c.fill(); }
      const by = y + (hueso ? 18 : 10); c.beginPath(); if (o.feliz) { c.arc(x, by, 7, 0, Math.PI); c.fill(); } else { c.lineWidth = 2.8; c.arc(x, by - 1, 6, .3, Math.PI - .3); c.stroke(); }
    }
  }
  const d = X.delante(o.cabeza || o.espalda); if (d.length) pegatina(c, d, (o.borde ?? 4) * .6, X.borde);
}
// Los pies quedan en (x, y); s = altura aproximada.
function personaje(c, k, x, y, s, o = {}) {
  const P = PERSONAJES[k], z = s / 100, T = o.t ?? G.t;
  c.save(); c.translate(x, y);
  if (o.rot) { c.translate(0, -s / 2); c.rotate(o.rot); c.translate(0, s / 2); }
  c.scale((o.mira || 1) * z * (o.sx || 1), z * (o.sy || 1));
  const paso = o.corre ? Math.sin(T * 16) * 12 : 0;
  if (ESPECIALES[k]) { especial(c, ESPECIALES[k], T + k * 1.3, paso, o); c.restore(); return; }
  const partes = [...DETRAS[k]];
  if (!o.cabeza) {
    const pie = k === 5 || k === 4 ? P.d : k === 3 ? P.d : P.c;
    partes.push([pie, E(-13 + paso, -5 - Math.max(0, paso) * .5, 12, 8)], [pie, E(13 - paso, -5 - Math.max(0, -paso) * .5, 12, 8)], [P.c, CUERPO]);
    if (!o.espalda) partes.push([P.b, BARRIGA, 1]);
    if (k !== 5) partes.push([P.c, E(-25, -34 - (o.feliz ? 14 : 0) + paso * .3, 7, 11, o.feliz ? -.7 : .4)], [P.c, E(25, -34 - (o.feliz ? 14 : 0) - paso * .3, 7, 11, o.feliz ? .7 : -.4)]);
  }
  partes.push([P.c, CABEZA]);
  if (!o.espalda) {
    if (k === 5) partes.push([P.b, CARA_P, 1]);
    else partes.push([P.b, E(5, -57, 19, 13), 1]);
  }
  pegatina(c, partes, o.borde ?? 4);
  if (!o.espalda) {
    const cierra = (T + k * 1.3) % 3.4 < .12, ey = k === 1 ? -96 : -72, sep = k === 1 ? 19 : 14, ox = k === 1 ? 2 : 5;
    if (k === 1) { c.fillStyle = '#fff'; c.beginPath(); c.arc(-19, -96, 9, 0, TAU); c.arc(19, -96, 9, 0, TAU); c.fill(); }
    c.fillStyle = NEGRO; c.strokeStyle = NEGRO; c.lineWidth = 3.5; c.lineCap = 'round';
    for (const d of [-1, 1]) {
      const ex = ox + sep * d;
      if (o.ay) { c.beginPath(); c.moveTo(ex - 5, ey - 5); c.lineTo(ex + 5, ey + 5); c.moveTo(ex + 5, ey - 5); c.lineTo(ex - 5, ey + 5); c.stroke(); }
      else if (o.feliz || cierra) { c.beginPath(); c.arc(ex, ey + 3, 6, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
      else { c.fillStyle = NEGRO; c.beginPath(); c.ellipse(ex, ey, 5, 7, 0, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(ex + 1.6, ey - 2.6, 2, 0, TAU); c.fill(); }
    }
    c.fillStyle = 'rgba(255,90,110,.45)'; c.beginPath(); c.ellipse(-19, -58, 6, 4, 0, 0, TAU); c.ellipse(29, -58, 6, 4, 0, 0, TAU); c.fill();
    if (k === 5) { c.fillStyle = '#ff9d1c'; c.fill(S('M-4-64H14L5-52z')); }
    else {
      c.fillStyle = k === 1 || k === 4 ? NEGRO : '#7d2f3c'; c.beginPath(); c.ellipse(5, -62, k === 1 || k === 4 ? 1.5 : 4.5, k === 1 || k === 4 ? 1.5 : 3, 0, 0, TAU); c.fill();
      c.beginPath(); if (o.feliz) { c.arc(5, -57, 7, 0, Math.PI); c.fill(); } else { c.lineWidth = 2.6; c.arc(5, -58, 6, .3, Math.PI - .3); c.stroke(); }
    }
  }
  c.restore();
}
// Nombre elegido o, si no hay, el del personaje. LITERAL marca lo que no se debe traducir.
const nombreDe = j => j.nombre ? LITERAL + j.nombre : PERSONAJES[j.k].n;
const cabeza = (c, k, x, y, s, o) => personaje(c, k, x, y + s * .75, s, { cabeza: true, ...o });

function kart(c, k, color) { // visto por detrás, base en y=50
  c.save(); c.translate(0, 26); c.scale(.62, .62); personaje(c, k, 0, 14, 100, { espalda: true, t: 1 }); c.restore();
  pegatina(c, [[NEGRO, R(-48, 18, 20, 32, 7)], [NEGRO, R(28, 18, 20, 32, 7)], [color, S('M-32 12H32L38 40H-38z')], ['#fff4dc', R(-36, 2, 72, 9, 4)], [NEGRO, R(-22, 24, 44, 10, 4), 1], ['#ffc21a', E(-29, 22, 4), 1], ['#ffc21a', E(29, 22, 4), 1], ['#b9b0cf', E(-12, 41, 5), 1], ['#b9b0cf', E(12, 41, 5), 1]], 4);
}
const spriteKart = (k, color) => sprite('kart' + k + color, c => kart(c, k, color));

function nave(c, k, x, y, s, color, inc = 0) {
  c.save(); c.translate(x, y); c.rotate(inc); c.scale(s / 100, s / 100);
  const f = 14 + Math.sin(G.t * 40) * 6;
  c.fillStyle = '#ffc21a'; c.beginPath(); c.moveTo(-16, 32); c.lineTo(0, 34 + f * 1.6); c.lineTo(16, 32); c.fill();
  pegatina(c, [[color, S('M-20 0L-56 30-50 40-14 34zM20 0L56 30 50 40 14 34z')], ['#fff4dc', S('M0-56C34-30 32 18 18 36H-18C-32 18-34-30 0-56z')], [color, S('M-20 22H20L18 36H-18z'), 1]], 4);
  c.fillStyle = '#8fe3ff'; c.beginPath(); c.arc(0, -10, 21, 0, TAU); c.fill();
  cabeza(c, k, 0, -8, 32, { borde: 0 });
  c.strokeStyle = TINTA; c.lineWidth = 3; c.beginPath(); c.arc(0, -10, 21, 0, TAU); c.stroke();
  c.restore();
}

// Monstruitos: 0 babosa, 1 murciélago, 2 cornudo, 3 jefe
const COLMON = ['#9b5cff', '#ff5a8a', '#17b897', '#ff7424'];
function monstruo(c, tipo, x, y, s, o = {}) {
  const T = o.t ?? G.t, col = o.color || COLMON[tipo], a = Math.sin(T * 6) * .06;
  c.save(); c.translate(x, y); c.scale(s / 100 * (1 + a) * (o.sx || 1), s / 100 * (1 - a) * (o.sy || 1));
  const p = [];
  if (tipo === 1) { const v = Math.sin(T * 14) * 16; p.push([col, S(`M-20 0Q-50 ${-34 - v}-66 ${-4 - v}-52 ${-4 - v}-46 14-34 6-20 16z`)], [col, S(`M20 0Q50 ${-34 - v} 66 ${-4 - v} 52 ${-4 - v} 46 14 34 6 20 16z`)]); }
  if (tipo >= 2) p.push(['#fff4dc', S('M-30-26Q-46-40-36-56-26-44-14-38zM30-26Q46-40 36-56 26-44 14-38z')]);
  p.push([col, S('M-42 40C-50-60 50-60 42 40 32 52 24 36 14 46 4 54-4 54-14 46-24 36-32 52-42 40z')], ['rgba(255,255,255,.22)', E(-18, -20, 9, 13, .5), 1]);
  pegatina(c, p, 4);
  const ojos = tipo === 2 ? [0] : tipo === 3 ? [-22, 0, 22] : [-13, 13], ro = tipo === 2 ? 17 : tipo === 3 ? 10 : 10;
  for (const e of ojos) {
    c.fillStyle = '#fff'; c.beginPath(); c.arc(e, -10, ro, 0, TAU); c.fill(); c.fillStyle = NEGRO; c.strokeStyle = NEGRO; c.lineWidth = 4; c.lineCap = 'round';
    if (o.feliz) { c.beginPath(); c.arc(e, -6, ro * .55, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    else { c.beginPath(); c.arc(e + (o.mx || 0) * 3, -7, ro * .5, 0, TAU); c.fill(); }
  }
  c.lineWidth = 4; c.strokeStyle = NEGRO; c.beginPath();
  if (o.feliz) c.arc(0, 12, 10, .2, Math.PI - .2); else c.arc(0, 26, 10, Math.PI * 1.2, Math.PI * 1.8);
  c.stroke(); c.restore();
}
function burbuja(c, x, y, r, color = '#bff0ff') {
  c.save(); c.globalAlpha *= .35; c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.restore();
  c.strokeStyle = color; c.lineWidth = Math.max(2, r * .1); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
  c.strokeStyle = '#fff'; c.beginPath(); c.arc(x, y, r * .7, Math.PI * 1.1, Math.PI * 1.45); c.stroke();
}
// Colinas de papel en capas, con desplazamiento
function colinas(c, base, alto, color, off, largo = 420) {
  c.fillStyle = color; c.beginPath(); c.moveTo(0, H);
  for (let x = 0; x <= W; x += 20) { const u = (x + off) / largo; c.lineTo(x, base - (Math.sin(u * TAU) * .5 + Math.sin(u * 2.3 * TAU + 1) * .25 + .5) * alto); }
  c.lineTo(W, H); c.fill();
}
function cielo(c, a, b, w = W, h = H) { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, w, h); }
function tecla(c, s, x, y, t = 56, w = t, color = '#fff') {
  caja(c, x - w / 2, y - t / 2, w, t, color, 12, 6, '#9d8fc0'); texto(c, s, x, y + 1, t * .46, TINTA);
}
// Marcador con cara, icono y número
function marcador(c, j, x, y, ic, n, der) {
  const w = 190; if (der) x -= w;
  caja(c, x, y, w, 58, COLOR_J[j.i], 29, 5);
  cabeza(c, j.k, x + 34, y + 28, 50); icono(c, ic, x + 88, y + 29, 40); texto(c, n, x + 142, y + 31, 34);
  if (j.nombre) texto(c, nombreDe(j), x + w / 2, y + 75, 23, '#fff', 'center', TINTA);
  if (j.pod !== undefined) insignia(c, j, der ? x - 40 : x + w + 40, y + 29, der ? -1 : 1);
}
