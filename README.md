# BIG SIGNAL — Spot 7 Giant Differences

A spot-the-difference game built for legibility first: two huge side-by-side
pictures, seven giant fair differences per scene, thick green found-markers,
and a FOUND / LEFT counter you can read at thumbnail size.

## Play

Open `game/index.html` in a desktop browser. No build step, no network.

- **3 scenes**: Harbor, Rocket Yard, Big Farm — each with 7 differences
  (colours flip, animals swap, objects vanish or appear).
- Click a difference in **either** picture. Wrong clicks cost 5 seconds.
- 2:00 timer per scene, pink pulsing hint ring, synthesized sound effects.
- Keyboard: `H` hint, `1/2/3` scene, `R` restart.

## Structure

- `game/index.html` — page shell and HUD
- `game/style.css` — giant-type, high-contrast layout
- `game/scenes.js` — the three SVG scenes and their difference lists
- `game/game.js` — game loop, markers, timer, hint, win state
- `game/audio.js` — WebAudio sound effects, no audio files
- `main.ts` — hands `game/` and `screenshots/` to the grader with a dossier

Original art, names and code. MIT licensed.
