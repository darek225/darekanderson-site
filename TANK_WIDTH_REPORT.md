# TANK WIDTH — side-space fix

Darek, Dec 5: the tank itself is good, but "there's space on the side of the
screen." Fixed: the riveted tank window now runs edge to edge at desktop
widths. One file changed (`assets/tank-section.css`, two rules added);
fishtank.js, the frame, the hint, and all copy untouched.

## Diagnosis (measured, not guessed)

Rendered the shipped home page in headless Chrome at 1440 / 1920 / 390 and
measured the band geometry. The dead space had two stacked causes:

1. **The generic section rule caps the band's box.** `assets/web2.css:171` —
   `section{padding:22px 14px 6px; max-width:var(--pagew); margin:0 auto}`
   with `--pagew:1180px`. The Dec 2 TANK SEPARATION lane gave #tank a solid
   `--bandbg:#0a0d1a`, so .era-band's box-shadow bleed painted the dark wall
   edge to edge — but the section box itself (and everything in it) still
   stopped at 1180px, centred. The wall was full-width; the window floated
   in the middle of it.
2. **The wrap had its own cap.** `assets/pass3.css:336` —
   `.tank-wrap{max-width:1180px;margin:0 auto}` — plus the section's 14px
   side padding inset the wrap a further 14px inside the column.

Before measurements (frame = `.tank-frame` outer edge, the visible window):

| viewport | section box | wrap | frame span | dead wall per side |
|---|---|---|---|---|
| 1440 | x 130→1310 (1180) | x 144→1296 (1152) | x 128→1312 | **128px** |
| 1920 | x 370→1550 (1180) | x 384→1536 (1152) | x 368→1552 | **368px** |
| 390 | x 0→390 | x 14→376 (362) | x 3→387 | ~0 (already full-bleed) |

## Fix (assets/tank-section.css only)

```css
#tank{max-width:none;margin-left:0;margin-right:0;padding-left:0;padding-right:0}
#tank .tank-wrap{max-width:none;margin:0 var(--tw-rail,16px)}
```

The section leaves the 1180px page column entirely (every other band keeps
its column), and the wrap runs to the section's edges inset by exactly one
rail width — `--tw-rail` is the frame's own rail size from tank-window.css
(16px desktop, 11px ≤700px) — so the frame's outer edge lands flush on the
viewport edge with the full rail and its rivets visible, instead of the
rails hanging half off-screen. Specificity: `#tank` (1,0,0) and
`#tank .tank-wrap` (1,1,0) beat the generic `section` rule and pass3's
`.tank-wrap` outright; no other sheet sets width/margin channels on #tank
(grepped: polish-loop's tank passes touch paint only — caustics, hint,
box-shadow — and still match and fire).

fishtank.js needed no change: its `size()` derives the canvas resolution
from the rendered width at a fixed 960:430 aspect (`W = rect.width × .6`,
`H = W × 430/960`), so the water scales up with the wrap, same aspect,
same scale factor as before. Contents, inhabitants, behaviour, the hint
("click the water to feed them"), and the solid #0a0d1a separation bleed
are all byte-untouched.

## After measurements

| viewport | wrap | frame span | dead wall per side | page overflow |
|---|---|---|---|---|
| 1440 | x 16→1424 (1408) | **x 0→1440** | **0** | none (scrollWidth 1440 = innerWidth) |
| 1920 | x 16→1904 (1888) | **x 0→1920** | **0** | none (1920 = 1920) |
| 390 | x 11→379 (368) | **x 0→390** | **0** | none (390 = 390) |

Canvas height grows in proportion (fixed aspect): 516px → 631px at 1440,
→ 846px at 1920. At 390 the frame was already effectively full-bleed; it is
now exactly flush (0→390 vs 3→387 before, rails previously clipped by the
section padding) — no regression.

## Verification

- tank-harness: **11/11 PASS** (unchanged from baseline)
- tank-smoke: **PASS**
- home-polish harness: **29/0**
- visual-fix harness: **27/0** (incl. D5: hint text present, stale tank
  label lines absent)
- Reduced-motion: no animation added or altered; the change is two static
  layout rules. Content visible by default: nothing gated, nothing hidden.
- Captures in `tank-width-captures/`: before-1440/1920/390.png and
  after-1440/1920/390.png (band region). Capture caveat: the sandbox
  headless shell has no WebGL, so the water in the captures is fishtank's
  own 2D fallback paint; the geometry is computed-layout truth from the
  same renders, and in a WebGL browser `size()` rescales the live canvas
  from the same rendered widths measured here.

## Ship record

- Fix commit `a6a5e6f` on branch `tank-width` (worktree
  `~/workspace/darekanderson-site-wt/tank-width`), authored darek225.
- Merged to main as `1acee63` (first push raced a sibling lane's merge and
  was redone clean on the new tip; no conflicts — the change is confined
  to `assets/tank-section.css`, the report, and `tank-width-captures/`).
- The Vercel webhook missed the merge: 20 production polls over ~10 min
  served the old CSS. One empty darek225 re-trigger commit (`bd4d008`)
  landed it; production served the new rules on poll 2 after that.
- Live verification (Python requests): production
  `assets/tank-section.css` is **byte-identical** to the shipped file
  (sha256 `a513afd09b88f13c7394cf115852309049efa489c9f7bb3ebbcd349f964a89c2`),
  home page 200 with the sheet linked.
