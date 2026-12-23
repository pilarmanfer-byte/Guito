'use strict';
// Al acabar, cada participante recibe una insignia por lo que mejor ha hecho y un comentario:
// un dato real de su partida + un consejo según lo que más le ha costado.
const pl = (n, uno, varios) => (n === 1 ? uno : varios.replace('#', n));
const animo = (...f) => ({ ic: 'corazon', n: 'Nunca se rinde', v: .3, f });
const INSIGNIAS = {
  // v: cuánto destaca (gana la mayor); f: frase con el dato
  plataformas: (p, x) => [
    { ic: 'estrella', n: 'Cazaestrellas', v: p.n / x.total * (x.n === 2 ? 2 : 1.2), f: [pl(p.n, 'Conseguiste 1 estrella.', 'Conseguiste # estrellas.')] },
    { ic: 'bicho', n: 'Domamonstruos', v: (p.st.bichos || 0) / 5, f: [pl(p.st.bichos, 'Espantaste 1 monstruo.', 'Espantaste # monstruos.')] },
    { ic: 'bota', n: 'Pies seguros', v: p.st.caidas ? 0 : .62, f: ['No te caíste ni una vez.'] },
    animo(p.st.caidas ? pl(p.st.caidas, 'Te caíste 1 vez y volviste a intentarlo.', 'Te caíste # veces y siempre volviste.') : 'Llegaste hasta el final.')
  ],
  carreras: (p, x) => [
    { ic: 'rayo', n: 'Rayo veloz', v: p.fin === 1 ? 1.2 : p.fin === 2 ? .6 : 0, f: [p.fin === 1 ? '¡Llegaste en primer lugar!' : 'Llegaste en segundo lugar.'] },
    { ic: 'estrella', n: 'Cazaestrellas', v: p.n / 130, f: [pl(p.n, 'Conseguiste 1 estrella.', 'Conseguiste # estrellas.')] },
    { ic: 'volante', n: 'Volante firme', v: (p.st.fuera || 0) < 3 ? .65 : 0, f: ['Casi no te saliste de la pista.'] },
    animo('Seguiste corriendo hasta el final.')
  ],
  espacio: (p, x) => {
    const pre = p.st.tiros ? Math.min(10, Math.round((p.st.aciertos || 0) / p.st.tiros * 10)) : 0;
    return [
      { ic: 'triple', n: 'Atrapamonstruos', v: p.n / 75, f: [pl(p.n, 'Conseguiste 1 punto.', 'Conseguiste # puntos.')] },
      { ic: 'diana', n: 'Buen ojo', v: pre >= 4 ? pre / 7 : 0, f: [`Acertaste ${pre} de cada 10 pompas.`] },
      { ic: 'escudo', n: 'Gran esquivador', v: (p.st.golpes || 0) <= 1 ? .7 : 0, f: ['Casi no te tocaron.'] },
      animo(p.st.golpes ? pl(p.st.golpes, 'Te tocaron 1 vez y seguiste volando.', 'Te tocaron # veces y seguiste volando.') : 'Volaste hasta el final.')
    ];
  },
  ciencias: (p, x) => [
    { ic: 'matraz', n: 'Gran científico', v: (p.st.bien || 0) / 8, f: [pl(p.st.bien || 0, 'Acertaste 1 pregunta.', 'Acertaste # preguntas.')] },
    { ic: 'diana', n: 'A la primera', v: (p.st.primera || 0) >= 3 ? p.st.primera / 9 + ((p.st.mal || 0) ? 0 : .3) : 0, f: [pl(p.st.primera || 0, 'Acertaste 1 a la primera.', 'Acertaste # a la primera.')] },
    { ic: 'rayo', n: 'Mente veloz', v: p.st.primera >= 4 && p.st.primera > (p.st.mal || 0) && p.st.tiempo / p.st.bien < 5 ? .75 : 0, f: ['Respondiste muy rápido.'] },
    animo('Seguiste intentándolo hasta el final.')
  ],
  taller: (p, x) => x.modo === 'mural' ? [
    { ic: 'pincel', n: 'Gran pintor', v: (p.st.trazos || 0) / 8, f: [pl(p.st.trazos || 0, 'Hiciste 1 trazo.', 'Hiciste # trazos.')] },
    { ic: 'mariposa', n: 'Rey de las pegatinas', v: (p.st.sellos || 0) / 6, f: [pl(p.st.sellos || 0, 'Pusiste 1 pegatina.', 'Pusiste # pegatinas.')] },
    { ic: 'arcoiris', n: 'Mil colores', v: (p.st.colores?.size || 0) / 5, f: [pl(p.st.colores?.size || 0, 'Usaste 1 color.', 'Usaste # colores.')] }
  ] : [
    { ic: 'rayo', n: 'Manos rápidas', v: x.gana ? .9 : 0, f: ['Copiaste el dibujo antes que nadie.'] },
    { ic: 'ojo', n: 'Ojo de águila', v: p.st.bien >= 8 && (p.st.mal || 0) <= p.st.bien * .15 ? .95 : 0, f: [p.st.mal ? pl(p.st.mal, 'Solo tuviste 1 fallo.', 'Solo tuviste # fallos.') : 'No tuviste ningún fallo.'] },
    { ic: 'mosaico', n: 'Gran artista', v: (p.st.bien || 0) / 40, f: [pl(p.st.bien || 0, 'Pusiste bien 1 pieza.', 'Pusiste bien # piezas.')] },
    animo('Seguiste intentándolo hasta el final.')
  ]
};
// Consejos: el primero cuya condición se cumple
const CONSEJOS = {
  plataformas: (p, x) => [
    [p.st.caidas >= 3, 'Salta justo en el borde y caerás menos.'], [p.st.golpes >= 3, 'Cae encima de los monstruos, no de frente.'],
    [!p.st.poder, 'Prueba tu poder: ¡ayuda mucho!'], [p.n < x.total * (x.n === 2 ? .25 : .5), 'Mira hacia arriba: hay estrellas escondidas.']],
  carreras: (p, x) => [
    [p.st.fuera >= 6, 'Gira con toques cortos para no salirte.'], [p.st.giros >= 3, 'Esquiva los conos y perderás menos tiempo.'],
    [!p.st.turbos, 'Usa el turbo cuando se llene la barra.'], [!p.st.poder, 'Prueba tu poder: ¡ayuda mucho!'], [p.n < 50, 'Coge más estrellas y tendrás más turbos.']],
  espacio: (p, x) => [
    [p.st.golpes >= 4, 'Muévete más para esquivar la baba.'], [p.st.tiros > 20 && (p.st.aciertos || 0) / p.st.tiros < .12, 'Colócate debajo antes de disparar.'],
    [!p.st.poder, 'Prueba tu poder: ¡ayuda mucho!']],
  // La palabra que más ha costado, con su traducción, para repasarla en casa
  ciencias: (p, x) => { const r = p.st.repasar || [], m = r.length && r.reduce((a, b) => r.filter(v => v === b).length > r.filter(v => v === a).length ? b : a); return [[!!m, m ? `Repasa: ${PALABRAS[m][1]} = ${PALABRAS[m][2]}.` : ''], [!p.st.poder, 'Prueba tu poder: ¡ayuda mucho!']]; },
  taller: (p, x) => x.modo === 'mural' ? [[(p.st.colores?.size || 0) < 3, 'La próxima vez prueba más colores.'], [!p.st.sellos, 'Prueba también las pegatinas.'], [true, 'Ha quedado un mural único.']] : [
    [p.st.mal > p.st.bien * .4, 'Mira bien el modelo antes de pintar.'], [!p.st.poder, 'Prueba tu poder: ¡ayuda mucho!']]
};
const Insignias = {
  otorga(id, J, r, op) {
    const usadas = new Set(), res = [];
    // Quien va por detrás elige insignia primero, para que siempre destaque algo suyo
    const orden = J.map((_, i) => i).sort((a, b) => (r.gana === a) - (r.gana === b) || J[a].n - J[b].n);
    for (const i of orden) {
      const p = J[i], x = { n: J.length, modo: op.modo, total: r.maximo || 60, gana: r.gana === i };
      const l = INSIGNIAS[id](p, x).filter(m => m.v > 0).sort((a, b) => b.v - a.v), m = l.find(q => !usadas.has(q.n)) || l[0] || animo('Seguiste intentándolo hasta el final.');
      usadas.add(m.n);
      const pierde = r.modo === 'vs' && r.gana >= 0 && r.gana !== i, falta = r.puntos ? r.puntos[1 - i] - r.puntos[i] : 0, frases = [...m.f];
      if (pierde && id !== 'taller' && id !== 'carreras' && falta > 0 && falta <= (id === 'ciencias' ? 3 : 6)) frases.push('¡Estuviste muy cerca!');
      const consejo = CONSEJOS[id](p, x).find(q => q[0]);
      if (consejo) frases.push(consejo[1]);
      else if (pierde || r.estrellas === 1) frases.push('Con un poco más de práctica te saldrá mejor.');
      else frases.push((op.dif || 0) < 2 ? 'Ya puedes probar algo más difícil.' : 'Era el nivel más difícil: ¡buen trabajo!');
      res[i] = { ic: m.ic, n: m.n, frases };
    }
    return res;
  }
};
function medalla(c, ic, x, y, s, color) {
  c.save(); c.translate(x, y); c.scale(s / 100, s / 100);
  pegatina(c, [[color, S('M-34 20L-44 78-22 64-8 82 0 30zM34 20L44 78 22 64 8 82 0 30z')], ['#e79a00', rutaEstrella(0, 0, 54, 47, 16)], [SOL, E(0, 0, 43), 1], [CREMA, E(0, 0, 36), 1]], 4);
  icono(c, ic, 0, 0, 54); c.restore();
}
// Une frases ya traducidas y las reparte en líneas; el prefijo evita traducirlas otra vez
function parrafo(c, frases, x, y, ancho, t, color) {
  c.font = `${t}px "Lilita One", sans-serif`; const lineas = ['']; let n = 0;
  for (const w of frases.map(tr).join(' ').split(' ')) { const p = lineas[n] ? lineas[n] + ' ' + w : w; if (c.measureText(p).width > ancho && lineas[n]) lineas[++n] = w; else lineas[n] = p; }
  lineas.forEach((l, i) => texto(c, LITERAL + l, x, y + i * t * 1.22, t, color)); return lineas.length;
}
