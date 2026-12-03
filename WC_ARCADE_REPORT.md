# WildClash Arcade Immersion — Report

Darek, Dec 3, 00:28 ET: "It's not fully there. It should literally just
look like you're inside an 80s arcade game like Terminator. But it
should make sense for the WildClash thing."

Shipped: Round 4 of `work/wildclash.html` presentation. Phase 1 dossier:
[ARCADE_IMMERSION_RESEARCH.md](ARCADE_IMMERSION_RESEARCH.md) (on disk
before any Phase 2 code). The Round 3 build (Cassette Futurism pixel
plates, faces audit, starstrips) stands underneath; this round changes
the frame the page is presented in — from a case file *about* a machine
to a running game screen the visitor stands inside.

## What the game actually does (dossier summary)

Midway's T2 (1991, Y-Unit, 400×256): two gun players, TERMINATOR ONE
(blue) / TERMINATOR TWO (red); HUD = player score blocks + credits at
top, a vertical ENERGY bar down each screen edge, GUNPOWER along the
bottom (no reload — the meter is the constraint), INSERT COIN / PRESS
START prompts in one chunky raster font, attract mode when idle, seven
stages in two missions, and a BONUS TALLY screen after each stage that
stops and does arithmetic. Sources: operations manual (archive.org),
Wikipedia, Dr. K's Waiting Room and King of Grabs HUD write-ups,
GameFAQs walkthrough (stage names), period captures.

## Content → game mapping (as shipped)

| Game element | On the page | Number basis |
|---|---|---|
| Playfield | PLATE 00 machine hall, now inside a bezel with CRT glass | plate unchanged |
| SCORE (top HUD) | `037569`, zero-padded cabinet style | views, RESULTS |
| HI-SCORE (top HUD) | `037569` — total views is the standing record; no second figure invented | views, RESULTS |
| ENERGY, left edge | FACTORY bar, full, label `FACTORY 14/14` | RESULTS + ticker |
| ENERGY, right edge | BANK bar, full, label `BANK 3/3` | RESULTS + ticker |
| GUNPOWER (bottom) | full segmented meter, `TWO SHORTS A DAY` | BUILT + ticker |
| CREDIT | `CREDIT 00` — human input: zero, the machine runs free | BUILT threat line |
| INSERT COIN | blinking attract prompt in the bottom HUD; the channel link above the screen is the coin slot | project-link |
| MISSION BRIEFING | opener gloss framed as the briefing card (CSS label, page precedent: "▸ TARGET FILE") | project-head copy |
| STAGE 1–4 | BUILT / WHAT BROKE / HOW I JUDGE IT / RESULTS via stage-numbered label bars | case files 1–4 |
| BONUS TALLY | RESULTS wears the amber tally header; its stats grid was already a tally | case file 4 |
| VERSUS | pixel VS emblem floated into the Blender-pilot paragraph (1,000 rats vs 1 lion) | RESULTS paragraph |
| Gun sight | reticle on the playfield: red sight, blue P2 ring; follows the pointer (job 6 in the page JS), OS cursor hidden over the plate only while aiming | T2 crosshair grammar |
| Attract mode | scan sweep + blinking INSERT COIN + ticker + twinkle strips: the page performs for the room | existing chrome |
| Game register | HUD/readout/threat/ticker type moves Courier → Silkscreen (the loaded pixel font); body copy stays Verdana on the same panels | T2's single raster font |

Not built (no real number exists): lives, ammo counts, a second score.
Faces audit unchanged; starstrips byte-untouched (header bot strip and
footer skull strip exactly as Darek exempted them, Dec 2, 19:25).

## Build

- `work/wildclash.html`: additions only — the two HUD bars, glass /
  energy / reticle spans inside the hero figure, the VS span. No
  existing node edited.
- `assets/wildclash-terminator.css`: Round 4 section — HUD bars, screen
  bezel (steel gradient + 12px inset), CRT glass over the plate only
  (scanlines + vignette + sheen, never over copy), edge energy bars,
  reticle, briefing card, stage labels, tally header, pixel-font
  register, mobile + reduced-motion handling.
- `assets/wildclash-terminator.js`: job 6 (reticle follow; fine-pointer
  + no-reduced-motion gate; parked at center otherwise) and a `reticle`
  key on the existing `__wcTermTest` surface. Jobs 1–5 untouched.

## Defect found in verification (pre-existing, fixed)

PLATE 03 (assembly arm) is floated as the last child of STAGE 1 and
nothing contained the float: ~90% of the plate hung below the panel and
was painted over by STAGE 2, leaving a 30px strip visible in the gap.
All rules involved are Rounds 1–3; Round 4 verification caught it.
Fix: `.tab-panel{display:flow-root !important}` — contains floats
without clipping the RESULTS NEW burst (which `overflow:hidden` would
have cut). Before/after in `wc-arcade-captures/` (first run) vs the
shipped captures.

## Verification

- **Copy parity:** parser diff vs pre-lane main — all 67 visible text
  nodes byte-identical, in order. The only added text is 14 aria-hidden
  HUD strings (`1UP`, `SCORE`, `037569`, `WILDCLASH ARENA`, `HI-SCORE`,
  `VIEWS`, `037569`, `FACTORY 14/14`, `BANK 3/3`, `GUNPOWER`,
  `TWO SHORTS A DAY`, `INSERT COIN`, `CREDIT`, `00`) — every number a
  real page fact, the rest pure game idiom.
- **Popups:** DOM count 0 and `__wcTermTest.popups()` = 0, desktop +
  390px (standing no-popup rule).
- **Overflow:** 390px = 0; desktop −15 (scrollbar width only).
- **No-JS:** 4/4 panels visible, HUD + briefing + screen all render,
  full text present (3,713 chars body text), static readout line intact.
- **Reticle:** sandbox Chromium reports no pointer (`hover:none`), so
  the aim gate correctly stays off there; with the media stubbed to a
  real desktop's values the class engages and the reticle tracked a
  dispatched pointer move (left 186px / top 215.6px at 30% into the
  plate). On touch devices it stays parked, cursor untouched.
- **Contrast (computed):** new text floor is HUD red #ff4d42 on #050505
  at 6.20:1; scores #fff 20.38:1; blue #57b6ff 9.26:1; amber 11.12:1;
  sublabels #c9c9c9 12.31:1; gloss on its new #050505 card 16.33:1.
  Body copy unchanged at 17.58:1. All ≥ 4.5:1.
- **Regression:** `clipv3/harness3.js` 39/0 PASS on the lane tree;
  41/0 PASS on the merged tree (the clip-family merge added two checks).

## Live proof

Feature commit `35e04fd`, pushed to main as merge `d446654`. First
verification round: production stayed byte-identical to the parent
commit (`4f60ac0`) through 10 polls over ~6 minutes — the Vercel git
webhook missed the push, the same failure three other lanes hit the
same night. An empty darek225 re-trigger commit (`69c0f3b`, merged
forward over the xbox-fidelity lane to main `14bff01`) fired the build;
on the first poll after it, production `work/wildclash.html`,
`assets/wildclash-terminator.css`, and `assets/wildclash-terminator.js`
all hashed sha256-identical to the shipped files (Python requests,
`www.darekanderson.me`).
- **Captures** (`wc-arcade-captures/`, tool: `wc-arcade-capture.js`):
  `desktop-full.png`, `desktop-hero.png`, `mobile-390.png`,
  `nojs-hero.png`, `facts.json` — reviewed against the dossier mapping:
  HUD framing, edge bars, briefing card, stage banners, tally header,
  VS emblem, footer starstrip all in place.
