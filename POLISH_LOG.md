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

## Batch 2 — passes 21–40 (2026-12-02)

Same implementation and rules as batch 1: `assets/polish-loop.css` +
`assets/polish-loop.js`, home-only. Passes 21–30 work the recorded
batch-2 queue; 31–40 are this batch's own finds, weighted to the
surfaces that landed after batch 1 (WebGL wave, calmed hero).

### Pass 21 — Bubble rim light breathes with the wave
- Before: the DOM bubble toy's bubbles wore a fixed sky-blue rim
  (inline radial gradient) while the WebGL wave behind the page
  cycled indigo → teal → violet → amber; the toy's light never
  agreed with the room's light.
- Change: polish-loop.js samples the background's own palette
  resolver (`window.__bgTest.paletteXmbAt`, fed the rAF clock so
  the phase matches the wave exactly) every 4s and publishes
  `--plx-hW/--plx-hG/--plx-s/--plx-l` on the root; the bubbles gain
  an inset rim shadow + outer glow mixed from those vars, melting
  between hues on a .8s transition. Defaults on :root are the
  indigo family, so the pre-JS frame already matches.
- Why better: the toy is lit by the same sun as the background;
  when the room turns amber at the cycle's warm phase, the bubble
  rims warm with it.

### Pass 22 — XP windows open when the filter re-flows the grid
- Before: clicking a filter tab swapped card visibility instantly —
  windows teleported in, the one moment the XP metaphor begs for
  an open animation.
- Change: polish-loop.js hooks the tabs (the inline filter logic
  is untouched) and pulses a `pl-refilter` class on the grid;
  visible cards rise 10px and settle with a .03s-per-position
  stagger, using the independent `translate`/`scale` properties
  so the pass-3 tilt transform is never fought.
- Why better: filtering now reads as windows opening on a desktop,
  and rapid re-clicks restart cleanly like the pass-4 re-roll.

### Pass 23 — Fallout rivets glint in sequence
- Before: each door's four amber rivet dots (a ::before text row)
  sat static; the band had CRT motion everywhere except its
  hardware.
- Change: a ::after twin of the rivet row, clipped to a travelling
  light gradient (the pass-3 sheen technique), sweeps a pale glint
  across the four dots every 7s, staggered 2.3s per door so the
  glints chase down the row of doors instead of firing together.
- Why better: the rivets catch light like the metal they pretend
  to be, and the stagger gives the band a slow heartbeat.

### Pass 24 — News ornament diamond on the headline rule
- Before: the screed's spanning headline ended in a plain 1px
  rule — the one join in the band where a broadsheet would put
  its ornament.
- Change: a 9px diamond (paper ground, ink border) sits centred
  on the headline's bottom rule, straddling it.
- Why better: the masthead join is finished; the eye gets a full
  stop before the two columns start.

### Pass 25 — Footer badges become a marquee, very wide only
- Before: the four foot badges sat in a static wrapped row; at
  ultrawide widths the footer had acres of dead space beside them.
- Change: at ≥1600px (and never under reduced motion),
  polish-loop.js gathers the badges into a single track, clones
  the set once, and the row becomes a slow seamless marquee with
  edge fade masks; hovering pauses it. Under 1600px nothing in
  the DOM changes.
- Why better: the teletext footer gains its ticker — the idiom
  the band was already quoting — only where the width earns it.

### Pass 26 — Machines readout types on
- Before: the six system values were simply present; the console
  band's rows never behaved like a console.
- Change: on first entry (IntersectionObserver, once), each value
  types itself character by character (16ms/char, rows staggered
  140ms) with a blinking block cursor riding the active row. The
  value containing the live blink span is skipped so its markup
  survives; text always ends byte-identical to the shipped copy,
  and the pre-JS / no-observer state is the full text.
- Why better: the readout reports in, like the machines are
  answering a query — the band's fiction made mechanical.

### Pass 27 — Tank hint ripple, once
- Before: the "click the water to feed them" pill appeared with
  the band and never drew the eye; the site's best affordance was
  easy to scroll past unread.
- Change: 1s after the tank band first enters, the hint grows a
  single expanding ripple ring (scale + fade, one shot) — a
  water ring around the words about water. Never repeats.
- Why better: one gesture teaches the interaction; restraint
  (once, ever) keeps it from becoming noise.

### Pass 28 — Hero menu ticks travel, and answer the pointer
- Before: the menu's 01–08 numbers were lit by the sampled edge
  color but inert — no motion at rest, no response on hover.
- Change: a soft text-shadow pulse travels down the numbers
  (9.6s cycle, .4s stagger, each tick lit for ~0.7s), and
  hovering a row slides its number 3px toward the label. Plates
  only; the hero player is untouched, and the pulse is kept
  whisper-level to respect the calmed hero.
- Why better: the menu reads as a powered index, alive at the
  pace the calm pass set for the whole screen.

### Pass 29 — Brutal counters: tabular figures, ruled ground
- Before: the counter numerals used proportional figures and sat
  on flat white; the Swiss band's numbers could jitter in width
  against their own grid.
- Change: `font-variant-numeric:tabular-nums` on the cell
  figures, and a 27px hairline baseline grid (5.5% black) ruled
  behind the cells like graph paper.
- Why better: the numbers align like a table and the band gains
  the draughtsman's ground its typography always implied.

### Pass 30 — Study stamps sit hand-stamped
- Before: the scraps' stamps were perfect rectangles, level,
  full-strength — printed by a machine, not pressed by a hand.
- Change: stamps become inline-blocks rotated -3° (alternating
  +2.4° on even scraps), with irregular hand-cut border radii and
  a faint diagonal scratch grain laid over the ink.
- Why better: the study's paper world gains pressure and wear;
  the stamps now match the pinned, tilted scraps they sit on
  (pass 14).

### Pass 31 — The wave palette reaches the gloss chrome
- Before: pass 21's palette vars lit only the toy bubbles; the
  gloss band's own chrome (burst badge, stat glows, scrollbar)
  stayed fixed azure/orange while the room behind it changed
  mood for six minutes at a time.
- Change: the starburst badge gains a soft drop-shadow aura in
  the wave's current hue; the stat pills' hover glow re-mixes
  toward the palette hue; the scrollbar thumb's light stop blends
  32% of the palette color into its azure. All decorative
  surfaces — no text color moves, so AA is untouched.
- Why better: the whole first screen now breathes one light —
  wave, bubbles, badge, and stats in the same weather.

### Pass 32 — Anchor jumps glide, and land clear
- Before: home loaded no smooth-scroll rule (kit-v2.css's is not
  in this page's stack), so menu/anchor clicks teleported, and
  targets could land flush against the viewport top.
- Change: `scroll-behavior:smooth` on the home document plus a
  16px scroll-margin on anchored bands; reduced motion restores
  instant jumps.
- Why better: the page travels like the interfaces it quotes;
  section heads arrive with breathing room.

### Pass 33 — Win95 doors wake for keyboards too
- Before: pass 11's door-wake (title bar brightens, shadow
  deepens, underline slides) fired on hover only; a keyboard
  user tabbing into a door got none of it.
- Change: the same three treatments mirrored under
  `:focus-within`.
- Why better: the doors respond to every visitor's hand, not
  just the pointer's — and focus gets a designed state instead
  of only the pass-1 outline.

### Pass 34 — The chosen XP tab rises
- Before: the filter tabs showed their pressed state in color
  alone; a real Luna tab also sits physically higher than its
  neighbours.
- Change: `[aria-pressed="true"]` lifts the tab 1px with a
  brightness step, transitioned.
- Why better: state reads in silhouette, not just in hue — the
  tab strip behaves like the folder tabs it imitates.

### Pass 35 — Machines readout grows dotted leaders
- Before: name and value floated in a flex row with a plain gap;
  on wide screens the eye had to swim the gap unaided.
- Change: a flexible dotted leader (the console/printout idiom)
  stretches between name and value, in the band's orange at 35%;
  it vanishes in the stacked mobile layout.
- Why better: rows scan like a ledger — name, dotted run, value —
  and the band's two columns lock into one table.

### Pass 36 — Brutal counters count up, once
- Before: the counter strip's numbers were static from first
  paint; the band is the page's scoreboard and never scored.
- Change: on first entry, each figure counts from 0 to its
  shipped value over 850ms (ease-out cubic, 120ms stagger),
  suffixes (" / DAY") carried through the count and the final
  frame byte-identical to the copy. Reduced motion: no count.
- Why better: the scoreboard tallies up as you arrive — the one
  band whose whole job is numbers earns a numeric entrance.

### Pass 37 — XP title bars take a sheen sweep
- Before: the stat pills and buttons had gloss sweeps (passes 5,
  6) but the window title bars — the glossiest surface in Luna —
  stayed matte under the pointer.
- Change: each card's title bar gains the skewed light band,
  crossing on card hover at the same .55s pace as the stats.
- Why better: the windows themselves join the page's material
  system; hover light now travels frame and content together
  (with passes 7–9).

### Pass 38 — The footer terminal gets one light sweep
- Before: the teletext term was lit only by its blinking cursor
  (pass 17); arriving at the page's last screen felt flat.
- Change: on first entry, a single 1.7s light sweep crosses the
  terminal glass (transform-only, clipped by the term's own
  box), once. The term gains position/overflow context to hold
  it; nothing inside moves.
- Why better: the sign-off screen wakes like a monitor being
  switched on — once, as you arrive, then it's a terminal again.

### Pass 39 — The hero vignette breathes
- Before: after the calm pass the hero is still by design; its
  vignette overlay was the one plate still frozen at a single
  opacity, which reads as a picture frame rather than a room.
- Change: the vignette breathes between opacity .94 and 1 on a
  9s ease-in-out alternate — below the threshold of "animation",
  above the threshold of "dead". Plate overlay only.
- Why better: the calm screen stays calm, but the light in the
  room feels metabolic instead of printed.

### Pass 40 — Selection speaks each band's language
- Before: pass 1 gave the whole page one azure selection; the
  bands spend the whole scroll arguing they are different
  machines, then selected text in one voice.
- Change: per-band ::selection — Win95 navy for the doors,
  console orange-on-black for Machines, Luna blue for XP,
  broadsheet brick for News, study brown for the scraps,
  phosphor green for Fallout, Swiss red for the counters,
  Ceefax blue/yellow for the footer. Every pair clears AA.
- Why better: even the text you drag across keeps the local
  accent; the era fiction survives the most OS-level gesture
  there is.

## Batch 3 — passes 41–60 (2026-12-02)

### Pass 41 — The burst badge pools its light
- Before: the starburst badge spun over the gloss hero with
  pass 31's static palette aura; nothing pooled beneath it, so
  the one floating object in the band cast no light.
- Change: the badge's filter stack gains a downward palette
  pool under the aura, breathing on the badge's own 3s bob
  cadence. The pool lives in the filter because the badge
  itself spins — a child reflection would orbit it.
- Why better: the star now sits in the room's light like the
  bubbles and the chrome do; gloss band, wave and badge agree.

### Pass 42 — The tagline plate's edge light pulses
- Before: the hero's tagline plate (.ah-dialog) wore a tick
  strip along its bottom edge frozen at 55% opacity — the
  plate's one light, switched off.
- Change: the strip breathes to full brightness once per 12s
  cycle and settles back, pass 28's tick treatment in
  miniature. Plate chrome only; the player is untouched.
- Why better: the calm hero's furniture has a heartbeat slow
  enough to match it — alive at 12 seconds, not busy at 2.

### Pass 43 — The Start pill answers the ALL filter
- Before: the XP taskbar's Start pill was the strip's one
  button-shaped object that never answered anything; choosing
  a filter moved windows but not the furniture.
- Change: polish JS hooks the filter tabs; choosing ALL dips
  the Start pill 2px with a brightness step for a beat (the
  strip is aria-hidden decoration; the real tabs keep their
  own pass-34 rise).
- Why better: cause and effect reach the taskbar — the room
  acknowledges the reset the way XP's Start answered a click.

### Pass 44 — A glint crosses the Win95 title bars
- Before: pass 11 woke the doors' title bars on hover
  (brightness + shadow), but at rest the SECTION numbers sat
  in flat navy gradient, the stillest text in their band.
- Change: a skewed light band sweeps each title bar on an 8s
  cycle, staggered 2.6s per door — pass 23's rivet glint,
  translated to Win95. Transform-only, clipped by the bar.
- Why better: the doors band gets its ambient motion at the
  same whisper level as the Fallout rivets across the page.

### Pass 45 — The console report line types on
- Before: pass 26 typed the readout's values, but the
  console's own footer line ("~ console: 6 systems
  reporting", a ::after in pass3) simply appeared with the
  panel — the one line that should type, didn't.
- Change: when the readout's type-on fires, polish JS adds
  .pl-typed and the ::after reveals left-to-right in 26
  steps via clip-path. The content string is never touched;
  only its reveal is animated.
- Why better: the console finishes its own boot sequence —
  values first, then the report line signs in underneath.

### Pass 46 — News buttons press like letterpress
- Before: the screed's buttons took pass 5's generic press
  (lift, dip, shadow collapse) — glass physics on a
  letterpress page.
- Change: band-scoped press: a paper highlight in the type
  at rest, and on :active the button sinks 2px into an
  ink-brown inset with a brightness/saturation step down —
  ink pressed into stock, not glass pushed in.
- Why better: the press now belongs to the broadsheet's
  material system; your finger feels paper, not aqua.

### Pass 47 — The caustic pool drifts
- Before: pass 18 laid one caustic pool on the tank's
  surface, centred and frozen; real water light wanders.
- Change: a second, offset pool on the band itself
  crossfades against the first over an 11s alternate cycle
  (opacities 1↔.45 and 0↔.85, half a cycle out of phase),
  both screen-blended, both above the canvas and below the
  hint. fishtank.js untouched.
- Why better: the light on the water now travels the way
  light on water does — the tank reads as a place, not a
  photograph of one.

### Pass 48 — Study entry numbers settle
- Before: the scraps' entry numbers (THE BOOK / ESSAYS)
  arrived with the pinned paper (pass 14) but the type on
  them was set in stone from the first frame.
- Change: on first entry each scrap's entry number settles:
  letterspacing relaxes from .3em to its natural measure as
  it fades/rises in, once, via an IntersectionObserver class.
  No-JS and pre-entry states render the shipped type.
- Why better: the cataloguing feels done by hand — the
  label is placed, then settles onto the card.

### Pass 49 — Fallout doors grow targeting corners
- Before: pass 15 lit the hovered door (phosphor wash,
  amber button glow) but nothing framed it; Pip-Boy
  targeting is brackets, not washes.
- Change: four phosphor corner brackets (carried on the
  door's .no and .btn pseudo-elements, anchored to the
  door) fade/slide in on hover and :focus-within, locking
  onto the corners from 3px out.
- Why better: the chosen door is acquired, not just lit —
  the band's fiction completes on the one door you're on,
  mouse or keyboard alike.

### Pass 50 — The colophon takes the teletext block
- Before: the colophon line sat under the terminal in the
  same quiet grey as it arrived, the page's last line in
  its plainest dress.
- Change: hovering (or keyboard-focusing within) the term
  throws the colophon into a Ceefax block — blue ground,
  yellow type, the block bled 6px sideways by shadow.
- Why better: the sign-off gets the teletext treatment the
  band promises; the page ends in its own accent.

### Pass 51 — The wave's light rims the gloss band
- Before: the gloss hero began at a hard edge under the
  android window; the WebGL wave behind everything never
  touched the band it lights.
- Change: the band's top edge takes an inset rim light and
  a shallow downward wash mixed from the live --plx-*
  palette (pass 21's feed), transitioning as the hue
  migrates every few seconds.
- Why better: the hero window and the band below it are in
  the same room now — the seam between them carries light.

### Pass 52 — The Arcade entry wears neon in the nav
- Before: ARCADE joined the shared nav (arcade pass) in the
  same dress as every other link; the cabinet page's door
  was the quietest one in the strip.
- Change: home-scoped (polish CSS loads only here): the
  ARCADE link carries a magenta/cyan chromatic fringe with
  a slow neon swell. Text-shadow only — the link's own
  color, and its contrast, never move.
- Why better: the newest room advertises itself in its own
  light, at the one doorway every page shares.

### Pass 53 — Scroll depth rules the section heads
- Before: the five titled bands read as five separate
  posters; nothing on the page measured how far into one
  you were.
- Change: polish JS tracks each band's scroll-through
  progress (viewport-centre fraction, rAF-throttled) into a
  --plprog var; a 2px rule under each section head fills
  left-to-right in that band's own accent. Reduced motion
  (or no JS) leaves full, static rules.
- Why better: the scroll itself becomes a progress story —
  each machine reports how much of it you've read.

### Pass 54 — A skip link for the keyboard journey
- Before: a keyboard visitor's first Tab landed wherever
  the shared chrome put it, with the whole hero to cross
  before the work.
- Change: polish JS builds one gloss pill, "Skip to
  content", parked above the viewport and revealed on
  :focus-visible, jumping to THE WORK. Functional chrome,
  like pass 10's clock — no page copy is added to the
  document's content.
- Why better: the keyboard journey starts with the same
  courtesy the pointer gets from the menu: a way straight
  to the work.

### Pass 55 — Focus rings speak each band's language
- Before: pass 40 gave selection per-band colors, but the
  focus ring stayed pass 1's accent orange in every band —
  loud on silver Win95, wrong on phosphor.
- Change: per-band :focus-visible outline colors — navy on
  the doors, console orange, broadsheet brick, study
  brown, phosphor green, Ceefax yellow — same 3px ring,
  local accent.
- Why better: the keyboard's cursor keeps the era fiction
  too, and stays visible against each band's own ground.

### Pass 56 — The XP tray has a hard-drive light
- Before: the taskbar tray's three dots were static glass
  beads; real trays blink.
- Change: the first dot becomes an activity light —
  irregular blink clusters (double-blink, pause, single) on
  a 3.7s loop, opacity only. The tray is aria-hidden
  decoration; the clock beside it keeps real time.
- Why better: the strip's fiction completes — something in
  the machine is working, quietly, the whole visit.

### Pass 57 — XP windows answer the keyboard
- Before: passes 8/9/37 gave the work cards their hover
  life (art zoom, caption glow, title-bar sheen) — all of
  it pointer-only; a keyboard visitor tabbing the grid got
  still windows.
- Change: every one of those treatments mirrored under
  :focus-within, so the focused card wakes exactly like the
  hovered one.
- Why better: the grid's feedback stops depending on the
  input device; focus is a first-class way to browse it.

### Pass 58 — Machines leaders light when read
- Before: pass 35 stretched dotted leaders between name
  and value, but hovering a row lit only the name (pass
  12); the leader — the line your eye travels — stayed dim.
- Change: on row hover the leader's dots deepen to full
  console orange and the value lifts to white.
- Why better: the whole read path lights, name to value,
  the way a menu cursor lights the line it's on.

### Pass 59 — OPEN THE FILE steps toward the click
- Before: each work card's OPEN THE FILE link sat still
  while everything around it (art, title bar, shadow)
  reacted to hover.
- Change: the link becomes an inline-block and steps 4px
  toward its own >> on card hover and focus-within.
- Why better: the card's call to action joins its motion
  system — the way out of the card leans toward you.

### Pass 60 — Footer rows get Ceefax label colors
- Before: the terminal's five contact labels (EMAIL,
  LINKEDIN, GITHUB, X, RSS) all wore the same accent
  color, a monochrome index in a teletext band.
- Change: the labels take the Ceefax palette in rotation —
  cyan, yellow, magenta, green, white — each still AA on
  the term's black.
- Why better: the index reads like a teletext contents
  page, color-coded the way Ceefax coded its sections.

## Continuation state

- Next pass number: **61**
- Batch 4 candidate queue (ranked):
  1. Gloss band: RE-ROLL's shadow deepens on the hero
     surface while the grid cascade (pass 4) runs.
  2. Tank band: the hint pill grows a soft sonar ring when
     the wrap itself is hovered (pointer over water).
  3. XP band: the taskbar's task button types its text on
     when the band first enters (pass 26 engine, tray
     edition).
  4. News band: the screed headline's letterspacing settles
     on first entry (pass 48's settle, broadsheet weight).
  5. Fallout band: the door number chips (.no) take a
     pass-28-style amber tick pulse.
  6. Footer: the marquee's edge fades (pass 25) tint toward
     the live palette vars.
  7. Study band: scrap titles grow the pass-11 underline
     draw on hover.
  8. Machines band: the hovered row's left border (pass 12
     family) trails a fading glow as the pointer leaves.
  9. Hero plates: the menu plate's bottom edge takes the
     pass-42 tick pulse (the tagline's sibling).
  10. Brutal band: counter labels tick-flash once as their
      count-up (pass 36) completes.
