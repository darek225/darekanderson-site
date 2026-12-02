# BG XMB Report — literal XMB ambient state on the BG V2 wave (2026-12-02)

AESTHETICS_MAP.md recommendation #8, approved by Darek Dec 2, 13:46 ET:
"Home background: literal XMB ambient state (hue by month, brightness
by time of day) over the existing PS3-referenced ribbon bg." The real
XMB recolours itself by calendar month and brightens/dims by clock.
This pass layers exactly that onto the BG V2 silk wave in
`assets/interactive-bg.js`. Only the palette/timing logic changed —
wave geometry, sparkles, bubbles, lens math, and every other canvas
mode are untouched. New harness: `bg-harness.js` (repo root).

## Design — three nested clocks

1. **Micro-cycle (kept, unchanged):** `paletteAt(t)`, the 360 s
   indigo → teal → violet → amber → indigo shimmer from BG V2.
2. **Annual wheel (new):** `xmbMonthBiasAt(date)` — a hue bias in
   degrees per month, smoothstep-interpolated across each month from
   the visitor's local `Date`, so the palette eases between months and
   never jumps on the 1st:

   | Month | Bias | Read |
   |---|---|---|
   | Jan | +2° | deep-winter indigo (the base register) |
   | Feb | +8° | violet-blue lift |
   | Mar | −16° | spring teal begins |
   | Apr | −30° | spring teal-green lift |
   | May | −34° | teal-green peak |
   | Jun | −24° | turning toward summer cyan |
   | Jul | −18° | summer cyan-blue, brightest |
   | Aug | −10° | late-summer softening |
   | Sep | +8° | the turn |
   | Oct | +22° | autumn plum deepening |
   | Nov | +16° | late-autumn dusk |
   | Dec | +6° | back into winter |

   The bias applies in full to cool hues but is damped near the warm
   anchor (`xmbBiasForHue`: factor 0.3 within 30° of amber 36°, ramping
   to 1.0 by 90° away), so the micro-cycle's amber phase stays amber
   all year instead of sliding to chartreuse in October or rose in
   May. Glow hue takes 0.85× the bias.
3. **Daily curve (new):** `xmbDayExposureAt(date)` — a sinusoidal
   master exposure, `0.87 − 0.25·cos(2π(h−3.5)/24)` on local time:
   floor **0.62 at 03:30** (deep night), gentle dawn lift, ceiling
   **1.12 at 15:30** (fullest, still the same dark register). It scales
   the wave band alphas and the base glow alphas, and gently scales
   palette lightness (factor 0.88–1.00). It never touches page text —
   it exists only inside the scene renderer. Plus an evening warmth
   bump (`xmbDayWarmthAt`, gaussian centred 19:30, σ 2.2 h) that leans
   the glow hue toward the warm end of the wheel, shift clamped to
   10° so it reads as dusk, not a recolour.

`paletteXmbAt(t, date)` composes all three; `renderScene` resolves it
from `new Date()` (visitor-local) every frame. The reduced-motion
static frame calls the same `renderScene(26)` path, so the one static
painting samples the same month/time state.

Sampled states (micro-cycle t=0, the indigo phase):

| When | Bias | Exposure | Wave hue | Glow hue | Lightness |
|---|---|---|---|---|---|
| Jan 15, 03:30 | +4.6° | 0.62 | 238° | 262° | 54.6 |
| Jan 15, 13:00 | +4.7° | 1.07 | 238° | 262° | 61.2 |
| May 15, 13:00 | −29.5° | 1.07 | 204° | 233° | 61.2 |
| Jul 15, 13:00 | −14.4° | 1.07 | 219° | 246° | 61.2 |
| Oct 15, 13:00 | +19.3° | 1.07 | 252° | 275° | 61.2 |
| Oct 15, 19:30 | +19.2° | 1.00 | 252° | 284° | 60.1 |

Sparkles are deliberately not exposure-scaled: starlight reads
constant while the room breathes around it.

## Verification

`node --check` clean. `node bg-harness.js`: **35/35 PASS**, covering:

- BG V2 contract kept green: lens profile endpoints/monotonicity/ring
  counts; palette continuity (max hue step < 3° per 0.5 s), cycle
  closes at 360 s, all four families visited, amber keyframe
  desaturated (s=58).
- Month wheel: bias sampled ±1 min around all 12 month boundaries
  (incl. Dec → Jan) moves < 0.1°; worst day-to-day drift across 2026
  < 1.5°; seasonal shape asserted (mid-May < −25°, mid-Oct > +15°,
  mid-Jan within ±8°, |bias| ≤ 34° everywhere); warm damping asserted
  (full bias at 233°, ≤ 0.55× at the amber anchor; October amber phase
  lands at hue 28–52°, i.e. still amber).
- Daily curve: exposure stays inside [0.62, 1.12] sampled every
  10 min over 3 days; daily minimum lands 02:00–05:00; 03:30 is below
  both 00:00 and 07:00; 13:00 > 1.05; dawn lift strictly increasing
  05:00 → 09:00.
- Warmth: > 0.9 at 19:30, < 0.05 at noon, < 0.01 at 03:30; evening
  glow shift ≤ 10° and circularly toward amber.
- Combined grid (12 months × 6 hours × 4 cycle phases): hues
  normalised to [0, 360), lightness within [45, 65], exposure bounded.
- Stub-DOM execution of the shipped file: 240 frames, zero errors, 13
  bubbles live; reduced-motion child run executes the static path and
  exposes `paletteXmbAt` on `__bgTest` (both hooks now also expose
  `ambientAt`).

## Live verification

Merged to main (`845b93e`, over the concurrent home-polish landing
`8f440a3`; harness re-run on the merged tree: 35/35) and pushed
2026-12-02. Fetched production
`https://www.darekanderson.me/assets/interactive-bg.js` at 13:53 ET,
2026-12-02: sha256 `8cb50af1f1dfd12fe239f08c421ea630f38738a5c21a2ddce6bc271a881ac5f1`,
**byte-identical to the shipped local file**, with 8 XMB markers
(`paletteXmbAt` / `XMB_MONTH_BIAS`) present in live bytes. The XMB
ambient state is what production now serves. As with every visual
lane, the lived read (this December afternoon the room sits near the
winter base, exposure ~1.0 at fetch time) is for Darek's Chrome pass.
