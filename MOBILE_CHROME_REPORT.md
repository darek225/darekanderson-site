# MOBILE CHROME FIXES — REPORT (2026-12-06)

Three defects from Darek's phone screenshot (Android, ~390px), fixed per his
Dec 6 order "All of those, fix them." All work reproduced and proven at 390px
and 360px in the sandbox Chromium rig (CDP-driven, worktree served locally).
Files changed: `assets/pass3.js`, `assets/pass3.css`. Nothing else.
Captures in `mobile-chrome-captures/`; the proof script is `mc-verify.js`
(35 checks, ALL PASS at both widths).

## Defect 1 — stamp badge eats the WORK WITH ME button

**What the stamp is:** not the gloss band's burst (that is `display:none`
under the XMB skin). It is `.p3-orbit`, the fixed bottom-left rotating
circular-text badge injected by `assets/pass3.js` (62px at ≤640px).

**Mechanism (measured, not guessed):** the site already has a chrome-overlap
guard (pass3.js §8, "HP1") that fades fixed chrome to a 0.1 ghost when it
covers text. Parked on the WORK WITH ME button it measured **overlap 62×44px,
badge opacity 1, no clear class, `elementFromPoint` at the overlap = the
badge's own SVG** — the letter-eating from the screenshot, reproduced exactly.
Root cause: the guard's candidate selector listed text containers
(`p, h1–h5, li, .card, .stat, …`) but never the interactive tags themselves,
so an `<a class="btn">` was invisible to it. The guard itself works — when
the badge overlapped a `.stat` (which is listed) it faded to 0.1 correctly.

**Fix (pass3.js + pass3.css):**
- `a, button` added to the guard's candidate selector (desktop + mobile).
- The Detroit `.ah-menu` stays exempt at desktop width (the guard's standing
  contract; it joins only via the mobile selector). First cut of this fix
  broke that contract and home-polish D1 caught it (badge ghosted over the
  menu at rest on desktop); the candidate filter now excludes `.ah-menu`
  descendants above 700px. Disclosed here because it happened.
- A cleared badge now also drops `pointer-events` (pass3.css), so the ghost
  cannot eat the tap meant for the button under it — before, even a faded
  badge would have swallowed the WORK WITH ME click.

**Proof:** every gloss-band interactive (COMBINE RESOURCES, WORK WITH ME,
RE-ROLL THE PAGE, the stat links) parked under the badge at 390 and 360:
badge ghosts to opacity 0.1, `pointer-events:none`, `elementFromPoint` at the
overlap center returns the target. A continuous scroll sweep across the band
(16–18 overlap samples per width) found zero frames with the badge opaque
over an interactive. The badge's spin is on the reduced-motion kill list
(verified: emulated RM → computed `animation-name: none`).

## Defect 2 — white bokeh blobs over the headline and lede

**Mechanism (layer isolation):** the BG canvas was ruled out first — its own
bitmap samples dark at every blob location. Isolation captures then removed
layers one at a time; the blobs survived canvas-hidden and body-bg-hidden,
and vanished only when the gloss band's pseudo-elements were killed. Source:
`pass3.css` `.era-gloss::before`, the Frutiger Aero "glass orbs" — three
white radial gradients (120px at 88%/30px, 70px at 6%/120px, 46px at
78%/210px) painted over the band, i.e. directly behind "Real business. Real
revenue." and the lede. The Detroit hero's ambient-light system was not
involved and was not touched.

**Fix:** the three orb gradients are gone. The `::before` now paints one
flat sheen — `linear-gradient(180deg, rgba(255,255,255,.10),
rgba(255,255,255,0) 45%)` — no spots, nothing pooled behind readable text.
The wave's own sparkle motes remain (they are the background's, and small).

**Proof:** computed `::before` background contains no `radial-gradient` at
either width; before/after captures at the screenshot's scroll state
(`diag-band-base.png` → `after-390-band.png`) show the headline area clean.

## Defect 3 — bright cyan "Contact" strip under the nav

**Mechanism:** the strip is not the section header and not a nav element. It
is the Detroit hero window's own tail: `.ah-blend` (pass3.css), a 110px strip
at the window's base that fades the hero into the page below, ending in solid
`#8fd4ff`, with the hero menu's last row (08 CONTACT) sitting on it. The
blend's target color is the light aqua the gloss band sat on *before* BG v2;
the band now floats on the dark PS3 wave, so the melt target matches nothing
and the strip reads as a foreign cyan band whenever the hero's tail is
trapped under the sticky kit-top mid-scroll.

**Fix:** the blend now fades to the wave's own base navy —
`linear-gradient(180deg, rgba(4,6,15,0), #04060f)` (`#04060f` is the BG
canvas's base top stop). Chosen over suppressing the strip in the nav-over-
hero combination because there is no clean signal for that state, and the
strip was wrong at *every* scroll position, not just under the bar: the hero
still melts at its base, into the ground it actually stands on. The menu's
CONTACT row now sits over the hero's own dark fade, continuous with the
Detroit bar above it.

**Proof:** computed blend background contains no `143, 212, 255` at either
width; `after-390-band.png` (same scroll state as the before capture) shows
no cyan slab — the hero tail reads as the hero's own menu over its backdrop.
Closed-nav appearance at 390 verified unchanged-or-better: kit-top renders
its normal themes in both states (`after-390-hero-rest.png`,
`after-390-band.png`); the hero at rest keeps its full window, the only
change being its bottom 110px now fades to dark navy instead of light cyan.

## Gates

- Overflow: 0px at 390 and 360.
- harness2: 249/0. harness3: 41/0. home-polish: 29/0 (after the D1 fix
  above). polish-loop suite: 3284/0.
- Copy/facts untouched (CSS/JS chrome logic only); content visible by
  default; no new text of any kind.
- Live verification: merged to main as `baecb96` and pushed; production
  byte check via Python requests confirmed all five fix markers live in
  www.darekanderson.me/assets/pass3.css (dark blend, flat sheen, cleared-
  badge pointer-events) and pass3.js (`a, button` candidates, `.ah-menu`
  desktop exclusion) on the second poll, ~30s after the push.

## Captures

- `diag-band-base.png` — before, screenshot state (all three defects visible)
- `diag-badge-on-button.png` — before, badge parked opaque on WORK WITH ME
- `after-390-band.png` / `after-360-band.png` — after, same scroll state
- `after-390-hero-rest.png` / `after-360-hero-rest.png` — hero at rest, after
