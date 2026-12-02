# FIX REPORT — Pass 3: blank era bands + bubble/background restyle

Reported by Darek, live, 2026-12-01 21:45 ET: "if you scroll down all the
content is gone." Fixed, redeployed, and live-verified the same night
(2026-12-01 21:48 ET). Commits: fix `4307fd2` (branch pass3), merge
`a2ed33e` on main, both darek225 identity.

## Root cause (two stacked defects, either one sufficient)

1. **CSS gated visibility on a JS-added class.** `assets/pass3.css` had
   `.era-band{opacity:0;transform:translateY(26px);...}` with visibility
   restored only by `.era-band.p3-inview`. Almost all home content below
   the Detroit hero lives inside `.era-band` sections (gloss hero band,
   tank, machines, work, notes, study, doors, counters, footer — 9 bands),
   so if the class never arrived, the whole page below the hero was
   invisible while present in the markup.
2. **The reveal JS crashed before it could ever add the class.**
   Section 6 of `assets/pass3.js` (the era-band IntersectionObserver
   block) is a separate IIFE that read the variable `reduce`, which is
   declared only inside the *first* IIFE's scope. Deterministic repro
   (Node, DOM stubs, running section 6 alone):

   ```
   section6 THROWS: ReferenceError: reduce is not defined
   ```

   The observer was therefore never constructed on the home page. (On
   other pages section 6 returns early — no `.era-band` elements — so
   the error was home-only.) Pass 3's headless tests stubbed/exercised
   the player and components but never executed section 6 against the
   real band markup in a browser, and the sandbox could not produce
   browser screenshots, so the defect shipped unseen.

## The fix (binding principle: content visible by default)

- `pass3.css`: `.era-band{opacity:1;transform:none}`. The reveal is now
  an *animation* (`.era-band.p3-inview{animation:p3-bandin .6s ease both}`,
  keyframes from offset/transparent to natural) applied only when JS
  adds the class. No-JS, JS-error, and observer-never-fires all render
  fully visible. Reduced-motion variant updated to match.
- `pass3.js` section 6: `reduce` is now defined locally inside the IIFE
  (with a comment recording the bug). Post-fix repro: section 6 runs
  clean and adds `.p3-inview` via the observer.
- **Audit of the same pattern, all 19 pages:** every page loads only
  `web2.css + pass2.css + pass3.css`. The only content-visibility gate
  in that set was the `.era-band` rule (home only — `grep` confirms
  `era-band` appears in no other page). `main-v20.css`'s older
  `.js .opener` gating is not loaded by any current page, and
  `web2.css` applies no hidden state to `.opener`, so enhance.js's
  reveal targets are never hidden. `.ah-vid{opacity:0}` is the hero's
  stacked-video B-layer (poster + A-layer render regardless) and
  `.to-top` is a scroll button, not content. Keyframe `from{opacity:0}`
  animations (slide-ins) end visible and are not gates.

## Bubble + background restyle (Darek, 21:44 ET)

Reference: frames extracted from the site's own
`assets/video/ambient-loop.mp4` (saved as before-evidence in
`redesign-previews/pass3-fix/ambient-loop-frame-clean.png` and
`...-grass.png`). What the loop actually looks like: a luminous
pale-cyan core radiating to saturated azure edges, a pink bloom in the
top-left, green settling at the bottom — and **thin soap-film bubbles**,
not thick glass spheres: interiors almost fully transparent, a thin
iridescent rainbow rim (pink/gold/green/cyan/violet segments), one soft
upper-left highlight, and a small 4-point star glint on larger bubbles.

- `assets/interactive-bg.js`: `drawVistaBubble` (opaque blue glass
  ball) replaced by `drawSoapBubble` implementing the loop look —
  near-transparent interior (alpha .04–.16), travelling thin-film rim
  segments in 6 hues, delicate specular ellipse, bottom refraction
  wash, star glint on bubbles >15px. Spawn sizes rebalanced to the
  loop's mix (many small, ~14% large). All interactions (float, wobble,
  cursor push, click-pop, drag) unchanged.
- `assets/pass3.css`: `body.t-gloss` background overridden to the
  loop's gradient stack (pink bloom top-left, white-cyan core,
  `#55d6f5 → #18a9e9 → #0a6cc4` azure field, green bottom settle),
  blend mode reset to normal. This is the background the bubbles float
  over in the hero-adjacent gloss band. The `.dom-bubble` bubble-tank
  toy was restyled to match (transparent center, multi-hue inset film
  sheen) instead of the old blue-glass fill.
- Before/after: before = loop frames above vs the old renderer's
  opaque blue spheres + pale `#8fd4ff → #fff` wash (Pass 3 B3 code);
  after = soap-film renderer + loop gradient, verified in live bytes
  below. Browser screenshots remain unavailable in this sandbox (same
  limitation recorded in REDESIGN_REPORT_PASS3.md), so the visual delta
  is documented against the extracted loop frames rather than claimed
  from a capture.

## Live verification (2026-12-01 21:48 ET, production bytes)

```
home HTML: 200; era-band markup present: aero, brutal, fallout, gloss,
  medieval, news, source, teletext, win95 (9 bands)
live pass3.css:  .era-band{opacity:1;transform:none}  ✓
live pass3.css:  occurrences of '.era-band{opacity:0' = 0  ✓
live pass3.js:   local-reduce fix present  ✓
live interactive-bg.js: drawSoapBubble present (def + call)  ✓
live pass3.css:  loop azure #18a9e9 gloss background present  ✓
```

No copy or facts changed. WildClash untouched (no popups).
