# CLIP V3 REPORT — hero clip system v3 (seams, likeness, direction, duration, reach-poke)

Branch `clip-v3`, built on Pass 3 + visibility fix (live on main). Scope: hero only.
Player: `assets/android-hero.js`; hero CSS in `assets/pass3.css`; clips in `assets/video/hero-clips/`.

## 1. Clip inventory (10 spokes + hub + 2 ping-pong files)

| File | Role | Source raw | Final duration | Size |
|---|---|---|---|---|
| idle.mp4 | hub loop | clips-wide2 idle | 10.00s | 468K |
| look-left-pp.mp4 | hover screen-left (played) | clips-wide2 look-left | 3.00s | 180K |
| look-right-pp.mp4 | hover screen-right (played) | clips-wide2 look-right | 3.00s | 140K |
| look-left.mp4 / look-right.mp4 | unreferenced full-length fallbacks | clips-wide2 | 9.79s / 9.71s | 528K / 432K |
| poke-left.mp4 | click screen-left cheek | clips-wide2 poke-left | 3.04s | 228K |
| poke-right.mp4 | click screen-right cheek | clips-wide2 poke-right | 3.04s | 256K |
| poke-nose.mp4 | click nose box | clips-wide2 poke-nose | 3.00s | 236K |
| poke-top.mp4 | click forehead band (NEW, real clip) | clips-wide3 poke-top | 3.00s | 204K |
| look-down.mp4 | ambient (NEW) | clips-wide3 look-down | 3.04s | 172K |
| look-up.mp4 | ambient (NEW) | clips-wide3 look-up | 2.50s @1.25x | 144K |
| smirk.mp4 | ambient (NEW, funny) | clips-wide3 smirk | 3.00s | 204K |
| reach-poke.mp4 | menu press (NEW) | clips-wide3 reach-poke | 3.33s | 255K |

All encodes: no audio, libx264 crf 27, yuv420p, faststart, 1248x704 @24fps.

## 2. Seam fixes

- **Frame-difference trims.** Every raw is 240 frames. Each was decoded at 1/8 scale
  (156x88 gray) and scored per frame by mean absolute difference (MAD) against the
  idle hub's frame 0 (the neutral poster frame). Head trim = argmin MAD in the first
  25% of frames; tail trim = argmin MAD in the last 25%. Trim points (raw frames):
  idle 0-239 (kept whole, it is the reference), look-left 0-234, look-right 0-232,
  poke-left 0-219, poke-right 13-192, poke-nose 7-236, look-down 0-227,
  look-up 0-190, smirk 3-193, poke-top 13-199. Endpoint MAD improved in every case
  (e.g. poke-nose tail 5.02 -> 4.58, poke-right head 4.64 -> 4.57 at frame 13).
- **Crossfade raised 120ms -> 250ms** (`.ah-vid` transition in pass3.css), still only
  at neutral boundaries (spokes enter at idle's loop point, exit at their final frame).
- **Duration caps (21:56 feedback) then superseded the neutral trims for played
  length**: see §4. Final played spokes use the §2 head trims plus §4 end caps.

## 3. Likeness fix: ping-pong looks

Darek: full-profile frames don't look like him. look-left/right are no longer played
end-to-end. `look-left-pp.mp4` = first 36 frames of the trimmed look (1.5s, mid-turn,
~30 degrees) + those same 36 frames reversed = 72 frames / 3.00s. The return leg is
the outbound frames in reverse, so it lands back on the exact starting frames
(measured pp last-vs-first frame MAD 0.38-0.41, i.e. re-encode noise only), and the
head never reaches the not-him full profile. Mouse-third hovers use the pp files.

## 4. Duration caps (~2.5-3s per played spoke)

Raw MAD curves showed the reaction core lands early (poke peaks at raw frames
29-70) while tails settle slowly for 6+ seconds. Caps (raw frame windows, head
trim from §2 retained; end = start of the return trend, the 250ms neutral-boundary
crossfade covers the rest):

| Clip | Window (raw frames) | Rate | Played |
|---|---|---|---|
| poke-left | 0-72 | 1.0x | 3.04s |
| poke-right | 13-85 | 1.0x | 3.04s |
| poke-nose | 7-78 | 1.0x | 3.00s |
| poke-top | 13-84 | 1.0x | 3.00s |
| look-down | 0-72 | 1.0x | 3.04s |
| look-up | 0-72 | 1.25x (setpts 0.8) | 2.50s |
| smirk | 3-74 | 1.0x | 3.00s |
| look-left-pp / look-right-pp | 36 fwd + 36 rev | 1.0x | 3.00s |
| reach-poke | see §6 | 1.25x | 3.33s |

Bonus: trimming poke-right to frames 13-85 also cuts its one stray screen-left
recoil profile at ~frame 110 (see §5).

## 5. Direction mapping is SCREEN-relative (verified from frames, 21:56 feedback)

Peak/early/strip frames were extracted from every directional clip and read in
screen coordinates. Finding that overrides the anatomical-label assumption: the
generator used mixed conventions, so labels alone were not trustworthy.

| Screen zone / trigger | File played | Verified screen direction (frame evidence) |
|---|---|---|
| hover left third | look-left-pp.mp4 | peak frame: full profile, nose pointing screen-LEFT |
| hover right third | look-right-pp.mp4 | peak frame: profile, nose pointing screen-RIGHT |
| click left cheek (fx<.49) | poke-left.mp4 | frames 20/50/80: sustained gaze/head toward screen-LEFT (goofy cross-eyed snap left, then startled left profile) |
| click right cheek (fx>=.49) | poke-right.mp4 | frame 20 scrunch (neutral), 50: head turned screen-RIGHT, 80/140: glances screen-RIGHT |
| click nose box | poke-nose.mp4 | center: eyes cross down at own nose, head pulls back (direction-neutral) |
| click forehead band | poke-top.mp4 | full duck straight down (direction-neutral) |
| ambient | look-down / look-up / smirk | down / up / front smirk (direction-neutral) |

So no file swap was needed: after the §4 trims, each file's dominant reaction
already points the screen way its zone expects, and the player's internal names
are documented as screen-relative in code. HUD mode text uses the same names
(MODE: POKE LEFT = screen-left).
One real zone bug WAS found and fixed: the nose box (fx .43-.57) swallowed most
cheek clicks, so side clicks produced the neutral nose reaction. Nose box narrowed
to fx .46-.54, fy .42-.58; cheek clicks now reach the side pokes (harness-tested).

## 6. Reach-poke: he presses the menu item (21:59 + 22:02 + 22:06 feedback)

**Clip.** Raw reach-poke arc: neutral -> camera poke (~3.5s) -> turn to screen-left
+ poke at off-frame left (~5-7s) -> neutral. Trimmed to a splice: raw frames 0-30
(neutral + hand starts) concat raw frames 114-180 (screen-left turn, poke, return
to front), whole thing at 1.25x (setpts 0.8) = 98 output frames / 3.33s, 255K.
The camera poke was dropped (allowed) to keep it tight. Verified from the encoded
file at t=0.2/1.0/1.9/3.1s: neutral -> hand rising -> turned screen-left, finger
extended -> neutral.

**Contact calibration.** Contact plateau in the encoded clip: t=1.85s and t=2.00s
frames are near-identical with the finger fully extended. Fingertip grounded on
the t=1.85s frame: normalized (0.105, 0.424) of the 1248x704 frame.
CONTACT_MS = 1800 (press fires then, clocked from actual clip start via a
crossfadeTo start hook, not from the click).

**Aim (computational, per click).** One fixed clip cannot natively hit 8 items,
so the screen layer shifts: `computeAim(item)` reads the item's live
getBoundingClientRect (never hardcoded), maps the calibrated fingertip through
the cover-fit (object-position 50% 30%), and solves for the minimal zoom
Z >= 1.05 whose coverage headroom admits the translate T that puts the fingertip
exactly on the item center: T = (itemC - C) - Z*(finger - C),
|Tx| <= (Z*cw - W)/2, |Ty| <= (Z*ch - H)/2. Residual is 0.00px by construction
at every item. A permanent base zoom fitting the bottom item would need 2.08x
(wrecking the idle framing), so the zoom is transient per click: it tweens in
during the poke and resets under the fade-out. Desktop geometry table
(1280x800 viewport, window 1242x699, item centers x=141, y from CSS layout;
harness replicates it exactly):

| Item | Center y | Zoom Z | Translate (Tx, Ty) | Residual |
|---|---|---|---|---|
| 01 WORK | 370 | 1.25 | (+133, +87) | 0.00px |
| 02 NEWS | 406 | 1.37 | (+192, +129) | 0.00px |
| 03 PROJECT UPDATES | 441 | 1.49 | (+251, +170) | 0.00px |
| 04 BUSINESSES | 476 | 1.61 | (+310, +212) | 0.00px |
| 05 NOTES | 511 | 1.72 | (+364, +253) | 0.00px |
| 06 STORY | 547 | 1.84 | (+423, +295) | 0.00px |
| 07 RESUME | 582 | 1.96 | (+482, +336) | 0.00px |
| 08 CONTACT | 617 | 2.08 | (+540, +378) | 0.00px |

Mobile (390x844, window 378x540) solves at Z 1.05-1.88, residuals 0.00px
(cover-fit pre-crops the frame, so less added zoom is needed).

**Smoothness (22:06).** The shift is a timed ease-in-out cubic tween whose
duration is CONTACT_MS: it starts when the clip starts and the fingertip
arrives at the item center exactly as the poke fully extends. The #ah-screen
CSS transition is disabled during aim mode so it can't double-smooth. The
mouse-follow input is suspended during aim so the geometry stays exact.
Parallax: the menu/HUD layer counter-shifts by -4.5% of the aim offset
(clamped +/-12px) via --aimpx/--aimpy custom properties, same tween.
Reset: 900ms ease-in-out tween home, under the fade for page items.
No base-scale increase was needed: reachability is per-item zoom (table
above), endpoints unchanged by easing.

**Button animation (22:06).** At the contact timestamp the item gets
`.ah-pressed`: press-in scale .96 + inner shadow/depth, plus an
`.ah-press-ring` span that expands a glow ring from the item center
(the exact contact point) and fades over .65s. `.ah-pressed` is removed
when the clip ends (release as his finger retracts).

**Flow.** Click any .ah-menu item -> default + kit.js handlers are stopped
(player listener registered first; android-hero.js runs before deferred
kit.js) -> reach-poke force-plays (interrupts anything, clears
pending/queued, strips the interrupted spoke's ended handler, pauses it;
extra clicks while busy are ignored) -> at clip end: page items add
`body.p3-leaving` (400ms fade) then navigate; anchor items (#work)
smooth-scroll; CONTACT replays the click with a bypass flag so kit.js's
own popup opens. Destination pages fade in via a shared pass3.css body
animation (animation-only, never a visibility gate; disabled under
prefers-reduced-motion). Fallbacks: reduced-motion/data-saver = no
interception at all; clips not loaded yet = fade-only navigation (or the
item's instant default action for anchor/contact).

## 7. Idle variety

Ambient scheduler: armed at load and on every return to idle; fires after a
randomized 20-40s; only when idle, not busy, nothing pending/queued, tab
visible. Picks look-down / look-up / smirk, never the same one twice in a
row; enters via the pending path so it starts exactly at idle's loop point.
Pokes keep interrupt priority; queue depth 1 unchanged.

## 8. Player state machine — harness evidence

Node harness (stubbed DOM/video/canvas, fake clock) executing the real
`assets/android-hero.js`: **79/79 checks PASS**, covering: init/preload;
look pending -> loop-point entry -> pp file -> return; poke interrupts
look; queue depth 1; forehead -> poke-top; nose box; both cheek zones
(screen-relative); ambient pick / no-repeat / blocked-while-busy /
timer fires <=45s; aim solutions for all 8 items (Z + residual);
anchor flow (poke -> smooth scroll, no navigation, menu reusable);
contact flow (kit handler suppressed during poke, replayed after);
page flow (pressed at contact timestamp, extra clicks ignored, fade
class, single navigation); clips-not-loaded fallback (fade only);
all files exist; all played durations within caps; 250ms crossfade;
pressed/ring/fade-in/parallax CSS present; no ah-duck remnants.

## 9. Live verification

(appended after deploy)

Verified 2026-12-01 22:11 ET (after merge fa5942d pushed to origin/main,
Vercel auto-deploy):
- Live `assets/android-hero.js` contains the v3 player (8 reach-poke refs,
  computeAim, ambient scheduler).
- All 11 played files serve HTTP 200 at the exact local byte sizes:
  idle 476499, look-left-pp 182920, look-right-pp 140970, poke-left 230230,
  poke-right 260520, poke-nose 241653, poke-top 206480, look-down 174661,
  look-up 146497, smirk 206842, reach-poke 260992.
- sha256 of live reach-poke.mp4 = 9b28b10d98f6a037... == local encode;
  live poke-top.mp4 = 1546f94cde71e6a0... == local encode.
- Live home page references hero-clips/idle.mp4; live pass3.css contains
  .ah-press-ring, p3pagein and --aimpx (4 marker matches).

Notes: `main` was checked out in another agent's worktree
(darekanderson-site-wt/defectfix), so the merge was done in a detached
worktree and pushed as HEAD:main (55f8851 -> fa5942d). The hero screenshot
limitation from Pass 3 still applies (no working browser capture in this
environment); interaction evidence is the 79-check Node harness above.
## 10. v3.1 addendum (22:10-22:17 ET feedback) — supersedes where it differs

### 10a. "I still see my character reset" — poster bridge + color match + idle ping-pong
- **Poster bridge.** New element `#ah-still` (in #ah-screen, z-index 2) whose
  src is `assets/photos/android-neutral.jpg` — a still EXTRACTED FROM
  idle.mp4's own first frame, so it is pixel-identical to the hub's frame 0
  (measured poster-vs-idle-frame0 MAD 0.776 at 156x88 gray = JPEG encode
  noise only). The same file is now the video poster. Player switching was
  rewritten around `bridgeTo(name)`: fade the still IN over the playing
  clip (250ms), swap clips underneath it, fade the still OUT over the new
  clip's neutral first frames. No boundary is ever a visible cut.
- **Color match.** Per-channel mean RGB of every clip's neutral frame was
  measured against the poster. Raw deltas were small but real (worst:
  poke-right blue -2.0/255; a constant lutrgb colorspace offset of about
  (-1.8,-2.5,-0.9) also appeared). Two measured lutrgb gain passes
  (gains 0.994-1.013 per channel, per clip) brought every first frame to
  within +/-0.68 of the poster per channel (most within +/-0.35).
- **Idle ping-pong.** idle.mp4 is now forward+reverse (480 frames, 20.0s):
  its last frame IS its first frame, so the loop point cannot cut.
  Measured wrap MAD (last vs first frame) = 1.444 (x264 re-encode noise;
  zero pose change).
- **Boundary diffs (156x88 gray MAD vs the poster still), final:**

  | clip | first frame | last frame |
  |---|---|---|
  | look-left-pp | 1.92 | 1.85 |
  | look-right-pp | 4.06 | 3.94 |
  | poke-left | 4.46 | 12.71 |
  | poke-right | 5.24 | 8.17 |
  | poke-nose | 4.10 | 9.53 |
  | poke-top | 5.05 | 14.02 |
  | look-down | 1.85 | 12.84 |
  | look-up | 1.94 | 9.39 |
  | smirk | 4.78 | 13.82 |
  | reach-poke | 1.73 | 6.33 |

  First frames: color is matched (above); the residual 1.7-5.2 MAD is
  per-generation pose micro-difference (each clip's frame 0 is a separate
  model render of the same still, not a pixel copy) — the bridge turns it
  into a 250ms cross-blend. Last frames are higher BY DESIGN: the ~3s
  duration caps cut the slow settle tail, so a spoke ends mid-return; the
  bridge fades that frame into the poster over 250ms (a settle, not a
  reset). A hard cut at these diffs was the old visible pop; a fade at
  these diffs is the fix.

### 10b. Hero presentation fails (cloud-browser verification, 22:09 ET)
Diagnosed from the CSS cascade, not guessed:
- **Not full-bleed:** web2.css line 170 caps EVERY `section` at
  `max-width:var(--pagew)` (1180px) centered — #android-hero included.
  The "cyan gutters" were the body gloss gradient beside the capped
  section. Fix: `#android-hero{max-width:none;width:100%;margin:0;
  padding:0}`, `#ah-window{width:100vw;height:100vh/100svh}` — the video
  (object-fit cover) now fills the viewport edge to edge.
- **Overlays invisible:** HUD/menu text was bare steel-blue (#0d5a94 /
  #0a2f47) at 11-14px over the pale studio backdrop — it washed out at
  screenshot scale, and the menu sits low so top crops missed it. Fix:
  every overlay (HUD TL/TR/BR, menu head + links, dialog, SCROLL) now
  sits on a dark plate `rgba(7,22,38,.78)` with #eaf4fc text at
  z-index 5 (above video z1, still z2, blend z2). Plate composite over
  the backdrop = rgb(55,68,83); measured contrast vs text = 8.88:1
  (WCAG AA, needs 4.5:1).
- **Bottom hard seam:** the window's framed bottom edge + box-shadow met
  the next band directly. Fix: frame removed (full-bleed) plus a
  `.ah-blend` strip (110px gradient from transparent to #8fd4ff, the
  gloss band's top color) across the hero's bottom edge.
- **Aim table updated for the full-bleed window** (1280x800, item
  centers x=131): Z = 1.36, 1.46, 1.57, 1.67, 1.78, 1.88, 1.98, 2.09 for
  items 01-08; translate up to (+662,+433); residual 0.00px every item
  (harness asserts the same table). Aim remains computed live from
  getBoundingClientRect, so other viewports solve at click time.
- Harness layout assertions: overlay rects inside the hero rect, plate /
  z-index / 100vw / blend markers in CSS, still + blend + poster in HTML.

### 10c. Tagline rotator (killed line: "I turn ideas into things that exist")
- Mechanism in android-hero.js, one clearly-marked list:
  `TAGLINE_LINES` — entries `{ text, href? }`, one picked at random per
  page load. With href: renders as a link (new tab, rel=noopener,
  class .ah-tag-link: quiet blue, underline on hover/focus). Without:
  plain text. Empty list: slot stays hidden (it also starts
  display:none in HTML, so no empty plate ever flashes).
- Seeded with Darek's first line (22:15 ET):
  "They're deploying armed robot dogs in Haiti" ->
  https://x.com/nayibbukele/status/2121033839468306541
- The slot is the hero dialog (bottom-right, on a plate, max-width
  min(480px,44vw), overflow-wrap) — fully inside the hero.
- The killed line was also the H1 rotation's first variant and the
  static H1: removed from the rotation; static H1 now shows another
  EXISTING line ("Software that runs without me."). No copy invented.
  NOTE: the line still appears in the <title>/og:title metadata —
  left untouched as page-title scope; Darek's call if he wants it gone.

### 10d. Harness v3.1
Rebuilt for the bridge architecture (stub DOM from the real index.html,
fake clock): **86/86 checks PASS** — tagline link rendering (exact text,
href, target), bridge entry/exit/interrupt/queue, all zones at
full-bleed geometry, ambient, aim Z table (8 items), page/anchor/contact
menu flows through the bridge, clips-not-ready fallback, file/duration
checks (idle = 20.0s ping-pong; spokes <= 3.05s), and the static
CSS/HTML assertions of 10b/10c.

### 10e. Live verification
Verified 2026-12-01 22:25 ET (after merge 29e807c pushed to origin/main;
note: main had advanced with a polish pass, index.html auto-merged, the
report's append conflict was resolved keeping both sections):
- Live assets/android-hero.js contains TAGLINE_LINES + bridgeTo.
- sha256 live idle.mp4 = 6ceebaa3a56bd6f2... == local ping-pong encode;
  live reach-poke.mp4 = 500ccdcdd9ee75ef... == local corrected encode.
- assets/photos/android-neutral.jpg serves 200 (43163 bytes, == local);
  live home references ah-still + android-neutral.jpg; live pass3.css
  carries the plate/blend/100vw rules (9 marker matches).
