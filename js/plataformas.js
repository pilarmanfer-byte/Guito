'use strict';
// SALTA QUE SALTA: plataformas en pantalla compartida.
const Plataformas = (() => {
  const B = 60, FILAS = 12, GRAV = 1800, VEL = 300, SALTO = 850;
  const TEMAS = [
    { n: 'Pradera', ic: 'arbol', cielo: ['#5cc8ff', '#d6f5ff'], cerros: ['#a5e6c0', '#6fd28f'], suelo: '#c98448', suelo2: '#b06f38', cesped: '#35b558', deco: ['arbol', 'flor', 'seta'], bicho: 0 },
    { n: 'Cueva', ic: 'cristal', cielo: ['#2b1d63', '#5a3fa8'], cerros: ['#3c2a80', '#4a349a'], suelo: '#5b4a9c', suelo2: '#4a3b86', cesped: '#38d0c8', deco: ['cristal', 'seta', 'cristal'], bicho: 2 },
    { n: 'Dulces', ic: 'piruleta', cielo: ['#ff9ec7', '#ffe9d1'], cerros: ['#ffc2dc', '#ff9fc6'], suelo: '#e0915a', suelo2: '#c97a45', cesped: '#fff0f7', deco: ['piruleta', 'flor', 'piruleta'], bicho: 0 }
  ];

  class Nivel {
    constructor(coop2) { this.col = []; this.h = 2; this.x0 = 0; this.obj = []; this.pl = []; this.coop2 = coop2; }
    llano(n, h = this.h) { this.x0 = this.col.length; this.h = h; for (let i = 0; i < n; i++) this.col.push(h); return this; }
    hueco(n) { this.x0 = this.col.length; for (let i = 0; i < n; i++) this.col.push(0); return this; }
    pon(t, o, up, e = {}) { this.obj.push({ t, x: (this.x0 + o + .5) * B, y: H - (this.h + up) * B - B / 2, ...e }); return this; }
    est(o, up, n) { for (let i = 0; i < n; i++) this.pon('estrella', o + i, up); return this; }
    arco(o, up, n) { for (let i = 0; i < n; i++) this.pon('estrella', o + i, up + Math.sin(i / (n - 1) * Math.PI) * 1.4); return this; }
    plat(o, up, w) { this.pl.push({ x: (this.x0 + o) * B, y: H - (this.h + up) * B, w: w * B }); return this; }
    gema(o, up) { return this.pon('gema', o, up); }
    bicho(o) { return this.pon('bicho', o, 0, { vx: -60 }); }
    vuela(o, up) { return this.pon('vuela', o, up); }
    muelle(o) { return this.pon('muelle', o, 0); }
    puerta(o) { if (this.coop2) this.pon('puerta', o, 0, { ab: 0 }).pon('boton', o - 3, 0).pon('boton', o + 3, 0); return this; }
  }
  const GUIONES = [
    L => L.llano(12, 2).est(6, 0, 4).llano(8).plat(2, 2, 4).est(2, 2, 4).llano(8, 3).bicho(5).hueco(2).arco(-1, 1, 4)
      .llano(12, 3).est(1, 0, 3).muelle(7).gema(7, 6).llano(10, 2).puerta(5).hueco(2).arco(-1, 1, 4).llano(12, 2).plat(2, 2, 3).plat(6, 4, 3).est(6, 4, 3).gema(10, 6).bicho(8)
      .llano(6, 4).est(1, 0, 4).llano(6, 5).est(1, 0, 3).hueco(3).arco(-1, 1, 5).llano(9, 3).bicho(4).est(2, 2, 3).llano(12, 2).puerta(6).muelle(10).est(10, 5, 1)
      .hueco(3).plat(0, 0, 3).est(0, 1, 3).llano(10, 2).bicho(6).plat(3, 3, 3).gema(4, 4).llano(13, 2).est(1, 0, 5).pon('meta', 9, 0).llano(3),
    L => L.llano(10, 2).est(5, 0, 3).llano(6, 3).vuela(3, 2).llano(6, 5).est(1, 0, 4).hueco(3).arco(-1, 1, 5).llano(10, 3).bicho(6).plat(2, 3, 4).est(2, 3, 4)
      .hueco(2).llano(5, 3).hueco(2).llano(5, 4).est(1, 1, 3).hueco(3).plat(0, -1, 3).gema(1, 2).llano(12, 2).puerta(6).llano(8).muelle(2).plat(4, 5, 4).est(4, 5, 4).gema(7, 7)
      .llano(8, 4).bicho(5).hueco(3).arco(-1, 1, 5).llano(8, 4).vuela(4, 2).est(2, 0, 4).llano(8, 2).muelle(7).llano(6, 6).est(1, 0, 4).hueco(3).arco(-1, 1, 5).llano(12, 3).puerta(6).llano(8).bicho(3).bicho(6).plat(2, 3, 4).gema(3, 4)
      .llano(12, 2).est(1, 0, 5).pon('meta', 8, 0).llano(3),
    L => L.llano(10, 2).est(5, 0, 4).hueco(3).plat(0, 0, 3).est(0, 1, 3).llano(6, 3).muelle(3).plat(4, 5, 3).est(4, 5, 3).hueco(3).plat(0, 2, 3).gema(1, 4).llano(9, 3).bicho(4).bicho(7)
      .hueco(3).arco(-1, 1, 5).llano(5, 4).hueco(3).arco(-1, 1, 5).llano(5, 5).vuela(2, 2).est(1, 0, 3).hueco(3).plat(0, -1, 3).llano(12, 3).puerta(6).llano(8, 2).plat(1, 2, 2).plat(4, 4, 2).est(4, 4, 2).gema(5, 7)
      .hueco(3).plat(0, 1, 3).est(0, 2, 3).llano(8, 3).vuela(3, 1).vuela(6, 3).est(1, 0, 6).llano(6, 5).est(1, 1, 4).hueco(3).arco(-1, 1, 5).llano(12, 2).puerta(6).muelle(10).gema(10, 7)
      .llano(8, 3).bicho(3).bicho(6).est(1, 2, 6).llano(12, 2).est(1, 0, 5).pon('meta', 8, 0).llano(3)
  ];
  let o, dif, tema, N, J, ondas, cam, fx, ancho, total, metaX, metaT, tMeta, primero;

  const solido = (cx, cy) => {
    if (cx < 0 || cx >= N.col.length) return true;
    if (cy < 0) return false;
    if (N.col[cx] && cy >= FILAS - N.col[cx]) return true;
    return N.puertas.some(p => p.cx === cx && p.ab < .6);
  };
  const choca = (x, y, w, h) => {
    for (let cx = Math.floor((x - w / 2) / B); cx <= Math.floor((x + w / 2 - .01) / B); cx++)
      for (let cy = Math.floor((y - h) / B); cy <= Math.floor((y - .01) / B); cy++) if (solido(cx, cy)) return true;
    return false;
  };
  function aBurbuja(p, a) { if (!a) suma(p, 'caidas'); p.bur = { a, t: 0 }; p.vx = p.vy = 0; Sonido.fx('burbuja'); }

  // Dificultad 2 y 3: más monstruos y pinchos repartidos por los tramos llanos
  function endurecer() {
    if (!dif) return;
    const fin = N.obj.find(b => b.t === 'meta').x / B - 5, ocupado = cx => N.obj.some(b => !/estrella|gema/.test(b.t) && Math.abs(b.x / B - .5 - cx) < 3.2);
    let ult = 6, k = 0;
    for (let cx = 9; cx < fin; cx++) {
      // Cuatro casillas libres antes: nunca justo donde se aterriza tras un hueco
      const llano = [-4, -3, -2, -1, 1].every(d => N.col[cx + d] === N.col[cx]);
      if (!N.col[cx] || !llano || cx - ult < (dif === 1 ? 8 : 5) || ocupado(cx)) continue;
      N.obj.push({ t: k++ % 2 ? 'bicho' : 'pincho', x: (cx + .5) * B, y: H - N.col[cx] * B - B / 2, vx: -60 }); ult = cx;
    }
  }
  function mata(b, p) { b.fuera = true; suma(p, 'bichos'); const v = p.remonta ? 2 : 1; p.n += v; Sonido.fx('pop'); fx.lanza(b.x, b.y, COLMON[tema.bicho], 14); fx.texto(b.x, b.y - 40, '+' + v); }
  const cercaDe = (p, r) => N.bichos.filter(b => !b.fuera && Math.hypot(b.x - p.x, b.y - p.y + 35) < r);
  const intocable = p => p.ef === 'fantasma' || p.ef === 'embiste';
  function poder(p) {
    const rival = J.find(q => q !== p && !q.bur && !q.dentro);
    if (p.k === 0) { p.vy = -1280; p.suelo = p.saltando = false; p.inv = Math.max(p.inv, 1); fx.lanza(p.x, p.y, '#ff9838', 16); }
    if (p.k === 1) { p.lengua = .45; for (const c of N.cosas) if (!c.ya && (c.x - p.x) * p.mira > -40 && Math.abs(c.x - p.x) < 520 && Math.abs(c.y - p.y + 35) < 300) c.im = p; }
    if (p.k === 2) Poder.efecto(p, 'saltitos', 7);
    if (p.k === 3) { ondas.push({ x: p.x, y: p.y - 40, r: 700, t: 0, c: SOL }); cercaDe(p, 700).forEach(b => mata(b, p)); }
    if (p.k === 4) Poder.efecto(p, 'embiste', 1.1);
    if (p.k === 5) { Poder.efecto(p, 'hielo', 7); ondas.push({ x: p.x, y: p.y - 40, r: 900, t: 0, c: '#9fe6ff' }); }
    if (p.k === 6) Poder.efecto(p, 'fantasma', 5);
    if (p.k === 7) Poder.efecto(p, 'peste', 7);
    if (p.k === 8) {
      ondas.push({ x: p.x, y: p.y - 40, r: 460, t: 0, c: '#ff7424' }); fx.lanza(p.x, p.y - 40, [CORAL, SOL, VERDE, AZUL, '#fff'], 50, 560); cercaDe(p, 460).forEach(b => mata(b, p));
      p.vy = -1150; p.suelo = p.saltando = false; Poder.efecto(p, 'paraguas', 4); if (rival && o.modo === 'vs' && Math.hypot(rival.x - p.x, rival.y - p.y) < 260) { rival.vx = Math.sign(rival.x - p.x || 1) * 700; rival.vy = -500; rival.aturd = .4; }
    }
    if (p.k === 9) Poder.efecto(p, 'iman', 8);
  }

  function moverJ(p, dt) {
    p.aturd = Math.max(0, p.aturd - dt); p.inv = Math.max(0, p.inv - dt); p.apl += (1 - p.apl) * Math.min(1, dt * 12);
    if (p.dentro) return;
    if (p.bur) {
      p.bur.t += dt; const d = p.bur.a ? p.bur.a.seguro : p.seguro, dx = d.x - p.x, dy = d.y - 70 - p.y, l = Math.hypot(dx, dy), v = 620 * dt;
      if (l < v + 6 || p.bur.t > 5) { p.x = d.x; p.y = d.y - 2; p.bur = null; p.inv = 1; Sonido.fx('pop'); fx.lanza(p.x, p.y - 30, '#bff0ff', 12, 200, 'bola'); }
      else { p.x += dx / l * v; p.y += dy / l * v; }
      return;
    }
    const m = mando(p.i), dir = p.aturd > 0 ? 0 : (m.der ? 1 : 0) - (m.izq ? 1 : 0);
    p.lengua = Math.max(0, (p.lengua || 0) - dt);
    if (Poder.mover(p, dt, m.podP)) poder(p);
    const rival = J.find(q => q !== p), lento = o.modo === 'vs' && rival?.ef === 'peste' && !p.remonta && Math.hypot(rival.x - p.x, rival.y - p.y) < 170 ? .55 : 1;
    // Quien pierde (por estrellas o por quedarse atrás) corre mucho más
    p.veloz = o.modo === 'vs' && !!rival && (p.remonta || (!rival.dentro && !rival.bur && rival.x - p.x > (p.veloz ? 120 : 380)) || rival.dentro);
    if (p.veloz && dir && Math.random() < .5) fx.lanza(p.x - dir * 24, p.y - azar(6, 50), ['#8dff9a', '#fff'], 1, 40, 'bola');
    p.vx = lerp(p.vx, dir * VEL * lento * (p.veloz ? 1.42 : 1), Math.min(1, dt * (p.suelo ? 14 : 8))); if (dir) p.mira = dir;
    p.corre = !!dir && p.suelo;
    p.coy = p.suelo ? .11 : p.coy - dt; p.buf = (m.arrP || m.okP) ? .13 : p.buf - dt;
    if (p.buf > 0 && p.aturd <= 0 && (p.coy > 0 || ((p.ayuda || p.ef === 'saltitos') && p.y > 120))) {
      p.vy = p.coy > 0 ? -SALTO : -620; p.buf = p.coy = 0; p.suelo = false; p.apl = 1.25; p.saltando = true; Sonido.fx('salto');
      fx.lanza(p.x, p.y, '#fff', 5, 90, 'bola');
    }
    if (p.saltando && p.vy < -350 && !m.arr && !m.ok) { p.vy = -350; p.saltando = false; }
    p.vy = Math.min(p.vy + GRAV * dt, 900);
    if (p.ef === 'embiste') { p.vx = p.mira * 760; p.vy = 0; fx.lanza(p.x - p.mira * 30, p.y - 30, ['#1fb5b0', '#ffb01f'], 1, 90, 'bola'); }
    if (p.ef === 'fantasma') p.vy = m.arr || m.ok ? (p.y > 130 ? -260 : 0) : Math.min(p.vy, 170);
    if (p.ef === 'paraguas') { p.vy = Math.min(p.vy, 170); if (p.suelo) p.eft = 0; }
    const nx = p.x + p.vx * dt;
    if (choca(nx, p.y, p.w, p.h)) p.vx = 0; else p.x = clamp(nx, 30, ancho - 30);
    let ny = p.y + p.vy * dt; const antes = p.y, suelo0 = p.suelo; p.suelo = false;
    if (p.vy >= 0) for (const q of N.pl) if (!(q.rota > 0) && p.x + p.w / 2 > q.x && p.x - p.w / 2 < q.x + q.w && antes <= q.y + 1 && ny >= q.y) { ny = q.y; p.vy = 0; p.suelo = true; q.pisada = true; }
    if (choca(p.x, ny, p.w, p.h)) {
      if (p.vy > 0) { ny = Math.floor(ny / B) * B; p.suelo = true; } else ny = Math.floor((ny - p.h) / B + 1) * B + p.h;
      p.vy = 0;
    }
    p.y = ny;
    if (p.suelo) {
      if (!suelo0) p.apl = .8;
      const cx = Math.floor(p.x / B);
      if (N.col[cx] && N.col[cx - 1] && N.col[cx + 1] && p.y >= H - N.col[cx] * B - 2) p.seguro = { x: p.x, y: p.y };
    }
    if (p.y > H + 90) aBurbuja(p, null);
  }
  function golpe(p, desde) {
    if (p.inv > 0 || intocable(p)) return;
    suma(p, 'golpes'); p.aturd = .45; p.inv = 1.6; p.vy = -480; p.vx = (p.x < desde ? -1 : 1) * 380; Sonido.fx('ay');
    if (o.modo === 'vs' && p.n > 0) { p.n--; fx.texto(p.x, p.y - 90, '-1', '#ff9ab3'); }
  }

  return {
    id: 'plataformas', n: 'Salta que salta', color: '#35b558', musica: 'plataformas',
    niveles: TEMAS.map(t => ({ n: t.n, ic: t.ic, a: t.cielo[0], b: t.cerros[1] })),
    modos: n => n === 1 ? [{ id: 'coop', n: 'Aventura', ic: 'cohete' }] : [{ id: 'coop', n: 'Juntos', ic: 'juntos', d: 'Llegad los dos al cohete' }, { id: 'vs', n: 'Duelo', ic: 'copa', d: 'Gana quien tenga más estrellas' }],
    ayuda: { mover: 'Correr', arr: 'Saltar', ok: 'Saltar', magia: 'puede volar' },
    empieza(op) {
      o = op; dif = o.dif || 0; tema = TEMAS[o.nivel]; N = new Nivel(o.js.length === 2 && o.modo === 'coop'); GUIONES[o.nivel](N); endurecer();
      ancho = N.col.length * B; fx = new Chispas(); ondas = []; cam = 0; metaT = 0; tMeta = 0; primero = null;
      const de = t => N.obj.filter(b => b.t === t);
      N.puertas = de('puerta'); N.puertas.forEach(p => p.cx = Math.floor(p.x / B)); N.botones = de('boton'); N.bichos = [...de('bicho'), ...de('vuela')]; N.muelles = de('muelle'); N.pinchos = de('pincho'); N.cosas = [...de('estrella'), ...de('gema')];
      N.bichos.forEach(b => { b.x0 = b.x; b.y0 = b.y; });
      total = N.cosas.reduce((s, c) => s + (c.t === 'gema' ? 5 : 1), 0); metaX = de('meta')[0].x;
      N.meta = de('meta')[0]; N.deco = [];
      for (let i = 3; i < N.col.length - 1; i += 4 + (i * 7) % 5) if (N.col[i] && !N.obj.some(b => Math.abs(b.x - (i + .5) * B) < 80 && /puerta|boton|muelle|meta|pincho/.test(b.t))) N.deco.push({ x: (i + .5) * B, y: H - N.col[i] * B, ic: tema.deco[i % 3], s: 80 + (i * 13) % 50 });
      J = o.js.map((j, i) => ({ ...j, x: 150 + i * 90, y: H - 2 * B, w: 42, h: 60, vx: 0, vy: 0, mira: 1, suelo: true, coy: 0, buf: 0, aturd: 0, inv: 0, apl: 1, n: 0, seguro: { x: 150 + i * 90, y: H - 2 * B } }));
      Poder.prepara(J);
    },
    mover(dt) {
      fx.mover(dt);
      if (metaT > 0) { metaT += dt; if (metaT > 1.7 && !tMeta) { tMeta = 1; this.acaba(); } return; }
      for (const p of J) moverJ(p, dt);
      // Dificultad 3: las plataformas se rompen al pisarlas y luego vuelven
      if (dif === 2) for (const q of N.pl) { if (q.rota > 0) q.rota -= dt; else if (q.pisada || q.tiem) { q.tiem = (q.tiem || 0) + dt; if (q.tiem > .9) { q.rota = 2.5; q.tiem = 0; fx.lanza(q.x + q.w / 2, q.y, tema.suelo, 12); Sonido.fx('pop'); } } }
      for (const q of N.pl) q.pisada = false;
      for (const b of N.pinchos) for (const p of J) if (!p.bur && !p.dentro && Math.abs(p.x - b.x) < 40 && p.y > b.y + 2 && p.y - p.h < b.y + 30) golpe(p, b.x);
      for (const w of ondas) w.t += dt * 2; ondas = ondas.filter(w => w.t < 1);
      if (o.modo === 'vs') Poder.remontada(J, J.map(p => p.n), 8, 3);
      for (const p of J) if (p.ef === 'peste') { cercaDe(p, 210).forEach(b => mata(b, p)); if (Math.random() < .3) fx.lanza(p.x + azar(-90, 90), p.y - azar(0, 90), ['#a8d64a', '#c8e86a'], 1, 50, 'bola'); }
      const hielo = J.find(p => p.ef === 'hielo'); N.hielo = !!hielo;
      // Estrellas atraídas: imán del bolso, lengua o ayuda para remontar
      for (const c of N.cosas) if (!c.ya) {
        for (const p of J) if (!c.im && !p.bur && !p.dentro) { const r = p.ef === 'iman' ? 380 : p.remonta ? 190 : 0; if (r && Math.hypot(c.x - p.x, c.y - p.y + 35) < r) c.im = p; }
        if (c.im) { if (c.im.bur || c.im.dentro) { c.im = null; continue; } const dx = c.im.x - c.x, dy = c.im.y - 35 - c.y, l = Math.hypot(dx, dy) || 1, v = Math.min(l, 1000 * dt); c.x += dx / l * v; c.y += dy / l * v; }
      }
      // Rebote sobre la cabeza del otro
      if (J.length === 2) for (const [a, b] of [[J[0], J[1]], [J[1], J[0]]])
        if (!a.bur && !b.bur && !a.dentro && !b.dentro && a.vy > 100 && Math.abs(a.x - b.x) < 44 && a.y < b.y - 30 && a.y > b.y - b.h - 14) { a.vy = -1000; a.saltando = false; b.apl = .55; Sonido.fx('muelle'); }
      for (const p of N.puertas) {
        const cerca = N.botones.some(b => Math.abs(b.x - p.x) < 4 * B && J.some(q => !q.bur && Math.abs(q.x - b.x) < 42 && Math.abs(q.y - b.y - 30) < 12)), a0 = p.ab;
        // No cerrar encima de alguien
        const pisada = J.some(q => !q.dentro && Math.abs(q.x - p.x) < 54);
        p.ab = clamp(p.ab + (cerca || (pisada && p.ab > .55) ? 3 : -2) * dt, 0, 1); if (a0 === 0 && p.ab > 0) Sonido.fx('puerta');
      }
      for (const b of N.bichos) {
        if (b.fuera) continue;
        if (N.hielo) { /* congelado */ } else if (b.t === 'bicho') {
          const nx = b.x + b.vx * dt * (1 + dif * .55), cx = Math.floor((nx + Math.sign(b.vx) * 26) / B), cy = Math.floor((b.y + 29) / B);
          if (solido(cx, cy) || !solido(cx, cy + 1) || Math.abs(nx - b.x0) > 200) b.vx *= -1; else b.x = nx;
        } else { b.x = b.x0 + Math.sin(G.t * (1.2 + dif * .5)) * (90 + dif * 25); b.y = b.y0 + Math.sin(G.t * 2.4) * 24; }
        for (const p of J) if (!p.bur && !p.dentro && Math.abs(p.x - b.x) < 46 && p.y > b.y - 26 && p.y - p.h < b.y + 26) {
          if (N.hielo || p.ef === 'embiste') { mata(b, p); break; }
          if (p.vy > 60 && p.y < b.y + 22) { p.vy = -620; p.saltando = false; mata(b, p); break; }
          golpe(p, b.x);
        }
      }
      for (const m of N.muelles) { m.a = Math.max(0, (m.a || 0) - dt * 3); for (const p of J) if (!p.bur && p.vy >= 0 && Math.abs(p.x - m.x) < 40 && p.y > m.y + 4 && p.y < m.y + 34 && !m.a) { p.vy = -1190; p.suelo = false; p.saltando = false; m.a = 1; Sonido.fx('muelle'); } }
      for (const c of N.cosas) if (!c.ya) for (const p of J) if (!p.bur && !p.dentro && Math.abs(p.x - c.x) < 48 && Math.abs(p.y - 32 - c.y) < 54) {
        const v = (c.t === 'gema' ? 5 : 1) * (p.remonta ? 2 : 1); c.ya = true; p.n += v; Sonido.fx(c.t); fx.lanza(c.x, c.y, c.t === 'gema' ? '#22c7d6' : SOL, 8); if (v > 1) fx.texto(c.x, c.y - 30, '+' + v, '#8cf0f2'); break;
      }
      for (const p of J) if (!p.bur && !p.dentro && Math.abs(p.x - metaX) < 40 && p.y > H - 5 * B) {
        p.dentro = true; Sonido.fx('ok'); fx.lanza(p.x, p.y - 40, [CORAL, SOL, VERDE, AZUL], 20);
        if (primero === null) { primero = p.i; if (o.modo === 'vs') { p.n += 5; fx.texto(p.x, p.y - 160, '+5'); } }
      }
      const fuera = J.filter(p => !p.dentro);
      if (primero !== null && fuera.length && o.modo === 'vs') { tMeta -= dt; if (tMeta < -15) { fuera.length = 0; } }
      if (!fuera.length) { metaT = .01; tMeta = 0; Sonido.fx('turbo'); }
      // Cámara: sigue a los dos; quien se queda atrás viaja en burbuja
      const lib = fuera.length ? fuera : J, xs = lib.map(p => p.x), med = xs.reduce((a, b) => a + b, 0) / xs.length, prim = Math.max(...xs);
      const ref = clamp(Math.max(med - W * .45, prim - W * .8), 0, ancho - W);
      cam = lerp(cam, ref, Math.min(1, dt * 5));
      if (fuera.length === 2) { const [a, b] = fuera[0].x < fuera[1].x ? fuera : [fuera[1], fuera[0]]; if (!a.bur && !b.bur && a.x < cam - 20) aBurbuja(a, b); }
    },
    acaba() {
      const n = J.map(p => p.n), s = n.reduce((a, b) => a + b, 0);
      G.finPartida(o.modo === 'vs' ? { modo: 'vs', puntos: n, maximo: total } : { maximo: total, modo: 'coop', estrellas: s >= total * .75 ? 3 : s >= total * .4 ? 2 : 1, total: s, ic: 'estrella' });
    },
    pinta(c) {
      cielo(c, ...tema.cielo);
      if (o.nivel !== 1) { icono(c, 'sol', 1090 - cam * .02, 150, 120, G.t * .1); for (let i = 0; i < 5; i++) icono(c, 'nube', ((i * 340 - cam * .12 + G.t * 8) % 1700 + 1700) % 1700 - 150, 110 + (i * 67) % 130, 110); }
      else for (let i = 0; i < 9; i++) icono(c, 'cristal', ((i * 260 - cam * .15) % 2340 + 2340) % 2340 - 150, 80 + (i * 53) % 70, 90, Math.PI);
      colinas(c, 540, 190, tema.cerros[0], cam * .25, 620); colinas(c, 640, 170, tema.cerros[1], cam * .45, 460);
      c.save(); c.translate(-cam, 0);
      const ve = x => x > cam - 120 && x < cam + W + 120;
      for (const d of N.deco) if (ve(d.x)) icono(c, d.ic, d.x, d.y - d.s / 2 + 3, d.s);
      const a = Math.max(0, Math.floor(cam / B)), z = Math.min(N.col.length, a + 23);
      for (let i = a; i < z; i++) if (N.col[i]) {
        const y = H - N.col[i] * B; c.fillStyle = tema.suelo; c.fillRect(i * B, y, B + .7, H - y); c.fillStyle = tema.suelo2;
        for (let f = 0; f < N.col[i]; f++) if ((i * 3 + (FILAS - N.col[i] + f) * 5) % 4 === 0) { c.beginPath(); c.roundRect(i * B + 14, y + f * B + 28, 30, 14, 7); c.fill(); }
      }
      for (let i = a; i < z; i++) if (N.col[i]) {
        const y = H - N.col[i] * B, iz = N.col[i - 1] !== N.col[i], de = N.col[i + 1] !== N.col[i];
        c.fillStyle = tema.cesped; c.beginPath(); c.roundRect(i * B - (iz ? 5 : 0), y - 3, B + .7 + (iz ? 5 : 0) + (de ? 5 : 0), 18, [iz ? 9 : 0, de ? 9 : 0, 0, 0]);
        for (let q = 0; q < 3; q++) { c.moveTo(i * B + 20.5 + q * 20, y + 14); c.arc(i * B + 10 + q * 20, y + 14, 10.5, 0, Math.PI); } c.fill();
      }
      for (const b of N.pinchos) if (ve(b.x)) icono(c, 'pincho', b.x, b.y - 1, 62);
      for (const q of N.pl) if (!(q.rota > 0)) { caja(c, q.x + (q.tiem ? Math.sin(G.t * 50) * 3 : 0), q.y, q.w, 22, tema.cesped, 11, 9, tema.suelo2); }
      for (const p of N.puertas) if (ve(p.x)) {
        const suelo = p.y + 30, h = suelo * (1 - p.ab);
        c.fillStyle = '#ff8a3c'; c.fillRect(p.x - 26, 0, 52, h); c.fillStyle = '#ffc21a'; for (let y = h - 40; y > 0; y -= 60) c.fillRect(p.x - 26, y, 52, 22);
        icono(c, 'juntos', p.x, h - 60, 46);
      }
      for (const b of N.botones) { const pis = J.some(q => Math.abs(q.x - b.x) < 42 && Math.abs(q.y - b.y - 30) < 12); caja(c, b.x - 34, b.y + (pis ? 22 : 12), 68, 20, CORAL, 9, 0); c.fillStyle = '#fff'; c.fillRect(b.x - 40, b.y + 27, 80, 5); if (!pis) texto(c, '▼', b.x, b.y - 20 + Math.sin(G.t * 6) * 6, 26, CORAL, 'center', '#fff'); }
      for (const m of N.muelles) { const h = m.a ? 34 + m.a * 16 : 24; c.strokeStyle = '#8b7bb0'; c.lineWidth = 6; c.beginPath(); for (let i = 0; i <= 4; i++) c.lineTo(m.x + (i % 2 ? 16 : -16), m.y + 30 - h * i / 4); c.stroke(); caja(c, m.x - 32, m.y + 24 - h, 64, 14, CORAL, 7, 3); }
      for (const k of N.cosas) if (!k.ya && ve(k.x)) icono(c, k.t, k.x, k.y + Math.sin(G.t * 3 + k.x * .02) * 5, k.t === 'gema' ? 58 : 42);
      for (const b of N.bichos) if (!b.fuera && ve(b.x)) monstruo(c, b.t === 'vuela' ? 1 : tema.bicho, b.x, b.y + 4, 56, { t: N.hielo ? b.x0 : G.t + b.x0, mx: Math.sign(b.vx || 0), color: N.hielo ? '#8fd8ff' : null });
      const my = metaT ? -Math.pow(metaT, 2.4) * 260 : 0, mm = N.meta;
      if (ve(mm.x)) {
        c.fillStyle = '#fff'; c.fillRect(mm.x - 80, mm.y + 22, 160, 10);
        const den = J.filter(p => p.dentro); icono(c, 'cohete', mm.x, mm.y - 86 + my + (metaT ? azar(-3, 3) : 0), 220);
        den.forEach((p, i) => cabeza(c, p.k, mm.x + (den.length > 1 ? (i ? 24 : -24) : 0), mm.y - 92 + my, 46));
        if (metaT) fx.lanza(mm.x, mm.y + 20 + my, [SOL, '#ff9d1c', '#fff'], 3, 160, 'bola');
      }
      for (const p of J) if (!p.dentro) {
        if (p.lengua > 0) { const l = Math.sin(p.lengua / .45 * Math.PI) * 480 * p.mira; c.strokeStyle = '#ff6f9c'; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.moveTo(p.x, p.y - 44); c.lineTo(p.x + l, p.y - 60); c.stroke(); c.fillStyle = '#ff6f9c'; c.beginPath(); c.arc(p.x + l, p.y - 60, 14, 0, TAU); c.fill(); }
        if (p.ef === 'iman' || p.remonta) { c.globalAlpha = .35 + Math.sin(G.t * 8) * .15; c.strokeStyle = p.remonta ? '#8dff9a' : '#ff5c9a'; c.lineWidth = 5; c.beginPath(); c.arc(p.x, p.y - 36, 62 - G.t * 60 % 20, 0, TAU); c.stroke(); c.globalAlpha = 1; }
        if (p.ef === 'fantasma') c.globalAlpha = .5; else if (p.inv > 0 && !p.bur && Math.floor(G.t * 14) % 2 && !p.aturd) c.globalAlpha = .5;
        personaje(c, p.k, p.x, p.y, 74, { mira: p.mira, corre: p.corre, sx: 2 - p.apl > 1.4 ? 1.4 : 2 - p.apl, sy: p.apl, ay: p.aturd > 0, feliz: !!p.bur });
        c.globalAlpha = 1;
        if (p.bur) burbuja(c, p.x, p.y - 36, 56);
        if (J.length > 1) { c.fillStyle = COLOR_J[p.i]; c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(p.x - 12, p.y - 126); c.lineTo(p.x + 12, p.y - 126); c.lineTo(p.x, p.y - 111); c.closePath(); c.stroke(); c.fill(); if (p.nombre) texto(c, nombreDe(p), p.x, p.y - 140, 21, '#fff', 'center', COLOR_J[p.i]); }
      }
      for (const w of ondas) onda(c, w.x, w.y, w.r, w.t, w.c);
      fx.pinta(c); c.restore();
      J.forEach((p, i) => marcador(c, p, i ? W - 24 : 24, 18, 'estrella', p.n, !!i));
      // Camino hasta el cohete
      c.fillStyle = 'rgba(42,26,74,.35)'; c.beginPath(); c.roundRect(460, 40, 330, 12, 6); c.fill(); icono(c, 'cohete', 798, 44, 44, .5);
      for (const p of J) cabeza(c, p.k, 460 + clamp(p.x / metaX, 0, 1) * 320, 44, 36);
      if (o.modo === 'vs' && primero !== null && !metaT) texto(c, `¡Corre! ${Math.max(0, Math.ceil(15 + tMeta))}`, W / 2, 120, 50, SOL, 'center', TINTA);
      if (o.modo === 'coop' && J.length === 2 && J.filter(p => p.dentro).length === 1) texto(c, '¡Falta tu amigo!', W / 2, 120, 44, SOL, 'center', TINTA);
    },
    informe: () => J,
    get depura() { return { J, N, metaX, total }; }
  };
})();
