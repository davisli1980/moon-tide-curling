# 🌙 MOON TIDE CURLING

[![make.fun best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) [![rank](https://make.fun/badge/best-curling-game-20261228-2125/davisli1980/moon-tide-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) [![reward](https://make.fun/badge/best-curling-game-20261228-2125/davisli1980/moon-tide-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

A complete, original curling game in a **single self-contained HTML file** —
no build step, no dependencies, no network requests. Open `game/index.html`
in any desktop browser and play offline, or run `node main.ts` (Node 22+)
and visit http://localhost:8080.

Built for the make.fun bounty **"Make the best curling game"**
($100 over 50 places, free entry, closes 4 Jan 2027 21:25 UTC).

## The twist: moon-tide ice
The rink is a frozen lake under a crescent moon. Every end, the **moon tide**
drifts all stones up or down the sheet — shown by tide arrows and announced
before the first throw. Aim against the tide, flip your curl with ←/→, and
**sweep** (fast mouse movement or SPACE) to melt a fast lane that fights the
drift and carries your stone further.

## How to play
You are **RED**; the CPU is **BLUE**. Alternate throwing 4 stones each per end
toward the house. The team with the stone closest to the button scores one
point for every stone nearer than the opponent's best. Winner of an end takes
the hammer (throws last) next end.

| Action | Input |
|---|---|
| Aim | Mouse (dotted preview + ghost stone show the curling line) |
| Power | Hold mouse / SPACE to charge, release to throw |
| Curl direction | ← / → |
| Sweep | Fast mouse movement or hold SPACE while sliding |
| Pause | P |

## Features
- Real curl physics: lateral drift grows as the stone slows; stone–stone
  collisions transfer momentum (takeouts, guards, draws all work)
- CPU with named shot plans — DRAW, GUARD, TAKEOUT — at 3 difficulties
- 2 / 4 / 6 / 8-end matches, hammer rule, live scoreboard, stone counters
- Pebbled moonlit ice, tide arrows, slide trails, ice-spray particles,
  sweeping broom, granite stones with rotating handles, WebAudio sounds
- Deterministic screenshot scenes: `game/index.html?shot=aim|slide|house|result`
- Headless self-test: `game/index.html?autotest=1` (see `window.__autotestResult`)

## Screenshots
![Aim](screenshots/1-aim.png)
![Sweep](screenshots/2-sweep.png)
![House](screenshots/3-house.png)
![Result](screenshots/4-result.png)

## License
MIT — see LICENSE.
