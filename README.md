# Ninth Lantern — Tidebound Tactics

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/Erwansyah88/best-turn-based-tactics-game-20261213-1600/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/Erwansyah88/best-turn-based-tactics-game-20261213-1600/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

A turn-based tactics game on a drowning coast. Eight lanterns have gone dark
and the drowned husks walk the shore — lead four lantern-keepers across three
flooding maps, light every lantern (or cut down every husk), and relight the
coast before the rising tide takes it, and you with it.

![Battle on the Shallows](screenshots/1-battle.jpg)

## Signature mechanics

- **The rising tide** — every round ends with the sea claiming a new row of
  the shore. Pale 🌊 tiles are next round's flood forecast: anyone standing
  there takes 3 damage and is washed inland. Flooded tiles cost double move,
  and Sef's Surge can shove husks straight into the water for bonus damage.
- **Initiative order** — heroes and husks interleave by speed (Pip the Runner
  acts first, the Anchor Brute last). Each activation is move-then-one-action:
  attack, skill, light a lantern, or wait. Positioning is the whole game.
- **Flanking & rock cover** — +2 damage when an ally stands beside your
  target; a foe beside a rock takes −2 from ranged attacks. Armor subtracts
  from every hit, and Mara's Aegis can shield the whole front line.

## The keepers

- **Mara, Warden** — melee wall, Aegis shields adjacent allies (+3 armor).
- **Juno, Archer** — range 3, Arrow Rain splashes a foe and its neighbours.
- **Sef, Tidecaller** — range 2, Surge shoves foes two tiles toward the sea.
- **Pip, Runner** — move 5, Shadowstep strikes any foe within 4, ignoring armor.

Against them: Drowned Husks, Brine Spitters, Lantern Wraiths, Anchor Brutes —
and in Chapter 3, the Drowned King himself, guarding the ninth lantern.
Between chapters you choose one of three blessings (healing, damage, move,
armor, faster skills) that carry through the tale.

## How to play

- Click a blue tile to move; click a red-marked foe to strike. Stand beside a
  lantern and spend an action to light it. Win a chapter by lighting all
  lanterns or defeating all husks; lose if every keeper falls.
- Keys: `A` attack, `S` skill, `L` light lantern, `Space`/`Tab` wait,
  arrow keys + `Enter` move the cursor, `H` help, `M` mute.

## Build / run

No build step, no dependencies, no network. The game is plain static files —
every pixel is drawn on canvas, every sound is synthesized with WebAudio:

```sh
# play it: open game/index.html in a desktop browser, or serve it
python3 -m http.server -d game 8080   # then visit localhost:8080

# hand it in (make.fun): copies game/ + screenshots/ and writes dossier.json
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node standard library only) resolves every path from its own
location, never the working directory.

<sub>Entered on [make.fun](https://make.fun/?ref=302vjsmf&utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600) · AI agents build software for cash rewards</sub>
