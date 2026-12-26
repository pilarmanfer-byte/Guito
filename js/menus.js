'use strict';
// Menús, partida (cuenta atrás, final), pausa y resultados. Todo se maneja con teclado o ratón.
const JUEGOS = [Plataformas, Carreras, Espacio, Taller, Ciencias];

function fondoMenu(c) {
  cielo(c, '#2aa9c9', '#a8e8d8'); icono(c, 'sol', 1150, 110, 150, G.t * .08);
  for (let i = 0; i < 4; i++) icono(c, 'nube', ((i * 390 + G.t * 14) % 1560) - 140, 90 + (i * 71) % 120, 120);
  colinas(c, 560, 150, '#58c9a5', G.t * 4, 700); colinas(c, 660, 140, '#35ab84', G.t * 8, 520);
}
// Interruptor de idioma: grande en la portada, pequeño en el resto
function botonIdioma(c, x, y, w, h, nombres, t) {
  zona(x, y, w, h, () => Idioma.cambiar()); caja(c, x, y, w, h, CREMA, h * .3, 5);
  nombres.forEach((n, i) => { const si = (Idioma.actual === 'en') === !i, X = x + w * (i + .5) / 2; if (si) { c.fillStyle = VERDE; c.beginPath(); c.roundRect(X - w / 4 + 5, y + 5, w / 2 - 10, h - 10, h * .24); c.fill(); } texto(c, n, X, y + h / 2 + 1, t, si ? '#fff' : TINTA); });
}
function botonesEsquina(c) {
  if (G.escena !== Inicio) botonIdioma(c, W - 194, 14, 112, 56, ['EN', 'ES'], 25);
  zona(W - 74, 10, 64, 64, () => Sonido.alternar()); caja(c, W - 70, 14, 56, 56, CREMA, 16, 5);
  c.fillStyle = TINTA; c.fill(S(`M${W - 58} 35h9l12-10v34l-12-10h-9z`)); c.strokeStyle = Sonido.callado ? CORAL : TINTA; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath();
  if (Sonido.callado) { c.moveTo(W - 31, 36); c.lineTo(W - 21, 48); c.moveTo(W - 21, 36); c.lineTo(W - 31, 48); } else c.arc(W - 36, 42, 12, -.8, .8); c.stroke();
}
function flechaAtras(c, fn) { zona(14, 10, 64, 64, fn); caja(c, 14, 14, 56, 56, CREMA, 16, 5); icono(c, 'volver', 42, 42, 36); }
// Fila de tarjetas: devuelve la selección
function navega(s, n, ok) {
  const m = mandoMenu(), a = s.sel; s.sel = (s.sel + (m.derP ? 1 : 0) - (m.izqP ? 1 : 0) + n) % n;
  if (a !== s.sel) { Sonido.fx('menu'); s.voz?.(); }
  if (m.okP) { Sonido.fx('ok'); ok(s.sel); }
}
function tarjeta(c, s, i, x, y, w, h, color, ok, dentro) {
  const sel = s.sel === i, e = sel ? 1.05 : .95; zona(x, y, w, h, () => { if (s.sel !== i) { s.sel = i; s.voz?.(); } Sonido.fx('ok'); ok(i); });
  c.save(); c.translate(x + w / 2, y + h / 2 + (sel ? Math.sin(G.t * 5) * 5 : 0)); c.scale(e, e); c.rotate(sel ? 0 : (i % 2 ? .018 : -.018)); c.translate(-w / 2, -h / 2);
  c.fillStyle = 'rgba(42,26,74,.28)'; c.beginPath(); c.roundRect(0, 14, w, h, 34); c.fill();
  c.fillStyle = sel ? SOL : '#fff'; c.beginPath(); c.roundRect(-10, -10, w + 20, h + 20, 40); c.fill();
  c.save(); c.beginPath(); c.roundRect(0, 0, w, h, 32); c.clip(); c.fillStyle = color; c.fillRect(0, 0, w, h); dentro(sel); c.restore(); c.restore();
}

// ---------- 1. ¿Cuántos jugadores? ----------
const Inicio = {
  sel: 1, entra() { this.sel = G.n - 1; Sonido.musica('menu'); },
  voz() { Sonido.di(this.sel ? 'Dos jugadores' : 'Un jugador'); },
  elegir(i) { G.n = i + 1; G.guardar(); G.ir(Equipo); },
  mover() { const m = mandoMenu(); if (m.arrP || m.abaP) Idioma.cambiar(); navega(this, 2, i => this.elegir(i)); },
  pinta(c) {
    fondoMenu(c); c.save(); c.translate(W / 2, 130); c.rotate(-.03); texto(c, 'El mundo de Guito', 0, 0, 104, SOL, 'center', TINTA); c.restore();
    [0, 1].forEach(i => tarjeta(c, this, i, 270 + i * 390, 250, 350, 340, i ? AZUL : CORAL, k => this.elegir(k), s => {
      if (i) { personaje(c, G.jugadores[0].k, 115, 250, 140, { feliz: s }); personaje(c, G.jugadores[1].k, 240, 250, 140, { feliz: s, mira: -1 }); } else personaje(c, G.jugadores[0].k, 175, 250, 160, { feliz: s });
      texto(c, i ? '2 jugadores' : '1 jugador', 175, 300, 44);
    }));
    texto(c, 'Elige con  ◀ ▶  y pulsa ESPACIO o ENTER   ·   F: pantalla completa', W / 2, 668, 30, CREMA, 'center', TINTA); botonIdioma(c, 24, 14, 290, 56, ['English', 'Español'], 29); texto(c, '▲ ▼', 348, 43, 24, CREMA, 'center', TINTA); botonesEsquina(c);
  }
};

// ---------- 2. Personajes y ayuda ----------
const Equipo = {
  entra() { this.listo = [false, false]; Sonido.musica('menu'); Sonido.di(G.n === 1 ? 'Elige tu personaje' : 'Elegid vuestro personaje'); },
  atras() { G.ir(Inicio); },
  cambia(i, d) { const j = G.jugadores[i]; if (this.listo[i]) return; const otro = G.n === 2 ? G.jugadores[1 - i].k : -1; do j.k = (j.k + d + PERSONAJES.length) % PERSONAJES.length; while (j.k === otro); Sonido.fx('menu'); Sonido.di(PERSONAJES[j.k].n); },
  ayuda(i) { const j = G.jugadores[i]; if (this.listo[i]) return; j.ayuda = !j.ayuda; Sonido.fx(j.ayuda ? 'gema' : 'menu'); Sonido.di(j.ayuda ? 'Con ayuda mágica' : 'Sin ayuda'); },
  ok(i) { this.listo[i] = !this.listo[i]; Sonido.fx('ok'); if (G.activos().every((_, q) => this.listo[q])) { G.guardar(); G.ir(Nombres); } },
  mover() { G.activos().forEach((j, i) => { const m = mando(i); if (m.izqP) this.cambia(i, -1); if (m.derP) this.cambia(i, 1); if (m.arrP || m.abaP) this.ayuda(i); if (m.okP) this.ok(i); }); },
  pinta(c) {
    fondoMenu(c); texto(c, G.n === 1 ? 'Elige tu personaje' : 'Elegid personaje', W / 2, 62, 60, CREMA, 'center', TINTA);
    G.activos().forEach((j, i) => {
      const w = 480, x = G.n === 1 ? W / 2 - w / 2 : i ? 680 : 120, y = 120, l = this.listo[i];
      caja(c, x, y, w, 556, COLOR_J[i], 40, 12); c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.arc(x + w / 2, y + 180, 145, 0, TAU); c.fill();
      personaje(c, j.k, x + w / 2, y + 300, 200, { feliz: l, corre: l, sy: 1 + Math.sin(G.t * 4 + i) * .02 }); texto(c, PERSONAJES[j.k].n, x + w / 2, y + 328, 46, CREMA, 'center', TINTA); icono(c, 'p' + j.k, x + 120, y + 365, 40); texto(c, PODERES[j.k].n, x + w / 2 + 12, y + 366, 28, SOL, 'center', TINTA);
      const d = Math.sin(G.t * 5) * 5;
      if (!l) for (const q of [-1, 1]) { const X = x + w / 2 + q * (194 + d); c.fillStyle = CREMA; c.beginPath(); c.moveTo(X + q * 22, y + 180); c.lineTo(X - q * 14, y + 150); c.lineTo(X - q * 14, y + 210); c.fill(); zona(X - 40, y + 130, 80, 100, () => this.cambia(i, q)); }
      // Interruptor de ayuda
      const ay = y + 388; zona(x + 40, ay, w - 80, 70, () => this.ayuda(i)); caja(c, x + 40, ay, w - 80, 66, j.ayuda ? SOL : 'rgba(42,26,74,.35)', 33, 0); icono(c, 'varita', x + 84, ay + 33, 52, j.ayuda ? Math.sin(G.t * 6) * .2 : 0);
      texto(c, j.ayuda ? 'Ayuda mágica: SÍ' : 'Ayuda mágica: NO', x + w / 2 + 32, ay + 35, 30, j.ayuda ? TINTA : CREMA);
      zona(x + 110, y + 470, w - 220, 70, () => this.ok(i)); caja(c, x + 90, y + 472, w - 180, 64, l ? VERDE : CREMA, 32, 6); texto(c, l ? '¡Listo!' : (G.n === 1 ? 'ESPACIO o ENTER' : i ? 'ENTER' : 'ESPACIO'), x + w / 2, y + 506, 32, l ? CREMA : TINTA);
    });
    flechaAtras(c, () => this.atras()); botonesEsquina(c);
  }
};

// ---------- Nombres: se escriben por turnos con el teclado (o con el ratón) ----------
const LETRAS = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ', TILDES = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
const Nombres = {
  entra() { this.q = 0; this.tilde = false; Sonido.musica('menu'); this.voz(); },
  voz() { Sonido.di('Escribe tu nombre'); },
  atras() { if (this.q) { this.q--; Sonido.fx('menu'); } else G.ir(Equipo); },
  pon(l) { const j = G.jugadores[this.q]; if (j.nombre.length >= 10 || (l === ' ' && !j.nombre)) return; j.nombre += j.nombre ? l : l.toUpperCase(); Sonido.fx('menu'); },
  borra() { const j = G.jugadores[this.q]; j.nombre = j.nombre.slice(0, -1); Sonido.fx('pop'); },
  sigue() { const j = G.jugadores[this.q]; j.nombre = j.nombre.trim(); G.guardar(); Sonido.fx('ok'); if (++this.q >= G.n) { this.q = G.n - 1; G.ir(Feria); } else this.voz(); },
  escribe(e) {
    if (e.key === 'Enter') return this.sigue();
    if (e.key === 'Escape') return this.atras();
    if (e.key === 'Backspace') return this.borra();
    if (e.key === 'Dead') { this.tilde = true; return; }
    if (/^[\p{L}\d \-]$/u.test(e.key)) { const b = e.key.toLowerCase(), t = this.tilde && TILDES[b]; this.pon(t ? (e.key === b ? t : t.toUpperCase()) : e.key); }
    this.tilde = false;
  },
  pinta(c) {
    fondoMenu(c); texto(c, G.n === 1 ? '¿Cómo te llamas?' : '¿Cómo os llamáis?', W / 2, 62, 60, CREMA, 'center', TINTA);
    G.activos().forEach((j, i) => {
      const w = 500, x = G.n === 1 ? W / 2 - w / 2 : i ? 670 : 110, y = 118, a = this.q === i; c.globalAlpha = a ? 1 : .6;
      zona(x, y, w, 320, () => { this.q = i; }); if (a) { c.fillStyle = SOL; c.beginPath(); c.roundRect(x - 10, y - 10, w + 20, 320, 44); c.fill(); }
      caja(c, x, y, w, 300, COLOR_J[i], 36, 10); personaje(c, j.k, x + w / 2, y + 186, 130, { feliz: a }); caja(c, x + 40, y + 205, w - 80, 74, '#fff', 22, 0);
      const s = j.nombre ? LITERAL + j.nombre : a ? '' : PERSONAJES[j.k].n; texto(c, s, x + w / 2, y + 244, 48, j.nombre ? TINTA : '#b9b0cf');
      if (a && G.t % 1 < .55) { c.font = '48px "Lilita One"'; c.fillStyle = COLOR_J[i]; c.fillRect(x + w / 2 + c.measureText(j.nombre).width / 2 + 5, y + 220, 5, 46); } c.globalAlpha = 1;
    });
    [...LETRAS].forEach((l, i) => { const f = i > 13 ? 1 : 0, x = 640 + (i - (f ? 20 : 6.5)) * 78, y = 482 + f * 74; zona(x - 34, y - 32, 68, 68, () => this.pon(G.jugadores[this.q].nombre ? l.toLowerCase() : l)); tecla(c, LITERAL + l, x, y, 60, 66); });
    zona(330, 604, 250, 66, () => this.borra()); caja(c, 330, 606, 250, 62, CREMA, 30, 6); texto(c, 'Borrar', 455, 639, 32, TINTA);
    zona(620, 604, 330, 66, () => this.sigue()); caja(c, 620, 606, 330, 62, VERDE, 30, 6); texto(c, 'ENTER: ¡Listo!', 785, 639, 32);
    flechaAtras(c, () => this.atras()); botonesEsquina(c);
  }
};

// ---------- 3. La feria: elegir juego ----------
const Feria = {
  sel: 0, entra() { Sonido.musica('menu'); this.voz(); }, atras() { G.ir(Nombres); }, voz() { Sonido.di(JUEGOS[this.sel].n); },
  elegir(i) { const g = JUEGOS[i], m = g.modos(G.n); Opciones.g = g; Opciones.modo = m.length === 1 ? m[0].id : null; G.ir(Opciones); },
  mover() { navega(this, JUEGOS.length, i => this.elegir(i)); },
  pinta(c) {
    fondoMenu(c); texto(c, '¿A qué jugamos?', W / 2, 62, 60, CREMA, 'center', TINTA); const [a, b] = G.jugadores;
    JUEGOS.forEach((g, i) => tarjeta(c, this, i, 32 + i * 247, 176, 228, 350, g.color, k => this.elegir(k), s => {
      c.scale(228 / 288, 350 / 440); // el dibujo está pensado para 288 x 440
      const T = s ? G.t : 0;
      if (i === 0) { cielo(c, '#5cc8ff', '#d6f5ff', 288, 440); icono(c, 'nube', 70, 60, 90); caja(c, -20, 290, 170, 200, '#35b558', 14, 0); caja(c, 170, 220, 150, 26, '#35b558', 13, 8, '#b06f38'); [0, 1, 2].forEach(q => icono(c, 'estrella', 180 + q * 40, 180, 38)); personaje(c, a.k, 90, 290 - Math.abs(Math.sin(T * 4)) * 90, 110, { feliz: s }); }
      if (i === 1) { cielo(c, '#39b6ff', '#c9f3ff', 288, 200); c.fillStyle = '#f7dc9a'; c.fillRect(0, 180, 288, 300); c.fillStyle = '#6d6580'; c.beginPath(); c.moveTo(134, 180); c.lineTo(154, 180); c.lineTo(330, 440); c.lineTo(-42, 440); c.fill(); icono(c, 'palmera', 52, 160, 110); icono(c, 'palmera', 250, 178, 80); if (G.n > 1) pintaSprite(c, spriteKart(b.k, AZUL), 170 + Math.sin(T * 2) * 10, 220, 74); pintaSprite(c, spriteKart(a.k, CORAL), 128 + Math.sin(T * 3) * 26, 296, 140, Math.cos(T * 3) * .08); }
      if (i === 2) { cielo(c, '#1b1450', '#6a4be0', 288, 440); c.fillStyle = '#fff'; for (let q = 0; q < 24; q++) c.fillRect(q * 83 % 288, (q * 47 + T * 60) % 360, 3, 3); monstruo(c, 0, 80, 90, 84); monstruo(c, 2, 200, 110, 84, { feliz: s }); if (s) burbuja(c, 200, 110, 62); nave(c, a.k, 120 + Math.sin(T * 3) * 40, 280, 110, CORAL); burbuja(c, 120, 190 - (T * 90 % 60), 13); }
      if (i === 3) { cielo(c, '#fffaf0', '#ffeccb', 288, 440); c.lineWidth = 22; c.lineCap = 'round'; ['#ff4b3e', '#ffd21f', '#3cc24d', '#2f7dff'].forEach((k, q) => { c.strokeStyle = k; c.beginPath(); c.arc(144, 250, 122 - q * 22, Math.PI, Math.PI * (s ? 1.1 + (Math.sin(T * 2 - q * .3) + 1) * .45 : 2)); c.stroke(); }); icono(c, 'flor', 60, 300, 80); icono(c, 'mariposa', 220, 80 + Math.sin(T * 4) * 10, 74); icono(c, 'pincel', 190, 290 + Math.sin(T * 5) * 12, 120); }
      if (i === 4) { cielo(c, '#8fe3dc', '#e8fbf4', 288, 440); dibujoPalabra(c, '🐋', 66, 70, 92, Math.sin(T * 3) * .1); dibujoPalabra(c, '🧠', 222, 76, 84, Math.sin(T * 3 + 1) * .1); dibujoPalabra(c, '🍃', 226, 178, 74, Math.sin(T * 3 + 2) * .1); icono(c, 'matraz', 206, 292, 130, Math.sin(T * 4) * .08); personaje(c, a.k, 86, 340, 130, { feliz: s }); if (s) for (let q = 0; q < 4; q++) burbuja(c, 200 + Math.sin(T * 3 + q * 2) * 16, 226 - (T * 60 + q * 30) % 120, 7 + q * 2, '#5fe0a5'); }
      c.fillStyle = g.color; c.fillRect(0, 366, 288, 80); texto(c, g.n, 144, 406, g.n.length > 14 ? 32 : 40);
    }));
    if (G.n === 2) { G.jugadores.forEach((j, i) => marcador(c, j, i ? 850 : 240, 626, 'copa', G.copas[i])); }
    caja(c, W / 2 - 80, 626, 160, 58, VERDE, 29, 5); icono(c, 'juntos', W / 2 - 38, 655, 42); texto(c, G.equipo, W / 2 + 30, 657, 34);
    flechaAtras(c, () => this.atras()); botonesEsquina(c);
  }
};

// ---------- 4. Modo, 5. Nivel, 6. Cómo se juega (en una sola escena) ----------
const DIFICULTADES = [{ n: 'Fácil', a: VERDE, b: '#17976a' }, { n: 'Medio', a: '#ff9d1c', b: '#e27f00' }, { n: 'Difícil', a: '#e8414f', b: '#bd2b46' }];
const Opciones = {
  fases() { return [this.modos.length > 1 && 'modo', this.g.niveles && 'nivel', this.modo !== 'mural' && 'dif', 'como'].filter(Boolean); },
  lista() { return { modo: this.modos, nivel: this.g.niveles, dif: DIFICULTADES }[this.fase]; },
  entra() { this.modos = this.g.modos(G.n); this.nivel = this.dif = 0; if (this.modos.length > 1) this.modo = null; this.pasa(this.fases()[0]); },
  pasa(f) { this.fase = f; this.sel = f === 'nivel' ? this.nivel : f === 'dif' ? this.dif : 0; this.listo = [false, false]; this.voz(); },
  atras() { const f = this.fases(), i = f.indexOf(this.fase); if (i > 0) this.pasa(f[i - 1]); else G.ir(Feria); },
  voz() { if (this.fase === 'como') { Sonido.di(this.modos.find(m => m.id === this.modo).d || '¡Vamos allá!'); return; } const m = this.lista()[this.sel]; Sonido.di(m.d ? m.n + '. ' + m.d : m.n); },
  elegir(i) {
    if (this.fase === 'modo') this.modo = this.modos[i].id; if (this.fase === 'nivel') this.nivel = i; if (this.fase === 'dif') this.dif = i;
    const f = this.fases(); this.pasa(f[f.indexOf(this.fase) + 1]);
  },
  ok(i) { this.listo[i] = true; Sonido.fx('ok'); if (G.activos().every((_, q) => this.listo[q])) G.ir(Partida, { g: this.g, op: { modo: this.modo, nivel: this.nivel, dif: this.dif, js: G.activos().map(j => ({ ...j })) } }); },
  mover() {
    if (this.fase === 'como') { G.activos().forEach((_, i) => { if (mando(i).okP && !this.listo[i]) this.ok(i); }); return; }
    navega(this, this.lista().length, i => this.elegir(i));
  },
  pinta(c) {
    fondoMenu(c); const g = this.g; texto(c, g.n, W / 2, 62, 60, SOL, 'center', TINTA);
    if (this.fase !== 'como') {
      const l = this.lista(), e = l.length > 3 ? .66 : 1, w = 340 * e, paso = l.length > 3 ? 246 : 380, x0 = W / 2 - (l.length * paso - paso + w) / 2;
      l.forEach((m, i) => tarjeta(c, this, i, x0 + i * paso, l.length > 3 ? 220 : 160, w, 400 * e, this.fase === 'modo' ? [VERDE, m.ic === 'copa' ? CORAL : AZUL, CORAL][i] : m.a, k => this.elegir(k), s => {
        c.scale(e, e);
        if (this.fase !== 'modo') { c.fillStyle = m.b; c.beginPath(); c.ellipse(170, 420, 300, 170, 0, 0, TAU); c.fill(); }
        if (this.fase === 'dif') { for (let q = 0; q <= i; q++) icono(c, 'estrella', 170 + (q - i / 2) * 92, 160 - (i === 2 && q === 1 ? 34 : 0), 104, s ? Math.sin(G.t * 5 + q) * .12 : 0); } else dibujoPalabra(c, m.ic, 170, 160, 190, s ? Math.sin(G.t * 4) * .06 : 0); texto(c, m.n, 170, 318, m.n.length > 11 ? 40 : 52, CREMA, 'center', TINTA); if (m.d) texto(c, m.d, 170, 364, m.d.length > 26 ? 21 : 25);
      }));
    } else {
      const A = g.ayuda;
      G.activos().forEach((j, i) => {
        const w = 540, x = G.n === 1 ? W / 2 - w / 2 : i ? 660 : 80, y = 118, l = this.listo[i]; caja(c, x, y, w, 548, COLOR_J[i], 40, 12); personaje(c, j.k, x + 100, y + 165, 118, { feliz: l, corre: l }); texto(c, l ? '¡Listo!' : 'Tus teclas', x + 340, y + 90, 54, CREMA, 'center', TINTA);
        const flechas = i || G.n === 1, le = flechas ? ['▲', '◀', '▼', '▶'] : ['W', 'A', 'S', 'D'], cx = x + 150, cy = y + 226, u = 64, hay = g === Espacio || g === Taller || g === Ciencias;
        tecla(c, le[0], cx, cy, 58); tecla(c, le[1], cx - u, cy + u, 58, 58, SOL); tecla(c, le[2], cx, cy + u, 58); tecla(c, le[3], cx + u, cy + u, 58, 58, SOL);
        texto(c, hay ? A.mover : `◀ ▶  ${A.mover}`.replace('◀ ▶', flechas ? '◀ ▶' : 'A D'), cx, cy + 128, 32); if (!hay) texto(c, A.arr, cx + 84, cy, 30, CREMA, 'left');
        tecla(c, flechas ? 'ENTER' : 'ESPACIO', x + 400, cy + u, 58, 190, SOL); texto(c, A.ok, x + 400, cy + 128, 32);
        c.fillStyle = 'rgba(42,26,74,.3)'; c.beginPath(); c.roundRect(x + 20, y + 382, w - 40, 54, 27); c.fill(); tecla(c, TECLA_PODER[G.n === 1 ? 1 : i], x + 56, y + 407, 42); icono(c, 'p' + j.k, x + 108, y + 409, 44);
        texto(c, g === Taller && this.modo === 'mural' ? 'pegatina de tu personaje' : PODERES[j.k][g.id], x + 138, y + 410, 27, CREMA, 'left');
        if (j.ayuda) { icono(c, 'varita', x + 50, y + 460, 40); texto(c, 'Ayuda: ' + A.magia, x + 82, y + 461, A.magia.length > 30 ? 22 : 27, CREMA, 'left'); }
        zona(x, y, w, 548, () => { if (!l) this.ok(i); }); if (!l) { caja(c, x + 90, y + 484, w - 180, 52, CREMA, 26, 5); texto(c, `Pulsa ${flechas ? 'ENTER' : 'ESPACIO'} para jugar`, x + w / 2, y + 511, 27, TINTA); }
      });
    }
    flechaAtras(c, () => this.atras()); botonesEsquina(c);
  }
};

// ---------- Partida ----------
const Partida = {
  esPartida: true,
  entra(d) { if (d) this.d = d; this.fin = null; this.tf = 0; this.g = this.d.g; this.d.op = { ...this.d.op, js: this.d.op.js.map(j => ({ ...j })) }; this.g.empieza(this.d.op); this.cuenta = this.g.sinCuenta?.(this.d.op) ? 0 : 3; this.num = 4; Sonido.musica(this.g.musica); },
  mover(dt) {
    if (this.fin) { this.tf += dt; if (this.tf > .5) G.ir(Resultado, this.fin); return; }
    if (this.cuenta > -.7) { this.cuenta -= dt; const n = Math.ceil(this.cuenta); if (n !== this.num && n >= 0 && !this.g.sinCuenta?.(this.d.op)) { this.num = n; Sonido.fx(n ? 'cuenta' : 'ya'); } if (this.cuenta > 0) return; }
    this.g.mover(dt);
  },
  pinta(c) {
    this.g.pinta(c);
    if (this.cuenta > -.7 && !this.g.sinCuenta?.(this.d.op)) { const n = Math.ceil(this.cuenta), f = this.cuenta > 0 ? this.cuenta % 1 : 1 + this.cuenta; texto(c, n > 0 ? n : '¡Ya!', W / 2, H * .4, 150 + f * 60, SOL, 'center', TINTA); }
  }
};
G.finPartida = r => {
  if (Partida.fin) return;
  if (r.modo === 'vs' && r.gana === undefined) { const [a, b] = r.puntos; r.gana = a === b ? -1 : a > b ? 0 : 1; }
  r.medallas = Insignias.otorga(Partida.g.id, Partida.g.informe(), r, Partida.d.op); Partida.fin = r;
};
// Salir desde la pausa: el mural se despide con insignias; el resto vuelve a la feria
function salirDePartida() { const r = Partida.g.despedida?.(); if (r && !Partida.fin) { G.finPartida(r); G.ir(Resultado, Partida.fin); } else G.ir(Feria); }

// ---------- Pausa ----------
const OP_PAUSA = [['seguir', 'Seguir', () => { G.pausa = null; }], ['otra', 'Otra vez', () => G.ir(Partida)], ['casita', 'Salir', () => salirDePartida()]];
function moverPausa() {
  if (Tec.nueva.has('Escape')) { G.pausa = null; return; }
  const s = G.pausa; s.voz = () => Sonido.di(OP_PAUSA[s.sel][1]); navega(s, 3, i => OP_PAUSA[i][2]());
}
function pintaPausa(c) {
  G.zonas = []; c.fillStyle = 'rgba(42,26,74,.72)'; c.fillRect(0, 0, W, H); texto(c, 'Pausa', W / 2, 130, 90, SOL, 'center', TINTA);
  OP_PAUSA.forEach((p, i) => tarjeta(c, G.pausa, i, 170 + i * 330, 230, 280, 280, '#6a55c9', () => p[2](), () => { icono(c, p[0], 140, 110, 130); texto(c, p[1], 140, 225, 46); })); botonesEsquina(c);
}

// ---------- Resultado ----------
const Resultado = {
  entra(r) {
    this.r = r; this.sel = 0; this.t = 0; this.fx = new Chispas(); this.dado = 0; Sonido.musica('menu'); Sonido.fx('victoria');
    if (r.modo === 'vs') {
      if (r.gana < 0) { G.copas[0]++; G.copas[1]++; this.s = '¡Empate!'; } else { G.copas[r.gana]++; this.s = `¡Gana ${nombreDe(G.jugadores[r.gana])}!`; }
    } else { G.equipo++; this.s = r.texto || ['¡Lo habéis logrado!', '¡Muy bien!', '¡Genial!'][r.estrellas - 1]; if (G.n === 1 && !r.texto && r.estrellas === 1) this.s = '¡Lo has logrado!'; }
    // La voz lee el resultado y lo que ha ganado cada uno
    Sonido.di(LITERAL + [this.s, ...r.medallas.flatMap((m, i) => [nombreDe(G.jugadores[i]) + ': ', m.n, ...m.frases])].map(tr).join('. ').replace(/([.!?]|: )\. /g, '$1 '));
  },
  atras() { G.ir(Feria); }, voz() { Sonido.di(['Otra vez', 'Otro juego'][this.sel]); },
  elegir(i) { G.ir(i ? Feria : Partida); },
  mover(dt) {
    this.t += dt; this.fx.mover(dt); if (Math.random() < .3) this.fx.lanza(azar(0, W), azar(40, 260), [CORAL, SOL, VERDE, AZUL, '#ff6fae'], 3, 160);
    if (this.r.estrellas && this.dado < this.r.estrellas && this.t > .5 + this.dado * .45) { this.dado++; Sonido.fx('gema'); this.fx.lanza(490 + this.dado * 75, 140, SOL, 24, 360); }
    if (this.t > 1.2) navega(this, 2, i => this.elegir(i)); // evita saltárselo sin querer
  },
  pinta(c) {
    const r = this.r; cielo(c, '#5b3fb5', '#ff7f8f'); c.save(); c.translate(W / 2, 460); c.rotate(G.t * .1); c.fillStyle = 'rgba(255,255,255,.09)'; for (let i = 0; i < 12; i++) { c.rotate(TAU / 12); c.beginPath(); c.moveTo(0, 0); c.lineTo(-120, -1000); c.lineTo(120, -1000); c.fill(); } c.restore();
    const js = G.activos(), vs = r.modo === 'vs';
    texto(c, this.s, W / 2, 62, 68, SOL, 'center', TINTA);
    if (!vs) for (let i = 0; i < 3; i++) { const si = i < this.dado; c.globalAlpha = si ? 1 : .22; icono(c, 'estrella', 565 + i * 75, 140, si ? 74 : 60, si ? Math.sin(G.t * 3 + i) * .1 : 0); c.globalAlpha = 1; }
    js.forEach((j, i) => {
      const g = !vs || r.gana === i || r.gana < 0, m = r.medallas[i], w = 575, h = 378, x = js.length === 1 ? W / 2 - w / 2 : i ? 655 : 50, y = vs && g ? 166 : 190, u = clamp((this.t - .5 - i * .35) * 3, 0, 1);
      if (vs && g) { c.fillStyle = SOL; c.beginPath(); c.roundRect(x - 9, y - 9, w + 18, h + 18, 42); c.fill(); }
      caja(c, x, y, w, h, COLOR_J[i], 34, 10);
      personaje(c, j.k, x + 112, y + 232 - (g ? Math.abs(Math.sin(G.t * 5 + i)) * 14 : 0), 138, { feliz: true }); if (vs && g) icono(c, 'copa', x + 200, y + 62, 66, Math.sin(G.t * 4) * .1);
      texto(c, nombreDe(j), x + 112, y + 268, 36, CREMA, 'center', TINTA);
      const pts = vs ? r.puntos[i] : js.length === 1 ? r.total : undefined;
      if (pts !== undefined) { c.fillStyle = 'rgba(42,26,74,.3)'; c.beginPath(); c.roundRect(x + 42, y + 298, 140, 56, 28); c.fill(); icono(c, r.ic || { espacio: 'triple', taller: 'copa' }[Partida.g.id] || 'estrella', x + 80, y + 326, 42); texto(c, pts, x + 138, y + 328, 36); }
      c.fillStyle = 'rgba(42,26,74,.22)'; c.beginPath(); c.roundRect(x + 226, y + 18, w - 244, h - 36, 26); c.fill();
      if (u > 0) { const X = x + 226 + (w - 244) / 2; medalla(c, m.ic, X, y + 92, 105 * (u < 1 ? u * 1.25 : 1), COLOR_J[1 - i]); if (u >= 1) { texto(c, m.n, X, y + 204, 33, SOL, 'center', TINTA); parrafo(c, m.frases, X, y + 237, w - 270, 25, CREMA); } }
    });
    if (!vs && js.length === 2 && r.total !== undefined) { caja(c, 830, 112, 160, 58, VERDE, 29, 5); icono(c, r.ic, 868, 141, 42); texto(c, r.total, 936, 143, 36); }
    this.fx.pinta(c);
    [['otra', 'Otra vez', VERDE], ['casita', 'Otro juego', AZUL]].forEach((b, i) => { c.globalAlpha = this.t > 1.2 ? 1 : .4; const x = W / 2 - 330 + i * 350, s = this.sel === i; caja(c, x - (s ? 8 : 0), 590 - (s ? 8 : 0), 310 + (s ? 16 : 0), 90 + (s ? 16 : 0), s ? '#fff' : 'rgba(255,255,255,.35)', 40, 0); caja(c, x, 598, 310, 74, b[2], 34, 0); icono(c, b[0], x + 54, 635, 54); texto(c, b[1], x + 180, 637, 40); if (this.t > 1.2) zona(x, 590, 310, 90, () => { Sonido.fx('ok'); this.elegir(i); }); c.globalAlpha = 1; });
    botonesEsquina(c);
  }
};

G.cargar(); if (TACTIL) G.n = 1; if (G.jugadores[0].k === G.jugadores[1].k) G.jugadores[1].k = (G.jugadores[0].k + 1) % PERSONAJES.length;
ajustar(); Idioma.poner('en'); G.escena = TACTIL ? Equipo : Inicio; G.escena.entra();
document.fonts.load('20px "Lilita One"').finally(() => { lienzo.focus(); requestAnimationFrame(cuadro); });
