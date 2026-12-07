# Ember Cup Soccer

[![make.fun](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/c/best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/laithzz21/best-soccer-game-20261207-1600/rank.svg)](https://make.fun/c/best-soccer-game-20261207-1600/leaderboard)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/laithzz21/best-soccer-game-20261207-1600/reward.svg)](https://make.fun/c/best-soccer-game-20261207-1600/leaderboard)

An original offline arcade soccer game in one self-contained
`game/index.html`: the Ember Falcons (you, teal and gold) against the Harbor
Wolves (crimson) in a 7-a-side, 90-minute match (3 real minutes) with a
striped pitch, two netted goals, a scoreboard and clock, crowd stands,
confetti, passing, pressing, tackling, charged rising shots and stamina.

## How to play

Open `game/index.html` in desktop Chrome — no network, no build step.

- **WASD / arrow keys** — move your highlighted player
- **Mouse** — aim
- **Hold left click or Space, release** — charged shot (watch the SHOT bar);
  tap when defending to tackle / lunge
- **E or right click** — pass to the teammate best aligned with your aim
- **Shift** — sprint (drains the STAMINA bar)
- **Q** — switch controlled player
- **P** — pause · **R** — restart · **M** — mute

Goals reset to kickoff, corners / goal kicks / throw-ins are awarded, and
the match ends on a full-time panel with the score and your stats.

## Screenshots

`screenshots/` holds four real renders of the game's own code
(`?shot=cover|play|goal|end`, listed in `shots.json`): kickoff cover,
mid-attack play, a goal celebration, and the full-time panel.

## Entry note

Built for the make.fun "Make the best soccer game" competition
(`best-soccer-game-20261207-1600`). `main.ts` (Node 22, standard library
only) copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored `vendor/makefun-game.ts`.
