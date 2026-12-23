# Guito's World

Five browser games for children aged 4 to 8, for one or two players sharing one keyboard. It works offline and needs no installation or build step.

## Run it

Double-click `index.html`. Use a current version of Chrome or Edge; it has only been tested in Chrome on Windows.

The game always starts in English. Switch to Spanish on the title screen with up/down, or in any other menu with `L`.

## Games

| Game | Together | Versus |
|---|---|---|
| **Jump Jump!** (platformer) | Both players reach the rocket | Most stars wins |
| **Zoom Zoom!** (kart racing, split screen) | Collect the target number of stars | First to finish wins |
| **Space Bubbles** (shooter) | Protect the planet | Most points wins |
| **Art Studio** (creative) | Paint a free mural or copy a mosaic | First to copy the mosaic wins |
| **Science Lab** (science in English) | Both players stand on the right answer | Most points wins |

Every game also works with one player. All of them have three difficulty levels, except the free mural.

## Controls

| Action | Player 1 | Player 2 |
|---|---|---|
| Move | `W` `A` `S` `D` | Arrow keys |
| Jump, shoot, paint, answer, turbo | `Space` | `Enter` |
| Special power | `E` | `P` |

With one player, both sets of keys work. `W` and the up arrow also jump and fire the turbo.

`Esc` pauses a game or goes back in a menu. In menus and while paused, `F` toggles full screen, `M` mutes and `L` changes the language.

Some keyboards cannot register many keys at once. If a jump is ignored while both children play, try `W` or the up arrow instead of `Space` or `Enter`.

## How it plays

- **Characters:** there are ten, each with one power that works differently in every game.
- **Magic help:** an optional setting per player, so a 4-year-old can play with an 8-year-old.
- **Catch-up help:** in versus games, a player who falls far behind gets a visible boost until the gap closes.
- **No game over:** mistakes cost time or points, never the game.
- **Badges:** each player finishes with a badge and a comment based on what they did in that game. In the mural, these appear when you exit from the pause menu.

## Voice

The game reads menus, questions and results aloud with the voices installed on the computer. A language with no installed voice stays silent, and everything else still works.

To add Spanish on Windows 11, go to **Settings > Time & language > Speech > Add voices**, then restart the browser.

## Saved data

Everything stays in the browser's `localStorage`:

- `guito`: number of players, characters, names and magic help
- `guitoMural`: the mural

Clearing the browser's site data deletes both. Cups and team wins reset when the page is reloaded.

## Project structure

Plain JavaScript drawn on one canvas, with no dependencies. The files are classic scripts rather than ES modules, because browsers block modules on pages opened from disk. They share global names, so **their order in `index.html` matters**.

| File | Contents |
|---|---|
| `js/nucleo.js` | Main loop, input, transitions, particles, saved settings |
| `js/idioma.js` | English translations and language switching |
| `js/sonido.js` | Sound effects, music and speech |
| `js/dibujos.js` | Artwork: icons, characters, karts, ships, monsters |
| `js/poderes.js` | Power names and descriptions, charging, catch-up rule |
| `js/insignias.js` | Badges and end-of-game comments |
| `js/plataformas.js` | Jump Jump! |
| `js/carreras.js` | Zoom Zoom! |
| `js/espacio.js` | Space Bubbles |
| `js/taller.js` | Art Studio |
| `js/preguntas.js` | Science Lab words and questions |
| `js/ciencias.js` | Science Lab |
| `js/menus.js` | Menus, match flow, pause and results; starts the app |
| `css/fuente.css` | Lilita One font, embedded so it works offline |

Code names and comments are in Spanish.

## Making changes

### Add a science question

Edit `js/preguntas.js`. First make sure every answer exists in `PALABRAS`:

```js
// key: [emoji or icon name, English, Spanish, fact spoken when chosen]
whale: ['🐋', 'whale', 'ballena', 'A whale is a mammal. It lives in the sea.'],
```

Then add the question to a topic in `PREGUNTAS`. Answers are lists of keys separated by spaces:

```js
// [difficulty 0-2, English, Spanish, right answers, wrong answers]
[1, 'Which animal is a mammal?', '¿Qué animal es un mamífero?', w('whale dog'), w('shark eagle frog')],
```

Give at least two wrong answers, and check that none of them could also be right. If the sentence spoken after a right answer does not fit the question, add one to `RESPUESTAS` at the end of the file.

### Add or change text

Write the text in Spanish in the code and add its English version to `EN` in `js/idioma.js`. Text drawn with `texto()` or spoken with `Sonido.di()` is translated automatically. Missing translations appear in Spanish.

Use `#` in place of a number, as in `'Conseguiste # estrellas.'`. Prefix text that must never be translated, such as a child's name, with `LITERAL`.

### Add a character

1. Add its name to `PERSONAJES` and its drawing to `ESPECIALES` in `js/dibujos.js`.
2. Add an entry to `PODERES` and an icon (`p10`, `p11`...) in `js/poderes.js`.
3. Handle its index in the `poder()` function of each game, in `casillasPoder()` in `js/taller.js`, and in `FAVORITO` in the same file.
4. Add the English text to `js/idioma.js`.

### Add a game

Create an object with the same shape as the existing games and add it to `JUEGOS` in `js/menus.js`. `js/ciencias.js` is a good example to copy. The main parts are:

- `id`, `n` (name), `color`, `musica`, `ayuda` and, if it has worlds or topics, `niveles`
- `modos(n)`: the modes available for `n` players
- `empieza(op)`, `mover(dt)` and `pinta(c)`: start, update and draw
- `informe()`: the players, used to choose badges

Call `G.finPartida(...)` to end a match. The game also needs its script in `index.html`, a tune in `js/sonido.js`, a menu picture in `js/menus.js`, power descriptions in `js/poderes.js`, and badges and tips in `js/insignias.js`.

## Known limits

- There are no automated tests in the project. After a change, play the affected game in both modes and check the browser console for errors.
- Science Lab pictures are mostly system emoji, so they look different on other operating systems.
- Science Lab follows common Year 2 topics, not a specific textbook.

## Credits

- Font: [Lilita One](https://fonts.google.com/specimen/Lilita+One), SIL Open Font License 1.1.
- The Creeper is inspired by Minecraft. Replace it before publishing the game beyond family use.
