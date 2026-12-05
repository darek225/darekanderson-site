# SEARCH RAIN FIX — Dec 5, 2026

## Diagnosed mechanism (what was actually wrong)

The rain was never broken as code. It was tuned below the visibility floor.

Evidence, in order:

1. **Production serves exactly the repo bytes.** sha256 of production
   `assets/search-rain.js`, `search-aqua.css`, `search-aqua.js`, `kit.js`
   match origin/main byte for byte; production `search.html` references
   `assets/search-rain.js` (defer) and contains `.aqua-world`. No stale
   deploy, no missing file, no wrong path.
2. **The script runs.** In the sandbox shell the page loads with the rain
   canvas created inside `.aqua-world`, the simulation running
   (`running: true, reduced: false`), the field populated, runs
   descending and laying trails, zero page errors attributable to it.
3. **But what it drew was nearly invisible.** Measured on the live canvas
   (pre-fix build): rain "ink" (pixels with alpha > 10) covered **0.89%**
   of the pane; the dark refraction component that gives a bead contrast
   against a bright background covered **0.014%**. Beads were seeded at
   radius 1.2–3.4 CSS px (sprites ~3–9px, mostly low-alpha white) and
   condensation specks at 1.3–4.5px, drawn in near-white on a bright cyan
   gradient — white on bright aqua at 3px is below what an eye picks out
   at arm's length, especially in peripheral vision.
4. **Placement compounded it.** The canvas sits inside `.aqua-world`
   (z-index 0) under the `.page` chrome (z-index 1), whose search panel
   is frosted glass with backdrop blur. Whatever faint contrast the
   beads had behind the panel — the center of the screen, where the eye
   is — was blurred away. Only the margins could ever show it, faintly.
5. **Motion was easy to miss too.** Runs are brief, and the idle
   guarantee allowed ~7s of stillness between them; a sampled stats
   window ~10s after load showed 0 runners. A normal look at the page
   caught a static field of pinpricks, i.e. nothing.

In-page composite exports (the sandbox's screenshot path is blind to
the 2D canvas; exports composite the live canvas over the page's own
aqua-deep gradient) confirm the read: pre-fix frames show a handful of
pinprick specks and ghost trails on an empty gradient.

One dead end, recorded so it is not re-chased: a direct probe of the
production URL from the sandbox shell fails with
ERR_INTERNET_DISCONNECTED (the shell has no direct egress; that is why
the harness serves the worktree by Fetch interception). It is a shell
property, not a site property.

Also fixed in passing: the smoke's "droplet ran down the pane" check
was tracking the wrong runner (first in array order, not the released
one) and could release a bead 10px above the bottom edge with no room
to descend. The check now tracks the released drop among all runners
and releases until one has headroom. Both were harness flaws; the Dec 3
run's single FAIL was this, not the page.

## The fix (assets/search-rain.js only; design and physics unchanged)

Same pane-physics model, same 30 updates/s cap, DPR ≤ 2, pauses when
hidden/offscreen, reduced-motion = one static seeded field. What
changed is scale, contrast, wetness and cadence — the four numbers
that were under the floor:

- **Bead scale ~1.8×:** seed radius 1.2–3.4 → 2.0–5.4; nucleation
  1.1–2.0 → 1.8–3.2; release size 2.5–4.1 → 4.2–6.8; merge cap
  5.2 → 7.6; run stop threshold 1.5 → 2.4; condensation growth
  0.010 → 0.016/s to match; specks 0.4–1.4 → 0.7–2.0, drawn at 3.6×.
- **Sprite contrast:** refraction shadow 0.50 → 0.62 alpha (skirt
  0.22 → 0.30), dark rim stroke 0.38 → 0.52, body/rim/specular stops
  raised ~0.06–0.08 each; micro sprite centre 0.72 → 0.85.
- **Wetter trails:** run stamp alpha 0.055 → 0.10, seeded fake trails
  0.028 → 0.05, trail under-stroke factor 0.55 → 0.7. Dry time (~13s)
  unchanged.
- **Density:** beads per area /52000 → /40000 (cap 34 → 40), specks
  /11000 → /9500 (cap 240 → 260).
- **Cadence:** idle release gap 7s → 4.5s (heaviest bead threshold
  1.9 → 3.0 to match the new scale), and the seeded field now starts
  with **two** runners in flight instead of one, so motion is on
  screen in the first seconds.

`search.css`, `search.js`, `search-aqua.js` and `search.html` are
untouched. The layer still paints under the chrome, as designed.

## Proof

`search-rain-smoke.js`: **25 pass / 0 fail** (was 22/1 pre-fix, the 1
being the harness flaw above). Two new checks encode the floor so this
cannot silently regress:

- bead footprint ≥ 10px wide for an r=5 bead (pre-fix equivalent ~5px);
- rain ink ≥ 2% of the pane (measured **3.3–4.2%** across runs, vs
  0.89% pre-fix), while droplet-shadow coverage stays **0.037%**,
  far under the 2% contrast guard — the text contrast floor holds.

Sim + render cost 1.34ms/frame (bar: < 4ms); page rAF rate not
materially degraded vs the no-rain control; search results intact
(dowser = 22); CD mini-deck coexists; 390px clean; reduced-motion
static field painted and visible; no-JS page unchanged.

Visual evidence in `search-rain-captures/` (in-page composites, the
only honest capture path for this canvas): `full-t0/t1/t2.png` are a
full-viewport sequence ~0.7s apart with a run in flight — beads with
rims and highlights across the pane, wet trails standing out against
the gradient; `open-f0..f5.png` and `run-f0..f5.png` are the tracked
run sequences. Compare against the pre-fix frames in git history: the
difference is not subtle anymore.

## Ship record

- Branch `search-rain-fix`, code commit `12c7b26` (darek225), merged
  to main at `d1c4c12` (one push was rejected because main moved under
  the merge; re-merged onto the new main and pushed clean).
- Live verification: production `assets/search-rain.js` sha256
  `e4046a3babd7dce0…` matched the shipped file on the 4th poll (~1 min
  after the push; the first polls still served the pre-fix
  `063b6e08e3a0…`). No re-trigger commit was needed.
