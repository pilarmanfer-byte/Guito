'use strict';
// POMPAS ESPACIALES: disparos de pompas; los monstruos se van contentos flotando.
const Espacio = (() => {
  const TEMAS = [
    { n: 'Luna', ic: 'estrella', a: '#1b1450', b: '#4a35a5', suelo: '#cfc8ea', jefe: '#ff7424', f: .85 },
    { n: 'Marte', ic: 'cohete', a: '#3a1040', b: '#b8405e', suelo: '#ff8a5c', jefe: '#7a5cff', f: 1 },
    { n: 'Selva', ic: 'seta', a: '#06343f', b: '#138a78', suelo: '#46c44f', jefe: '#ff4d78', f: 1.18 }
  ];
  const OLEADAS = [['fila', 0, 7], ['lluvia', 1, 9], ['serpiente', 0, 11], ['fila', 2, 7], ['lluvia', 2, 12], ['serpiente', 1, 14]];
  const VIDAS = 10, PREMIOS = ['triple', 'rayo', 'escudo'];
  let o, dif = 0, tema, J, mon, bal, baba, prem, ondas, hielo, fx, t, ola, sale, espera, vidas, jefe, cartel, astros, fin;

  const cuantos = () => OLEADAS[ola][2] + (J.length - 1) * 4 + dif * 3;
  function nuevaOla() {
    ola++;
    if (ola < OLEADAS.length) { sale = { i: 0, t: 0 }; cartel = { s: `Oleada ${ola + 1}`, t: 1.6 }; }
    else { sale = null; const hp = Math.round((30 + J.length * 26) * [1, 1.4, 1.8][dif]); jefe = { tipo: 3, x: W / 2, y: -140, hp, max: hp, r: 105, t: 0, dis: 2, jefe: true }; mon.push(jefe); cartel = { s: '¡El jefe!', t: 2 }; Sonido.di('¡Que viene el jefe!'); }
  }
  function generar(dt) {
    const [pat, tipo] = OLEADAS[ola], n = cuantos(); sale.t -= dt;
    if (sale.t > 0 || sale.i >= n) return;
    const i = sale.i++, hp = (tipo === 2 ? 2 : 1) + (dif === 2 && i % 2 ? 1 : 0);
    if (pat === 'fila') { const c = Math.min(8, n); mon.push({ tipo, hp, r: 36, pat, x0: W / 2 + (i % c - (c - 1) / 2) * 118, y: -50 - Math.floor(i / c) * 100, x: 0, t: 0, dis: azar(4, 9) }); sale.t = .04; }
    if (pat === 'lluvia') { mon.push({ tipo, hp, r: 36, pat, x0: azar(120, W - 120), y: -50, x: 0, t: azar(0, 6), dis: azar(2, 6) }); sale.t = .95 / tema.f; }
    if (pat === 'serpiente') { mon.push({ tipo, hp, r: 34, pat, x0: W / 2, y: -50, x: 0, t: 0, dis: 99 }); sale.t = .48; }
  }
  function acierta(m, b) {
    if (b.toca) { if (b.toca.has(m)) return; b.toca.add(m); danar(m, 3, J[b.j]); return; } // pompa gigante: atraviesa
    b.fuera = true; if (b.caca) { revienta(b); return; }
    fx.lanza(b.x, b.y, '#bff0ff', 5, 120, 'bola'); if (b.tiro) suma(J[b.j], 'aciertos'); danar(m, 1, J[b.j]);
  }
  function revienta(b) { b.fuera = true; Sonido.fx('ay'); ondas.push({ x: b.x, y: b.y, r: 260, t: 0, c: '#a8d64a' }); fx.lanza(b.x, b.y, ['#a0673c', '#a8d64a'], 26, 420, 'bola'); zonaDano(b.x, b.y, 260, 4, J[b.j]); }
  function zonaDano(x, y, r, n, p) { for (const m of mon) if (!m.feliz && m.y > -30 && Math.hypot(m.x - x, m.y - y) < r + m.r) danar(m, n, p); }
  function poder(p) {
    const j = J.indexOf(p), y = p.y - 52;
    if (p.k === 0) for (let i = -3; i <= 3; i++) bal.push({ x: p.x + i * 14, y, vx: i * 130, vy: -640, r: 18, j, g: true });
    if (p.k === 1) { p.lengua = .4; for (const m of mon) if (!m.feliz && m.y < p.y && Math.abs(m.x - p.x) < 60 + m.r) danar(m, 5, p); }
    if (p.k === 2) { Poder.efecto(p, 'saltitos', 6); p.rapido = Math.max(p.rapido, 6); }
    if (p.k === 3) { ondas.push({ x: p.x, y: p.y, r: 1000, t: 0, c: SOL }); baba.length = 0; for (const m of mon) if (!m.feliz) { if (m.jefe) danar(m, 5, p); else { m.sube = .5; danar(m, 1, p); } } }
    if (p.k === 4) bal.push({ x: p.x, y: p.y - 110, vx: 0, vy: -380, r: 85, j, toca: new Set() });
    if (p.k === 5) { Poder.efecto(p, 'hielo', 5); ondas.push({ x: p.x, y: p.y, r: 1000, t: 0, c: '#9fe6ff' }); }
    if (p.k === 6) { Poder.efecto(p, 'fantasma', 6); p.triple = Math.max(p.triple, 6); }
    if (p.k === 7) bal.push({ x: p.x, y, vx: 0, vy: -460, r: 32, j, caca: true });
    if (p.k === 8) { ondas.push({ x: p.x, y: p.y, r: 430, t: 0, c: '#ff7424' }); fx.lanza(p.x, p.y, [CORAL, SOL, VERDE, AZUL, '#fff'], 60, 640); baba = baba.filter(b => Math.hypot(b.x - p.x, b.y - p.y) > 430); zonaDano(p.x, p.y, 430, 4, p); }
    if (p.k === 9) { p.escudo = true; PREMIOS.forEach((q, i) => prem.push({ t: q, x: clamp(p.x + (i - 1) * 130, 60, W - 60), y: p.y - 230 })); }
  }
  function danar(m, n, p) {
    if (m.feliz) return;
    m.hp -= n; m.bl = .12;
    if (m.hp > 0) return;
    const v = (m.jefe ? 15 : m.tipo === 2 ? 2 : 1) * (p.remonta ? 2 : 1); p.n += v; m.feliz = 0.01; Sonido.fx(m.jefe ? 'victoria' : 'pop'); fx.texto(m.x, m.y - 40, '+' + v, COLOR_J[p.i]); fx.lanza(m.x, m.y, [CORAL, SOL, VERDE, AZUL], m.jefe ? 60 : 10, m.jefe ? 500 : 220);
    if (m.jefe) { cartel = { s: '¡Bien hecho!', t: 3 }; baba.length = 0; }
    else if (Math.random() < .16) prem.push({ t: elige(PREMIOS), x: m.x, y: m.y });
  }
  function moverNave(p, dt) {
    p.at = Math.max(0, p.at - dt); p.inv = Math.max(0, p.inv - dt); p.triple = Math.max(0, p.triple - dt); p.rapido = Math.max(0, p.rapido - dt); p.cd -= dt;
    const m = mando(p.i); p.lengua = Math.max(0, (p.lengua || 0) - dt); if (Poder.mover(p, dt, m.podP, mon.some(q => !q.feliz && q.y > 60))) poder(p);
    const vm = p.ef === 'saltitos' ? 1.45 : 1, dx = p.at ? 0 : (m.der ? 1 : 0) - (m.izq ? 1 : 0), dy = p.at ? 0 : (m.aba ? 1 : 0) - (m.arr ? 1 : 0), l = dx && dy ? .72 : 1;
    p.vx = lerp(p.vx, dx * 470 * l * vm, dt * 12); p.vy = lerp(p.vy, dy * 400 * l, dt * 12);
    p.x = clamp(p.x + p.vx * dt, 60, W - 60); p.y = clamp(p.y + p.vy * dt, 330, 610);
    if ((m.ok || p.ayuda) && p.cd <= 0 && !p.at) {
      p.cd = p.rapido > 0 ? .13 : .27; Sonido.fx('burbuja');
      for (const a of p.triple > 0 ? [-.22, 0, .22] : [0]) bal.push({ x: p.x, y: p.y - 52, vx: Math.sin(a) * 720, vy: -Math.cos(a) * 720, r: p.ayuda || p.remonta ? 19 : 14, j: J.indexOf(p), g: p.ayuda || p.remonta, tiro: true }), suma(p, 'tiros');
    }
  }
  function herir(p) {
    if (p.inv > 0 || p.ef === 'fantasma') return;
    if (p.escudo) { p.escudo = false; p.inv = 1; Sonido.fx('pop'); fx.lanza(p.x, p.y, '#9fd2ff', 16, 260, 'bola'); return; }
    suma(p, 'golpes'); p.at = .9; p.inv = 2.6; Sonido.fx('ay'); fx.lanza(p.x, p.y, '#b6f24a', 14, 220, 'bola');
  }

  return {
    id: 'espacio', n: 'Pompas espaciales', color: '#6a4be0', musica: 'espacio',
    niveles: TEMAS.map(x => ({ n: x.n, ic: x.ic, a: x.a, b: x.suelo })),
    modos: n => n === 1 ? [{ id: 'coop', n: 'Misión', ic: 'escudo' }] : [{ id: 'coop', n: 'Juntos', ic: 'juntos', d: 'Proteged el planeta' }, { id: 'vs', n: 'Duelo', ic: 'copa', d: 'Gana quien consiga más puntos' }],
    ayuda: { mover: 'Volar', arr: 'Volar', ok: 'Pompas', magia: 'dispara sola y apunta' },
    empieza(op) {
      o = op; dif = o.dif || 0; tema = { ...TEMAS[o.nivel] }; tema.f *= [1, 1.28, 1.55][dif]; mon = []; bal = []; baba = []; prem = []; ondas = []; hielo = false; fx = new Chispas(); t = 0; ola = -1; sale = null; espera = .3; vidas = VIDAS; jefe = null; cartel = null; fin = 0;
      astros = Array.from({ length: 70 }, () => ({ x: azar(0, W), y: azar(0, H), v: azar(20, 110) }));
      J = o.js.map((j, i) => ({ ...j, x: o.js.length === 1 ? W / 2 : i ? W * .68 : W * .32, y: 560, vx: 0, vy: 0, cd: 0, n: 0, at: 0, inv: 0, triple: 0, rapido: 0, escudo: false })); Poder.prepara(J);
    },
    mover(dt) {
      t += dt; fx.mover(dt); if (cartel && (cartel.t -= dt) <= 0) cartel = null;
      for (const s of astros) { s.y += s.v * dt; if (s.y > H) { s.y = 0; s.x = azar(0, W); } }
      for (const p of J) moverNave(p, dt);
      for (const w of ondas) w.t += dt * 2; ondas = ondas.filter(w => w.t < 1);
      hielo = J.some(p => p.ef === 'hielo'); if (o.modo === 'vs') Poder.remontada(J, J.map(p => p.n), 10, 4);
      if (sale) generar(dt);
      const n = ola >= 0 && ola < OLEADAS.length ? cuantos() : 0;
      if (!mon.some(m => !m.feliz) && (!sale || sale.i >= n) && !fin) {
        if (jefe) { fin = .01; } else { espera -= dt; if (espera <= 0) { espera = 1; nuevaOla(); } }
      }
      if (fin) { fin += dt; if (fin > 2.4 && fin < 90) { fin = 100; this.acaba(); } }
      for (const m of mon) {
        m.t += dt; m.bl = Math.max(0, (m.bl || 0) - dt);
        if (m.feliz) { m.feliz += dt; m.y -= 190 * dt; m.x += Math.sin(m.feliz * 5) * 60 * dt; continue; }
        if (m.sube > 0) { m.sube -= dt; m.y = Math.max(-40, m.y - 480 * dt); }
        if (hielo) { m.t -= dt; continue; }
        const f = tema.f;
        if (m.jefe) { m.y = Math.min(190, m.y + 90 * dt); m.x = W / 2 + Math.sin(m.t * .7 * f) * 400; }
        else if (m.pat === 'fila') { m.y += 36 * f * dt + (m.y < 60 ? 90 * dt : 0); m.x = m.x0 + Math.sin(m.t * 1.3) * 90; }
        else if (m.pat === 'lluvia') { m.y += 82 * f * dt; m.x = m.x0 + Math.sin(m.t * 1.6) * 70; }
        else { m.y += 62 * f * dt; m.x = m.x0 + Math.sin(m.t * 1.25) * 480; }
        m.dis -= dt;
        if (m.dis <= 0 && m.y > 40 && m.y < 420) {
          if (m.jefe) { m.dis = 1.7 / f; for (const a of dif === 2 ? [-.8, -.4, 0, .4, .8] : [-.45, 0, .45]) baba.push({ x: m.x, y: m.y + 70, vx: Math.sin(a) * 210, vy: Math.cos(a) * 210, r: 17 }); }
          else { m.dis = azar(5, 9) / (1 + dif * .5); baba.push({ x: m.x, y: m.y + 30, vx: 0, vy: 190, r: 13 }); }
        }
        if (m.y > 660) {
          if (o.modo === 'vs') { m.y = -50; } else { m.fuera = true; vidas = Math.max(0, vidas - 1); Sonido.fx('ay'); fx.lanza(m.x, 660, '#ff9ab3', 16, 260); }
        }
        for (const p of J) if (Math.hypot(p.x - m.x, p.y - m.y) < m.r + 32) herir(p);
      }
      for (const b of bal) {
        if (b.g) { let mejor = null, d = 420; for (const m of mon) if (!m.feliz && m.y < b.y) { const q = Math.hypot(m.x - b.x, m.y - b.y); if (q < d) { d = q; mejor = m; } } if (mejor) b.vx = lerp(b.vx, clamp((mejor.x - b.x) * 5, -520, 520), dt * 7); }
        b.x += b.vx * dt; b.y += b.vy * dt; if (b.caca && b.y < 130) revienta(b); if (b.y < -30 - b.r) b.fuera = true;
        for (const m of mon) if (!b.fuera && !m.feliz && m.y > -30 && Math.hypot(b.x - m.x, b.y - m.y) < b.r + m.r) acierta(m, b);
        // Las pompas empujan al compañero, sin daño
        for (const p of J) if (!b.fuera && !b.toca && !b.caca && J.indexOf(p) !== b.j && Math.hypot(b.x - p.x, b.y - p.y) < 44) { b.fuera = true; p.vy = -260; fx.lanza(b.x, b.y, '#bff0ff', 6, 120, 'bola'); }
      }
      for (const b of baba) { b.x += b.vx * dt; b.y += b.vy * dt; if (b.y > H + 20) b.fuera = true; for (const p of J) if (!b.fuera && Math.hypot(b.x - p.x, b.y - p.y) < b.r + 30) { b.fuera = true; herir(p); } }
      for (const q of prem) { q.y += 120 * dt; if (q.y > H + 40) q.fuera = true; for (const p of J) if (!q.fuera && Math.hypot(q.x - p.x, q.y - p.y) < 66) { q.fuera = true; Sonido.fx('gema'); if (q.t === 'triple') p.triple = 9; if (q.t === 'rayo') p.rapido = 9; if (q.t === 'escudo') p.escudo = true; } }
      mon = mon.filter(m => !m.fuera && m.y > -400); bal = bal.filter(b => !b.fuera); baba = baba.filter(b => !b.fuera); prem = prem.filter(b => !b.fuera);
    },
    acaba() { const n = J.map(p => p.n); G.finPartida(o.modo === 'vs' ? { modo: 'vs', puntos: n } : { modo: 'coop', estrellas: vidas >= 8 ? 3 : vidas >= 4 ? 2 : 1, total: n.reduce((a, b) => a + b, 0), ic: 'triple' }); },
    pinta(c) {
      cielo(c, tema.a, tema.b);
      for (const s of astros) { c.fillStyle = s.v > 70 ? '#fff' : 'rgba(255,255,255,.5)'; c.fillRect(s.x, s.y, s.v / 28 + 1, s.v / 28 + 1); }
      c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.arc(1040, 200, 90, 0, TAU); c.fill(); c.beginPath(); c.arc(220, 330, 46, 0, TAU); c.fill();
      c.fillStyle = tema.suelo; c.beginPath(); c.ellipse(W / 2, 1080, 1250, 430, 0, 0, TAU); c.fill();
      c.fillStyle = 'rgba(42,26,74,.14)'; for (const [x, y, r] of [[300, 694, 50], [640, 682, 34], [900, 700, 60], [1130, 712, 26]]) { c.beginPath(); c.ellipse(x, y, r, r * .3, 0, 0, TAU); c.fill(); }
      if (o.modo === 'coop') { c.strokeStyle = `rgba(140,230,255,${.25 + vidas / VIDAS * .6})`; c.lineWidth = 7; c.beginPath(); c.ellipse(W / 2, 1080, 1270, 446, 0, Math.PI, TAU); c.stroke(); }
      for (const q of prem) { burbuja(c, q.x, q.y, 34, '#fff3b0'); icono(c, q.t, q.x, q.y, 40); }
      for (const m of mon) { monstruo(c, m.tipo, m.x, m.y, m.jefe ? 230 : 72, { t: m.t, feliz: m.feliz, color: hielo && !m.feliz ? '#8fd8ff' : m.jefe ? tema.jefe : null, sx: m.bl ? 1.12 : 1 }); if (m.feliz) burbuja(c, m.x, m.y, m.jefe ? 145 : 52); }
      for (const b of baba) { c.fillStyle = '#b6f24a'; c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(b.x, b.y, b.r, 0, TAU); c.fill(); c.stroke(); }
      for (const b of bal) if (b.caca) icono(c, 'p7', b.x, b.y, 80, t * 6); else burbuja(c, b.x, b.y, b.r, J[b.j].i ? '#9fd0ff' : '#ffb3ac');
      for (const p of J) {
        if (p.lengua > 0) { c.strokeStyle = '#ff6f9c'; c.lineWidth = 46 * Math.sin(p.lengua / .4 * Math.PI) + 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(p.x, p.y - 30); c.lineTo(p.x, 20); c.stroke(); }
        if (p.remonta) { c.globalAlpha = .4; burbuja(c, p.x, p.y, 74 + Math.sin(t * 8) * 5, '#8dff9a'); c.globalAlpha = 1; }
        if (p.ef === 'fantasma') c.globalAlpha = .5; else if (p.inv > 0 && !p.at && Math.floor(t * 14) % 2) c.globalAlpha = .45;
        nave(c, p.k, p.x + (p.at ? azar(-4, 4) : 0), p.y, 92, COLOR_J[p.i], p.at ? Math.sin(t * 20) * .3 : p.vx / 1700); c.globalAlpha = 1;
        if (p.nombre) texto(c, nombreDe(p), p.x, p.y + 62, 21, '#fff', 'center', COLOR_J[p.i]);
        if (p.escudo) burbuja(c, p.x, p.y, 66, '#9fd2ff');
      }
      for (const w of ondas) onda(c, w.x, w.y, w.r, w.t, w.c);
      fx.pinta(c);
      J.forEach((p, i) => marcador(c, p, i ? W - 24 : 24, 18, 'triple', p.n, !!i));
      if (o.modo === 'coop') for (let i = 0; i < VIDAS; i++) { c.globalAlpha = i < vidas ? 1 : .22; icono(c, 'corazon', W / 2 - 162 + i * 36, 46, 32); c.globalAlpha = 1; }
      if (jefe && !jefe.feliz) { c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.roundRect(W / 2 - 200, 78, 400, 18, 9); c.fill(); c.fillStyle = tema.jefe; c.beginPath(); c.roundRect(W / 2 - 200, 78, Math.max(18, 400 * jefe.hp / jefe.max), 18, 9); c.fill(); }
      if (cartel) texto(c, cartel.s, W / 2, 270, 74, SOL, 'center', TINTA);
    },
    informe: () => J,
    get depura() { return { J, mon, ola, vidas, jefe }; }
  };
})();
