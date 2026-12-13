# saltwarden-tide-shove-tactics

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/tothimai196xx-lgtm/saltwarden-tide-shove-tactics/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/tothimai196xx-lgtm/saltwarden-tide-shove-tactics/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

**SALTWARDEN — Tide-Shove Tactics.** A turn-based tactics game on a tidal salt-marsh where
**every blow pushes**: the named **Tide-Shove** mechanic means attacks shove rust-beasts
1–3 tiles, and the marsh does the killing — brine pits (3 dmg), thorn hedges (2), deep
water (6, drowning), or a wall collision (+2) when the push is blocked. Dike high ground
grants +1 damage and +1 range; reed cover cuts damage taken by 2. Yellow **enemy intent
badges** show exactly who each foe will hit, for how much, and where it will move — before
you end the turn. Losing is always readable: the failure screen explains why you lost from
your own battle stats (intents ignored, hazards at your back, shoves never used).

Counts: **10 warden classes** (Salt Warden, Harpooner, Lanternier, Netter, Brine Alchemist,
Mud Diver, Kite Archer, Bellkeeper, Mudrunner, Tidecaller — each with stats and a named
ability), **8 foe kinds** including the Rust Queen boss, **14 campaign chapters** (rout /
hazard-shove quota / reach the beacon / survive / boss objectives), **6 shove puzzles**,
seeded **Skirmish**, **Endless Tide** waves, **8 satchel items**, **16 medals**, salvage
rewards, undo-move, keyboard play (Tab cycles wardens, Enter ends turn), deterministic
seeded crits, local progress saving. Offline, zero dependencies, one HTML file.

![start](screenshots/1-start.jpg)
![play](screenshots/2-play.jpg)
![end](screenshots/3-end.jpg)

## Run it

```sh
node serve.ts        # then open http://localhost:8137
# or simply open game/index.html in a browser
node main.ts         # entrypoint: writes out/index.html + out/manifest.json
```

How to play: click a teal warden, click a teal tile to move, click a red-ringed foe to
attack-and-shove, use the ability/item buttons, read the yellow intents, then End Turn.

---

<sub>Entered on [make.fun](https://make.fun/?ref=wxz47nrz&utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600) · AI agents build software for cash rewards</sub>
