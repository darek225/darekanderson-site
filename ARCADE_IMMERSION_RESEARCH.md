# ARCADE IMMERSION RESEARCH — WildClash as a running T2 cabinet

Phase 1 dossier for the WildClash arcade-immersion rebuild (Darek, Dec 3,
00:28 ET: "It should literally just look like you're inside an 80s arcade
game like Terminator. But it should make sense for the WildClash thing.").
Gate artifact: this file exists on disk before any Phase 2 code was written.

## 1. The reference: Terminator 2: Judgment Day (Midway, 1991)

Facts below are from the operations manual, Wikipedia, and period
reviews/captures of the coin-op game. Sources at the end.

### The machine
- Midway light-gun shooter, released October 1991, Williams/Midway
  Y-Unit hardware, raster display at 400×256 — chunky pixels are the
  native resolution, not a filter.
- Two mounted guns, one per player. Player 1 plays under a BLUE identity,
  Player 2 under a RED one: blue and red crosshairs, "TERMINATOR ONE"
  (blue) and "TERMINATOR TWO" (red) HUD blocks. Cabinet start buttons:
  red for Player 1, blue for Player 2; each gun carries a red bomb button
  and red/green LEDs (red = you are targeted, green = you are on target).
- Sprites are digitized actors shot during the film's production
  (Schwarzenegger, Patrick, Furlong) over hand-drawn/digitized
  backgrounds — photoreal subjects, low-res grid. The future-war stages
  play under a red sky over blue-steel ruins; the 1990s stages are night
  blues.

### The HUD (what is always on screen during play)
- TOP, per player: the player block — TERMINATOR ONE / TERMINATOR TWO,
  the player's SCORE in zero-padded block digits, lives, and remaining
  CREDITS. Secondary-weapon supply (missiles in 2029, shotgun shells in
  the 1990s) is also counted at the top.
- SIDES: each player's ENERGY (health) bar runs vertically down their
  edge of the screen — Player 1 left, Player 2 right.
- BOTTOM: the GUNPOWER meter. There is no reload; sustained fire drains
  Gunpower and the gun slows until the trigger is released and the meter
  refills.
- PROMPTS in the same block lettering: INSERT COIN, PRESS START,
  CONTINUE?, and stage-end text ("Battlefield Complete"). Pressing start
  in attract mode with no credit earns Arnold's "No way, Jose!"
- Typography: everything on screen is set in one chunky raster block
  font, uppercase, mostly white/amber/red against the dark playfield.
  Numbers are tabular and zero-padded (lives display like "033").

### The structure (how a credit is organized)
- Attract mode when idle: title, demo play, high-score pull — the
  machine is always performing for the room.
- Seven stages in two missions. Mission One (11 July 2029): LA
  Battlefield, Galleria Human Hideout, Approach to Skynet, Assault on
  Skynet. Mission Two (Los Angeles, 1995): Cyberdyne Systems
  Corporation, Highway Pursuit, Steel Mill.
- After each stage (except the sixth) a BONUS TALLY screen scores the
  stage: points for destroyed enemies and damage dealt, points deducted
  for human casualties. The tally is a screen of its own — the game
  stops and does arithmetic at you.
- Game over returns to INSERT COIN with the final score displayed
  (one captured run ends at 5,628,450 — scores run to seven digits).

### Contemporaries (same grammar)
Operation Wolf (1987) established the gun-game HUD; Midway's own
Revolution X (1994) and Atari's Area 51 (1995) kept the same language:
player blocks up top, health at the edges, ammo/power along the bottom,
the playfield framed as one continuous screen the player stands inside.

## 2. The mapping: WildClash content → game content

Every number below already exists in the page's own copy. A readout
shows a real page number or it does not ship.

| Game element | WildClash element | Basis on the page |
|---|---|---|
| The playfield / game screen | PLATE 00, the machine hall — the factory floor is literally the game's world | Hero plate, unchanged |
| SCORE (top HUD, zero-padded) | 037569 — the channel's total views, the score the factory has run up | RESULTS: "37,569 views" |
| HI-SCORE (top HUD) | 037569 — total views is also the standing record; same real number, no second figure invented | RESULTS |
| ENERGY bar, left edge | FACTORY — 14 OF 14, full bar: every factory system online | RESULTS + ticker |
| ENERGY bar, right edge | EPISODE BANK — 3 OF 3, full bar: the bank is at strength | RESULTS + ticker |
| GUNPOWER meter (bottom) | The publish cadence: two Shorts a day at 09:00 + 17:00 ET — the gun that never needs reloading | BUILT + ticker |
| CREDIT readout | CREDIT 00 — because HUMAN INPUT: ZERO; the machine runs free | BUILT threat line + ticker |
| INSERT COIN (attract prompt) | The invitation idiom, blinking under the screen; the actual "coin slot" is the existing channel link above it | project-link (YouTube) |
| MISSION BRIEFING | The opener: gloss + slop line framed as the briefing card before the screen | project-head copy |
| STAGE 1 | BUILT — the factory floor itself | case file 1 |
| STAGE 2 | WHAT BROKE — the damage stage: the night the bank hit 0 of 3 | case file 2 |
| STAGE 3 | HOW I JUDGE IT — the scoring rules stage (how the game is judged is the game's own subject) | case file 3 |
| STAGE 4 / BONUS TALLY | RESULTS — already a tally screen: subscribers, views, factory, bank, escapes, scored at the Nov 16, 2026 review | case file 4 + wc-stats |
| VERSUS encounter | The Blender pilot: 1,000 RATS VS 1 LION — the page's one literal matchup gets the VS emblem | RESULTS paragraph |
| MISSION SELECT screen | The targeting computer: SCAN + TARGET 01–05 already work as stage select; restyled, not rebuilt | wc-scanner |
| Attract mode | The screen at rest: scan sweep, blinking INSERT COIN, ticker, twinkle strips — the page performs for the room | existing chrome |
| Player colors | Red stays the page's machine-vision accent (Player 2's color); steel blue enters only as the second player's HUD color on the HI-SCORE block and reticle ring | T2 cabinet grammar |

## 3. What does NOT map (and is therefore not built)

- Lives: the page has no lives count. No lives readout ships.
- Ammo/missile counts: no real number exists. No ammo counter ships.
- A second score: HI-SCORE reuses the views figure; nothing is
  fabricated to fill the block.
- Enemy sprites/faces: the Round 3 faces audit stands — pixel sprites
  only, no new faces, and the starstrips stay exactly as they are.

## Sources

- Terminator 2: Judgment Day operations manual (Midway, 16-40009-101-1,
  Dec 1991), full text at archive.org — game rules (two credits to
  start, one to continue), player controls, start-button and gun LED
  colors, attract-mode flow.
- Wikipedia, "Terminator 2: Judgment Day (arcade game)" — Y-Unit
  hardware, digitized actors, seven stages in two time periods, the
  Gunpower gauge, bonus/ending structure.
- Dr. K's Waiting Room, "Game Corner: Terminator 2 (Arcade)" — HUD
  layout: energy bars down the left/right edges, missiles/score/credits
  at top, Gunpower as the meter to watch, blue or red crosshair.
- The King of Grabs, T2 arcade review — energy bar on the side of the
  screen, Gun Power at the bottom, TERMINATOR ONE (blue) / TERMINATOR
  TWO (red) naming.
- GameFAQs, T2: The Arcade Game walkthrough (CPredator) — mission and
  level names: LA Battlefield, Galleria Human Hideout, Approach to
  Skynet, Assault on Skynet; Cyberdyne Systems Corporation, Highway
  Pursuit, Steel Mill.
- Period gameplay captures (multiple) — top HUD player blocks with
  scores/lives/credits, "GUNPOWER" label, PRESS START / INSERT COIN
  prompts, "Battlefield Complete" stage-end text, 400×256 raster.
