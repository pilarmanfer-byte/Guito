'use strict';
// A TODO GAS: karts en pseudo-3D con pantalla partida. El coche acelera solo.
const Carreras = (() => {
  const LS = 200, ANCHO = 2000, VER = 150, ALTO = 1000, PROF = .84, ZJ = 1120, VUELTAS = 3, METAS = [[60, 120], [80, 160], [100, 200]]; // estrellas para uno y para dos
  let VMAX = 8600, dif = 0, meta = 60;
  const TEMAS = [
    { n: 'Playa', ic: 'palmera', cielo: ['#39b6ff', '#c9f3ff'], cerro: '#5fd0c0', g: ['#f7dc9a', '#efcf83'], r: ['#6d6580', '#686079'], b: ['#ff5a4e', '#ffffff'], deco: ['palmera', 'palmera', 'casa', 'flor'] },
    { n: 'Nieve', ic: 'pino', cielo: ['#8fb8ff', '#f3f7ff'], cerro: '#c5d9f7', g: ['#f5f9ff', '#e4edfa'], r: ['#7d86ad', '#7780a6'], b: ['#2f8fff', '#ffffff'], deco: ['pino', 'pino', 'pino', 'casa'] },
    { n: 'Noche', ic: 'farola', cielo: ['#1b1147', '#6a3fa8'], cerro: '#3d2880', g: ['#3a2a78', '#33246c'], r: ['#5a4a9a', '#544592'], b: ['#ffc21a', '#ff6fae'], deco: ['farola', 'cristal', 'farola', 'piruleta'] }
  ];
  // [tramo, curva, subida]
  const PISTAS = [
    [[60, 0, 0], [90, 2, 0], [60, 0, 20], [90, -2.4, 0], [70, 0, -20], [110, 1.6, 15], [60, -3, 0], [80, 0, -15], [100, -1.6, 0], [80, 2.4, 0], [70, 0, 0]],
    [[60, 0, 0], [100, -2, 25], [60, 0, -25], [80, 3, 0], [80, -3, 0], [70, 0, 35], [90, 1.8, -35], [70, -2.4, 0], [90, 2.2, 15], [70, 0, -15], [90, -1.4, 0]],
    [[60, 0, 0], [80, 3, 20], [80, -3, 20], [80, 0, -40], [110, 2.4, 0], [60, 0, 25], [90, -3.2, 0], [80, 2, -25], [100, -2, 0], [70, 3, 0], [70, 0, 0]]
  ];
  let o, tema, seg, largo, autos, hum, fx, t, tFin, orden, equipo;
  const en = z => seg[Math.floor(((z % largo) + largo) % largo / LS)];
  const altura = z => { const s = en(z), p = ((z % largo) + largo) % largo % LS / LS; return lerp(s.y, s.y2, p); };

  function trazar(n) {
    seg = []; let y = 0;
    for (const [l, cur, sub] of PISTAS[n]) {
      const y0 = y, y1 = y + sub * 60;
      for (let i = 0; i < l; i++) {
        const u = (i + 1) / l, su = q => (1 - Math.cos(q * Math.PI)) / 2, ent = Math.min(1, i / 22, (l - i) / 22);
        seg.push({ i: seg.length, cu: cur * ent, y: lerp(y0, y1, su(i / l)), y2: lerp(y0, y1, su(u)), deco: [], cosas: [], p: {} });
      }
      y = y1;
    }
    largo = seg.length * LS;
    for (let i = 8; i < seg.length; i += 5) { const lado = i % 2 ? 1 : -1; seg[i].deco.push({ ic: tema.deco[(i * 7) % 4], x: lado * (1.45 + (i * 13 % 10) / 9), s: 1500 + (i * 31) % 700 }); }
    // Filas de estrellas, turbos en el suelo y conos
    let k = 0;
    for (let i = 45; i < seg.length - 25; i += 34, k++) {
      const x = [-.55, 0, .55, .2, -.3][k % 5];
      for (let q = 0; q < 4; q++) seg[i + q * 4].cosas.push({ t: 'estrella', x: clamp(x + q * .06 * (k % 2 ? 1 : -1), -.7, .7), hasta: {} });
      if (k % 3 === 1) seg[i + 23].cosas.push({ t: 'turbo', x: [-.4, .4, 0][k % 9 / 3 | 0], hasta: {} });
      if (dif && k % 3 === 0) seg[i + 22].cosas.push({ t: 'cono', x: [0, .5, -.5][(k / 3 | 0) % 3], hasta: {} });
      if (dif === 2) { seg[i + 28].cosas.push({ t: 'cono', x: k % 2 ? .7 : -.7, hasta: {} }); if (k % 3 === 1) seg[i + 18].cosas.push({ t: 'cono', x: k % 2 ? -.15 : .15, hasta: {} }); }
      if (k % 3 === 2) seg[i + 24].cosas.push({ t: 'cono', x: [.45, -.45, 0][(k / 3 | 0) % 3], hasta: {} });
    }
  }
  const libre = a => ['salto', 'saltitos', 'gigante', 'fantasma'].includes(a.ef); // no choca con nada del suelo
  const rivales = a => autos.filter(b => b !== a && !(o.modo === 'coop' && b.humano) && !b.fin);
  function gira(b, s = .9) { if (b.inm > 0 || b.fin || libre(b) || b.remonta) return; b.gira = b.ayuda ? s / 2 : s; b.inm = 3; if (b.humano) { suma(b, 'giros'); Sonido.fx('ay'); } }
  function poder(a) {
    if (a.k === 0) { Poder.efecto(a, 'salto', 1.7); a.turbo = 1.7; }
    if (a.k === 1) { a.presa = rivales(a).filter(b => b.d > a.d + 300).sort((x, y) => x.d - y.d)[0] || null; if (a.presa) Poder.efecto(a, 'lengua', 3); else a.turbo = 2; }
    if (a.k === 2) Poder.efecto(a, 'saltitos', 3);
    if (a.k === 3) { a.onda = SOL; a.ondaT = 0; const l = rivales(a).filter(b => b.d > a.d && b.d < a.d + 14000); l.forEach(b => { b.lento = 2.4; }); a.turbo = Math.max(a.turbo, l.length ? .8 : 1.8); }
    if (a.k === 4) Poder.efecto(a, 'gigante', 5);
    if (a.k === 5) Poder.efecto(a, 'hielo', 5);
    if (a.k === 6) Poder.efecto(a, 'fantasma', 5);
    if (a.k === 7) { a.turbo = Math.max(a.turbo, 1.3); [-.45, 0, .45].forEach((x, i) => { const s = en(a.d - 700 - i * 500); s.cosas = s.cosas.filter(k => k.t !== 'caca' || k.fin > t); s.cosas.push({ t: 'caca', x: clamp(a.x + x, -.85, .85), de: a, fin: t + 25, hasta: {} }); }); }
    if (a.k === 8) { a.onda = '#ff7424'; a.ondaT = 0; a.confeti = 1; a.turbo = Math.max(a.turbo, 1.5); rivales(a).filter(b => Math.abs(b.d - a.d) < 5000).forEach(b => gira(b)); }
    if (a.k === 9) Poder.efecto(a, 'iman', 8);
  }
  function pisaCaca(a, k) {
    if (k.fin <= t || k.de === a || Math.abs(a.x - k.x) > .26 || (o.modo === 'coop' && a.humano) || libre(a)) return;
    k.fin = 0; gira(a);
  }
  function coge(a, k) {
    if (k.t === 'caca') { pisaCaca(a, k); return; }
    if (k.t === 'cono' && libre(a)) return;
    if (k.hasta[a.i] > t) return; // cada jugador tiene sus propias estrellas
    if (Math.abs(a.x - k.x) > (k.t === 'cono' ? .24 : a.ef === 'iman' && k.t === 'estrella' ? 9 : a.ayuda ? .5 : .32)) return;
    if (k.t === 'estrella') { k.hasta[a.i] = t + 4; const v = a.ef === 'iman' ? 2 : 1; a.n += v; equipo += v; a.carga = Math.min(5, a.carga + 1); Sonido.fx(a.carga === 5 ? 'gema' : 'estrella'); a.brillo = .3; }
    if (k.t === 'turbo') { a.turbo = Math.max(a.turbo, 1); Sonido.fx('turbo'); }
    if (k.t === 'cono') { k.hasta[a.i] = t + 5; if (a.ayuda || a.remonta || a.turbo > 0) { a.v *= .92; Sonido.fx('pop'); } else { a.gira = .8; suma(a, 'giros'); Sonido.fx('ay'); } }
  }
  function moverA(a, dt) {
    const s = en(a.d), pc = a.v / VMAX; let ref = VMAX, dir = 0;
    a.turbo = Math.max(0, a.turbo - dt); a.gira = Math.max(0, a.gira - dt); a.brillo = Math.max(0, a.brillo - dt); a.lento = Math.max(0, a.lento - dt); a.inm = Math.max(0, a.inm - dt); a.confeti = Math.max(0, a.confeti - dt); if (a.onda && (a.ondaT += dt * 1.8) >= 1) a.onda = null;
    if (a.humano && !a.fin) {
      const m = mando(a.i); dir = (m.der ? 1 : 0) - (m.izq ? 1 : 0);
      if (Poder.mover(a, dt, m.podP, true)) poder(a);
      if (m.aba) ref = VMAX * .45;
      if (a.carga >= 5 && (m.okP || m.arrP || a.ayuda || a.remonta)) { a.carga = 0; suma(a, 'turbos'); a.turbo = 2.2; Sonido.fx('turbo'); }
      const lider = Math.max(...hum.map(h => h.d)); ref *= 1 + clamp((lider - a.d) / 30000, 0, .09); // empujoncito a quien va detrás
      // Remontada: más velocidad cuanto más lejos, y la pista le sujeta como con la ayuda mágica
      if (a.remonta) ref *= 1.09 + clamp((lider - a.d) / 100000, 0, .16);
      const guiado = a.ayuda || a.remonta;
      a.x += dir * dt * 2.1 * Math.min(1, pc * 1.4);
      if (guiado) { if (!dir) a.x = lerp(a.x, clamp(a.x, -.55, .55), dt * 2); a.x = clamp(a.x, -.85, .85); }
      else a.x -= dt * 2 * pc * pc * s.cu * .26;
      a.x = clamp(a.x, -1.7, 1.7);
      if (Math.abs(a.x) > 1.05 && !a.ef) { suma(a, 'fuera', dt); ref = Math.min(ref, VMAX * .5); }
    } else {
      if (!a.humano) { const g = Math.max(...hum.map(h => h.d)) - a.d; ref = VMAX * (a.base + dif * .1 + clamp(g / 60000, [-.13, -.08, -.04][dif], [.1, .08, .05][dif])); }
      a.x = lerp(a.x, a.carril + Math.sin(t * .5 + a.i * 2) * .18, dt * 1.2); dir = 0;
    }
    if (a.ef === 'saltitos') ref = VMAX * 1.3; if (a.ef === 'gigante') ref *= 1.12; if (a.ef === 'hielo') ref *= 1.24; if (a.ef === 'fantasma') ref *= 1.15;
    if (a.turbo > 0) ref = VMAX * 1.38;
    if (a.ef === 'lengua') { ref = VMAX * 1.65; if (a.presa.d - a.d < 350) { a.eft = 0; a.turbo = .5; } }
    if (a.lento > 0) ref *= a.remonta ? .9 : .62;
    if (a.gira > 0) ref = VMAX * .3;
    a.v += clamp(ref - a.v, -VMAX * 1.3 * dt, VMAX * (a.turbo > 0 || a.ef ? 1.6 : .55) * dt);
    a.giro = lerp(a.giro, dir, dt * 10);
    const s0 = Math.floor(a.d / LS); a.d += a.v * dt; const s1 = Math.floor(a.d / LS);
    if (!a.fin) for (let i = s0 + 1; i <= s1; i++) for (const k of seg[((i % seg.length) + seg.length) % seg.length].cosas) if (a.humano) coge(a, k); else if (k.t === 'caca') pisaCaca(a, k);
    if (!a.fin && a.d >= largo * VUELTAS) { a.fin = orden.push(a); a.carril = clamp(a.x, -.5, .5); if (a.humano) Sonido.fx('victoria'); }
  }

  const alto = a => a.ef === 'salto' ? Math.sin(a.eft / 1.7 * Math.PI) * .9 : a.ef === 'saltitos' ? Math.abs(Math.sin(a.eft * Math.PI)) * .45 : 0;
  function vista(c, a, w, h, unico) {
    const camZ = a.d - ZJ, base = Math.floor(((camZ % largo) + largo) % largo / LS), dentro = ((camZ % largo) + largo) % largo % LS, camY = ALTO + altura(a.d);
    const mx = unico ? h * .6 : h * .75, my = h / 2, hor = h * .46, vis = [];
    cielo(c, ...tema.cielo, w, h);
    a.fondo += en(a.d).cu * a.v / VMAX * 1.6 * (G.pausa ? 0 : 1);
    const esc = h / 720;
    c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip();
    if (o.nivel === 2) { c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) c.fillRect(((i * 97 - a.fondo * .5) % w + w) % w, (i * 53) % (h * .4), 3, 3); }
    else for (let i = 0; i < 4; i++) icono(c, 'nube', ((i * 420 - a.fondo * .6) % (w + 400) + w + 400) % (w + 400) - 200, h * (.12 + (i % 3) * .07), 150 * esc);
    c.fillStyle = tema.cerro; c.beginPath(); c.moveTo(0, h);
    for (let x = 0; x <= w; x += 20) c.lineTo(x, hor - (Math.sin((x + a.fondo) * .006) * .5 + Math.sin((x + a.fondo) * .015) * .3 + .6) * h * .1); c.lineTo(w, h); c.fill();
    const P = (x, y, z) => { const s = PROF / z * 1000; return { x: w / 2 + s * x * mx / 1000, y: hor + s * (camY - y) * my / 1000, w: s * ANCHO * mx / 1000, s: s * mx / 1000 }; };
    let x = 0, dx = -en(camZ).cu * dentro / LS, maxy = h;
    c.fillStyle = tema.g[0]; c.fillRect(0, hor, w, h);
    for (let n = 0; n < VER; n++) {
      const S0 = seg[(base + n) % seg.length], z1 = n * LS - dentro, z2 = z1 + LS;
      const x1 = x; x += dx; dx += S0.cu;
      if (z1 < 260) continue;
      const p1 = P(x1 - a.x * ANCHO, S0.y, z1), p2 = P(x - a.x * ANCHO, S0.y2, z2);
      S0.p = p1; vis.push({ s: S0, p1, p2, n, tope: maxy });
      if (p2.y >= maxy) continue;
      const f = Math.floor(S0.i / 4) % 2, tr = (r, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(p1.x - p1.w * r, p1.y + 1); c.lineTo(p1.x + p1.w * r, p1.y + 1); c.lineTo(p2.x + p2.w * r, p2.y); c.lineTo(p2.x - p2.w * r, p2.y); c.fill(); };
      const y1 = vis.length === 1 ? h : Math.min(p1.y, maxy);
      c.fillStyle = tema.g[f]; c.fillRect(0, p2.y, w, y1 - p2.y + 1);
      if (vis.length === 1) { c.fillStyle = tema.r[f]; c.fillRect(p1.x - p1.w, p1.y, p1.w * 2, h); }
      tr(1.1, tema.b[f]); tr(1, S0.i < 4 ? (S0.i % 2 ? '#fff' : NEGRO) : tema.r[f]);
      if (f && S0.i > 4) tr(.025, 'rgba(255,255,255,.75)');
      maxy = p2.y;
    }
    // Objetos de lejos a cerca
    const porSeg = new Map();
    for (const b of autos) if (b !== a) { const i = Math.floor(((b.d % largo) + largo) % largo / LS); (porSeg.get(i) || porSeg.set(i, []).get(i)).push(b); }
    const base2 = (sp, X, Y, tam, tope, rot = 0) => {
      if (tam < 3 || Y - tam > tope) return;
      const corta = Y > tope + 1; if (corta) { c.save(); c.beginPath(); c.rect(0, 0, w, tope); c.clip(); }
      pintaSprite(c, sp, X, Y - tam / 2, tam, rot); if (corta) c.restore();
    };
    let yo = false;
    const pintaYo = () => {
      yo = true; const q = P(0, altura(a.d), ZJ), tam = q.s * 820 * (a.ef === 'gigante' ? 1 + .55 * Math.min(1, a.eft * 3, (5 - a.eft) * 3) : 1), Y = q.y + 6 * esc;
      const sal = Math.sin(t * 30) * 1.2 - alto(a) * tam;
      if (a.ef === 'hielo' || a.remonta) { c.fillStyle = a.remonta && a.ef !== 'hielo' ? 'rgba(141,255,154,.4)' : 'rgba(160,230,255,.6)'; c.beginPath(); c.ellipse(w / 2, Y, tam * (.72 + Math.sin(t * 10) * .06), tam * .15, 0, 0, TAU); c.fill(); }
      c.fillStyle = 'rgba(42,26,74,.3)'; c.beginPath(); c.ellipse(w / 2, Y, tam * .5, tam * .09, 0, 0, TAU); c.fill();
      if (a.turbo > 0) for (const l of [-1, 1]) { c.fillStyle = elige(['#ffc21a', '#ff7424', '#fff']); c.beginPath(); c.moveTo(w / 2 + l * tam * .12 - 9, Y + sal - tam * .1); c.lineTo(w / 2 + l * tam * .16, Y + sal + azar(.1, .28) * tam); c.lineTo(w / 2 + l * tam * .12 + 9, Y + sal - tam * .1); c.fill(); }
      if (a.ef === 'fantasma') c.globalAlpha = .5;
      pintaSprite(c, spriteKart(a.k, a.color), w / 2, Y - tam / 2 + sal, tam, a.giro * .1, a.gira > 0 ? Math.cos(a.gira * 16) || .1 : 1, 1); c.globalAlpha = 1;
      if (a.onda) onda(c, w / 2, Y - tam / 2, w * .55, a.ondaT, a.onda);
      if (a.confeti > 0) for (let i = 0; i < 40; i++) { const an = i * 2.4, r = (1 - a.confeti) * w * (.2 + i % 7 / 14); c.fillStyle = [CORAL, SOL, VERDE, AZUL, '#fff'][i % 5]; c.fillRect(w / 2 + Math.cos(an) * r, Y - tam / 2 + Math.sin(an) * r * .6, 14, 9); }
      if (a.brillo > 0) icono(c, 'estrella', w / 2, Y - tam - (1 - a.brillo / .3) * 40, 50);
    };
    for (let i = vis.length - 1; i >= 0; i--) {
      const { s, p1, p2, n, tope } = vis[i];
      if (!yo && n * LS - dentro <= ZJ) pintaYo();
      if (s.i === 0) { // arco de meta
        const al = p1.s * 1900, g = p1.s * 130; c.save(); c.beginPath(); c.rect(0, 0, w, tope); c.clip(); c.fillStyle = CORAL; c.fillRect(p1.x - p1.w * 1.15, p1.y - al, g, al); c.fillRect(p1.x + p1.w * 1.15 - g, p1.y - al, g, al);
        const an = p1.w * 2.3, q = an / 16; for (let f = 0; f < 2; f++) for (let k = 0; k < 16; k++) { c.fillStyle = (k + f) % 2 ? '#fff' : NEGRO; c.fillRect(p1.x - an / 2 + k * q, p1.y - al + f * al * .1, q + 1, al * .1 + 1); } c.restore();
      }
      for (const d of s.deco) base2(spriteIcono(d.ic), p1.x + d.x * p1.w, p1.y, p1.s * d.s, tope);
      for (const k of s.cosas) if (!(k.hasta[a.i] > t) && !(k.fin <= t)) {
        if (k.t === 'turbo') { if (p1.y <= tope + 1) { const q = p1.w * .2; for (let f = 0; f < 3; f++) { const y0 = lerp(p1.y, p1.y - (p1.y - p2.y) * 3.4, f / 3), al = (p1.y - p2.y) * 1.1, X = p1.x + k.x * p1.w; c.fillStyle = Math.floor(t * 10) % 3 === f ? '#fff' : SOL; c.beginPath(); c.moveTo(X - q, y0); c.lineTo(X, y0 - al); c.lineTo(X + q, y0); c.lineTo(X, y0 - al * .4); c.fill(); } } }
        else base2(spriteIcono(k.t === 'caca' ? 'p7' : k.t), p1.x + k.x * p1.w, p1.y - (k.t === 'estrella' ? p1.s * (120 + Math.sin(t * 5) * 50) : 0), p1.s * (k.t === 'cono' ? 520 : 480), tope);
      }
      for (const b of porSeg.get(s.i) || []) {
        const u = ((b.d % largo) + largo) % largo % LS / LS, X = lerp(p1.x + b.x * p1.w, p2.x + b.x * p2.w, u), Y = lerp(p1.y, p2.y, u), e = lerp(p1.s, p2.s, u), tam = e * 820;
        if (a.ef === 'lengua' && a.presa === b && !yo) { c.strokeStyle = '#ff6f9c'; c.lineWidth = 12 * esc + 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(X, Y - tam * .4); c.lineTo(w / 2, h * .8); c.stroke(); }
        if (b.ef === 'fantasma') c.globalAlpha = .5;
        base2(spriteKart(b.k, b.color), X, Y - alto(b) * tam, tam * (b.ef === 'gigante' ? 1.55 : 1), tope, b.gira > 0 ? Math.sin(b.gira * 20) * .4 : 0); c.globalAlpha = 1;
        if (b.humano && Y - tam < tope) { c.fillStyle = COLOR_J[b.i]; c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(X - 14, Y - tam - 26); c.lineTo(X + 14, Y - tam - 26); c.lineTo(X, Y - tam - 8); c.closePath(); c.stroke(); c.fill(); if (b.nombre) texto(c, nombreDe(b), X, Y - tam - 42, 24, '#fff', 'center', COLOR_J[b.i]); }
      }
    }
    if (!yo) pintaYo();
    // Rayas de velocidad
    if (a.turbo > 0) { c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 4; c.beginPath(); for (let i = 0; i < 14; i++) { const an = azar(0, TAU), r = azar(.45, .6) * w; c.moveTo(w / 2 + Math.cos(an) * r, h / 2 + Math.sin(an) * r * .6); c.lineTo(w / 2 + Math.cos(an) * r * 1.3, h / 2 + Math.sin(an) * r * .8); } c.stroke(); }
    // Marcador
    marcador(c, a, 20, 14, 'estrella', a.n);
    const pos = 1 + autos.filter(b => b !== a && (b.fin && !a.fin || (!b.fin === !a.fin && (b.fin ? b.fin < a.fin : b.d > a.d)))).length;
    if (o.modo === 'vs') { texto(c, pos + 'º', w - 22, 50, 62, pos === 1 ? SOL : CREMA, 'right', TINTA); }
    texto(c, `Vuelta ${clamp(Math.floor(a.d / largo) + 1, 1, VUELTAS)}/${VUELTAS}`, w - (o.modo === 'vs' ? 146 : 24), 44, 30, CREMA, 'right', TINTA);
    for (let i = 0; i < 5; i++) { c.fillStyle = i < a.carga ? SOL : 'rgba(42,26,74,.45)'; c.beginPath(); c.roundRect(24 + i * 30, a.nombre ? 104 : 84, 25, 18, 6); c.fill(); }
    if (a.carga >= 5) { const by = a.nombre ? 114 : 94; icono(c, 'rayo', 204, by, 46 + Math.sin(t * 10) * 6); if (!a.ayuda) texto(c, a.i || G.n === 1 ? 'ENTER' : 'ESPACIO', 238, by + 1, 26, SOL, 'left', TINTA); }
    if (a.fin) texto(c, '¡Meta!', w / 2, h * .3, 72, SOL, 'center', TINTA);
    c.restore();
  }

  return {
    id: 'carreras', n: 'A todo gas', color: '#ff5a4e', musica: 'carreras',
    niveles: TEMAS.map(x => ({ n: x.n, ic: x.ic, a: x.cielo[0], b: x.g[0] })),
    modos: n => [{ id: 'coop', n: n === 1 ? 'Estrellas' : 'Juntos', ic: 'juntos', d: 'Reunid muchas estrellas' }, { id: 'vs', n: 'Carrera', ic: 'copa', d: 'Gana quien llegue primero' }].map(m => n === 1 && m.id === 'coop' ? { ...m, d: 'Reúne muchas estrellas' } : m),
    ayuda: { mover: 'Girar', arr: 'Turbo', ok: 'Turbo', magia: 'no se sale de la pista' },
    empieza(op) {
      o = op; dif = o.dif || 0; VMAX = [8600, 9500, 10400][dif]; meta = METAS[dif][o.js.length - 1]; tema = TEMAS[o.nivel]; trazar(o.nivel); t = 0; tFin = 0; orden = []; equipo = 0; autos = [];
      const nuevo = e => ({ v: 0, turbo: 0, gira: 0, giro: 0, carga: 0, n: 0, fin: 0, fondo: 0, brillo: 0, lento: 0, inm: 0, confeti: 0, onda: null, ondaT: 0, carril: 0, ...e });
      hum = o.js.map((j, i) => nuevo({ ...j, humano: true, d: 1200, x: o.js.length === 1 ? 0 : i ? .4 : -.4, color: COLOR_J[j.i] })); autos.push(...hum); Poder.prepara(hum);
      const libres = PERSONAJES.map((_, k) => k).filter(k => !o.js.some(j => j.k === k)).sort(() => Math.random() - .5).slice(0, 3 + dif);
      libres.forEach((k, q) => autos.push(nuevo({ k, i: q + 3, d: 1200 + (q + 1) * 700, x: [-.5, .5, 0, -.25, .25][q], carril: [-.5, .5, 0, -.25, .25][q], base: [.86, .9, .94, .92, .88][q], color: ['#1fb879', '#a45cff', '#ff9d1c', '#ff6fae', '#19b8c2'][q] })));
    },
    mover(dt) {
      t += dt; for (const a of autos) moverA(a, dt);
      // Toquecitos entre coches
      if (o.modo === 'vs' && !hum.some(h => h.fin)) Poder.remontada(hum, hum.map(h => h.d), 12000, 3000);
      for (const a of hum) for (const b of autos) if (a !== b && a.ef === 'gigante' && !(o.modo === 'coop' && b.humano) && Math.abs(a.d - b.d) < 420 && Math.abs(a.x - b.x) < .5) gira(b);
      for (const a of hum) for (const b of autos) if (a !== b && !libre(a) && !libre(b) && Math.abs(a.d - b.d) < 300 && Math.abs(a.x - b.x) < .3) { const e = (a.x < b.x ? -1 : 1) * dt * 1.6; a.x += e; if (b.humano) b.x -= e; if (a.d < b.d && a.v > b.v && a.turbo <= 0) a.v = lerp(a.v, b.v * .97, dt * 5); }
      const ya = hum.filter(h => h.fin).length;
      if (ya) tFin += dt;
      if ((ya === hum.length && tFin > 1.5) || tFin > 22) this.acaba();
    },
    acaba() {
      if (this.hecho === o) return; this.hecho = o;
      if (o.modo === 'coop') { const m = meta; G.finPartida({ modo: 'coop', estrellas: equipo >= m ? 3 : equipo >= m / 2 ? 2 : 1, total: equipo, ic: 'estrella' }); return; }
      const pos = hum.map(h => h.fin || 99);
      if (hum.length === 1) G.finPartida({ modo: 'coop', estrellas: pos[0] === 1 ? 3 : pos[0] === 2 ? 2 : 1, texto: pos[0] === 1 ? '¡Primero!' : `¡Llegas en el puesto ${pos[0]}!`, puesto: pos[0] });
      else G.finPartida({ modo: 'vs', puntos: hum.map(h => h.n), gana: pos[0] < pos[1] ? 0 : 1 });
    },
    pinta(c) {
      if (hum.length === 1) vista(c, hum[0], W, H, true);
      else {
        vista(c, hum[0], W, 356); c.save(); c.translate(0, 364); vista(c, hum[1], W, 356); c.restore();
        c.fillStyle = CREMA; c.fillRect(0, 354, W, 12);
      }
      // Mapa de avance
      const y = hum.length === 1 ? 690 : 360, X = 340, L = 600; c.fillStyle = TINTA; c.beginPath(); c.roundRect(X - 20, y - 9, L + 40, 18, 9); c.fill();
      for (let i = 1; i <= VUELTAS; i++) { c.fillStyle = SOL; c.fillRect(X + L * i / VUELTAS - 2, y - 9, 4, 18); }
      for (const a of [...autos].reverse()) cabeza(c, a.k, X + clamp(a.d / (largo * VUELTAS), 0, 1) * L, y, a.humano ? 46 : 28);
      if (o.modo === 'coop') { const m = meta; caja(c, W / 2 - 100, 12, 200, 52, VERDE, 26, 5); icono(c, 'juntos', W / 2 - 66, 38, 40); texto(c, `${equipo}/${m}`, W / 2 + 22, 40, 32); }
    },
    informe: () => hum,
    get depura() { return { autos, seg, largo, hum }; }
  };
})();
