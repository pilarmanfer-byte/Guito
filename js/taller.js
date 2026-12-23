'use strict';
// EL TALLER: mural libre con dos pinceles, y mosaicos para copiar (juntos o en duelo).
const Taller = (() => {
  const AL = 560, COLORES = ['#ff4b3e', '#ff9322', '#ffd21f', '#3cc24d', '#19b8c2', '#2f7dff', '#8b4dff', '#ff6fae', '#8a5230', '#2a1a4a', '#ffffff'];
  const SELLOS = ['sol', 'nube', 'arbol', 'casa', 'flor', 'mariposa', 'pez', 'estrella', 'corazon', 'cohete', 'seta', 'arcoiris'];
  const GRUESOS = [10, 22, 42];
  const FONDOS = [
    { n: 'Papel', p: c => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, W, AL); } },
    { n: 'Campo', p: c => { cielo(c, '#7ed0ff', '#dff6ff', W, AL); c.fillStyle = '#8fdc84'; c.beginPath(); c.ellipse(300, AL + 40, 700, 200, 0, 0, TAU); c.fill(); c.fillStyle = '#6fcb6c'; c.beginPath(); c.ellipse(1050, AL + 60, 620, 190, 0, 0, TAU); c.fill(); } },
    { n: 'Mar', p: c => { cielo(c, '#4fc9e8', '#1565b8', W, AL); c.fillStyle = '#f3d99b'; c.beginPath(); c.ellipse(640, AL + 60, 900, 130, 0, 0, TAU); c.fill(); } },
    { n: 'Espacio', p: c => { cielo(c, '#1a1147', '#5b3a9f', W, AL); c.fillStyle = '#fff'; for (let i = 0; i < 70; i++) c.fillRect((i * 173) % W, (i * 97) % AL, 2 + i % 3, 2 + i % 3); } }
  ];
  // Mosaicos: '.' vacío, número = color del mosaico
  const PEQ = [
    { n: 'corazón', c: ['#ff4d78', '#ffb3c6'], d: ['.1.1.', '12111', '11111', '.111.', '..1..'] },
    { n: 'seta', c: ['#ff4b3e', '#fff4dc'], d: ['.111.', '12121', '11111', '..2..', '.222.'] },
    { n: 'casa', c: ['#ff4b3e', '#ffd21f', '#2f7dff'], d: ['..1..', '.111.', '11111', '23232', '22322'] },
    { n: 'pez', c: ['#ff9322', '#2a1a4a'], d: ['.....', '.11.1', '12111', '.11.1', '.....'] },
    { n: 'barco', c: ['#fff4dc', '#ff4b3e', '#19b8c2'], d: ['..1..', '..11.', '..1..', '22222', '33333'] },
    { n: 'árbol', c: ['#3cc24d', '#ff4b3e', '#8a5230'], d: ['.111.', '11211', '12111', '..3..', '..3..'] }
  ];
  const GRA = [
    { n: 'cohete', c: ['#fff4dc', '#2f7dff', '#ff4b3e', '#ffd21f'], d: ['...33...', '..3333..', '..1221..', '..1221..', '..1111..', '.311113.', '.3.11.3.', '...44...'] },
    { n: 'mariposa', c: ['#8b4dff', '#ffd21f', '#2a1a4a'], d: ['11....11', '121..121', '12133121', '.113311.', '..1331..', '.113311.', '.121121.', '.11..11.'] },
    { n: 'gato', c: ['#ff9322', '#2a1a4a', '#ff6fae'], d: ['1......1', '11....11', '11111111', '12111121', '11133111', '11122111', '.111111.', '..1111..'] },
    { n: 'flor', c: ['#ff6fae', '#ffd21f', '#3cc24d'], d: ['..1111..', '.112211.', '.122221.', '.112211.', '..1111..', '...33...', '.3.33.3.', '..3333..'] }
  ];
  // Dibujos grandes: solo la mitad izquierda, la derecha es su reflejo
  const espejo = l => l.map(m => ({ ...m, d: m.d.map(f => f + [...f].reverse().join('')) }));
  const MAX10 = espejo([
    { n: 'oso', c: ['#a5673f', '#fff4dc', '#2a1a4a'], d: ['.11..', '11111', '11111', '11311', '11311', '11122', '11123', '11122', '.1111', '..111'] },
    { n: 'robot', c: ['#7fa6d9', '#ffd21f', '#ff4b3e'], d: ['....3', '....1', '.1111', '.1221', '.1221', '.1111', '.1133', '31111', '3.111', '..11.'] },
    { n: 'mariquita', c: ['#ff4b3e', '#2a1a4a', '#fff4dc'], d: ['...22', '..222', '..232', '.1112', '11212', '11112', '12112', '11112', '.1122', '..112'] },
    { n: 'helado', c: ['#ff8fbb', '#fff4dc', '#c98448'], d: ['...11', '..111', '.1111', '.1121', '.1111', '.2222', '..333', '..333', '...33', '....3'] }
  ]);
  const MAX12 = espejo([
    { n: 'castillo', c: ['#9aa3c7', '#ff4b3e', '#ffd21f', '#8a5230'], d: ['2.....', '11.1.1', '111111', '113111', '111111', '.11111', '.11311', '.11111', '.11114', '.11144', '.11144', '.11144'] },
    { n: 'pulpo', c: ['#8b4dff', '#2a1a4a', '#ff6fae'], d: ['...111', '..1111', '.11111', '.11211', '.11211', '.11111', '.13111', '.11122', '.11111', '1.11.1', '1.1..1', '11.1..'] },
    { n: 'unicornio', c: ['#fff4dc', '#ff8fbb', '#ffd21f', '#2a1a4a'], d: ['.....3', '.....3', '11..33', '121111', '.11111', '.11111', '.14111', '.14111', '.11111', '..1222', '..1242', '...222'] }
  ]);
  // En el mural el poder deja una pegatina del personaje rodeada de su dibujo favorito
  const FAVORITO = ['pez', 'flor', 'corazon', 'seta', 'arbol', 'nube', 'estrella', 'mariposa', 'arcoiris', 'gema'];
  let o, J, fx, mural = { f: 1, l: [] }, capa, botones, M, aviso;

  // ----- Mural -----
  function tramo(c, s, i) {
    const p = s.p, x0 = p[Math.max(0, i - 2)], y0 = p[Math.max(1, i - 1)], x = p[i], y = p[i + 1];
    c.globalCompositeOperation = s.c === 'goma' ? 'destination-out' : 'source-over';
    if (s.c === 'brillo') { for (let q = 0; q < 4; q++) { const a = (i * 7.3 + q * 2.1), r = s.w * (.3 + (i * 13 + q * 29) % 10 / 14); c.fillStyle = ['#ffd21f', '#fff3b0', '#ff9322', '#fff'][q]; c.fill(rutaEstrella(x + Math.cos(a) * r, y + Math.sin(a) * r, 3 + s.w * .16, undefined, 4)); } return; }
    c.strokeStyle = s.c === 'arco' ? `hsl(${i * 4 % 360} 95% 60%)` : s.c === 'goma' ? '#000' : s.c; c.lineWidth = s.w; c.lineCap = c.lineJoin = 'round';
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x + .01, y); c.stroke(); c.globalCompositeOperation = 'source-over';
  }
  function rehacer() { const c = capa.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, capa.width, capa.height); c.scale(2, 2); for (const s of mural.l) if (s.p) for (let i = 0; i < s.p.length; i += 2) tramo(c, s, i); }
  function guardarMural() { try { localStorage.guitoMural = JSON.stringify(mural); } catch (e) { /* lleno: el mural sigue en memoria */ } }
  function pintaMural(c, quieto) {
    FONDOS[mural.f].p(c); c.drawImage(capa, 0, 0, W, AL);
    for (const s of mural.l) if (s.q >= 0) { const T = quieto ? 0 : G.t, u = quieto ? 1 : clamp((G.t - (s.t0 ?? -9)) * 3, 0, 1); for (let i = 0; i < 7; i++) { const a = i * TAU / 7 + T * .25; icono(c, FAVORITO[s.q], s.x + Math.cos(a) * 92 * u, s.y + Math.sin(a) * 92 * u, 46 * u + 1); } personaje(c, s.q, s.x, s.y + 48, 96, { feliz: true, t: T, sy: 1 + Math.sin(T * 5) * .04 }); } else if (s.s) { const T = quieto ? 0 : G.t * 2.4 + s.x; const nac = quieto ? 1 : Math.min(1, (G.t - (s.t0 ?? -9)) * 4), sal = 1 + Math.sin(nac * Math.PI) * .25;
      const vuela = /mariposa|pez|nube|cohete/.test(s.s); icono(c, s.s, s.x + (vuela ? Math.sin(T * .7) * 8 : 0), s.y + (vuela ? Math.cos(T) * 6 : 0), s.g * sal, vuela ? 0 : Math.sin(T) * .05, s.s === 'mariposa' ? .8 + Math.sin(T * 3) * .2 : 1, 1); }
  }
  function descargar() {
    const s = document.createElement('canvas'); s.width = W; s.height = AL; const c = s.getContext('2d'); pintaMural(c, true);
    s.toBlob(b => { const a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = 'mural-guito.png'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); });
    aviso = { s: '¡Dibujo guardado!', t: 2 }; Sonido.fx('gema'); Sonido.di('Dibujo guardado');
  }
  function montarBotones() {
    botones = []; const f1 = [...COLORES.map(c => ({ c })), { c: 'arco' }, { c: 'brillo' }, { c: 'goma', ic: 'goma' }, { ac: 'grueso' }];
    const f2 = [...SELLOS.map(s => ({ s, ic: s })), { ac: 'fondo', ic: 'fondo' }, { ac: 'volver', ic: 'volver' }, { ac: 'guardar', ic: 'guardar' }, { ac: 'borrar', ic: 'papelera' }];
    [f1, f2].forEach((f, q) => { const a = 1240 / f.length; f.forEach((b, i) => botones.push({ ...b, x: 20 + a * (i + .5), y: AL + 44 + q * 74, r: 32, a })); });
  }
  const sobre = p => p.y < AL + 6 ? null : botones.find(b => Math.abs(b.x - p.x) <= b.a / 2 && Math.abs(b.y - p.y) <= 37);
  function moverMural(dt) {
    if (aviso && (aviso.t -= dt) <= 0) aviso = null;
    J.forEach((p, q) => {
      const m = mando(p.i); let ok = m.ok, okP = m.okP;
      const dx = (m.der ? 1 : 0) - (m.izq ? 1 : 0), dy = (m.aba ? 1 : 0) - (m.arr ? 1 : 0);
      // Empieza despacio para poder dibujar con detalle
      p.ac = dx || dy ? Math.min(1, p.ac + dt * 2.2) : 0; const v = (150 + 340 * p.ac) * (dx && dy ? .72 : 1) * dt; p.x += dx * v; p.y += dy * v;
      if (q === 0) { if (Raton.movido) { p.x = Raton.x; p.y = Raton.y; } if (Raton.baja) { ok = true; okP = okP || !p.rat; } p.rat = Raton.baja; }
      p.x = clamp(p.x, 8, W - 8); p.y = clamp(p.y, 8, H - 14);
      const b = sobre(p);
      if (p.pod >= 1 && m.podP && b === null) { suma(p, 'sellos'); mural.l.push({ q: p.k, x: Math.round(p.x), y: Math.round(p.y), j: p.i, t0: G.t }); fx.lanza(p.x, p.y, COLORES, 40, 480); guardarMural(); }
      Poder.mover(p, dt, m.podP && b === null, false, 5);
      if (b !== p.sob) { p.sob = b; p.man = 0; if (b) Sonido.fx('menu'); }
      if (b) {
        p.tr = null;
        if (b.ac === 'borrar') { p.man = ok ? p.man + dt : 0; if (p.man > 1.3) { p.man = -99; mural.l = []; rehacer(); guardarMural(); Sonido.fx('pop'); } }
        else if (okP) {
          Sonido.fx('ok');
          if (b.c) { p.col = b.c; p.sello = null; } if (b.s) p.sello = b.s;
          if (b.ac === 'grueso') p.g = (p.g + 1) % 3;
          if (b.ac === 'fondo') { mural.f = (mural.f + 1) % FONDOS.length; guardarMural(); }
          if (b.ac === 'volver') { for (let i = mural.l.length - 1; i >= 0; i--) if (mural.l[i].j === p.i) { mural.l.splice(i, 1); break; } rehacer(); guardarMural(); }
          if (b.ac === 'guardar') descargar();
        }
        return;
      }
      if (p.sello) { if (okP) { mural.l.push({ s: p.sello, x: Math.round(p.x), y: Math.round(p.y), g: [80, 130, 200][p.g], j: p.i, t0: G.t }); suma(p, 'sellos'); Sonido.fx('pop'); fx.lanza(p.x, p.y, COLORES, 10); guardarMural(); } return; }
      if (okP && p.col === 'goma') { for (let i = mural.l.length - 1; i >= 0; i--) { const s = mural.l[i]; if (!s.p && Math.hypot(s.x - p.x, s.y - p.y) < (s.g || 180) * .45) { mural.l.splice(i, 1); Sonido.fx('pop'); guardarMural(); break; } } }
      if (ok) {
        if (!p.tr && okP) { p.tr = { c: p.col, w: GRUESOS[p.g], p: [], j: p.i }; mural.l.push(p.tr); if (p.col !== 'goma') { suma(p, 'trazos'); (p.st.colores ??= new Set()).add(p.col); } }
        if (p.tr) { const a = p.tr.p, n = a.length; if (!n || Math.hypot(a[n - 2] - p.x, a[n - 1] - p.y) > 4) { a.push(Math.round(p.x), Math.round(p.y)); tramo(capa.getContext('2d'), p.tr, n); } }
      } else if (p.tr) { p.tr = null; guardarMural(); }
    });
    Raton.movido = false;
  }
  function pintaBotonColor(c, b, r) {
    if (b.c === 'arco') { ['#ff4b3e', '#ffd21f', '#3cc24d', '#2f7dff', '#8b4dff'].forEach((k, i) => { c.fillStyle = k; c.beginPath(); c.arc(b.x, b.y, r * (1 - i * .18), 0, TAU); c.fill(); }); }
    else if (b.c === 'brillo') { c.fillStyle = '#7a4a9e'; c.beginPath(); c.arc(b.x, b.y, r, 0, TAU); c.fill(); c.fillStyle = '#ffd21f'; c.fill(rutaEstrella(b.x, b.y, r * .8, r * .3, 4)); }
    else { c.fillStyle = b.c; c.beginPath(); c.arc(b.x, b.y, r, 0, TAU); c.fill(); }
    c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.arc(b.x, b.y, r, 0, TAU); c.stroke();
  }
  function pintarMural(c) {
    pintaMural(c); fx.pinta(c);
    c.fillStyle = '#5b4590'; c.fillRect(0, AL, W, H - AL); c.fillStyle = CREMA; c.fillRect(0, AL, W, 5);
    for (const b of botones) {
      const h = J.some(p => p.sob === b), r = h ? 33 : 28;
      if (b.ic) icono(c, b.ic, b.x, b.y, h ? 66 : 56); else if (b.c) pintaBotonColor(c, b, r);
      else { c.fillStyle = CREMA; c.beginPath(); c.arc(b.x, b.y, r, 0, TAU); c.fill(); c.fillStyle = TINTA; [5, 9, 14].forEach((q, i) => { c.beginPath(); c.arc(b.x - 15 + i * 13, b.y, q * .75, 0, TAU); c.fill(); }); }
      J.forEach((p, i) => { if ((b.c && !p.sello && p.col === b.c) || (b.s && p.sello === b.s)) { c.strokeStyle = COLOR_J[p.i]; c.lineWidth = 5; c.beginPath(); c.arc(b.x, b.y, 35, i * Math.PI, i * Math.PI + (J.length > 1 ? Math.PI : TAU)); c.stroke(); } });
    }
    for (const p of J) {
      if (!p.sob) { if (p.sello) { c.globalAlpha = .55; icono(c, p.sello, p.x, p.y, [80, 130, 200][p.g]); c.globalAlpha = 1; } else { c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.arc(p.x, p.y, GRUESOS[p.g] / 2 + 2, 0, TAU); c.stroke(); c.strokeStyle = COLOR_J[p.i]; c.lineWidth = 3; c.stroke(); } }
      icono(c, p.col === 'goma' && !p.sello ? 'goma' : 'pincel', p.x + 26, p.y - 26, 56); cabeza(c, p.k, p.x + 60, p.y - 58, 46);
      if (p.sob?.ac === 'borrar') { c.strokeStyle = CORAL; c.lineWidth = 9; c.beginPath(); c.arc(p.sob.x, p.sob.y, 38, -Math.PI / 2, -Math.PI / 2 + clamp(p.man / 1.3, 0, 1) * TAU); c.stroke(); texto(c, 'Mantén pulsado para borrar todo', W / 2, AL - 34, 32, CREMA, 'center', TINTA); }
    }
    J.forEach((p, i) => insignia(c, p, i ? W - 46 : 46, 46, i ? -1 : 1));
    if (aviso) texto(c, aviso.s, W / 2, 200, 64, SOL, 'center', TINTA);
  }

  // ----- Mosaicos -----
  const porPintar = T => { const l = []; for (let y = 0; y < M.n; y++) for (let x = 0; x < M.n; x++) if (T[y][x] !== M.obj[y][x]) l.push([x, y]); return l; };
  const mezcla = l => l.sort(() => Math.random() - .5);
  function casillasPoder(p, T) {
    const X = p.cx, Y = p.cy, n = M.n, falta = porPintar(T), todo = Array.from({ length: n }, (_, i) => i), d = ([x, y]) => Math.hypot(x - X, y - Y);
    return [
      () => { const s = X < n / 2 ? 1 : -1, v = Y < n / 2 ? 1 : -1; return todo.map(i => [X + i * s, Y + i * v]); },
      () => falta.sort((a, b) => d(a) - d(b)).slice(0, 4),
      () => mezcla(falta).slice(0, 4),
      () => { const x = Math.min(X, n - 2), y = Math.min(Y, n - 2); return [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]]; },
      () => todo.map(i => [X, i]), () => todo.map(i => [i, Y]),
      () => falta.slice(-4),
      () => [[X, Y], [X - 1, Y], [X + 1, Y], [X, Y - 1], [X, Y + 1]],
      () => [[X, Y], [X - 1, Y - 1], [X + 1, Y - 1], [X - 1, Y + 1], [X + 1, Y + 1]],
      () => { const [f] = falta, k = f && M.obj[f[1]][f[0]]; return falta.filter(([x, y]) => M.obj[y][x] === k).slice(0, 4); }
    ][p.k]().filter(([x, y]) => x >= 0 && y >= 0 && x < n && y < n);
  }
  function completa(p, q, T) {
    if (M.hecho || porPintar(T).length) return; suma(p, 'rondas');
    M.hecho = .01; M.gana = o.modo === 'vs' ? q : null; if (o.modo === 'vs') { p.n++; M.perdio = 1 - q; }
    Sonido.fx('victoria'); const r = M.zo[o.modo === 'vs' ? q : 0]; fx.lanza(r.x + r.l / 2, r.y + r.l / 2, COLORES, 60, 520);
  }
  function ronda() {
    M.i++; M.pat = M.lista[M.i]; M.n = M.pat.d.length; M.obj = M.pat.d.map(f => [...f].map(x => x === '.' ? 0 : +x)); M.hecho = 0; M.gana = null;
    M.tab = (o.modo === 'vs' ? J : [0]).map(() => M.obj.map(f => f.map(() => 0)));
    // Quien perdió la ronda anterior empieza con tres casillas puestas
    if (o.modo === 'vs' && M.perdio >= 0) { const l = porPintar(M.tab[M.perdio]).sort(() => Math.random() - .5).slice(0, 3); for (const [x, y] of l) M.tab[M.perdio][y][x] = M.obj[y][x]; }
    J.forEach((p, q) => { p.remonta = false; p.cx = o.modo === 'vs' || J.length === 1 ? 0 : q ? M.n - 1 : 0; p.cy = 0; p.ult = 1; p.rep = 0; });
    Sonido.di('Copia el dibujo: ' + M.pat.n);
  }
  function moverMosaico(dt) {
    if (M.hecho) {
      M.hecho += dt; if (M.hecho < 2.3) return;
      const pt = J.map(p => p.n);
      if (o.modo === 'vs' ? Math.max(...pt) >= M.meta : M.i >= M.meta - 1) { if (!M.fin) { M.fin = true; G.finPartida(o.modo === 'vs' ? { modo: 'vs', puntos: pt } : { modo: 'coop', estrellas: 3, texto: '¡Qué artistas!' }); } }
      else ronda();
      return;
    }
    if (o.modo === 'vs') Poder.remontada(J, M.tab.map(T => -porPintar(T).length), M.n, 2);
    J.forEach((p, q) => {
      const m = mando(p.i), T = M.tab[o.modo === 'vs' ? q : 0], alg = m.izq || m.der || m.arr || m.aba;
      let pulso = m.izqP || m.derP || m.arrP || m.abaP; if (pulso) p.rep = .32; else if (alg && (p.rep -= dt) <= 0) { pulso = true; p.rep = .14; }
      if (pulso) { p.cx = clamp(p.cx + (m.der ? 1 : 0) - (m.izq ? 1 : 0), 0, M.n - 1); p.cy = clamp(p.cy + (m.aba ? 1 : 0) - (m.arr ? 1 : 0), 0, M.n - 1); Sonido.fx('menu'); }
      // Con la tecla de pintar apretada se rellenan las casillas vacías al pasar
      const arrastra = pulso && m.ok && !m.okP && !T[p.cy][p.cx];
      if (!M.hecho && Poder.mover(p, dt, m.podP)) {
        const z = M.zo[o.modo === 'vs' ? q : 0], a = z.l / M.n;
        for (const [x, y] of casillasPoder(p, T)) { T[y][x] = M.obj[y][x]; fx.lanza(z.x + (x + .5) * a, z.y + (y + .5) * a, COLORES, 5, 180); }
        completa(p, q, T);
      }
      if (!(m.okP || arrastra) || M.hecho) return;
      const a = T[p.cy][p.cx], k = M.pat.c.length, bien = M.obj[p.cy][p.cx];
      if (p.ayuda || p.remonta) T[p.cy][p.cx] = bien;
      else if (!a) T[p.cy][p.cx] = p.ult;
      else { const s = a % k + 1; T[p.cy][p.cx] = s === p.ult ? 0 : s; } // recorre los demás colores y vacía
      const nu = T[p.cy][p.cx]; if (nu && nu === bien) { p.ult = nu; suma(p, 'bien'); Sonido.fx('estrella'); } else { if (nu && !arrastra) suma(p, 'mal'); Sonido.fx('pop'); }
      completa(p, q, T);
    });
  }
  function rejilla(c, T, x, y, l, guia, baila) {
    const n = M.n, a = l / n; caja(c, x - 12, y - 12, l + 24, l + 24, '#fffaf0', 18, 8);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const v = T[j][i], s = baila ? Math.sin(G.t * 9 + i + j) * 4 : 0; c.fillStyle = v ? M.pat.c[v - 1] : '#e9e0f2';
      c.beginPath(); c.roundRect(x + i * a + 2, y + j * a + 2 + s, a - 4, a - 4, a * .16); c.fill();
      if (v && M.pat.c[v - 1] === '#fff4dc') { c.strokeStyle = '#d9c9a4'; c.lineWidth = 2; c.stroke(); }
      if (guia && v && v === M.obj[j][i]) { c.fillStyle = 'rgba(255,255,255,.75)'; c.fill(rutaEstrella(x + (i + .5) * a, y + (j + .5) * a + s, a * .16, a * .07, 4)); }
      if (guia && v && v !== M.obj[j][i]) { c.strokeStyle = 'rgba(42,26,74,.5)'; c.lineWidth = 4; c.beginPath(); const X = x + (i + .5) * a, Y = y + (j + .5) * a, r = a * .13; c.moveTo(X - r, Y - r); c.lineTo(X + r, Y + r); c.moveTo(X + r, Y - r); c.lineTo(X - r, Y + r); c.stroke(); }
    }
  }
  function pintarMosaico(c) {
    cielo(c, '#ffb45e', '#ff8f6b'); colinas(c, 700, 150, '#ff7a5c', 0, 600);
    const vs = o.modo === 'vs', lt = vs ? 260 : 380, xt = vs ? W / 2 - 130 : 130;
    texto(c, '¡Copia el dibujo!', W / 2, 38, 42, CREMA, 'center', TINTA);
    rejilla(c, M.obj, xt, vs ? 230 : 180, lt);
    M.zo = vs ? [{ x: 50, y: 170, l: 390 }, { x: W - 440, y: 170, l: 390 }] : [{ x: 640, y: 120, l: 510 }];
    M.tab.forEach((T, q) => rejilla(c, T, M.zo[q].x, M.zo[q].y, M.zo[q].l, true, M.hecho && (!vs || M.gana === q)));
    J.forEach((p, q) => {
      const z = M.zo[vs ? q : 0], a = z.l / M.n;
      if (!M.hecho) { c.strokeStyle = '#fff'; c.lineWidth = 11; c.beginPath(); c.roundRect(z.x + p.cx * a, z.y + p.cy * a, a, a, a * .2); c.stroke(); c.strokeStyle = COLOR_J[p.i]; c.lineWidth = 6; c.stroke(); cabeza(c, p.k, z.x + (p.cx + (q && !vs ? 1 : 0)) * a, z.y + p.cy * a - 6, 46);
        const X = xt + p.cx * lt / M.n, Y = (vs ? 230 : 180) + p.cy * lt / M.n; c.strokeStyle = COLOR_J[p.i]; c.lineWidth = 5; c.beginPath(); c.roundRect(X + q * 3, Y + q * 3, lt / M.n - q * 6, lt / M.n - q * 6, 8); c.stroke(); }
      if (vs) { marcador(c, p, q ? W - 150 : 150, 62, 'copa', p.n, !!q); personaje(c, p.k, z.x + z.l / 2, 706, 100, { feliz: M.gana === q, corre: M.gana === q }); }
      else insignia(c, p, q ? 520 : 100, 640, q ? 1 : -1, 32), personaje(c, p.k, 240 + q * 140, 700, 100, { feliz: M.hecho > 0, corre: M.hecho > 0 });
    });
    if (!vs) for (let i = 0; i < M.meta; i++) { c.globalAlpha = i < M.i + (M.hecho ? 1 : 0) ? 1 : .3; icono(c, 'estrella', 1000 + i * 64, 58, 54); c.globalAlpha = 1; }
    fx.pinta(c);
  }

  return {
    id: 'taller', n: 'El taller', color: '#ff9322', musica: 'taller',
    modos: n => n === 1 ? [{ id: 'mural', n: 'Mural', ic: 'pincel', d: 'Pinta lo que quieras' }, { id: 'coop', n: 'Mosaicos', ic: 'mosaico', d: 'Copia el dibujo' }]
      : [{ id: 'mural', n: 'Mural', ic: 'pincel', d: 'Pintad lo que queráis' }, { id: 'coop', n: 'Mosaico juntos', ic: 'juntos', d: 'Copiad el dibujo' }, { id: 'vs', n: 'Mosaico duelo', ic: 'copa', d: 'Gana quien lo copie antes' }],
    ayuda: { mover: 'Mover', arr: 'Mover', ok: 'Pintar', magia: 'pone el color correcto en los mosaicos' },
    sinCuenta: op => op.modo === 'mural',
    empieza(op) {
      o = op; fx = new Chispas(); aviso = null;
      J = o.js.map((j, i) => ({ ...j, x: o.js.length === 1 ? 640 : i ? 860 : 420, y: 300, ac: 0, col: COLORES[i ? 5 : 0], g: 1, sello: null, tr: null, n: 0, man: 0 })); Poder.prepara(J);
      if (o.modo === 'mural') {
        if (!capa) { capa = document.createElement('canvas'); capa.width = W * 2; capa.height = AL * 2; try { const d = JSON.parse(localStorage.guitoMural); if (d && Array.isArray(d.l)) { mural = d; mural.f = clamp(d.f | 0, 0, 3); mural.l.forEach(s => delete s.t0); } } catch (e) { /* mural nuevo */ } rehacer(); }
        montarBotones(); Raton.movido = false;
      } else { const d = o.dif || 0, l = (o.modo === 'vs' ? [PEQ, GRA, MAX10] : [GRA, MAX10, MAX12])[d].slice().sort(() => Math.random() - .5); M = { i: -1, meta: o.modo === 'vs' ? [2, 2, 1][d] : [3, 2, 2][d], lista: l, zo: [], perdio: -1 }; ronda(); M.zo = [{ x: 0, y: 0, l: 1 }, { x: 0, y: 0, l: 1 }]; }
    },
    mover(dt) { fx.mover(dt); o.modo === 'mural' ? moverMural(dt) : moverMosaico(dt); },
    pinta(c) { o.modo === 'mural' ? pintarMural(c) : pintarMosaico(c); },
    informe: () => J,
    // Al salir del mural también hay insignia, si se ha pintado algo
    despedida: () => o.modo === 'mural' && J.some(p => p.st.trazos || p.st.sellos) ? { modo: 'coop', estrellas: 3, texto: '¡Qué artistas!' } : null,
    get depura() { return { J, M, mural, botones }; }
  };
})();
