# HERO BEST REPORT — best-of rebuild: the photograph is the rest again, the weak clips are out of the family

Branch `hero-best` (worktree `herobest`). Direction: Darek,
Dec 3 13:01 ET — "the animations regress, like I feel like the
first version we had of it was almost better. Like in this
you're making me I'm like mouth breathing and shit and then
when I click it's like some of the animations are really quick
and you can see me like shifting and fading back to the
original animation like I don't know all the generations you
have I think you need to like find what the best ones are."

**Outcome: shipped and live-verified.** Every hero clip in
existence was re-graded with the calibrated grader plus a new
boundary/seam instrument. The verdict the numbers support:

- **Rest is the photograph again** — the real photo plus the
  HERO LIFE still-life breathing stack (the version Darek is
  comparing against favourably). No generated idle passes the
  likeness bar; the best one is 1.5× over it, and its lid/mouth
  motion is the "mouth breathing" he named. The idle family is
  gated off in the player (`FAMILY_ON=false`), not deleted —
  a future generation that actually passes the bar can turn it
  back on with one constant.
- **Pokes are unchanged clips** (they grade best of everything
  that moves: boundaries 5.0–8.0, zero measured shift). The
  seam fix is the landing target: a poke now returns through
  the poster bridge to the **same photograph it left**,
  provably landing at face MAD 0.00 instead of 15.4–17.0.
- **Ambient keeps only the three real-base looks + the laugh.**
  look-up (46.8) and the wide2 character clips smirk / stare /
  cock / nod (44.5–46.5) are out of the pool — every ambient
  event was crossing two seams to a drifted rendering and back.
  The laugh is the same wide2 class (44.8) and stays by Darek's
  direct word ("I look like patrick bateman laughting"); it
  remains the rarest pick.

No new generations were made (the 0-for-8 record and the tool
refusals stand). Instruments + evidence: `herobest-audit/`
(`grade.py` re-runs in `grade-*.txt`, `seam.py`, `sim.py`,
`seam-test.js`, before/after logs + samples).

## 1. Inventory — every hero clip, graded

Grader: `clipfamily-audit/grade.py` (the calibrated round-1/2
instrument; control re-encode reads face MAD 3.85). Bar
(unchanged): **G2 span face MAD mean ≤ 10 AND max ≤ 13** ·
G3 eyes dark brown · G4 hair warm (R−B ≥ 18) · G5 lid aperture
flat outside genuine blinks. Boundary instrument:
`herobest-audit/seam.py` — head/tail frame face MAD + full MAD
vs the real photo, FFT phase-correlation shift of the face
crop, and the 50/50-blend ghost MAD (how visible the mid-fade
double image is). All numbers below were run fresh this lane.

### Rest slot — the idle generations (span grades)

| # | generation | span face MAD mean / max | G3 | G4 | G5 | verdict |
|---|---|---|---|---|---|---|
| 1 | real2 raw (best span f140–196) | 15.33 / 27.90 | ✗ | ✓ | ✗ | best material in existence |
| 2 | **idle.mp4** (built from real2's best span) | **15.59 / 22.10** | ✓ | ✓ | ✗ | best build — still 1.5× over the bar |
| 3 | idle-c.mp4 (gen1 build) | 16.87 / 17.59 | ✓ | ✓ | ✓ | only build passing G3+G4+G5; G2 fails |
| 4 | idle-b.mp4 (gen2 build) | 17.28 / 25.65 | ✓ | ✗ | ✗ | — |
| 5 | gen2 raw | 20.80 / 26.48 | ✗ | ✗ | ✗ | — |
| 6 | gen1 raw | 21.75 / 32.66 | ✗ | ✓ | ✗ | — |
| 7 | anim1 raw | 22.93 / 27.12 | ✓ | ✓ | ✗ | — |
| 8 | anim4 raw | 24.04 / 29.66 | ✓ | ✗ | ✗ | — |
| 9 | anim3 raw | 26.28 / 29.08 | ✗ | ✓ | ✗ | — |
| 10 | regen1 raw | 26.79 / 31.60 | ✓ | ✗ | ✗ | — |
| 11 | gen4 raw | 40.53 / 54.29 | ✗ | ✗ | ✗ | worst of either round |

**Zero passes of the bar in 8 completed generations + 3
builds.** The pre-likeness idle raws are worse (boundary face
MAD: clips-wide 36.9/31.4, clips-wide2 46.5/45.3, clips-v3
61.5/60.1), and the legacy `ambient-loop.mp4` /
`android-loop.mp4` (75–106, unreferenced by any page) are not
candidates. real2's own raw tells the story in one line: its
frame 0 reads **4.25** (near the photo) and its last frame
**20.99** — the generator cannot hold him for even one clip;
the drift *is* the product. The "mouth breathing" is in the
record too: idle.mp4 fails G5 (the lid swing the idle-likeness
lane measured: heavy-lidded at the head, wide-eyed and
mouth-parted at the turn).

**Rest verdict: the photograph + still-life stack.** It is
the only "idle" that grades 0.00 against itself, and it is the
version Darek asked for by description.

### Poke slot — boundaries (head / tail face MAD, full MAD, shift)

| clip | head | tail | full (tail) | shift | verdict |
|---|---|---|---|---|---|
| poke-nose | 4.98 | **5.02** | 2.52 | (+1,0) | keep |
| poke-left | 7.10 | 7.03 | 2.30 | (0,0) | keep |
| poke-top | 7.16 | 7.08 | 2.91 | (0,0) | keep |
| poke-right | 7.93 | 7.97 | 2.97 | (0,0) | keep |

All four are real-photo-base builds (hero-regen), aligned to
the poster, ghost50 2.5–4.0 against the re-encode control's
1.92. **No clip change, no timing change** — per-click aim and
the ~1800ms contact feel are untouched. The clips were never
the problem; §2 is.

### Look slot — boundaries

| clip | base | head | tail | full (tail) | shift | verdict |
|---|---|---|---|---|---|---|
| look-left-pp | real photo | 4.62 | 5.24 | 3.26 | (0,0) | **keep** — cleanest in the set |
| look-right-pp | real photo | 8.94 | 8.90 | 3.14 | (0,0) | **keep** |
| look-down | real photo | 11.90 | 11.93 | 3.47 | (0,+3) | **keep** — face box reads higher on framing; full-frame is in the clean class |
| look-up | **wide2 (drifted)** | 46.76 | 46.42 | 32.01 | (+30,+58) | **DROPPED** |
| look-left / look-right (non-pp) | wide2 | 47.05 / 45.07 | 45.33 / 44.83 | ~32 | (+28,+49) | not used by the player; stay out |

look-up's slot is dropped, not filled: the only real-base
look-up generation was refused by the tool (clip-family lane,
not retried per standing practice), and the brief's rule is
fewer looks instead of a bad one. The family runs with three.

### Ambient character slot + the laugh

| clip | head | tail | verdict |
|---|---|---|---|
| smirk | 44.45 | 44.46 | **dropped** (wide2) |
| stare | 45.74 | 45.68 | **dropped** (wide2) |
| cock | 44.84 | 46.42 | **dropped** (wide2) |
| nod | 46.47 | 44.18 | **dropped** (wide2) |
| laugh | 44.84 | 45.70 | **kept — Darek's direct word** |
| reach-poke | 46.68 | 44.06 | kept (see note) |

reach-poke is wide2 too, but it is not an ambient or rest
slot: it is the menu-click interaction itself, no alternative
material exists (its clips-wide3 raw is the same base), the
aim tween carries the gesture, and page items navigate away
at its end. Removing it would remove the menu behaviour
Darek's contact flow depends on. It stays, named here so the
exception is on the record next to the laugh's.

## 2. The click complaint — diagnosis with numbers

Darek: "some of the animations are really quick and you can
see me like shifting and fading back to the original
animation." The mechanism, verified three ways:

**The landing target was a different redrawn face every
time.** In the family build, `finishSpoke` → `bridgeTo("idle")`
faded the poster still in over the poke's tail, swapped
underneath it, and faded out over **a family idle frame** —
face MAD 15.36 (idle) to 17.01 (idle-c) from the photograph,
idle-c's face sitting **−11px** off the photo's position, and
the variant itself rotating every 30–50s. So each return was:
poke tail (5.02 from the photo) → dissolve → the photograph
(held only for the ~460ms swap) → dissolve → a different,
shifted, still-looping face. The visitor literally watches
the face fade *away* from the photograph back into "the
original animation."

**Bridge simulation** (`herobest-audit/sim.py` — the player's
exact 450ms fade construction at native res, grader metric):

| path | face MAD vs photo along the fade | endpoint |
|---|---|---|
| NEW: tail → photo | 5.02 → 4.52 → … → 0.50 → **0.00**, max step 0.50 | **0.00** |
| OLD: tail → photo | (same first half) | 0.00, held ~460ms |
| OLD: photo → idle.mp4 | 0.00 → 1.54 → … → 13.83 → **15.36**, max step 1.54 | **15.36** |
| OLD: photo → idle-c.mp4 | 0.00 → 1.70 → … → 15.31 → **17.01**, max step 1.70 | **17.01** |

**Browser before/after** (`herobest-audit/seam-test.js`,
real Chromium, poke-nose excursion, face-box MAD vs the rest
frame the visitor started from):

| metric | BEFORE (family) | AFTER (hero-best) |
|---|---|---|
| rest state | idle.mp4 **playing**, still down | photograph up, nothing playing, stack on |
| poke sample vs rest | 21.09 (poke vs a different redraw) | 4.92–5.28 (poke vs the photo) |
| first settled sample vs rest | 8.71 (prior run 10.80) | 0.75–4.61 across runs |
| settled burst (12 samples) | 4.11 → **16.06, drifting up** — never settles | oscillates with the breath only; **min 1.03–1.50** |
| identity (stack on vs off) | n/a (stack down at rest) | 2.26–3.10 measured (glow-layer residual; phase-lottery in this renderer, printed not asserted) |

**"Really quick":** the spokes are unchanged (1.8–3.1s clips,
same as shipped since hero-regen). The churn he felt was the
rest itself: 5.58s ping-pong loops rotating variant every
30–50s, so the face was never still for more than a few
seconds and every return landed mid-loop somewhere else. With
the photograph as rest, motion happens only while a spoke
plays — the hero-calm design.

## 3. What shipped (`assets/android-hero.js` only)

1. **`FAMILY_ON=false` gate.** `familyEnabled()` now requires
   the constant; `bridgeTo("idle")` takes the idle-likeness
   path (both videos park, the photograph stays up,
   `setLife(true)` restores the breathing stack). The family
   machinery (REST_SEQ, rotation, `hubClipFailed`) remains in
   place below the gate — re-enabling is one constant if a
   future generation ever passes the bar. The still-life stack
   is byte-for-byte the HERO LIFE build (breath ceiling 1.020,
   −3.5px rise, breath-synced glow).
2. **Ambient pool:** `[["look-down",3],["look-left",3],
   ["look-right",3],["laugh",1]]`. look-up, smirk, stare,
   cock, nod are out. LOOK_CLASS is the three kept looks
   (the hero-memory first-cycle boost is untouched and now
   boosts only clean material).
3. **`pickAmbient` class-exclusion retired.** In the
   nine-entry pool the rule kept looks from chaining; in the
   reduced pool it would leave only the laugh after any look
   and force the pool's weakest-boundary clip into every
   second event. The no-repeat rule (last-played sits out)
   remains; the laugh's share measures ~1/7–1/10, under the
   1-in-5 cap (harness3-verified over 4000 picks).

**Preserved, verified by the harnesses:** hub-and-spoke state
machine, queue-depth-1 poke buffering, reach-poke with
contact-timestamp gating and per-item aim, the ambient
schedule (75–150s, post-poke disarm, 5s cooldown), the
return-visit memory (`ah-visits` first-cycle modifier),
per-base bridge stills, binary video visibility, the stall
watchdog. TAGLINE_LINES stays empty. Reduced motion = plain
photo (seam-test-verified: poster only, stack frozen, amp 0).
No-JS = the photo (markup default, harness2 static).

## 4. Harness re-contracts (enumerated; nothing weakened silently)

Baseline on the pristine tree: harness2 **242/0**, harness3
**41/0**, life-smoke 13/13 (two-phase).

**harness2 → 249/0** (6 consecutive clean runs). Replaced,
one-for-one in intent:
- CALM block: seq literal kept (REST_SEQ still names the
  dormant segments); rest assertions flip to the photograph —
  still up, nothing playing, both videos parked, hub segment
  "idle", rotation index pinned at 0.
- Life block: stack down/amp frozen under the family → stack
  **up** at rest, amp breathes to >0.9.
- Hover block: stack stays **up** (photo rest undisturbed).
- Spoke-exit block: "family resumes" → photograph + stack
  return, nothing playing.
- World-1 rest block + world-4 replay block: family
  membership/rotation assertions → photograph assertions
  (hub "idle", still up, stillSrc the real photo, restIdx 0,
  stray-'ended' no-ops against a parked hub).
- Ambient pick list: nine names → the four kept names.
- Statics: family-duration checks relabelled "dormant family
  file"; added `FAMILY_ON=false`, the exact AMBIENT literal,
  and look-up's absence from the pool.

**harness3 → 41/0**: LOOKS is the three real-base looks; the
look-class-exclusion block is replaced by never-picked
assertions for the five dropped clips; laugh-rarest and
no-repeat contracts unchanged in intent.

**life-smoke → re-contracted, 10/10.** The two-phase family
smoke collapses back to the single-phase original: the
still-life checks (stack up, amp ~1, breath moves, trough
composite MAD **0.596** < 0.6, poke drops/restores the stack)
run against the plain page — with the gate off, the
network-abort fallback world no longer exists as a separate
world; it is the default. Check bodies unchanged.

**New: `herobest-audit/seam-test.js`** (desktop seam series +
390px + reduced-motion; SEAM ALL PASS, 9 checks) and
**`herobest-audit/sim.py`** (bridge simulation; PASS).

**Full suite record on the merged tree:** harness2 249/0 ·
harness3 41/0 · life-smoke 10/10 · seam-test 9/9 · sim PASS ·
bg 61/0 · tank 11/11 · polish-loop 804/0 · home-polish 29/29 ·
visual-fix 27/0 · work95 29/0.

## 5. Ship record

- Lane commits (authored as darek225): `b29fd7d` player ·
  `2ceace8` harness re-contracts · `73c9523` audit + report,
  merged over the advanced main and pushed; `git ls-remote`
  confirms main at `db46bc1`.
- **Live verification (Python requests):** production
  `https://www.darekanderson.me/assets/android-hero.js`
  returns 200 with sha256 `eb9e4df540160fb039…` — byte-identical
  to the shipped file (matched on the second poll; the first
  caught the prior deploy). The home page serves the new
  player; the family files remain on disk but unplayed.

## 6. What the visitor gets

He sits still now — the actual photograph, breathing quietly
(the strengthened HERO LIFE amplitudes), the way the site was
before the family experiment. Clicks poke exactly as before,
but the return lands on the same face it left, every time,
because there is only one face to land on. Every 75–150s he
may glance down, left, or right — real-photo clips with
boundaries in the 3.5–11.9 class — or, rarely, laugh. The
drifted wide2 renderings no longer surface at rest or in the
ambient rotation. If a generation ever clears the likeness
bar (span mean ≤ 10, max ≤ 13, all gates), the family gate
is one constant away from using it — until then, the photo
is the idle, and the idle is him.
