'use strict';
// Núcleo: lienzo, bucle, teclado, transiciones y utilidades compartidas.
const W = 1280, H = 720, TAU = Math.PI * 2, PASO = 1 / 60;
const TINTA = '#2a1a4a', CREMA = '#fff4dc', CORAL = '#ff5a4e', SOL = '#ffc21a', VERDE = '#1fb879', AZUL = '#2f8fff';
const COLOR_J = [CORAL, AZUL];

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const azar = (a, b) => a + Math.random() * (b - a);
const elige = a => a[Math.floor(Math.random() * a.length)];

const lienzo = document.getElementById('c');
const ctx = lienzo.getContext('2d');

const G = {
  t: 0, n: 2, escena: null, trans: null, pausa: null, zonas: [],
  jugadores: [{ i: 0, k: 0, ayuda: false, nombre: '' }, { i: 1, k: 1, ayuda: false, nombre: '' }],
  copas: [0, 0], equipo: 0,
  activos() { return this.jugadores.slice(0, this.n); },
  ir(escena, datos) { if (!this.trans) this.trans = { t: 0, escena, datos, hecho: false }; },
  guardar() { try { localStorage.guito = JSON.stringify({ n: this.n, j: this.jugadores }); } catch (e) { /* sin almacenamiento */ } },
  cargar() {
    try {
      const d = JSON.parse(localStorage.guito);
      this.n = d.n === 1 ? 1 : 2;
      d.j.forEach((j, i) => { this.jugadores[i].k = clamp(j.k | 0, 0, PERSONAJES.length - 1); this.jugadores[i].ayuda = !!j.ayuda; this.jugadores[i].nombre = String(j.nombre || '').slice(0, 10); });
    } catch (e) { /* primera vez */ }
  }
};

// ---------- Teclado (e.code: funciona igual en cualquier distribución) ----------
const TECLAS = [
  { izq: ['KeyA'], der: ['KeyD'], arr: ['KeyW'], aba: ['KeyS'], ok: ['Space'], pod: ['KeyE'] },
  { izq: ['ArrowLeft'], der: ['ArrowRight'], arr: ['ArrowUp'], aba: ['ArrowDown'], ok: ['Enter', 'NumpadEnter', 'Numpad0'], pod: ['KeyP', 'NumpadAdd'] }
];
const Tec = { baja: new Set(), nueva: new Set() };
function leer(mapas) {
  const r = {};
  for (const a of ['izq', 'der', 'arr', 'aba', 'ok', 'pod']) {
    r[a] = mapas.some(m => m[a].some(k => Tec.baja.has(k)));
    r[a + 'P'] = mapas.some(m => m[a].some(k => Tec.nueva.has(k)));
  }
  return r;
}
// Con un solo jugador valen los dos juegos de teclas.
const mando = i => leer(G.n === 1 ? TECLAS : [TECLAS[i]]);
const mandoMenu = () => leer(TECLAS);

addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^(Arrow|Space|Enter|Numpad|Tab|Backspace)/.test(e.code)) e.preventDefault();
  Sonido.despertar();
  if (e.repeat) return;
  if (G.escena?.escribe) { e.preventDefault(); if (!G.trans) G.escena.escribe(e); return; }
  Tec.baja.add(e.code); Tec.nueva.add(e.code);
  // En plena partida F y M no hacen nada: están al lado de las teclas de juego.
  if (G.escena?.esPartida && !G.pausa) return;
  if (e.code === 'KeyM') Sonido.alternar();
  if (e.code === 'KeyL') Idioma.cambiar();
  if (e.code === 'KeyF') pantallaCompleta();
});
addEventListener('keyup', e => Tec.baja.delete(e.code));
function soltarTodo() { Tec.baja.clear(); Tec.nueva.clear(); Raton.baja = false; }
addEventListener('blur', () => { soltarTodo(); pausar(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { soltarTodo(); pausar(); } });

function pantallaCompleta() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen?.().catch(() => {});
}
// Escape también saca de pantalla completa y el navegador no siempre avisa de la tecla
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) pausar(); });
function pausar() {
  if (G.escena?.esPartida && !G.pausa && !G.trans && !G.escena.fin) { G.pausa = { sel: 0 }; Sonido.fx('menu'); }
}

// ---------- Ratón / dedo ----------
const Raton = { x: 0, y: 0, baja: false, movido: false };
function aLogico(e) {
  const r = lienzo.getBoundingClientRect();
  Raton.x = (e.clientX - r.left) * W / r.width; Raton.y = (e.clientY - r.top) * H / r.height;
}
lienzo.addEventListener('pointermove', e => { aLogico(e); Raton.movido = true; });
lienzo.addEventListener('pointerdown', e => {
  aLogico(e); Raton.baja = true; Raton.movido = true; Sonido.despertar();
  if (G.trans) return;
  for (let i = G.zonas.length - 1; i >= 0; i--) {
    const z = G.zonas[i];
    if (Raton.x >= z.x && Raton.x <= z.x + z.w && Raton.y >= z.y && Raton.y <= z.y + z.h) { z.fn(); break; }
  }
});
addEventListener('pointerup', () => { Raton.baja = false; });
const zona = (x, y, w, h, fn) => G.zonas.push({ x, y, w, h, fn });

// ---------- Partículas ----------
class Chispas {
  constructor() { this.l = []; }
  lanza(x, y, color, n = 10, v = 220, forma = 'papel') {
    for (let i = 0; i < n && this.l.length < 350; i++) {
      const a = azar(0, TAU), s = azar(.3, 1) * v;
      this.l.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - v * .3, t: 0, d: azar(.4, .9), r: azar(5, 11), a: azar(0, TAU), color: Array.isArray(color) ? elige(color) : color, forma });
    }
  }
  texto(x, y, s, color = SOL) { this.l.push({ x, y, vx: 0, vy: -70, t: 0, d: 1, s, color, forma: 'texto' }); }
  mover(dt) {
    for (const p of this.l) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.forma !== 'texto') { p.vy += 500 * dt; p.a += 6 * dt; } }
    this.l = this.l.filter(p => p.t < p.d);
  }
  pinta(c) {
    for (const p of this.l) {
      const q = 1 - p.t / p.d;
      if (p.forma === 'texto') { texto(c, p.s, p.x, p.y, 34, p.color, 'center', TINTA); continue; }
      c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.fillStyle = p.color;
      const r = p.r * q;
      if (p.forma === 'bola') { c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); } else c.fillRect(-r, -r * .6, r * 2, r * 1.2);
      c.restore();
    }
  }
}

// ---------- Bucle ----------
function ajustar() {
  const e = Math.min(innerWidth / W, innerHeight / H), d = Math.min(devicePixelRatio || 1, 2);
  lienzo.style.width = W * e + 'px'; lienzo.style.height = H * e + 'px';
  lienzo.width = Math.round(W * e * d); lienzo.height = Math.round(H * e * d);
}
addEventListener('resize', ajustar);

function tic(dt) {
  G.t += dt;
  const T = G.trans;
  if (T) {
    T.t += dt;
    if (!T.hecho && T.t >= .32) { T.hecho = true; G.pausa = null; G.escena = T.escena; T.escena.entra?.(T.datos); }
    if (T.t >= .64) G.trans = null;
  } else if (G.pausa) moverPausa();
  else {
    if (Tec.nueva.has('Escape')) { if (G.escena.esPartida) pausar(); else G.escena.atras?.(); }
    if (!G.pausa && !G.trans) G.escena.mover?.(dt);
  }
  Sonido.mover();
  Tec.nueva.clear();
}
function pintar() {
  const c = ctx;
  c.setTransform(lienzo.width / W, 0, 0, lienzo.height / H, 0, 0);
  c.save(); c.beginPath(); c.rect(0, 0, W, H); c.clip();
  G.zonas = [];
  G.escena?.pinta(c);
  if (G.pausa) pintaPausa(c);
  if (G.trans) {
    const q = G.trans.t / .32, r = (q < 1 ? 1 - q : q - 1) * 760;
    c.fillStyle = TINTA; c.beginPath(); c.rect(0, 0, W, H); c.arc(W / 2, H / 2, clamp(r, 0, 760), 0, TAU, true); c.fill();
  }
  c.restore();
}
let ultimo = 0, resto = 0;
function cuadro(t) {
  resto += Math.min(.1, (t - ultimo) / 1000 || 0); ultimo = t;
  while (resto >= PASO) { tic(PASO); resto -= PASO; }
  pintar(); requestAnimationFrame(cuadro);
}
