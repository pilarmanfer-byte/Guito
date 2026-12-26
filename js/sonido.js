'use strict';
// Efectos y música generados con WebAudio, y voz del sistema para quien aún no lee.
const Sonido = (() => {
  let ac, gen, mus, callado = false, tema = null, paso = 0, prox = 0, voces = {};
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  // Cada tema: ppm, melodía y bajo en notas MIDI (0 = silencio), 32 corcheas.
  const TEMAS = {
    menu: { v: 200, o: 'triangle', m: [72, 0, 76, 0, 79, 0, 76, 0, 77, 0, 81, 0, 79, 0, 0, 0, 74, 0, 77, 0, 76, 0, 72, 0, 74, 71, 74, 0, 72, 0, 0, 0], b: [48, 0, 55, 0, 48, 0, 55, 0, 53, 0, 60, 0, 48, 0, 55, 0, 50, 0, 57, 0, 48, 0, 55, 0, 55, 0, 50, 0, 48, 0, 55, 0] },
    plataformas: { v: 250, o: 'square', m: [67, 0, 72, 74, 76, 0, 74, 72, 69, 0, 72, 0, 67, 0, 0, 0, 67, 0, 72, 74, 76, 0, 79, 0, 77, 76, 74, 0, 72, 0, 0, 0], b: [48, 0, 52, 0, 55, 0, 52, 0, 53, 0, 57, 0, 48, 0, 52, 0, 48, 0, 52, 0, 57, 0, 52, 0, 55, 0, 59, 0, 48, 0, 55, 0] },
    carreras: { v: 310, o: 'sawtooth', m: [69, 69, 0, 72, 0, 69, 74, 0, 72, 0, 69, 0, 67, 0, 69, 0, 69, 69, 0, 72, 0, 76, 74, 0, 72, 0, 74, 72, 69, 0, 0, 0], b: [45, 45, 57, 45, 45, 45, 57, 45, 41, 41, 53, 41, 43, 43, 55, 43, 45, 45, 57, 45, 45, 45, 57, 45, 41, 41, 53, 41, 43, 43, 45, 0] },
    espacio: { v: 230, o: 'square', m: [64, 0, 0, 67, 71, 0, 69, 0, 67, 0, 0, 64, 66, 0, 0, 0, 64, 0, 0, 67, 71, 0, 74, 0, 72, 0, 71, 0, 69, 0, 66, 0], b: [40, 0, 40, 52, 0, 40, 52, 0, 36, 0, 36, 48, 0, 38, 50, 0, 40, 0, 40, 52, 0, 40, 52, 0, 36, 0, 36, 48, 0, 38, 50, 0] },
    ciencias: { v: 170, o: 'triangle', m: [72, 0, 0, 76, 0, 0, 79, 0, 81, 0, 79, 0, 76, 0, 0, 0, 74, 0, 0, 77, 0, 0, 81, 0, 79, 0, 76, 0, 72, 0, 0, 0], b: [48, 0, 0, 0, 55, 0, 0, 0, 53, 0, 0, 0, 48, 0, 0, 0, 50, 0, 0, 0, 57, 0, 0, 0, 55, 0, 0, 0, 48, 0, 0, 0] },
    taller: { v: 150, o: 'sine', m: [76, 0, 0, 79, 0, 0, 84, 0, 83, 0, 79, 0, 0, 0, 0, 0, 77, 0, 0, 81, 0, 0, 79, 0, 76, 0, 74, 0, 72, 0, 0, 0], b: [48, 0, 55, 0, 60, 0, 55, 0, 52, 0, 59, 0, 55, 0, 0, 0, 53, 0, 60, 0, 57, 0, 53, 0, 55, 0, 62, 0, 48, 0, 0, 0] }
  };
  function nota(f, t, d, tipo, vol, destino, f2) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(g); g.connect(destino); o.start(t); o.stop(t + d + .02);
  }
  const FX = {
    salto: t => nota(300, t, .18, 'triangle', .3, gen, 640),
    muelle: t => nota(220, t, .35, 'triangle', .35, gen, 1100),
    estrella: t => { nota(988, t, .1, 'triangle', .22, gen); nota(1319, t + .07, .2, 'triangle', .22, gen); },
    gema: t => [784, 988, 1175, 1568].forEach((f, i) => nota(f, t + i * .06, .22, 'triangle', .22, gen)),
    ay: t => nota(330, t, .3, 'triangle', .3, gen, 130),
    pop: t => nota(500, t, .1, 'sine', .4, gen, 1300),
    burbuja: t => nota(700, t, .07, 'sine', .1, gen, 1000),
    turbo: t => nota(160, t, .6, 'sawtooth', .14, gen, 900),
    menu: t => nota(560, t, .08, 'triangle', .2, gen),
    ok: t => { nota(660, t, .1, 'triangle', .25, gen); nota(990, t + .08, .16, 'triangle', .25, gen); },
    cuenta: t => nota(523, t, .2, 'triangle', .3, gen),
    ya: t => nota(1046, t, .5, 'triangle', .3, gen),
    poder: t => { nota(220, t, .35, 'sawtooth', .1, gen, 880); [659, 880, 1175].forEach((f, i) => nota(f, t + .08 + i * .06, .2, 'triangle', .2, gen)); },
    puerta: t => nota(200, t, .3, 'triangle', .25, gen, 400),
    victoria: t => [523, 659, 784, 1046, 784, 1046].forEach((f, i) => nota(f, t + i * .12, .3, 'triangle', .28, gen))
  };
  function buscaVoz() {
    const v = window.speechSynthesis?.getVoices() || [];
    // Solo voces instaladas: las remotas fallarían sin internet.
    for (const [l, pref] of [['es', /ES$/], ['en', /US$|GB$/]]) { const a = v.filter(x => x.localService && x.lang.toLowerCase().startsWith(l)); voces[l] = a.find(x => /zira|aria|jenny/i.test(x.name)) || a.find(x => pref.test(x.lang)) || a[0]; }
  }
  if (window.speechSynthesis) { buscaVoz(); speechSynthesis.addEventListener?.('voiceschanged', buscaVoz); }
  return {
    get callado() { return callado; },
    despertar() {
      if (!ac) {
        const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
        ac = new A(); gen = ac.createGain(); gen.gain.value = callado ? 0 : .6; gen.connect(ac.destination);
        mus = ac.createGain(); mus.gain.value = .16; mus.connect(gen);
      }
      if (ac.state === 'suspended') ac.resume();
    },
    alternar() { callado = !callado; if (gen) gen.gain.value = callado ? 0 : .6; if (callado) window.speechSynthesis?.cancel(); },
    fx(n) { if (ac && ac.state === 'running' && !callado) FX[n]?.(ac.currentTime); },
    musica(n) {
      if (tema === n) return;
      tema = n; paso = 0; prox = 0;
      // Suaviza el cambio entre temas para que no haya un corte brusco.
      if (mus && ac) {
        const t = ac.currentTime, nivel = mus.gain.value;
        mus.gain.cancelScheduledValues(t);
        mus.gain.setValueAtTime(nivel, t);
        mus.gain.linearRampToValueAtTime(0, t + .18);
        mus.gain.linearRampToValueAtTime(.16, t + .55);
      }
    },
    di(s) {
      const voz = voces[Idioma.actual]; if (callado || !ac) return;
      window.speechSynthesis?.cancel(); if (!voz) return;
      const u = new SpeechSynthesisUtterance(tr(s)); u.voice = voz; u.lang = voz.lang; u.rate = 1; u.pitch = 1.25; speechSynthesis.speak(u);
    },
    // Contenido educativo: siempre en inglés y un poco más despacio
    ingles(s) {
      const voz = voces.en; if (callado || !ac) return;
      window.speechSynthesis?.cancel(); if (!voz) return;
      const u = new SpeechSynthesisUtterance(s); u.voice = voz; u.lang = voz.lang; u.rate = .85; u.pitch = 1.1; speechSynthesis.speak(u);
    },
    mover() {
      if (!ac || ac.state !== 'running' || !tema || callado || G.pausa) { prox = 0; return; }
      const T = TEMAS[tema], d = 30 / T.v;
      if (prox < ac.currentTime) prox = ac.currentTime + .03;
      while (prox < ac.currentTime + .12) {
        const i = paso % 32, m = T.m[i], b = T.b[i];
        if (m) nota(hz(m), prox, d * 1.7, T.o, T.o === 'square' || T.o === 'sawtooth' ? .28 : .6, mus);
        if (b) nota(hz(b), prox, d * 1.5, 'triangle', .7, mus);
        prox += d; paso++;
      }
    }
  };
})();
