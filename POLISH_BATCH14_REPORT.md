# Polish Batch 14 Report — passes 261–280

Shipped 2026-12-02, live-verified 18:44 ET. Program total: 280 passes.
Scope unchanged: `assets/polish-loop.css` + `assets/polish-loop.js` only
(home-scoped, loaded only by index.html), plus the harness and
POLISH_LOG.md. Copy/facts untouched, no first-person text, content
visible by default, reduced-motion extended for the batch's two new
animations. Head of the batch: the two repairs batch 13 queued,
each re-proven in production computed styles before it was fixed.

## Ship record

- 24b708b — CSS: passes 261–280
- dbeb847 — JS: test hook reports 280 passes (counter only)
- 028aa01 — harness: 280 pass blocks, batch-14 spot checks, RM kills
- 65a4cc3 — POLISH_LOG.md batch-14 section + batch-15 queue
- Pushed to main (origin/main had not advanced; no merge needed)

## The two repairs — proofs

Pre-fix probes ran against the production-identical tree (production
polish-loop.css sha256 e1be6280…, byte-identical to local before the
batch). Post-fix probes ran against the shipped files the same way.

**261 (pass 217's dead press flash).** Pre-fix, CDP-forced :active:
the cue's filter computed to pl-glow's animated drop-shadow (mid-glow
sample) and its animation list read `p3-bob, pl-glow, pl-cuepulse` —
brightness(1.45) never rendered. The repair re-states the animation
list without pl-glow on :active (pass 260's pattern) and re-states
the flare in the repair block so the press outranks 260's focus
pre-light while both hold. Post-fix, forced :active: filter computes
to exactly `brightness(1.45)`, animation list `p3-bob, pl-cuepulse`.

**262 (pass 167's dead color step).** Pre-fix, CDP-forced :hover on a
door: its h3 computed rgb(125,255,138) — pass3's #7dff8a !important.
Sanity: the same h3 under :target computed rgb(165,255,176) via pass
251, proving the channel. The step is re-stated with !important
((0,4,2) over pass3's (0,2,1)); passes 198/206's amber confirmations
are re-stated with !important after it so they survive the new green.
Post-fix: forced :hover → rgb(165,255,176) exact; forced
:hover+:active → rgb(255,176,0) exact; pass 251 re-verified clean
(no forcing) at rgb(165,255,176).

## The 20 passes

- 261 — REPAIR: SCROLL cue press flare renders (above)
- 262 — REPAIR: Fallout title phosphor step renders (above)
- 263 — chip's bloom stands at its peak frame while the band is :target
- 264 — stat .src hints light together at quarter azure on band :focus-within
- 265 — Start pill's flipped bevel releases at .3s against the snap press-in
- 266 — tagline plate takes pass 248's rim on :active
- 267 — nav's five plain entries take the 1px press step
- 268 — readout labels take pass 12's glow at half strength (.38) on :target
- 269 — stamps pool at half ink on band :focus-within (adapted)
- 270 — counter labels tick-flash once, staggered, as the strip enters view
- 271 — SECTION bars hold pass 180's wake glow once the doors band is in view
- 272 — footer badges open to .06em on #contact arrival
- 273 — menu number steps to 5px under the press (pass 192's idiom)
- 274 — menu plate rims at half strength (30%) on hover, :not(:focus-within)
- 275 — stat figure takes the quarter glow on pill hover
- 276 — tray's middle dot holds brightness(1.6) while #work is :target
- 277 — readout rim warms at half strength (.09) on band :focus-within
- 278 — stamps stand straight on arrival, rock retired on :target (adapted)
- 279 — drop cap sits filled (92% brick) on notes arrival, with 253's edge
- 280 — colophon's color cycle runs on #contact arrival (capstone)

## Adaptations (queue items changed on evidence, logged in POLISH_LOG.md)

- 269: the queue asked for pass 246's half-ink as a stamp COLOR;
  stamp color is pass3-locked at full brick !important (pass 126's
  evidence). The half-ink landed on pass 126's channel instead —
  the inset ink pool at half alphas (.15/.08), band-wide on
  :focus-within. Verified by focusing the band's real tab path
  (its OPEN THE STUDY link; the scraps hold no focusable
  descendants): both scraps' stamps pool at exactly
  rgba(122,31,31,.15)/(.08).
- 278: the queue's straighten was written as a static rotate(0);
  verification found alive.css rocks every medieval stamp
  (alive-rock, 4s alternate-reverse under no-preference), and a
  running animation overrides any static transform — stamps probed
  mid-rock at +1.2/−1.25deg in every state. The :target rules also
  retire the rock (animation:none, pass 261's pattern); verified:
  all three stamps compute the identity matrix with animation
  none, holding 1.8s later.

## Found, not fixed (queued first for batch 15)

- Pass 89's stamp straighten (scrap hover/focus-within) and pass
  214's stamp press (scale .94 on scrap :active) are dead in
  production for the same reason 278 was: alive-rock owns the
  stamps' transform in every state. Batch 15's queue opens with
  both repairs on 278's proven pattern.

## Verification

Final tree (65a4cc3):
- polish-loop harness: 556/556 (280 pass blocks, batch-14 spot
  checks, batch-14 RM kills)
- clipv3 harness2: 233/0; harness3: 44/0; tank: 11/11; bg: 61/61;
  home-polish: 29/29 (no D3 flake this run)

Live-render verification (headless Chromium, CDP) covered all 20
passes in real computed styles: both repairs before/after (above);
263 exact peak shadow with animation none under #doors; 264 by real
focus on the stat BUTTONs (focused hint guarded out, sibling lit);
265's computed transition list exact (transform .18s, filter .5s,
box-shadow .3s); 266/274 drop-shadows at .55/.30 alpha in the live
sampled --ah-edge; 267 translateY(1px) and 273 translateX(5px) as
settled matrices; 268's shadow + 242's warm color together; 269/277
settled exact after rAF pumps; 270/271 on real inview scrolls;
272 at .72px (.06em); 275 exact quarter glow; 276 by time series
(1 → 1.6 by 500ms, holding at 900/1600ms); 278 identity matrices;
279's ::first-letter fill exact; 280's pl-colopal running. Zero
page errors. Diagnosed artifacts, not chased: stale CDP node ids
after DOM churn (fresh document per force), mid-transition samples
(settled + pumped re-runs), one leaked forced state (clean re-read
taken), frame starvation on idle holds (one contrary 276 sample;
the same path read 1.52 mid-flight in the prior run).

## Live proof

Production bytes fetched 2026-12-02 18:44 ET, byte-identical to
shipped on first fetch after deploy:
- https://www.darekanderson.me/assets/polish-loop.css
  sha256 4ae92e00541f4942a19485022ee23002c28c7f85246f6664c932ed537514b48e
- https://www.darekanderson.me/assets/polish-loop.js
  sha256 f6d63ac245425a21ce2c547745446b93547d067236d4ef413da260e571ab33bc
- Production index.html serves both references.

## Continuation state

- Next pass: 281. Batch-15 queue is recorded in POLISH_LOG.md;
  head items: (1) repair pass 89's stamp straighten (alive-rock
  override); (2) repair pass 214's stamp press (same override);
  (3) the pressed stat pill's own gloss sweep; (4) readout rows
  take 204's wash at half strength on band :focus-within.
