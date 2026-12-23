'use strict';
// Poder especial de cada personaje (uno por personaje, con su versión en cada juego)
// y ayuda para remontar en los duelos. Lo que hace cada poder está en el archivo de su juego.
const PODERES = [
  { n: 'Salto felino', plataformas: 'salto altísimo', carreras: 'salta por encima de todo', espacio: '7 pompas que persiguen', taller: 'pinta en diagonal', ciencias: 'corre como un rayo' },
  { n: 'Lengua larga', plataformas: 'atrapa estrellas de lejos', carreras: 'se engancha al de delante', espacio: 'lengüetazo hacia arriba', taller: 'pinta 4 casillas cercanas', ciencias: 'responde desde lejos' },
  { n: 'Saltitos', plataformas: 'salta también en el aire', carreras: 'tres saltos con turbo', espacio: 'más rápido y más pompas', taller: 'pinta 4 casillas saltando', ciencias: 'corre a saltos' },
  { n: 'Gran rugido', plataformas: 'asusta a los monstruos', carreras: 'frena a los de delante', espacio: 'empuja a los monstruos', taller: 'pinta un bloque', ciencias: 'espanta una respuesta falsa' },
  { n: 'Dino furia', plataformas: 'embiste y vuela recto', carreras: 'se vuelve gigante', espacio: 'pompa gigante', taller: 'pinta una columna', ciencias: 'puntos dobles' },
  { n: 'Hielo', plataformas: 'congela a los monstruos', carreras: 'patina muy rápido', espacio: 'congela a los monstruos', taller: 'pinta una fila', ciencias: 'congela una respuesta falsa' },
  { n: 'Fantasma', plataformas: 'flota y nadie le toca', carreras: 'atraviesa todo', espacio: 'nadie le toca', taller: 'pinta 4 casillas ocultas', ciencias: 'si fallas, no pasa nada' },
  { n: 'Peste', plataformas: 'nube que espanta monstruos', carreras: 'deja cacas en la pista', espacio: 'bomba apestosa', taller: 'pinta una cruz', ciencias: 'atufa una respuesta falsa' },
  { n: '¡Bum!', plataformas: 'explota y baja en paraguas', carreras: 'explosión de confeti', espacio: 'gran explosión', taller: 'pinta una equis', ciencias: 'explota una respuesta falsa' },
  { n: 'Bolso mágico', plataformas: 'atrae las estrellas', carreras: 'imán de estrellas dobles', espacio: 'saca premios del bolso', taller: 'pinta 4 del mismo color', ciencias: 'saca una pista del bolso' }
];
Object.assign(ICONOS, {
  p0: [['#ff9838', S('M-34-40Q-12-14-18 42-40 10-34-40zM-6-46Q18-14 10 46-14 10-6-46zM22-40Q46-10 36 36 14 8 22-40z')]],
  p1: [['#46c44f', E(-22, 24, 24, 20)], ['#ff6f9c', S('M-20 14Q10 8 14-20A17 17 0 1 1 34-14Q32 26-18 32z')], ['#ffc21a', rutaEstrella(26, -28, 13, 6), 1]],
  p2: [['#ff9cc4', S('M-46 30Q-34-10-20 30H-28Q-34 12-40 30zM-22 30Q-6-34 10 30H2Q-6-12-14 30z')], ['#ff9cc4', S('M8 30Q24-20 36-22L30-38 48-30 44-12 38-16Q24 0 16 30z')]],
  p3: [['#a56a3f', E(-22, 0, 22, 26)], ['#ffc21a', S('M6-22Q20 0 6 22L13 27Q32 0 13-27zM22-34Q44 0 22 34L30 40Q58 0 30-40z')], ['#7d2f3c', E(-14, 4, 11, 14), 1]],
  p4: [['#1fb5b0', S('M-46 26Q-40-30 8-30L4-46 48-14 8 18 8 2Q-16 2-18 26z')], ['#ffb01f', S('M-46 36H-14V46H-46zM-4 28H16V38H-4z')]],
  p5: [0, 1, 2].map(i => ['#6fd3ff', (() => { const p = new Path2D(); p.addPath(S('M-6-46H6V46H-6zM-18-38L-12-44 0-32 12-44 18-38 0-20zM-18 38L-12 44 0 32 12 44 18 38 0 20z'), new DOMMatrix().rotate(i * 60)); return p; })()]),
  p6: [['#cfc3ff', S('M-34 44V-6C-34-60 34-60 34-6V44L22 32 11 44 0 32-11 44-22 32z')], [NEGRO, E(-12, -10, 6, 8), 1], [NEGRO, E(12, -10, 6, 8), 1], [NEGRO, E(0, 10, 5, 6), 1]],
  p7: [['#a0673c', E(0, 28, 42, 16)], ['#a0673c', E(0, 6, 31, 15)], ['#b0764a', S('M-20-8Q-14-30 6-46 2-34 14-26 26-14 20-4 0 6-20-8z')], ...carita(0, 10, .9)],
  p8: [['#ff7424', rutaEstrella(0, 0, 50, 30, 9)], ['#ffc21a', rutaEstrella(0, 0, 34, 20, 9), 1], ['#fff', rutaEstrella(0, 0, 17, 10, 9), 1]],
  p9: [['#c2306a', S('M-24-8Q0-66 24-8H15Q0-46-15-8z')], ['#ff5c9a', R(-38, -12, 76, 54, 13)], ['#ff8fbb', R(-38, -12, 76, 19, 9), 1], ['#ffc21a', rutaEstrella(0, 14, 16, 8), 1]]
});
const TECLA_PODER = ['E', 'P'];

const suma = (p, k, n = 1) => { if (p.st) p.st[k] = (p.st[k] || 0) + n; }; // estadísticas para las insignias
const Poder = {
  prepara(J, inicio = .35) { for (const p of J) { p.st = {}; p.pod = inicio; p.usa = 0; p.ef = null; p.eft = 0; p.remonta = false; } },
  // Carga el poder y devuelve true cuando se lanza. auto: con ayuda mágica se lanza solo.
  mover(p, dt, pulsa, auto = false, seg = 13) {
    p.usa = Math.max(0, p.usa - dt); if (p.ef && (p.eft -= dt) <= 0) { p.ef = null; p.eft = 0; }
    if (!p.ef) p.pod = Math.min(1, p.pod + dt / seg * (p.remonta ? 2 : 1));
    if (p.pod < 1 || !(pulsa || (auto && p.ayuda))) return false;
    p.pod = 0; p.usa = 1.3; suma(p, 'poder'); Sonido.fx('poder'); return true;
  },
  efecto(p, n, seg) { p.ef = n; p.eft = seg; },
  // Duelos: quien va perdiendo por "alto" o más recibe ayuda hasta quedar a "bajo" o menos.
  remontada(J, valores, alto, bajo) {
    if (J.length !== 2) return;
    J.forEach((p, i) => {
      const d = valores[1 - i] - valores[i];
      if (!p.remonta && d >= alto) { p.remonta = true; Sonido.fx('gema'); Sonido.di('¡A remontar!'); } else if (p.remonta && d <= bajo) p.remonta = false;
    });
  }
};
// Insignia con la carga del poder. lado: hacia dónde se escribe el texto (1 derecha, -1 izquierda)
function insignia(c, p, x, y, lado = 1, r = 28) {
  const listo = p.pod >= 1;
  c.fillStyle = p.ef ? VERDE : listo ? COLOR_J[p.i] : 'rgba(42,26,74,.6)'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
  c.globalAlpha = listo || p.ef ? 1 : .55; icono(c, 'p' + p.k, x, y, r * 1.45, listo ? Math.sin(G.t * 9) * .15 : 0); c.globalAlpha = 1;
  c.lineWidth = 6; c.lineCap = 'round'; c.strokeStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
  c.strokeStyle = SOL; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(p.ef ? p.eft / 6 : p.pod, 0, 1)); c.stroke();
  if (listo) tecla(c, TECLA_PODER[G.n === 1 ? 1 : p.i], x + lado * r * .9, y + r * .75, 30 + Math.sin(G.t * 9) * 2);
  const al = lado > 0 ? 'left' : 'right', X = x + lado * (r + 14);
  if (p.usa > 0) texto(c, PODERES[p.k].n, X, y - 6, 27, SOL, al, TINTA);
  else if (p.veloz) texto(c, '¡Súper veloz!', X, y - 6, 25 + Math.sin(G.t * 7) * 2, '#8dff9a', al, TINTA);
  else if (p.remonta) texto(c, '¡Remonta!', X, y - 6, 27 + Math.sin(G.t * 7) * 2, '#8dff9a', al, TINTA);
}
// Onda expansiva para rugidos y explosiones; u va de 0 a 1
function onda(c, x, y, r, u, color) { c.globalAlpha = 1 - u; c.strokeStyle = color; c.lineWidth = 16 * (1 - u) + 3; for (const k of [1, .7]) { c.beginPath(); c.arc(x, y, r * u * k, 0, TAU); c.stroke(); } c.globalAlpha = 1; }
