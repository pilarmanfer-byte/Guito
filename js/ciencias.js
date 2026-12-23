'use strict';
// LABORATORIO: preguntas de Science en inglés. Se escucha la pregunta y se corre hasta la respuesta.
// Lo que se aprende va siempre en inglés, aunque los menús estén en español.
const Ciencias = (() => {
  const TEMAS = [
    { id: 'animales', n: 'Animales', ic: '🐾', a: '#2fae6b', b: '#1f8a53' }, { id: 'plantas', n: 'Plantas', ic: '🌱', a: '#8cc63f', b: '#6ba32a' },
    { id: 'cuerpo', n: 'El cuerpo', ic: '🫀', a: '#ff7a8a', b: '#e25368' }, { id: 'materia', n: 'Materiales', ic: '🧲', a: '#4aa3ff', b: '#2b7fd8' }, { id: 'mezcla', n: 'De todo', ic: '🧪', a: '#8b6bff', b: '#6a4be0' }
  ];
  const TOTAL = 10, SITIOS = [[190, 385], [470, 580], [810, 580], [1090, 385]], COL = ['#ff8a5c', '#ffc93d', '#52c98b', '#5cb2ff'], R = 82;
  const DOS = [[340, 480], [940, 480]], TRES = [[230, 400], [640, 575], [1050, 400]];
  let o, dif, J, fx, cola, i, q, t, fase, tf, aviso, aciertos, pista, fin, vieja;
  const baraja = l => { const a = l.slice(); for (let k = a.length - 1; k > 0; k--) { const r = Math.floor(Math.random() * (k + 1)); [a[k], a[r]] = [a[r], a[k]]; } return a; };
  const habla = s => Sonido.ingles(s);

  // Prepara las diez preguntas: sin repetir, y con "Find the..." de vocabulario en los niveles 1 y 2
  function preparar() {
    const temas = TEMAS[o.nivel].id === 'mezcla' ? Object.keys(PREGUNTAS) : [TEMAS[o.nivel].id], todas = temas.flatMap(x => PREGUNTAS[x]);
    const deNivel = d => baraja(todas.filter(p => p[0] === d)), nBusca = [4, 2, 0][dif];
    const base = [...deNivel(dif), ...(dif ? deNivel(dif - 1) : [])].slice(0, TOTAL - nBusca);
    const vocab = baraja([...new Set(todas.flatMap(p => [...p[3], ...p[4]]))].filter(x => x !== 'fruit'));
    const busca = vocab.slice(0, TOTAL - base.length).map(x => [0, `Find the ${PALABRAS[x][1]}!`, 'Busca: ' + PALABRAS[x][2], [x], baraja(vocab.filter(y => y !== x && PALABRAS[y][0] !== PALABRAS[x][0])).slice(0, 5), true]);
    cola = baraja([...base, ...busca]).slice(0, TOTAL);
  }
  function siguiente() {
    i++; if (i >= TOTAL) { fin = true; return; }
    const p = cola[i], bien = elige(p[3]), n = Math.min(dif === 0 ? 3 : 4, p[4].length + 1), ops = baraja([bien, ...baraja(p[4]).slice(0, n - 1)]), sit = n === 2 ? DOS : n === 3 ? TRES : SITIOS;
    q = { p, bien, ops: ops.map((c, k) => ({ c, x: sit[k][0], y: sit[k][1], col: COL[k], fuera: false, u: 0 })), fallos: 0, quien: -1 };
    t = 0; fase = 'pregunta'; tf = 0; aviso = null; pista = false; habla(p[1]);
  }
  // Al acertar se repite lo preguntado como frase completa: "Which animal is viviparous?" -> "A dog is viviparous."
  function frase() {
    const D = PALABRAS[q.bien], art = /^An? /.exec(D[3]), m = /^Which \w+ ((?:is|has got|can(?! we)|lives|lays|breathes|gives|needs|floats) .+)\?$/.exec(q.p[1]);
    const plantilla = RESPUESTAS[q.p[1]];
    if (plantilla) {
      const the = ['sun', 'skull', 'lungs', 'brain'].includes(q.bien), nombre = (art ? art[0].toLowerCase() : the ? 'the ' : '') + D[1], r = plantilla.replace('#', nombre);
      return 'Yes! ' + r[0].toUpperCase() + r.slice(1);
    }
    return 'Yes! ' + (art && m ? `${art[0]}${D[1]} ${m[1]}.` : D[3]);
  }
  function quitarFalsa() {
    const l = q.ops.filter(a => !a.fuera && a.c !== q.bien);
    if (l.length < 2) { pista = true; return; } // siempre quedan al menos dos respuestas
    const a = elige(l); a.fuera = true; fx.lanza(a.x, a.y, [a.col, '#fff'], 24, 320); Sonido.fx('pop');
  }
  function poder(p) {
    if (p.k === 0) Poder.efecto(p, 'veloz', 2.5); if (p.k === 1) Poder.efecto(p, 'lengua', 6); if (p.k === 2) Poder.efecto(p, 'saltitos', 6);
    if (p.k === 4) Poder.efecto(p, 'doble', 14); if (p.k === 6) Poder.efecto(p, 'fantasma', 14); if (p.k === 9) pista = true;
    if ([3, 5, 7, 8].includes(p.k)) quitarFalsa();
  }
  const encima = p => q.ops.filter(a => !a.fuera).map(a => [Math.hypot(a.x - p.x, a.y + 24 - p.y), a]).filter(([d]) => d < (p.ef === 'lengua' ? 330 : R + 14)).sort((a, b) => a[0] - b[0])[0]?.[1];
  function responder(p, a) {
    const equipo = o.modo === 'coop', quienes = equipo ? J : [p], W_ = PALABRAS[a.c];
    if (a.c === q.bien) {
      const v = (q.fallos ? 1 : 2) * (quienes.some(j => j.ef === 'doble') ? 2 : 1) * (p.remonta ? 2 : 1);
      if (!q.fallos) aciertos++;
      for (const j of quienes) { j.n += v; suma(j, 'bien'); if (!q.fallos) suma(j, 'primera'); suma(j, 'tiempo', t); if (j.ef === 'doble') j.eft = 0; }
      fase = 'bien'; tf = 0; q.quien = equipo ? -1 : p.i; fx.texto(a.x, a.y - 110, '+' + v); fx.lanza(a.x, a.y - 20, [CORAL, SOL, VERDE, AZUL, '#fff'], 46, 480); Sonido.fx('gema');
      habla(frase()); return;
    }
    Sonido.fx('ay'); a.fuera = true; fx.lanza(a.x, a.y, '#b9b0cf', 12, 200); aviso = { s: 'Oops! ' + W_[3], t: 3.4 }; habla(aviso.s);
    for (const j of quienes) { suma(j, 'mal'); (j.st.repasar ??= []).push(q.bien); }
    if (quienes.some(j => j.ef === 'fantasma')) { quienes.forEach(j => { if (j.ef === 'fantasma') j.eft = 0; }); return; }
    // La pregunta fallada vuelve a salir más adelante, para practicarla
    if (!q.fallos++ && !vieja.has(q.p) && i + 3 < TOTAL) { vieja.add(q.p); cola[i + 3] = q.p; }
    quienes.forEach(j => { j.at = equipo ? .8 : 1.8; });
  }

  return {
    id: 'ciencias', n: 'Laboratorio', color: '#19a8a0', musica: 'ciencias',
    niveles: TEMAS,
    modos: n => n === 1 ? [{ id: 'coop', n: 'Aventura', ic: 'matraz', d: 'Busca la respuesta correcta' }] : [{ id: 'coop', n: 'Juntos', ic: 'juntos', d: 'Id los dos a la respuesta' }, { id: 'vs', n: 'Duelo', ic: 'copa', d: 'Gana quien sepa más' }],
    ayuda: { mover: 'Mover', arr: 'Mover', ok: 'Responder', magia: 'quita una respuesta falsa' },
    empieza(op) {
      o = op; dif = o.dif || 0; fx = new Chispas(); i = -1; aciertos = 0; fin = false; vieja = new Set(); q = null;
      J = o.js.map((j, k) => ({ ...j, x: o.js.length === 1 ? 640 : k ? 720 : 560, y: 440, vx: 0, vy: 0, n: 0, at: 0, mira: k ? -1 : 1 })); Poder.prepara(J); preparar(); fase = 'espera'; tf = 0; t = 0;
    },
    mover(dt) {
      fx.mover(dt); tf += dt; if (q) for (const a of q.ops) a.u = Math.min(1, a.u + dt * 4); if (aviso && (aviso.t -= dt) <= 0) aviso = null;
      if (fase === 'espera') { if (tf > .4) siguiente(); return; }
      if (o.modo === 'vs') Poder.remontada(J, J.map(p => p.n), 5, 1);
      for (const p of J) {
        p.at = Math.max(0, p.at - dt); const m = mando(p.i), dx = p.at ? 0 : (m.der ? 1 : 0) - (m.izq ? 1 : 0), dy = p.at ? 0 : (m.aba ? 1 : 0) - (m.arr ? 1 : 0);
        const v = 350 * (dx && dy ? .72 : 1) * (p.ef === 'veloz' ? 2 : p.ef === 'saltitos' ? 1.5 : p.remonta ? 1.3 : 1); p.vx = lerp(p.vx, dx * v, dt * 14); p.vy = lerp(p.vy, dy * v, dt * 14);
        p.x = clamp(p.x + p.vx * dt, 50, W - 50); p.y = clamp(p.y + p.vy * dt, 330, 700); if (dx) p.mira = dx; p.corre = !!(dx || dy);
        if (fase !== 'pregunta') { Poder.mover(p, dt, false); continue; }
        if (Poder.mover(p, dt, m.podP, t > 5)) poder(p);
        if (!m.okP || p.at || t < .5) continue;
        const a = encima(p);
        if (!a) { habla(q.p[1]); continue; } // pulsar fuera de una respuesta repite la pregunta
        if (o.modo === 'coop' && J.length === 2 && encima(J[1 - J.indexOf(p)]) !== a) { fx.texto(a.x, a.y - 110, '¡Falta tu amigo!'); Sonido.fx('menu'); continue; }
        responder(p, a); if (fase !== 'pregunta') break;
      }
      if (fase === 'pregunta') {
        const t0 = t; t += dt; if (t0 < 11 && t >= 11) habla(q.p[1]);
        if (t0 < 6 && t >= 6 && J.some(p => p.ayuda)) quitarFalsa();
      } else if (tf > 3.6) {
        siguiente();
        if (fin) { fase = 'fin'; const n = J.map(p => p.n); G.finPartida(o.modo === 'vs' ? { modo: 'vs', puntos: n, ic: 'matraz' } : { modo: 'coop', estrellas: aciertos >= 8 ? 3 : aciertos >= 5 ? 2 : 1, total: aciertos, ic: 'matraz' }); }
      }
    },
    pinta(c) {
      const T = TEMAS[o.nivel];
      c.fillStyle = T.a; c.fillRect(0, 0, W, 270); c.fillStyle = T.b; c.fillRect(0, 252, W, 18); c.fillStyle = '#fdf3dc'; c.fillRect(0, 270, W, H - 270);
      c.fillStyle = '#f6e6c3'; for (let y = 0; y < 5; y++) for (let x = 0; x < 9; x++) if ((x + y) % 2) c.fillRect(x * 143, 270 + y * 90, 143, 90);
      if (!q) { J.forEach(p => personaje(c, p.k, p.x, p.y, 84)); return; }
      // Pizarra
      const bien = fase === 'bien', av = !bien && aviso, verPista = pista || dif === 0 || J.some(p => p.ayuda) || q.fallos > 0 || (dif === 1 && t > 8);
      caja(c, 130, 108, 1020, 128, bien ? VERDE : av ? '#ff9d3d' : '#fff', 28, 9);
      const linea = bien ? frase() : av ? aviso.s : q.p[1], ink = bien || av ? '#fff' : TINTA; let s = 46; c.font = `${s}px "Lilita One"`; s = Math.min(s, s * 880 / c.measureText(linea).width);
      icono(c, bien ? 'estrella' : 'altavoz', 184, 172, 62, 0); const doble = !bien && !av && verPista; texto(c, LITERAL + linea, 670, doble ? 154 : 172, s, ink); if (doble) texto(c, LITERAL + q.p[2], 670, 202, 27, '#8a78b5');
      for (let k = 0; k < TOTAL; k++) { c.fillStyle = k < i ? SOL : k === i ? '#fff' : 'rgba(42,26,74,.3)'; c.beginPath(); c.arc(W / 2 + (k - (TOTAL - 1) / 2) * 27, 56, k === i ? 11 : 9, 0, TAU); c.fill(); }
      // Respuestas
      for (const a of q.ops) {
        const es = a.c === q.bien, D = PALABRAS[a.c]; if (a.fuera || (bien && !es)) c.globalAlpha = .22;
        const cerca = fase === 'pregunta' && !a.fuera && J.some(p => encima(p) === a), y = a.y - (bien && es ? Math.abs(Math.sin(G.t * 7)) * 20 : 0);
        c.fillStyle = 'rgba(42,26,74,.18)'; c.beginPath(); c.ellipse(a.x, a.y + 38, (R + 10) * a.u, 44 * a.u, 0, 0, TAU); c.fill(); c.fillStyle = cerca ? '#fff' : a.col; c.beginPath(); c.ellipse(a.x, a.y + 30, (R + 8) * a.u, 42 * a.u, 0, 0, TAU); c.fill(); c.fillStyle = a.col; c.beginPath(); c.ellipse(a.x, a.y + 30, (R - 6) * a.u, 32 * a.u, 0, 0, TAU); c.fill();
        // En difícil no hay dibujo: hay que leer
        const dibujo = dif < 2 || bien || a.fuera; if (dibujo) dibujoPalabra(c, D[0], a.x, y - 26, 108 * a.u); else texto(c, '?', a.x, y - 22, 80, '#fff', 'center', TINTA);
        c.font = '30px "Lilita One"'; const eti = bien && es ? `${D[1]} = ${D[2]}` : D[1], an = Math.max(110, c.measureText(eti).width + 34); caja(c, a.x - an / 2, a.y + 58, an, 44, '#fff', 16, 4); texto(c, LITERAL + eti, a.x, a.y + 81, 30, TINTA);
        if (pista && !bien) { texto(c, LITERAL + D[2], a.x, a.y + 119, 23, TINTA, 'center', '#fff'); }
        c.globalAlpha = 1;
      }
      for (const p of [...J].sort((a, b) => a.y - b.y)) {
        if (p.remonta || p.ef === 'doble') { c.fillStyle = p.remonta ? 'rgba(80,220,120,.4)' : 'rgba(255,194,26,.5)'; c.beginPath(); c.ellipse(p.x, p.y, 54 + Math.sin(G.t * 8) * 5, 20, 0, 0, TAU); c.fill(); }
        if (p.ef === 'lengua' && fase === 'pregunta') { const a = encima(p); if (a) { c.strokeStyle = '#ff6f9c'; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(p.x, p.y - 46); c.lineTo(a.x, a.y); c.stroke(); } }
        if (p.ef === 'fantasma') c.globalAlpha = .55;
        personaje(c, p.k, p.x, p.y, 84, { mira: p.mira, corre: p.corre, ay: p.at > 0, feliz: bien && (o.modo === 'coop' || q.quien === p.i) }); c.globalAlpha = 1;
        if (J.length > 1) { c.fillStyle = COLOR_J[p.i]; c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(p.x - 11, p.y - 138); c.lineTo(p.x + 11, p.y - 138); c.lineTo(p.x, p.y - 124); c.closePath(); c.stroke(); c.fill(); }
      }
      fx.pinta(c); J.forEach((p, k) => marcador(c, p, k ? W - 24 : 24, 18, 'matraz', p.n, !!k));
    },
    informe: () => J,
    get depura() { return { frase, J, q, i, cola, fase }; }
  };
})();
