# POLISH LOG — rolling detail passes, home page first

Program directive (Darek, 2026-12-02): keep dialing in designs, textures,
colors, clickables, little details, animated stuff, more 3D effects —
numbered passes, ~100-pass ambition, keep adding. Home page is the
priority surface. Rules for every pass: copy/facts unchanged, no new
first-person text, AA contrast holds, content visible by default
(animation enhances, never gates), prefers-reduced-motion respected,
transform/opacity-only animation, existing harness suites stay green.

Batch 1 = passes 1–20 (2026-12-02). Implementation: `assets/polish-loop.css`
+ `assets/polish-loop.js`, loaded ONLY by index.html (after alive.css /
with the deferred scripts), so no other page can shift. Hero player and
clip behavior (android-hero.js) untouched; fishtank.js internals
untouched; hero work is plates/chrome CSS only.

## Batch 1 — passes 1–20

### Pass 1 — Selection + focus rings in the home register
- Before: no ::selection rule reaches the home page (the one in
  kit-v2.css is not loaded here), so text selection fell back to the
  browser default blue-grey; keyboard focus on home links/buttons used
  the default outline, invisible against several band backgrounds.
- Change: azure selection (#0b76c4 on white, 4.9:1) and a 3px
  accent-orange focus-visible ring with offset for home interactive
  elements.
- Why better: the two most-touched micro-surfaces on the page now
  speak the site's own color language instead of the OS default.

### Pass 2 — Custom scrollbar, gloss gradient
- Before: default OS scrollbar, grey on white, clashing with the
  azure gloss page it scrolls.
- Change: 12px webkit scrollbar, translucent azure track, gradient
  thumb (#55d6f5 → #0b76c4) with rounded ends and a hover deepening;
  scrollbar-color for Firefox.
- Why better: the page's frame matches the page; visible on every
  scroll, zero layout cost.

### Pass 3 — Headline accent sheen sweep
- Before: the h1 accent span ("without me." etc.) sat in flat
  var(--accent); the gloss band around it is all moving light, the
  headline's key words were the one static thing in it.
- Change: the accent span becomes a gradient-text sweep — base stop
  is exactly today's #0b76c4, a lighter azure band travels across
  every 5.5s and rests off-word between sweeps. Static (reduced
  motion) renders as today's flat accent.
- Why better: the headline joins the band's light instead of sitting
  on it; the resting state is pixel-identical in color to before.

### Pass 4 — RE-ROLL earns its click
- Before: RE-ROLL shuffled the headline and grid silently — the
  page's most playful button gave no feedback at all.
- Change: the button spins once on click; the grid cards pulse in a
  staggered cascade (per-position delays) as they land in their new
  order. JS adds/removes two classes; the shuffle logic itself is
  untouched.
- Why better: cause and effect now read — you see the re-roll happen.

### Pass 5 — Button press physics
- Before: home .btn had a gloss sweep and a 2px :active dip, but no
  transition on the dip and no hover lift, so presses felt binary.
- Change: home-scoped transition on transform/box-shadow, hover
  lifts 1px with a deeper shadow, active compresses 2px with the
  shadow collapsing — a physical press arc.
- Why better: every CTA on the page (doors, notes, study) now has
  weight; the gloss sweep reads over the lift.

### Pass 6 — Stat pills get the gloss treatment
- Before: the four stat pills are glass, but flat — no light moves
  across them on hover, unlike every button beside them.
- Change: a gloss shine sweep (::after, same skew/gradient language
  as .btn) crosses each pill on hover, plus a soft outer glow ring.
- Why better: the numbers row joins the band's material system;
  hoverable stats now advertise themselves like the buttons do.

### Pass 7 — Work-card tilt gains light-reactive shadow
- Before: pass3's card tilt rotated the XP windows and tracked a
  glare, but the drop shadow stayed fixed, so tilted cards floated
  on a shadow that ignored the tilt — the 3D read broke at the edges.
- Change: home cards' shadow offset now derives from the same
  --p3mx/--p3my pointer vars the tilt already publishes (shadow
  leans away from the pointer), and the glare layer strengthens
  slightly. (translateZ child layers were rejected: .card's
  overflow:hidden forces transform-style flat per spec.)
- Why better: light, glare and shadow now agree about where the
  pointer is; the windows feel lit, not stickered.

### Pass 8 — Card art wakes up on hover
- Before: card screenshots sat at one scale/grade forever; hovering
  a card tilted the frame but the photo inside stayed dead.
- Change: art images scale 1.05 with a gentle saturate/contrast
  grade over .6s inside their existing overflow:hidden frames.
- Why better: the photo leans toward you as the window tilts; the
  frame crops the zoom, so nothing spills.

### Pass 9 — XP caption buttons react
- Before: the min/max/close glyphs on every work window were inert
  paint — the most recognizable clickable-looking chrome on the
  page did nothing under the pointer.
- Change: hovering a card brightens its title bar slightly and the
  close button blooms with a red glow (the one XP button everyone
  wants to press); glyphs transition smoothly.
- Why better: the chrome rewards attention in the exact place a
  Windows hand expects feedback.

### Pass 10 — The XP taskbar tells time
- Before: the taskbar strip at the foot of THE WORK had a tray with
  three decorative dots and no clock — the one thing every real XP
  tray always showed.
- Change: polish-loop.js appends a live clock (visitor's local time,
  "3:42 PM" format) to the tray, updating every 20s. The strip is
  aria-hidden decoration; no copy elsewhere changes.
- Why better: a dead prop becomes a working detail; it also quietly
  proves the page is alive at the bottom of its longest band.

### Pass 11 — Win95 doors: title bars wake on hover
- Before: the three section doors (News / Updates / Businesses) sat
  as flat grey windows; hover did nothing, and their link underlines
  were static.
- Change: hovering a door deepens its offset shadow, brightens the
  navy title-bar gradient (inactive → active window), and slides an
  underline in under the door's link.
- Why better: the doors read as windows you are focusing, in the
  exact idiom Win95 used (grey title bar = inactive, saturated
  navy = active).

### Pass 12 — Source readout: console light
- Before: readout rows slid and tinted on hover, but the panel was
  flat black-grey with no depth and the row names stayed matte.
- Change: the panel gains an inset vignette (CRT depth), each row
  throws a faint orange text-glow on its name at hover, layered
  under the existing slide/tint.
- Why better: the band reads as a lit console screen instead of a
  grey table; hover state is visible from across the room.

### Pass 13 — Newspaper drop cap becomes a boxed initial
- Before: the Field Notes drop cap was a bare oversized letter —
  fine, but generic next to the band's double rules and masthead.
- Change: the initial gets a 2px rule border and a faint ink-tint
  backing block, broadsheet-style, plus a letterpress shadow on the
  "LINES OPEN" headline.
- Why better: the paragraph opening becomes a composed newspaper
  element instead of a browser-default drop cap with a serif font.

### Pass 14 — Study scraps sit like pinned paper
- Before: the two parchment scraps sat perfectly square and flat —
  the only un-rotated rectangles in a band about physical paper.
- Change: scraps rest at alternating ±0.5deg tilts; on hover a
  scrap straightens, lifts, and its wax seal twists 12deg with a
  scale-up, like a hand just pressed it.
- Why better: paper behaves like paper; the seal — the band's best
  prop — finally gets a moment.

### Pass 15 — Fallout doors: phosphor responds
- Before: the Pip-Boy doors' green was static; buttons lit on hover
  via base styles only, and the scanline layer never moved, so the
  CRT read as a printed picture of a CRT.
- Change: door hover deepens the inset phosphor glow and lights the
  heading's text-shadow; door buttons gain an amber glow shadow;
  the scanline overlay breathes almost imperceptibly (opacity
  .85↔1, 5s). All animation off under reduced-motion.
- Why better: the terminal feels powered. The breathing is below
  the threshold of "animation" and at the threshold of "on".

### Pass 16 — Brutalist counters invert on hover
- Before: the counter strip's cells were inert white boxes; the
  band's whole idiom is high-contrast confrontation and the numbers
  just sat there.
- Change: hovering a cell inverts it (black field, white type) with
  a .18s color transition; the red numeral keeps its red.
- Why better: the strip gets the one interaction Swiss brutalism
  allows — a hard, instant state flip — and it makes the numbers
  feel like buttons in a band with no buttons.

### Pass 17 — Teletext footer: cursor + block highlights
- Before: the terminal footer's prompt line ended mid-air (no
  cursor), and its links underlined like ordinary web links.
- Change: a blinking block cursor now sits after the prompt line,
  footer links highlight as solid teletext blocks (blue field,
  white type) on hover/focus, and the foot badges lift with a
  yellow border on hover.
- Why better: Ceefax never underlined anything — it blocked. The
  footer now behaves like the medium it is dressed as, and the
  cursor makes the terminal feel attended.

### Pass 18 — Tank band: light on the water's surface
- Before: the pond feathered into the page beautifully, but the
  top of the water had no light on it — the band's surface read
  flat where it met the air.
- Change: a soft caustic sheen (radial light pool, screen-blended,
  pointer-events none) rests on the top of the tank wrap, and the
  "click the water to feed them" hint becomes a small glass pill
  (frosted backdrop, hairline border) so it reads over bright and
  dark water alike. fishtank.js untouched.
- Why better: water with light on it; the one line of text in the
  band stops depending on what swims behind it.

### Pass 19 — Section heads enter in two beats
- Before: each band animated in as one block (p3-bandin); titles
  and their notes arrived simultaneously, so the eye got the whole
  header at once and moved on.
- Change: when a band enters, its sec-title rises first and the
  sec-note follows 150ms later with a fade/slide — a two-beat
  header. Bands remain fully visible without JS (animation only,
  applied on the inview class).
- Why better: a title-then-note rhythm down the whole page; the
  journey gets punctuation instead of a series of thuds.

### Pass 20 — Hero plates: the scroll cue glows, the diamond turns
- Before: the scroll cue bobbed but its glass never caught light,
  and the menu's ◆ marker was static clip-art.
- Change: the scroll cue gains a slow drop-shadow glow pulse
  (riding alongside its existing bob, both animations composed),
  and the menu-head diamond rotates slowly like a status jewel.
  Plates only — android-hero.js and clip behavior untouched.
- Why better: the two smallest lights on the hero screen now behave
  like lights; the screen reads as one powered device.

## Continuation state

- Next pass number: **21**
- Batch 2 candidate queue (ranked):
  1. Gloss band: bubble (DOM toy) rim light reacts to the XMB
     palette vars the background already publishes.
  2. XP band: window-open micro-animation when filter tabs re-flow
     the grid (cards scale/fade in Luna idiom).
  3. Doors band (fallout): door rivets get individual glints on a
     slow stagger.
  4. News band: column rule gets a centre ornament diamond where
     the two columns meet the headline.
  5. Footer: foot-badge row becomes a marquee at very wide
     viewports only (static under 1600px / reduced motion).
  6. Machines band: readout rows type-on their values when the
     band first enters (characters, not words; values end exact).
  7. Tank band: hint pill gets a one-time ripple ring 1s after the
     band first enters (draws the eye to the affordance once).
  8. Hero plates: menu tick strip gets a slow travelling highlight.
  9. Brutal band: cell numbers get tabular figures + a hairline
     baseline grid behind the strip.
  10. Study band: scrap stamps rotate -4deg and gain a worn-edge
      mask (print texture, not more color).
