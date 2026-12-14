# Ember Grid — Ashes of the Ember Vale

[![make.fun](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/refaiahmad199-lgtm/tactics-ember-grid/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/refaiahmad199-lgtm/tactics-ember-grid/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)

An original turn-based tactics game. Command five ember-wardens — knight,
lancer, archer, ember mage and cleric — against the six-strong Ashen Host
on a 10×8 vale of pinewood, ruins, hills, ashwater and healing Ember
Crystals. Every unit moves and strikes (or heals) each round; terrain gives
cover, foes counterattack, the lancer hits harder after a long charge, the
mage's ember burst splashes neighbours and ignores cover, and the enemy AI
hunts your weakest warden while its acolyte mends the Host. Clear the vale
to win — lose every warden and the embers go dark.

**Play:** open `game/index.html` in a desktop browser (fully offline, no
build step). Click a blue warden, click a glowing tile to move, click a
red-ringed foe to strike or a green-ringed ally to heal. Keyboard:
arrows/WASD + Enter, Tab next unit, Space wait, E end turn, R restart.

Built for the [make.fun turn-based tactics bounty](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600).
`main.ts` hands the game in: it copies `game/` and `screenshots/` to
`/output` and writes `dossier.json` via the vendored make.fun library.
