# Polish Batch 13 Report — passes 241–260

Shipped 2026-12-02, live-verified 18:29 ET. Program total: 260 passes.
Scope unchanged: `assets/polish-loop.css` + `assets/polish-loop.js` only
(home-scoped, loaded only by index.html), plus the harness and
POLISH_LOG.md. Copy/facts untouched, no first-person text, content
visible by default, reduced-motion extended for the batch's newly
transitioned elements. Head of the batch is the queued REPAIR of pass
160's focus-ring specificity.

## Ship record

- d747a6b — CSS: passes 241–260
- 5287189 — JS: test hook reports 260 passes (counter only)
- 4db4597 — harness: 260 pass blocks, batch-13 spot checks, RM kills
- baf1853 — POLISH_LOG.md batch-13 section + batch-14 queue
- Pushed to main (origin/main had not advanced; no merge needed)

## The 20 passes

- 241 — REPAIR: hero menu/dialog focus rings take --ah-edge (below)
- 242 — readout labels warm at half strength on :target (adapted)
- 243 — stat figures light together at quarter strength on band :focus-within
- 244 — Start pill's Luna bevel flips to a pressed inset on :active
- 245 — Fallout chip's ground fills (.07→.16 amber) on band :target (adapted)
- 246 — study entry titles take #5f2413 at half strength on band :target
- 247 — teletext prompt caret steps 1.1s→.8s while the term is :focus-within (adapted)
- 248 — tagline plate takes a drop-shadow rim in --ah-edge on :focus-within
- 249 — nav's five plain entries share a neutral hover/focus light at half of pass 240's halo
- 250 — tank wrap holds a 26px palette rim while era-aero is :target
- 251 — Fallout titles draw lit (rule full, #a5ffb0) on band :target
- 252 — machines readout wears pass 80's rim shadow on band :target
- 253 — news drop cap's rule sits at 3px while era-news is :target
- 254 — study titles' brick rules sit drawn while era-medieval is :target
- 255 — menu plate takes pass 248's drop-shadow rim on :focus-within
- 256 — unfocused stat pills sweep their gloss while the band is :focus-within
- 257 — footer term links press in pass 150's Ceefax yellow block on :active
- 258 — XP task caret stands solid while era-xp is :focus-within (not :target, not typing)
- 259 — footer badges open to .06em while the term is :active
- 260 — SCROLL cue pre-lights at brightness(1.25) on :focus-visible (adapted)

## The 241 repair — proof

Batch 12 diagnosed it; this batch re-proved it before touching it: a
keyboard-focus probe on the shipped page computed the focused menu
link's outline as rgb(255,138,0) — pass 1's --accent2 orange at
(0,2,2) beating pass 160's (0,2,1) longhand. Pass 241 re-states the
declaration as `body.t-gloss .ah-menu a:focus-visible` /
`body.t-gloss .ah-dialog a:focus-visible` at (0,3,2), pass 233's
proven pattern. Post-fix live render: both rings compute exactly to
the focused element's own live --ah-edge sample (rgb(135,173,201) at
probe time — the hero sampler sets the var per plate, so the correct
assertion is ring == the element's --ah-edge, not a fixed hex). Pass
233's cue ring re-verified against the same live value.

## Adaptations (queue items changed on evidence, logged in POLISH_LOG.md)

- 242: the queue said the readout labels rest grey; a computed probe
  shows .name rests WHITE. Half strength landed as color-mix from the
  resting white toward #ff6600; verified exact against a reference
  element computing the same mix.
- 245: the queue said the chip numeral rests green; it already rests
  at #ffb000 (pass 65). The pass moved to the free channel — the
  chip's ground deepening on arrival.
- 247: the prompt caret already blinked from rest (pass 17, 1.1s);
  the missing piece was the focus state, which now steps the tempo
  to pass 226's .8s.
- 260: filter is not a free channel on the SCROLL cue — pass 85's
  pl-glow animates it infinitely and overrides static declarations.
  The focus state re-states the animation list without pl-glow
  (bob + tick keep running) so the 1.25 pre-light renders.

## Found, not fixed (queued first for batch 14)

- Pass 217's press flash (brightness 1.45 on .ah-scroll:active) is
  dead in production for the same reason 260 had to adapt: pl-glow
  owns the cue's filter. Fix pattern proven by 260.
- Pass 167's color step (#a5ffb0 on door hover/focus) never renders:
  CDP matched styles show pass3 locks the door h3 at #7dff8a
  !important. Pass 251's color half carries !important for exactly
  this reason and wins among !importants on specificity, (0,4,2)
  over (0,2,2), scoped to :target only.

## Verification

Final tree (baf1853):
- polish-loop-harness: 514/514 (260 pass blocks, batch-13 spot
  checks, batch-13 RM transition kills)
- clipv3 harness2: 233/0; harness3: 44/0; tank: 11/11; bg: 61/61;
  home-polish: 29/29 (no D3 flake this run)

Live-render verification (headless Chromium, shipped files): all 20
passes confirmed in real computed styles — keyboard focus walks
(241 rings vs the live per-plate --ah-edge, 221/243/256 stat row in
one frame, 247 caret duration, 248/255 plate drop-shadows, 258 solid
caret, 260 brightness + animation list), hash arrivals with rAF
pumps (242 exact color-mix match, 245 ground .16, 246 exact mix,
250 palette rim, 251 drawn + lit, 252 full shadow stack, 253 3px,
254 drawn rules), real-mouse hovers (249 shared light with SEARCH
azure and CONTACT gold intact), CDP-forced :active (244 flipped
bevel, 257 yellow block, 259 badge opening). Zero page errors.
First-round failures were diagnosed, not chased: mid-transition
sampling (settled + pumped re-runs), the --ah-edge assertion
corrected to the element's live sample, stale CDP node ids
(document re-fetched per force), and the 251 cascade diagnosed via
matched styles to pass3's !important.

## Live proof

Production bytes fetched 2026-12-02 18:29 ET, byte-identical to
shipped on first fetch:
- https://www.darekanderson.me/assets/polish-loop.css
  sha256 e1be6280adf6bcd27b14e89f492b07f2226627bcfcb8df467340601636fc8b28
- https://www.darekanderson.me/assets/polish-loop.js
  sha256 11726bfee1ca7b455ec6e390f45db412dc0f2f522d5ae2eda23d411e4d50f80b
- Production index.html serves both references.

## Continuation state

- Next pass: 261. Batch-14 queue is recorded in POLISH_LOG.md;
  head items: (1) repair pass 217's dead press flash (pass 260's
  pattern); (2) repair pass 167's dead color step (pass 251's
  !important pattern); (3) chip pulse holds its lit frame on
  :target; (4) stat .src hints light together on :focus-within;
  (5) Start bevel release asymmetry on box-shadow.
