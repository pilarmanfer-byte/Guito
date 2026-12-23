'use strict';
// Idiomas. Los textos del código están en español y son la clave; aquí va su versión inglesa.
// texto() y Sonido.di() traducen solos: al añadir un texto nuevo basta con ponerlo en EN.
const EN = {
  'El mundo de Guito': "Guito's World", 'Un jugador': 'One player', 'Dos jugadores': 'Two players', '1 jugador': '1 player', '2 jugadores': '2 players',
  'Elige con  ◀ ▶  y pulsa ESPACIO o ENTER   ·   F: pantalla completa': 'Choose with  ◀ ▶  and press SPACE or ENTER   ·   F: full screen',
  'Elige tu personaje': 'Choose your character', 'Elegid vuestro personaje': 'Choose your characters', 'Elegid personaje': 'Choose your characters',
  'Con ayuda mágica': 'Magic help on', 'Sin ayuda': 'Magic help off', 'Ayuda mágica: SÍ': 'Magic help: ON', 'Ayuda mágica: NO': 'Magic help: OFF',
  '¡Listo!': 'Ready!', 'ESPACIO o ENTER': 'SPACE or ENTER', 'ESPACIO': 'SPACE', 'ENTER': 'ENTER', '¿A qué jugamos?': 'What shall we play?', 'Tus teclas': 'Your keys', '¡Vamos allá!': "Let's go!",
  '¡Ya!': 'Go!', 'Pausa': 'Paused', 'Seguir': 'Continue', 'Otra vez': 'Play again', 'Salir': 'Exit', 'Otro juego': 'Games',
  '¡Empate!': "It's a tie!", '¡Lo habéis logrado!': 'You did it!', '¡Lo has logrado!': 'You did it!', '¡Muy bien!': 'Well done!', '¡Genial!': 'Awesome!', '¡Primero!': 'First place!', '¡Qué artistas!': 'Great artists!',
  'Gato': 'Cat', 'Rana': 'Frog', 'Conejo': 'Bunny', 'Oso': 'Bear', 'Dino': 'Dino', 'Pingüino': 'Penguin', 'Esqueleto': 'Skeleton', 'Caca': 'Poop', 'Creeper': 'Creeper', 'Macarrón': 'Macaroni',
  'Juntos': 'Together', 'Duelo': 'Versus', 'Aventura': 'Adventure', 'Misión': 'Mission', 'Carrera': 'Race', 'Estrellas': 'Stars', 'Mural': 'Mural', 'Mosaicos': 'Mosaics', 'Mosaico juntos': 'Team mosaic', 'Mosaico duelo': 'Mosaic race',
  'Salta que salta': 'Jump Jump!', 'Llegad los dos al cohete': 'Both reach the rocket', 'Gana quien tenga más estrellas': 'The most stars wins', 'Pradera': 'Meadow', 'Cueva': 'Cave', 'Dulces': 'Candy',
  'Correr': 'Run', 'Saltar': 'Jump', 'puede volar': 'you can fly', '¡Falta tu amigo!': 'Wait for your friend!',
  'A todo gas': 'Zoom Zoom!', 'Gana quien llegue primero': 'The first to finish wins', 'Playa': 'Beach', 'Nieve': 'Snow', 'Noche': 'Night', 'Girar': 'Steer', 'Turbo': 'Turbo', 'no se sale de la pista': 'you stay on the track', '¡Meta!': 'Finish!',
  'Pompas espaciales': 'Space Bubbles', 'Proteged el planeta': 'Protect the planet', 'Gana quien consiga más puntos': 'The most points wins', 'Luna': 'Moon', 'Marte': 'Mars', 'Selva': 'Jungle', 'Volar': 'Fly', 'Pompas': 'Bubbles', 'dispara sola y apunta': 'shoots and aims for you',
  '¡El jefe!': 'The boss!', '¡Que viene el jefe!': 'Here comes the boss!', '¡Bien hecho!': 'Well done!',
  'El taller': 'Art Studio', 'Pinta lo que quieras': 'Paint anything you like', 'Pintad lo que queráis': 'Paint anything you like', 'Copia el dibujo': 'Copy the picture', 'Copiad el dibujo': 'Copy the picture', 'Gana quien lo copie antes': 'The first to copy it wins', '¡Copia el dibujo!': 'Copy the picture!',
  'Mover': 'Move', 'Pintar': 'Paint', 'pone el color correcto en los mosaicos': 'picks the right color in mosaics', '¡Dibujo guardado!': 'Picture saved!', 'Dibujo guardado': 'Picture saved', 'Mantén pulsado para borrar todo': 'Hold to erase everything',
  'Escribe tu nombre': 'Type your name', '¿Cómo te llamas?': "What's your name?", '¿Cómo os llamáis?': 'What are your names?', 'Borrar': 'Delete', 'ENTER: ¡Listo!': 'ENTER: Done!',
  'Fácil': 'Easy', 'Medio': 'Medium', 'Difícil': 'Hard', 'Reunid muchas estrellas': 'Collect lots of stars', 'Reúne muchas estrellas': 'Collect lots of stars', '¡Súper veloz!': 'Super speed!',
  'oso': 'bear', 'robot': 'robot', 'mariquita': 'ladybug', 'helado': 'ice cream', 'castillo': 'castle', 'pulpo': 'octopus', 'unicornio': 'unicorn',
  // Insignias
  'Cazaestrellas': 'Star Hunter', 'Domamonstruos': 'Monster Tamer', 'Pies seguros': 'Sure Feet', 'Nunca se rinde': 'Never Gives Up', 'Rayo veloz': 'Lightning Fast', 'Volante firme': 'Steady Driver',
  'Atrapamonstruos': 'Monster Catcher', 'Buen ojo': 'Sharp Shooter', 'Gran esquivador': 'Super Dodger', 'Gran pintor': 'Great Painter', 'Rey de las pegatinas': 'Sticker Star', 'Mil colores': 'Color Master', 'Manos rápidas': 'Quick Hands', 'Ojo de águila': 'Eagle Eye', 'Gran artista': 'Great Artist',
  'Conseguiste # estrella.': 'You got # star.', 'Conseguiste # estrellas.': 'You got # stars.', 'Espantaste # monstruo.': 'You beat # monster.', 'Espantaste # monstruos.': 'You beat # monsters.',
  'No te caíste ni una vez.': "You didn't fall even once.", 'Te caíste # vez y volviste a intentarlo.': 'You fell # time and tried again.', 'Te caíste # veces y siempre volviste.': 'You fell # times and always came back.', 'Llegaste hasta el final.': 'You made it to the end.',
  '¡Llegaste en primer lugar!': 'You came first!', 'Llegaste en segundo lugar.': 'You came second.', 'Casi no te saliste de la pista.': 'You stayed on the track very well.', 'Seguiste corriendo hasta el final.': 'You kept racing to the end.',
  'Conseguiste # punto.': 'You got # point.', 'Conseguiste # puntos.': 'You got # points.', 'Casi no te tocaron.': 'You hardly got hit.', 'Te tocaron # vez y seguiste volando.': 'You got hit # time and kept flying.', 'Te tocaron # veces y seguiste volando.': 'You got hit # times and kept flying.', 'Volaste hasta el final.': 'You flew to the very end.',
  'Hiciste # trazo.': 'You painted # line.', 'Hiciste # trazos.': 'You painted # lines.', 'Pusiste # pegatina.': 'You placed # sticker.', 'Pusiste # pegatinas.': 'You placed # stickers.', 'Usaste # color.': 'You used # color.', 'Usaste # colores.': 'You used # colors.',
  'Copiaste el dibujo antes que nadie.': 'You finished the picture first.', 'Solo tuviste # fallo.': 'You made only # mistake.', 'Solo tuviste # fallos.': 'You made only # mistakes.', 'No tuviste ningún fallo.': "You didn't make any mistakes.", 'Pusiste bien # pieza.': 'You placed # piece correctly.', 'Pusiste bien # piezas.': 'You placed # pieces correctly.', 'Seguiste intentándolo hasta el final.': 'You kept trying to the end.',
  '¡Estuviste muy cerca!': 'It was very close!', 'Salta justo en el borde y caerás menos.': 'Jump right at the edge to fall less.', 'Cae encima de los monstruos, no de frente.': 'Land on top of monsters, not into them.', 'Prueba tu poder: ¡ayuda mucho!': 'Try your power: it helps a lot!', 'Mira hacia arriba: hay estrellas escondidas.': 'Look up: there are hidden stars.',
  'Gira con toques cortos para no salirte.': 'Steer with short taps to stay on track.', 'Esquiva los conos y perderás menos tiempo.': 'Dodge the cones to save time.', 'Usa el turbo cuando se llene la barra.': 'Use turbo when the bar is full.', 'Coge más estrellas y tendrás más turbos.': 'Grab more stars to get more turbos.',
  'Muévete más para esquivar la baba.': 'Move more to dodge the slime.', 'Colócate debajo antes de disparar.': 'Get underneath before you shoot.', 'La próxima vez prueba más colores.': 'Next time, try more colors.', 'Prueba también las pegatinas.': 'Try the stickers too.', 'Ha quedado un mural único.': 'Your mural is one of a kind.', 'Mira bien el modelo antes de pintar.': 'Look closely at the picture before painting.',
  'Con un poco más de práctica te saldrá mejor.': 'With a bit more practice you will do even better.', 'Ya puedes probar algo más difícil.': "You're ready to try something harder.", 'Era el nivel más difícil: ¡buen trabajo!': 'That was the hardest level: good job!',
  'Laboratorio': 'Science Lab', 'Busca la respuesta correcta': 'Find the right answer', 'Id los dos a la respuesta': 'Both go to the answer', 'Gana quien sepa más': 'The most points wins', 'Responder': 'Answer', 'quita una respuesta falsa': 'removes a wrong answer',
  'Animales': 'Animals', 'Plantas': 'Plants', 'El cuerpo': 'My Body', 'Materiales': 'Materials', 'De todo': 'Mix',
  'corre como un rayo': 'runs like lightning', 'responde desde lejos': 'answers from far away', 'corre a saltos': 'hops around faster', 'espanta una respuesta falsa': 'scares off a wrong answer', 'puntos dobles': 'double points', 'congela una respuesta falsa': 'freezes a wrong answer', 'si fallas, no pasa nada': 'one mistake is free', 'atufa una respuesta falsa': 'stinks out a wrong answer', 'explota una respuesta falsa': 'pops a wrong answer', 'saca una pista del bolso': 'pulls out a hint',
  'Gran científico': 'Great Scientist', 'A la primera': 'First Try', 'Mente veloz': 'Quick Mind', 'Acertaste # pregunta.': 'You got # question right.', 'Acertaste # preguntas.': 'You got # questions right.', 'Acertaste # a la primera.': 'You got # right on the first try.', 'Respondiste muy rápido.': 'You answered very quickly.',
  '¡Remonta!': 'Catch up!', '¡A remontar!': 'Catch up!', 'pegatina de tu personaje': 'sticker of your character',
  'Salto felino': 'Cat leap', 'salto altísimo': 'super high jump', 'salta por encima de todo': 'leaps over everything', '7 pompas que persiguen': '7 chasing bubbles', 'pinta en diagonal': 'paints a diagonal',
  'Lengua larga': 'Long tongue', 'atrapa estrellas de lejos': 'grabs faraway stars', 'se engancha al de delante': 'pulls you to the car ahead', 'lengüetazo hacia arriba': 'giant lick upwards', 'pinta 4 casillas cercanas': 'paints 4 nearby squares',
  'Saltitos': 'Bunny hops', 'salta también en el aire': 'jump again in the air', 'tres saltos con turbo': 'three turbo hops', 'más rápido y más pompas': 'faster with more bubbles', 'pinta 4 casillas saltando': 'hops and paints 4 squares',
  'Gran rugido': 'Big roar', 'asusta a los monstruos': 'scares monsters away', 'frena a los de delante': 'slows cars ahead', 'empuja a los monstruos': 'pushes monsters back', 'pinta un bloque': 'paints a block',
  'Dino furia': 'Dino dash', 'embiste y vuela recto': 'charges straight ahead', 'se vuelve gigante': 'grows gigantic', 'pompa gigante': 'giant bubble', 'pinta una columna': 'paints a column',
  'Hielo': 'Ice power', 'congela a los monstruos': 'freezes monsters', 'patina muy rápido': 'super fast sliding', 'pinta una fila': 'paints a row',
  'Fantasma': 'Ghost mode', 'flota y nadie le toca': "floats, can't be touched", 'atraviesa todo': 'goes through everything', 'nadie le toca': "can't be touched", 'pinta 4 casillas ocultas': 'paints 4 hidden squares',
  'Peste': 'Stink power', 'nube que espanta monstruos': 'cloud that scares monsters', 'deja cacas en la pista': 'drops poops on the track', 'bomba apestosa': 'stink bomb', 'pinta una cruz': 'paints a plus',
  '¡Bum!': 'Boom!', 'explota y baja en paraguas': 'boom, then umbrella glide', 'explosión de confeti': 'confetti explosion', 'gran explosión': 'big explosion', 'pinta una equis': 'paints an X',
  'Bolso mágico': 'Magic bag', 'atrae las estrellas': 'attracts stars', 'imán de estrellas dobles': 'double star magnet', 'saca premios del bolso': 'pulls out prizes', 'pinta 4 del mismo color': 'paints 4 of one color',
  'corazón': 'heart', 'seta': 'mushroom', 'casa': 'house', 'pez': 'fish', 'barco': 'boat', 'árbol': 'tree', 'cohete': 'rocket', 'mariposa': 'butterfly', 'gato': 'cat', 'flor': 'flower'
};
const ordinal = n => n + (['th', 'st', 'nd', 'rd'][n] || 'th');
// Textos con partes variables
const EN_PARTES = [
  [/^Repasa: (.+)$/, a => `Practise this word: ${a}`],
  [/^Acertaste (\d+) de cada 10 pompas\.$/, a => `You hit ${a} out of every 10 bubbles.`],
  [/^Vuelta (.+)$/, a => `Lap ${a}`], [/^Oleada (\d+)$/, a => `Wave ${a}`], [/^¡Corre! (\d+)$/, a => `Hurry! ${a}`], [/^(\d+)º$/, a => ordinal(+a)],
  [/^¡Llegas en el puesto (\d+)!$/, a => `You finished ${ordinal(+a)}!`],
  [/^¡Gana (.+)!$/, a => `${tr(a)} wins!`], [/^Copia el dibujo: (.+)$/, a => `Copy the picture: ${tr(a)}`], [/^Pulsa (.+) para jugar$/, a => `Press ${tr(a)} to play`],
  [/^Ayuda: (.+)$/, a => `Help: ${tr(a)}`], [/^(◀ ▶|A D) {2}(.+)$/, (k, a) => `${k}  ${tr(a)}`], [/^(.+?)\. (.*)$/, (a, b) => `${tr(a)}. ${tr(b)}`]
];
const Idioma = {
  actual: 'en', // siempre se empieza en inglés; no se recuerda el cambio a propósito
  poner(l) {
    this.actual = l; document.documentElement.lang = l; document.title = tr('El mundo de Guito');
    lienzo.setAttribute('aria-label', l === 'en' ? "Guito's World: keyboard games for one or two players" : 'El mundo de Guito: juegos de teclado para uno o dos jugadores');
  },
  cambiar() { this.poner(this.actual === 'en' ? 'es' : 'en'); Sonido.fx('ok'); Sonido.di(this.actual === 'en' ? 'English' : 'Español'); }
};
// Lo que va detrás de LITERAL (los nombres de los niños) no se traduce: Luna no es Moon
const LITERAL = '\u2060', memoEN = new Map();
function tr(s) {
  if (typeof s !== 'string' || !s) return s;
  if (Idioma.actual === 'es' || s[0] === LITERAL) return s.replaceAll(LITERAL, '');
  if (s in EN) return EN[s];
  let r = memoEN.get(s);
  if (r === undefined) {
    const clave = s.replace(/\d+/, '#'); // frases con un número
    if (clave !== s && clave in EN) r = EN[clave].replace('#', /\d+/.exec(s)[0]);
    else for (const [re, f] of EN_PARTES) { const m = re.exec(s); if (m) { r = f(...m.slice(1)); break; } }
    r ??= s; memoEN.set(s, r);
  }
  return r;
}
