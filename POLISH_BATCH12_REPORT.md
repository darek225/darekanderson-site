# Polish Batch 12 Report — passes 221–240

Shipped 2026-12-02, live-verified 18:16 ET. Program total: 240 passes.
Scope unchanged: `assets/polish-loop.css` + `assets/polish-loop.js` only
(home-scoped, loaded only by index.html), plus the harness and
POLISH_LOG.md. Copy/facts untouched, no first-person text, content
visible by default, reduced-motion extended for the batch's three new
animations/transitions.

## Ship record

- ff29a1b — CSS: passes 221–240
- 12d1054 — JS: pass 222's feed-press ping hook
- 055aab9 — harness: 240 pass blocks, batch-12 spot checks, ping wiring
- 3334dc1 — POLISH_LOG.md batch-12 section + batch-13 queue
- 532d166 — merge of origin/main (still-life lane) into polish-loop,
  pushed to main

## The 20 passes

- 221 — stat figure half-lights for the tab (azure halo on :focus-visible)
- 222 — sonar ping answers the feed press (pointerdown hook, full 2.6s run)
- 223 — filing edge takes the full bleed on door :active
- 224 — readout values lift white in stagger behind 204's wash on :target
- 225 — reticle corners warm to half amber on door :focus-within
- 226 — task caret blinks while the XP band is :target
- 227 — wax pin presses flat on scrap :active (rotate(0) scale(.95))
- 228 — tagline link focus stair: hover 10px, focus 12px, press 16px
- 229 — colophon palette cycle wakes while the term is :active
- 230 — SEARCH and CD RACK take pass 210's 1px press step
- 231 — drop cap fills while the screed holds :focus-within
- 232 — wide marquee pauses while the term is :focus-within (≥1600px)
- 233 — SCROLL cue's focus ring takes the sampled --ah-edge color
- 234 — fallout chip pulse pauses on door :focus-within
- 235 — reticle corners stand at their posts while the band is :target
- 236 — tank hint wears the palette glow while era-aero is :target
- 237 — news ornament turns to 135deg on arrival (hover 45, press 225)
- 238 — study entry numbers take the deep ink while the band is :target
- 239 — CONTACT takes the 1px press step
- 240 — CONTACT wears a gold halo on hover/:focus-visible (capstone: every
  nav entry now has a light and a press)

## Adaptations (queue items changed on evidence, logged in POLISH_LOG.md)

- 221: the queue's half-strength azure color was impossible — a
  computed-style probe proved the figure already rests at FULL azure
  (web2.css `--accent`), so half strength would have dimmed it. The pass
  landed on the free channel instead: a half-strength azure text-shadow.
- 222: a raw :active ping dies at release ~100ms into its 2.6s run; the
  press is taken on pointerdown through the JS class hook (pass 27's
  pattern), same as the shipped entry pings.
- 228: the queue's 3px pre-glow would have dimmed the keyboard — pass 120
  already glows the dialog links at 10px on hover AND focus. Focus is now
  stated by name at 12px, completing the 10/12/16 stair.
- 233 (in-batch find): the cue's text-shadow is owned by pass 85's tick
  animation, so a glow there could never render. The pass moved to pass
  160's channel (outline-color in the sampled edge light), with the
  body.t-gloss prefix that pass 1's (0,2,2) shorthand ring requires.

## Found, not fixed

Pass 160's outline-color sits at specificity (0,2,1) and loses to pass 1's
(0,2,2) shorthand ring, so the hero menu/dialog focus rings still render
orange in production instead of the sampled edge color. Diagnosed during
233's verification (CDP matched-styles dump). Queued first for batch 13;
233 itself ships with the corrected prefix and is verified live.

## Verification

Final merged tree (532d166):
- polish-loop-harness: 473/473
- clipv3 harness3: 44/0; tank: 11/11; bg: 61/61; home-polish: 29/29
  (no D3 flake this run)
- clipv3 harness2: 233/0 on three consecutive runs. One earlier run on
  the identical merged tree read 231/2; not reproduced in three re-runs —
  recorded as a timing flake in the still-life lane's new checks, not
  chased (polish files do not touch the hero; same-tree runs flip).

Live-render verification (headless Chromium against the shipped files):
all 20 passes confirmed in real computed styles — hash arrivals
(224/226/235/236/237/238), keyboard focus (221 exact shadow, 225
half-amber trajectory, 228 CDP computed 12px edge glow, 231 exact cap
fill, 233 exact outline/edge color match, 234 pause), held presses
(223 exact full-bleed shadow, 227 exact 0.95 matrix, 229 pl-colopal,
230/239 translateY steps, 240 exact gold halo), the 222 ping hook
(class + pl-sonar on pointerdown), 232 paused at 1700px. Three probe
artifacts were diagnosed rather than chased: off-screen transition
throttling in the headless shell, the site's first-visit popup veil
intercepting presses (dismissed with Escape), and frame starvation
during idle holds (fixed with an rAF pump). Zero page errors throughout.

## Live proof

Production bytes fetched 2026-12-02 18:16 ET, byte-identical to shipped:
- https://www.darekanderson.me/assets/polish-loop.css
  sha256 1042fe743707c5aa6772bc67436480a96cbbe44db549eda74adbb67665cf173a
- https://www.darekanderson.me/assets/polish-loop.js
  sha256 f4bbebbfdea31d0f8c0079790e5d70eb9874efdcbcc0e31b4c6c7bc75775d3f0
- Production index.html serves both references.

## Continuation state

- Next pass: 241. POLISH_LOG.md carries the full batch-13 queue; head
  items: (1) repair pass 160's specificity so the menu/dialog rings take
  --ah-edge as designed; (2) readout labels take the wash's orange at
  half strength on :target; (3) stat figures light together at quarter
  strength on band :focus-within; (4) XP Start button pressed inset on
  :active; (5) fallout chip numeral takes the amber on band :target.
