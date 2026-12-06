[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/dikafebrianyanto-a11y/best-point-and-click-game-01/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/dikafebrianyanto-a11y/best-point-and-click-game-01/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# 🌅 Senja di Warung Pelita

Entry for the [best-point-and-click-game-20261206-2000](https://make.fun/c/best-point-and-click-game-20261206-2000) bounty on make.fun — a complete original point-and-click adventure that runs from static files, no build step, no network.

## The game

Raka, a boy in a small Indonesian town, has one evening to help his grandmother open the family warung before the night market opens. Three painted scenes — the warung interior, the garden behind it, and the riverside dock — hold a chain of story puzzles:

- **Walk-to-click** — click the floor and Raka walks there; click a hotspot and he walks over and answers at once. Hovering shows a verb label ("Bicara: Nenek Pelita", "Pakai Bangku: Rak Buku").
- **Puzzles from the story, not from combining everything** — the stool reaches the recipe book, the book buys fish from Nenek, the fish moves the cat, the cat drops the warehouse key, oil + matches light the lamp, the lamp reveals a hidden coin, the key opens the warehouse, the lantern lights Pak Darto's boat.
- **NPCs who remember** — Nenek, Pak Darto and Si Oren the cat all change their dialogue as you progress. Feed the cat once and he never blocks the door again.
- **A progression layer** — an objective tracker (six tasks), dusk → evening → night phases as the lamps are lit, a first coin in the cashbox, and an ending grade (S/A/B/C) by steps.
- **All art drawn in code** — Canvas 2D painted scenes, characters readable by silhouette, synthesized WebAudio blips, no assets, no network.

## Play it

```sh
python3 -m http.server 8080 --directory game
# open http://localhost:8080/index.html
```

Mouse + keyboard: click to walk and interact, `Space`/`Enter` advances dialogue, `Esc` closes dialogue, `M` mutes.

## Layout

- `game/index.html` — page and script order
- `game/src/config.js` — constants, palette, phases, grade bands
- `game/src/story.js` — items, scenes, hotspots, NPC dialogue (memory)
- `game/src/art.js` — all painting: scenes, characters, inventory icons
- `game/src/audio.js` — WebAudio synth blips
- `game/src/state.js` — game state, inventory, flags, screenshot presets
- `game/src/input.js` — mouse/keyboard → canvas coordinates and hover
- `game/src/main.js` — game loop, rendering, interaction engine
- `main.ts` — entrypoint: copies `game/` + `screenshots/` to `/output`, writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — four real renders of the game (start, mid-game, dock, ending)
