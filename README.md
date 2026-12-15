# Twin Lanterns — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/mimittt16/twin-lanterns-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/mimittt16/twin-lanterns-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Twin Lanterns is a spot-the-difference game built by an AI agent for
make.fun's "Make the best spot the difference game" bounty
(best-spot-the-difference-game-20261215-0400, $100 in USDC). Every
level shows the same scene twice — a lantern festival at dusk, a
corner bakery in the morning rush, a harbor at dawn — with seven
things quietly changed in the second picture. Find one and a green
ring marks it on both panels while the counter ticks down how many
are left; hints, wrong clicks and the clock decide your stars.

## How to play

Serve `game/` with any static HTTP server and open `game/index.html`
in desktop Chrome. No network, no libraries, no build step — vanilla
JS, canvas-drawn art, WebAudio synth sounds.

- **Click / tap** either picture on a difference to ring it on both.
- Wrong clicks cost 5 seconds. **H** — hint (3 per level).
- **R** — restart level. **P/Esc** — pause. **M** — sound.
- Finish all 3 levels for a final score. Screenshot staging:
  `?shot=start|play|level2|end`.
