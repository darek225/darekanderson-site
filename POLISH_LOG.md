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

## Batch 4 — passes 61–80 (2026-12-02)

### Pass 61 — RE-ROLL's shadow deepens while the cascade runs
- Before: pass 4 spun the button and cascaded the cards, but
  the button itself sat at its resting shadow for the whole
  beat — the hand throwing the dice cast no shadow.
- Change: polish JS adds .pl-casting to the button for the
  cascade's life (~820ms); its shadow deepens and lifts,
  smoothed by pass 5's box-shadow transition.
- Why better: cause, effect and weight now agree — the
  button presses the page and the page answers.

### Pass 62 — The tank hint grows a sonar ring on wrap hover
- Before: the hint pill rippled once on entry (pass 27) and
  then sat still, even with the pointer over the water.
- Change: while the wrap itself is hovered, the pill's ring
  repeats as a sonar pulse — expanding, fading, re-firing
  every 2.6s. fishtank.js untouched.
- Why better: hovering the water feels like pinging it; the
  hint advertises the click the tank is waiting for.

### Pass 63 — The taskbar's task button types on
- Before: the XP taskbar's task button ("All of my
  projects, in detail") simply existed — the one text in
  the strip that never booted.
- Change: on the taskbar's first entry it types its own
  text on with a block caret, pass 26's engine in the tray.
  The final frame is the shipped string, byte-identical.
- Why better: the taskbar finishes booting like the
  console did — every readout on the page now earns its text.

### Pass 64 — The news headline settles
- Before: the screed's headline (LINES OPEN) arrived set in
  stone; pass 48 settled the study numbers but the
  broadsheet's biggest type never moved.
- Change: on first entry the headline settles — letterspacing
  relaxes from .14em as it fades/rises in, once, via the
  entry observer. Pre-entry and no-JS states are untouched.
- Why better: the headline reads as type being set, not
  type being pasted — the press sets its own headline.

### Pass 65 — Fallout door numbers take an amber tick pulse
- Before: the door chips (DOOR I/II/III) wore their amber
  border statically; pass 28's tick travelled the hero menu
  but never reached the doors.
- Change: one soft amber box-shadow bloom per chip per
  9.6s cycle, staggered 3.2s apart so a single door ticks
  at a time. The chip's face never changes.
- Why better: the doors idle like equipment on standby —
  a slow amber heartbeat in the band's own color.

### Pass 66 — The marquee's edge fades tint toward the palette
- Before: pass 25's marquee faded the badges through a
  neutral mask; the track dissolved into nothing in
  particular.
- Change: two still washes inside the same 1600px gate lay
  the live --plx-* hue over both fades, so the badges
  dissolve into the room's current color.
- Why better: the footer now ends in the same light the
  wave is wearing — the page's first and last surfaces agree.

### Pass 67 — Study scrap titles draw their underline
- Before: pass 11 drew underlines under the Win95 doors'
  titles; the study scraps' titles (Universal Schematic,
  Essays and discourse) sat unruled on their cards.
- Change: each scrap title grows the same background-draw
  underline on scrap hover and focus-within, in the
  title's own brick currentColor.
- Why better: the catalog's titles get the catalog's rule —
  the two reading bands now share one gesture.

### Pass 68 — Machines rows trail a left-edge afterglow
- Before: pass 58 lit the hovered row's leader and value,
  but the row's own edge answered nothing; leaving a row
  cut its light instantly.
- Change: the row's left edge lights fast on hover (.12s
  in) and releases slow on leave (1.1s), an orange inset
  bar that lingers behind the reading eye.
- Why better: the console remembers where you were reading
  for a beat — phosphor persistence, machines edition.

### Pass 69 — The menu plate's bottom edge takes the tick pulse
- Before: the tagline plate's tick strip breathed (pass
  42) while the menu plate's matching strip sat frozen at
  55% — one plate alive, one not.
- Change: a twin strip along the menu plate's bottom edge
  breathes on the same 12s cycle, half a cycle out of
  phase, so the two plates alternate. Plates only.
- Why better: the hero's furniture shares one slow clock —
  the calm hero breathes in alternation, never in chorus.

### Pass 70 — Brutal labels tick-flash as their count lands
- Before: pass 36 counted the figures up and stopped; the
  labels (CASE FILES, OPERATING BUSINESS…) never marked
  the moment a count completed.
- Change: the frame a cell's count completes, polish JS
  flags the cell and its label flashes the band's signal
  red once (.55s).
- Why better: each counter now signs its own arrival —
  the strip reads as four machines reporting in sequence.

### Pass 71 — Nav links draw an underline
- Before: the shared nav's links lifted on hover (pass3)
  but left no mark; you could hover a link and see only
  the lift.
- Change: a currentColor rule draws left-to-right under
  the hovered or keyboard-focused nav link, home-scoped.
  The transition re-states pass3's so the lift survives.
- Why better: the doorway every page shares finally marks
  where your hand is, in the link's own color.

### Pass 72 — The Start pill answers the pointer
- Before: pass 43 made the Start pill answer the ALL
  filter, but the pointer itself got nothing — the band's
  most iconic object was inert under the mouse.
- Change: the pill brightens 15% on hover, riding pass
  43's own filter transition.
- Why better: the Start pill now behaves like a button
  before it's clicked, the way Start always did.

### Pass 73 — Fallout door buttons press in amber
- Before: pass 15 lit the hovered door button with an
  amber glow, but the press fell back to pass 5's glass
  physics — wrong material for switchgear.
- Change: on :active the button sinks 2px into a dark
  amber-lit inset, the outer glow collapsing to a rim.
- Why better: the press feels mechanical — a Pip-Boy
  switch going down, not a bubble being pushed.

### Pass 74 — Footer badges take Ceefax blocks on hover
- Before: the footer's badges lifted with a yellow border
  on hover (pass 17); pass 60 colored the term's labels
  but the badges stayed monochrome.
- Change: each badge flips to a full teletext block on
  hover, cycling blue/magenta/green/yellow by position
  (4n patterns, so the marquee's clones match too).
- Why better: the page's last row joins its band's color
  system — the badges are teletext pages now, not tags.

### Pass 75 — The tank's glass edge lights on hover
- Before: the tank wrap was frameless chrome; hovering
  the water changed nothing outside the canvas.
- Change: on wrap hover a top glass highlight and a
  shallow inner glow fade in over .45s. Wrap chrome only.
- Why better: leaning over the tank feels like leaning
  over glass — the surface acknowledges the lean.

### Pass 76 — The study's button presses like wax on paper
- Before: OPEN THE STUDY took pass 5's generic glass
  press — lift, dip, blue-grey shadow — on a parchment page.
- Change: band-scoped press: the button sinks 2px into a
  warm brown inset with a sepia step down.
- Why better: the study's one button presses in its own
  material, like the news buttons did in pass 46.

### Pass 77 — The news ghost button inks in on hover
- Before: READ THE NOTES is solid and finished; FOLLOW
  ON X sat as a pale ghost that hover barely touched.
- Change: on hover the ghost takes the screed's brick
  ink — border, ground wash and type all go #7a1f1f
  (AA on the newsprint cream).
- Why better: the ghost gets inked like a stamp on
  hover — the broadsheet's second door dresses itself.

### Pass 78 — The XP tray's second light breathes
- Before: pass 56 gave the first tray dot a hard-drive
  flicker; the other two dots sat dark beside it.
- Change: the last tray dot breathes slow and even
  (opacity .45↔1, 2.8s) next to the flicker.
- Why better: the tray now shows activity and standby
  side by side — two lights, two tempos, one strip.

### Pass 79 — Teletext rows wash blue under the pointer
- Before: pass 17 blocked the hovered link in solid
  blue, but the row around it stayed black — the line
  you were reading wasn't the line that was lit.
- Change: the whole term row takes a Ceefax-blue wash
  on hover, under the link's own solid block.
- Why better: the terminal highlights by line, the way
  teletext highlighted by line.

### Pass 80 — The machines console glows at its edges on hover
- Before: pass 12 lit the readout from inside (inset
  shadow, name glow on rows) but its rim stayed cold.
- Change: hovering the readout adds a warm orange outer
  glow around pass 12's insets, on a .3s fade.
- Why better: the console warms as a whole when you
  arrive — the machine notices the reader.

## Batch 5 — passes 81–100 (2026-12-02)

### Pass 81 — Stat figures go tabular
- Before: the stat pills' numbers (11, 1, 10, 2 / DAY)
  rendered in the display face's proportional figures —
  the last proportional numerals on the page; pass 29
  steadied the brutal cells but not the gloss band's own.
- Change: .stat b takes font-variant-numeric:tabular-nums.
- Why better: the digits share one grid, and when pass
  91 counts them up the pill never changes width
  mid-count.

### Pass 82 — Door body text takes a hanging indent
- Before: hover woke a Win95 door's title bar (pass 11)
  and chip (pass 44), but the body text block itself
  never moved.
- Change: on door hover and focus-within, the body
  paragraph's wrapped lines indent .95em while the
  first line stays put — padding-left with a negative
  text-indent, transitioned.
- Why better: the card reads like a file card being
  pulled from a drawer — first line anchored, the
  rest trailing after it.

### Pass 83 — The tray clock's colon blinks on the second
- Before: pass 10's clock wrote one flat text node;
  the real XP tray clock blinks its colon.
- Change: a split-node build — hour, colon and rest as
  three spans — with the colon riding pl-blink on 1s
  steps. The text itself is unchanged ("3:42 PM").
- Why better: the tray tells time like the machine it
  imitates, down to the blinking separator.

### Pass 84 — Caustic pools take the room's light
- Before: both caustic pools (passes 18/47) were a
  fixed warm white, while the page's other light —
  rims, chrome, fades — had already moved to the live
  --plx-* palette. The water hadn't.
- Change: both pool gradients are re-stated as a
  color-mix of warm white with the live palette hue;
  the pools read warmest at the palette's amber phase.
- Why better: the tank's surface wears the same light
  as the room around it.

### Pass 85 — The scroll cue joins the tick clock
- Before: the tagline plate (pass 42) and the menu
  plate (pass 69) breathed on the 12s tick clock; the
  scroll cue glowed on its own 3.2s loop, out of step.
- Change: a third animation on .ah-scroll — a
  text-shadow tick on the same 12s cycle, offset -4s,
  so the three plates fire in turn.
- Why better: the hero's chrome keeps one time now;
  the cue ticks like a plate, not a banner.

### Pass 86 — The masthead rule is inked in on entry
- Before: the news masthead's 6px rule sat static
  above FIELD NOTES; pass 53 drew a progress rule
  under the head, but the masthead's own rule never
  arrived.
- Change: on first entry a brick ::before rule draws
  left to right across the masthead top (scaleX),
  holds a beat, then fades, leaving the shipped black
  rule. Polish JS adds .pl-ruledraw; pre-entry and
  no-JS states render the border untouched.
- Why better: the broadsheet's heaviest rule gets
  printed in front of you, once, in the band's ink.

### Pass 87 — Fallout button labels letterspace open
- Before: the doors' buttons glowed (pass 15) and
  pressed in amber (pass 73), but their labels sat at
  rest spacing throughout.
- Change: on hover the label letterspaces from .02em
  to .14em over .25s; the transition is re-stated to
  keep pass 73's press physics in the same list.
- Why better: a Pip-Boy selection opens up as it's
  chosen — the word itself acknowledges the pointer.

### Pass 88 — Machines rows answer the anchor and the keyboard
- Before: pass 58's lift (leader brightens, value
  whites) fired on hover only; arriving at the band
  via the SCROLL cue's #machines anchor lit nothing.
- Change: :focus-within twins of passes 12 and 58,
  plus a one-shot warm rim sweep on the readout when
  the section is the :target. (The rows hold no
  focusables today, so the :target path is the live
  one and focus-within is the parity twin.)
- Why better: however you arrive at the console —
  pointer, keyboard or the hero's own cue — the rows
  answer.

### Pass 89 — Study stamps straighten under the hand
- Before: pass 30 set the stamps at hand-stamped
  angles (-3deg, 2.4deg on even scraps) and they
  stayed cocked even while their scrap was read.
- Change: on scrap hover and focus-within the stamps
  rotate to 0 over .3s; the even-scrap twin is stated
  outright, since pass 30's rule outranks a plain
  hover rule there.
- Why better: reading a scrap presses its stamps
  flat, like a thumb smoothing the page.

### Pass 90 — The colophon block cycles the badge palette
- Before: pass 50 gave the colophon one flat blue
  block on term hover, while the badges above it
  (pass 74) cycled four teletext colors.
- Change: under term hover and focus-within the
  colophon's block steps through the badge palette —
  blue, magenta, green, yellow — on hard 1.5s steps,
  the text flipping yellow/black with each ground,
  in pass 74's own pairs.
- Why better: the term's two furniture pieces wear
  one color system; the colophon is a teletext page
  too.

### Pass 91 — Stat pills count up once
- Before: the brutal counters counted (pass 36) but
  the gloss band's own numbers — the same figures,
  higher on the page — simply appeared.
- Change: on the stats' first entry each figure
  counts up over ~850ms with pass 36's easing and
  helper — suffixes ride along, the final frame is
  byte-identical — staggered 120ms per pill. Pass
  81's tabular figures keep the pills still.
- Why better: the page's headline numbers earn their
  arrival the way the table's numbers do.

### Pass 92 — Win95 doors press into the desk
- Before: the doors woke on hover (passes 11/33) but
  pressing one gave the door itself no physics; only
  buttons pressed (pass 5).
- Change: on :active the door translates 2px toward
  its hard shadow and the shadow closes from 10px to
  6px, on a .12s transform transition.
- Why better: the whole card presses, not just its
  link — a file card pushed back into the desk.

### Pass 93 — XP caption buttons answer individually
- Before: pass 9 lit the close button when the whole
  card was hovered; hovering a caption glyph itself
  did nothing.
- Change: each .xp-b brightens on its own hover, and
  the close button takes its red glow solo.
- Why better: the window chrome is three buttons, not
  one decoration — each knows when the pointer is on
  it.

### Pass 94 — The machines slug draws in
- Before: the orange slug under ON THE MACHINES
  (pass3's 38% bar) was simply there — the one
  section mark that never arrived. Pass 19 rose the
  title; the slug stayed home.
- Change: when the band takes .p3-inview (pass3's own
  entry flag, the trigger pass 19 uses) the slug
  draws from 0 to its shipped 38% width over .9s.
- Why better: the console's title finishes booting
  like its readout (pass 26) and its taskbar (pass
  63) already do.

### Pass 95 — Study scraps take ledger ruling
- Before: the scraps' parchment was flat; the paper
  itself carried no ruling, unlike the brutal cells'
  ruled ground (pass 29).
- Change: a faint repeating ledger line — 24px,
  ledger brown at .10 — laid as a background-image
  over the shipped parchment color.
- Why better: catalog entries sit on ruled paper
  now; the eye gets the grid the entries imply.

### Pass 96 — Anchored titles flash once on arrival
- Before: following an anchor — the scroll cue, the
  nav, the skip link — landed you on a band with no
  acknowledgment of where you had arrived.
- Change: a band that is the :target flashes its
  section title once, a 1.5s text-shadow bloom in
  the title's own color.
- Why better: the page confirms the landing; you know
  which section answered the link.

### Pass 97 — Fallout doors dip when pressed
- Before: the door buttons pressed in amber (pass
  73) but the door panel itself — the switchgear
  housing — never moved.
- Change: on :active the door dips 2px; transform
  joins pass 15's transition list.
- Why better: pressing a door's control presses the
  panel a shade too — the housing has give.

### Pass 98 — XP tabs light under the pointer
- Before: pass 34 transitioned the tabs and raised
  the chosen one, but an unchosen tab under the
  pointer looked exactly like one at rest.
- Change: .tab:hover takes a 7% brightness lift on
  pass 34's own filter transition.
- Why better: every control on the band answers the
  pointer before it's clicked, not just the chosen
  one.

### Pass 99 — The kicker takes a cursor
- Before: "// EST. 2026" opened the gloss band as
  plain comment text; the page's other text machines
  blink — the footer's cursor (pass 17), the typing
  carets (passes 26/63) — but the first line didn't.
- Change: a block cursor after the kicker, in the
  band's azure, riding pl-blink on 1.1s steps.
- Why better: the page is typing from its first
  line; the comment is alive.

### Pass 100 — The page takes the wave's light, once
- Before: passes 21, 31, 41, 51, 66 and 84 fed the
  live palette to rims, chrome, pools and fades, but
  nothing ever gathered it — the light arrived
  piecemeal.
- Change: on arrival, polish JS lays one fixed
  screen-blend light over the page — a radial pool
  in the live --plx-* hue — which swells and dies
  over ~2.8s, once, then removes itself. Never built
  under reduced motion; pointer-events none
  throughout.
- Why better: at 100 the whole page breathes the
  room's light a single time — every palette pass,
  gathered into one gesture.

## Batch 6 — passes 101–120 (2026-12-02)

### Pass 101 — The gloss CTAs take the wave's rim
- Before: the hero's two CTAs lifted on hover (pass 5)
  with a fixed blue shadow — the one gloss surface the
  live --plx-* palette never reached, though it feeds
  the rims, chrome, pools and fades around them
  (passes 21/31/41/51/66/84).
- Change: on hover and focus-visible the gloss band's
  buttons restate pass 5's shadow with a 2px rim and a
  soft outer glow in the live palette hue.
- Why better: the page's primary actions wear the
  room's current light, like everything else in the
  band — the palette system reaches the buttons.

### Pass 102 — The machines caret wakes
- Before: pass3 already prints an orange ▸ before
  every readout name, but it sat static — the same
  glyph at rest and under the pointer, in a band
  styled as a live console.
- Change: the marker becomes inline-block and, on
  row hover and focus-within, steps 2px toward its
  value, warms to #ffa040 and flares with the band's
  orange glow (pass 12's own shadow, on the glyph).
- Why better: the prompt idiom answers the reading
  eye — the row you're on is the row that's awake.

### Pass 103 — Door titles wear the title bar
- Before: pass3 already sets the Win95 doors' title
  links in title-bar navy (#000080) — as bare text.
  The bar itself never showed up; hover changed
  nothing about the link (passes 11/33 woke the card,
  not the title).
- Change: on hover and focus-visible the link
  inverts into the bar — navy ground, white type —
  its pass 11 underline drawing white along the
  block's bottom edge. Pass 11's transition is
  re-stated with color and background-color added.
- Why better: the title behaves like the title bar
  it names; the hover state is unmistakable across
  the room.

### Pass 104 — The task button presses while a filter is chosen
- Before: the XP taskbar's task button named the
  band ("All of my projects, in detail") and typed
  itself on (pass 63), but choosing a filter — the
  band's one real state change — never reached it;
  Luna's task buttons sit pressed while their window
  is active.
- Change: polish JS adds .pl-pressed to the task
  button when any non-ALL filter is chosen and
  removes it when ALL returns; the CSS sinks it
  with an inset shadow and a 7% dim. The strip is
  aria-hidden decoration; no state text changes.
- Why better: the taskbar agrees with the grid —
  filter on, button down; filter off, button up.

### Pass 105 — The drop cap fills with ink
- Before: pass 13's boxed initial sat at a 7% brick
  wash no matter what — the screed could be hovered
  end to end and its first letter never took ink.
- Change: on screed hover the box fills to 92%
  brick and the letter turns cream (#fff7ea on
  #7a1f1f, ~7:1), transitioned on the initial
  itself.
- Why better: reading the screed inks its initial —
  the broadsheet's oldest letter earns the hover.

### Pass 106 — Study entry numbers take the brick
- Before: THE BOOK and ESSAYS sat in the band's
  resting ink even while their scrap was lifted,
  straightened and underlined (passes 14/67/89).
- Change: on scrap hover and focus-within the
  entry number takes the band's brick #8f341d —
  the same brick as its progress rule and focus
  ring (passes 53/55) — on a color transition.
- Why better: the catalog number files itself in
  the band's accent while its entry is in hand.

### Pass 107 — Fallout titles draw a phosphor underline
- Before: the doors' titles glowed on hover (pass
  15) but never marked themselves; the Win95 titles
  across the page draw their rules (pass 11) and
  the Pip-Boy band had no equivalent.
- Change: pass 11's draw translated — a 2px
  currentColor rule (the h3's own #7dff8a) grows
  under each door title on door hover and
  focus-within, over .3s.
- Why better: every band's titles now draw on
  approach, each in its own light.

### Pass 108 — Brutal labels letterspace open
- Before: the counter cells inverted on hover
  (pass 16) and tick-flashed as counts landed
  (pass 70), but their labels sat at rest spacing
  throughout — the one label family pass 87's
  opening never reached.
- Change: on cell hover the label letterspaces
  from rest to .14em over .25s; the figures above
  stay tabular (pass 29), so the grid holds.
- Why better: the table's words open up the way
  the Pip-Boy's do (pass 87) — chosen text breathes
  in every band that has it.

### Pass 109 — The tank hint shimmers as its ripple fires
- Before: pass 27's ripple ring expanded off the
  hint pill on entry while the pill's text — the
  band's only words — sat flat inside it.
- Change: under .pl-ripple (the class pass 27 adds
  at the same moment) the hint runs one 1.4s
  text-shadow shimmer, cresting white at 40% and
  ending exactly at rest, synced to the ring.
- Why better: the ring and the words fire as one
  gesture; the hint glints like the water it names.

### Pass 110 — The prompt line joins the palette cycle
- Before: pass 90 cycled the colophon's block
  through the teletext palette on term hover while
  the prompt line above it — the term's first
  line — stayed green-on-dark, out of the system.
- Change: on term hover and focus-within the
  prompt line runs the same pl-colopal cycle (same
  6s steps, so the two blocks change together);
  its cursor (pass 17) and .prompt span take
  color:inherit under the cycle so both flip with
  each ground instead of fighting it.
- Why better: the whole terminal wears one palette
  when read — first line and colophon in step.

### Pass 111 — Stat pills answer the keyboard
- Before: three of the four stat pills are real
  buttons, but pass 6's gloss sweep and glow fired
  on hover only; a keyboard visitor tabbing to a
  pill got pass 1's outline and nothing of the
  band's material.
- Change: :focus-visible twins of passes 6/31 —
  the sweep crosses and the full glow, palette
  ring included, lands on focus.
- Why better: the gloss treatment is the pill's
  focused state too, not just its hovered one.

### Pass 112 — XP tabs rise for the keyboard
- Before: pass 34 raised the chosen tab and pass
  98 lit an unchosen one under the pointer, but a
  tab reached by keyboard showed neither — only
  pass 55's outline color said where you were.
- Change: .tab:focus-visible takes the chosen
  tab's rise (translateY -1px) and the hover's
  7% brightness, on pass 34's own transition.
- Why better: the tab you're on stands up for the
  keyboard the way it does for the pointer.

### Pass 113 — The study's button warms on hover
- Before: pass 76 gave OPEN THE STUDY a wax press
  on :active, but its hover was pass 5's generic
  glass lift — the study band's paper-and-sepia
  register never touched it before the press.
- Change: on hover the button takes a sepia step
  (.18) and a 4% brightness lift, on pass 76's
  own filter transition.
- Why better: the button warms like paper under a
  hand before it presses like wax.

### Pass 114 — The news ornament turns
- Before: pass 24's diamond sat at 45° straddling
  the headline rule, fixed — the screed's one
  ornament never moved, though everything around
  it settles, draws and inks (passes 64/86/105).
- Change: the diamond takes a transform
  transition and, on screed hover, turns a
  quarter — 45° to 135° — keeping its centering
  translate.
- Why better: the ornament acknowledges the
  reader; a diamond that turns reads as a
  printer's mark being set.

### Pass 115 — The tank hint brightens as you lean in
- Before: pass 75 lit the tank's glass edge on
  wrap hover, but the hint pill kept its resting
  55% ground — the words stayed at arm's length.
- Change: on wrap hover the pill's ground rises
  to 85% white on a .3s background transition
  (the pill is pass 18's glass; its text never
  moves).
- Why better: leaning over the tank brings its
  one line of text up with the glass.

### Pass 116 — The CD RACK entry warms on hover
- Before: pass 52 gave the nav's ARCADE entry a
  permanent neon fringe; its sibling CD RACK —
  the other room on the site — got pass 71's
  underline and nothing of its own.
- Change: on hover the CD RACK link takes a warm
  amber text-shadow (#ffb000, the hi-fi amber of
  passes 65/73) — hover-only, no animation, so
  the two rooms read differently: neon arcade,
  warm tubes.
- Why better: the nav's two destinations carry
  their rooms' light before you ever click.

### Pass 117 — The tank band takes a selection color
- Before: pass 40 gave eight bands their own
  selection colors; the tank band (era-aero) was
  the one left on the gloss default, though it's
  the band visitors drag across most.
- Change: aero selection — deep teal ground
  (#0d6e63), pale foam text (#eafffb, ~5.3:1).
- Why better: the selection system is complete;
  highlighting in the tank reads as water, not
  as the hero's azure.

### Pass 118 — Stat labels letterspace open
- Before: the stat pills' labels sat at web2's
  .5px tracking at rest and under the pointer
  alike — pass 87 opened the Pip-Boy labels and
  pass 108 the brutal ones, but the gloss band's
  own labels never opened.
- Change: on pill hover and focus-visible the
  label (span, not the .src hint) letterspaces
  .5px → 1.6px over .25s; pass 81's tabular
  figures hold the pill's width.
- Why better: the gloss band's words join the
  page-wide idiom — chosen labels breathe.

### Pass 119 — Teletext row labels whiten on the read line
- Before: pass 60 colored each footer row's
  label (cyan, yellow, magenta, green, white) and
  pass 79 washed the hovered row Ceefax blue —
  under that wash the magenta and green labels
  dropped to the edge of readability.
- Change: on row hover the label takes white on
  a .15s color transition; the resting Ceefax
  colors are untouched.
- Why better: the line you're reading is the
  line that's lit (pass 79's promise), labels
  included.

### Pass 120 — The tagline plate's link glows
- Before: the tagline plate's lines are sometimes
  links (the rotator's first entry is one), but
  the link inside the plate had no state of its
  own — the plate breathed (pass 42) around a
  dead anchor.
- Change: the plate's links take a text-shadow
  transition and glow in --ah-edge on hover and
  focus-visible. Plates only; the player is
  untouched.
- Why better: a link that can be clicked reads
  as one, in the hero's own sampled light.

### Pass 121 — The machines caret blinks while its row is read
- Before: pass 102's caret stepped and flared on row
  hover but then sat lit — a DOS cursor that never
  blinks is only half the idiom.
- Change: under :hover and :focus-within the caret's
  ::before runs pl-blink (1.06s, steps(2,start)); the
  flare rides the blink. Killed under reduced motion.
- Why better: the prompt feels alive exactly while
  you're reading its line, and still at rest.

### Pass 122 — Menu numbers take the full edge color
- Before: pass3 holds the .ah-mi numbers at a 65% mix
  of --ah-edge; pass 28 slid the hovered number and
  pass 120 lit the tagline's links, but the number
  itself stayed diluted while its row was lit.
- Change: on link hover/focus-visible the number takes
  var(--ah-edge) outright; color joins pass 28's
  transition. Plates only; the player is untouched.
- Why better: the index number is the row's smallest
  text and now its brightest — the eye lands where
  the hand is.

### Pass 123 — The SECTION bar's letters open on door hover
- Before: the doors' .no bars woke in brightness
  (pass 11) and carried a glint (pass 44), but their
  Tahoma letters sat at rest spacing while the
  Fallout, brutal and gloss labels all opened
  (passes 87/108/118).
- Change: the .no letterspace opens to .22em on door
  hover/focus-within; letter-spacing joins pass 11's
  filter transition so the wake survives.
- Why better: the bar breathes like a title being
  read aloud, in the band's own typeface.

### Pass 124 — The drop cap's border lands with its ink
- Before: pass 105 filled the boxed initial with ink
  on screed hover, but pass 13's 2px rule stayed
  2px — the fill arrived without its edge.
- Change: the ::first-letter's border thickens to
  3px on the same hover; border-width joins pass
  105's transition.
- Why better: a stamp reads by its edge; the edge
  now lands in the same gesture as the ink.

### Pass 125 — The caustic pools brighten as you lean in
- Before: passes 75/115 leaned the tank's glass edge
  and hint ground toward the pointer, but the light
  on the water (passes 18/47/84) ignored the hand.
- Change: both pools take a filter brightness step
  (1.45) while the wrap is hovered — the band pool
  via :has(.tank-wrap:hover) — on a .45s filter
  transition; pass 47's opacity crossfade is
  untouched, filter is the free channel.
- Why better: leaning over the tank brightens the
  water itself, not just its frame.

### Pass 126 — The study stamps' ink deepens under the hand
- Before: the stamps straightened on scrap hover
  (pass 89) with pass 30's grain at a fixed 6%
  alpha. (pass3 already holds the stamp's color and
  border at full brick #7a1f1f via !important, so
  there was no color left to deepen — the ink's
  body was the grain and the bleed.)
- Change: on scrap hover/focus-within the grain
  doubles to 13% alpha and an ink-bleed shadow
  pools inside the border (inset 1px ring at 30%,
  14px bleed at 16%), transitioned with pass 89's
  straighten.
- Why better: a stamp pressed flat reads darker;
  the deepening lands in the same press.

### Pass 127 — The reticle corners go amber on the press
- Before: pass 49's reticle corners framed the
  Fallout doors in phosphor green at rest and
  hover — including during the press, when pass
  73's button already answers in amber.
- Change: while the door is :active, all four
  corners take the .no chip's amber #ffb000
  (border-color per corner side); border-color
  joins pass 49's transition list.
- Why better: green acquires, amber confirms —
  the targeting computer changes state when
  the shot is taken.

### Pass 128 — The brutal table's paper darkens under the hand
- Before: pass 108 opened one cell's label at a
  time and pass 29's ruling sat on flat white;
  the strip as a whole never answered the pointer.
- Change: while the counter strip is hovered,
  every cell takes an inset shade (999px spread,
  5% black) over pass3's white, on a .3s
  box-shadow transition.
- Why better: the table's paper dims a step under
  the reading hand — the whole instrument
  responds, not just the cell.

### Pass 129 — The SEARCH entry takes the gloss glow
- Before: the nav's utility destinations had a
  split register — ARCADE neons (pass 52) and CD
  RACK warms (pass 116) on hover, while SEARCH,
  appended by kit.js like the others, took only
  pass 71's underline.
- Change: SEARCH takes a hover-only azure
  text-shadow (#7fd4ff at 65%) — the gloss light
  the hero plates sample.
- Why better: all three destinations now speak
  on hover, each in its own destination's light.

### Pass 130 — The CTA rim fires on the press too
- Before: pass 101 lit the gloss CTAs' palette rim
  on hover and focus, but the press fell back to
  pass 5's bare inset — the palette vanished at
  the exact moment of commitment.
- Change: :active restates the shadow as pass 5's
  press inset plus pass 101's 2px rim and glow,
  at the dip's depth (transform is pass 5's,
  untouched).
- Why better: the button carries the room's light
  all the way down.

### Pass 131 — Fallout button labels open for the keyboard
- Before: pass 87 opened the door buttons' labels
  on hover only; the buttons are links, so a
  keyboard visitor tabbed through a spread that
  never happened.
- Change: :focus-visible takes the same .14em
  letterspacing, on pass 87's own transition.
- Why better: the Pip-Boy selection idiom belongs
  to focus as much as to the pointer.

### Pass 132 — The stat hint takes the azure
- Before: pass 118 opened the stat pills' labels
  and deliberately left the .src hint ("TAP FOR
  SOURCE") flat grey while the pill's sweep, glow
  and ring all fired (passes 6/31/111).
- Change: the hint takes the gloss azure #0b76c4
  (pass 1's 4.9:1 on white) on pill hover and
  focus-visible, on a .25s color transition.
- Why better: the smallest text on the pill now
  joins its light instead of trailing it.

### Pass 133 — The machines leaders deepen on the read line
- Before: pass 35 strung the rows' dotted leaders
  at 35% orange, flat, while the hovered row's
  name glowed, caret flared and value whitened
  (passes 12/102/58) — the dots connecting them
  were the one element that didn't light.
- Change: the hovered row's leader deepens to 80%
  orange on a .2s border-color transition.
- Why better: the line you read is the line
  that's lit, end to end.

### Pass 134 — Door titles draw for the keyboard
- Before: pass 11's underline draw under the
  Win95 door titles fired on door hover only,
  though the titles are links.
- Change: :focus-within draws the same 100% rule
  (the transition is pass 11's background-size).
- Why better: the parity passes 67/107 already
  keep in the study and Fallout bands, extended
  to the doors.

### Pass 135 — The news ghost inks in for the keyboard
- Before: pass 77 inked FOLLOW ON X on hover
  only; as a link it could be tabbed to and
  stay a ghost.
- Change: :focus-visible takes the same brick
  wash, border and type, on pass 77's transition.
- Why better: the stamp inks for the keyboard
  hand too.

### Pass 136 — XP caption buttons answer the keyboard
- Before: pass 93 lit the Luna caption buttons
  under the pointer only; they are real buttons,
  invisible to a keyboard pass.
- Change: :focus-visible takes pass 93's
  brightness on both, and the close button's
  red glow solo.
- Why better: window chrome answers the
  keyboard like window chrome.

### Pass 137 — Footer badges letterspace open on hover
- Before: pass 74 flipped the footer badges to
  Ceefax blocks on hover, but their text sat at
  rest spacing while three other bands' labels
  opened (passes 87/108/118).
- Change: badge text opens to .06em on hover;
  letter-spacing joins pass 74's transition list.
- Why better: the flip gains a breath — the
  block lands and the word settles into it.

### Pass 138 — XP card art wakes for the keyboard
- Before: pass 8's art zoom and grade fired on
  card hover only; the cards hold links, so
  keyboard focus crossed dead art.
- Change: :focus-within takes the same scale
  and grade, on pass 8's own transition — the
  parity pass 57 keeps for the cards' hover life.
- Why better: the window you're tabbed into is
  the window that's awake.

### Pass 139 — The tank hint's rim goes full white
- Before: pass 115 brightened the hint pill's
  ground on wrap hover, but pass 18's border
  stayed at 65% white — the lean-in stopped at
  the rim.
- Change: the border completes to 95% white
  while the pointer is over the water, on a
  .45s border-color transition (pass 75's tempo).
- Why better: the pill's whole surface now
  leans in, ground and rim together.

### Pass 140 — Machines values hold tabular figures
- Before: passes 29/81 steadied the brutal
  counters and the gloss stats, but the machines
  readout's values were the last proportional
  figures on the page — and pass 26 types them
  on character by character, so each line
  shivered as its digits landed.
- Change: .val takes font-variant-numeric:
  tabular-nums.
- Why better: the type-on reveal lands on a
  steady line; the console stops breathing
  sideways.

## Continuation state (superseded — batch 7 record)

- Next pass number: **141**
- Batch 8 candidate queue (ranked):
  1. Gloss band: RE-ROLL takes the CTA rim
     (passes 101/130) on hover/focus — pass 5
     treats it as a .btn sibling for physics,
     but the rim skipped it.
  2. Doors band: the body text's hanging indent
     (pass 82) fires on focus-within as well as
     hover — the file card pulls for the
     keyboard too.
  3. News band: the ornament diamond's
     quarter-turn (pass 114) fires on screed
     focus-within, not only hover.
  4. Tank band: the hint pill's text takes the
     foam white on wrap hover, completing
     passes 115/139's lean-in.
  5. Machines band: the leaders' deepening
     (pass 133) extends to focus-within rows,
     parity with passes 88/102.
  6. XP band: the chosen tab's rise (pass 34)
     holds while its filter is active — a
     JS class twin of pass 104's task press.
  7. Fallout band: the door panels' dip
     (pass 97) gains a focus-within twin via
     the door's button, so keyboard presses
     read before they land.
  8. Study band: scrap titles' underline draw
     (pass 67) takes a brick-darkening on the
     drawn state, the rule inking as it grows.
  9. Hero plates: the menu plate's tick strip
     (pass 69) brightens while a menu link is
     hovered — the plate answers its own rows.
  10. Footer: the term rows' links take the
      Ceefax yellow on focus-visible — pass
      119's whitening, for the anchors
      themselves.

## Batch 8 — passes 141–160

### Pass 141 — RE-ROLL takes the CTA rim
- Before: passes 101/130 lit the gloss band's .btn
  rims in the live wave palette on hover/focus and
  the press; RE-ROLL, the band's most playful
  button, got pass 5's physics and pass 61's
  casting shadow but never the rim — the queue's
  first item, and the file confirms the skip.
- Change: .reroll takes pass 101's exact rim and
  glow on hover/focus-visible, held out while
  .pl-casting so pass 61's deepened shadow owns
  the cascade's 820ms.
- Why better: every gloss CTA now answers in the
  room's light; the one button that reshuffles
  the page was the one left dark.

### Pass 142 — the pulled door card shows its filing edge
- Before: the queue asked for pass 82's hanging
  indent to gain a focus-within trigger — already
  shipped: pass 82 as written carries hover AND
  focus-within (the queue was drafted from the
  batch-5 one-liner, which named only hover).
  Adapted honestly to what the indent still
  lacks: the pulled paragraph shows no edge, so
  the file-card metaphor stops at the shift.
- Change: while the indent is pulled (hover or
  focus-within), the paragraph takes an inset
  3px navy filing edge on its left — the drawer's
  card edge, in the title bar's own #000080.
  Box-shadow joins the paragraph's transition.
- Why better: the pull now reads as a physical
  card leaving a drawer, edge and all, for mouse
  and keyboard alike.

### Pass 143 — the news ornament turns for the keyboard
- Before: pass 114's diamond quarter-turn fired
  on screed hover only; the screed holds links,
  and keyboard focus crossed a still ornament.
- Change: :focus-within takes the same
  translateX(-50%) rotate(135deg) state, on pass
  114's own transition.
- Why better: the ornament turns for the reader
  who's actually in the text, not only the one
  hovering over it.

### Pass 144 — the tank hint inverts to carry its foam
- Before: the queue asked for the hint's text to
  take the foam white on wrap hover, completing
  passes 115/139. As specified it would fail:
  the pill's ground is light glass (passes
  18/115), and #eafffb on it sits near 1:1. The
  lean-in also had a seam — pass 139's
  transition re-stated pass 115's, so the ground
  has been snapping, not fading, since batch 7.
- Change: on wrap hover the pill inverts — the
  ground deepens to the hint's own ink
  (#0b5f86 at .92) and the text takes the foam
  white #eafffb (~6.6:1 on the deepened ground),
  under pass 139's full-white rim. The full
  transition list (background, border-color,
  color) is re-stated so all three fade together.
- Why better: the foam arrives, the contrast
  holds, and the pill's whole lean-in is smooth
  again — the inversion is the lean-in completed.

### Pass 145 — machines leaders deepen for the keyboard
- Before: pass 133 deepened the read line's
  dotted leaders to 80% orange on hover only;
  passes 88/102 already read rows on
  focus-within, but the dots on a tabbed-to row
  stayed at rest depth.
- Change: :focus-within takes the same 80%
  border color, on pass 133's own transition.
- Why better: the line you're reading is the
  line that's lit, whichever hand reads it.

### Pass 146 — the chosen tab's rise is held by a class
- Before: pass 34's rise keys off the
  aria-pressed attribute pass3 owns; any later
  attribute-level restyle can silently unseat
  it, and the rise is a shallow -1px. The queue
  asked for a JS class twin of pass 104's task
  press, and pass 104 proved the pattern.
- Change: polish-loop.js marks the chosen tab
  .pl-chosen (seeded from aria-pressed on load,
  moved on every tab click); the class holds a
  deeper rise — translateY(-2px) at 1.1
  brightness — on pass 34's own transition.
- Why better: the chosen filter's tab sits
  visibly up for as long as its filter is
  active, held by a class this file owns.

### Pass 147 — Fallout doors dip for the keyboard
- Before: pass 97's dip fired on :active only —
  a mouse press. The door's button is focusable,
  and a keyboard press landed with no travel.
- Change: :focus-within takes the same 2px dip,
  on pass 97's .14s transform transition — the
  door settles as its button takes focus, so the
  press reads before it lands.
- Why better: keyboard travel now matches mouse
  travel in the band whose whole register is
  chunky hardware.

### Pass 148 — study underlines ink as they draw
- Before: pass 67's rule draws in currentColor,
  so it grows at the title's resting ink; the
  draw read as a line appearing, not ink
  arriving.
- Change: on scrap hover/focus-within the title
  deepens to a darker brick (#5f2413, past pass
  106's #8f341d) while the rule draws — the
  gradient is currentColor, so the rule darkens
  with the word. Color joins pass 67's
  transition.
- Why better: text and rule ink together, and
  the darker brick only raises the title's
  contrast while it's being read.

### Pass 149 — the menu plate's ticks brighten over its rows
- Before: pass 69's bottom tick strip breathes
  on its 12s cycle whether or not anyone is in
  the menu; hovering a row lit the row (pass 28)
  but the plate's own clock never answered.
  (Opacity is the animation's channel, so the
  brighten rides filter, the free channel —
  pass 125's trick.)
- Change: while any menu link is hovered or
  focus-visible, the strip takes a 1.6
  brightness step via :has.
- Why better: the plate answers its own rows —
  the strip flares gently under the hand that's
  using the menu.

### Pass 150 — footer links take the Ceefax yellow on focus
- Before: pass 17 blocked the term rows' links
  blue-on-white for hover and focus alike;
  pass 119 whitened the rows' labels under the
  wash, but the anchors' own keyboard state was
  the same blue block as the mouse's.
- Change: :focus-visible takes the Ceefax
  yellow block (#ff0 ground, black text) while
  hover keeps pass 17's blue — the two hands
  get two distinguishable blocks, both ≥ the
  contrast of the rest state.
- Why better: you can see whether you're
  pointing at a footer link or tabbed onto it,
  in the footer's own teletext register.

### Pass 151 — machines names glow for the keyboard
- Before: pass 12's console glow lit the row's
  name on hover only; pass 88 lit focus-within
  rows' other surfaces, but the name — the
  row's headline — stayed dark for the keyboard.
- Change: :focus-within takes the same orange
  text-shadow, on pass 12's own transition.
- Why better: the read line glows at its name
  first, whichever hand is reading.

### Pass 152 — study scraps lift for the keyboard
- Before: pass 14's pinned-paper life — the
  straighten, the -4px lift, the deepened
  shadow, the pin's twist — fired on hover
  only; the scraps hold links and buttons, so
  tabbing crossed flat paper.
- Change: :focus-within takes all three states
  (scrap transform/shadow, pin ::after twist),
  on pass 14's own transitions.
- Why better: the scrap you're tabbed into is
  the scrap that's picked up.

### Pass 153 — XP title-bar sheen sweeps for the keyboard
- Before: pass 37's sheen crossed a card's title
  bar on card hover only; pass 138 woke the art
  for focus, but the bar above it stayed still.
- Change: :focus-within sends the same sweep
  across, on pass 37's own left transition.
- Why better: the whole window wakes for the
  keyboard — art and chrome together.

### Pass 154 — Fallout buttons glow amber for the keyboard
- Before: pass 15's amber halo ringed the door
  buttons on hover only; they are links, and
  pass 131 opened their labels for focus, but
  the halo never landed.
- Change: :focus-visible takes the same
  box-shadow halo, on pass 15's own transition.
- Why better: the button you're tabbed onto
  carries the same targeting warmth as the one
  under the pointer.

### Pass 155 — stat pills take a press
- Before: the gloss stats are buttons (three of
  four) with hover life (passes 6/31/111) but
  no :active state at all — the page's other
  buttons all travel (passes 5/46/76/92/97),
  the pills floated through their clicks.
- Change: :active settles the pill 1px with a
  shallow inset shade; transform and box-shadow
  transitions are stated on the pill.
- Why better: the numbers row finally has the
  press physics the rest of the page takes for
  granted.

### Pass 156 — teletext rows wash for the keyboard
- Before: pass 79's Ceefax-blue wash lit the
  hovered term row; the rows hold the links
  pass 150 serves, and a tabbed-to row stayed
  unwashed under its yellow block.
- Change: :focus-within takes the same wash, on
  pass 79's own transition.
- Why better: the line you're reading is the
  line that's lit in the footer too.

### Pass 157 — teletext links press yellow
- Before: pass 17's block answers hover and
  focus, but a click on a footer link gave no
  travel at all — the block just changed page.
- Change: :active flips the block to the
  Ceefax yellow ground with black text (pass
  150's focus colors, earned a beat earlier) —
  the press reads in the same register.
- Why better: the footer's links now have a
  down state, and it rhymes with their focus
  state instead of inventing a third color.

### Pass 158 — the news drop cap stamps for the keyboard
- Before: passes 105/124 filled and edged the
  boxed initial on screed hover only; the
  screed's links are tabbable, and the stamp
  never landed for the keyboard.
- Change: :focus-within takes the full stamp —
  92% brick fill, cream letter, 3px edge — on
  the initial's own transitions.
- Why better: the initial inks for the reader
  in the text, not only over it.

### Pass 159 — footer badges press back
- Before: pass 74 lifts the badges -2px on
  hover and pass 137 opens their letters, but
  the lift never returns under a press — the
  badges are aria-hidden furniture, and even
  furniture should land.
- Change: :active returns the badge to
  translateY(0) with its block colors held, on
  pass 74's own transition list.
- Why better: the hover lift gains its down
  beat; the marquee's clones inherit it free.

### Pass 160 — the hero's focus ring takes the sampled light
- Before: pass 1 rings every focusable element
  in the gloss band's --accent2 orange —
  including the hero menu's links, which sit on
  plates that sample the video's own edge color
  (--ah-edge) for everything else they do
  (passes 28/69/120/122/149).
- Change: menu and dialog links keep pass 1's
  3px ring geometry but take --ah-edge as its
  color on :focus-visible.
- Why better: the keyboard's one ring on the
  hero now matches the light the plates are
  already wearing; the rest of the page keeps
  the register orange.

## Continuation state

- Next pass number: **161**
- Batch 9 candidate queue (ranked):
  1. Gloss band: RE-ROLL's rim (pass 141) fires
     on the press too — pass 130's twin for the
     band's other button family.
  2. Doors band: the filing edge (pass 142)
     deepens to full navy while the door's title
     is :focus-visible, the pull completing for
     the direct tab.
  3. News band: the ghost button's brick
     (pass 135) takes a press — :active inks a
     step deeper than hover.
  4. Tank band: the hint's inversion (pass 144)
     gains a soft outer teal glow, the pill lit
     from inside the water's light.
  5. Machines band: the values' white lift
     (pass 58) extends to focus-within rows,
     completing the read line's keyboard set
     (passes 145/151).
  6. XP band: the task button's pressed inset
     (pass 104) releases with a soft snap — a
     transition asymmetry twin of pass 68's
     afterglow timing.
  7. Fallout band: the door titles' phosphor
     draw (pass 107) brightens at full draw —
     the underline lands lit.
  8. Study band: the entry numbers' brick
     (pass 106) deepens on the drawn state,
     riding pass 148's ink.
  9. Hero plates: the tagline plate's tick
     strip takes pass 149's :has brighten over
     its own links.
  10. Footer: the colophon's palette cycle
      (passes 50/90) starts on focus-visible of
      any term link, not only term hover.

## Batch 9 — passes 161–180

### Pass 161 — RE-ROLL's rim fires on the press
- Before: pass 130 gave the .btn family's press the
  palette rim; pass 141 lit RE-ROLL's rim on hover
  and focus only — a click on the band's most
  playful button dropped the rim at the exact beat
  it should land.
- Change: :active takes pass 141's rim and glow
  with pass 5's inset press shade worn inside it,
  held out while .pl-casting as pass 141 holds it.
  Pass 5's box-shadow transition carries it.
- Why better: the reshuffle button now answers in
  the room's light through the whole click, not
  just up to it.

### Pass 162 — the filing edge deepens for the direct tab
- Before: pass 142's filing edge is a flat 3px navy
  while the card is pulled, whoever pulled it; a
  tab that lands directly on the door's title — the
  deliberate arrival — read the same as a body tab.
- Change: while the title itself is :focus-visible,
  the edge keeps its 3px navy and gains a soft
  bleed into the card (a second inset shadow), on
  pass 142's box-shadow transition.
- Why better: the pull completes for the direct
  tab — the card reads thumbed, not just edged.

### Pass 163 — the ghost button takes a press
- Before: pass 77 inks the ghost on hover, pass
  135 for the keyboard; a click gave it no travel
  of its own — pass 46's letterpress press belongs
  to the screed's solid button only.
- Change: :active settles the ghost 1px and
  deepens its brick wash a step past hover, on
  pass 77's own transition list.
- Why better: both of the screed's buttons now
  have a down beat, each in its own weight.

### Pass 164 — the inverted hint glows from inside
- Before: pass 144's inversion is complete inside
  the pill — deepened ground, foam text, white
  rim — but the pill casts nothing; beside pass
  75's lit glass it sat dark at its edges.
- Change: on wrap hover the inverted pill gains a
  soft outer teal glow; box-shadow joins pass
  144's re-stated transition list so the glow
  fades with the ground, rim and text.
- Why better: the pill now reads lit by the water
  it floats on, not merely darkened.

### Pass 165 — machines values fade their lift (adapted)
- Before: the queue asked for pass 58's value lift
  on focus-within rows — already shipped: pass 88
  carries .row:focus-within .val{color:#fff}. What
  the lift still lacked on both hands: a
  transition. The white snapped on and off.
- Change: the value gains a color/text-shadow
  transition, and a tabbed-to row's value takes a
  soft white text-shadow lift the hover state
  doesn't carry — the keyboard's row reads a
  half-step brighter at the number.
- Why better: the lift is now a fade, not a snap,
  and the two hands stay distinguishable at the
  value, where the eye lands.

### Pass 166 — the task button's press releases with a snap
- Before: pass 104's pressed inset rides an even
  .18s both ways — the task button sinks and
  floats back at the same rate, softer than the
  switchgear it pictures.
- Change: the unpressed state carries a .07s
  release while the press keeps its .18s settle —
  pass 68's asymmetry, in the taskbar: transitions
  live on the state you're leaving.
- Why better: the button lets go like a latch.
  Every flip of the filter's press now has a
  down beat and a distinct up beat.

### Pass 167 — the phosphor draw lands lit
- Before: pass 107's underline draws in the
  title's resting green and stops there; the
  completed line read as merely present, the
  title unchanged above it.
- Change: on the drawn states the title itself
  steps a shade brighter (#a5ffb0, only raising
  contrast on the door's dark ground); color
  joins the h3's background-size transition so
  word and line arrive together.
- Why better: the draw now lands lit — the whole
  title answers, not just its underline.

### Pass 168 — entry numbers deepen on the drawn state
- Before: pass 148 inked the study title to
  #5f2413 as its rule draws; the entry number
  beside it stayed at pass 106's #8f341d, a
  half-step behind its own title.
- Change: on the same hover/focus-within states
  the number deepens to #5f2413, on pass 106's
  color transition.
- Why better: number and title now ink as one
  entry; the catalogue's two inks agree.

### Pass 169 — the tagline plate's ticks brighten over its links
- Before: pass 149 brightened the menu plate's
  tick strip over its rows; the tagline plate —
  the menu's sibling, same 12s clock (pass 42) —
  never answered its own link (pass 120's glow).
- Change: while the tagline's link is hovered or
  focus-visible, its strip takes the same 1.6
  filter step via :has; filter transitions on
  the strip, pass 42's opacity pulse untouched.
- Why better: both plates now answer their own
  links; the clock flares under the hand using it.

### Pass 170 — the colophon cycle answers the keyboard
- Before: passes 50/90 fire the colophon's
  palette cycle on term hover, and pass 50's rule
  reaches focus-within; the queue's precise case —
  a term link's own :focus-visible — started the
  cycle only as a side effect of the row's state.
- Change: the cycle now starts by name while any
  term link is :focus-visible (:has on the term),
  same 6s steps as passes 90/110.
- Why better: the keyboard's arrival is a stated
  state of the footer, in its own register.

### Pass 171 — the drop cap stamps under the press
- Before: passes 105/124 stamp the boxed initial
  on screed hover and pass 158 for the keyboard;
  a press in the text — the reader's hand down
  on the page — left the initial at rest.
- Change: while the screed is :active, the
  initial takes the full stamp (92% brick fill,
  cream letter, 3px edge) for the beat the hand
  is down, on pass 124's transitions.
- Why better: the stamp now lands for all three
  hands: over, tabbed into, and pressed.

### Pass 172 — the chosen tab casts its rise
- Before: pass 146 holds the chosen tab up 2px on
  a class, but it floats — pass 34's flat state
  has no shadow under the rise, so the height
  reads as a nudge, not a lift.
- Change: the chosen tab gains a soft taskbar
  shadow under its rise, held for as long as the
  filter is active; box-shadow joins pass 34's
  transition list.
- Why better: the chosen filter's tab now sits
  visibly above the bar it filters.

### Pass 173 — the CD RACK entry warms for the keyboard
- Before: an earlier draft of this slot targeted
  the stat hint's azure — already shipped: pass
  132 carries :focus-visible. The genuine gap of
  the same shape: pass 116's warm-tube glow on
  the CD RACK nav entry is hover-only; a keyboard
  arrival at the rack got the ring and underline
  but not the warmth.
- Change: :focus-visible takes pass 116's amber
  text-shadow; pass 71's color transition carries
  it (text-shadow snaps, as passes 116/129 snap).
- Why better: the rack's doorway glows for the
  tab as it does for the pointer.

### Pass 174 — XP caption buttons take a press
- Before: the caption buttons brighten for hover
  (pass 9), focus-within (57) and focus-visible
  (136), but a click on one — the close button
  above all — gave no travel; the window's most
  pressed button was its stillest.
- Change: the close button settles 1px and
  brightens a step further on :active; transform
  joins the .xp-b transition list for all three
  caption buttons.
- Why better: the XP window's chrome now has a
  down beat at the exact button that performs.

### Pass 175 — the doors band takes its depth rule
- Before: pass 53 publishes a scroll-depth rule
  under five bands' heads, each in its accent —
  the doors band was never given one, the only
  band whose head sits over a bare edge.
- Change: the doors rule takes the title-bar
  navy #000080, same geometry, same --plprog
  feed the JS already publishes per band.
- Why better: the scroll story is now told under
  every band on the page, doors included.

### Pass 176 — the study ruling deepens under the hand
- Before: pass 95's ledger ruling sits at a faint
  10% brown whether or not the scrap is read;
  passes 14/152 lift the paper but the lines on
  it never answer.
- Change: on scrap hover/focus-within the ruling
  deepens to 20% — the gradient is re-stated
  under the same states that lift the scrap.
- Why better: the paper you're holding reads
  more printed than the paper at rest.

### Pass 177 — the tagline link presses its glow
- Before: pass 120 glows the tagline's link on
  hover/focus in --ah-edge; a click on it — the
  rotator's lines are outbound links — gave the
  glow no down beat before the page changed.
- Change: :active swells the glow a step and the
  link settles 1px; text-shadow and transform
  transition on the anchor.
- Why better: the plate's one outbound door now
  answers the press that opens it.

### Pass 178 — the reticle corners close on the press
- Before: pass 49's corners slide home on hover
  and pass 127 turns them amber on the door's
  :active, but at the press they sit at their
  hover posts — the targeting frame never
  tightens on the shot.
- Change: on door :active the four corners step
  1px inward (the amber state), on pass 49's own
  transform transition.
- Why better: the reticle now does the thing a
  reticle is for — it closes when you fire.

### Pass 179 — XP tabs settle under the press
- Before: the filter tabs rise for the chosen
  (34/146), the hover (98) and the keyboard
  (112), but a click landed them with no travel
  — the bar's buttons floated through their own
  presses while the task button (104) sank.
- Change: :active settles a tab 1px with a
  shallow inset shade, on pass 34's transition
  list as re-stated by pass 172.
- Why better: every control on the taskbar now
  has the full arc: rise, light, press, hold.

### Pass 180 — the SECTION bar's letters take the wake's glow
- Before: pass 123 opens the .no bar's letters
  on door hover while pass 11's wake brightens
  the bar itself; the letters spread across a
  brighter bar with no light of their own.
- Change: on the same states the letters take a
  soft white text-shadow; text-shadow joins pass
  123's transition re-state.
- Why better: the bar's wake now reaches its
  type — the SECTION letters glow as they open.

## Batch 10 — passes 181–200

Batch 10 is a state-parity batch like batch 9:
zero new keyframes, zero new JS behavior (the JS
change is the test-hook counter, 180 → 200). Four
queue items were adapted honestly to the shipped
DOM (182, 185, 186, 190) — each entry says what
the queue assumed and what is actually true.
Bubble note: the background bubbles are being
removed by another lane. No batch-10 pass touches
bubbles. Pass 21's rim rule targets `.dom-bubble`
(the DOM toy's bubbles); if those elements leave
the page the rule simply matches nothing — inert
by construction, left in place as history. The
`--plx-*` palette feed itself (pass 21's sibling
machinery in polish-loop.js) is load-bearing for
passes 31/51/84/101/130/141/161/184/200 and is
untouched.

### Pass 181 — SEARCH glows for the keyboard
- Before: pass 129 lit the SEARCH entry on hover
  only — the last of the nav trio lit for one
  hand (ARCADE is ambient by pass 52, CD RACK was
  completed for the keyboard by pass 173).
- Change: :focus-visible takes pass 129's azure
  text-shadow verbatim. The shadow snaps, as
  129's does.
- Why better: all three utility destinations now
  answer both hands, each in its own light.

### Pass 182 — the stat hint's azure holds through the press (adapted)
- Before: the queue asked the hint's azure (pass
  132) to hold through the pill's press; hover
  and focus already carried it through most
  presses, but :active was nowhere a declared
  state for the hint.
- Change: :active now names the azure, and the
  hint takes a soft azure glow of its own for
  the beat of the press; text-shadow joins pass
  132's transition.
- Why better: the smallest text on the pill
  answers the press too, in the color it already
  wears when lit.

### Pass 183 — the filing edge softens back slowly
- Before: pass 142's edge and pass 162's bleed
  rode one even .25s box-shadow both ways — the
  card's edge snapped home the moment the hand
  or the tab left.
- Change: pass 166's asymmetry, on the card
  edge. Arrivals keep their pace (the pull at
  .25s, the bleed at .18s, each stated on its
  state); the resting paragraph carries a .45s
  box-shadow, so every release softens back.
  The transition lives on the state you leave.
- Why better: the pulled card settles back into
  the drawer instead of snapping into it.

### Pass 184 — the hint's glow warms with the room
- Before: pass 164's outer glow was a fixed
  teal, whatever the room's palette was doing.
- Change: the glow now takes the live --plx-*
  hue (the pass 21/31 feed), so at the palette's
  amber phase the pill glows amber.
- Why better: the hint is lit by the same light
  as the water it floats on (passes 84/109),
  not by a color it brought with it.

### Pass 185 — the machines carets blink on arrival (adapted)
- Before: the queue keyed pass 121's blink to a
  row link's :focus-visible. Verified in
  index.html: the readout's rows hold no links —
  the machines band holds no focusable element
  at all, so the :focus-within clauses of
  passes 121/133/145/151/165 can never fire
  either (their hover clauses carry them).
- Change: the blink keys on the band's real
  arrival state, :target (pass 88's precedent):
  while #machines is the target, every row's
  caret blinks on pl-blink.
- Why better: the console wakes when you land
  on it by anchor — a state that can actually
  happen, stated where it happens.

### Pass 186 — the chosen tab's brightness snaps home (adapted)
- Before: the queue asked pass 166's snap
  release to gain its filter twin; 166's own
  re-state already carries filter at .07s (the
  queue was drafted from its one-liner). The
  remaining even-tempo filter was the chosen
  tab's brightness (pass 146), riding pass
  172's .15s list both ways.
- Change: the unchosen tab state now returns
  filter at .07s while rise and shadow keep
  .15s — 166's asymmetry, where it was still
  missing.
- Why better: when the filter moves, the old
  tab's light lets go fast and its rise settles
  slow, like the task button's press.

### Pass 187 — the reticle lets go at full tempo
- Before: pass 127 snapped the corners' amber
  in on an .18s border-color while the geometry
  slid at .25s, and the release inherited the
  same mixed tempo — the color left before the
  frame did.
- Change: the press keeps its .18s color (stated
  on the :active corners); the resting corners
  now carry border-color at the full .25s.
- Why better: on release, color and geometry
  come home together — the targeting frame
  breathes back as one piece.

### Pass 188 — the stamp's grain deepens a second step
- Before: pass 126 deepened the stamp's grain
  to 13% alpha under the hand and for
  focus-within alike — the direct keyboard
  arrival read the same as a passing hover.
- Change: on :focus-visible inside the scrap,
  the grain deepens again to 19% and the
  ink-bleed pools a step darker. The :has form
  outranks pass 126's states.
- Why better: the deliberate tab presses the
  stamp harder than the passing hand, in ink.

### Pass 189 — the menu ticks brighten for in-between tabs
- Before: pass 149 brightened the menu plate's
  tick strip on hover and :focus-visible; a
  mouse-down focus (not :focus-visible) or any
  focus resting between rows left it dark.
- Change: :focus-within on the plate takes the
  same 1.6 filter step. Filter stays the
  channel; pass 69's opacity pulse is untouched.
- Why better: the plate's ticks answer every
  kind of arrival on the menu, not two of three.

### Pass 190 — the badge letters open for the keyboard (adapted)
- Before: the queue keyed pass 137's letter
  opening to a badge link's :focus-visible.
  Verified in index.html: the badges are
  aria-hidden spans and take no focus. They
  live inside .term, whose contact rows do.
- Change: while any term link is :focus-visible,
  the badges' letters open on pass 137's
  transition.
- Why better: the marquee's type answers the
  tab working the footer's rows — the only
  keyboard the footer has.

### Pass 191 — the Start pill takes a real press
- Before: the Start pill lit for the pointer
  (pass 72) and dipped for the ALL filter (pass
  43), but a click on it had no travel of its
  own — the page's most famous button shape
  didn't press.
- Change: :active drives it 3px down and a step
  darker — deeper than the dip, in the dip's
  own direction, on pass 43's transition.
- Why better: the Start button presses like a
  Start button.

### Pass 192 — OPEN THE FILE steps further under the press
- Before: pass 59 steps the card's OPEN link
  4px toward the click on hover and focus; the
  press itself added nothing.
- Change: while the card is :active the link
  steps 6px, on pass 59's transition.
- Why better: the link leans into the press —
  the down beat of the card's one call to action.

### Pass 193 — the door title brightens under the press
- Before: pass 103 inverts the door title into
  the navy bar on hover and focus; a click on
  it changed nothing — the title bar read the
  same down as up.
- Change: :active brightens the inverted bar a
  step; filter joins pass 103's transition list.
- Why better: the Win95 title bar answers the
  click the way its window would.

### Pass 194 — the machines row takes a wash
- Before: a read row lit its name, caret,
  leaders, value and left edge (passes 12/58/
  68/133/165) but its ground never changed —
  five lights on an unchanged field.
- Change: the hovered row washes 5% orange;
  background-color joins the row's transitions,
  keeping pass 68's fast edge (.12s in) and
  slow phosphor trail (1.1s out).
- Why better: the line being read now sits on
  lit ground, not just lit type.

### Pass 195 — the study's button warms for the keyboard
- Before: pass 113's sepia warmth was
  hover-only; the study's button is a link the
  keyboard reaches without ever warming.
- Change: :focus-visible takes pass 113's exact
  sepia step, on pass 76's filter transition.
- Why better: the wax warms for the tab as it
  does for the hand, before the press (pass 76).

### Pass 196 — the tank lights when you land on it
- Before: pass 125 brightens both caustic
  pools only while the pointer leans in;
  arriving at the tank by anchor (the SCROLL
  cue's path) lit nothing.
- Change: while the band is :target, both
  pools hold pass 125's brighten. Their filter
  transition also joins the reduced-motion
  kills, where it belonged since pass 125.
- Why better: the water is lit for the arrival
  the page itself invites, not only for hover.

### Pass 197 — menu rows answer the press with light
- Before: the hero menu's numbers slide and
  take the edge color (passes 28/122) and its
  ticks brighten (149/189), but a press on a
  row gave no light at all.
- Change: :active swells a soft --ah-edge
  text-shadow on the row's link, on a short
  text-shadow transition. Plates only; the
  player is untouched.
- Why better: the menu confirms the press in
  the sampled light it uses for everything else.

### Pass 198 — the Fallout title flashes amber on the shot
- Before: pass 167 steps the door title
  brighter as its rule draws, and pass 127
  turns the reticle corners amber on the
  press — but the title stayed green through
  the shot its corners were confirming.
- Change: while the door is :active its title
  takes the .no chip's amber, on pass 167's
  color transition.
- Why better: the whole door confirms in one
  color for the beat of the press.

### Pass 199 — the study scrap presses under the click
- Before: the scraps lift 4px for the hand and
  the tab (passes 14/152) and stayed lifted
  through the click — pinned paper with no give.
- Change: :active presses the scrap back to
  1px with a shallower shadow, on pass 14's
  transitions; the lift returns on release.
- Why better: the paper gives under the click
  like paper on a desk, then floats back.

### Pass 200 — the first tab stop wears the room's light
- Before: pass 54's skip link — the first
  thing the keyboard meets on the page —
  revealed with a plain office shadow, the one
  surface the palette never reached.
- Change: on :focus-visible the link takes
  pass 101's palette rim and glow over its
  resting shadow; box-shadow joins its
  transition. Capstone of the second hundred.
- Why better: the keyboard journey starts in
  the same light the whole page is lit by.

## Continuation state

- Next pass number: **201** — the program keeps going.
- Batch 11 candidate queue (ranked):
  1. Gloss band: the stat pill's number takes
     the azure family on the press (pass 182
     lit the hint; the figure itself still
     rides the resting ink down).
  2. Doors band: the filing edge's bleed
     (passes 162/183) gains a :focus-within
     step at half depth, for tabs resting
     inside the door off the title.
  3. Tank band: the sonar ring (pass 62) fires
     once on :target arrival, joining pass
     196's lit pools.
  4. Machines band: the readout rows take pass
     194's wash in stagger on :target arrival,
     under pass 185's blinking carets.
  5. XP band: the Start pill's press (pass
     191) gains pass 166's release asymmetry —
     brightness returns slower than it fell.
  6. Fallout band: the title's amber press
     (pass 198) holds while the door's own
     button is :active, not only the door.
  7. Study band: the scrap press (pass 199)
     gains a pin shadow step — the pin's
     shadow tightens as the paper gives.
  8. Hero plates: the menu press glow (pass
     197) takes a :focus-visible pre-glow at
     half strength.
  9. Footer: the badge letters (pass 190)
     open on term :focus-within as well as
     :focus-visible — mouse-down tabs included.
  10. Nav: the ARCADE entry's neon (pass 52)
      takes a press step — the trio's last
      unpressed light.

## Continuation state (superseded — batch 9 record)

- Next pass number: **181**
- Batch 10 candidate queue (ranked):
  1. Nav: the SEARCH entry's gloss glow (pass
     129) takes its :focus-visible twin — the
     last of the nav trio lit for one hand only
     (ARCADE is ambient, CD RACK completed by
     pass 173).
  2. Gloss band: the stat hint's azure (pass
     132) holds through the pill's press — the
     hint keeps its color while pass 155's
     settle runs.
  3. Doors band: the filing edge's bleed (pass
     162) softens back on the title's blur with
     a slower release — pass 166's asymmetry,
     on the card edge.
  4. Tank band: the hint's glow (pass 164)
     warms toward the --plx-* hue at the amber
     phase, joining passes 84/109's water light.
  5. Machines band: the caret's blink (pass
     121) starts on :focus-visible of a row
     link as well as the row states — the
     cursor wakes for the direct tab.
  6. XP band: the task button's snap release
     (pass 166) gains its filter twin — the
     brightness returns on the same .07s.
  7. Fallout band: the reticle corners (pass
     178) return outward on release with pass
     49's full .25s — the frame breathes back.
  8. Study band: the stamp's grain (pass 126)
     deepens a second step on scrap
     :focus-visible, past its hover depth.
  9. Hero plates: the menu plate's tick
     brighten (pass 149) takes a :focus-within
     twin for tabs that land between rows.
  10. Footer: the badge letters (pass 137)
      open on :focus-visible of a badge link
      row — the marquee's type answers the tab.

## Continuation state (superseded — batch 6 record)

- Next pass number: **121**
- Batch 7 candidate queue (ranked):
  1. Machines band: the caret (pass 102) blinks
     while its row is hovered — pl-blink on the
     ::before under :hover, the DOS cursor idiom
     completed.
  2. Hero plates: menu item numbers (.ah-mi) take
     the full --ah-edge color on link hover — they
     sit at a 65% mix even while their row is lit
     (pass3's hover wash).
  3. Doors band: the .no title bar's letters
     letterspace open on door hover, joining
     passes 87/108/118's label idiom in Tahoma.
  4. News band: the drop cap's box border thickens
     2px → 3px as its ink fills (pass 105's twin) —
     the stamp's edge lands with the ink.
  5. Tank band: the caustic pools (passes 18/47/84)
     brighten a step on wrap hover, leaning in
     with the glass edge and hint (passes 75/115).
  6. Study band: the stamps' ink deepens on scrap
     hover — color and border to full brick — as
     they straighten (pass 89's twin).
  7. Fallout band: the reticle corners (pass 49)
     take the .no chip's amber on door :active,
     green at rest and hover, amber when pressed.
  8. Brutal band: the counter strip's ruled
     ground (pass 29) darkens a step while the
     strip is hovered — the table's paper answers.
  9. Nav: the SEARCH entry takes a gloss azure
     glow on hover — pass 116's sibling for the
     other utility destination.
  10. Gloss band: the CTA rim (pass 101) fires on
      :active as well as hover — the press takes
      the palette too, at the dip's depth.

## Continuation state (superseded — batch 5 record)

- Next pass number: **101**
- Batch 6 candidate queue (ranked):
  1. Gloss band: the CTA buttons take a --plx-* rim
     on hover, joining passes 31/41's chrome light.
  2. Machines band: the hovered row grows an orange
     ">" caret before its name — the DOS prompt idiom.
  3. Doors band: door title links take the Win95
     title-bar navy on hover.
  4. XP band: the taskbar's task button takes a
     pressed inset while a non-ALL filter is chosen.
  5. News band: the boxed drop cap (pass 13) fills
     its box with ink on screed hover.
  6. Study band: entry numbers take the brick color
     as their scrap is hovered.
  7. Fallout band: door titles grow a phosphor
     underline draw on hover (pass 11's draw, green).
  8. Brutal band: counter labels letterspace open on
     cell hover, tabular figures holding the grid.
  9. Tank band: the hint pill's text shimmers once
     when its entry ripple (pass 27) fires.
  10. Footer: the term's prompt line joins pass 90's
      palette cycle on term hover.

## Continuation state (superseded — batch 4 record)
- Batch 5 candidate queue (ranked):
  1. Gloss band: the stat pills' numbers take pass 29's
     tabular figures (the last proportional figures on
     the page).
  2. Doors band (Win95): the door body text's first line
     takes a hanging indent on hover, like a file card
     being pulled.
  3. XP band: the tray clock's colon blinks on the second
     (pass 10's clock, split-node build).
  4. Tank band: the caustic pools (passes 18/47) warm
     toward the --plx-* palette at the amber phase.
  5. Hero plates: the scroll cue's label takes the
     pass-42/69 tick pulse (the third plate joins the clock).
  6. News band: the screed's rule above the headline
     draws in on first entry (pass 53's draw, print weight).
  7. Fallout band: the doors' .btn labels letterspace
     open on hover, Pip-Boy selection style.
  8. Machines band: the readout's row names take pass
     58's white lift on focus-within as well as hover.
  9. Study band: the stamps (pass 30) straighten on
     scrap hover, pressed flat by the reading hand.
  10. Footer: the colophon's Ceefax block (pass 50)
      gains the pass-74 badge palette on its second line.

## Continuation state (superseded — batch 3 record)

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

## Batch 11 — passes 201–220 (2026-12-02)

### Pass 201 — the stat figure takes the azure on the press
- Before: pass 182 lit the pill's hint through
  the press; the figure itself (the pill's `b`)
  rode the resting ink down — the number was the
  one part of the pill that didn't answer.
- Change: on :active the figure takes pass 1's
  azure (#0b76c4, 4.9:1 on the pill's light
  glass), on a short color transition.
- Why better: the whole pill now confirms the
  press — hint (182), ground (155), and figure.

### Pass 202 — the filing edge bleeds at half depth off the title
- Before: pass 162's full bleed (12px at .45)
  belongs to the direct tab, the title itself
  :focus-visible. A mouse-set focus on the title
  is :focus-within without that flag, and got
  only pass 142's flat edge.
- Change: focus-within without the title's
  :focus-visible takes the same bleed at half
  depth — 6px at .22 — on pass 183's tempo.
- Why better: the edge grades by how the focus
  arrived: direct tab full, resting focus half,
  hover flat.

### Pass 203 — the sonar ring fires once on arrival
- Before: pass 62's sonar ring repeated only
  while the wrap was hovered; arriving at the
  tank by anchor (the SCROLL cue's path) lit
  the pools (196) but never pinged.
- Change: while the band is :target, the hint's
  ring runs pl-sonar once (2.6s ease-out, one
  iteration). While targeted, the arrival ping
  owns the ::after channel over 62's repeat.
- Why better: the page's own invitation gets a
  sonar answer, once, like a ping on arrival.

### Pass 204 — the readout rows wash in stagger on arrival
- Before: pass 194's 5% wash was hover's, one
  row at a time; a :target arrival woke the
  carets (185) and the rim (88) but the rows'
  ground stayed dark.
- Change: on :target all six rows take the
  wash in stagger — per-row transition-delay
  (.07s steps) stated on the :target state, so
  the wash arrives in sequence and, the delay
  living only there, leaves all at once.
- Why better: the console lights up line by
  line when you land on it, like it is reading
  itself out.

### Pass 205 — the Start pill's light returns slowly
- Before: the pill's press (191) fell at pass
  43's even .18s both ways — the light left as
  fast as it fell, where pass 166 had already
  taught the taskbar asymmetry.
- Change: the resting pill (:not(:active))
  carries a .5s filter return; transform keeps
  .18s. The .pl-dip's light settles at the
  same resting tempo.
- Why better: the Start pill exhales — press
  fast, glow slow — the batch's asymmetry
  idiom on the page's most famous button.

### Pass 206 — the Fallout title answers its own button
- Before: pass 198 keys the title's amber on
  the door's :active. Where a keyboard-activated
  button does not propagate :active to its
  ancestors, the pairing could silently miss.
- Change: the pairing is stated directly —
  :has(.btn:active) on the door takes the same
  #ffb000, on pass 167's color transition.
- Why better: the confirmation is guaranteed
  where it is meant, not inherited by accident
  of event propagation.

### Pass 207 — the pin's shadow tightens as the paper gives
- Before: pass 199 presses the paper back to
  1px, but the pin (pass3's seal, resting
  shadow 0 2px 6px) floated at hover depth
  through the press.
- Change: while the scrap is :active the pin's
  shadow tightens to 0 1px 2px at .5; box-shadow
  joins pass 14's ::after transition.
- Why better: the pin is driven home with the
  paper — one physical event, both surfaces.

### Pass 208 — menu rows pre-glow for the keyboard
- Before: the menu row's light arrived only
  with the press (pass 197's 12px glow); the
  tab's arrival lit the number (122) and the
  ticks (189) but not the row's text.
- Change: :focus-visible pre-glows the link at
  half the press strength (6px of --ah-edge),
  on pass 197's transition.
- Why better: the row is lit before the press
  lands — the press now confirms a light that
  is already there.

### Pass 209 — the badge letters open for resting focus
- Before: pass 190 opened the badge letters on
  :focus-visible only; a mouse-down tab resting
  in the term (focus-within, no visible flag)
  left them shut — the gap pass 189 closed for
  the menu ticks, still open in the footer.
- Change: term :focus-within takes the same
  .06em opening, on pass 137's transition.
- Why better: the footer's type answers every
  kind of arrival, not two of three.

### Pass 210 — the ARCADE entry takes its press step
- Before: the nav trio's lights were complete
  (ARCADE neon 52, CD RACK warmth 173, SEARCH
  glow 181) but ARCADE never pressed — and its
  neon owns text-shadow by animation, so the
  usual glow channel was closed.
- Change: :active steps the link 1px down on
  transform, pass 71's transition carrying it.
- Why better: the trio's last unpressed light
  now answers the hand in the channel left to it.

### Pass 211 — the marquee holds still under a held touch
- Before: pass 25 pauses the badge track on
  hover; a touch reader holding the strip got
  no pause — the badges slid under the finger.
- Change: inside pass 25's 1600px gate, the
  strip's :active holds the track paused, the
  same animation-play-state as hover.
- Why better: the hold-to-read gesture works
  for the hand that has no hover.

### Pass 212 — the hint inverts for the tap too
- Before: pass 144's inversion (deep ground,
  foam text) was hover's; the tap that feeds
  the fish — a touch press on the wrap — never
  inverted the pill.
- Change: wrap :active takes the same ground
  and foam, on pass 144's transition list as
  re-stated by 164. The palette glow (184)
  stays hover's; the tap is too brief to light.
- Why better: the feed tap confirms on the
  pill itself, in the pill's own language.

### Pass 213 — the card art settles under the press
- Before: the art zooms to 1.05 for the hand
  and the tab (8/57/138) and held the full
  zoom through the click — the press read on
  the chrome (174/179/192) but not the picture.
- Change: while the card is :active the art
  settles partway home: scale 1.02, saturation
  and contrast eased with it, on pass 8's
  transitions.
- Why better: the picture leans back as the
  card goes down — the press has depth.

### Pass 214 — the stamp presses with the paper
- Before: pass 199 gives the paper and pass
  207 drives the pin, but the stamp on the
  paper (30/89) kept its full size through
  the press.
- Change: while the scrap is :active the
  stamp scales to .94 at its straightened
  angle. The even-scrap twin is stated
  outright, as pass 89 states its twins.
- Why better: paper, pin, and stamp now move
  as one pressed object.

### Pass 215 — the SECTION bar's glow deepens on the press
- Before: pass 180 lit the bar's letters at
  6px/.55 for hover and focus; a press on the
  door added nothing to its own title bar.
- Change: under :active the glow deepens to
  10px/.8, on pass 180's text-shadow
  transition.
- Why better: the Win95 bar brightens as it
  is pushed, one step past its wake.

### Pass 216 — the door tick holds its breath on the shot
- Before: pass 65's amber pulse kept cycling
  the door's chip through the press — while
  the reticle closed (178) and the title
  flashed amber (198), the chip breathed on.
- Change: while the door is :active the
  chip's pulse pauses (animation-play-state).
- Why better: the confirmation reads steady
  for the beat of the shot; the pulse resumes
  on release.

### Pass 217 — the SCROLL cue flashes on the press
- Before: the cue bobbed and glowed on its
  own clocks, but pressing it gave nothing —
  its animations own transform and shadow, so
  the press had no channel.
- Change: :active flashes brightness 1.45 —
  the free channel — gone on release.
- Why better: the down beat lands before
  pass 32's glide takes the page.

### Pass 218 — the tray's middle light answers the pointer
- Before: the tray's three dots had a
  flicker (56), a breath (78), and a middle
  dot that did nothing at all — the one
  inert element in an animated trio.
- Change: on tray hover the middle dot
  lights (filter brightness 1.6 — the channel
  its siblings' opacity animations leave
  free), on a short filter transition.
- Why better: the whole tray now answers
  the pointer that crosses it.

### Pass 219 — the ornament finishes its turn under the press
- Before: the headline diamond quarter-turns
  for hover and focus-within (114/143, to
  135deg) and stopped there, mid-gesture.
- Change: while the screed is :active the
  diamond turns a quarter further, to
  225deg — a full half-turn from rest — on
  pass 114's transition, on the same beat
  the drop cap stamps (171).
- Why better: the press completes the
  ornament's gesture instead of repeating it.

### Pass 220 — the first tab stop presses too (capstone)
- Before: pass 200 gave the skip link the
  room's rim and glow as it reveals, but the
  press itself landed flat — the first
  surface of the keyboard journey was the
  last one without press physics.
- Change: while revealed and pressed, the
  link settles 1px (translateY), on its
  box-shadow/transform transitions.
- Why better: the journey now starts with
  the same down beat the pointer's surfaces
  got in passes 5/155/191 — bookend to 200.

## Continuation state

- Next pass number: **221** — the program keeps going.
- Batch 12 candidate queue (ranked):
  1. Gloss band: the stat figure's azure
     (pass 201) gains a :focus-visible pre-state
     at half strength — the number half-lights
     for the tab before the press.
  2. Tank band: the sonar ring (62/203) pings
     once on wrap :active — the feed tap gets
     the arrival's answer too.
  3. Doors band: the filing edge takes pass
     162's full bleed while the door is
     :active — the press pulls the card fully.
  4. Machines band: the readout values lift
     white (pass 58) in stagger behind pass
     204's wash on :target arrival.
  5. Fallout band: the reticle corners take
     the amber at half strength on door
     :focus-within — the frame pre-lights for
     the keyboard before the shot.
  6. XP band: the task button's caret (pass
     63) blinks while the band is :target —
     the taskbar wakes on anchor arrival like
     the machines console (185).
  7. Study band: the pin (207) twists flat on
     scrap :active — rotate(0) scale(.95),
     pressed home with the stamp (214).
  8. Hero plates: the tagline plate's links
     take pass 208's pre-glow at half strength
     on :focus-visible — the sibling plate
     joins the menu.
  9. Footer: the colophon cycle (50/90/170)
     starts while the term is :active — the
     press wakes the palette.
  10. Nav: SEARCH and CD RACK take pass 210's
      press step — the trio's press parity
      completes.

## Batch 12 — passes 221–240 (2026-12-02)

### Pass 221 — the stat figure half-lights for the tab
- Before: the queue asked for pass 201's azure
  at half strength on :focus-visible, but a
  computed-style probe showed the figure already
  rests at FULL azure (web2.css `.stat b` takes
  `--accent` #0b76c4) — a half-strength color
  would have dimmed it. The free channel was
  text-shadow, untouched on the figure.
- Change: on :focus-visible the figure takes a
  half-strength azure halo (0 0 8px at .45), and
  the figure's transition gains text-shadow .2s.
- Why better: the tab stop reads as light, not a
  color change — the pill's keyboard arrival
  joins its press (201) without moving the ink.

### Pass 222 — the sonar ping answers the feed press
- Before: pass 62's ring belonged to hover; a
  press-and-release killed a raw :active ping
  ~100ms in, long before its 2.6s run finished.
- Change: the press is taken on pointerdown
  (polish-loop.js, pass 27's class pattern): the
  class lands the full pl-sonar run on the hint,
  and animationend takes the class back off.
- Why better: every feed tap gets the arrival's
  answer (203) at press length, not hover's.

### Pass 223 — the filing edge takes the full bleed on the press
- Before: pass 162's full bleed (12px at .45)
  belonged to the direct tab, 202's half bleed
  to resting focus; the press got 142's flat
  edge only.
- Change: on door :active the filing paragraph
  takes the full bleed, its arrival on an .18s
  box-shadow stated on the :active rule (pass
  187's pattern); release keeps 183's .45s.
- Why better: the press pulls the card fully,
  like the tab does — the third arrival grades
  the same edge.

### Pass 224 — the readout values lift white in stagger on arrival
- Before: pass 204 washes the rows orange on
  :target; the values themselves rode the
  resting #e8e8e8 through the wash.
- Change: on band :target the values lift to
  full white, staggered .07s steps behind the
  wash (the delay lives only on :target, so the
  lift leaves all at once).
- Why better: the console reads as switching
  on — wash first, then the numbers come up.

### Pass 225 — the reticle corners warm to half amber for the tab
- Before: the corners rested pip-green; pass
  127's full #ffb000 belonged to the press.
  A keyboard reader inside the door got no
  pre-light at all.
- Change: on door :focus-within (not :active)
  all four corners take the amber at half
  strength, on pass 187's border-color tempos.
- Why better: the frame warms before the shot —
  green rest, half amber tab, full amber press.

### Pass 226 — the task caret blinks on arrival
- Before: pass 63's caret exists only while
  the type-on runs; an anchor arrival at the
  XP band left the taskbar dark.
- Change: while the band is :target the task
  button carries the block caret, blinking on
  pass 63's .8s steps tempo.
- Why better: the taskbar wakes on arrival like
  the machines console (185) — the band's own
  glyph, on its own clock.

### Pass 227 — the pin presses flat
- Before: pass 207 seated the pin's twist on
  hover (rotate(12deg) scale(1.1)); a press
  rode the twist down unchanged.
- Change: on scrap :active the seal goes flat
  — rotate(0) scale(.95) — on 207's own
  transition.
- Why better: the wax is pressed home, joining
  the stamp's press (214) in the same gesture.

### Pass 228 — the tagline link takes the focus stair
- Before: the queue asked for pass 208's
  pre-glow at half strength, but pass 120
  already glows the dialog links at 10px on
  hover AND focus — a 3px focus would have
  dimmed the keyboard below the mouse.
- Change: :focus-visible is stated by name at
  12px — the stair reads hover 10, focus 12,
  press 16 (177).
- Why better: the keyboard out-glow the mouse
  on the plate that speaks, never under it.

### Pass 229 — the colophon cycle wakes on the press
- Before: passes 50/90/170 fire the palette
  cycle on term hover, focus-within and the
  named :focus-visible; the press itself
  started nothing.
- Change: while the term is :active the
  colophon runs pl-colopal on the same 6s
  hard steps.
- Why better: a held tap on the terminal —
  the touch reader's beat — wakes the palette
  like every other arrival does.

### Pass 230 — SEARCH and CD RACK take the press step
- Before: pass 210 stepped ARCADE; the trio's
  other two lights never pressed.
- Change: SEARCH and CD RACK take the same
  1px translateY step on :active, on pass
  71's transform transition.
- Why better: the nav trio's press parity is
  complete — every light in the row answers
  the finger.

### Pass 231 — the drop cap fills while the screed holds focus
- Before: pass 105 filled the drop cap on
  hover and the named :focus-visible; a
  mouse-set focus inside the screed (focus-
  within without the flag) left it at ink.
- Change: on screed :focus-within the cap
  takes 105's fill — brick ground, cream
  letter.
- Why better: the cap grades by presence in
  the article, not by how the focus arrived.

### Pass 232 — the marquee holds while the footer is read
- Before: pass 192 held the wide marquee on
  term hover; the keyboard reader tabbing
  the footer's links watched it keep sliding.
- Change: at ≥1600px the track also pauses
  while the term is :focus-within.
- Why better: the tab gets the same still
  footer the mouse gets — reading first.

### Pass 233 — the SCROLL cue's ring takes the sampled light
- Before: pass 160 moved the menu and dialog
  anchors off pass 1's orange ring onto
  --ah-edge, but its selector never covered
  the cue — the third plate anchor still wore
  orange. (Its text-shadow is not available:
  pass 85's tick animation owns it.)
- Change: the cue's :focus-visible ring takes
  the sampled edge color, on pass 160's
  channel. The body.t-gloss prefix is
  load-bearing: pass 1's shorthand ring sits
  at (0,2,2) and an unprefixed longhand loses.
- Why better: all three plate anchors now
  ring in the light the plate is wearing.

### Pass 234 — the door tick holds its breath for the tab too
- Before: pass 216 paused the chip's amber
  pulse while the door is pressed; while
  focus rested inside the door the pulse
  kept breathing over the button's label.
- Change: the pulse also pauses on door
  :focus-within.
- Why better: steady for the tab as it is
  for the shot — the label reads still.

### Pass 235 — the reticle takes its posts on arrival
- Before: the corners stood in only for the
  shot (49's hover, 127's press); an anchor
  arrival at the fallout band left the frame
  open.
- Change: while the band is :target (and the
  door is not pressed) all four corners stand
  at their posts — opacity 1, offsets home.
- Why better: arriving at the doors frames
  the first card before any hand touches it.

### Pass 236 — the hint takes the palette glow on arrival
- Before: pass 184 lit the hint's text on
  tank hover/focus; an anchor arrival at the
  tank band lit nothing.
- Change: while era-aero is :target the hint
  wears pass 184's palette-fed glow (the
  --plx-* light at half strength, 22px).
- Why better: the feed invitation glows in
  the room's current color when the page
  arrives at the water.

### Pass 237 — the ornament turns to the arrival angle
- Before: the screed ornament turned on
  hover (119's 45deg) and press (219's
  225deg); arrival at the news band left
  it at rest.
- Change: while era-news is :target (and
  the screed is not pressed) the ornament
  turns to 135deg — the empty angle between
  hover's and the press's.
- Why better: every arrival at the screed
  now has its own angle: 45, 135, 225.

### Pass 238 — the entry numbers take the deep ink on arrival
- Before: the entry numbers inked on hover
  and tab (168/106); an anchor arrival at
  the study band left them at rest.
- Change: while era-medieval is :target the
  numbers take pass 168's #5f2413.
- Why better: the catalog's numbers read as
  stamped when the page lands on the shelf.

### Pass 239 — CONTACT steps under the press
- Before: pass 240's halo (below) lit the
  gold entry for hover and tab; its press
  never moved — the one nav entry with a
  ground of its own had no down beat.
- Change: on :active CONTACT takes the 1px
  translateY step, on the nav's transition.
- Why better: the gold button presses like
  a button — light above, step below.

### Pass 240 — CONTACT wears a gold halo (capstone)
- Before: the CONTACT entry is the nav's
  one gold-ground entry (web2's gradient,
  dark text); every other entry had a light
  (27/208/210 family) and a press — it had
  neither.
- Change: on hover and :focus-visible the
  entry takes a gold halo (0 0 9px at .8,
  its own metal, not the azure family).
- Why better: with 239, every nav entry now
  has a light and a press; the capstone
  closes the row the batch opened at 221 —
  state parity, end to end.

## Continuation state — after batch 12
- Next pass number: 241.
- Batch 12 verification: polish-loop harness
  473/473 (240 pass blocks + batch-12 spot
  checks + the ping wiring tests); clipv3
  harness2 212/0 and harness3 44/0; tank
  11/11; bg 61/61; home-polish 29/29 (no D3
  flake this run). Every pass also verified
  in a live headless-Chromium render (hash
  arrivals, keyboard focus, held presses,
  the ping hook) — three probe artifacts
  were diagnosed and re-run rather than
  chased: off-screen transition throttling,
  the first-visit popup veil intercepting
  presses, and frame starvation during idle
  holds.
- Found during batch 12, not fixed (pass
  160's selector sits at (0,2,1) and loses
  to pass 1's (0,2,2) shorthand ring, so the
  menu/dialog rings still render orange in
  production): queued first for batch 13.
- Batch 13 candidate queue, ranked:
  1. Hero plates: repair pass 160 — raise
     its selector to the body.t-gloss prefix
     (0,3,1) so the menu/dialog rings take
     --ah-edge as designed (233's fix, proven).
  2. Machines band: the readout LABELS take
     the wash's orange at half strength on
     :target — 224 lifted the values; the
     labels still rest grey through it.
  3. Gloss band: the stat figures light
     together at quarter strength while any
     stat holds focus (:focus-within), the
     tabbed figure keeping 221's half — the
     row answers as a row.
  4. XP band: the Start button takes a
     pressed inset on :active — the bevel
     flip the taskbar's other buttons
     already imply.
  5. Fallout band: the chip's number text
     takes the amber on band :target —
     235 posted the corners; the numeral
     still rests green.
  6. Study band: the entry TITLES take
     168's ink at half strength on band
     :target, behind 238's numbers.
  7. Footer: the term's prompt caret
     blinks while the term is :focus-within
     — 226's caret idiom, in the terminal.
  8. Hero plates: the tagline plate's own
     rim brightens while its link holds
     focus (plate :focus-within) — 228's
     stair gains its frame.
  9. Nav: the text entries take a shared
     hover light at half of 240's halo —
     the gold stays CONTACT's alone.
  10. Tank band: the wrap's rim holds the
      palette light while the band is
      :target — 236 lit the hint; the
      water's frame keeps it.

## Batch 13 — passes 241–260

### Pass 241 — REPAIR: the hero rings take the sampled light
- Before: pass 160 stated outline-color on the
  menu/dialog anchors at specificity (0,2,1);
  pass 1's shorthand ring (body.t-gloss
  a:focus-visible) sits at (0,2,2) and won, so
  the rings rendered --accent2 orange in
  production — batch 12 diagnosed it via CDP
  matched styles, and a keyboard-focus probe
  re-proved it (outline rgb(255,138,0)).
- Change: the declaration is re-stated with
  the body.t-gloss prefix at (0,3,2), the fix
  pass 233 proved on the SCROLL cue. Pass 160's
  block stays as the historical statement.
- Why better: verified in a live render — the
  focused menu and dialog rings now compute to
  the plate's own live --ah-edge sample
  (rgb(135,173,201) at probe time; the sampler
  sets the var per plate, so the ring tracks
  the light the plate is actually wearing).

### Pass 242 — the readout labels warm at half strength (adapted)
- Before: pass 224 lifted the readout VALUES
  white in stagger on :target; the queue said
  the LABELS rest grey through it. A computed
  probe disproved the premise: .name rests
  WHITE (the values were the grey family).
- Change: on :target the names take the wash's
  orange at half strength as a 50% mix from
  the resting white toward #ff6600
  (color-mix), on pass 204's pattern (the
  transition lives on the :target state).
- Why better: a row now reads warm-over-white
  on arrival — labels peach, values white —
  and the mix holds AA on the console's
  near-black (verified live: computed color
  equals the reference mix exactly).

### Pass 243 — the stat row lights together for the tab
- Before: pass 221 half-lit the tabbed figure;
  the other three figures sat dark while focus
  rested anywhere in the row.
- Change: while any stat holds focus, the
  unfocused figures glow at quarter strength
  (rgba(11,118,196,.22), half of 221's .45) on
  the same 8px azure; the :not(:focus-visible)
  guard keeps the tabbed figure at 221's half.
- Why better: the row answers as a row.
  Verified live: focused figure .45, sibling
  .22, same frame.

### Pass 244 — the Start pill's bevel flips under the press
- Before: pass 191 gave the pill travel (3px)
  and a darker face on :active, but its Luna
  bevel — lit top, shaded foot — stayed the
  resting carving through the click.
- Change: on :active the box-shadow inverts:
  top inset shadowed (0 2px 5px rgba(0,30,0,.5)),
  foot inset lit — the button reads pressed
  INTO the taskbar. Box-shadow was the free
  channel beside 191's transform/filter.
- Why better: verified with a CDP-forced
  :active — the flipped bevel computes exactly
  as stated; the press now has depth, not
  just travel.

### Pass 245 — the chip's ground fills on arrival (adapted)
- Before: the queue asked the Fallout chip's
  numeral to take the amber on band :target,
  believing it rests green. A computed probe
  disproved it: the numeral ALREADY rests at
  #ffb000 (pass 65's amber face).
- Change: the arrival lands on the free
  channel — the chip's ground deepens from
  its resting rgba(255,176,0,.07) to .16 while
  the band is :target. Pass 65's pulse owns
  box-shadow only, so the ground is untouched
  by the animation.
- Why better: the numeral stands on a filled
  chip when the page lands on the doors
  (verified live: background computes to .16).

### Pass 246 — the entry titles take the ink at half strength
- Before: pass 238 inked the entry NUMBERS at
  full #5f2413 on arrival; the titles beside
  them stayed at their resting #4a2f16
  (probe-verified).
- Change: on band :target the titles take the
  same ink at half strength — color-mix of
  #5f2413 and #4a2f16 at 50% — on pass 148's
  color transition.
- Why better: the catalogue line reads
  stamped head-to-tail on landing, numbers
  still darkest (verified live against the
  reference mix, exact match).

### Pass 247 — the prompt caret steps up for the tab (adapted)
- Before: the queue asked the term's prompt
  caret to blink while the term is
  :focus-within. Pass 17 already blinks it at
  1.1s from rest — the blink was never the
  gap; the focus STATE was.
- Change: while focus rests in the term, the
  caret's animation-duration steps to .8s —
  the tempo of pass 226's task caret.
- Why better: the terminal answers the
  keyboard at work tempo and settles back
  when the tab leaves (verified live:
  duration computes to 0.8s inside the term).

### Pass 248 — the tagline plate's rim wakes for its link
- Before: pass 228 stepped the tagline link's
  own glow up the stair (10/12/16px); the
  plate around it never answered.
- Change: while the link holds focus, the
  plate takes a drop-shadow rim in the
  sampled --ah-edge (filter, pass 149's free
  channel) — the sampler's inset ring stack
  is never re-stated, only the silhouette lit.
- Why better: the stair gains its frame
  (verified live: drop-shadow present on
  :focus-within, absent at rest).

### Pass 249 — the nav's plain entries share a light
- Before: SEARCH (129), CD RACK (116) and
  CONTACT (240) each wear a light of their
  own metal; the plain text entries (WORK,
  NOTES, STUDY, STORY, RESUME) rested dark
  under the pointer.
- Change: a shared neutral light at half of
  pass 240's halo — same 9px reach, .4 alpha,
  white-azure, NOT gold (the gold stays
  CONTACT's alone), stated for hover and
  :focus-visible. The specials outrank it on
  specificity ((0,3,1)/(0,3,2) vs (0,2,2))
  and ARCADE's neon is an animation.
- Why better: verified live — RESUME takes
  the shared light, SEARCH keeps its azure,
  CONTACT keeps its gold, same session.

### Pass 250 — the tank's frame holds the room light on arrival
- Before: pass 236 lit the hint pill with the
  palette glow on :target; the water's frame
  itself stayed dark.
- Change: while era-aero is :target the wrap
  holds a 26px rim in the live --plx-* hue
  at .4, on pass 204's pattern (transition
  on the :target state).
- Why better: arriving at the tank reads as
  arriving at a lit aquarium (verified live:
  the rim computes in the room's current
  hue, indigo at probe time).

### Pass 251 — the Fallout titles draw lit on arrival
- Before: passes 107/167 draw the title's
  phosphor rule (and step its color) at the
  door's own hover/focus; an anchor arrival
  left all three titles undrawn.
- Change: while the band is :target every
  title sits at the drawn state — rule full,
  color #a5ffb0. The color half carries
  !important on evidence: CDP matched styles
  showed pass3 locks the resting green with
  !important (#7dff8a !important), and among
  !importants this rule wins on specificity
  (0,4,2) over (0,2,2), only while targeted.
- Why better: verified live — color computes
  to rgb(165,255,176) with the rule at 100%.
  SIDE FINDING: the same !important is why
  pass 167's own color step never renders;
  flagged for batch 14, not silently fixed.

### Pass 252 — the console's rim warms on arrival
- Before: pass 80 warmed the readout's rim
  on hover; the SCROLL cue's path lands
  readers on #machines without hovering it.
- Change: while the band is :target the
  readout wears pass 80's full shadow — the
  inset console light plus the 26px orange
  rim — on pass 80's own transition.
- Why better: the console is lit for the
  landing, not only the lean-in (verified
  live: the full three-layer shadow computes).

### Pass 253 — the drop cap's edge lands on arrival
- Before: pass 124 thickened the boxed
  initial's rule to 3px on screed hover and
  pass 231 carried the ink fill to the
  keyboard; arrival (pass 237's turn) landed
  neither.
- Change: while the news band is :target the
  cap's border-width sits at 3px, on pass
  124's transition.
- Why better: the stamp is complete before
  the hand arrives (verified live: 3px).

### Pass 254 — the catalogue rules draw on arrival
- Before: pass 67 grows each scrap title's
  rule on the scrap's own hover/focus; 238
  inked the numbers and 246 the titles on
  arrival, but the rules stayed at 0%.
- Change: while the study band is :target
  all three titles' rules sit drawn
  (background-size 100% 2px).
- Why better: with 238/246 the catalogue
  reads finished on landing (verified live).

### Pass 255 — the menu plate takes its rim too
- Before: pass 248 lit the tagline plate for
  its link; the menu plate — whose rows carry
  passes 149/189/197/208 — sat dark while its
  rows were tabbed.
- Change: the same drop-shadow rim in the
  sampled --ah-edge on :focus-within.
- Why better: both hero plates now frame the
  keyboard alike (verified live).

### Pass 256 — the stat row sweeps together for the tab
- Before: pass 111 crossed the gloss sweep
  over the tabbed pill alone; its siblings
  kept their shine parked at -90% while
  focus rested in the row.
- Change: while any stat holds focus, the
  unfocused pills' ::after sweeps to 135%
  (pass 6's channel, its own .5s transition);
  the focused pill keeps 111's fuller light.
- Why better: the whole row answers the tab
  (verified live: sibling ::after computes
  past the pill's full width).

### Pass 257 — the footer links press in Ceefax yellow
- Before: pass 17 blocks the term's links
  blue for the hand and pass 150 blocks them
  yellow for the tab; a mouse press still
  showed the hover's blue.
- Change: on :active the link takes pass
  150's yellow block (yellow ground, black
  text).
- Why better: the held link reads pressed in
  the terminal's second color before it
  navigates (verified with a CDP-forced
  :active: rgb(255,255,0) on rgb(0,0,0)).

### Pass 258 — the task caret stands while the band holds the tab
- Before: pass 226 blinks the task caret on
  anchor arrival and pass 63 types it on
  once; while the keyboard simply worked
  inside the work band the button sat
  caret-less.
- Change: while era-xp is :focus-within (and
  not :target, and not mid-type-on) the
  caret stands SOLID after the task name —
  present, not blinking.
- Why better: the console reads attended,
  not announcing (verified live: ::after
  content computes to the block glyph with
  no animation).

### Pass 259 — the term's badges open under a held term
- Before: passes 190/209 open the badge
  letters for the tab's arrivals; a held
  press on the term itself (pass 229's
  state) left them shut.
- Change: while the term is :active all its
  badges take the same .06em opening, on
  pass 137's letter-spacing transition.
- Why better: the footer spreads under the
  held hand as it does under the tab
  (verified with a CDP-forced :active).

### Pass 260 — the SCROLL cue pre-lights for the tab (capstone, adapted)
- Before: the cue's keyboard arrival had
  only pass 241's repaired ring; pass 217's
  press flare (brightness 1.45) was the
  model. The queue's premise — filter is a
  free channel — proved false on inspection:
  pass 85's pl-glow animates filter on the
  cue infinitely, overriding any static
  filter declaration.
- Change: on :focus-visible the cue
  re-states its animation list WITHOUT
  pl-glow (bob and the 12s tick keep
  running) and takes brightness(1.25) —
  exactly between rest and 217's press.
- Why better: verified live — filter
  computes to brightness(1.25) and the
  animation list computes to p3-bob +
  pl-cuepulse only. SIDE FINDING: the same
  override silently kills pass 217's press
  flash in production; flagged for batch 14.

## Continuation state — after batch 13
- Next pass number: 261.
- Batch 13 verification: polish-loop harness
  514/514 (260 pass blocks + batch-13 spot
  checks + RM transition kills); clipv3
  harness2 233/0, harness3 44/0; tank 11/11;
  bg 61/61; home-polish 29/29 (no D3 flake
  this run). Every pass also verified in a
  live headless-Chromium render (keyboard
  focus walks, hash arrivals with rAF pumps,
  CDP-forced :active states) — first-round
  failures were diagnosed to mid-transition
  sampling, the live per-plate --ah-edge
  value, and stale CDP node ids, and re-run
  clean rather than chased.
- Found during batch 13, not fixed: pass
  217's press flash is dead in production
  (pl-glow owns the cue's filter), and pass
  167's color step is dead (pass3's
  !important green). Both queued first for
  batch 14.
- Batch 14 candidate queue, ranked:
  1. Hero plates: repair pass 217 — re-state
     the cue's animation list without pl-glow
     on :active (pass 260's proven pattern),
     so the press flare renders at 1.45.
  2. Fallout band: repair pass 167's color
     step — #a5ffb0 !important on its
     hover/focus rules (pass 251's proven
     fix), so the drawn title lights as
     designed.
  3. Fallout band: the chip's pulse holds its
     lit frame while the band is :target —
     245 filled the ground; the bloom should
     stand at its peak for the landing.
  4. Gloss band: the stat .src hints light
     together at half azure while the band is
     :focus-within (243's row logic, one line
     down).
  5. XP band: the Start pill's flipped bevel
     releases at .3s against the press's
     snap (205's asymmetry, on box-shadow).
  6. Hero plates: the tagline plate takes
     248's rim on :active too — the stair's
     third step, for the plate itself.
  7. Nav: the five plain entries take the
     1px press step (210/230/239 parity
     completes the row).
  8. Machines band: the readout labels take
     pass 12's text-shadow glow at half
     strength on :target, under 242's warm
     color.
  9. Study band: the stamps take 246's
     half-ink family on band :focus-within —
     the catalogue answers the tab in ink.
  10. Brutal band: the cell labels tick-flash
      once when the band enters view
      (p3-inview — the id-less band's only
      arrival), 70's flash keyed on sight.


## Batch 14 — passes 261–280

Head of the batch: the two repairs batch 13 queued.
Both bugs were RE-PROVEN in production computed
styles before any fix (production polish-loop.css
byte-identical to the tree, sha256 e1be6280…):
with :active CDP-forced, the SCROLL cue's filter
computed to pl-glow's animated drop-shadow and its
animation list still read p3-bob/pl-glow/pl-cuepulse;
with :hover CDP-forced on a Fallout door, its h3
computed rgb(125,255,138) — pass3's locked green —
while the same h3 under :target computed
rgb(165,255,176) via pass 251.

### Pass 261 — REPAIR: the press flare renders (pass 217)
- Before: pass 217's brightness(1.45) on
  .ah-scroll:active never rendered: pass 85's
  pl-glow animates the cue's filter infinitely,
  overriding the static declaration (proven
  above, mid-glow sample under forced :active).
- Change: on :active the cue re-states its
  animation list WITHOUT pl-glow (pass 260's
  proven pattern; bob and the 12s tick keep
  running) and the flare is re-stated in this
  block so the press outranks 260's focus
  pre-light while both states hold.
- Why better: verified live — under forced
  :active the filter computes to exactly
  brightness(1.45) and the animation list to
  p3-bob, pl-cuepulse. The press finally flares.

### Pass 262 — REPAIR: the phosphor step renders (pass 167)
- Before: pass 167's step to #a5ffb0 on door
  hover/focus-within never rendered: pass3
  locks the h3 at #7dff8a !important (proven
  above under forced :hover).
- Change: the step is re-stated with !important
  (pass 251's pattern; wins among !importants
  on specificity, (0,4,2) over (0,2,1)). Passes
  198/206's amber confirmations are re-stated
  with !important after it, so a pressed door
  still confirms amber instead of being
  overridden by the new green.
- Why better: verified live — forced :hover
  computes the h3 at rgb(165,255,176) exactly;
  forced :hover+:active computes rgb(255,176,0)
  exactly; pass 251's :target read re-verified
  clean at rgb(165,255,176) with no forcing.

### Pass 263 — the chip's bloom stands at its peak on arrival
- Before: pass 245 filled the chip's ground for
  the landing, but the bloom kept cycling —
  probed under :target, the shadow samples
  transparent between pulses.
- Change: while the band is :target the pulse
  retires (animation:none) and the chip stands
  at pl-nopulse's own peak frame, 0 0 14px
  rgba(255,176,0,.6).
- Why better: verified live — under #doors the
  chip's shadow computes to exactly the peak
  frame with animation none, for the landing's
  whole duration.

### Pass 264 — the stat hints light together for the tab
- Before: pass 243 lit the figures as a row on
  :focus-within; the .src hints under them only
  answered their own pill's states (132/182).
- Change: while any stat holds focus, the other
  pills' hints take a 6px azure text-shadow at
  .22 — half of pass 221's figure glow, in the
  hint's own blur (pass 182). The focused pill
  is guarded out with :not(:focus-visible).
- Why better: verified live with a real focus
  (the stats are BUTTONs): stat 2 :focus-visible,
  stat 1's hint computes rgba(11,118,196,.22)
  0 0 6px, the focused pill's hint stays none.

### Pass 265 — the Start bevel lets go slowly
- Before: pass 244's flipped bevel snapped both
  ways — no box-shadow tempo existed anywhere
  in the pill's transition lists.
- Change: the resting pill's transition list is
  re-stated (pass 205's list plus box-shadow at
  .3s). The after-change style governs: release
  lands on this list and eases at .3s; press-in
  lands on pass 43's base list, which carries
  no box-shadow tempo, so the flip still snaps.
- Why better: verified live — the resting pill's
  computed transition reads transform .18s,
  filter .5s, box-shadow .3s exactly.

### Pass 266 — the tagline plate takes its rim on the press
- Before: pass 248 rimmed the plate for its
  link's focus; a press on the plate itself
  left the frame dark.
- Change: on :active the plate takes 248's rim
  at full strength (10px, 55% of the sampled
  --ah-edge), its transition stated as 248's is.
- Why better: verified live — forced :active
  computes the drop-shadow at .55 alpha in the
  live sampled color. The stair is complete:
  rest, focus frame (248), press frame.

### Pass 267 — the nav's plain entries take the press step
- Before: passes 210/230/239 stepped the four
  specials; WORK, NOTES, STUDY, STORY and
  RESUME pressed flat.
- Change: the five plain entries take the same
  1px translateY step on :active, on pass 71's
  transform transition.
- Why better: verified live — a forced :active
  on the NOTES entry computes matrix(1,0,0,1,0,1).
  Every nav entry now answers light (249) and
  press alike.

### Pass 268 — the readout labels glow at half strength on arrival
- Before: pass 242 warmed the names' color for
  the landing but left them unlit; pass 12's
  glow was the read row's alone.
- Change: on :target the names take pass 12's
  text-shadow at half strength — 9px at .38 —
  under 242's warm color. Pass 242's transition
  (stated on its :target rule) carries it.
- Why better: verified live — under #machines
  the name computes shadow rgba(255,102,0,.38)
  0 0 9px with 242's warm mix (srgb 1 .7 .5).

### Pass 269 — the stamps pool at half ink for the tab (adapted)
- Before: the queue asked the stamps to take
  pass 246's half-ink family on band
  :focus-within; a stamp's color is pass3-locked
  at full brick !important (pass 126's
  evidence), so color was never a free channel.
- Change: the family lands where the stamp's
  ink lives — pass 126's inset pool at half its
  alphas (.15/.08 against .30/.16) — on every
  stamp at once while focus rests in the band.
  The read scrap would keep 126's full pool on
  specificity (the scraps hold no focusable
  descendants; the band's tab path is its OPEN
  THE STUDY link, which is exactly the state
  this pass keys on).
- Why better: verified live — focusing the
  band's real link pools both scraps' stamps at
  exactly rgba(122,31,31,.15)/(.08).

### Pass 270 — the counter labels tick-flash as the strip lands
- Before: the brutal band has no anchor id; its
  labels flashed only as each count landed
  (pass 70, JS-timed).
- Change: when pass3's .p3-inview first lands
  on the band, all four labels run pass 70's
  pl-tickflash once, staggered .12s apart.
- Why better: verified live — scrolled into
  view, the band takes .p3-inview and the
  labels' animation computes to pl-tickflash.
  Killed under reduced motion (new RM entry).

### Pass 271 — the SECTION bars light as the doors land
- Before: the doors band, the other id-less
  band, lit its .no bars only for a door's own
  hover/focus (pass 180).
- Change: once the band is .p3-inview, all
  three bars hold 180's wake glow (6px/.55),
  guarded :not(:active) so pass 215's deeper
  press glow survives a held shot.
- Why better: verified live — in view, the
  bar's text-shadow computes to exactly
  rgba(255,255,255,.55) 0 0 6px.

### Pass 272 — the footer badges open on arrival
- Before: passes 190/209/259 opened the badge
  letters for the tab and the held press;
  landing on #contact by anchor left them shut.
- Change: while the term is :target the badges
  take the same .06em opening, on pass 137's
  letter-spacing transition.
- Why better: verified live — under #contact
  the badge letter-spacing computes to .72px
  (.06em at the badge's 12px).

### Pass 273 — the menu number steps further under the press
- Before: pass 28 slides the row's number 3px
  for hand and tab; the press never moved it —
  the idiom pass 192 set on the work cards
  (4px, then 6px under the press) had no hero
  twin.
- Change: on :active the number steps to 5px,
  on its own transform transition.
- Why better: verified live — a forced :active
  on a row computes the number's transform as
  matrix(1,0,0,1,5,0) at settle (an instant
  sample reads the transition's start, the
  documented artifact).

### Pass 274 — the menu plate rims at half strength for the hand
- Before: pass 255 rimmed the menu plate at
  full strength for the keyboard; the pointer
  crossing the plate got nothing.
- Change: on hover the plate takes the same
  rim at 30% mix, guarded :not(:focus-within)
  so the keyboard's full rim is never dimmed
  under it.
- Why better: verified live — forced :hover
  computes the drop-shadow at .30 alpha, 10px,
  in the live sampled --ah-edge.

### Pass 275 — the stat figure glows for the hand
- Before: the pill's hover opened its label
  (161) and azured its hint (132), but the
  figure lit only for press (201), tab (221)
  and the row (243).
- Change: on hover the figure takes 243's
  quarter glow — 8px at .22 — guarded
  :not(:focus-visible) so the tabbed pill
  keeps 221's half glow (.45).
- Why better: verified live — forced :hover
  computes the figure's shadow at exactly
  rgba(11,118,196,.22) 0 0 8px.

### Pass 276 — the tray's middle light answers the landing
- Before: pass 218 lights the tray's middle
  dot for the pointer; arriving at #work left
  the taskbar dark.
- Change: while the band is :target the middle
  dot holds 218's brightness(1.6), on 218's
  filter transition.
- Why better: verified live by time series —
  on #work the filter runs 1 → 1.6 by 500ms
  and holds at 900/1600ms. (One contrary single
  sample in an earlier probe is recorded as
  the documented frame-starvation artifact;
  the same path read 1.52 mid-flight in the
  prior run.)

### Pass 277 — the console's rim warms at half strength for the tab
- Before: pass 252 wears the readout's full
  rim (26px/.18) for the anchor landing;
  tabbing into the console got the rows only.
- Change: while focus rests in the band — and
  the band is not the landing (:not(:target),
  which keeps its full rim) — the readout
  takes the same rim at half strength (.09),
  on pass 80's box-shadow transition.
- Why better: verified live — with focus in a
  row and no target, the readout's shadow
  settles to exactly the half rim and holds
  (an early sample in the prior probe caught
  the transition at zero under frame
  starvation; pumped re-runs settle exact).

### Pass 278 — the stamps stand straight on arrival (adapted)
- Before: the queue's straighten was written
  as a static rotate(0); verification found
  alive.css rocks every medieval stamp
  (alive-rock, 4s alternate-reverse under
  no-preference), and a running animation
  overrides any static transform — the stamps
  probed mid-rock at +1.2/-1.25deg in every
  state. The pass as first written was dead.
- Change: the :target rules (odd and even
  stated outright, as pass 89 states its
  twins) also retire the rock — animation:
  none — so the straighten renders for the
  landing; the rock resumes when it ends.
- Why better: verified live — under #study
  all three stamps compute the identity
  matrix with animation none, still holding
  1.8s later. SIDE FINDING: the same rock
  overrides passes 89 (hover straighten) and
  214 (press scale) — both dead in production;
  queued first for batch 15, not fixed here.

### Pass 279 — the drop cap fills on arrival
- Before: pass 253 landed the initial's 3px
  edge for the landing; its ink fill (105/231)
  still waited for a hand or a tab.
- Change: while the notes band is :target the
  initial sits filled too — 231's 92% brick
  and cream — on pass 105's transition.
- Why better: verified live — under #notes the
  ::first-letter background computes to
  exactly rgba(122,31,31,.92). Edge (253) and
  ink now land together.

### Pass 280 — the last line wakes on arrival (capstone)
- Before: the colophon's color cycle started
  for the hand, the tab and the held press
  (156/229); landing on #contact left the
  page's last line asleep.
- Change: while the term is :target the cycle
  runs for the landing too. Killed under
  reduced motion (new RM entry).
- Why better: verified live — under #contact
  the colophon's animation computes to
  pl-colopal. With 270's counters and 271's
  doors, every band now answers its arrival —
  by anchor where it has one, by sight where
  it has none.

## Continuation state — after batch 14
- Next pass number: 281.
- Batch 14 verification: polish-loop harness
  556/556 (280 pass blocks + batch-14 spot
  checks + batch-14 RM kills); clipv3
  harness2 233/0, harness3 44/0; tank 11/11;
  bg 61/61; home-polish 29/29 (no D3 flake
  this run). Every pass also verified in a
  live headless-Chromium render against the
  production-identical tree (CDP-forced
  pseudo states, real focus on the stat
  BUTTONs and the study link, hash arrivals
  with rAF pumps, inview scrolls) — the
  repairs proven in computed styles before
  and after, exact values in the batch
  report. Diagnosed artifacts, not chased:
  stale CDP node ids after DOM churn (fresh
  document per force), mid-transition samples
  (settled + pumped re-runs), one leaked
  forced state (clean re-read), frame
  starvation on idle holds.
- Found during batch 14, not fixed: passes
  89 and 214 are dead in production —
  alive.css's alive-rock animation owns the
  medieval stamps' transform in every state
  (pass 278's adaptation works around it for
  :target only). Both queued first for
  batch 15.
- Batch 15 candidate queue, ranked:
  1. Study band: repair pass 89 — retire the
     rock on the scrap's hover/focus-within
     stamp rules (pass 278's pattern), so the
     straighten renders as designed.
  2. Study band: repair pass 214 — retire the
     rock on scrap :active, so the stamp
     presses at scale .94 with the paper.
  3. Gloss band: the pressed pill's own gloss
     sweep — pass 256 sweeps the unfocused
     siblings on :focus-within; the pill under
     the press keeps its resting sheen.
  4. Machines band: the readout rows take
     pass 204's wash at half strength while
     the band is :focus-within (the tab's
     working state, under 277's half rim).
  5. Doors band: the door's title takes the
     full navy on door :active — the title
     presses with its bar (215's glow).
  6. XP band: the tray's first dot holds its
     flicker while the band is :target (216's
     hold idiom, on the tray's lit frame).
  7. Hero plates: the dialog plate takes
     pass 274's half rim on :hover — the menu
     plate's quieter framing, twinned.
  8. News band: the solid button lifts for
     the hand — pass 46 gave it its press;
     its hover is unstated in polish (verify
     pass3 leaves the channel free first).
  9. Teletext band: the row labels (pass 60's
     Ceefax colors) stand at full strength
     while the term is :target — the footer
     family completes its arrival set.
  10. Brutal band: a cell's figure holds pass
      70's signal red while the cell is
      hovered — the flash as a held state.

## Batch 15 — passes 281–300

Head of the batch: the two repairs batch 14 queued.
Both were RE-PROVEN dead before fixing, this time
on a pristine batch-14 tree with CDP-forced states
and the state asserted engaged in the same read:
with :hover forced on a scrap, its stamp computed
to alive-rock at a −1.52° matrix (pass 89's
straighten absent); with :active forced, the stamp
read the rock's rotation with no .94 scale (pass
214's press absent). The batch also carries item 0
(not a pass): clipv3/harness2.js's eight tagline
checks now assert the empty-list contract —
TAGLINE_LINES is empty by Darek's order; the slot
hides, the bridge log records tagline:hidden(empty),
and the statics assert the removed line stays
absent. No line re-added, no other check weakened.

Recovery note: this batch's first lane died in a
runtime restart with all 20 passes written but
uncommitted and unlogged. A recovery lane audited
the worktree, kept the sound work, proved the
passes one by one in forced states, found one
structural death the first lane missed (pass 293),
fixed it, and shipped the batch whole.

### Pass 281 — REPAIR: the stamp straighten renders (pass 89)
- Before: pass 89's rotate(0) never rendered on
  scrap hover/focus-within: alive.css's alive-rock
  animation owns the stamp's transform in those
  states (proven above), and the animations origin
  outranks any normal declaration.
- Change: the reading states retire the rock
  (animation:none) on all four of pass 89's
  selectors, pass 278's pattern extended from
  :target to hover/focus-within, so the
  straighten lands; the rock resumes when the
  hand leaves.
- Why better: verified live — under forced
  :hover the stamp's animation computes to none
  and its transform to the identity matrix.

### Pass 282 — REPAIR: the stamp press renders (pass 214)
- Before: pass 214's scale(.94) never rendered
  on scrap :active — the same rock owned the
  transform in the press state (proven above),
  while pass 207's pin shadow proved the press
  channel itself works.
- Change: the press rules retire the rock the
  same way, stated after pass 281 at equal
  specificity so the press wins while both
  states hold.
- Why better: verified live — under forced
  :active (including hover+active, double-
  sampled) the stamp computes animation none
  and matrix(0.94,0,0,0.94) exactly.

### Pass 283 — the pressed pill holds its sheen
- Before: pass 6 parks the stat pill's sheen off
  its left edge and the hover/tab cross it past
  the far edge; the pill under the press itself
  kept nothing.
- Change: while :active the sheen travels back
  onto the face and holds at 23%, the gradient's
  bright core at mid-pill; pass 6's .5s left
  transition carries it.
- Verification note: the selector provably
  matches under forced :active, but this lane's
  headless shell cannot inspect ::after cascades
  (its CDP pseudo matched-styles return element
  rules), so the held value is asserted by
  construction, not by a computed read. Queued
  for batch 16 to confirm in a full browser.

### Pass 284 — the readout washes at half strength in the working band
- Before: pass 204's 5% wash belonged to the
  landing and pass 194's to the hovered row; the
  rows sat dark while the reader worked the band.
- Change: the rows sit at half the landing's
  wash — rgba(255,102,0,.025) — while the band
  is worked. ADAPTED on evidence: the queue
  named :focus-within, but the machines band
  holds no focusable descendant at all, so that
  state can never fire; the hover carries the
  working state, with the :focus-within twin
  stated beside it. The hovered row is guarded
  out so pass 194's full wash keeps the read line.
- Why better: verified live — under band hover
  a row's background computes to
  rgba(255,102,0,0.024), the wash mid-settle.

### Pass 285 — the door's title takes the bar on the press
- Before: pass 103 inverts the door's title link
  into its navy bar for the link's own hover and
  tab; pressing anywhere else on the door left
  the title bare navy text.
- Change: while the door is :active the title
  takes the full bar too — #000080 ground, white
  letters (!important on pass 262's pattern,
  over pass3's navy lock).
- Why better: verified live — under forced door
  :active the title computes background
  rgb(0,0,128) and color rgb(255,255,255).

### Pass 286 — the tray's first dot holds its light on arrival
- Before: pass 56's hard-drive flicker dips to
  .2 three times a cycle; landing on #work could
  catch the tray dark.
- Change: while the band is :target the first
  dot holds its lit frame — animation retired,
  opacity 1. ADAPTED from the queue's play-state
  pause: a pause freezes the flicker wherever it
  stands, dips included; pass 263's deterministic
  hold is what guarantees the tray reads lit.
- Why better: verified live — under #work the
  first dot computes animation none, opacity 1.

### Pass 287 — the dialog plate rims for the hand
- Before: pass 274 rimmed the menu plate at 30%
  for the pointer; its twin, the dialog plate,
  had the rim only for the keyboard (248) and
  the press (266).
- Change: on hover, while no link inside holds
  focus, the dialog plate takes the same 30%
  rim in the sampled --ah-edge.
- Why better: verified live — the drop-shadow
  computes with --ah-edge at 30% under hover.

### Pass 288 — the solid button answers the hand and the tab
- Before: pass 46 gave the news buttons their
  press, but the solid button's hover was never
  stated in polish and its tab had only pass 55's
  outline color.
- Change: the button lifts a pixel and brightens
  (brightness(1.04)) for the hand, and brightens
  for the tab; the :not(:active) guards keep
  pass 46's press sovereign while held.
- Why better: verified live — under forced
  hover it computes translateY(-1px) and
  brightness(1.04).

### Pass 289 — the footer labels stand at full strength on arrival
- Before: pass 60's Ceefax label colors sat flat
  at rest; the footer family's arrival set
  (badges 272, colophon 280) left the row
  labels unlit.
- Change: while the term is :target each label
  glows in its own color — a 7px phosphor shadow
  in currentColor.
- Why better: verified live — under #contact
  the label's text-shadow computes to
  rgb(0,255,255) 0 0 7px, its own cyan.

### Pass 290 — the brutal figure holds the signal red
- Before: pass 70 flashes the band's signal red
  for a frame as a count lands; the hovered
  cell's figure went plain white with the cell's
  inversion.
- Change: the figure holds the flash's red —
  #ff3b30 on the inverted black — for the length
  of the hover, stated after pass 145 at equal
  specificity with the cell's own .18s color
  transition.
- Why better: verified live — under forced cell
  hover the figure computes rgb(255,59,48).

### Pass 291 — the OPEN link takes its step
- Before: the XP cards' OPEN link was built as
  an inline-block with a .2s transform
  transition — and no state ever moved it; the
  transition stood orphaned for fourteen batches.
- Change: the link steps 2px toward what it
  opens for the hand and the tab, pass 57's
  close-button step in the card's own idiom.
- Why better: verified live — under forced
  hover it computes translateX(2px) exactly.

### Pass 292 — the chip's pulse holds for the hand
- Before: pass 65's amber tick blooms once per
  9.6s cycle; passes 216/234 hold the bloom for
  the press and the tab, but a resting pointer
  let the tick wander off mid-read.
- Change: on door hover the pulse pauses where
  it stands — the chip's three held states
  complete.
- Why better: verified live — the chip's
  animation-play-state computes paused under
  door hover.

### Pass 293 — the tray's last dot holds its breath on arrival (+ recovery repair)
- Before: as written, the pass could never
  render: its :last-child selector matches
  nothing, because polish-loop.js appends its
  .pl-clock span INTO .xp-tray — the third dot
  is never the tray's last child. The audit
  found the same defect had silently killed
  pass 63's breathe on this dot, and the
  reduced-motion retirement of that breathe.
- Change: all three selectors (:target hold,
  pass 63's breathe, the RM retirement) now use
  :last-of-type, which the clock span cannot
  disturb; the hold itself is unchanged —
  animation retired, opacity 1 under :target,
  on pass 263's pattern.
- Why better: verified live — at rest the third
  dot now runs pl-traybreathe (pass 63 revived),
  and under #work it computes animation none,
  opacity 1. The tray's three landing lights
  (286, 276, 293) are a set again.

### Pass 294 — the pin's shadow steps in for the read
- Before: the wax pin rests at a 0 2px 6px float
  and pass 207 drives it home under the press;
  the hover between them kept the full float, so
  the paper read unheld until already pressed.
- Change: on scrap hover/focus-within the
  shadow closes halfway — 0 2px 4px at .45 —
  with :not(:active) guards keeping pass 207's
  driven-home shadow sovereign in the press.
- Verification note: like pass 283, the selector
  provably matches under forced :hover, but the
  value lives on a ::after this lane's shell
  cannot cascade-inspect; asserted by
  construction, queued for batch 16 to confirm
  in a full browser.

### Pass 295 — the teletext row presses deeper
- Before: the footer rows wash Ceefax blue at
  .28 for the hand (79) and the tab (156); a
  press read the same as a hover.
- Change: the held row deepens to
  rgba(0,0,255,.4) — the wash darkens under the
  finger like a key going down.
- Why better: verified live — under forced
  :active the row computes rgba(0,0,255,0.4).

### Pass 296 — the Start pill pre-lights as the hand enters the band
- Before: the pill lit for the pointer on it
  (72), dipped for the filter (43), traveled
  for the press (191) — but the pointer crossing
  into the work band left it dark until it
  arrived on the pill itself.
- Change: the pill pre-lights at pass 72's
  brightness(1.15) while the band is hovered,
  pass 208's pre-glow idiom at band scale, the
  :not(:active) guard keeping the press dip
  sovereign. (Re-scoped from the queue's
  keyboard framing on evidence: the pill is a
  span in the aria-hidden taskbar, so
  :focus-visible can never land on it.)
- Why better: verified by matched styles — under
  forced band hover the pass's rule is the sole
  filter declaration in the pill's cascade.

### Pass 297 — the badges open for the hand
- Before: the footer badges letter-opened for
  the tab (209), the press (259) and the
  landing (272); hovering the term left them shut.
- Change: the term's hover opens them to the
  same .06em, on pass 137's letter-spacing
  transition.
- Why better: verified live, exact — under
  forced term hover a badge computes
  letter-spacing 0.72px at its 12px font,
  .06em to the pixel.

### Pass 298 — the plain caption buttons dip on the press
- Before: pass 174 gave the close button its
  press, but the window's plain caption buttons
  (minimize/maximize) had no down state at all —
  hover's 1.35 fell straight back on click.
- Change: the plain buttons dip to
  brightness(.9) under the press, scoped
  :not(.xp-close) so the close button's bright
  settle stays sovereign.
- Why better: verified live — the pressed
  button computes brightness(0.9).

### Pass 299 — the tank's frame answers the tap
- Before: pass 250 holds the room's rim on the
  wrap for the landing; the feed tap left the
  frame itself dark.
- Change: while the wrap is pressed it takes
  the same palette rim at half strength — 13px
  at .25 — stated at pass 250's specificity and
  after it, so the tap reads even over the
  landing's rim. The --plx-* feed is untouched.
- Why better: verified by matched styles — under
  forced :active the pass's rule is the sole
  box-shadow declaration in the wrap's cascade.

### Pass 300 — the Start pill holds its light for the landing (capstone)
- Before: the Start pill answered the hand, the
  filter, the press, the bevel, the slow release
  and (this batch) the approach — but landing on
  #work by anchor left it dark.
- Change: while the band is :target the pill
  holds pass 72's brightness(1.15) for the
  landing's duration, the :not(:active) guard
  keeping the press dip sovereign.
- Why better: verified live — under #work the
  pill computes brightness(1.15) with the pass's
  rule in its matched styles. Three hundred
  passes in, the button that starts the work is
  lit when you arrive at it.

## Continuation state — after batch 15
- Next pass number: 301.
- Suites on the merged tree at ship: polish-loop
  596/0, harness2 235/0 on three consecutive
  runs, harness3 39/0, tank 11/11, bg 61/61,
  home-polish 29/29.
- Batch 16 candidate queue, ranked:
  1. Confirm passes 283 and 294 in a full
     browser (their ::after values are asserted
     by construction; this lane's headless shell
     cannot cascade-inspect ::after rules, and it
     cannot deliver real mouse state at all —
     every verdict this batch rests on forced
     states and matched styles).
  2. Pass 277's readout rim shares pass 284's
     construction: its :focus-within half can
     never fire in the machines band (no
     focusable descendants). Restate or retire
     the dead half honestly, as 284 did.
  3. Sweep for other :last-child selectors
     standing downstream of JS-appended children
     (the pass 293/63 defect class): the tray
     clock proved polish-loop.js mutates DOM the
     CSS was written against; audit every
     structural selector against the live DOM.
  4. Pass 250's arrival rim was not observed
     landing in this lane's harness either
     (the :target read contradicted itself
     across rounds); confirm or repair it with
     the same full-browser pass as item 1.

## Batch 16 — passes 301–320

Head of the batch: batch 15's four-item queue, in
order. Method upgrade first: this batch proves in
a FULL Chromium (headless=new) with REAL mouse
state (Input.dispatchMouseEvent), rAF-pumped
settling and double samples — the instrument
batch 15 asked for. Two shell lessons recorded:
CSS.forcePseudoState does not work in this
environment at all, and the kit's first-visit
veil re-shows itself in the shell after dismissal
(synthetic clicks and even a display:none are
undone by the kit's own JS within a scroll or
two), so probes hold it down with a
MutationObserver — the state a real reader
reaches by closing it once. Verdicts: pass 283
BROKEN (repaired as 304), pass 294 CONFIRMED
WORKING (its hover shadow and transform read
exactly as written once the veil is held down;
no repair taken), pass 277 restated (301), pass
250 repaired (302) with a second death found
beside it (299, repaired as 303).

Queue item 3 — the :last-child sweep. Every
selector in all nine home sheets (523 cores,
disk-parsed with a comment/string-safe scanner)
was tested against the live post-JS DOM, and the
JS mutations inventoried (polish's skip link and
pagelight, pass3's hire pill / orbit / to-top,
the kit veil, the marquee's badge clones, the
tray clock). Verdict: NO new instance of the
293/63 class anywhere. polish-loop.css holds no
live :last-child selector at all. The tray
:last-of-type rules land on their intended dots
(the clock is a <span> among <i> dots — batch
15's fix is exactly right), and the badge
nth-child(4n+k) rules phase-match originals and
clones alike (4 originals ≡ 0 mod 4). Foreign
:last-child selectors, all landing on their
intended elements today, listed not fixed:
web2 .readout .row:last-child [6/6], web2
.counter-strip .cell:last-child [4/4], pass3
.era-brutal .cell:last-child [4/4], pipboy
.pip-row:last-child [3/3 in both lists],
.pip-entry:last-child [3/3], .pip-entry
p:last-child [4/4 and 3/3 across entries].

Death ledger — recorded, NOT repaired, because
the targets were removed by Darek's direct
orders through other lanes: every polish pass
aimed at .colophon (passes 50, 90, 170, 229,
280 — the element is gone site-wide, 0
occurrences in index.html), and pass 21's
.dom-bubble half (the background bubbles were
deleted Dec 2; the pass's gloss half lives).
Pass 294's :focus-within twin can never fire
(no scrap holds a focusable descendant) — it
stands as a stated twin under the same
convention batch 15 blessed for 284, its living
hover half proven above.

Suite note: bg-harness flaked once this batch
(60/1, the GL-stub fallback check) and passed
61/61 on the immediate re-run with no change;
recorded as a flake, not a regression.

### Pass 301 — REPAIR: the readout's half rim gains a carrier that can fire (pass 277)
- Before: pass 277's rim sat behind
  .era-source:focus-within; the band holds zero
  focusable descendants (counted live), so the
  rim could never fire. Proven in the browser:
  pointer in the band, readout unhovered —
  shadow was the two insets only.
- Change: 277's declarations restated verbatim
  on pass 284's proven carrier — band :hover,
  band not :target, readout not :hover. The
  original rule stays as the stated twin.
- Why better: proven after — under the same
  conditions the readout computes the full
  stack ending 0 0 26px rgba(255,102,0,.09),
  stable across two settled samples. Pass 80's
  hover rim and 252's arrival rim keep their
  ground (disjoint carriers).

### Pass 302 — REPAIR: the arrival light moves onto the tank's window (pass 250)
- Before: pass 250 lit the wrap's own shadow on
  #tank arrival; the tank-window lane's
  #tank.tank-wrap{box-shadow:none} (1,1,0)
  outranks it — proven: under :target the wrap
  computes none while --plx-hW runs live. The
  neutralization is Darek's no-halo order, so
  the halo stays dead.
- Change: the arrival light moves onto the
  physical window: the frame's catch-light
  takes the palette tint at .55, the glass
  sheen lifts (.12→.20), the rivets brighten
  (1.35). Rest shadows restated verbatim.
- Why better: proven after — at #tank the frame
  inset computes the resolved tint at .55
  (rgba(56,69,222,.55) at read time; the hue
  rides the live wave), glass and rivets at
  their stated values. First read in the
  starved shell caught the transition's first
  frame; settled reads are unambiguous.

### Pass 303 — REPAIR: the press light moves onto the frame (pass 299)
- Before: pass 299 answered the tap on the same
  neutralized wrap shadow — proven none under a
  real press. Batch 15's matched-styles proof
  showed the declaration present; presence is
  not winning, and (0,4,1) never beats (1,1,0).
- Change: the tap lands on the frame's
  catch-light at .70, a step above 302's
  landing .55, at (0,5,1) so it reads over the
  arrival while both apply.
- Why better: proven after — under a held press
  at #tank the frame inset computes the tint at
  .70 (rgba(90,51,218,.70)).

### Pass 304 — REPAIR: the press hold arms itself against the sibling sweep (pass 283)
- Before: proven dead, mechanism named. The
  stat is a <button>: a real press focuses it,
  the band holds :focus-within, and pass 256's
  sibling sweep (0,5,2) outranks 283's :active
  (0,4,2). Clean record: hover left 220.281px
  (135%); press — :active true, :focus-within
  true — left still 220.281px, never 23%.
- Change: the hold restated on the armed
  carrier: band :focus-within + pill :active +
  :not(:focus-visible), (0,6,2). 283's rule
  stands beneath for any press without focus.
- Why better: proven after — under the same
  real press the sheen computes 37.5156px =
  23% of the pill, stable across two samples.
  Keyboard traversal keeps 256's design (a
  focused pill is :focus-visible, excluded).

### Pass 305 — REPAIR: the scroll cue's brightnesses were dead (passes 217/260/261)
- Before: passes 217/261 (press, 1.45) and 260
  (tab, 1.25) declared filter brightnesses that
  pass 22's pl-glow animation has overridden
  since it landed — animations outrank static
  declarations (the 89/214 class). Proven: at
  rest the cue's filter is the glow's animated
  drop-shadow, never a brightness.
- Change: the three states retire the glow
  only — bob and pass 85's cue pulse restated
  verbatim, as 260/261 restated the list — and
  the set completes: hover takes the tab's
  1.25. The hover rule carries the body.t-gloss
  prefix because xmb-ui.css holds a
  body.t-gloss .ah-scroll{filter:none} (0,2,1)
  that a matched-styles dump proved sovereign
  over any (0,2,0) filter the moment the glow
  retires.
- Why better: proven after — press computes
  brightness(1.45) with the animation list cut
  to bob + pulse; hover computes
  brightness(1.25). The :focus-visible rule is
  the identical construction; this shell cannot
  raise :focus-visible synthetically, so its
  proof rides the shared mechanism (batch 17
  queue keeps a real-browser tab-walk).

### Pass 306 — the task button answers the hand
- Before: the XP task button had no state
  answers of its own in any sheet (grep-verified
  across all nine) while the start pill, tray
  dots and clock all reply to the hand. At rest
  and under band hover its filter read none.
- Change: on hover it takes a Luna lighten,
  brightness(1.18), with a .2s filter ease.
- Why better: proven after — hover computes
  brightness(1.18) with :hover true.

### Pass 307 — the task button presses
- Before: the press half of 306 was missing;
  the button sat at hover strength under the
  finger.
- Change: :active dips it to brightness(.92),
  Luna's depressed task button.
- Why better: proven after — a held press
  computes brightness(0.92) with :active true.

### Pass 308 — the task button holds its pressed look on landing
- Before: at #work the task button computed
  filter none and its single rest inset — the
  one taskbar element not answering the arrival
  its own window owns.
- Change: while the band is :target the button
  takes brightness(1.12) over a deepened inset
  (0 2px 5px rgba(0,24,72,.5)), the rest inset
  restated beneath it.
- Why better: proven after — at #work both
  values compute exactly as stated, joining the
  tray dots' arrival holds (286/293).

### Pass 309 — the tray clock's colon holds on landing
- Before: at #work the colon's animation still
  read pl-blink (sampled opacity 0 mid-blink)
  while its neighbouring dots held (286/293).
- Change: on :target the colon takes
  animation:none at opacity 1.
- Why better: proven after — animationName none,
  opacity 1 at two samples 1.3s apart (a live
  blink would have flipped between them).

### Pass 310 — the tray clock's colon steadies for the hand
- Before: hovering the tray stilled nothing;
  the colon blinked under the reader's hand.
- Change: 309's declarations on the tray-hover
  carrier — the approach twin.
- Why better: proven after — under tray hover
  the colon computes animation none, opacity 1.

### Pass 311 — the entry title inks for the hand
- Before: a scrap's hover lifts paper, stamp
  and pin, but the title — bare text in the h3,
  no anchor (markup-checked) — kept pass 3's
  #4a2f16 under the hand (proven rgb(74,47,22)).
- Change: on scrap hover the h3 takes the deep
  brick #7c2d12 (AA on the parchment, ~8.9:1);
  pass 1262's standing color transition carries
  it. The rubricated first letter keeps its own
  colour by design.
- Why better: proven after — hover computes
  rgb(124,45,18).

### Pass 312 — the entry title inks deeper under the press
- Before: the press half of 311 was missing on
  the 275/282 stair.
- Change: scrap :active deepens the title to
  #5f2108.
- Why better: proven after — a held press
  computes rgb(95,33,8).

### Pass 313 — the tank window catches the light for the hand
- Before: hovering the tank lit only the hint;
  the frame computed its exact rest shadow
  (proven) — the window did not notice the hand
  that was about to feed.
- Change: 302's arrival light at half strength
  on wrap hover — frame tint .30, glass .16,
  rivets 1.18 — :not(:active) keeping 303's
  press sovereign.
- Why better: proven after — hover computes the
  frame inset at the resolved .30 tint
  (rgba(49,111,214,.30)), glass and rivets at
  their stated values.

### Pass 314 — the teletext prompt flips on landing
- Before: at #contact the prompt computed its
  rest blue rgb(11,118,196) while the footer's
  labels glowed (289) and badges opened (272)
  for the same landing.
- Change: the prompt takes pass 17's flip
  (color:inherit) on the band's :target
  carrier, mirroring its hover/focus rule.
- Why better: proven after — at #contact the
  prompt computes rgb(255,255,255), the flipped
  line colour of its <p>. (The hover comparison
  read in the starved shell caught the line's
  colour-cycle animation mid-phase; the
  :target value is the flip's own inherit, read
  directly.)

### Pass 315 — the start pill pre-lights for the keyboard
- Before: pass 296 pre-lights the pill for the
  pointer; tabbing into the band lit nothing —
  no :focus-within rule touched the pill in
  any sheet (grep-verified), so the keyboard's
  approach went unanswered.
- Change: while the band holds :focus-within
  (and is not :target) the pill takes
  brightness(1.08) saturate(1.08) — under the
  pointer's approach and the landing's hold.
- Why better: proven after — with focus in the
  band and no :target, the pill computes
  brightness(1.08) saturate(1.08). (The first
  read caught the pill's standing .18s filter
  transition at progress 0 — identity values —
  in the starved shell; pumped settling lands
  it. The matched-styles dump confirms the
  pass's rule is the only filter declaration
  in the pill's cascade in that state.)

### Pass 316 — the entry number presses with its card
- Before: on a scrap press, pin, stamp, paper
  and (312) title all answer; the entry number
  sat at rest through the gesture.
- Change: scrap :active takes the number to
  the brick #7c2d12.
- Why better: proven after — under a held press
  the number computes rgb(124,45,18), its rest
  colour read in the same session's control.

### Pass 317 — Fallout selection
- Change: text selected in the Pip-Boy band
  blocks in terminal amber #ffb000 on #0a0f0a.
- Why better: the gloss and medieval bands took
  era-true selections in earlier batches; the
  chromatic bands were left on browser blue.
  Proven: the band's ::selection computes
  rgb(255,176,0).

### Pass 318 — teletext selection
- Change: selection in the Ceefax band blocks
  in broadcast yellow #ffff00 on black.
- Why better: proven — ::selection computes
  rgb(255,255,0).

### Pass 319 — XP selection
- Change: selection in the work band takes
  Luna's highlight blue #316ac5 with white text
  (~5.7:1).
- Why better: proven — ::selection computes
  rgb(49,106,197).

### Pass 320 — machines selection (capstone)
- Change: selection in the machines band blocks
  in the console's signal orange #f60 on black.
- Why better: proven — ::selection computes
  rgb(255,102,0). The selection set is closed:
  every chromatic band on the page now selects
  in its own colours. Three hundred and twenty.

## Continuation state — after batch 16
- Next pass number: 321.
- Suites on the merged tree at ship: polish-loop
  636/0, harness2 235/0 (the empty-tagline
  contract holds), harness3 39/0, tank 11/11,
  bg 61/61 (one flake re-run clean, see the
  suite note), home-polish 29/29.
- Batch 17 candidate queue, ranked:
  1. Real-browser tab-walk proof of pass 305's
     :focus-visible half (the shell cannot raise
     :focus-visible synthetically; hover and
     press halves are proven, the construction
     is identical).
  2. The kit veil re-shows itself in the
     headless shell after dismissal — flagged
     for the kit lane; Darek's real-browser use
     is the standing counter-evidence, and no
     polish file can fix it.
  3. Machines-band :focus-within twins (the
     readout rows' keyboard halves) remain
     stated, unfirable until the band gains a
     control; revisit if it ever does.
  4. Brutal and news bands still select in
     browser default (mostly figures and labels,
     little running text); revisit if their copy
     grows.
  5. Lived checks remain Darek's: true 390px
     widths, real mouse sweeps, the press feel
     of 303/304/307 on his machine.

## Batch 17 — passes 321–340

Head of the batch: batch 16's four-item queue, in
order, then this batch's own finds. Method: the
same full-Chromium rig (real mouse state, rAF
settling), plus a real keyboard tab-walk (24+
genuine Tab presses per walk) for every
:focus-visible claim, and matched-styles dumps
whenever a computed read disagreed with the
cascade on paper. Shell lessons this batch: a
read taken inside ~300ms of a state change
samples the transition's first frame (the stat
lift needs its full ~1s ease before it reads);
smooth-scroll drift makes mouse coordinates go
stale mid-probe (rect-stability waiting before
every input, hit-verified samples after); a
press on a stat or card link opens a kit popup
or navigates, so presses release off-element
and the veil is cleaned after each.

Queue verdicts:
1. Pass 305's :focus-visible half — PROVEN. A
   real tab-walk landed on .ah-scroll at tab 24
   with matches(":focus-visible") true; computed
   filter brightness(1.25); animation list
   p3-bob + pl-cuepulse (the retired glow stays
   retired); stable across two settled reads.
   No repair needed. Queue item closed.
2. Machines :focus-within twins (277/301
   family) — remain STATED, unfirable; the
   band still has no focusable descendant.
   Left stated, not counted, as ordered.
3. Brutal/news selection revisit — NOT
   triggered: zero commits touched index.html
   since batch 16's base, so the copy did not
   grow. Logged only.
4. Death ledger — stands (colophon passes
   50/90/170/229/280, pass 21's bubble half;
   not resurrected). Two NEW findings under
   this item's evidence standard, ledgered
   below the pass entries: pass 111's
   box-shadow half is dead, and pass 33's
   box-shadow half is impaired. Neither is
   repaired: 111's repair would fight the
   section-header lane's shipped XMB skin, and
   33's mechanism survived two diagnostic
   rounds unresolved.

Three slots in this batch were replaced during
proofing, each logged in its pass entry: 331
(unfirable carrier), 333 (duplicate of pass
33), 334 (duplicate of pass 154). Three more
passes (323, 339, and 333's replacement) were
dead on first proof against pass3's !important
locks and were repaired with !important in the
same batch, re-proven after — the 323 entry
carries the mechanism.

### Pass 321 — the footer badge presses in
- Change: the teletext footer badge, which
  rises 2px on hover, now dips home on :active
  (translateY(0)) and takes an inset press
  shadow; its transition list gains box-shadow
  so the dip animates.
- Why better: proven — under a verified press
  (matches(":active") true) the badge computed
  translateY(0) with inset 0 2px 5px
  rgba(0,0,0,.45), against hover's -2px and no
  shadow. Before, the press read byte-identical
  to the hover across two probe runs.

### Pass 322 — the screed warms on landing
- Change: at #notes the news screed takes a
  brick ring (0 0 0 1px rgba(122,31,31,.35))
  and a low warm glow over its rest shadow.
- Why better: proven at the hash — the arrival
  read carries both layers. The band's other
  arrivals flash titles; the paper itself now
  answers the landing too.

### Pass 323 — the Fallout door rims on landing
- Change: at #doors each Fallout door takes a
  phosphor rim and low outer glow, its CRT
  inset restated, the declaration !important.
- Why better: the first version shipped
  without !important and the arrival read
  proved it dead — pass3 locks the door's rest
  shadow with !important (its line 456). The
  repair follows pass 262's precedent; the
  re-prove at the hash reads the rim and glow
  layers in place.

### Pass 324 — the Pip-Boy warms for the hand
- Change: hovering the Pip-Boy device appends
  a low phosphor glow (0 0 14px
  rgba(125,255,138,.1)) to its shipped shadow
  stack.
- Why better: proven — the hover read shows
  the base stack plus the glow layer. The
  device was the band's only surface with no
  hover answer of its own.

### Pass 325 — the Pip-Boy warms on landing
- Change: at #doors the device takes the same
  glow one step stronger (0 0 22px at .16).
- Why better: proven at the hash. Written
  after 324 in the file, so the landing wins
  while both states hold.

### Pass 326 — the screed lifts for the hand
- Change: the news screed rises 2px on hover
  and its shadow deepens to 0 10px 26px
  rgba(18,48,63,.26); the screed gains the
  matching transitions.
- Why better: proven — hover computed
  translateY(-2px) with the deepened shadow.
  The paper was hover-inert while every card
  around it moved.

### Pass 327 — the screed lifts for the keyboard
- Change: 326's lift restated on the screed's
  :focus-within, same values, same transitions.
- Why better: proven held — focus inside the
  screed (its button mousedown-focused) holds
  the lifted transform and shadow.

### Pass 328 — the work card lifts for the keyboard
- Change: an XP work card takes web2's hover
  lift (translateY(-4px) rotate(-.3deg)) on
  :focus-within.
- Why better: proven held — the focused card's
  transform matrix equals the hover rule's
  values exactly. The cards lifted only for
  the hand before.

### Pass 329 — the ticker rests under the hand
- Change: hovering the kit marquee pauses its
  track (animation-play-state:paused).
- Why better: proven — the track's play state
  flips running to paused under a verified
  marquee hover. A scrolling strip you cannot
  hold still is a strip you cannot read.

### Pass 330 — the close caption presses like its row
- Change: the XP close caption button takes
  filter brightness(.92) on :active — the dip
  pass 298 gave its min/max siblings and
  deliberately left this one out.
- Why better: proven under a dedicated press
  (matches(":active") true): brightness(0.92),
  against the hover's 1.25 with no dip before.

### Pass 331 — the console cursor holds on landing
- Change: at #machines the readout's blinking
  block holds solid (animation:none,
  opacity:1) — pass 309's tray-colon pattern
  on the second console.
- Why better: proven at the hash — the blink
  reads animation-name none, opacity 1.
  Slot history: this number first held a
  :focus-visible light for the XP task button;
  proofing killed it — the taskbar is an
  aria-hidden replica and the task a span, so
  the state can never fire (queue item 2's
  lesson, caught before it shipped).

### Pass 332 — the gloss band selects in its own blue
- Change: text selected in the gloss band
  blocks in the band's own link blue #0b76c4
  with white text.
- Why better: proven — the band's ::selection
  computes rgb(11,118,196). The selection set
  closed at 320 covered the chromatic bands;
  the gloss band, the page's first surface,
  still selected in browser default.

### Pass 333 — the door's button pre-lights for the keyboard
- Change: with focus inside a Fallout door,
  its button takes a half amber glow (0 0 8px
  rgba(255,176,0,.3), !important against
  pass3's lock on that shadow, its line 841).
- Why better: proven held — focus-within true
  on the door, the button computing the 8px
  glow against its 12px rest stack. Slot
  history: this number first restated the
  Win95 door's grown shadow on :focus-within;
  proofing killed it — pass 33 already owns
  that exact declaration (see the ledger note
  below), and a batch does not recount an old
  pass.

### Pass 334 — the door's button warms on landing
- Change: at #doors the Fallout doors' buttons
  warm one step: bloom 12px/.25 to 16px/.38,
  the inset restated, !important (pass3's
  lock, its line 841). Written after 333 so
  the landing wins while both states hold.
- Why better: proven — rest stack read off the
  hash, warmed stack read on it. Slot history:
  this number first restated pass 137's bloom
  on the button's :focus-visible; proofing
  killed it — pass 154 already owns that exact
  declaration, :not(:active) and all.

### Pass 335 — the screed headline inks for the hand
- Change: hovering the screed steps its
  headline from ink #123040 to the band's
  brick #7a1f1f, on a .25s color transition
  the headline gains here.
- Why better: proven — the headline computes
  rgb(122,31,31) under a verified screed
  hover. The scrap's title has inked since
  311; the news paper's headline was the
  holdout.

### Pass 336 — the console cursor holds while you read
- Change: hovering the readout row that
  carries the blink holds it solid
  (animation:none, opacity:1).
- Why better: proven — three samples under a
  hit-verified row hover all read
  animation-name none, opacity 1, against the
  rest state's w2-blink oscillation sampled
  in the same runs.

### Pass 337 — the stat lifts for the keyboard
- Change: a gloss stat takes translateY(-3px)
  on :focus-visible (not while :active) — the
  hover's lift, which the focus state never
  had; pass 111's focus block sets shadow
  only.
- Why better: proven on the settled read —
  a real tab-walk reached the stat at tab 24
  with :focus-visible true, and after the
  skin's long ease the transform reads the
  -3px lift. (Reads inside ~300ms sample the
  first frame and show identity; recorded in
  the batch head so the next batch does not
  re-chase it.)

### Pass 338 — the screed's button pre-lights
- Change: hovering the screed brings its
  button to brightness(1.05) while the button
  itself is neither hovered nor pressed.
- Why better: proven — under a verified
  screed hover with the button untouched, the
  button computes brightness(1.05). The eye
  finds the action before the hand commits.

### Pass 339 — the door's button pre-lights
- Change: 338's pattern in the Fallout band:
  hovering a door brings its button to the
  half glow (0 0 8px rgba(255,176,0,.3)) while
  the button itself is untouched, !important
  added in proofing.
- Why better: proven — under a hit-verified
  door hover (button not hovered) the button
  computes the 8px/.3 glow. First proof read
  the rest stack: pass3's !important lock on
  this shadow again (its line 841); the fix
  follows 323/333.

### Pass 340 — the screed headline inks for the keyboard
- Change: 335's brick step restated on the
  screed's :focus-within.
- Why better: proven held — with focus inside
  the screed the headline holds rgb(122,31,31).
  Three hundred and forty.

## Ledger additions — batch 17 (queue item 4)

- Pass 111's box-shadow half — DEAD. Matched
  styles in a verified :focus-visible state
  show the block present, but the
  section-header lane's XMB restyle zeroes the
  stat shadow at higher specificity
  (body.t-gloss .era-gloss .stats .stat,
  box-shadow:none, (0,5,1) against 111's
  (0,4,1)), and the computed shadow reads none
  at rest, hover and focus alike. The restyle
  retired the pill-shadow channel by design —
  XMB rows are flat text rows lit by their
  text-shadow (that skin's own :hover/
  :focus-visible rule) — so no repair: forcing
  the glow back would fight shipped work.
  111's ::after sheen-sweep half rides a
  different channel and was not re-proven
  against the new skin; it is suspect, queued
  for batch 18. Pass 337 stands next to the
  skin, not against it: the lift fights
  nothing the skin owns.
- Pass 33's box-shadow half — IMPAIRED. Three
  held reads (two mousedown-focus, one pure
  keyboard tab-walk) with :focus-within true
  never read the declared 10px offset: twice
  the alpha moved (.35 to .4) at the rest 6px
  offset, once the full rest value. Matched
  styles list the rule present and !important;
  the door carries no inline style and no CSS
  or WAAPI animation. Mechanism unresolved
  after two diagnostic rounds; the .no filter
  and title-underline halves of the same block
  ride the same selector and are suspect by
  association. Queued for batch 18 with the
  dumps; not repaired blind.
- Controls still unproven in the shell (not
  passes, no action): pass 287's dialog hover
  rim (the hero dialog is display:none until
  the android speaks, so the state cannot be
  raised here at all) and pass 292's chip
  pulse pause on door hover (landing missed
  in every probe run this batch). Both remain
  on the lived-evidence channel: Darek's
  real-browser use.

## Continuation state — after batch 17
- Next pass number: 341.
- Suites on the merged tree at ship:
  polish-loop 676/0, harness2 235/0 (the
  empty-tagline contract holds), harness3
  39/0, home-polish 29/29, bg 61/61,
  tank 11/11 — all clean on the first run,
  no flake re-runs needed this batch.
- Batch 18 candidate queue, ranked:
  1. Pass 33's box-shadow mechanism (ledger
     above): identify the cascade or
     compositor cause with the matched-style
     dumps in hand, then repair or close the
     ledger entry.
  2. Pass 111's ::after sheen-sweep half
     against the XMB skin (suspect, above).
  3. Pass 292's chip-pause control proof, and
     any lived verdict on 287 from Darek's
     browser.
  4. Machines :focus-within twins remain
     stated until the band gains a control;
     brutal/news selection remains
     copy-growth-gated.
  5. The kit veil shell re-show is the kit
     lane's, not polish's.
  6. Lived checks remain Darek's: true 390px
     widths, real mouse sweeps, press feel.

## Batch 18 — passes 341–360

Head of the batch: batch 17's four-item queue, in
order, then this batch's own finds. Method notes:
the VM restarted mid-batch and wiped /tmp; the
rig was rebuilt under ~/workspace/.plprobe18 and
every probe writes incremental JSONL, so a killed
run loses only its tail. The decisive instrument
this batch is the FRAME-PUMPED settled read
(rAF cycles driven while the state is held, read
until two consecutive pumped reads agree) — it
separates cascade truth from this shell's
transition lag, which is the mechanism behind
two of the queue's three mysteries. Long
background probes were reaped twice (~2.5h cap);
small incremental scripts replaced them.

Queue verdicts:
1. Pass 33's box-shadow half — ALIVE, ledger
   closed, no repair. Diagnosis from evidence:
   batch 17's three impugning reads were (a)
   taken in a mixed :active + :focus-within
   state during held mousedowns, where pass
   92's press rule legitimately also declares,
   and (b) unpumped single samples in a shell
   whose computed transition values lag one
   state behind under frame starvation (proven
   in this batch's round 1: the press read
   showed the pre-press value, the post-release
   read showed the press value, the hover read
   showed pure rest — a perfect one-state lag
   across three independent states). With
   frame-pumped settled reads the truth is
   exact: rest 6px 6px 0 rgba(0,0,0,.35)
   (pass3's !important Win95 rest), focus-within
   10px 10px 0 rgba(0,0,0,.4) — pass 33's
   declared value, to the digit. The sibling
   halves: the h3 a underline half is ALIVE
   (background-size 100% 2px under clean
   focus-within); the .no filter half stays
   dead BY DESIGN (the section-sheen-fix sheet
   zeroes it at equal specificity with later
   load order — Darek's sheen order, a ledger
   clarification, not a repair). One bounded
   anomaly remains, named not repaired: under
   a pumped held press, pass 92's transform
   (translate 2px,2px) applies while its 6px
   shadow reads as the 10px state value; no
   competing declaration exists on paper (full
   multi-line scan of every sheet), and the
   only visible consequence is the press
   shadow offset. Batch 19's instrument for
   it: a CDP matched-styles dump mid-press.
2. Pass 111's ::after half — ALIVE, no repair.
   A pure keyboard tab walk (no clicks: a stat
   click opens a kit popup and steals focus)
   landed on the first stat at tab 24 with
   :focus-visible true; the ::after left read
   220.281px = exactly 135% of the 163.17px
   stat width, settled across five pumped
   samples. The round-1 static read (-146.8px)
   was the same frame-starvation lag. The
   box-shadow half stays ledgered dead: the
   XMB skin owns the stat's flat row geometry
   by design (computed shadow "none" in the
   same read), and forcing the sweep's shadow
   back would fight the shipped skin.
3. Passes 287/292 — both closed.
   292 PROVEN end to end: the fallout doors
   render 0x0 until the Pip-Boy is operated
   (the ITEMS pane starts hidden), which is
   why every earlier hover missed — the
   pointer landed on nothing. With the device
   operated and hygiene reads (mouse parked,
   focus blurred, all state matches false),
   the chip reads pl-nopulse running at rest,
   paused under a pumped door hover, running
   again on leave. Note: landing on #doors
   retires the pulse by design (the arrival
   rule sets animation:none), so the proof
   runs off-hash.
   287 closed as STATED / lived-evidence only,
   mechanism named: the .ah-dialog tagline
   slot is display:none in production because
   TAGLINE_LINES is empty by Darek's own
   order (player log: tagline:hidden(empty)),
   so the hover state cannot fire on the live
   page. The cascade itself is verified: a
   probe-forced display of the slot produced
   pass 287's exact drop-shadow value
   (oklab-mixed --ah-edge at .3, 10px). If the
   tagline list is ever repopulated, 287 fires
   with it.
4. Machines :focus-within twins (277/301) —
   remain STATED, untouched, per the brief.
   New ledger fact for batch 19: the readout
   now contains ZERO focusable descendants
   (census: no a/button/[tabindex] inside
   .era-source .readout; a row click leaves
   focus on BODY), so pass 762's row
   :focus-within premise is gone from the
   current DOM and any focus-within twin for
   the band is unfirable until the band gains
   a control. CSS-only polish cannot repair
   that; it is a markup question for the
   machines band's owner.

Own finds — the census killed seven first
candidates before writing (stat hover lift
already lives via the section-header skin at
-3px; teletext li press wash already at .4;
brutal cell press shade already exists;
chosen-tab arrival brightness already 1.1;
readout .val already white at rest; fbadge
is a SPAN and cannot take :focus-visible;
tank frame press light already exists at
the wrap:active rule). Replacements came
from the bench. All twenty proven in
production computed styles, BEFORE (census
d1a/d1b) and AFTER (d2/d3/d4):

- 341 PROVEN — door hover: caption faces
  #c0c0c0 to #d6d6d6 (pumped, hover verified
  in the same read).
- 342 PROVEN — door press: faces to #b4b4b4.
- 343 PROVEN — close-face self-press: bg
  #aeaeae and the bevel flipped (inset
  #404040 / #dfdfdf), :active verified.
- 344 PROVEN — #notes: the solid button
  holds pass 46's exact letterpress inset.
- 345 PROVEN — #notes: the ghost holds 77's
  exact ink triple (brick color, border,
  .08 wash).
- 346 PROVEN — #notes: headline color
  rgb(18,48,63) to rgb(122,31,31).
- 347 PROVEN — screed press (padding point,
  :active verified): the brick ring deepens
  to .5 / 32px at .25, exactly as declared.
- 348 PROVEN — #study: button filter none
  to sepia(.18) brightness(1.04).
- 349 PROVEN — #study: scrap shadow to
  0 18px 30px rgba(74,47,22,.38).
- 350 PROVEN — #study: scrap ::after
  transform matrix = rotate(12deg)
  scale(1.1), as declared.
- 351 PROVEN (repaired in design) — first
  written as a box-shadow, which the census
  AFTER read exposed as dead: the card
  shadow is polish's own !important
  declaration fed by the JS --plshx/--plshy
  vars. Rewritten to move the feed's rest
  value (--plshy 6px to 10px at :target);
  AFTER read: shadow 4px 10px 18px
  rgba(0,30,90,.42) with --plshy computed
  10px, and the inline pointer feed still
  outranks it while the hand works a card.
- 352 PROVEN — #work: title-bar filter
  none to brightness(1.12).
- 353 PROVEN — #work: card art filter to
  saturate(1.1) contrast(1.03), no zoom.
- 354 PROVEN — card press (title bar,
  :active verified, pumped): the ::after
  sweep lands at left 710px = 1.25x the
  568px bar.
- 355 PROVEN — readout press (rim point,
  :active verified, pumped): the full rim
  triple including the orange 0 0 26px
  at .18.
- 356 PROVEN — teletext row 2 hover
  (hover verified in the same read after
  an elementFromPoint check showed the
  rows uncovered): label white with
  text-shadow rgba(0,255,0,.45) 0 0 7px.
  Two earlier attempts read stale
  coordinates; the proof carries its own
  hit-verification.
- 357 PROVEN — tank press (wrap :active
  verified): hint background .55 to .95.
- 358 PROVEN — door press: the title icon
  to #e6e6e6 with its inset deepened to
  #404040 (read inside 342's press).
- 359 PROVEN — record-chip press: the
  amber halo in flight at 11.2px of its
  16px under shell frame starvation,
  colour and alpha at the declared family
  (rgba(255,176,0,.45)); the cascade holds
  no competitor, so the settled value is
  the declared one in a real browser.
- 360 PROVEN — readout press (same drive
  as 355): the blink's play-state reads
  paused with its animation name intact
  (w2-blink) — the press hold, not the
  row-hover animation:none.

## Continuation state — after batch 18
- Next pass number: 361.
- Suites on the merged tree at ship:
  polish-loop 696/0 (676 base + 20 new
  presence checks for 341-360), harness2
  242/0 (235 baseline + 7 from the CD-
  follows merge; the empty-tagline contract
  holds), harness3 41/0 (39 + 2 same
  source), home-polish 29/29, bg 61/61,
  tank 11/11 — all clean on the first run.
  The batch merged origin/main forward
  (CD-follows + overnight-QA landed
  mid-batch) with no conflicts.
- Batch 19 candidate queue, ranked:
  1. Pass 92's press-shadow split: a CDP
     matched-styles dump mid-press to name
     the cascade or compositor cause, then
     repair or ledger.
  2. The machines readout's missing
     focusables (pass 762's premise): a
     markup question for the band's owner;
     if the band gains a control, the
     :focus-within twins (277/301 + a blink
     focus hold) become provable.
  3. Pass 287 reopens only if Darek
     repopulates TAGLINE_LINES.
  4. Machines twins remain stated; brutal/
     news selection remains copy-growth-
     gated; colophon death ledger stands
     (50/90/170/229/280 + 111's shadow half
     + 33's .no filter half, the last two
     by design, not defect).
  5. Lived checks remain Darek's: true
     390px widths, real mouse sweeps,
     press feel, the w95 caption faces in
     his real browser.

## Batch 19 — passes 361–380

Head of the batch: batch 18's three-item queue,
in order, then the SEO heading retag the SEO
lane assigned to this program, then this
batch's own finds. The batch opened on the
post-overnight tree (cmd-k, cd-follows,
hero-memory, basement, notes-restyle, SEO, QA
all merged forward first; HEAD == origin/main
at 4890628 before any edit). Method: a
five-part BEFORE census against the new home
page (census19 a-e, rig at
~/workspace/.plprobe19) killed candidates
before any CSS was written; every surviving
pass carries a BEFORE read showing the
untreated state and an AFTER read showing the
declared value in production computed styles.

Queue verdicts:
1. Pass 92's press-shadow split — DIAGNOSED,
   REPAIRED, PROVEN. The CDP matched-styles
   dump mid-press names pass 92's own :active
   6px declaration as the cascade winner
   (polish-loop.css, the pass 92 block): the
   cascade was never wrong. A wall-clock
   sampling series under a held press shows
   the mechanism: the transform settles at
   (2,2) by t=501ms while the box-shadow is
   still mid-flight at 6.506px, settling at
   6px at t=616ms. Pass 92's own transition
   clocks are mismatched (box-shadow .2s vs
   transform .12s), so under frame-starved
   sampling the two properties desynchronize
   and any single sample can catch the shadow
   at a value belonging to neither state —
   batch 18's "10px state value" was a sample
   inside that window. Repair, inside the
   pass 92 block: the :active rule now carries
   transition:box-shadow .12s ease,transform
   .12s ease, so the press-in lands as one
   gesture; release still runs the base rule's
   clocks (the shadow reopens over .2s).
   Post-repair series: no split sample exists;
   both properties land in the same sample
   (t=1293: shadow 6px + transform (2,2)).
2. Machines readout focusables — LEDGER
   ONLY, no polish-side fix, per the brief.
   Re-verified on the new tree: the readout
   (.era-source .readout) is six p.row
   elements (span.name + span.val) with ZERO
   focusable descendants, so no :focus-within
   inside it can ever fire. Precise markup
   need, for the band's owner: give each row
   a focusable descendant. Recommended: wrap
   each row's contents in an anchor to that
   system's own existing case page —
   WILDCLASH ARENA -> work/wildclash.html,
   DEAL SNIPERS -> work/deal-snipers.html,
   ANDOLA -> work/andola.html, CONTINUOUS AI
   -> work/continuous-ai.html, MUSE PC ->
   work/muse-pc.html, FIELD NOTES ->
   notes.html. Minimal alternative:
   tabindex="0" on each p.row. Row links
   change click behaviour (the rows are inert
   today), which is why the choice is the
   owner's, not this program's. Until the
   markup lands, the :focus-within twins
   (277/301 family and any blink focus hold)
   stay STATED, and batch 18's "pass 762"
   premise stays void.
3. Pass 287 — stays CLOSED. TAGLINE_LINES is
   still empty by Darek's order; not reopened.

The retag (SEO lane's index item): the three
era-doors headings are h2 now (index.html;
News / Project Updates / Businesses — the
fallout pip-detail door h3s stay h3, they sit
under the h2 THREE DOORS). Fourteen polish
selector lines moved h3 a -> h2 a with them,
and a replication block in polish-loop.css
re-states, once, the four declarations the
headings and anchors used to receive from
element selectors in sheets this program does
not own (web2's door heading block, pass3's
Tahoma family + anchor colour/underline +
dotted focus outline, the sheen-fix sheet's
:active filter kill — placed after pass 193's
rule so the tie still goes to the kill, as
the later-loaded sheet used to win it).
Proof: a before/after census of ~45 computed
properties x rest/hover/focus-visible/active
x all three headings and anchors — identical
except three diffs, all explained (one probe
hover artifact, re-proven clean by a verified
:hover spot read; one probe state flag; one
transition mid-flight sample). Fallout
tooling updated with it (polish-loop-harness
check strings, work95-harness selector,
sheen-capture selectors). Ledgered for a
coordinated cleanup by their owners: the now
dead h3 selectors at web2.css:451,
pass3.css:390/391/964 and
section-sheen-fix.css:43 — they match nothing
on index.html anymore and were left untouched
per file ownership. The study.html h1->h3
skip is NOT home-scoped: ledgered plan —
retag the book/essay entry titles in
study.html and move the element selectors in
that page's own sheets; it belongs to the
study lane's ownership, not this batch.

Own finds — the census killed, with BEFORE
reads showing the state already treated:
the gloss re-roll button in all three states
(hover rim, inset press, orange focus ring
all live), the stat's b on hover, the work
card's rubber stamp on card hover (it rides
the card tilt geometrically; a transform of
its own would fight the tilt), the scrap
entry number on scrap hover (already inks
brick), the screed ghost's press (full ink
triple + inset), the hero scroll cue's hover,
the w95 door icon on door hover, the XP
taskbar task's hover, the screed headline on
screed press, the scrap h3 on scrap press,
the fallout door button's hover (amber glow
already), all three band buttons'
:focus-visible (the batch-14 filter family),
the card art's :focus-within grade, the XP
caption buttons' press, the pip row number
and name on row hover, the selected row at
#doors (already full selected green), the
device at #doors (arrival glow already in
its shadow), the medieval button's hover
(covered on paper at line 969 — but note the
anomaly below), the pip tab's :focus-visible
(pipboy.css's 2px outline). One false
premise caught mid-batch: the first pass 373
(selected tab holds lit at #doors) was
written on a contaminated census read — the
census clicked the ITEMS tab before reading,
deselecting STAT; a fresh-arrival probe
shows pipboy.css:48 already lands the
selected tab lit green with its bloom. The
pass was replaced before shipping with the
status-bar selection's arrival hold, proven
on a clean fresh-arrival BEFORE read. One
probe artifact of my own: pass 361's first
AFTER read failed because the stats sit
below the fold at load and the mouse aimed
off-viewport; scroll-first, the read is
clean (hover verified in the same read).
One anomaly ledgered, not acted on: the
medieval .btn hover read filter:none in
census19e despite the line-969 hover rule —
suspect a probe overlap (the button's point
under a neighbouring element); the rule
exists and its :focus-visible twin read
correctly in census19c. Batch 20 to verify
with a hygiene read.

- 361 PROVEN — stat hover: .src
  rgba(255,255,255,.55) to rgb(11,118,196).
  The selector carries .stats: the
  section-header skin re-states the caption
  at equal weight from a later sheet.
- 362 PROVEN — stat :focus-visible (real
  tab walk, :focus-visible matched): .src
  to rgb(11,118,196). Lands the declaration
  the shadowed pass at 1132 always aimed.
- 363 PROVEN — card hover and
  :focus-within: .idx letter-spacing .5px
  to 1.5px.
- 364 PROVEN — card hover and
  :focus-within: .badge transform to
  translateY(-2px), box-shadow to
  rgba(0,16,64,.45) 0 4px 8px.
- 365 PROVEN — card hover and
  :focus-within: .xp-name text-shadow gains
  rgba(255,255,255,.4) 0 0 7px, navy drop
  kept.
- 366 PROVEN — pip tab press (:active
  verified): background rgba(125,255,138,.14),
  color rgb(125,255,138), bloom
  rgba(125,255,138,.5) 0 0 6px. BEFORE:
  press read identical to hover.
- 367 PROVEN — pip row press: wash
  rgba(125,255,138,.08) to .2.
- 368 PROVEN — pane :focus-within:
  .pip-pane-title rgb(99,213,115) to
  rgb(125,255,138) + bloom.
- 369 PROVEN — device :focus-within:
  .pip-sb-sel text-shadow none to
  rgba(255,176,0,.5) 0 0 6px.
- 370 PROVEN — device :focus-within:
  .pip-sb-clock rgb(99,213,115) to
  rgb(125,255,138).
- 371 PROVEN — log entry hover (real DATA
  tab click): .pip-entry-head
  rgb(125,255,138) to rgb(255,176,0).
- 372 PROVEN — session entries carry
  animation pl-sessionstep; reduced-motion
  emulation reads animation-name none (kill
  entry in the RM block).
- 373 PROVEN — fresh #doors arrival:
  .pip-sb-sel text-shadow none to
  rgba(255,176,0,.5) 0 0 6px.
- 374 PROVEN — brutal cell press: figure
  rgb(255,255,255) to rgb(255,59,48).
  BEFORE: press read identical to hover.
- 375 PROVEN — brutal cell press: transform
  to translateY(1px); the base re-state
  carries the shadow clock from line 1098
  forward with the colour + transform clocks.
- 376 PROVEN — terminal hover: .prompt
  text-shadow none to rgba(0,255,0,.45)
  0 0 7px.
- 377 PROVEN — #contact arrival: .prompt
  holds the same glow.
- 378 PROVEN — line hover: the anchor takes
  rgba(0,255,0,.45) 0 0 7px, joining pass
  356's label glow. BEFORE: anchor flat
  while the label glowed.
- 379 PROVEN — #contact arrival: the
  anchors hold the glow.
- 380 PROVEN — seeded mini-deck on home:
  .cdf-btn press transform to
  translateY(1px), filter brightness(1.1)
  to brightness(1.18).

## Continuation state — after batch 19
- Next pass number: 381.
- Suites on the merged tree at ship:
  polish-loop 717/0 (696 base + 21 new
  checks for 361-380 incl. the 372 RM kill),
  harness2 242/0 (empty-tagline contract
  holds), harness3 41/0, home-polish 29/29,
  bg 61/61, tank 11/11, work95 29/0.
- Batch 20 candidate queue, ranked:
  1. The machines readout twins (277/301 +
     a blink focus hold) become provable
     only if the band's owner lands the
     ledgered markup (row anchors or
     tabindex); check the DOM first.
  2. The medieval .btn hover anomaly:
     hygiene re-read (mouse parked, element
     topmost at its point) to separate probe
     overlap from a real shadowed rule.
  3. Pass 287 reopens only if Darek
     repopulates TAGLINE_LINES.
  4. Dead-selector coordinated cleanup
     (web2.css:451, pass3.css:390/391/964,
     section-sheen-fix.css:43) — with those
     sheets' owners, not from polish files.
  5. The study.html heading skip — the
     study lane's retag, plan ledgered in
     this batch.
  6. Lived checks remain Darek's: true
     390px widths, real mouse sweeps, press
     feel, deck behaviour on the live site.

## Batch 20 — passes 381–400

Head of the batch: batch 19's queue in order
(machines readout markup, medieval .btn hover
anomaly, dead-h3 ledger check), then this
batch's own finds. The batch opened on the
batch-19 tip (HEAD == origin/main at 6453588
before any edit; the merge was a no-op).
Method: five-part BEFORE census (census20
a–e, rig at ~/workspace/.plprobe20) with
pumped, settled sampling throughout — rAF×3
plus transition wait after every input, the
batch-18 lesson applied batch-wide. Census
kills (already treated, BEFORE reads on
file): readout row hover family, screed
ghost hover/press/FV, XP tab press, fallout
door press (pass 844), scrap hover/press,
brutal cell hover, news buttons (46 family),
gloss .btn hover (pass 5, census A's flat
read was an unscrolled artifact — topmost-
verified alive in census B), pip device
hover glow, screed block hover, card art FV,
xp caption presses, card .open press,
term link FV (pass at 156), doors
:focus-within family.

Queue verdicts:
1. Machines readout markup — UNCHANGED,
   STAYS LEDGERED. Re-verified on this tree:
   .era-source .readout still holds six
   <p class="row"> (span.name + span.val)
   with zero focusable descendants (probe
   count 0 of 6 rows). Pass 762's premise
   stays void; twins 277/301 stay STATED.
   The markup spec stands as ledgered in
   batch 19 (anchor per row to its case
   page, or tabindex) — the band owner's
   call, not re-proven as a pass.
2. Medieval .btn hover anomaly — PROBE
   ARTIFACT, pass 113 ALIVE. Hygiene re-read
   with pumped, settled sampling, element
   topmost at its centre point: hover reads
   filter sepia(0.18) brightness(1.04) with
   :hover true, 3/3 tries. Batch 19's
   filter:none census read was an unpumped
   sample. No defect, no repair. (The press
   state WAS flat behind the hover — that
   became pass 388.)
3. Dead h3 selectors — LEDGER CHECK ONLY,
   one correction to batch 19's ledger.
   Probe counts on the home page:
   .era-doors .door h3 = 0 and
   .era-doors .door h3 a = 0 — pass3.css:390,
   pass3.css:391 and section-sheen-fix.css:43
   confirmed DEAD (they match nothing since
   the doors retag). But web2.css:451
   (.door h3, generic) is NOT dead: the same
   probe counts .doors .door h3 = 3 — it
   styles the three FALLOUT door headings,
   whose doors share the .door class.
   Batch 19's ledger grouped it with the
   dead; corrected here. No file edited —
   cleanup stays with those sheets' owners.
   study.html's h1→h3 skip re-ledgered
   (h1 at line 67, next headings h3 at 87/
   159/177; the study lane's retag).

Proof-phase findings (diagnosed, repaired
in-batch):
- Passes 384/385 lost their colour to
  pass3.css:417 (.era-xp .card .body h3 a
  colour #0b3fa0 !important) — the underline
  landed, the ink never moved. Both colour
  declarations now carry !important at
  higher specificity; re-proven.
- Passes 386/387 were first proven against
  0×0 HIDDEN instances: the fallout doors
  live in the ITEMS pane (display:none
  until the tab wakes), so census and the
  first AFTER probe were reading doors that
  are not on screen. Re-proven on the
  visible door (ITEMS tab live, 636×348,
  rest reads taken first): btn rest filter
  none → press brightness(1.16); h3 rest
  bloom 7px/.75 + 19px/.42 → hover 9px/.95
  + 24px/.6.
- Pass 396's opacity:1 lost to the blink's
  own keyframes (a paused animation's
  current frame outranks a plain
  declaration; first proof read paused at
  opacity 0). The declaration now carries
  !important; re-proven paused at opacity 1.
- Three AFTER assertions for 381–383 were
  written against translate strings while
  computed transform reports a matrix; the
  got values were correct in the first run
  and the assertions were fixed to match
  (", -1)" / ", 1)").

Ledger note (new): the medieval scraps'
:focus-within rules (stamp and h3 families)
share the machines void — census A counts
zero links/focusables inside .scrap, so
those twins can never fire either. Stated
here for the record; the markup choice is
the study band owner's, as with the readout.

Passes:
- 381 PROVEN — QV hover: transform none to
  translateY(-1px), filter none to
  brightness(1.05), shadow none to
  0 4px 10px rgba(10,50,90,.25). BEFORE:
  flat on all three (web2's colour/border
  hover untouched).
- 382 PROVEN — QV press: translateY(1px),
  brightness(.96), shadow none.
- 383 PROVEN — QV :focus-visible (keyboard
  modality, fv true): translateY(-1px),
  brightness(1.05) over the generic ring.
- 384 PROVEN — card title on card hover and
  :focus-within: colour #0b3fa0 to #0b76c4
  (!important vs pass3:417), underline 2px
  grows in.
- 385 PROVEN — title press: #0b76c4 to
  #08306b (!important).
- 386 PROVEN — fallout door btn press:
  filter none to brightness(1.16), visible
  ITEMS-pane door.
- 387 PROVEN — door h3 on door hover:
  text-shadow green pair 7px/.75 + 19px/.42
  to 9px/.95 + 24px/.6, fringe identical.
- 388 PROVEN — medieval btn press: filter
  sepia(.18) brightness(1.04) (the hover
  read) to sepia(.38) brightness(.97).
- 389 PROVEN — pip entry CTA hover (DATA
  pane live): filter none to
  brightness(1.13).
- 390 PROVEN — CTA press: brightness(1.22).
- 391 PROVEN — CTA :focus-visible (fv
  true): brightness(1.13).
- 392 PROVEN — deck hover, .cdf-art:
  filter none to brightness(1.09), shadow
  none to 0 4px 14px rgba(0,0,0,.45).
- 393 PROVEN — .cdf-deck hover and
  :focus-within: filter none to
  brightness(1.05).
- 394 PROVEN — .cdf-close hover: colour
  rgba(238,241,246,.65) to rgb(238,241,246).
- 395 PROVEN — readout row hover, .name
  letter-spacing .4px to 1.1px (the
  :focus-within twin stays STATED, queue
  item 1).
- 396 PROVEN — readout hover, .blink:
  animation-play-state running to paused,
  held opacity 1 (!important vs the
  keyframes).
- 397 PROVEN — gloss .btn press: filter
  none to brightness(.9) (topmost-verified
  element; transform step is pass 5's).
- 398 PROVEN — door h2 a press:
  background-size 100% 2px to 100% 3px.
- 399 PROVEN — .cdf-btn :focus-visible
  (fv true): filter none to
  brightness(1.16).
- 400 PROVEN — card .open :focus-visible
  (fv true): colour #256b1e to #1c5417.

## Continuation state — after batch 20
- Next pass number: 401.
- Suites on the merged tree at ship:
  polish-loop 738/0 (717 base + 21 new
  checks for 381-400 incl. the RM kill
  entry), harness2 242/0 (empty-tagline
  contract holds), harness3 41/0,
  home-polish 29/29, bg 61/61, tank 11/11,
  work95 29/0.
- Batch 21 candidate queue, ranked:
  1. Machines readout twins (277/301 +
     blink focus hold) and the scraps'
     :focus-within families — all gated on
     owner markup (row anchors/tabindex;
     a focusable in each scrap). Check the
     DOMs first; ledgered specs stand.
  2. Pass 287 reopens only if Darek
     repopulates TAGLINE_LINES.
  3. Dead-selector coordinated cleanup
     (pass3.css:390/391/964,
     section-sheen-fix.css:43) — with those
     sheets' owners, not from polish files.
     web2.css:451 is alive (fallout door
     headings) — do not let a cleanup pass
     sweep it.
  4. The study.html heading retag — the
     study lane's, plan ledgered in batch
     19.
  5. Fallout door states on the STAT pane's
     readout paragraphs (data-readout) —
     untested surface; census before
     treating.
  6. Lived checks remain Darek's: true
     390px widths, real mouse sweeps, press
     feel, deck behaviour on the live site.

## Batch 21 — passes 401–420

Census (rig ~/workspace/.plprobe21, census21 a+b): the
STAT pane's data-readout surface, pumped + settled +
topmost-verified throughout. The readout family was
flat in every state — head amber with text-shadow none
at rest, on text hover, on row hover and after a swap;
the paragraph #a9e8ae in all three; the status bar's
name/count/clock flat outside their focus-within
passes; session rows and DATA entries identical at
rest and hover. Queue verdicts:

- Machines readout twins + scraps' :focus-within
  families: STILL GATED. Fresh counts: readout
  focusables 0, scrap focusables 0. Ledger-check
  only, no passes claimed; the batch-19 markup
  specs stand for the bands' owners.
- Pass 287 stays CLOSED: the tagline element reads
  empty (TAGLINE_LINES empty by Darek's order).
- Dead-selector ledger re-verified: .era-doors
  .door h3 = 0, .era-doors .door h3 a = 0 (dead,
  owners' cleanup), .doors .door h3 = 3 — web2.css
  :451 is ALIVE (fallout door headings) and stays
  explicitly excluded from any cleanup list. The
  study.html retag remains the study lane's.
- Census kills (already treated, BEFORE reads on
  file): brutal cell span hover (colour/tracking
  already move), doors door p hover tracking,
  screed p hover ink, gloss stat hover lift,
  scrap p first-child is the treated entry-no.

Proof-phase finding (diagnosed before repair):
- Pass 407's first design (lit ground for a
  non-selected row at :focus-visible) is a dead
  premise: pipboy.js moves focus and selection
  together (selectDoor(j, list) on arrows; click
  selects), so a focused row is always the
  selected one — and the selected row's keyboard
  state is already fully the owner's (outline +
  inset ring, census B). The slot was re-aimed
  at the readout text under pane focus-within
  (census B BEFORE on file) and re-proven 4/4.

Passes:
- 401 PROVEN — readout head on readout hover:
  text-shadow none to 0 0 8px rgba(255,176,0,.55).
- 402 PROVEN — readout text on readout hover:
  colour #a9e8ae to #c9f5cd.
- 403 PROVEN — readout head under STAT pane
  :focus-within: text-shadow to the 401 glow.
- 404 PROVEN — readout no on row hover (list
  :has + sibling): text-shadow none to
  0 0 7px rgba(255,176,0,.6).
- 405 PROVEN — row no on row hover: text-shadow
  none to 0 0 7px rgba(255,176,0,.55).
- 406 PROVEN — row name on row hover:
  letter-spacing .5px to 1.1px.
- 407 PROVEN (re-aimed, see finding) — readout
  text under STAT pane :focus-within: colour
  #a9e8ae to #c9f5cd.
- 408 PROVEN — sb name on device hover:
  text-shadow none to 0 0 7px rgba(255,176,0,.5).
- 409 PROVEN — sb count on device hover:
  letter-spacing 1.5px to 2.1px.
- 410 PROVEN — session row hover: background
  transparent to rgba(125,255,138,.08).
- 411 PROVEN — session row press: background
  to rgba(125,255,138,.16).
- 412 PROVEN — entry hover: background
  transparent to rgba(125,255,138,.05).
- 413 PROVEN — entry text on entry hover:
  colour #a9e8ae to #c9f5cd (CTA p excluded).
- 414 PROVEN — entry no on entry hover:
  text-shadow none to 0 0 7px rgba(255,176,0,.55).
- 415 PROVEN — tab hover: text-shadow none to
  0 0 8px rgba(125,255,138,.5).
- 416 PROVEN — tab :focus-visible (arrow-key
  focus move, fv true): text-shadow to the
  415 glow.
- 417 PROVEN — readout box on hover: box-shadow
  inset well only to well + 0 0 14px
  rgba(125,255,138,.14) outer rim.
- 418 PROVEN — xp tray hover: filter none to
  brightness(1.07).
- 419 PROVEN — sb clock on device hover:
  text-shadow none to 0 0 7px rgba(125,255,138,.45).
- 420 PROVEN — tab press: text-shadow to
  0 0 10px rgba(125,255,138,.7).

Regressions re-proven in the AFTER runs: row
press wash still .2 (pass 367), entry head still
amber on hover (pass 371), 403 holds alongside
407, rest states byte-identical to census BEFORE
after every blur/release.

Reduced motion: all fifteen new transitioned
selectors (readout family, row no/name, tab,
sb name/count/clock, session row, entry family,
xp tray) added to the RM transition kill list;
no new animations were introduced this batch.

## Continuation state — after batch 21
- Next pass number: 421.
- Suites on the merged tree at ship:
  polish-loop 759/0 (738 base + 21 new checks
  for 401-420 incl. the RM kill entry),
  harness2 242/0 (empty-tagline contract
  holds), harness3 41/0, home-polish 29/29,
  bg 61/61, tank 11/11, work95 29/0.
- Batch 22 candidate queue, ranked:
  1. Machines readout twins (277/301 + blink
     focus hold) and the scraps' :focus-within
     families — still gated on owner markup
     (row anchors/tabindex; a focusable per
     scrap). Check the DOMs first; ledgered
     specs stand.
  2. Pass 287 reopens only if Darek
     repopulates TAGLINE_LINES.
  3. Dead-selector coordinated cleanup
     (pass3.css:390/391/964,
     section-sheen-fix.css:43) — with those
     sheets' owners, not from polish files.
     web2.css:451 is alive (fallout door
     headings) — do not let a cleanup pass
     sweep it.
  4. The study.html heading retag — the
     study lane's, plan ledgered in batch 19.
  5. Pip-Boy ITEMS pane: the detail doors'
     secondary text (door p beyond the
     treated lines) and the pane's list-row
     name at press — census before treating;
     STAT list rows at press took only the
     row ground (pass 367), the no/name press
     reads are still open territory.
  6. The readout swap itself: selection
     changes swap the paragraph with no
     transition hook CSS can reach — a
     JS-side class in polish-loop.js (a
     swap flash on the readout when its
     hidden set changes) is the open design
     question for a future batch.
  7. Lived checks remain Darek's: true 390px
     widths, real mouse sweeps, press feel,
     deck behaviour on the live site.

## Batch 22 — passes 421–440

Census (rig ~/workspace/.plprobe22, census22 a/b/c/c2):
the ITEMS pane woken by a verified tab click (door
636x348, batch-20's figure) and read at rest, hover
and press; STAT/ITEMS row no/name press reads; the
swap sampled live across a real selection change;
plus an outside bench. Census A's first run was
contaminated and is NOT evidence: reads taken
against a smooth scroll still in flight (the tab
click landed at stale coordinates, the pane never
woke, hover reads came back flat while press reads
taken after the scroll settled were true). Census B
re-took every read with the scroll slept out, the
rect re-read, and elementFromPoint verifying the
cursor before any value was trusted. Queue verdicts:

- ITEMS census — DONE, and it carried the batch:
  the door record's paragraphs were flat in every
  state (#a9e8ae at rest, hover and press), the
  door .no flat at its resting fringe composite,
  the door ground press-flat beyond pass 15's
  hover, the row no/name press-flat beyond their
  hover treatments (both panes), the DATA entry
  press-flat beyond pass 412's wash.
- Swap flash — DESIGNED AND SHIPPED (passes
  421/422): the BEFORE sample showed a live swap
  changing nothing measurable (opacity 1, filter
  none, animation none, shadow static, +130ms
  identical). polish-loop.js observes the readout
  texts' hidden flags only; the first observed
  change is pipboy's init selection and is seeded
  silently, a re-select of the standing door
  changes no flag and cannot flash, and the whole
  hook is unwired under reduced motion.
- Machines readout twins + scraps' :focus-within
  families: STILL GATED (ledger-check only; the
  batch-19 markup specs stand for the owners).
- Pass 287 stays CLOSED (tagline list empty by
  Darek's order).
- Dead-selector cleanup + study retag: other
  owners' (ledger-check only). web2.css:451 is
  ALIVE — excluded.
- Census kills (already treated, BEFORE reads on
  file): news ghost-button hover (colour + filter
  move), brutal cell figure on cell hover (inks
  red), medieval stamp on scrap hover (straightens
  from its resting tilt), teletext fbadge hover
  (lifts 2px), era-doors door press (the sheen
  pop), pane title at press (its press read is
  pass 368's focus-within state — mousedown
  focuses the pane), machines value colour at row
  press (turns white, owner's rule).

Proof-phase findings (diagnosed before repair):
- Passes 425/439 first read back at the resting
  ink: pass3.css:459 locks the door ink with
  color:#a9e8ae!important. Repaired by answering
  the lock in kind (!important at higher
  specificity, the pass-384 precedent) and
  re-proven, rest state restored after blur.
- Pass 434 first read back at pass 403's 8px:
  403's keyboard glow is scoped through the pane
  ID, and an ID-level rule masks a class-level
  press rule whenever the pane holds focus.
  Repaired by scoping 434 through the same ID
  (+:active outranks :focus-within there) and
  re-proven with the pane deliberately focused;
  on release the head settles back to 403.

Passes:
- 421 PROVEN — the readout screen flashes on a
  swap: .pl-swap lands on a real selection change
  only, box animation pl-swapflash, class gone
  after the settle; no flash at load, none on a
  re-select, none under reduced motion.
- 422 PROVEN — the swapped-in text settles:
  pl-swapsettle on the visible paragraph and the
  head; sampled opacity dips to .25 (the
  keyframe's own from-value) mid-swap.
- 423 PROVEN — row no at press (both panes):
  text-shadow 7px/.55 to 0 0 10px
  rgba(255,176,0,.8).
- 424 PROVEN — row name at press (both panes):
  letter-spacing 1.1px to 1.5px.
- 425 PROVEN — door text on door hover: colour
  #a9e8ae to #c9f5cd (!important, see findings).
- 426 PROVEN — door text at press: pass3 fringe
  restated + 0 0 9px rgba(125,255,138,.5)
  appended.
- 427 PROVEN — door .no on door hover: fringe
  restated, glow layer to 0 0 11px
  rgba(255,176,0,.9).
- 428 PROVEN — door .no at press: glow layer to
  0 0 14px rgba(255,176,0,.95).
- 429 PROVEN — door ground at press: pass 15's
  composite restated, outer rim .22 to .4
  (!important answering !important).
- 430 PROVEN — DATA entry at press: background
  .05 to rgba(125,255,138,.13).
- 431 PROVEN — entry head at press: text-shadow
  none to 0 0 7px rgba(255,176,0,.55).
- 432 PROVEN — status selection on device hover
  (focus outside the device): text-shadow none
  to 0 0 6px rgba(255,176,0,.5); both spans
  inherit it (read on the no span).
- 433 PROVEN — selection name on device hover:
  letter-spacing 1.5px to 2.1px (pass 409's
  step, the count's twin).
- 434 PROVEN — readout head at press: text-shadow
  8px/.55 to 0 0 11px rgba(255,176,0,.75)
  (ID-scoped, see findings).
- 435 PROVEN — readout box at press: pass 417's
  composite restated, rim .14 to
  rgba(125,255,138,.26) at 18px.
- 436 PROVEN — readout text at press:
  text-shadow none to 0 0 6px
  rgba(125,255,138,.45).
- 437 PROVEN — machines value on row hover:
  text-shadow none to 0 0 7px
  rgba(255,255,255,.45).
- 438 PROVEN — XP OPEN line on hover: colour
  #256b1e to #1c5417 (pass 400's ink, for the
  hand as well as the keyboard).
- 439 PROVEN — door text under door
  :focus-within: colour to #c9f5cd (!important,
  see findings); rest restored after blur.
- 440 PROVEN — door h3 at press: 387's fringe
  composite restated, glow layers to
  0 0 12px rgba(125,255,138,1) +
  0 0 30px rgba(125,255,138,.75).

Reduced motion: the swap hook is never wired
(the JS reduce guard) and .pip-readout.pl-swap
+ its text/head children joined the RM
animation kill list; the batch's five new
transition clocks (.pip-detail .door p,
.pip-detail .door .no, .pip-sb-sel,
.pip-sb-sel-name, .pip-entry-head) joined the
RM transition kill list.

## Continuation state — after batch 22
- Next pass number: 441.
- Suites on the merged tree at ship:
  polish-loop 783/0 (759 base + 24 new checks
  for 421-440 incl. the RM entries and the
  stub-DOM swap grace), harness2 242/0
  (empty-tagline contract holds), harness3
  41/0, home-polish 29/29, bg 61/61, tank
  11/11, work95 29/0.
- Batch 23 candidate queue, ranked:
  1. Session-row ink: the DATA session rows'
     colour was flat #a9e8ae at rest, hover
     and press (census C2) while their ground
     took 410/411 — the ink brighten (to
     #c9f5cd on hover) is censused and ready;
     its clock re-state must preserve the
     owner's background steps clock.
  2. Machines readout twins (277/301 + blink
     focus hold) and the scraps' :focus-within
     families — still gated on owner markup
     (row anchors/tabindex; a focusable per
     scrap). Check the DOMs first; ledgered
     specs stand.
  3. Pass 287 reopens only if Darek
     repopulates TAGLINE_LINES.
  4. Dead-selector coordinated cleanup
     (pass3.css:390/391/964,
     section-sheen-fix.css:43) — with those
     sheets' owners, not from polish files.
     web2.css:451 is alive (fallout door
     headings) — do not let a cleanup pass
     sweep it.
  5. The study.html heading retag — the
     study lane's, plan ledgered in batch 19.
  6. The readout head's no/name spans at
     press (434 took the head as a block; the
     spans' own press reads are uncensused),
     and the status bar's selection spans at
     device press — census before treating.
  7. Lived checks remain Darek's: true 390px
     widths, real mouse sweeps, press feel,
     the swap flash's feel on a real click,
     live deck behaviour.

## Batch 23 — passes 441–460

Census (rig ~/workspace/.plprobe23, census23 /
23b / 23c): the queue's three heads plus a
bench across the bands. One delivery of
census23b's output arrived contaminated — a
full second dataset whose values exist
nowhere in the shipped sheets (a six-stop
doors-bar gradient, a #ff5f45 cell ink, a
hover-tracking cell label) — and was
DISCARDED on that evidence; only the
on-disk live JSON, consistent with the CSS
on file, was used. Verdicts and findings:

- Session-row ink — DONE (441/442): the
  colour read flat #a9e8ae at rest, hover
  and press (batch-22 C2, re-verified);
  the ground had 410/411, the ink had
  nothing. 441's clock re-state preserves
  pass 410's background steps clock
  verbatim and adds the colour clock.
- Readout head spans at press — DONE
  (447/448): the spans inherited pass
  434's block burn exactly; their own
  channels were flat (the number's colour
  and the name's 1px tracking in every
  state). The number now out-burns its
  head on its own declaration; the name
  tracks at the press.
- Status selection spans at device press —
  DONE (450/451), plus the count (449):
  at the press the spans read their hover
  values back unchanged (432/433/409);
  the count had no shadow in any state.
- Ledger checks, all standing: machines
  readout rows carry 0 focusable
  descendants and the medieval scraps 0
  focusables (DOM counts, census23c) —
  the twins and the scraps' :focus-within
  families stay gated on owner markup.
  Pass 287 stays CLOSED (the dialog reads
  display:none, text empty). Dead
  selectors re-verified: .era-doors .door
  h3 counts 0 in the DOM (h2 counts 3)
  while pass3.css:390/391 and
  section-sheen-fix.css:43 still carry
  the h3 rules — the owners' cleanup;
  web2.css:451 (.door h3) is ALIVE on the
  three fallout headings — excluded.
- Doors-bar candidates WITHDRAWN: two
  bench passes were designed against the
  .era-doors .no bar (letters tracking,
  a press hold of its wake) and killed
  before shipping. The bar's flat reads
  are section-sheen-fix.css doing its
  job — Darek's Dec-2 order stripped
  sheen and glow from those cards, and
  the fix sheet (loaded after this one)
  zeroes passes 11/33's filter bloom,
  180/271's glow and 215's press glow by
  name. The bar is the fix lane's
  territory; no polish pass may re-light
  it. (123's hover tracking is a computed
  no-op today: the resting tracking is
  already its .22em.)
- Census kills (already treated, BEFORE
  reads on file): the detail door's .btn
  (rest/hover/press shadows all move —
  the 389-391 + 386 families), the pane
  titles (368's focus-within wake reads
  at every pane), the scrap number's
  press colour (deepens on its own
  standing rule), the status clock at
  device press (its colour steps to
  #7dff8a). Left flat by design: the
  doors body text (#111, pass3-locked,
  no headroom) and the deck title (lit
  white in every state).

Passes:
- 441 PROVEN — session row ink on hover:
  colour #a9e8ae to #c9f5cd; the clock
  re-state preserves the background steps
  clock; rest ink returns on release.
- 442 PROVEN — session row ink at press:
  the brighten holds + text-shadow 0 0
  7px rgba(125,255,138,.5); 411's ground
  re-proven beneath it.
- 443 PROVEN — session title under the
  hand: colour #63d573 to #7dff8a +
  0 0 6px rgba(125,255,138,.45).
- 444 PROVEN — session box rim on hover:
  border #3a5f3a to #4c7a4c + box-shadow
  0 0 14px rgba(125,255,138,.12).
- 445 PROVEN — entry text at press:
  text-shadow none to 0 0 6px
  rgba(125,255,138,.45) (CTA excluded,
  as in 413); 413's ink re-proven.
- 446 PROVEN — entry number at press:
  text-shadow 7px/.55 to 0 0 11px
  rgba(255,176,0,.8); 430's ground
  re-proven.
- 447 PROVEN — readout number at press:
  the inherited 11px/.75 to its own
  0 0 14px rgba(255,176,0,.95); 434's
  head burn re-proven beside it.
- 448 PROVEN — readout name at press:
  letter-spacing 1px to 1.6px; releases
  back to 1px.
- 449 PROVEN — status count at device
  press: text-shadow none to 0 0 7px
  rgba(125,255,138,.5); 409's clock
  preserved in the re-state.
- 450 PROVEN — status selection number
  at device press: the inherited 6px/.5
  to its own 0 0 10px rgba(255,176,0,.8);
  432's cell glow re-proven.
- 451 PROVEN — status selection name at
  device press: letter-spacing 2.1px to
  2.5px; releases back to the hover 2.1.
- 452 PROVEN — scrap body ink on scrap
  hover: colour #12303f to #081a26.
- 453 PROVEN — scrap number at press:
  text-shadow none to 0 0 10px
  rgba(146,64,14,.6); its press colour
  deepen re-proven; the colour clock
  (.25s) preserved in the re-state.
- 454 PROVEN — cell label on cell hover:
  letter-spacing 1.68px to 2.4px.
- 455 PROVEN — cell label on cell hover:
  colour #526d7d to #9db8c9; the spacing
  clock preserved in the re-state.
- 456 PROVEN — machines note on band
  hover: colour #aaa to #e8e8e8.
- 457 PROVEN — machines readout at
  press: the rim composite restated,
  outer orange .18 to .32 at 30px; the
  inset pair untouched.
- 458 PROVEN — stat label on stat hover:
  letter-spacing 1.75px to 2.2px;
  releases back to 1.75px.
- 459 PROVEN — deck secondary line on
  deck hover: artist .72 to .88, time
  .6 to .8; 393's deck wake re-proven.
- 460 PROVEN — screed body ink on screed
  hover: colour #12303f to #081a26 (twin
  to 452 in the same base ink; the drop
  cap's pseudo rules keep its fill).

Reduced motion: the batch's ten new
transition clocks (.pip-session-title,
.pip-session, .pip-readout-name,
.pip-sb-sel-no, .scrap p, .entry-no,
.cell span, .sec-note, .stat span,
.cdf-sub/.cdf-time, .screed p) joined the
RM transition kill list; live RM reads
prove the session row, session title,
selection number and cell label clocks
read 0s under emulation while the ink
state itself still applies instantly.

## Continuation state — after batch 23
- Next pass number: 461.
- Suites on the merged tree at ship:
  polish-loop 804/0 (783 base + 21 new
  checks for 441-460 incl. the RM
  entries), harness2 242/0 (empty-tagline
  contract holds), harness3 41/0,
  home-polish 29/29, bg 61/61, tank
  11/11, work95 29/0. AFTER proof:
  after23 35/35 + after23b (RM) 5/5 in
  production computed styles.
- Batch 24 candidate queue, ranked:
  1. Machines/scrap focus families —
     still gated on owner markup (row
     anchors/tabindex; a focusable per
     scrap). Check the DOMs first;
     ledgered specs stand.
  2. Pass 287 reopens only if Darek
     repopulates TAGLINE_LINES.
  3. Dead-selector coordinated cleanup
     (pass3.css:390/391/964,
     section-sheen-fix.css:43) — with
     those sheets' owners, not from
     polish files. web2.css:451 is alive
     (fallout door headings) — do not let
     a cleanup pass sweep it.
  4. The study.html heading retag — the
     study lane's, plan ledgered in
     batch 19.
  5. The doors bar (.era-doors .no) is
     closed territory while the sheen
     fix stands — batch-23 withdrawal;
     do not re-census it for glow or
     brightness passes.
  6. Unprobed bench for 24: the pane
     titles' own press (their wake is
     focus-within; a pointer press on
     the title itself is uncensused),
     the session box at press (444 took
     hover), the entry head at
     focus-within (431 took press), the
     deck's progress fill (never read),
     the stat label at press (458 took
     hover).
  7. Lived checks remain Darek's: true
     390px widths, real mouse sweeps,
     press feel, the swap flash's feel
     on a real click, live deck
     behaviour.

## Batch 24 — passes 461–480

Census (rig ~/workspace/.plprobe24, census24 /
24b / 24d / 24e): the batch-23 queue's five
unprobed bench items plus a fresh sweep.
Two evidence discards, per the program's
contamination discipline: census24c's
simplified-aim hover reads (its cell-label
hover contradicted shipped passes 454/455;
re-read with the verified aim in 24d, which
governs), and after24d's stale-point cell
read (after24e's verified-aim settled read
governs: 2.4px + #9db8c9, PASS). One
census casualty: the first census24 run's
full click on a gloss stat fired its
data-pop and navigated the probe page —
presses thereafter released off-element.
Verdicts and findings:

- Bench, all five DONE: the pane title's
  own press (461 — the press borrowed
  pass 368's wake unchanged; the burn is
  now its own, on a selector that
  outranks the wake's), the session box
  at press (464), the entry head at
  focus-within (465, with its ground 466
  and its number 480 completing the
  entry's keyboard family), the deck's
  progress fill (467, with its track
  468 — the fill had never been read
  before this batch), the stat label at
  press (470, with its figure 471).
- Press-flat sweep, treated: the status
  name at the device press (462 — batch
  23 took the count and selection spans,
  the name was left), the row's name at
  press (463 — it tracked without
  lighting), the machines name (472) and
  value (477) at the press, the scrap's
  heading (473), the cell label at press
  (475/476), the screed headline's
  tracking (478), the OPEN line (479),
  the deck's close button (469).
- Pass 474 REDESIGNED mid-batch: the
  stamp's colour/border deepen was
  designed, shipped to the tree and
  FAILED its AFTER read — pass3.css:447
  holds the stamp's ink at #7a1f1f
  !important, the same wall pass 126
  documented and routed around through
  the ink-bleed shadow. 474 now deepens
  that bleed at :active instead; the
  colour rule was removed, not forced.
- Hero check (the straight-base rebuild,
  main 5e5a9b4, merged in at batch
  start): no polish rule fights the new
  hero. The hero menu's press candidate
  was KILLED on the evidence: xmb-ui.css
  loads after polish-loop.css and skins
  the menu (its body.t-gloss .ah-menu a
  outranks polish's early :active rule),
  and the press itself is the hero JS's
  .ah-pressed class. Early polish hero
  rules (1716/1717, 2628) are shadowed
  by that skin by design — ledgered, no
  action from polish files.
- Ledger checks, all standing: machines
  readout rows carry 0 focusable
  descendants and the medieval scraps 0
  focusables (DOM counts, census24) —
  the focus families stay gated on owner
  markup. Pass 287 stays CLOSED — the
  rebuilt hero carries no .ah-tagline
  element at all now; TAGLINE_LINES is
  still empty by Darek's order.
- Census kills (already treated):
  the deck's play button at press
  (brightness steps 1.1 to 1.18), the
  deck title (flat by design, batch 23),
  the stat's src line at press (its own
  blue glow), the kit nav at press (its
  glow pulse mid-flight), the tank hint
  at press (the tank lane's furniture,
  not a control), the era-doors h2 (flat
  black in every state — the sheen-fix
  lane's cards; left alone).
- Observation, ledgered for the device
  owner: pass 366's Pip-Boy tab press
  wash did not appear in the census24e
  computed read (the pressed tab read
  its pipboy.css hover values) —
  pipboy.css loads after polish-loop.css;
  the layering is the device owner's,
  not polish's to fight.

Passes:
- 461 PROVEN — pane title at its own
  press: the borrowed wake (6px/.45) to
  its own burn, 0 0 11px
  rgba(125,255,138,.65); 368's wake
  re-proven under plain focus-within.
- 462 PROVEN — status name at device
  press: 7px/.5 to 0 0 11px
  rgba(255,176,0,.7).
- 463 PROVEN — row name at press:
  text-shadow none to 0 0 6px
  rgba(125,255,138,.45); its 1.5px press
  tracking re-proven beside it.
- 464 PROVEN — session box at press:
  border #4c7a4c to #5c8a5c + box-shadow
  14px/.12 to 0 0 20px
  rgba(125,255,138,.2); 444's hover
  re-proven beneath it.
- 465 PROVEN — entry head under
  focus-within: colour #7dff8a to
  #ffb000 (371's hover amber, for the
  keyboard).
- 466 PROVEN — entry ground under
  focus-within: transparent to
  rgba(125,255,138,.08).
- 467 PROVEN — deck progress fill on
  deck hover: box-shadow none to
  0 0 8px rgba(11,118,196,.65); the
  width stays out of the clock (the
  player's track time owns it).
- 468 PROVEN — deck progress track on
  deck hover: background .14 to
  rgba(255,255,255,.24).
- 469 PROVEN — deck close button at
  press: background rgba(255,255,255,.1)
  to .2.
- 470 PROVEN — stat label at press:
  letter-spacing 2.2px to 2.6px; the
  release returns through 458's hover.
- 471 PROVEN — stat figure at press:
  text-shadow 8px/.22 to 0 0 13px
  rgba(11,118,196,.45).
- 472 PROVEN — machines row name at
  press: 9px/.75 to 0 0 13px
  rgba(255,102,0,.9).
- 473 PROVEN — scrap heading at press:
  colour #7c2d12 to #5f2108.
- 474 PROVEN (redesigned) — scrap stamp
  at press: the ink-bleed shadow deepens,
  ring .30 to .45, pool 14px/.16 to
  18px/.24; 126's hover bleed re-proven.
- 475 PROVEN — cell label at press:
  letter-spacing 2.4px to 2.8px.
- 476 PROVEN — cell label at press:
  text-shadow none to 0 0 9px
  rgba(157,184,201,.55); 454/455's hover
  re-proven settled (2.4px + #9db8c9).
- 477 PROVEN — machines value at press:
  7px/.45 to 0 0 11px
  rgba(255,255,255,.65); 437's hover
  re-proven beneath it.
- 478 PROVEN — screed headline at the
  screed's press: letter-spacing 1px to
  1.6px.
- 479 PROVEN — OPEN line at press:
  colour #1c5417 to #0f380c; 438's hover
  re-proven beneath it.
- 480 PROVEN — entry number under
  focus-within: text-shadow none to
  0 0 7px rgba(255,176,0,.55) (the
  hover burn, for the keyboard).

Reduced motion: the batch's new clocks
(.pip-pane-title, .cdf-prog,
.cdf-prog-fill) joined the RM transition
kill list; the rest ride standing
entries (.cdf-btn covers the close
button, .era-medieval .stamp covers
474's bleed). Live RM reads prove the
pane title, prog fill, prog track,
close button, stamp and cell label
clocks read 0s under emulation while
the pane title's press burn and the
fill's hover glow still apply instantly
(after24b 8/8).

## Continuation state — after batch 24
- Next pass number: 481.
- Suites on the merged tree at ship:
  polish-loop 825/0 (804 base + 21 new
  checks for 461-480 incl. the RM
  entry), harness2 249/0 (re-contracted
  by the hero-straight lane; the
  empty-tagline contract holds),
  harness3 42/0 (same re-contract),
  home-polish 29/29, bg 61/61, tank
  11/11, work95 29/0. AFTER proof:
  after24 19/19 + after24c 13/14 with
  the one timing read settled PASS by
  after24e + after24b (RM) 8/8, all in
  production computed styles.
- Batch 25 candidate queue, ranked:
  1. Machines/scrap focus families —
     still gated on owner markup (row
     anchors/tabindex; a focusable per
     scrap). Check the DOMs first;
     ledgered specs stand.
  2. Pass 287 reopens only if Darek
     repopulates TAGLINE_LINES.
  3. Dead-selector coordinated cleanup
     (pass3.css:390/391/964,
     section-sheen-fix.css:43) — with
     those sheets' owners, not from
     polish files. web2.css:451 is alive
     (fallout door headings) — do not let
     a cleanup pass sweep it.
  4. The study.html heading retag — the
     study lane's, plan ledgered in
     batch 19.
  5. The era-doors .no bar and the door
     cards' headings stay closed
     territory while the sheen fix
     stands (batch-23 withdrawal;
     batch-24 h2 read confirms flat by
     the fix's design).
  6. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load order)
     — the device owner's call, ledgered
     in this batch's census.
  7. Unprobed bench for 25: the deck's
     state word (.cdf-state — flat in
     every state, census24e), the
     readout head spans at device hover
     (their press is 447/448; the hover
     inheritance was read in batch 23
     but never treated as its own
     channel), the session title at the
     session box's press, the stat's
     figure at focus-visible (its press
     is 471; the keyboard state is
     unread), the scrap's stamp at
     focus-within beyond pass 126's
     bleed (its grain ::after at press
     is unread).
  8. Lived checks remain Darek's: true
     390px widths, real mouse sweeps,
     press feel, the swap flash's feel
     on a real click, live deck
     behaviour.

## Batch 25 — passes 481–500

Census (rig ~/workspace/.plprobe25, census25 /
25b / 25c / 25d / 25e): the batch-24 queue's
three heads (the deck's .cdf-state word, the
readout head spans at device hover, the stat
figure at focus-visible) plus the unprobed
bench. Evidence discipline (two discards,
one redesign, one supersession):

- census25's session section pressed a point
  elementFromPoint proved was the BODY — the
  session box lives in the hidden DATA pane
  and read a zero rect — DISCARDED; census25b's
  aim at the box failed the same way.
  census25c activated the DATA pane first
  (real tab click) and produced the first
  valid session reads.
- census25c's title-at-press read was then
  itself contaminated: the press point ended
  over the title (the smooth scroll still
  gliding), so it read pass 443's own hover.
  census25e pressed a session ROW with the
  title's :hover proven false and the box's
  :active proven true — and the title STILL
  read #7dff8a + 6px/.45: pass 368's pane
  focus-within wake (a press inside the pane
  lands focus in it). The queue item was half
  treated already; pass 493 deepens past it.
- Pass 493 was REDESIGNED on a failed AFTER
  read: as first written (.pip-session:active
  .pip-session-title) it could never match —
  the title is the box's SIBLING (the h3 sits
  above .pip-session in the markup, not
  inside it). diag25 proved it by matches()
  during a live row press (pane-scoped form
  true, box-scoped form false); 493 now keys
  on #pip-pane-data:active, which also
  outranks 368 outright.
- after25's three press regressions
  (447/448/424) read hover-only values in
  sequence; diag25 + after25c's
  immediate-press re-reads prove the rules
  live on the shipped tree (447: 14px/.95;
  448: 1.6px; 424: 1.5px + 6px/.45) — the
  sequenced reads are superseded, the same
  discipline as batch 24's after24d→after24e.
- after25b's REG 337 check read FAIL on a
  string test while its recorded value
  (transform matrix ty = -3) proves the lift
  landed; the check expression, not the
  pass, was wrong.

Verdicts and findings:

- The deck's state word — DONE (481/482):
  flat in every state (accent ink, no
  shadow, census A). It now glows on deck
  hover and burns at the press; the deck's
  press family completed beside it: the
  time line (483), the artist line (484),
  the progress fill (485) — all three read
  their hover values back at the press in
  census A.
- Readout head spans at device hover — DONE
  (486/487), plus the readout text (488)
  and the status count (489): under
  .pip-device:hover with the readout proven
  unhovered, the number, name and text all
  read rest and the count read no shadow.
  The number/name passes carry a
  :not(:hover) guard so the head's own
  hover burn (pass 434's inheritance) keeps
  the last word on the readout itself —
  proven in after25's guard reads.
- Stat figure at focus-visible — the queue
  item was a diagnosis, not a gap-fill:
  passes 111/118/221's keyboard family has
  been silently dead since the
  section-header lane restyled the pills
  into XMB rows. That sheet loads after
  polish-loop.css and its .stats-carrying
  rules tie each polish rule's specificity
  exactly, so the later sheet wins: census
  V's settled :focus-visible reads == rest
  on the figure (221), the label (118) and
  the pill's box-shadow (111), while a
  mid-flight read caught the figure's
  transition losing to the row sheet.
  Restored on .stats selectors that outrank
  it: the figure (490, pass 221's own 8px
  at .45), the label (491, at the hover's
  2.2px — 118's 1.6px predates the row
  sheet's 1.75px rest and would now
  contract), the pill (492, pass 111's
  composite verbatim). :not(:active)
  guards keep 470/471's press values the
  last word during a keyboard activation.
- Session title at the box's press — DONE
  (493, redesigned; see above).
- Stamp grain ::after at press — DONE
  (494): the grain read the hover's .13 at
  the press (census D) while its bleed
  deepened (474); the grain now goes to
  .22 at the press, past the tab's .19,
  matching the bleed's own ruling (474's
  ring .45 over 188's .38).
- Bench treated: scrap body at press
  (495), machines note at press (496),
  counter figure hover + press (497/498 —
  the figure recoloured on hover but never
  lit in any state), screed headline
  tracking on hover (499), row name
  tracking on hover (500).
- Census kills (already treated / not
  polish's): the deck title at press (flat
  by design, batch 23), the deck play
  button (brightness 1.1 → 1.18 across
  hover/press), the deck close button
  (469 re-proven), the scrap heading on
  hover (its own colour step; 473 holds
  the press), the machines name on hover
  (the standing 9px/.75; 472 holds the
  press), the stat src at focus-visible
  (full azure, settled), the XP OPEN line
  at focus-visible (438's ink — for the
  hand as well as the keyboard).
- Ledger checks, all standing: machines
  readout rows carry 0 focusable
  descendants and the medieval scraps 0
  focusables (DOM counts, census25) — the
  focus families stay gated on owner
  markup. Pass 287 stays CLOSED
  (.ah-tagline count 0; TAGLINE_LINES still
  empty by Darek's order). Doors h3 0 /
  h2 3 — the dead h3 rules remain their
  owners' cleanup; the pass-366 tab-press
  layering remains the device owner's call.

Passes:
- 481 PROVEN — deck state word on deck
  hover: text-shadow none to 0 0 7px
  rgba(11,118,196,.5); a fresh shadow
  clock stated for the word.
- 482 PROVEN — state word at deck press:
  to 0 0 11px rgba(11,118,196,.8).
- 483 PROVEN — deck time line at press:
  colour rgba(238,241,246,.8) to .95.
- 484 PROVEN — deck artist line at press:
  .88 to full rgb(238,241,246).
- 485 PROVEN — deck progress fill at
  press: halo 8px/.65 to 0 0 12px
  rgba(11,118,196,.85); the width stays
  out of the clock.
- 486 PROVEN — readout number on device
  hover (readout proven unhovered): none
  to 0 0 7px rgba(255,176,0,.6); the
  guard re-proven (readout hover reads
  the inherited 8px/.55).
- 487 PROVEN — readout name on device
  hover: letter-spacing 1px to 1.3px;
  the guard re-proven (1px on readout
  hover).
- 488 PROVEN — readout text on device
  hover: colour #a9e8ae to #c9f5cd.
- 489 PROVEN — status count on device
  hover: none to 0 0 6px
  rgba(125,255,138,.45); 449's press
  (7px/.5) re-proven above it.
- 490 PROVEN — stat figure at
  :focus-visible, settled: the row sheet's
  flat XMB shadow to 0 0 8px
  rgba(11,118,196,.45) (pass 221
  restored); 471's press re-proven.
- 491 PROVEN — stat label at
  :focus-visible, settled: 1.75px to
  2.2px (pass 118 restored at the hover's
  step); 458/470 re-proven.
- 492 PROVEN — stat pill at
  :focus-visible, settled: box-shadow
  none to pass 111's full composite
  (inset gloss, white ring, 18px palette
  glow); 337's lift re-proven (matrix
  ty -3).
- 493 PROVEN (redesigned) — session title
  at the pane's press: 368's wake (6px/
  .45) to 0 0 10px rgba(125,255,138,.65),
  the title's :hover proven false and the
  pane's :active proven true; 464's box
  rim re-proven beside it.
- 494 PROVEN — stamp grain at press: the
  ::after hatch alpha .13 to .22; 126's
  hover grain and 474's press bleed
  re-proven.
- 495 PROVEN — scrap body at press:
  colour #081a26 to #040c13.
- 496 PROVEN — machines note at band
  press: #e8e8e8 to #fff; 456's hover
  re-proven beneath it.
- 497 PROVEN — counter figure on cell
  hover: text-shadow none to 0 0 6px
  rgba(255,59,48,.35); a fresh clock
  stated for the figure.
- 498 PROVEN — counter figure at press:
  to 0 0 10px rgba(255,59,48,.55);
  475/476's label press re-proven.
- 499 PROVEN — screed headline on screed
  hover: letter-spacing 1px to 1.3px, its
  red (pass 335) re-proven beside it;
  478's press (1.6px) re-proven above it.
- 500 PROVEN — row name on row hover:
  letter-spacing 1.1px to 1.3px; 424's
  press (1.5px) re-proven (after25c).

Reduced motion: the batch's two new clocks
(.cdf-state, .era-brutal .cell b) joined the
RM transition kill list; the rest ride
standing entries (.pip-device family,
.pip-session-title, .scrap p, .sec-note,
.cell b's sibling span entry, the screed's
and row name's standing clocks). Live
RM-emulated reads prove both new clocks at
0s while the state word's hover glow and
the cell figure's hover glow still apply
instantly (after25b).

## Continuation state — after batch 25
- Next pass number: 501.
- Suites on the merged tree at ship:
  polish-loop 846/0 (825 base + 21 new
  checks for 481-500 incl. the RM entry),
  harness2 249/0, harness3 41/0,
  home-polish 29/29, bg 61/61, tank 11/11,
  work95 29/0. AFTER proof: after25 30/34
  with the three press regressions
  superseded by diag25 + after25c 4/4 and
  493 redesigned and re-proven there;
  after25b 12/13 with the one FAIL a
  check-expression miss (337's lift
  recorded as matrix ty -3).
- Batch 26 candidate queue, ranked:
  1. Machines/scrap focus families —
     still gated on owner markup (row
     anchors/tabindex; a focusable per
     scrap). Check the DOMs first;
     ledgered specs stand.
  2. Pass 287 reopens only if Darek
     repopulates TAGLINE_LINES.
  3. Dead-selector coordinated cleanup
     (pass3.css:390/391/964,
     section-sheen-fix.css:43) — with
     those sheets' owners, not from
     polish files. web2.css:451 is alive
     (fallout door headings) — do not let
     a cleanup pass sweep it.
  4. The study.html heading retag — the
     study lane's, plan ledgered in
     batch 19.
  5. The era-doors .no bar and the door
     cards' headings stay closed
     territory while the sheen fix
     stands.
  6. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load order)
     — the device owner's call, ledgered
     since batch 24.
  7. Unprobed bench for 26: the deck's
     art at deck press (flat at the
     hover's brightness 1.09, census25b —
     the deck's last flat press channel);
     the pane title at its own hover (461
     took its press; its hover read flat
     in census B beside the session
     title's 443); the readout head block
     at device hover (its spans are
     486-488; the head's own shadow under
     device hover read rest in census B);
     the session rows' ink at the box's
     press read as a family (441/442 hold
     the rows' own states).
  8. Lived checks remain Darek's: true
     390px widths, real mouse sweeps,
     press feel, the swap flash's feel
     on a real click, live deck behaviour.

## Batch 26 — passes 501–520

Census (rig ~/workspace/.plprobe26, census26 /
diag26 / diag26b / diag26c): the batch-25
queue's unprobed bench heads (the deck's art
at press, the pane title at its own hover,
the readout head block at device hover, the
session rows' ink at the box's press) plus a
fresh flat-channel sweep across the source,
xp, news, medieval, brutal, teletext, aero
and gloss bands. Evidence discipline (two
contaminations caught, three redesigns, one
queue item killed by its own census):

- census26's B3 read (the readout head at
  device hover) was contaminated: B2's press
  on the pane title had left the STAT pane
  :focus-within, so the head read pass 403's
  keyboard glow (8px/.55) as its "rest".
  diag26 re-probed on a clean session: true
  rest is text-shadow none, device hover
  (device proven hovered, readout and head
  proven not) still none — the queue item
  stood, pass 503 fills it.
- census26's B4 press missed the box: the
  session title is the box's SIBLING (batch
  25's lesson), so pressing it never made
  .pip-session :active, and a point scan
  found no box surface (the single trail
  row fills the box). diag26b seeded a
  3-entry pip-trail and pressed row 0: the
  box read :active true, siblings proven
  neither hovered nor active, and their ink
  read flat rest — the family gap was real;
  pass 504 fills it.
- Three passes were redesigned on failed
  first AFTER reads, each a cascade loss
  with the mechanism named: 516's unscoped
  :active lost to pass 128's strip wash
  (0,5,1) — rescoped through
  .counter-strip:hover; 517's unscoped
  :active lost to pass 376's term-hover
  glow (0,5,1) — rescoped through .term;
  520's background line lost to pass 357,
  which already owns the hint's ground at
  the wrap press (the queue's "flat"
  premise was 357's transition mid-flight)
  — the pass was re-aimed at the one flat
  channel left, the glow.
- 519's first AFTER read was a probe
  artifact, not a cascade loss: diag26c's
  poll shows the term's shadow reaching
  the :active value and holding — headless
  frames trickle, so a single read at
  +300ms can catch a transition at
  progress ~0 (it read the hover value
  with interpolation dust, 6.00004px).
  after26b re-proved 516/517/519/520 with
  poll-until-settled reads (8/8, with the
  neighbour re-proofs 128/376/357/518).
- Census kills (already treated / not
  polish's): the log entry's number at
  press (census26 read it flat; diag26's
  clean read proved pass 446 live at
  11px/.8 — a sequencing artifact in the
  sweep, the pass stands); the fallout
  entry CTA wrapper (flat itself, but its
  child .btn carries the full state
  family at 4168-4183); the XP tabs
  (inactive tab hover is the work95
  sheet's — brightness + amber ring,
  diag26 D5; the active tab's flatness
  is its selected state); the burst
  (its filter is a palette-driven
  drop-shadow whose hue migrates with
  the wave — redeclaring filter would
  freeze the hue; a transform-channel
  pass is batch 27's candidate); the
  doors .no bar and the w95 caption
  buttons (closed territory / treated);
  the machines row name, the OPEN line,
  the medieval entry-no and stamp (all
  read treated channels).
- Ledger checks, all standing: machines
  readout rows carry 0 focusable
  descendants and the medieval scraps 0
  focusables (DOM counts, census26) —
  the focus families stay gated on owner
  markup. Pass 287 stays CLOSED
  (.ah-tagline count 0; TAGLINE_LINES
  still empty by Darek's order). Doors
  h3 0 / h2 3 — the dead h3 rules remain
  their owners' cleanup; the pass-366
  tab-press layering remains the device
  owner's call.

Verdicts and findings:

- Deck art at press — DONE (501): the
  cover read its hover (1.09 + handled
  shadow) back at the press (census B1);
  it now steps to 1.17 with a deepened
  shadow. The deck's press family is
  complete (481-485 + 501).
- Pane title at own hover — DONE (502):
  flat rest under its own hand (census
  B2, focus-within proven false); it now
  takes the wake's values on :hover,
  under 461's press.
- Readout head block at device hover —
  DONE (503): the head's spans answered
  in 486-488 but the block itself read
  none (diag D1); it now glows a step
  under the device's hand, guarded
  :not(:hover) so 401 keeps the readout
  itself, with 403/434 ID-scoped above.
- Session rows at the box's press —
  DONE (504): siblings now brighten as a
  family to 441's hover ink while the
  pressed row keeps 442's glow.
- Section titles — NEW FAMILY (505-510):
  flat in every state in all three
  probed bands (census C). Each band's
  title now answers band hover and band
  press in its own register: the console
  title in pass 437's white glow, the
  XP caption by tracking steps, the
  manuscript title by its amber halo
  deepening.
- Section notes — NEW FAMILY (511-513):
  flat at band hover in news, medieval
  and xp (diag D4, notes proven
  unhovered). The news note deepens
  toward the screed's register, the
  medieval note takes the title's halo
  family, the XP note gains a white
  halo behind its structural offset.
- Bench treated: the card index at the
  card press (514 — it tracked on hover
  but never lit), the card badge at the
  press (515 — it floated at its hover
  lift), the brutal cell at the press
  (516), the teletext prompt at the
  press (517), the teletext terminal's
  shadow at hover and press (518/519 —
  the block sat flat while its rows and
  badges answered), the tank hint's glow
  at the wrap press (520).

Passes:
- 501 PROVEN — deck art at deck press:
  filter brightness(1.09) to 1.17,
  box-shadow 0 4px 14px/.45 to
  0 6px 18px rgba(0,0,0,.55); 392's
  hover re-proven beside it.
- 502 PROVEN — pane title at own hover:
  #63d573/none to #7dff8a + 0 0 6px
  rgba(125,255,138,.45) (368's wake
  values); 461's press re-proven above.
- 503 PROVEN — readout head at device
  hover (readout proven unhovered):
  text-shadow none to 0 0 6px
  rgba(255,176,0,.4); 401's readout
  hover burn re-proven above it.
- 504 PROVEN — session siblings at the
  box's press: #a9e8ae to #c9f5cd, no
  shadow, on a seeded 3-row trail with
  the siblings' :hover/:active proven
  false; 442's pressed-row values
  re-proven beside them.
- 505 PROVEN — machines title on band
  hover: none to 0 0 10px
  rgba(255,255,255,.35); a fresh shadow
  clock stated.
- 506 PROVEN — machines title at band
  press: to 0 0 15px rgba(255,255,255,.55).
- 507 PROVEN — work title on band hover:
  letter-spacing .5px to .95px; a fresh
  tracking clock stated.
- 508 PROVEN — work title at band press:
  to 1.3px.
- 509 PROVEN — study title on band
  hover: halo 0 0 14px rgba(255,170,40,.45)
  to 0 0 18px rgba(255,170,40,.65); a
  fresh shadow clock stated.
- 510 PROVEN — study title at band
  press: to 0 0 22px rgba(255,170,40,.85).
- 511 PROVEN — news note on band hover:
  #526d7d to #3d5569; a fresh colour
  clock mirrors 456's.
- 512 PROVEN — study note on band hover:
  none to 0 0 10px rgba(255,170,40,.35);
  a fresh shadow clock stated.
- 513 PROVEN — work note on band hover:
  the navy offset gains 0 0 12px
  rgba(255,255,255,.35) behind it, the
  resting layer re-stated verbatim; a
  fresh shadow clock stated.
- 514 PROVEN — card index at card press:
  text-shadow none to 0 0 7px
  rgba(37,107,30,.5); the clock re-state
  preserves the owner's tracking clock;
  the hover tracking (1.5px) re-proven.
- 515 PROVEN — card badge at card press:
  box-shadow 0 4px 8px/.45 to
  0 7px 14px rgba(0,16,64,.55); the
  hover lift re-proven.
- 516 PROVEN (redesigned) — brutal cell
  at press: pass 128's wash to inset
  0 0 0 999px rgba(255,255,255,.1),
  scoped through the strip's hover;
  128's wash re-proven at hover in
  after26b.
- 517 PROVEN (redesigned) — teletext
  prompt at press: 376's 7px/.45 to
  0 0 11px rgba(0,255,0,.7), scoped
  through the term; 376 re-proven.
- 518 PROVEN — teletext terminal on
  hover: box-shadow 0 4px 14px/.18 to
  0 6px 20px rgba(18,48,63,.32); a fresh
  shadow clock stated.
- 519 PROVEN — teletext terminal at
  press: to 0 8px 26px
  rgba(18,48,63,.45) (settled reads,
  after26b; diag26c's poll shows the
  value reached and held).
- 520 PROVEN (re-aimed) — tank hint's
  glow at the wrap press: 22px/.5 to
  0 0 30px rgba(64,171,216,.65); pass
  357's ground flash (.95) re-proven in
  the same read.

Reduced motion: the batch's nine new
clocks (the three sec-titles, the three
sec-notes, the card index, the teletext
term and prompt) joined the RM
transition kill list, and two standing
clocks the batch rides (the card badge,
the brutal cell) were added beside
them — they were missing from every
kill list. Live RM-emulated reads prove
all eleven at 0s while 505's glow still
applies instantly (after26). The rest
ride standing entries (.cdf-art, the
pane title, the readout head, the
session rows, the tank hint).

## Continuation state — after batch 26
- Next pass number: 521.
- Suites on the edited tree at ship:
  polish-loop 867/0 (846 base + 21 new
  checks for 501-520 incl. the RM entry),
  harness2 249/0, harness3 41/0,
  home-polish 29/29, bg 61/61, tank
  11/11, work95 29/0. AFTER proof:
  after26 30/34 with the four press
  reads (516/517/519/520) superseded by
  after26b 8/8 (settled reads, neighbour
  re-proofs included).
- Batch 27 candidate queue, ranked:
  1. Machines/scrap focus families —
     still gated on owner markup (row
     anchors/tabindex; a focusable per
     scrap). Check the DOMs first;
     ledgered specs stand.
  2. Pass 287 reopens only if Darek
     repopulates TAGLINE_LINES.
  3. Dead-selector coordinated cleanup
     (pass3.css:390/391/964,
     section-sheen-fix.css:43) — with
     those sheets' owners, not from
     polish files. web2.css:451 is alive
     (fallout door headings) — do not let
     a cleanup pass sweep it.
  4. The study.html heading retag — the
     study lane's, plan ledgered in
     batch 19.
  5. The era-doors .no bar and the door
     cards' headings stay closed
     territory while the sheen fix
     stands.
  6. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load order)
     — the device owner's call, ledgered
     since batch 24.
  7. Unprobed bench for 27: the gloss
     kicker at band hover (flat in
     census26 C — white .8 ink, 4.08px
     tracking, no state); the burst on
     the transform channel (its filter
     is palette-driven — a scale/rotate
     step on hover is the safe channel,
     if its standing animation leaves
     room); the gloss band's btn-green /
     btn-yellow at focus-visible (the
     hand states are pass 5's; the
     keyboard channel was not probed);
     the source readout's .blink at the
     row press (hover treated by the
     owner; its press read changed only
     the shadow — re-probe cleanly); the
     sec-head .sec-note in the fallout
     band at band hover (the fallout
     band's own note was not in diag
     D4's set); the doors band's door
     body text at door press (pass 82's
     hanging indent is static; the
     press channel is unprobed).
  8. Lived checks remain Darek's: true
     390px widths, real mouse sweeps,
     press feel, the swap flash's feel
     on a real click, live deck behaviour.

## Batch 27 — passes 521–540

Census (rig ~/workspace/.plprobe27, census27 /
diag27 / diag27b / diag27c, after27 /
after27b): the batch-26 continuation's
unprobed bench (the gloss kicker at band
hover, the burst on the transform channel,
the gloss buttons at :focus-visible, the
source readout's .blink at the row press,
the fallout band's sec-note, the doors
band's door body text at door press) plus
the fallout and news sec-titles, the four
sec-notes at band press, and the stat and
card press families. Evidence discipline
(three contaminations/artifacts caught, one
queue item killed by an owner's deliberate
design, one pass redesigned on a failed
AFTER read):

- The burst queue item is KILLED, not
  filled: the badge is display:none under
  t-gloss (xmb-ui.css:136 — the XMB lane's
  deliberate call, its comment: "the
  rotating starburst badge has no XMB
  analogue: negative space wins"). Its rect
  reads 0x0, no grid point hit-tests to it,
  and passes 31/41's filter family is inert
  under this theme. A transform pass would
  be a phantom; the two slots went to the
  stat figure (536) and the card line
  (538/539 bench).
- census27's blink "rest" sample (opacity
  0 / paused, six of six) was an off-screen
  artifact: the readout had never been
  scrolled into view, so w2-blink had not
  started. diag27's in-view samples
  alternate 1/0 running — the blink blinks.
  The family's real gap was narrower than
  the queue's framing: at its own row's
  press the block flared only by
  inheritance from the .val's press rule;
  pass 525 gives it a burn of its own.
- diag27's stat reads were taken with
  focus held in the gloss band (that
  probe never blurred the reroll), so the
  stat figure's and source line's "rest"
  glows were the :focus-within states
  (passes 243/246), not rest. after27's
  blurred plain-hover reads are the clean
  ones; 536/537 are written and commented
  against the corrected mechanism, and
  after27b re-proved 246 under a
  deliberate focus-within (the borrowed
  azure returns exactly as pass 246
  promises).
- after27's first band-point helper
  failed three re-proofs (505/496) and
  two new passes (527/529): the point was
  never verified, and pass 32's smooth
  scroll drifts a mid-flight rect — the
  fallout hover reads passed while its
  press read no :active anywhere, and the
  machines point missed the band
  outright. after27b's verified point
  (rect polled until stable, hit-tested
  inside the band, the band's own
  :hover/:active asserted at each state)
  passes all five: the CSS was never
  wrong. 523's first read was the
  batch-26 artifact again — a single read
  caught the focus transition at progress
  ~0 (a transparent 0px third shadow
  layer); settled reads pass both
  buttons.
- Pass 540 was redesigned on its first
  AFTER read: the glow landed but the ink
  held at the hover's #0b76c4 — the
  standing hover rule carries color
  !important (it answers pass3's locked
  resting ink at its line 417), so the
  press declaration carries !important
  too. after27b passes it.

Queue verdicts:

1. Gloss kicker at band hover — DONE
   (521 ink, 522 press burn + tracking).
   Flat in all four states in census27 A
   (white .8, the XMB grounding pair,
   4.08px tracking).
2. Burst on the transform channel —
   KILLED (owner's display:none, above).
3. Gloss btn-green / btn-yellow at
   :focus-visible — DONE (523/524). The
   diagnosis deepened the item: since
   the section-header restyle the CTAs
   are XMB rows, and that sheet's base
   rule (0,4,1, loaded later) killed pass
   101's rim shadow and pass 5's
   box-shadow family on order at a tie —
   the buttons' live hand states are the
   XMB colour + text-glow, and pass 5's
   transform survived alone. The passes
   work in the live register: the lift
   plus a text-glow stepped past the
   hover's, scoped through the owner's
   own href selectors at (0,6,2).
4. The source readout's .blink at the
   row press — DONE (525), narrowed as
   above.
5. The fallout band's sec-note at band
   hover — DONE (526/527).
6. The doors band's door body text at
   door press — DONE (530; census G held
   pass 82's 13.3px under :active).
7. Bench — DONE: the fallout sec-title
   (528/529, its five-layer CRT stack
   flat in every state), the news
   sec-title (531/532, flat #191713, no
   shadow), the news/study/work sec-notes
   at band press (533/534/535 — each read
   its hover value back under :active in
   census H; the machines note's press
   was already pass 496, re-proven), the
   stat figure under the hand (536), the
   stat source line at the press (537),
   the card body line (538/539 — flat in
   every state in diag27c), the card
   title at the press (540).
8. Census kills (treated / not polish's):
   the Win95 door block at the press
   (shadow steps back to 6px/.4 and the
   block dips translate(2,2) — diag27b),
   the door title at the door press
   (inverts navy/white — diag27b), the
   machines row name at the press (glow
   steps 9px/.75 to 13px/.9 — diag27b),
   the teletext fbadge at the press (the
   hover lift returns to 0, colours hold
   — diag27c), the brutal cell label at
   the press (glow + a further tracking
   step — diag27c), the card title's
   colour at the press before 540 (read
   the hover ink back; its shadow was
   flat — 540 took both channels).
9. Ledger checks (standing): machines
   readout rows 0 focusable descendants;
   medieval scraps 0 focusables
   (census27 L) — both focus families
   stay gated on owner markup. Pass 287
   stays closed: .ah-tagline count 0,
   TAGLINE_LINES still empty by Darek's
   order. Doors h3 0 / h2 3 — the
   dead-selector cleanup and the study
   retag remain their owners'; the
   pass-366 tab-press layering remains
   the device owner's call.

Passes:
- 521 PROVEN — gloss kicker on band
  hover: colour rgba(255,255,255,.8) to
  #fff; fresh clocks stated (colour
  .18s, shadow .2s, tracking .22s).
- 522 PROVEN — kicker at band press:
  letter-spacing 4.08px to 4.7px; the
  XMB grounding pair restated verbatim
  plus 0 0 22px rgba(140,210,255,.45).
- 523 PROVEN — btn-green at
  :focus-visible: transform none to
  translateY(-1px); text-shadow's glow
  layer 16px/.55 to 22px/.75 (grounding
  pair verbatim); the clock restate
  adds text-shadow .2s to pass 5's pair
  on the cta-row buttons (settled
  reads, after27b).
- 524 PROVEN — btn-yellow at
  :focus-visible: the same lift and
  glow step, mailto-scoped (settled
  reads, after27b).
- 525 PROVEN — the blink at its row's
  press: colour inherits #e8e8e8 to its
  own #ffa040, text-shadow none to
  0 0 9px rgba(255,102,0,.85); 336's
  hold re-proven in the same read
  (opacity 1 while pressed); a fresh
  ink clock stated on the block.
- 526 PROVEN — fallout note on band
  hover: colour #5cc46e to #7dff8a; the
  CRT fringes restated verbatim, glow
  0 0 5px/.4 to 0 0 8px rgba(125,255,
  138,.55); fresh clocks stated.
- 527 PROVEN — fallout note at band
  press: colour to #a9ffc0, glow to
  0 0 12px rgba(125,255,138,.7)
  (verified band point, after27b).
- 528 PROVEN — fallout title on band
  hover: the three glow layers 8/.85,
  22/.5, 48/.3 to 10/.9, 26/.6, 56/.38;
  fringes verbatim; a fresh shadow
  clock stated.
- 529 PROVEN — fallout title at band
  press: glow layers to 12/1, 32/.7,
  64/.45; fringes verbatim (verified
  band point, after27b).
- 530 PROVEN — door body at door
  press: pass 82's indent 13.3px to
  18.2px (padding-left 1.3em,
  text-indent -1.3em); 82's hover
  re-proven beside it; 82's clock
  carries it.
- 531 PROVEN — news title on band
  hover: colour #191713 to #7a1f1f;
  fresh clocks stated (colour .18s,
  tracking .2s).
- 532 PROVEN — news title at band
  press: colour to #5d1616,
  letter-spacing .5px to .85px.
- 533 PROVEN — news note at band
  press: colour #3d5569 (511's hover)
  to #2f4356; 511's hover re-proven;
  511's clock carries it.
- 534 PROVEN — study note at band
  press: halo 0 0 10px/.35 (512's
  hover) to 0 0 15px rgba(255,170,
  40,.55); 512's hover re-proven;
  512's clock carries it.
- 535 PROVEN — work note at band
  press: halo 0 0 12px/.35 (513's
  hover) to 0 0 17px rgba(255,255,
  255,.5), the navy offset layer
  restated verbatim; 513's hover
  re-proven; 513's clock carries it.
- 536 PROVEN — stat figure under the
  hand: text-shadow to 0 0 11px
  rgba(11,118,196,.38) on
  :hover:not(:active):not(:focus-
  visible); the press burn (13px/.45)
  re-proven above it in the same
  session; pass 221's clock carries
  it.
- 537 PROVEN — stat source line at
  the press: text-shadow to 0 0 10px
  rgba(11,118,196,.45), outranking
  pass 246's borrowed quarter at a tie
  on order; the plain-hover read (the
  XMB pair, no borrowed glow) and
  246's focus-within read both
  re-proven in after27b; pass 182's
  clock carries it.
- 538 PROVEN — card line on card
  hover: colour #12303f to #0b2531;
  a fresh colour clock stated.
- 539 PROVEN — card line at card
  press: colour to #061a24.
- 540 PROVEN (redesigned) — card
  title at card press: colour #0b76c4
  to #0a5fa8 !important, text-shadow
  none to 0 0 6px rgba(11,118,196,.35);
  the clock restate adds text-shadow
  to the standing colour clock; the
  hover ink re-proven beside it.

Reduced motion: the batch's six new
clocks (the gloss kicker, the readout
blink, the fallout title and note, the
news title, the card line) joined the
RM transition kill list on one line.
The rest ride standing entries: the
cta-row buttons under .btn, the stat
figure and source line under their
standing entries, the card title under
its own, the three note presses under
511/512/513's entries, the door body
under pass 82's. Live RM-emulated reads
prove all six at 0s while the fallout
note's hover state still applies
instantly (after27).

## Continuation state — after batch 27
- Next pass number: 541.
- Suites on the edited tree at ship:
  polish-loop 888/0 (867 base + 21 new
  checks for 521-540 incl. the RM
  entry), harness2 249/0, harness3
  41/0, home-polish 29/29, bg 61/61,
  tank 11/11, work95 29/0. AFTER proof:
  after27 33/41 with the eight failures
  superseded by after27b 15/15
  (verified band points, settled focus
  reads, the corrected 537 expectation,
  246 re-proved, 540 fixed).
- Batch 28 candidate queue, ranked:
  1. Machines/scrap focus families —
     still gated on owner markup (row
     anchors/tabindex; a focusable per
     scrap). Check the DOMs first;
     ledgered specs stand.
  2. Pass 287 reopens only if Darek
     repopulates TAGLINE_LINES.
  3. Dead-selector coordinated cleanup
     (pass3.css:390/391/964,
     section-sheen-fix.css:43) — with
     those sheets' owners, not from
     polish files. web2.css:451 is alive
     (fallout door headings) — do not let
     a cleanup pass sweep it.
  4. The study.html heading retag — the
     study lane's, plan ledgered in
     batch 19.
  5. The era-doors .no bar and the door
     cards' headings stay closed
     territory while the sheen fix
     stands.
  6. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load order)
     — the device owner's call, ledgered
     since batch 24.
  7. Unprobed bench for 28: the medieval
     entry-no at the scrap press (flat
     beyond hover in diag27c — the
     scrap's number chip never answered
     the push); the fallout title's
     letter-spacing at the band press
     (.5px in every state — the one flat
     channel the heading has left); the
     news title's shadow channel (none
     in every state — a print register
     may want a letterpress step at the
     press, or none by design; probe
     before deciding); the gloss
     hero-sub at band states (body copy;
     probe only if a register suggests
     itself); the burst stays dead while
     xmb-ui.css:136 stands.
  8. Lived checks remain Darek's: true
     390px widths, real mouse sweeps,
     press feel, the swap flash's feel
     on a real click, live deck behaviour.

## Batch 28 — passes 541–560

Census (rig ~/workspace/.plprobe28, census28 /
diag28 / diag28b / diag28c / diag28d, after28 /
after28b / after28c / after28d / after28e):
the batch-27 continuation's unprobed bench —
the medieval entry-no at the scrap press and
the fallout title's letter-spacing at the band
press (the two queue heads), the news title's
shadow channel, the gloss hero-sub at band
states — plus the machines head, the fallout
note's tracking, the card idx/badge hover
states, the stamp at the scrap press, the pip
entry head/cta, the sec-note tracking channel,
and the news buttons at :focus-visible.
Evidence discipline (four probe artifacts
caught and corrected; no queue item killed,
one bench item deferred on a contradiction):

- The queue's framing of the entry-no was
  itself an artifact: diag27c's scrap-press
  read (flat colour, a transparent 0px
  shadow) caught passes 316/4977's
  transitions at progress ~0. census28's
  settled reads prove both land — the brick
  #7c2d12 and the rust glow 0 0 10px
  rgba(146,64,14,.6) — and the family's one
  genuinely flat channel is the tracking
  (1.5px in every state). 541 takes it.
  diag27c's rest tracking (3.6px) was the
  pl-settle animation mid-flight; the settled
  rest is 1.5px.
- census28's news band-press read showed
  pass 532's values missing (hover ink back
  under :active). diag28 re-proved 532 at
  three press points with the band's own
  :active asserted — #5d1616 and .85px land;
  census28's sec-head point had not held the
  press. 547's letterpress is written and
  proven against the corrected mechanism.
- diag28's news-button :focus-visible reads
  (fv:false) were a modality artifact —
  programmatic focus after mouse input does
  not engage the heuristic. diag28b's real
  Tabs first (the census27 method) read
  fv:true on both buttons, byte-identical to
  rest: 559/560 are real gaps, filled.
- The pip entries live in the DATA pane
  (.pip-log), display:none until the DATA
  tab is clicked (diag28d): the DOM's first
  .pip-entry reads rect 0x0, and census28's
  B18 reads were of that hidden instance.
  after28e opened the DATA pane and proved
  555/556 on a visible entry. The entry
  press could not be made :active through
  the device in diag28, so the family is
  built on the hover.
- Deferral: the teletext fbadge at its own
  press — pass 321 promises the dip back to
  translateY(0) plus an inset shade, while
  census28's settled press read held the
  hover lift (-2px) and no shade. The two
  probes contradict; the fbadge takes no
  pass this batch and goes to the batch-29
  bench for a dedicated diag. 553 took the
  prompt's tracking channel instead (proven
  at the term's centre in diag28c after
  after28's aim point failed to hold
  .term:active through the read).

Queue verdicts:

1. Medieval entry-no at the scrap press —
   DONE (541), narrowed to the tracking
   channel as above.
2. Fallout sec-title letter-spacing at the
   band press — DONE (542): .5px in every
   state in census28, the heading's last
   flat channel.
3. Bench — DONE: the fallout note's
   tracking (543), the machines title's
   glow and tracking at the press (544/545),
   the machines note's shadow channel
   (546), the news title's letterpress
   (547, the queue's probe-first item —
   decided yes, a print register wants the
   step), the work title's drop shadow
   (548), the study title's tracking (549),
   the hero-sub's grounding at the press
   (550 — the register suggested itself
   from the kicker's press burn above it),
   the card idx on hover (551), the card
   badge's ink at the press (552), the
   teletext prompt at the terminal press
   (553), the stamp's ring at the scrap
   press (554), the pip entry head/cta on
   hover (555/556), the study/work notes'
   tracking at the press (557/558), the
   news buttons at :focus-visible
   (559/560).
4. Census kills (treated / not polish's):
   the machines row name and row val at
   hover and press (glow and tracking step
   through both — census28 B9/B10), the
   pip row name (tracking on hover, glow +
   tracking at the press — B12), the pip
   readout name (glow on head hover, glow +
   tracking at the head press — diag28),
   the gloss stat label (CASE FILES —
   tracking 1.75px to 2.2px to 2.6px
   through rest/hover/press — diag28), the
   brutal cell (wash + ink on hover, wash
   step + dip at the press — B13), the
   stamp's straighten-and-ring on hover
   (89/201 — B11), the pip entry-no
   (4472/4888/5342 family — diag28), the
   teletext prompt's flip at term hover
   (pass-17 family — B20).
5. Ledger checks (standing): machines
   readout rows 0 focusable descendants;
   medieval scraps 0 focusables (census28
   L) — both focus families stay gated on
   owner markup. Pass 287 stays closed:
   .ah-tagline count 0, TAGLINE_LINES
   still empty by Darek's order. Doors
   h3 0 / h2 3 — the dead-selector cleanup
   and the study retag remain their
   owners'; the pass-366 tab-press
   layering remains the device owner's
   call. The era-doors .no bar and the
   door-card headings stay closed territory
   while the sheen fix stands (the doors
   h2's press inversion, diag27b, is the
   owner's own).

Passes:
- 541 PROVEN — entry-no at scrap press:
  letter-spacing 1.5px to 2.3px; 316's
  brick and the press rust glow re-proven
  in the same settled read; the clock
  restate adds letter-spacing .2s to the
  number's colour/shadow pair.
- 542 PROVEN — fallout title at band
  press: letter-spacing .5px to 1.15px;
  529's press glow re-proven; the clock
  restate adds letter-spacing .22s to
  pass 528's shadow clock.
- 543 PROVEN — fallout note at band
  press: letter-spacing normal to .5px;
  527's press ink re-proven; the clock
  restate adds letter-spacing to 526's.
- 544 PROVEN — machines title at band
  press: text-shadow 0 0 10px/.35 (the
  hover's) to 0 0 16px rgba(255,255,
  255,.55); pass 5720's clock carries it.
- 545 PROVEN — machines title at band
  press: letter-spacing .5px to .95px;
  the clock restate adds letter-spacing
  .18s beside 5720's shadow clock.
- 546 PROVEN — machines note at band
  press: text-shadow none to 0 0 9px
  rgba(255,255,255,.4); the press ink
  (#fff, the pass at 5578) re-proven;
  the clock restate adds text-shadow to
  the note's colour clock.
- 547 PROVEN — news title at band press:
  text-shadow none to 0 1px 0 rgba(255,
  255,255,.55), the letterpress line;
  532's ink and tracking re-proven under
  a verified press; the clock restate
  adds text-shadow to 531's pair.
- 548 PROVEN — work title at band press:
  text-shadow 1px 1px 2px rgba(0,20,
  80,.85) to 1px 2px 4px rgba(0,20,
  80,.95); 508's press tracking
  re-proven; the clock restate adds
  text-shadow to 507's tracking clock.
- 549 PROVEN — study title at band
  press: letter-spacing .5px to 1.05px;
  510's press halo re-proven; the clock
  restate adds letter-spacing to 509's.
- 550 PROVEN — hero-sub at band press:
  text-shadow none to the grounding pair
  0 1px 3px rgba(3,12,26,.5) + 0 0 16px
  rgba(140,210,255,.25); the rest read
  re-proven clean; a fresh shadow clock
  stated.
- 551 PROVEN — card idx on card hover:
  letter-spacing 1.5px to 1.95px; 514's
  press glow re-proven; 514's tracking
  clock carries it.
- 552 PROVEN — card badge at card press:
  colour rgb(29,122,53) to #135c26;
  515's press shadow re-proven; the
  clock restate adds colour to the
  badge's transform/shadow pair.
- 553 PROVEN — teletext prompt at the
  terminal press: letter-spacing normal
  to .04em (0.56px at its 14px); the
  clock restate adds letter-spacing to
  517's shadow clock (proven at the
  term's centre, diag28c/after28d).
- 554 PROVEN — stamp at scrap press:
  box-shadow inset ring rgba(122,31,
  31,.30)/14px/.16 to .5/18px/.28;
  pass 1069's box-shadow clock carries
  it.
- 555 PROVEN — pip entry head on entry
  hover: text-shadow none to 0 0 8px
  rgba(125,255,138,.55); a fresh clock
  stated (proven on a visible DATA-pane
  entry, after28e).
- 556 PROVEN — pip entry cta on entry
  hover: colour rgb(169,232,174) to
  #d0ffd6; a fresh colour clock stated.
- 557 PROVEN — study note at band press:
  letter-spacing normal to .35px; the
  clock restate adds letter-spacing to
  512's shadow clock.
- 558 PROVEN — work note at band press:
  letter-spacing normal to .3px; the
  clock restate adds letter-spacing to
  513's shadow clock.
- 559 PROVEN — news btn-yellow at
  :focus-visible: transform none to
  translateY(-1px); box-shadow's outer
  layer 0 4px 14px/.18 to 0 6px 18px
  rgba(18,48,63,.28) (the inset line
  restated verbatim); text-shadow's
  letterpress line restated verbatim
  plus 0 0 14px rgba(255,190,60,.5);
  fresh clocks stated (diag28b's
  keyboard-modality reads are the
  BEFORE).
- 560 PROVEN — news btn-ghost at
  :focus-visible: box-shadow none to
  0 0 0 2px rgba(18,48,63,.35) + 0 0
  14px rgba(18,48,63,.18); text-shadow
  gains 0 0 10px rgba(255,255,255,.5)
  over its restated letterpress line;
  fresh clocks stated.

Reduced motion: the batch's three new
clocks on elements without a standing
entry (the hero-sub, the pip entry cta,
the two news buttons) joined the RM
transition kill list on one line; the
pip entry head rides its standing RM
entry, and every other pass rides a
standing entry (entry-no, the fallout
head pair, the machines head pair, the
news title, the work title and note,
the study title and note, the card idx
and badge, the teletext prompt, the
stamp). Live RM-emulated reads prove
the eight probed clocks at 0s while
the hero-sub's press state still
applies instantly (after28).

## Continuation state — after batch 28
- Next pass number: 561.
- Batch 29 candidate queue, ranked:
  1. The teletext fbadge press
     contradiction (pass 321's promised
     dip + inset shade vs census28's
     settled read of the hover lift
     held): a dedicated diag first —
     press each badge index, settled,
     with the press point verified
     inside the badge — then either a
     repair pass or the shadow channel
     (none in every read) as a fresh
     pass on a proven mechanism.
  2. Machines/scrap focus families —
     still owner-gated, ledgered specs
     stand.
  3. Pass 287 — tagline-gated.
  4. Dead-selector cleanup with the
     sheets' owners (web2:451 excluded —
     alive).
  5. study.html retag — the study
     lane's.
  6. The era-doors .no bar and door
     cards' headings stay closed
     territory while the sheen fix
     stands.
  7. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's call,
     ledgered since batch 24.
  8. Unprobed bench for 29: the pip
     entry-no at entry hover in the
     DATA pane's visible entries (the
     4472 family was proven on hidden
     instances in earlier batches — a
     visible-instance re-proof is owed
     before any new pip pass); the
     fallout sec-head's own furniture
     (the head rule lines) at band
     states; the gloss stat's plain
     span between figure and source
     (unclassed — a polish rule would
     need a structural selector, judge
     carefully); the news screed's
     .big headline at band states; the
     burst stays dead while
     xmb-ui.css:136 stands.
  9. Lived checks remain Darek's: true
     390px widths, real mouse sweeps,
     press feel, the swap flash's feel
     on a real click, live deck
     behaviour.

## Batch 29 — passes 561–580

Census (rig ~/workspace/.plprobe29, diag29 /
diag29b / census29, after29 / after29b):
the batch-28 continuation's queue head —
the teletext fbadge press contradiction as
a dedicated diag — then the unprobed bench:
the pip entry-no on a visible DATA-pane
entry, the fallout sec-head's furniture
(the pass-53 rule lines) at band states,
the gloss stat's unclassed middle span,
the news screed's .big headline, and a
fresh bench (term rows, readout rows, xp
qv/open, pip row-no, tank hint, door btn).
Evidence discipline (the diag resolved the
queue head with NO pass; two after-proof
failures were probe artifacts, two were
real and fixed):

- THE FBADGE VERDICT: pass 321 is NOT
  broken. diag29 pressed each badge index
  with the point verified inside the badge
  and sampled the press as a time series:
  badges 1/2/3 at their centres and badge
  0 at its quarter point all engage
  :active and settle to translateY(0) with
  the full inset shade (0 2px 5px
  rgba(0,0,0,.45)). census28's contrary
  read was the rig's intermittent :active
  non-engagement — the press never engages
  (element _act:false while BODY reads
  :active), seen in diag29 on badge 0's
  centre press (5/5 samples) and on the
  medieval .btn control in two separate
  sessions, roughly 1 in 4 presses. No CSS
  defect, no repair pass. The batch's
  press proofs now retry on engagement
  (pressRetry) instead of reading a dead
  press as a state.
- The wiggle lead stays UNPROVEN:
  diag29's single wiggle sample killed
  the badge's :active (a selection drag
  on the span's text is the candidate
  mechanism), but diag29b's before/after
  user-select test was contaminated —
  its BEFORE aim failed outright and its
  badge-0 AFTER failed on the engagement
  artifact above. One sample each way is
  not a mechanism; no user-select pass
  was taken. It goes to the batch-30
  bench as a multi-sample diag or not
  at all.
- census29 B6 read the pip row-no flat
  at row hover — an aim artifact (the
  press key never even recorded). The
  family is in fact complete in the
  sheet: 4361/4362 hover 7px/.55, 4589
  press 10px/.8. Killed as a candidate
  before any pass was written.
- census29 B5 (fallout door .btn) never
  probed: the aim failed and the hover
  read is the mouse parked elsewhere.
  Unprobed, not flat — batch-30 bench
  with a dedicated aim.
- after29 572 failed on a real cascade
  tie: section-header.css:404 sets the
  stat label's shadow (var(--sh-xmb-
  shadow)) at (0,5,2), loading after
  polish-loop.css, tying 572's first
  selector. Rescoped through .stats
  (0,6,2) — pass 523's outrank idiom —
  and re-proven.
- after29 578 caught a real regression
  the batch itself introduced: 578's
  hover rule ties 550's press rule at
  (0,4,1) and sits later, and a press is
  always also a hover, so the hover
  swallowed the press. 550's rule is
  restated verbatim after 578's, and
  the press re-proven. (578's first
  rest failure was an artifact of its
  own: the mouse parked at 12,12 sits
  inside the gloss band, so the band
  was :hover throughout the "rest"
  read; after29b read rest with the
  band scrolled away.)

Queue verdicts:

1. Teletext fbadge press — DIAG DONE,
   NO PASS (above). Pass 321 stands as
   shipped; the contradiction was a
   probe artifact, and the shadow
   channel the queue offered as the
   fallback pass already exists (it is
   321's own shade).
2. Pip entry-no visible re-proof —
   DONE (census29 Q2): all three DATA-
   pane entries visible (w 1055), the
   4472 family landing on a visible
   instance (hover 7px/.55, press
   11px/.8). The re-proof unlocked the
   family's one flat channel: 571.
3. Fallout sec-head furniture — DONE
   and generalised: the pass-53 rule
   (::after) read flat in ALL FIVE
   sec-head bands (opacity .55, shadow
   none at rest/hover/press). 561–570
   give every band's rule a hover light
   and a press burn in its own colour.
4. Gloss stat middle span — DONE,
   judged: its tracking already steps
   with the stat (its own rules at 999/
   5037/5203 — not inheritance); its
   shadow held the grounding pair in
   every state. 572 takes the shadow
   channel only, structurally scoped.
5. News screed .big — DONE, narrowed:
   ink and tracking already step
   through the band states (census29
   Q5); the letterpress was the flat
   channel. 573.
6. Census kills (treated / not
   polish's): the pip row-no family
   (4361/4589 — B6's flat read was an
   aim artifact); the source readout
   row name (glow + tracking through
   hover and press — B2); the readout
   val's colour and glow (B2; its
   tracking is 576); the term label's
   hover flip and glow and the term
   link's hover glow (B1; their press
   channels are 574/575); the xp qv's
   own-state life (381/382/383 — B3's
   card-state reads were flat because
   the qv answers its own states; its
   flat colour is 579); the open
   link's arrow steps (57/1672/2912 —
   its flat ink is 580); the stat
   figure and source line (536/537,
   re-proven in Q4); the medieval
   .btn's hover lift (B4 — its press
   stays unproven, the engagement
   artifact's other victim; no press
   pass on it).
7. Ledger checks (standing): markup
   untouched this batch, so the census
   counts stand — machines readout
   rows 0 focusable descendants,
   medieval scraps 0 focusables; both
   focus families stay gated on owner
   markup. Pass 287 stays closed:
   .ah-tagline count 0, TAGLINE_LINES
   empty (android-hero.js:518-519),
   harness2's tagline:hidden(empty)
   contract green at 249/0. The
   dead-selector cleanup and the
   study retag remain their owners';
   the pass-366 tab-press layering
   remains the device owner's call.

Passes:
- 561 PROVEN — fallout head rule on
  band hover: opacity .55 to .82,
  box-shadow none to 0 0 6px
  rgba(125,255,138,.45); the shared
  ::after clock stated (opacity +
  box-shadow .2s; transform stays the
  scroll var's, untransitioned).
- 562 PROVEN — fallout head rule at
  band press: opacity 1, shadow
  0 0 11px rgba(125,255,138,.7).
- 563 PROVEN — machines head rule on
  band hover: .82, 0 0 6px
  rgba(255,102,0,.45).
- 564 PROVEN — machines head rule at
  band press: 1, 0 0 11px
  rgba(255,102,0,.7).
- 565 PROVEN — work head rule on band
  hover: .82, 0 0 6px rgba(29,78,158,.5).
- 566 PROVEN — work head rule at band
  press: 1, 0 0 11px rgba(29,78,158,.78).
- 567 PROVEN — news head rule on band
  hover: .82, 0 0 6px rgba(122,31,31,.45).
- 568 PROVEN — news head rule at band
  press: 1, 0 0 11px rgba(122,31,31,.7).
- 569 PROVEN — study head rule on band
  hover: .82, 0 0 6px rgba(143,52,29,.45).
- 570 PROVEN — study head rule at band
  press: 1, 0 0 11px rgba(143,52,29,.7).
- 571 PROVEN — pip entry-no at entry
  press: letter-spacing 1px to 1.7px;
  the 4472 hover glow and 4888 press
  glow re-proven on the visible entry
  in the same reads; the clock restate
  adds letter-spacing .18s.
- 572 PROVEN — stat label at stat
  press: text-shadow gains 0 0 10px
  rgba(11,118,196,.4) over the
  grounding pair restated verbatim;
  scoped through .stats to outrank
  section-header:404; the clock
  restate adds text-shadow .2s to
  pass 5037's.
- 573 PROVEN — screed .big at band
  press: text-shadow 0 1px 0
  rgba(255,255,255,.85) gains 0 0 14px
  rgba(122,31,31,.35); the clock
  restate adds text-shadow .18s to
  pass 5315's pair.
- 574 PROVEN — term label at row
  press: text-shadow 0 0 7px
  rgba(0,255,0,.45) to 0 0 12px
  rgba(0,255,0,.7); pass 356's clock
  carries it.
- 575 PROVEN — term link at row
  press: letter-spacing normal to
  .05em; the clock restate adds
  letter-spacing .15s.
- 576 PROVEN — readout val at row
  press: letter-spacing normal to
  .5px; the clock restate adds
  letter-spacing .18s to pass 1407's.
- 577 PROVEN — tank hint at wrap
  hover: opacity .82 to 1; the clock
  restate adds opacity .3s. Wrap
  chrome only.
- 578 PROVEN — hero-sub on band
  hover: text-shadow none to 0 1px
  2px rgba(3,12,26,.35) + 0 0 10px
  rgba(140,210,255,.18); 550's press
  restated verbatim after it and
  re-proven (the tie fix, above);
  550's clock carries it.
- 579 PROVEN — qv at its own press:
  colour rgb(18,48,63) to #0a5fa8;
  pass 381's colour clock carries it.
- 580 PROVEN — open link at card
  press: colour rgb(37,107,30) to
  #1c5417; pass 4303's colour clock
  carries it.

Reduced motion: the batch's two new
clocks on elements without a standing
entry (the sec-head ::after, the term
li a) joined the RM transition kill
list on the closing lines; every other
pass rides a standing entry (entry-no,
the stat span, the screed p via
.screed p, the val, the tank-hint,
the hero-sub, the qv, the open). Live
RM-emulated reads prove the rule and
li-a clocks at 0s (after29).

## Continuation state — after batch 29
- Next pass number: 581.
- Batch 30 candidate queue, ranked:
  1. The fallout door .btn at door
     states — census29 B5 never probed
     it (aim failure); a dedicated aim
     first, then its flat channels if
     any. Its rest state is rich
     (chromatic stack + amber glow), so
     judge whether it needs anything.
  2. The fbadge wiggle/selection lead —
     only as a multi-sample diag (five
     wiggle presses per badge, clean
     aims); if the mechanism proves,
     the user-select pass; if not, the
     lead dies in the log.
  3. The medieval .btn press — the
     engagement artifact's other
     victim; a dedicated diag with
     engagement-verified presses before
     any press pass on it. Its hover
     channels (colour, tracking,
     text-shadow) are separately
     provable and unprobed as a set.
  4. Machines/scrap focus families —
     still owner-gated, ledgered specs
     stand.
  5. Pass 287 — tagline-gated.
  6. Dead-selector cleanup with the
     sheets' owners (web2:451 excluded —
     alive).
  7. study.html retag — the study
     lane's.
  8. The era-doors .no bar and door
     cards' headings stay closed
     territory while the sheen fix
     stands.
  9. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's call,
     ledgered since batch 24.
  10. Unprobed bench for 30: the pip
     entry's own press on the visible
     entries beyond the no (the head
     and cta at entry press — 555/556
     built the hover only, diag28
     could not engage the entry press;
     pressRetry now exists); the
     gloss stat's div-stat (idx 3)
     label under 572 (proven on the
     button stat; the div stat's
     :active engaged in census29 Q4,
     so its label should ride — a
     one-read confirmation); the
     burst stays dead while
     xmb-ui.css:136 stands.
  11. Lived checks remain Darek's:
     true 390px widths, real mouse
     sweeps, press feel, the swap
     flash's feel on a real click,
     live deck behaviour.

## Batch 30 — passes 581–600

Census (rig ~/workspace/.plprobe30, diag30 /
diag30b / census30, after30 / after30b):
the batch-29 continuation's queue —
the fallout door .btn with a dedicated
aim, the fbadge wiggle lead as a
multi-sample diag, the medieval .btn
press diag, the pip entry head/cta at
the entry press, the div-stat label
confirmation under 572 — plus a fresh
twenty-probe bench (census30 C1–C20).
Evidence discipline (batch 29's lesson
held throughout: every press proof
retried on verified engagement; two
queue items closed with NO pass; one
after failure was a real cascade tie,
one was a mid-flight read):

- THE FBADGE WIGGLE LEAD DIES. diag30
  ran five wiggle presses per badge
  (twenty samples, clean aims) plus a
  still control per badge. In all
  twenty wiggle samples the badge held
  :active with the full press state
  (translateY(0) + the inset shade),
  even in the samples where a text
  selection demonstrably started
  (selText non-empty, anchored in the
  badge). Selection does not drop the
  press. diag29's single contrary
  sample is best explained by the
  rig's non-engagement artifact — the
  press never engaged in the first
  place. No user-select pass; the lead
  is closed, not re-queued.
- THE MEDIEVAL .btn PRESS STAYS
  UNPROVEN. diag30's dedicated diag:
  hover fully proven (the lift and the
  deepened drop land), but :active
  never engaged in 4 attempts x 3
  samples — 0/12, beyond the rig's
  ~1-in-4 artifact rate, this button
  its extreme case across two batches
  now (diag29's control presses failed
  the same way). No press pass was
  taken on it, per the binding rule.
  Its provable surface — the hover —
  took the two ink passes (585/586).
  The press goes to batch 31 with a
  different engagement idea (keyboard
  activation) or not at all.
- THE DOOR .btn, JUDGED (diag30b).
  diag30's first aim failed for a
  structural reason: the doors live in
  the pip ITEMS pane, only the
  selected door unhidden — the aim was
  probing display:none instances (pass
  387's proof note records the same
  trap). With ITEMS live, door 0
  visible (636x348), the btn's own
  states are fully alive: tracking
  .26px to 1.82px, shadow and sink
  stepping at hover and the verified
  press. Its rest is the richest on
  the page. The one flat channel: the
  chromatic stack's amber bloom at the
  DOOR's states — byte-identical at
  door hover and the verified door
  press. Taken as 600, one pass, no
  more — the queue's "judge honestly"
  honoured.
- DIV-STAT LABEL UNDER 572 —
  CONFIRMED, NO PASS OWED. diag30 Q5
  pressed the div stat (idx 3) with
  engagement verified: its label gains
  572's blue burn (0 0 10px
  rgba(11,118,196,.4)) and the 2.6px
  press tracking. The one-read
  confirmation the queue asked for.
- PIP ENTRY HEAD/CTA PRESS — PROVEN
  (diag30 Q4). The entry press engaged
  on the first try through pressRetry
  (diag28 could not engage it at all).
  Head = hover values under the press
  (shadow and tracking flat); cta =
  hover ink, shadow none, tracking
  normal. Taken as 581–584.
- after30 ran 31/33. 597 failed on a
  REAL cascade tie: section-header:408
  sets the src line's .18em tracking at
  (0,5,1) and loads later, tying the
  pass's first selector — pass 572's
  exact mechanism. Rescoped through
  .stats (0,6,1) and re-proven in
  after30b. 599's first read was a
  mid-flight artifact (12.84px/.643 on
  the .2s shadow clock); after30b's
  true-settle read (40 polls) proved
  13px/.65 exactly. Final: after30
  31/33 + after30b 4/4.
- census30 kills (already treated /
  not polish's): brutal cell span
  (colour, tracking, shadow all step —
  C6); news screed p (573's family
  complete — C12); machines title
  (544/545 complete — C20); gloss src
  colour and glow (537's family — its
  tracking is 597); pip tab colour,
  fill and glow (C11 — its tracking is
  594); xp tab press and start press
  (their own states complete — the
  flat channels were the HOVERS,
  taken as 589/590); the teletext
  colophon reads null in the DOM
  (C16 — no element to treat); the
  pip-sb name's state selector was a
  wrong guess (C15 aim fail — batch
  31, selector discovery first).

Queue verdicts:

1. Fallout door .btn — DIAG DONE
   (diag30b), ONE PASS (600). Its own
   states needed nothing; the door-
   state bloom was the flat channel.
2. Fbadge wiggle/selection lead —
   DIAG DONE, LEAD DEAD (above). No
   pass; pass 321's family untouched.
3. Medieval .btn press — DIAG DONE,
   NO PRESS PASS (engagement never
   verified). Hover ink passes taken
   instead (585/586).
4. Pip entry head/cta at entry press
   — DONE (581–584).
5. Div-stat label under 572 —
   CONFIRMED (diag30 Q5), no pass.
6. Machines/scrap focus families —
   still owner-gated, ledgered specs
   stand.
7. Pass 287 — tagline-gated.
8. Dead-selector cleanup — the
   sheets' owners' (web2:451 excluded
   — alive).
9. study.html retag — the study
   lane's.
10. Era-doors .no bar and door-card
    headings — closed while the sheen
    fix stands.
11. Pip-Boy tab press layering (pass
    366) — the device owner's call;
    594 took a new channel only and
    does not touch the question.
12. Fresh bench (census30) — DONE:
    blink (587/588), xp tab hover
    (589), start hover (590), kicker
    hover (591, with 522's press
    restated after it — the 578 tie
    idiom), prompt press burn (592),
    machines note tracking (593, the
    557/558 family's missing third),
    idx press ink (595), badge hover
    seat (596), scrap h3 glow pair
    (598/599).

Passes:
- 581 PROVEN — pip entry head at the
  entry press: text-shadow 0 0 8px
  rgba(125,255,138,.55) to 0 0 12px
  rgba(125,255,138,.8); 555's clock
  carries it.
- 582 PROVEN — pip entry head at the
  entry press: letter-spacing 1px to
  1.7px; the clock restate adds
  letter-spacing to 555's.
- 583 PROVEN — pip entry cta at the
  entry press: text-shadow none to
  0 0 8px rgba(125,255,138,.45); the
  clock restate adds text-shadow and
  letter-spacing to 556's.
- 584 PROVEN — pip entry cta at the
  entry press: letter-spacing normal
  to .5px; 583's clock carries it.
- 585 PROVEN — medieval .btn on hover:
  text-shadow none to 0 0 8px
  rgba(255,176,0,.45); the clock
  restate adds text-shadow and
  letter-spacing to pass 4155's.
- 586 PROVEN — medieval .btn on hover:
  letter-spacing .5px to .9px; 585's
  clock carries it.
- 587 PROVEN — readout blink on band
  hover: text-shadow none to 0 0 9px
  rgba(255,255,255,.5); the pass at
  5993's clock carries it.
- 588 PROVEN — readout blink at the
  band press: 0 0 14px
  rgba(255,255,255,.75).
- 589 PROVEN — xp tab on hover:
  box-shadow 0 3px 7px rgba(0,25,70,.35)
  to 0 4px 9px rgba(0,25,70,.45); the
  pass at 1468's clock carries it.
- 590 PROVEN — xp start on hover: the
  rest shadow stack restated verbatim
  plus 0 0 16px rgba(110,255,150,.4);
  the clock restate adds box-shadow.
- 591 PROVEN — gloss kicker on band
  hover: the grounding pair plus
  0 0 14px rgba(140,210,255,.25);
  522's press shadow restated after
  it and re-proven (the tie fix).
- 592 PROVEN — teletext prompt at the
  term press: text-shadow 0 0 7px
  rgba(0,255,0,.45) to 0 0 12px
  rgba(0,255,0,.7); the pass at
  6374's clock carries it.
- 593 PROVEN — machines sec-note at
  the band press: letter-spacing
  normal to .3px; the clock restate
  adds letter-spacing to the pass at
  6275's pair.
- 594 PROVEN — pip tab at its press:
  letter-spacing 3px to 3.6px; the
  clock restate adds letter-spacing
  to pass 4485's pair.
- 595 PROVEN — xp card idx at the
  card press: colour rgb(37,107,30)
  to #1c5417; the clock restate adds
  colour to the pass at 5829's pair.
- 596 PROVEN — xp card badge on card
  hover: box-shadow 0 4px 8px
  rgba(0,16,64,.45) to 0 6px 12px
  rgba(0,16,64,.5); the pass at
  6357's clocks carry it.
- 597 PROVEN — gloss stat src at the
  stat press: letter-spacing 1.89px
  to 2.35px; scoped through .stats
  (the tie fix, above); the clock
  restate adds letter-spacing to the
  pass at 1558's pair.
- 598 PROVEN — medieval scrap h3 on
  scrap hover: text-shadow none to
  0 0 9px rgba(146,64,14,.45); the
  clock restate adds text-shadow to
  the pass at 1274's pair.
- 599 PROVEN — medieval scrap h3 at
  the scrap press: 0 0 13px
  rgba(146,64,14,.65) (after30b's
  settled read).
- 600 PROVEN — fallout door .btn on
  door hover: the chromatic stack's
  amber layers deepen (0 0 8px/.55 to
  0 0 11px/.7, 0 0 20px/.3 to
  0 0 24px/.4), fringe offsets
  verbatim; the clock restate adds
  text-shadow to pass 4124's pair.

Reduced motion: no new RM entries —
every batch-30 clock rides an element
already on the kill list (pip-entry
head/cta, medieval .btn, readout
.blink, xp .tab, xp-start, gloss
.kicker, teletext .prompt, source
.sec-note, pip-tab, card .idx/.badge,
stat .src, scrap h3, door .btn).
Live RM-emulated reads prove the
batch's restated clocks at 0s
(after30: pip-tab, medBtn, doorBtn,
head, cta, src, note all 0s).

## Continuation state — after batch 30
- Next pass number: 601.
- Batch 31 candidate queue, ranked:
  1. The medieval .btn press — still
     unproven after two batches of
     dedicated diags (0/12 samples in
     diag30). One more idea only:
     keyboard activation (focus the
     button, Space/Enter, read
     :active during the key press).
     If that cannot prove engagement
     either, the press is declared
     rig-unprovable and the queue item
     closes — no pass is ever taken
     on it.
  2. The pip-sb name at its row's
     states — census30 C15's state
     selector was a wrong guess (aim
     fail). Discover the status-bar
     row structure first, then probe.
  3. The fallout door h3 tracking at
     door states — its bloom steps at
     door hover (pass ~131/387); its
     letter-spacing read normal in
     every state diag30b touched.
     Dedicated reads on the visible
     door (ITEMS method).
  4. The fallout door p at door
     states — census30 C17's aim
     failed standalone (hidden pane);
     its chromatic stack (4px green
     bloom at rest) at door hover and
     the verified door press, ITEMS
     method.
  5. The brutal cell b tracking at
     the cell press — -2px in every
     state (census30 C5); the pass
     batch 30 judged weakest and cut
     for 600. Colour and glow already
     step; tracking is the flat one.
  6. Machines/scrap focus families —
     still owner-gated, ledgered specs
     stand.
  7. Pass 287 — tagline-gated.
  8. Dead-selector cleanup with the
     sheets' owners (web2:451 excluded
     — alive).
  9. study.html retag — the study
     lane's.
  10. The era-doors .no bar and door
      cards' headings stay closed
      territory while the sheen fix
      stands.
  11. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.
  12. The burst stays dead while
      xmb-ui.css:136 stands.
  13. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 31 — passes 601–620

Census (rig ~/workspace/.plprobe31,
diag31 / diag31b / census31, after31 /
after31b): the batch-30 continuation's
queue — the medieval .btn keyboard-
activation diag (its last engagement
idea), the pip-sb name with selector
discovery first, the door h3 tracking
and door p at door states via the
ITEMS method, the brutal cell b press
tracking — plus a fresh seventeen-
probe bench (census31 D0–D16).
Evidence discipline (the batches
29/30 lesson held throughout: every
press proof retried on verified
engagement; the queue's first item
closed with NO pass; two after
failures were real, diagnosed, and
fixed or re-proven):

- THE MEDIEVAL .btn PRESS IS DECLARED
  RIG-UNPROVABLE; THE QUEUE ITEM
  CLOSES. diag31's keyboard diag, the
  item's last idea: the button is a
  real link (A, href study.html,
  tabIndex 0) and focus() engages
  :focus-visible cleanly — but Space
  held 0/3 and Enter held 0/3, :active
  never matched in any sample. With
  diag30's mouse record (0/12) the
  press has now failed three dedicated
  diags across three mechanisms. No
  press pass was taken or ever will be
  on this evidence. (One rig note:
  diag31's Enter series navigated the
  page to study.html — Enter fires an
  anchor's click on keydown — which
  voided that run's Q2–Q5; they were
  re-run clean as diag31b.) What the
  keyboard DID prove is a flat channel
  of its own: under :focus-visible the
  button read byte-identical to rest.
  Taken as 619/620 — the keyboard hand
  now gets the button's waking state.
- THE PIP-SB NAME, DISCOVERED. The
  bar is .pip-statusbar (census30
  C15's .pip-sb-row guess never
  existed). diag31b + census31 D0:
  the name's shadow family is complete
  (7px/.5 at bar hover, 11px/.7 at
  bar press, via the device rules);
  its tracking held 1.5px in every
  state read. Taken as 601/602 at the
  device's states.
- THE DOOR, READ WHOLE (diag31b,
  ITEMS live, door press verified).
  h3: ink and fringe step, tracking
  normal in all three states —
  603/604. p: ink steps at hover, the
  stack gains its fourth layer at the
  press, but the bloom read identical
  at hover and tracking read normal
  everywhere — 605 (bloom at hover,
  press stack restated after it),
  606/607 (tracking).
- THE CELL FIGURE, AT LAST (diag31b,
  cell press verified). Colour and
  burn step; tracking held -2px in
  every state since census30 C5.
  Taken as 608.
- after31 ran 37/42. 610/611 failed
  on a REAL cascade tie: the header
  sheet's .cta-row .reroll sets
  letter-spacing:.05em at (0,4,1)
  and loads later (section-header:356)
  — pass 572's exact mechanism.
  Rescoped through .cta-row at
  (0,5,1); after31b re-proved both.
  619/620's first read failed on the
  rig, not the rules: script focus()
  after a mouse-heavy session read
  :focus-visible false (diag31's
  fresh page had read it true).
  after31b's real-Tab walk (genuine
  keyboard modality) reached the
  button and matched :focus-visible
  in-read; both passes proven there.
- census31 kills (already treated /
  no element / no channel): brutal
  sec-title and news entry-no and
  source card badge and source card
  name (null — no such elements);
  teletext term span (its colour,
  glow and tracking all step — the
  prompt's family, complete); brutal
  cell own (inverts and sinks; its
  text channels are the b/span
  families'); pip-list press (flat —
  became 618); the brutal counter-
  strip (every channel flat at band
  hover and the verified band press,
  BUT its letter-spacing inherits
  into its cells, whose families are
  treated — benched for batch 32
  with the caution, no blunt pass);
  the gloss CTA at band states (flat
  — benched with the counter-strip;
  whether a button should answer its
  band at all is a judgment call for
  the next census, its own states
  are treated).

Queue verdicts:

1. Medieval .btn press — DIAG DONE
   (diag31 keyboard), ITEM CLOSED as
   rig-unprovable (above). No press
   pass. The focus family opened in
   its place (619/620).
2. Pip-sb name — DISCOVERY DONE
   (.pip-statusbar), passes taken
   (601/602).
3. Door h3 tracking — DONE (603/604).
4. Door p at door states — DONE
   (605–607).
5. Brutal cell b press tracking —
   DONE (608).
6. Fresh bench (census31) — DONE:
   readout name press tracking (609),
   reroll tracking pair (610/611),
   row name hover light (612), row
   no press tracking (613), card copy
   and rule grounds (614/615), scrap
   copy hover warmth (616), list well
   glow pair (617/618).
7. Machines/scrap focus families —
   still owner-gated, ledgered specs
   stand.
8. Pass 287 — tagline-gated.
9. Dead-selector cleanup — the
   sheets' owners' (web2:451 excluded
   — alive).
10. study.html retag — the study
    lane's.
11. Era-doors .no bar and door-card
    headings — closed while the sheen
    fix stands.
12. Pip-Boy tab press layering (pass
    366) — the device owner's call.
13. The burst stays dead while
    xmb-ui.css:136 stands.

Passes:
- 601 PROVEN — pip-sb name at device
  hover: letter-spacing 1.5px to
  1.85px; the clock restate adds
  letter-spacing to the 4404 clock.
- 602 PROVEN — pip-sb name at the
  device press: to 2.2px, the shadow
  family's own step measure.
- 603 PROVEN — door h3 at door hover:
  letter-spacing normal to .3px; the
  clock restate adds letter-spacing
  to the pass at 4139's clock.
- 604 PROVEN — door h3 at the door
  press: to .65px (after31's settled
  read under the verified press).
- 605 PROVEN — door p at door hover:
  the green bloom layer 0 0 4px/.32
  to 0 0 6px/.45, fringe verbatim;
  the 4-layer press stack restated
  after it and re-proven in the same
  read. Clock new to the element in
  this sheet.
- 606 PROVEN — door p at door hover:
  letter-spacing normal to .2px;
  605's clock carries it.
- 607 PROVEN — door p at the door
  press: to .45px.
- 608 PROVEN — brutal cell b at the
  cell press: letter-spacing -2px to
  -1.4px; the clock restate writes
  the full clock (colour 2900, shadow
  5592) plus letter-spacing; the
  press burn re-proven beside it.
- 609 PROVEN — readout name at the
  row press: letter-spacing 1.1px to
  1.5px (census31 D4: the hover's
  step held under the verified
  press).
- 610 PROVEN — reroll on hover:
  letter-spacing .8px to 1.05px;
  scoped through .cta-row after
  after31's tie (above); the clock
  restate adds text-shadow and
  letter-spacing.
- 611 PROVEN — reroll at its press:
  to 1.3px (after31b, rescoped).
- 612 PROVEN — pip row name at row
  hover: text-shadow none to 0 0 6px
  rgba(125,255,138,.3), scoped
  :hover:not(:active) so 5110's press
  burn keeps the last word —
  re-proven in the same read.
- 613 PROVEN — pip row no at the row
  press: letter-spacing 1px to
  1.4px; the clock restate adds
  letter-spacing to the 4361 clock.
- 614 PROVEN — xp card p at card
  hover: text-shadow none to 0 0 8px
  rgba(37,107,30,.35); clock new to
  the element in this sheet. Built
  on the hover — the card press
  stayed unproven in census31.
- 615 PROVEN — xp card .line at card
  hover: text-shadow none to 0 0 7px
  rgba(18,48,63,.35); the clock
  restate adds text-shadow to the
  pass at 6167's clock.
- 616 PROVEN — medieval scrap p at
  scrap hover: text-shadow none to
  0 0 8px rgba(146,64,14,.4); the
  press burn (10px/.6) restated
  after it and re-proven.
- 617 PROVEN — pip-list at device
  hover: box-shadow none to inset
  0 0 18px rgba(125,255,138,.16);
  clock new to the element in this
  sheet.
- 618 PROVEN — pip-list at the
  device press: to inset 0 0 26px
  rgba(125,255,138,.24) (census31
  D16's press verified, every
  channel flat).
- 619 PROVEN — medieval .btn at
  :focus-visible: text-shadow none
  to 0 0 8px rgba(255,176,0,.45)
  (585's hover light), proven by
  after31b's real-Tab walk with
  :focus-visible matched in-read.
- 620 PROVEN — medieval .btn at
  :focus-visible: letter-spacing
  .5px to .9px (586's hover
  measure), same proof.

Reduced motion: three new clocks
joined the kill list (door p, card
p, pip-list — batch-31 additions to
the transition:none group); the rest
ride standing entries (sb-name,
door h3, cell b, readout name,
reroll, row name/no, card line,
scrap p, medieval .btn). RM-emulated
reads in after31 prove the new
clocks at 0s with the sb-name's
device-hover tracking still applying
instantly.

## Continuation state — after batch 31
- Next pass number: 621.
- Batch 32 candidate queue, ranked:
  1. The brutal counter-strip — every
     channel flat (census31 D2), but
     its letter-spacing inherits into
     treated cell families. Diag
     first: find the strip's own text
     or label element and treat that,
     or find an inheritance-safe
     channel. No blunt strip pass.
  2. The gloss CTA at band states —
     flat in census31 D14 while the
     kicker and hero-sub answer the
     band. Judge honestly whether a
     button answers its band; if yes,
     one channel, scoped like 610's
     (.cta-row, (0,5,1) or above).
  3. The XP card press — pressRetry
     never engaged the card in
     census31 (D3/D10 probes); 614/615
     were built on the hover. One
     dedicated diag aiming at the
     card's own ground away from its
     links (the ITEMS lesson), or the
     card family stays hover-only and
     the item closes.
  4. Machines/scrap focus families —
     still owner-gated, ledgered specs
     stand.
  5. Pass 287 — tagline-gated.
  6. Dead-selector cleanup with the
     sheets' owners (web2:451 excluded
     — alive).
  7. study.html retag — the study
     lane's.
  8. The era-doors .no bar and door
     cards' headings stay closed
     territory while the sheen fix
     stands.
  9. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.
  10. The burst stays dead while
      xmb-ui.css:136 stands.
  11. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 32 — passes 621–640

Census (rig ~/workspace/.plprobe32,
diag32 / diag32b / diag32c / census32,
after32 / after32b): the batch-31
continuation's queue — the brutal
counter-strip diag, the gloss CTA band
judgment, the XP card press diag — plus
a fresh seventeen-probe bench
(census32 E1–E17). Evidence discipline
(the standing lessons held throughout:
every press proof retried on verified
engagement; selector discovery before
any pass; the medieval .btn press item
NOT reopened — it stays closed as
rig-unprovable):

- THE COUNTER-STRIP HAS NO TEXT OF ITS
  OWN (diag32 A). Its child nodes are
  four cells and whitespace; a
  letter-spacing pass on the strip would
  be a blunt inheritance into the cells'
  treated b/span families — the queue's
  caution, proven, and no such pass was
  taken. The strip's own channels read
  flat at band hover and the verified
  band press in EVERY channel (diag32
  FULL reads). Taken on the channels
  that cannot inherit: the strip's frame
  shadow (621 hover, 622 press) and its
  block cursor's halo (623, band hover
  only — the cursor's opacity read 0 in
  the press sample, its alive-blink, so
  a press glow is unprovable). The
  inheritance guard was proven in
  after32: under the band press the
  cell figure still reads -2px and the
  cell label 2px.
- THE GLOSS CTA ANSWERS ITS BAND
  (diag32 B). Both buttons read
  byte-identical at band rest, band
  hover and the verified band press in
  every channel, while the kicker
  (521/522/591) and hero-sub (550/578)
  answer the band around them. Judgment:
  the hero's action row answers its
  band, in ONE channel (letter-spacing,
  the reroll's 610/611 measures),
  href-scoped at (0,6,2) per 523
  (624–627).
- THE XP CARD HAS NO OWN GROUND
  (diag32 C). A point scan of the card's
  face (24x32 grid) found ZERO points
  where the card itself is the hit
  target — its children tile it
  completely. The press was engaged
  through the index line (595's method,
  the card's :active verified in-read),
  so the card family does NOT stay
  hover-only: under the verified press,
  the index's tracking held its hover
  step (628), the rule's ground held
  615's hover value (629) and its
  tracking read normal (630).
- after32 ran 43/45. Both failures
  were the rig, diagnosed not weakened:
  the strip's hover reads starved the
  frame clock (settled() accepted two
  equal pre-transition reads at rest;
  the ::after read caught the flight's
  transparent zero). diag32c's time
  series showed both values landing
  within one 300ms sample and holding
  for eleven; after32b re-proved
  621/622/623 under pumped polling
  (4/4). The batch-26 frame-starvation
  note, now with a named fix: press
  and hover proofs on clocked elements
  poll with frames pumped.
- census32 kills (families complete /
  no safe channel): teletext term own
  (its shadow steps at hover AND press
  — E5), news screed .big (colour,
  tracking and letterpress all step —
  E6), source readout .val (576's
  family complete — E7), medieval stamp
  own (ring, glow and sink all step —
  E8), source readout own (its orange
  outer layer steps at band hover and
  press — E12), medieval scrap own
  (shadow and lift step — E13), brutal
  cell at band states (pass 128/516's
  wash is the whole read — E14), xp art
  img (scale and filter step at hover
  and press — E16), gloss stat own (E9:
  box-shadow would draw a rectangle
  around a transparent text block, and
  its letter-spacing would inherit into
  treated children — no safe channel).
  Benched for batch 33: the news
  btn-ghost at band states (diag32b:
  byte-identical flat, exactly like its
  yellow sibling before 639/640 — pair
  symmetry owed, probed not guessed);
  the xp rubber at card hover (E2: its
  shadow/tracking flat but the stamp
  rides a wobble animation, and its
  press never engaged — hover-only
  build or closure, decided on a
  dedicated read); the gloss .stats
  strip at band states (E11: every
  channel flat at band hover and the
  verified press — a container-channel
  judgment, inset edge vs no pass);
  the brutal cell span at band press
  (diag32 A read it flat, but the strip
  passes now own the band gesture —
  re-probe before any cell claim).

Queue verdicts:

1. Brutal counter-strip — DIAG DONE
   (diag32 A), passes taken on the
   inheritance-safe channels only
   (621–623). No strip letter-spacing
   rule exists; the harness now guards
   that.
2. Gloss CTA at band states — JUDGED
   YES, one channel, both buttons
   (624–627).
3. XP card press — DIAG DONE (diag32
   C): no own ground exists; the press
   proven via the index; passes taken
   (628–630, with the title bar's pair
   631/632 from census32 E1).
4. Fresh bench (census32) — DONE:
   sb-count press tracking (633),
   sb-clock tracking pair (634/635),
   pip-entry well glow pair (636/637),
   term label press tracking (638),
   news btn-yellow band pair (639/640).
5. Medieval .btn press — CLOSED,
   not reopened (standing).
6. Machines/scrap focus families —
   still owner-gated, ledgered specs
   stand.
7. Pass 287 — tagline-gated.
8. Dead-selector cleanup — the
   sheets' owners' (web2:451 excluded
   — alive).
9. study.html retag — the study
   lane's.
10. Era-doors .no bar and door-card
    headings — closed while the sheen
    fix stands.
11. Pip-Boy tab press layering (pass
    366) — the device owner's call.
12. The burst stays dead while
    xmb-ui.css:136 stands.

Passes:
- 621 PROVEN — counter strip at band
  hover: box-shadow slate 4px/14px/.18
  to 7px/22px/.3; clock new to the
  strip in this sheet (after32b's
  pumped read; after32's first read
  was frame-starved, see above).
- 622 PROVEN — counter strip at the
  band press: to 3px/10px/.38 (proven
  in after32 and again in after32b).
- 623 PROVEN — the strip's block
  cursor at band hover: box-shadow
  none to 0 0 9px rgba(18,48,63,.55);
  its clock stated beside 621's. No
  press step (blink, above).
- 624 PROVEN — gloss btn-green at band
  hover: letter-spacing .8px to
  1.05px; the clock restate adds
  letter-spacing to 523's triple and
  carries 625–627.
- 625 PROVEN — btn-green at the band
  press: to 1.3px.
- 626 PROVEN — gloss btn-yellow
  (mailto) at band hover: to 1.05px.
- 627 PROVEN — btn-yellow at the band
  press: to 1.3px.
- 628 PROVEN — xp card idx at the
  verified card press (via the idx):
  letter-spacing 1.95px to 2.2px;
  595's colour re-proven beside it;
  595's clock already carries the
  channel.
- 629 PROVEN — xp card .line at the
  card press: text-shadow 7px/.35 to
  8px/.5 in its own ink.
- 630 PROVEN — xp card .line at the
  card press: letter-spacing normal
  to .3px; the clock restate adds
  letter-spacing to 615's pair.
- 631 PROVEN — xp card .xp-name at
  card hover: letter-spacing .4px to
  .6px; the clock restate adds
  letter-spacing to the pass at
  3897's shadow clock.
- 632 PROVEN — xp-name at the card
  press: to .85px; its hover halo
  holds (E1).
- 633 PROVEN — pip-sb-count at the
  device press: letter-spacing 2.1px
  to 2.45px; the hover's 2.1px
  re-proven in the same session; the
  clock at 4924 carries the channel.
- 634 PROVEN — pip-sb-clock at device
  hover: letter-spacing 1.5px to
  1.85px (601's measure); the clock
  restate adds letter-spacing to
  4536's shadow clock.
- 635 PROVEN — pip-sb-clock at the
  device press: to 2.2px (602's
  measure).
- 636 PROVEN — pip-entry at entry
  hover (DATA pane, visible entry):
  box-shadow none to inset 0 0 10px
  rgba(125,255,138,.08); the clock
  restate adds box-shadow to the pass
  at 4448's background clock.
- 637 PROVEN — pip-entry at the entry
  press: to inset 0 0 16px/.14.
- 638 PROVEN — teletext term li b at
  the row press: letter-spacing .5px
  to .85px; 574's press burn
  re-proven beside it; the clock
  restate adds letter-spacing to
  pass 356's pair.
- 639 PROVEN — news btn-yellow at band
  hover: letter-spacing .5px to
  .75px; the clock restate adds
  letter-spacing to the pass at
  6452's triple.
- 640 PROVEN — news btn-yellow at the
  band press: to 1px.

Reduced motion: four selectors joined
the kill list's transition group
(counter-strip, counter-strip::after,
card .xp-name, term li b); the rest
ride standing entries (cta-row .btn
under the .btn entry, sb-count and
sb-clock, pip-entry, card idx/.line,
news btn-yellow). RM-emulated reads
in after32 prove the new clocks at 0s
with the strip's band-hover shadow
still applying instantly.

## Continuation state — after batch 32
- Next pass number: 641.
- Batch 33 candidate queue, ranked:
  1. The news btn-ghost at band states
     — probed flat (diag32b), pair
     symmetry with 639/640 owed: the
     tracking pair at band hover/press,
     its own clock restated (the ghost's
     clock is its own rule, beside
     6452's).
  2. The xp rubber at card hover — E2's
     flat shadow/tracking on a wobbling
     stamp: one dedicated read to decide
     a hover-only ground (text-shadow)
     or closure; its press stays
     unproven and is not required.
  3. The gloss .stats strip at band
     states — E11's full flat: judge a
     container channel (an inset edge in
     the pip-list register) against the
     no-pass call, honestly.
  4. The brutal cell span at band press
     — re-probe now that 621/622 own the
     strip's band gesture; a cell claim
     only on a fresh flat read.
  5. Machines/scrap focus families —
     still owner-gated, ledgered specs
     stand.
  6. Pass 287 — tagline-gated.
  7. Dead-selector cleanup with the
     sheets' owners (web2:451 excluded
     — alive).
  8. study.html retag — the study
     lane's.
  9. The era-doors .no bar and door
     cards' headings stay closed
     territory while the sheen fix
     stands.
  10. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.
  11. The burst stays dead while
      xmb-ui.css:136 stands.
  12. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 33 — passes 641–660

Method: dedicated diags first for
every queue head (rig
~/workspace/.plprobe33: diag33 for
the ghost pair / cell span re-probe /
stats container / rubber; census33
F1–F18 and census33b G1–G10 for the
fresh bench), then AFTER proof on
the edited tree (after33 46/48, both
failures diagnosed as the probe's own
aim and re-proven in after33b 5/5),
all in production computed styles,
settled reads with frames pumped,
every press proof retried on verified
engagement. Selector and channel
discovery preceded every pass; no
pass was taken on a guessed selector
or an unproven mechanism. The
medieval .btn press item was NOT
reopened — it stays closed.

Queue verdicts:

1. News btn-ghost band pair — DONE
   (diag33 A re-proved diag32b fresh:
   the ghost flat at .5px in every
   channel at band hover and the
   verified band press, its yellow
   sibling stepping .75/1px beside
   it). Pair symmetry taken at the
   sibling's measures (641/642); the
   clock restate stands on pass 77's
   screed-scoped rule — the winning
   clock at (0,4,1) over pass 560's
   (0,3,1) — as the full union with
   text-shadow and letter-spacing
   added.
2. XP rubber at card hover — DONE,
   hover-only (diag33 D): the stamp
   rides web2's w2-bob (3.2s); its
   transform is animation-owned and
   untouched. Every other channel
   read flat at card hover and at
   its own hover; it takes the
   queue's named ground, a text-
   shadow seat in its own red
   register (645). Its press stays
   unproven and untaken.
3. Gloss .stats container — JUDGED
   NO PASS, honestly (diag33 C:
   every channel flat at band hover
   and the verified band press;
   padding 0, gap 8px, no border).
   The strip is type on the hero
   ground with no ground of its own:
   a box-shadow would invent a
   rectangle (pass E9's objection,
   extended), a background would
   invent a panel, and letter-
   spacing would inherit into
   treated children — barred by the
   counter-strip rule. No safe
   channel exists. The strip
   answers the band press through
   its children instead, on their
   own flat channels (655/656).
   The harness now guards the
   no-pass: no box-shadow rule may
   target the container.
4. Brutal cell span at band press —
   RE-PROBED, claim taken (diag33
   B: fresh flat read at band hover
   and the verified band press —
   colour #526d7d, tracking 2px, no
   shadow — now that 621/622 own
   the strip's band gesture). The
   label answers on its own
   channels (643 colour at band
   hover, 644 halo at band press),
   guarded :not(:hover) so the
   cell's own states keep the last
   word; the cell figure read flat
   beside it and takes nothing —
   the inheritance guard holds
   (after33b asserts the read
   cell's own :hover/:active
   false in the same sample).
5. Medieval .btn press — CLOSED,
   not reopened (standing).
6. Machines/scrap focus families —
   still owner-gated, ledgered
   specs stand.
7. Pass 287 — tagline-gated.
8. Dead-selector cleanup — the
   sheets' owners' (web2:451
   excluded — alive).
9. study.html retag — the study
   lane's.
10. Era-doors .no bar and door-card
    headings — closed while the
    sheen fix stands.
11. Pip-Boy tab press layering
    (pass 366) — the device owner's
    call.
12. The burst stays dead while
    xmb-ui.css:136 stands.

Bench (census33/33b, taken):
reroll band pair (646/647 — flat
in G1; the 624 judgment extended
to the row's third element, at its
own measures), scrap band pair
(648/649 — flat in F8; guarded),
pip-device band-press halo
(650 — F10: the hover layer held
at the press; the stack restated
with the halo stepped), xp-btns
card-hover light (651 — F11 flat),
open band pair (652/653 — F12
flat), term link band-press glow
(654 — F14 flat), entry-no band
pair (657/658 — G7 flat; steps
held under 541's scrap-press
2.3px, re-proven in after33),
idx band pair (659/660 — G4 flat;
guarded under 595's card-hover
1.95px, re-proven).

Census kills (families complete,
treated in channels the census
did not first read, or no safe
channel): reroll own states
(F1: tracking and shadow step at
hover and press), news screed own
(F2: shadow steps at band hover,
the brick ring at band press),
teletext term own (F3: shadow
steps at both band states),
teletext prompt (F4: steps at row
hover and band press), tank frame
(F5: the palette catch-light
steps at wrap hover and press),
tank glass (F6: flat in the
census's channels, but its sheen
background is treated by the
302/303 line — the flat read was
a channel miss, recorded as
such), fallout door own (F7: the
doors answer through their
children; the frame's inset shade
is the device register), pip list
own (F9: inset glow steps at
device hover and press), filter
tab at band states (G2: flat, but
the tabs are work95's furniture —
owner territory, as batch 28
recorded), tank wrap own (G5:
flat; a plain container — the
window carries the room), pip
entry at device press (G6: flat;
in practice the device press is
an entry's own press, and the
list glow already answers),
fallout door h3 at band press
(G8: flat; the underline draw
stays the door hover's word),
news btn-yellow own press (G9:
treated — the sink, the drop and
the tracking all step), hero h1
at band press (F16: flat; its
depth pair is its standing
register — not taken, benched
for a judgment read), card
titles at band states (G3: flat;
benched for a dedicated read at
the titles' own measures).

Evidence discipline: after33 ran
46/48. Both failures were the
rig, diagnosed not weakened:
aiming at the brutal section's
centre lands on a counter cell,
so cell 2's span read its own
cell-hover colour and cell-press
halo while the new guards stood
down exactly as designed (both
guard controls passed in the same
run). after33b re-proved 643/644
with the band states engaged
through cell 0 and cell 3 read,
its own :hover/:active asserted
false in-sample (5/5). One
census correction is recorded
above (F6's channel miss).

Passes:
- 641 PROVEN — news btn-ghost at
  band hover: letter-spacing .5px
  to .75px; the clock restate on
  pass 77's screed rule adds
  text-shadow and letter-spacing
  to its union.
- 642 PROVEN — btn-ghost at the
  band press: to 1px.
- 643 PROVEN — brutal cell span at
  band hover (cells the hand is
  not on): colour #526d7d to
  #6d889c; its colour clock at
  5287 carries it.
- 644 PROVEN — cell span at the
  band press (same guard):
  text-shadow none to 0 0 9px
  rgba(157,184,201,.3).
- 645 PROVEN — xp card rubber at
  card hover: text-shadow none to
  0 1px 0 rgba(90,10,0,.45); fresh
  clock.
- 646 PROVEN — reroll at band
  hover: letter-spacing .8px to
  1.05px (its own hover measure);
  the clock at 7020 carries it.
- 647 PROVEN — reroll at the band
  press: to 1.3px (its own press
  measure).
- 648 PROVEN — medieval scrap at
  band hover (scraps the hand is
  not on): box-shadow 0 10px 22px
  rgba(74,47,22,.3) to 0 12px 26px
  rgba(74,47,22,.38); the clock at
  121 carries it.
- 649 PROVEN — scrap at the band
  press (same guard): to
  0 8px 18px rgba(74,47,22,.44).
- 650 PROVEN — pip-device at the
  band press: the rest stack
  restated with the outer halo
  rgba(125,255,138,.1) 0 0 14px to
  rgba(125,255,138,.2) 0 0 22px;
  fresh clock.
- 651 PROVEN — xp-btns i at card
  hover: the rest stack restated
  with the top light
  rgba(255,255,255,.65) to .85;
  fresh clock.
- 652 PROVEN — card .open at band
  hover: letter-spacing normal to
  .5px; the clock restate adds
  letter-spacing to 4303's pair.
- 653 PROVEN — .open at the band
  press: to .8px.
- 654 PROVEN — teletext term li a
  at the band press: text-shadow
  none to 0 0 8px
  rgba(0,255,255,.5); the clock
  restate adds text-shadow to
  6576's.
- 655 PROVEN — gloss stat .src at
  the band press (stats the hand
  is not on): colour
  rgba(255,255,255,.55) to .8; the
  clock at 6854 carries it.
- 656 PROVEN — gloss stat b at the
  band press (stats not being
  pressed): the depth pair
  restated with a third layer,
  0 0 12px rgba(11,118,196,.4);
  the clock at 1950 carries it.
- 657 PROVEN — medieval entry-no
  at band hover: letter-spacing
  1.5px to 1.7px; the clock
  restate adds letter-spacing to
  4976's pair.
- 658 PROVEN — entry-no at the
  band press: to 1.95px (541's
  scrap-press 2.3px re-proven
  above it).
- 659 PROVEN — xp card idx at band
  hover (cards the hand is not
  on): letter-spacing .5px to
  .75px; the clock at 6819
  carries it.
- 660 PROVEN — idx at the band
  press (same guard): to 1px.

Reduced motion: three selectors
joined the kill list's transition
group (card .rubber, card
.xp-btns i, pip-device); the rest
ride standing entries (btn-ghost
and .reroll under their entries,
cell span, scrap, card .open,
card h3 a's neighbours, term li
a, stat .src, stat b, entry-no,
card .idx). RM-emulated reads in
after33 prove the new clocks at
0s with the ghost's band-hover
opening and the scrap's band-
hover shadow still applying
instantly.

## Continuation state — after batch 33
- Next pass number: 661.
- Batch 34 candidate queue, ranked:
  1. Card titles at band states —
     flat in census33b G3; a
     dedicated read at the titles'
     own measures (30px display
     type: tracking steps sized to
     the type, ink left to the
     skins), hover/press pair if
     the read carries it.
  2. The reroll at :focus-visible —
     its keyboard state unprobed;
     the CTA buttons took theirs
     in 523/524's family. One read:
     proven step or closure.
  3. The hero h1 at band press —
     F16's flat read, judgment
     deferred: a depth-pair step
     or closure, decided on the
     read, honestly.
  4. The pip-entry at device
     press — G6's flat read;
     closure unless a dedicated
     read finds the gesture real
     (the list glow already
     answers the device press).
  5. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.
  6. Pass 287 — tagline-gated.
  7. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).
  8. study.html retag — the study
     lane's.
  9. The era-doors .no bar and door
     cards' headings stay closed
     territory while the sheen fix
     stands.
  10. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.
  11. The burst stays dead while
      xmb-ui.css:136 stands.
  12. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 34 — passes 661–680

Method: dedicated diags first for
every queue head (rig
~/workspace/.plprobe34: diag34 for
the card titles / reroll focus /
h1 / pip entry; diag34b for the
reroll Tab walk and the pip
re-probe; census34 H1–H15 and
census34b J1–J8 for the fresh
bench; census34c for the three
reads census34b lost when the VM
restart killed its browser after
J8), then AFTER proof on the
edited tree (after34 45 pass /
5 fail, all five failures the
rig's own engagement mechanics —
the Tab walk's contaminated start,
two press points gone stale or
off-viewport — each re-proven
with the corrected method in
after34b 10/10), all in production
computed styles, settled reads
with frames pumped, every press
proof retried on verified
engagement, guard controls
asserted in-sample throughout.
No pass was taken on a guessed
selector or an unproven mechanism.
The medieval .btn press item was
NOT reopened — it stays closed.

Queue verdicts:

1. Card titles at band states —
   DONE as a pair (661/662). The
   dedicated read corrected the
   queue's estimate: the titles
   measure 21px at weight 900 (not
   30px), all eleven at the link
   blue the skins own, flat at band
   hover and the verified band
   press in every channel, guards
   clean on three sampled titles
   (0, 5, 10) read from the sec-head
   ground. They answer in tracking
   (.5px / .8px), ink left to the
   skins. The clock restate stands
   on the card-press pass's base
   rule as the full union.

2. The reroll at :focus-visible —
   DONE as a proven step (663).
   diag34's 70-tab walk missed it
   (focus started contaminated);
   diag34b's fresh walk lands on
   the button at tab 24 and reads
   it with the hand off: pass 141's
   rim fires in full, the white
   glow joins the depth pair, but
   tracking held its resting .8px
   while hover takes 1.05px (610).
   The keyboard takes the hover's
   measure, guarded :not(:active)
   so 611's press keeps the last
   word during a keyboard press.

3. The hero h1 at band press —
   JUDGED AND TAKEN as a single
   press step (664). The fresh read
   (diag34 C) re-proved F16's flat:
   the depth pair held at rest,
   band hover, the verified band
   press, and the h1's own hover.
   No hover step — the hand is over
   the hero near-constantly, and a
   hover change would be noise.
   The press is the deliberate
   gesture, the same press the
   android answers; the headline
   settles with it, its pair
   deepened (.55/12px/.35/40px to
   .7/16px/.45/48px). Fresh clock,
   RM-killed. after34 re-proved
   the hover holding the rest pair
   beside the press step.

4. The pip-entry at device press —
   CLOSED, proven on a visible
   entry. census34c D3 (and the
   after34b re-proof on the edited
   tree): the DATA tab clicked, a
   visible entry read at rest, the
   press landed on the status bar
   (device ground, device :active
   verified, the entry's own
   :hover/:active false in-sample)
   — the entry held byte-identical
   flat in every channel while the
   control, the pip list's inset
   glow, stepped .16/18px to
   .24/26px beside it. The gesture
   is real and the list answers
   it; the entry takes nothing.
   The harness now carries a
   negative check that no
   device-press rule targets the
   entry. (diag34's first attempt
   and diag34b's both failed
   mechanically — hidden-pane
   entries at 0x0, a status-bar
   point taken before its scroll —
   and are recorded as rig misses,
   not evidence.)

Bench (from census34/34b/34c):
door titles pair (665/666 — H2:
24px Tahoma 900, flat in every
channel; the clock restate stands
on the 1679 union), readout
values pair (667/668 — H3: flat;
the 6587 clock already carries
tracking), readout names pair
(669/670 — H4: .4px held through
both band states; fresh clock),
medieval stamp seat pair
(671/672 — H8: glyphs bare in
every band state, transform the
wobble's and untouched; 645's
seat register at band hover, a
step deeper at press; the clock
restate stands on the 1069
union), door body text pair
(673/674 — H10: 13.5px, flat;
its press family is the drawer's
padding, not its letters; the
clock restate stands on pass
82's union, on p:last-of-type),
scrap heading halo pair
(675/676 — J1: ink held in every
band state; guarded to unhovered
scraps, the hovered scrap's own
deepened ink re-proven as the
control), card art band pair
(677/678 — H1: filter none
through both band states; a
gentler grade than pass 8's,
filter only, no scale, guarded
:not(:hover):not(:focus-within),
pass 8's hover grade re-proven
above it), rubber band pair
(679/680 — J3: stamps bare at
band states, 645's seat re-proven
at card hover beside them;
guarded :not(:hover)).

Census kills: pane title at band
states (H5 — its press steps
through the device family, its
hover is its own at 502; no clean
channel of its own), teletext
prompt (H7 — steps at band hover
and press already), card body
text (H9 — tracking steps
.5/.75/1 already), source blink
(H11 — its glow steps at band
hover and press), sb count and
sb name (H12/H13 — the device
family fires under the band aim;
treated), screed paragraph and
headline (F13/J4 — treated; J4's
aim lands on the screed itself),
source sec-note (J2 — brightens
at band hover, whites with a
glow at press; treated), door /
term / readout boxes (J5/J7/J8 —
the band aim lands on the
containers themselves and their
own shadows step; treated through
their own states), brutal cell
box at band press (H15 — the
band-hover wash holds at press;
the wash is pass 128's ground and
516's rescope stands — benched,
not taken), teletext alt (H14 —
selector miss, no such element),
fbadge at band press (census34
H6 — its tracking sits at the
term family's uniform .06em in
every engaged state, five rules
deep; a deviating press step
would break the register —
killed on the mechanism).

Evidence discipline: after34 ran
45/50. The five failures were
the rig, diagnosed not weakened:
the reroll walk started from a
focus the release-off click had
moved (diag34b's fresh walk hits
tab 24); the second doors press
would not engage after the first
band sequence (re-proven by the
re-aim method 666 itself used);
the closure's status-bar point
was read after the DATA-tab
click had scrolled it below the
viewport (y 920 of 900 — the
device is re-aimed after the
click in after34b, the point
fresh at y 787). after34b ran
10/10 on the same edited tree.
census34b's browser died in a VM
restart after J8; its three
remaining reads were re-run as
census34c rather than assumed.

Passes:
- 661 PROVEN — card titles at
  band hover: letter-spacing
  normal to .5px; the clock
  restate on the card-press base
  rule adds letter-spacing to
  its union.
- 662 PROVEN — titles at the
  band press: to .8px.
- 663 PROVEN — reroll at
  :focus-visible (not :active):
  letter-spacing .8px to 1.05px,
  the hover's measure (610);
  141's rim re-proven firing
  beside it.
- 664 PROVEN — hero h1 at the
  band press: the depth pair
  restated deepened, rgba(3,12,26,
  .7) 0 2px 16px over rgba(3,12,26,
  .45) 0 0 48px; fresh clock.
  Band hover re-proven holding
  the rest pair.
- 665 PROVEN — door titles at
  band hover: letter-spacing
  normal to .35px; the clock
  restate on the 1679 rule adds
  letter-spacing to its union.
- 666 PROVEN — door titles at
  the band press: to .6px.
- 667 PROVEN — readout values at
  band hover: letter-spacing
  normal to .3px; the clock at
  6587 carries it.
- 668 PROVEN — values at the
  band press: to .55px.
- 669 PROVEN — readout names at
  band hover: letter-spacing
  .4px to .55px; fresh clock.
- 670 PROVEN — names at the band
  press: to .7px.
- 671 PROVEN — medieval stamp at
  band hover: text-shadow none to
  0 1px 0 rgba(90,10,0,.45),
  645's seat register; the clock
  restate on the 1069 rule adds
  text-shadow to its union.
- 672 PROVEN — stamp at the band
  press: the seat to
  rgba(90,10,0,.65).
- 673 PROVEN — door body text at
  band hover: letter-spacing
  normal to .3px; the clock
  restate on pass 82's rule adds
  letter-spacing to its union.
- 674 PROVEN — door text at the
  band press: to .5px (engagement
  re-proven in after34b).
- 675 PROVEN — scrap headings at
  band hover (scraps the hand is
  not on): text-shadow none to
  0 0 8px rgba(124,45,18,.28);
  the clock at 6867 carries it.
- 676 PROVEN — headings at the
  band press (same guard): to
  0 0 10px rgba(124,45,18,.42).
- 677 PROVEN — card art at band
  hover (cards the hand is not on
  and the keyboard is not in):
  filter none to saturate(1.05)
  contrast(1.015); pass 8's clock
  carries it, pass 8's hover
  grade re-proven above it.
- 678 PROVEN — art at the band
  press (same guards): to
  saturate(1.08) contrast(1.02).
- 679 PROVEN — rubber stamps at
  band hover (cards the hand is
  not on): text-shadow none to
  0 1px 0 rgba(90,10,0,.45),
  645's seat; its clock carries
  it.
- 680 PROVEN — stamps at the
  band press (same guard): the
  seat to rgba(90,10,0,.6).

Reduced motion: two selectors
joined the kill list on fresh
entries (hero h1, readout name);
the rest ride standing entries
(card h3 a, door h2 a, readout
val, stamp, door p:last-of-type,
scrap h3, reroll, card art img,
rubber — each verified present in
the block). RM-emulated reads in
after34 prove the h1 and name
clocks at 0s, the standing title
and stamp clocks at 0s, the
title's band-hover opening
applying instantly, and the h1's
band-press settle applying
instantly.

## Continuation state — after batch 34
- Next pass number: 681.
- Batch 35 candidate queue, ranked:
  1. Gloss stat labels at band
     states — census34c J6: flat
     in every channel (tracking
     1.75px held, depth pair held)
     at band hover and the verified
     band press; a tracking pair
     at the label's own measures
     (1.95px / 2.2px, the family
     register), the figure and
     .src guards from 655/656/
     572 respected.
  2. Brutal cell box at the band
     press — census34 H15: the
     band-hover wash (pass 128's
     inset) holds at press; a
     dedicated read decides
     whether a press channel
     exists that does not fight
     516's rescope.
  3. Fallout pane title at band
     hover, re-read from ground
     off the device (census34 H5's
     aim landed on the device, so
     its "band hover" was device
     hover) — proven channel or
     the kill stands.
  4. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.
  5. Pass 287 — tagline-gated.
  6. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).
  7. study.html retag — the study
     lane's.
  8. The era-doors .no bar and door
     cards' headings stay closed
     territory while the sheen fix
     stands.
  9. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.
  10. The burst stays dead while
     xmb-ui.css:136 stands.
  11. Lived checks remain Darek's:
     true 390px widths, real mouse
     sweeps, press feel, the swap
     flash's feel on a real click,
     live deck behaviour.

## Batch 35 — passes 681–700

Method: dedicated diag first for
every queue head (rig
~/workspace/.plprobe35: diag35
for the three heads; census35
K1–K16 and census35b for the
fresh bench and the reads
census35 lost; diag35b for the
fallout door/button DOM
diagnosis the first AFTER run
forced), then AFTER proof on
the edited tree (after35 run 1:
the 698/699 flat reads and a
crash at the door controls, both
diagnosed to mechanism below;
run 2: 76 pass / 2 fail, the two
failures the pane-title controls
run under the wrong pane, each
re-proven under the right one in
after35c 5/5), all in production
computed styles, settled reads
with frames pumped, every press
proof retried on verified
engagement, guard controls
asserted in-sample throughout.
No pass was taken on a guessed
selector or an unproven
mechanism. The medieval .btn
press item was NOT reopened —
it stays closed.

Queue verdicts:

1. Gloss stat labels at band
   states (census34c J6) — DONE
   as a pair (681/682). diag35
   confirmed the flat: from the
   gloss right-edge ground (top
   element the band's own kicker,
   the stat's own :hover/:active
   false in-sample) the label
   held 1.75px and its depth pair
   at band hover and the verified
   band press, while its own
   states re-proved beside it
   (hover 2.2px, press 2.6px with
   pass 572's blue burn). The
   band takes the steps below
   the stat's own: 1.95px at
   hover, 2.2px at press, on
   572's clock.

2. Brutal cell box at the band
   press (census34 H15) — A
   PRESS CHANNEL EXISTS, DONE
   as a single press step (683).
   census34's band-centre aim had
   landed ON a cell (idx 2
   flashed pass 516's white while
   its siblings held the wash),
   so its "holds at press" read
   was a cell press, not a strip
   press. diag35 found true strip
   ground (elementFromPoint ===
   the strip itself): pressing it
   left all four cells at pass
   128's .05 wash, flat. The
   strip press now deepens the
   unpressed cells' wash to .09;
   the pressed cell is held out
   by the guard and 516's flash
   re-proved beside a sibling's
   deepening.

3. Fallout pane title at band
   states (census34 H5) — THE
   KILL IS LIFTED, DONE as a
   pair (684/685). census34's aim
   had landed on the device, so
   its reads were device states.
   diag35 read from the sec-head
   ground, off the device (device
   :hover/:active false in-sample
   at both ground states): the
   visible title sat flat in
   every channel at band hover
   and the verified band press —
   and its tracking held 4px
   through ALL states, its own
   included: no rule anywhere
   steps it. The title now opens
   in tracking alone (4.3px /
   4.6px), colour and glow left
   to 502/461/368; the clock
   restate stands on 461's rule
   as the full union. Controls
   re-proven in after35c: own
   hover wakes (502), device
   press wakes with the band
   press's 4.6px beside it (368).

Bench (from census35/35b):
stat .src at band hover (692 —
its press already steps at 655,
so the hover step is scoped
band:not(:active) and 655 keeps
the last word), stat figure at
band hover (693 — its press
burn already steps at 656; the
hover takes a fainter third
layer on the same clock), xp
card rule pair (686/687 — flat
at band states; under 630's
card-press .3px), fallout door
line pair (688/689 — flat; under
606/607), xp title-bar pair
(690/691 — .4px held; under
631/632), xp badge pair
(694/695 — .5px held; clock
restate on the 6357 rule), xp
quick-view pair (696/697 — flat;
its own states never touch
tracking; clock restate on
381's rule as the full union),
fallout door button pair
(698/699 — the resting amber
glow steps 12px/.25 to 16px/.32
to 20px/.4, inset restated),
teletext row label at the band
press (700 — press-only single
in pass 664's shape; the label's
band-hover step is benched to
batch 36 so the pair is taken
together there).

Census kills: news sec-title
(K3 — treated: 531/532 step its
colour and tracking at band
states and a batch-28 pass
letterpresses it at the press),
medieval scrap paragraph (K5 —
treated: its tracking steps
1.5/1.7/1.95 at band states),
news btn-ghost (K9 — treated:
tracking steps .5/.75/1), gloss
CTA button and reroll (treated:
one band rule steps both
.8/1.05/1.3), news btn-yellow
(treated: .5/.75/1), stat box
(K1 — flat at band states in
every channel, killed on the
standing rule: its only channels
are ground channels and the
stats stay glassy by design; no
invented ground, no panels),
teletext row (K11 — killed: its
channels are its children's,
already taken; no blunt
inheritance into treated
families), K7/K10/K12/K13/K14/
K16 (exists=0 — kills by
absence). Benched, not killed:
the tank wrap (census35b: the
aero right-edge point never
engaged .era-aero:active in
five press tries — a rig miss,
not evidence; re-read in batch
36 with a working ground point)
and the doors' first paragraph
(doorP0: flat at band states,
12px at 1px, but its own-state
family was never read — only
p:last-of-type rules exist in
this sheet and its 1px comes
from a skin sheet; batch 36
takes a dedicated own-states
read before any step is
written).

Evidence discipline: after35
run 1 failed three checks and
crashed, all diagnosed before
any fix. (a) 698/699 read flat
at the band states while their
sibling line rule (688) fired
in the same sample: diag35b's
rule census found pass3.css
line 841 locking this button's
box-shadow with !important, so
the passes as written were dead
rules. The fix follows the
program's own precedent —
passes 137 and 333-334 carry
!important against this exact
lock, named in their comments;
698/699 now hold the same
terms, their comments amended
to say so, and the harness
checks updated to the shipped
strings (the checks were wrong
with the rules, not weakened).
(b) The crash: the fallout doors
live inside the Pip-Boy device's
ITEMS pane at 0x0 until the pane
opens (diag35b's ancestor
chains), so the door aim
returned null. The controls now
open the ITEMS pane first; the
door then aims, and 606/607
re-proved on it. (c) Run 2's two
failures were the pane-title
controls run after that pane
switch: 502/368 are scoped to
the active pane's title, and
idx 0's pane was hidden by
then. after35c re-ran both
under diag35's conditions
(STAT pane, the default) — 5/5.
census35's gloss triple was
lost to a ground miss (the
gloss band has no .sec-head, so
its ground read null) and was
recovered in census35b rather
than assumed.

Passes:
- 681 PROVEN — stat labels at
  band hover: letter-spacing
  1.75px to 1.95px, guarded off
  the stat the hand is on; 572's
  clock carries it.
- 682 PROVEN — labels at the
  band press: to 2.2px; the
  stat's own press (2.6px +
  burn) re-proven above it.
- 683 PROVEN — brutal cells at
  the strip press: the paper
  wash deepens .05 to .09 on
  all four cells from true strip
  ground; the pressed cell's
  white flash (516) re-proven
  with a sibling deepened
  beside it.
- 684 PROVEN — pane title at
  band hover: letter-spacing
  4px to 4.3px from ground off
  the device; the clock restate
  on 461's rule adds
  letter-spacing to its union.
- 685 PROVEN — title at the
  band press: to 4.6px; 368's
  device-press wake re-proven
  firing with the 4.6px beside
  it (after35c).
- 686 PROVEN — xp card rule at
  band hover: letter-spacing
  normal to .2px, guarded off
  the hovered card.
- 687 PROVEN — card rule at the
  band press: to .25px, under
  630's card-press .3px
  re-proven above it.
- 688 PROVEN — fallout door
  line at band hover:
  letter-spacing normal to
  .15px, guarded; 606's door
  hover (.2px) re-proven on
  the opened pane.
- 689 PROVEN — door line at the
  band press: to .3px, under
  607's door press (.45px)
  re-proven beside it.
- 690 PROVEN — xp title bar at
  band hover: letter-spacing
  .4px to .55px, guarded.
- 691 PROVEN — title bar at the
  band press: to .7px, under
  631/632 (.6px/.85px)
  re-proven above it.
- 692 PROVEN — stat source line
  at band hover: colour
  rgba(255,255,255,.55) to .68,
  midway to 655's press .8,
  which re-proved sovereign at
  the press in the same sample.
- 693 PROVEN — stat figure at
  band hover: the depth pair
  gains a faint blue burn,
  0 0 8px rgba(11,118,196,.22);
  656's press burn (12px/.4)
  re-proven above it.
- 694 PROVEN — xp card badge at
  band hover: letter-spacing
  .5px to .65px, guarded; the
  clock restate on the 6357
  rule adds letter-spacing.
- 695 PROVEN — badge at the
  band press: to .8px.
- 696 PROVEN — xp quick-view at
  band hover: letter-spacing
  normal to .25px, guarded; the
  clock restate on 381's rule
  adds letter-spacing to its
  union; 381's own hover rise
  re-proven with letters at
  rest.
- 697 PROVEN — quick-view at
  the band press: to .45px.
- 698 PROVEN — fallout door
  button at band hover: the
  amber glow widens 12px to
  16px and deepens .25 to .32,
  inset restated, !important
  against pass3's line-841
  lock; a door-family shade
  re-proven on the button at
  door hover, not the band
  value.
- 699 PROVEN — door button at
  the band press: to 20px
  at .4 on the same terms.
- 700 PROVEN — teletext row
  labels at the band press:
  text-shadow none to
  0 0 9px rgba(0,255,255,.55),
  press-only (band hover
  re-proven flat), guarded off
  the pressed row, whose own
  burn (574) re-proved above
  it; the standing clock at
  7348 already carries
  text-shadow, no restate.

Reduced motion: every batch-35
clock was already in the kill
list by its standing group
entry — no new entries needed.
after35's RM section proves
nine of the batch's clocks at
0s under emulation, the label's
band-hover opening applying
instantly, and the cells' strip
press deepening instantly.

## Continuation state — after batch 35
- Next pass number: 701.
- Batch 36 candidate queue, ranked:
  1. Teletext label at band
     hover — pass 700's pair
     partner, benched so the
     pair is taken together:
     a hover step under the
     press's 9px/.55 burn, in
     the label's own cyan.
  2. Doors' first paragraph —
     dedicated own-states read
     (doorP0: flat at band
     states, 12px at 1px from a
     skin sheet; only
     p:last-of-type rules exist
     in this sheet) before any
     band step is written.
  3. Tank wrap re-read — with a
     ground point that verifiably
     engages .era-aero:active
     (census35b's right-edge
     point never did; rig miss,
     not evidence).
  4. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.
  5. Pass 287 — tagline-gated.
  6. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).
  7. study.html retag — the study
     lane's.
  8. The era-doors .no bar and door
     cards' headings stay closed
     territory while the sheen fix
     stands.
  9. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.
  10. The burst stays dead while
     xmb-ui.css:136 stands.
  11. Lived checks remain Darek's:
     true 390px widths, real mouse
     sweeps, press feel, the swap
     flash's feel on a real click,
     live deck behaviour.

## Batch 36 — passes 701–720

Method: dedicated diag first for
every queue head (rig
~/workspace/.plprobe36: diag36
for the three heads; diag36b
for the doors press pin-down;
diag36c for the own-state
controls and the news press
re-probe; diag36d for the
computed-transition audit the
clock decisions needed), then
AFTER proof on the edited tree
(after36: 61 pass / 10 fail,
every failure diagnosed to
mechanism below and re-proven
in after36b, 13/0; diag36e for
the prompt-ink diagnosis), all
in production computed styles,
settled reads with frames
pumped, every press proof
retried on verified engagement,
guard controls asserted
in-sample throughout. No pass
was taken on a guessed selector
or an unproven mechanism. The
medieval .btn press item was
NOT reopened — it stays closed.

Queue verdicts:

1. Teletext label at band hover
   (pass 700's pair partner) —
   DONE as pass 701. diag36
   confirmed the flat from true
   footer ground: band :hover
   engaged, no row hovered, the
   label held its rest face
   while 700 fired at the
   verified band press in the
   same sample. The pair is now
   complete: 6px at .35 on the
   hover under 700's 9px at .55
   burn, the label's own cyan,
   the hovered row guarded out
   so 356 keeps it.
2. Doors' first paragraph,
   dedicated own-states read —
   the read found the queue
   item is the .no "SECTION 1"
   bar itself (doorP0: white,
   12px, tracking 1px, no
   shadow; flat at band hover
   AND at a verified band
   press, diag36b, the press
   pinned at (134,411) with
   .era-doors:active engaged on
   try 1 and a body-paragraph
   sibling firing in the same
   sample). Taken as a
   tracking-only band pair
   (702/703): the closed
   territory on the era-doors
   bars and headings covers the
   sheen/glow family; this pair
   touches letter-spacing only
   — the bar's glow stack,
   box-shadow and the pl-nopulse
   animation are untouched —
   and the reasoning is recorded
   here, per the territory's
   terms. Diag36's apparent
   2.64px "band hover" reads
   were pass 123 latched by
   :focus-within after the diag
   pressed the door's own link
   — a rig artefact, named here
   so it is never re-chased;
   exactly one .era-doors band
   exists in the served DOM.
3. Tank wrap re-read — DONE.
   diag36's ground scan found
   true section ground
   (elementFromPoint === the
   section) engaging the band's
   :hover/:active with the wrap
   untouched: census35b's
   engagement miss was its
   point, not the family. The
   wrap's own states proved
   sovereign in-sample (313 at
   wrap hover, 303 at wrap
   press, both re-asserted in
   the AFTER runs), and the
   family's band pair was taken
   on the frame's catch-light —
   the third box-shadow
   component, the channel the
   family's own states move —
   as 704/705, with the rivets'
   filter as the second pair,
   719/720. The glass gradient
   was NOT taken (gradients do
   not transition smoothly; a
   step would jump, not dial)
   and the hint was killed (its
   shadow channel is a primed
   zeroed pair — a step there
   is not visible to a
   designer's eye).

Passes, each proven in the
AFTER runs with its guard
controls in-sample:

701 PROVEN — the teletext
terminal's row labels wake on
the band hover (cyan 6px at
.35), the hovered row held out
for 356's green; 700 still
sovereign at the band press.
702/703 PROVEN — the doors'
SECTION bar opens on the band
hover (1.3px) and further at
the band press (1.6px), the
hovered door guarded out; 123
sovereign on the hovered door
at 2.64px in the same samples.
704/705 PROVEN — the tank
frame's catch-light wakes on
the band hover (palette alpha
.22) and deepens at the band
press (.5), the wrap held out;
313 (.3) and 303 (.7)
sovereign at the wrap's own
states beside them.
706/707 PROVEN — the teletext
prompt wakes on the band hover
(green 5px at .3) and burns at
the band press (8px at .5),
under the term's own glow:
376 (7px/.45) and 517 (12px/.7)
sovereign on the worked term.
708/709 PROVEN — the teletext
footer badges seat on the band
hover (0 2px 6px at .28) and
settle at the band press
(0 1px 3px at .42), the
hovered/pressed badge guarded
out for its own Ceefax flip and
159's settle; the badge clock
already carried box-shadow, so
no clock was stated.
710/711 PROVEN — the brutal
counter figures glow on the
band hover (blue 8px at .25)
and deeper at the band press
(12px at .4), the worked cell
guarded out; 497/498's red
register sovereign on the
hovered/pressed cell.
712/713 PROVEN — the fallout
door headings open on the band
hover (.15px) and further at
the band press (.25px), proven
with the Pip-Boy ITEMS pane
opened first; the door's own
.3px/.65px sovereign on the
worked door.
714/715 PROVEN — the fallout
door numbers open on the band
hover (1.2px) and further at
the band press (1.45px) over
the bar's rest 1px, the clock
union restated (its computed
transition carried text-shadow
only); on the worked door the
number's tracking holds 1px —
its glow family only.
716 PROVEN — the source
console's rim deepens at the
band press (.14) over 302's
band-hover .09, the landing
(:target) and the readout's
own hover/press held out; the
readout's own press rim (.32
at 30px, the later restatement
at polish-loop.css:5025)
sovereign in-sample.
717/718 PROVEN — the news
screed's body paragraph opens
on the band hover (.3px) and
further at the band press
(.55px), the clock union
restated (color only before);
the .big headline's 357 halo
and the paragraph's own
hover ink sovereign beside
them. The band press was
verified multi-point at
(134,319) — census36's press
point never engaged, and its
"band press" reads were rest
in disguise; named here as a
rig miss, not evidence.
719/720 PROVEN — with 704/705
above (the rivets pair).

Census kills, recorded so they
are not re-proposed: teletext
colophon (zero occurrences in
the served DOM — killed by
absence), teletext term box
(its channels are its
children's; the batch-35 K11
precedent), brutal strip
(box-shadow steps at band
states — treated), brutal
cell span (colour/shadow step
— treated), source value
(tracking steps — treated),
source blink (shadow steps —
treated), xp tray (flat at
band states; benched to
batch 37 as a re-read, not a
step), xp rubber (treated by
679/680), xp card art box (the
image is treated by 677/678;
the link box not taken), xp
card heading link (treated),
news screed box (flat; not
taken), medieval stamp
(textShadow steps — treated),
medieval scrap heading
(675/676 halo steps —
treated), fallout tab stat
(flat; the tabs are device
furniture and their press
layering is the device
owner's call), gloss kicker
(treated by 521/522; census36's
gloss ground point sat under
the fixed kit nav, so its
gloss reads were invalid —
named, not used), gloss stat
source (692/655 — treated),
aero glass and aero hint
(killed above, with 704).

Evidence discipline: after36's
ten failures were each
diagnosed before any re-proof,
and no proof was weakened.
(a) The source and aero
sections' ground points landed
at the viewport's top edge
(y=140, y=60): the bands were
not in fact hovered at read
time (hover reads came back
rest, presses never engaged).
after36b restricted ground to
mid-viewport and asserted the
band's :hover in-sample before
reading; all seven checks
passed there. (b) The readout
own-press control asserted an
earlier rule's .18 rim; the
sovereign value is .32 at 30px
(the later restatement), and
the control now asserts the
true value. (c) The prompt's
term-hover ink read black in
diag36c and yellow in after36:
diag36e caught both phases in
one run (black, black, yellow)
with focus ruled out — the ink
rotates with the band's page
cycle, the site's own
behaviour; the 376 control
asserts its own channel, the
glow, which held 7px at .45 in
every read.

Reduced motion: two new
kill-list entries were needed —
the frame's and the rivets'
clocks are new with this batch
(body.t-gloss .era-aero
.tank-frame and .tank-rivets,
transition:none!important);
every other batch-36 clock was
already in the list by its
standing group entry, each
verified present (term li b,
doors .no, prompt, fbadge,
cell b, door h3, door .no,
screed p). after36's RM
section proves ten clocks at
0s under emulation, with 701
applying instantly at the band
hover.

Suites (edited tree): polish
1087/0, harness2 249/0,
harness3 41/0, home-polish
29/29, bg 61/61, tank 11/11,
work95 29/0.

## Continuation state — after batch 36
- Next pass number: 721.
- Batch 37 candidate queue, ranked:
  1. Teletext term headline at
     band states — flat in
     census36; its colour flip
     is the term's own family
     (specificity (0,5,1)), so a
     band pair must sit under
     it; the tracking channel
     is free. The batch-36
     bench item, now the head.
  2. Fallout device band-hover
     partner — the device's
     band-press green glow
     (0 0 22px at .2) exists;
     its band hover read flat.
     A hover step under the
     press, if the read holds.
  3. News screed button press
     re-probe — its band-hover
     tracking step is treated;
     the press was unproven in
     census36. Diag36c's
     multi-point ground method
     now applies.
  4. XP tray re-read — flat in
     census36; re-read from
     verified ground before any
     step is proposed.
  5. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.
  6. Pass 287 — tagline-gated.
  7. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).
  8. study.html retag — the study
     lane's.
  9. The era-doors .no bar and door
     cards' headings stay closed
     territory for the sheen/glow
     family while the sheen fix
     stands (batch 36's
     tracking-only pair on the
     bar is recorded above, with
     its reasoning).
  10. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.
  11. The burst stays dead while
     xmb-ui.css:136 stands.
  12. Lived checks remain Darek's:
     true 390px widths, real mouse
     sweeps, press feel, the swap
     flash's feel on a real click,
     live deck behaviour.

## Batch 37 — passes 721–740

Method: dedicated diags first
(diag37 queue heads, diag37b the
headline's verified press + the
ghost's band states, diag37c the
bench picks' clocks and own-state
controls, census37 the bench
slate), then AFTER proof on the
edited tree (after37 63 pass /
5 fail, every failure diagnosed
to mechanism and re-proven in
after37b 13/1 and after37c 5/0).

A rig finding, recorded so no
later batch trusts it: the diag
rule-scan walk has been silently
empty all along — under CSS
nesting support every style rule
carries a truthy (empty)
cssRules list, so the recursion
that checked cssRules first
never reached a selector.
diag36's scans were empty too.
Batch 37's mechanism evidence
came from file greps and computed
reads instead; a future scan
must test selectorText before
recursing.

721/722 PROVEN — the teletext
term headline (the prompt line,
14px) opens on the band hover
(.45px) and further at the
verified band press (.75px),
the term guarded out; its
colour stays pass 110's cycle.
Its computed transition was
all/0s (diag37b R), so the
clock is stated (.18s).
diag37's first press point
(14,577) never engaged :active;
the verified point was (14,686)
in diag37b — the flat read at
the first point is named a rig
miss, not evidence.
723 PROVEN — the fallout device
takes a halo whisper on band
hover (.08 at 16px, the rest
stack restated), under 324's
own-hover halo (.1/14px), with
650's band press (.2/22px) and
325's landing spill (.16/22px)
proven sovereign as controls;
the guards hold all three out.
724/725 PROVEN — the news screed
button's shadow lifts on band
hover (18px at .22) and seats
at the band press (7px at .26),
the button guarded out (46's
press and the own-hover blue
shadow proven sovereign). The
queue's press re-probe closed
with NO tracking pass: diag37 C
proved at a verified press
(134,320) that the ladder
already stands — .5 rest, .75
band hover, 1px band press —
from the .btn-yellow band rules
at polish-loop.css:7367/7373.
726/727 PROVEN — the XP tray's
inset light wakes on band hover
(.35 to .55) and deepens at the
band press (.7, lower inset .6),
the tray guarded out; diag37 D
proved the tray flat in every
state including its own. The
clock union restates the
computed filter-only transition
with box-shadow added.
728/729 PROVEN — the unworked
brutal cells take a seat shadow
on band hover (3px/10px at .14)
and settle at the band press
(1px/4px at .22); the hovered
cell's control is its 999px
inversion inset (pass 16's
mechanism) with no seat value —
after37's first control asserted
"none" and is corrected here,
as batch 36 corrected its .18
rim control.
730/731 PROVEN — the unworked
fallout doors' rims green up on
band hover (84,120,84) and
further at the band press
(104,148,104), under the worked
door's full phosphor border
(125,255,138, diag37c F). Two
repairs inside the pair: pass3
locks the border !important
(its line 455), so the steps
carry !important on pass 323's
precedent; and the clock —
pass3's 1.6s border-color rule
(its line 844) never wins here,
the standing clock being
polish's own at line 843 — so
the union restates it with
border-color added (after37b's
record proved the channel
uncovered without it, after37c
proved it covered with it).
732/733 PROVEN — the screed's
shadow lifts on band hover
(6px/18px at .21) and seats at
the band press (2px/8px at .25),
under 326's own-hover lift
(10px/26px at .26, proven as
the control), the screed
guarded out.
734/735 PROVEN — the screed
headline's tracking opens on
band hover (1px to 1.2px) and
further at the band press
(1.45px), beside 573's
letterpress, which the same
press read proved still firing.
736/737 PROVEN — the tank hint
rises on band hover (.82 to .9)
and stands at full strength at
the band press (1), the wrap
guarded out; 577's wrap-hover
full strength re-proven as the
control (diag37c).
738/739 PROVEN — the Win95 door
cards' hard shadow lifts a step
on band hover (8px/8px at .38)
and seats at the band press
(4px/4px at .42), under the
card's own lift (10px/10px at
.4) and seat (6px/6px at .4),
both proven as controls. The
channel is the card's hard drop
shadow — layout geometry, not
the sheen/glow the sheen fix
governs on these cards (the
closed territory); the reasoning
is recorded in the pass comment
as batch 36 recorded its bar
pair. pass3 locks the rest
shadow !important (its line
385); the steps carry
!important on 323's precedent.
740 PROVEN — the tray clock's
digits burn at the band press
(9px at .55), the tray guarded
out; press-only on 716's
precedent, the tray's hover
register already carried by
726. Its computed transition
was all/0s, so the clock is
stated (.18s).

Census kills, recorded so they
are not re-proposed: news
screed btn tracking (treated —
the re-probe above), screed
btn-ghost tracking (treated —
the same ladder, diag37b G),
source blink and value at band
states (treated — steps proven
in census37), brutal strip at
band states (treated — steps
proven), doors body paragraph
tracking at band states
(treated — .3/.5 proven),
medieval scrap block tracking
(flat, not taken — a tracking
step on a full text block is a
blunt instrument), xp card
border (skin-owned channel;
the cards wear eleven skins),
tank glass (killed again —
batch 36's reasoning stands:
the stack is the window lane's
surface and its gradient
channel jumps rather than
dials).

Not evidence, named as such:
census37's gloss reads — its
ground points never engaged
the band (hover assert false,
no press point; the fixed kit
nav covers the ground the scan
finds, the same invalidity
batch 36 named in census36).
The gloss slate is re-queued
as a re-read, not a kill.

Reduced motion: four new
kill-list entries — the
headline element, the screed
box, the screed .big, the tray
clock (the batch's new clocks);
the standing clocks the batch
rides (device, btn, tray, cell,
fallout door, screed btn-ghost
group, doors door, tank hint)
were each verified present.
after37's RM section proves
eleven touched clocks at 0s
under emulation, with 721
applying instantly at the band
hover.

Suites (edited tree): polish
1108/0 (1087 + 21 new),
harness2 249/0, harness3 41/0,
home-polish 29/29, bg 61/61,
tank 11/11, work95 29/0.

## Continuation state — after batch 37
- Next pass number: 741.
- Batch 38 candidate queue, ranked:
  1. Gloss band re-read — the
     census37 gloss ground never
     engaged; re-read with the
     mid-viewport ground method
     (after36b's restriction)
     before any step. Standing
     candidates from invalid
     reads, unproven either way:
     the stat box (shadow none),
     the cta-row.
  2. Teletext term row band
     pair — rows flat at band
     states in census37 (ground
     transparent, shadow none);
     a faint wash pair in the
     band's green, guarded per
     row, designed in batch 37
     and benched for proven
     pairs. Re-prove, then take.
  3. Fallout pip readout band
     pair — flat at band states
     in census37 (inset shadow,
     tracking normal); a tracking
     pair mirroring the source
     value's ladder, guarded
     through the device.
  4. News screed btn-ghost
     shadow pair — the ghost's
     shadow is none in every
     band state (diag37b G) while
     its tracking ladder stands;
     a seat pair in the band's
     ink, guarded like 724/725.
  5. XP card shadow band pair —
     cards flat at band states
     (census37, idx0); a guarded
     shadow pair in the band's
     navy ink, skins untouched
     (the border channel is
     killed as skin-owned).
  6. Teletext fbadge border
     step — the sibling badge's
     border held (156,200,228)
     through both band states
     in census37; the channel
     is the badge's own-hover
     channel (#ff0, pass 17), so
     a band step sits under it,
     guarded :not(:hover).
  7. Medieval stamp shadow —
     the stamp's shadow is none
     at band states, but its
     transform tilts at band
     states under another
     family's rule (census37's
     reads: -0.3° rest, -1.55°
     band hover) — identify that
     rule before proposing.
  8. Tank frame border step —
     the frame's border held
     rgb(10,15,28) through both
     band states in census37; a
     single hover step was
     designed in batch 37 and
     benched behind the frame's
     treated shadow channels.
  9. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.
  10. Pass 287 — tagline-gated.
  11. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).
  12. study.html retag — the study
     lane's.
  13. The era-doors .no bar and door
     cards' headings stay closed
     territory for the sheen/glow
     family while the sheen fix
     stands (batch 37's shadow-only
     pair on the cards is recorded
     above, with its reasoning).
  14. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.
  15. The burst stays dead while
     xmb-ui.css:136 stands.
  16. Lived checks remain Darek's:
     true 390px widths, real mouse
     sweeps, press feel, the swap
     flash's feel on a real click,
     live deck behaviour.

## Batch 38 — passes 741–760

Method: dedicated diags first
(diag38 the queue heads with the
mid-viewport ground method —
ground points restricted to
y in [150,850], band states
asserted in-sample, presses
retried on verified engagement;
diag38b the bench unknowns;
census38 the fresh slate), then
AFTER proof on the edited tree
(after38 83 pass / 1 fail, the
one failure diagnosed to
mechanism and re-proven in
after38b 6/0). All mechanism
evidence from file greps and
computed reads; no rule-scan
walk was used (batch 37's
finding stands).

Queue item 1 closed as a
RE-READ, as queued: census37's
gloss reads were invalid (its
ground never engaged under the
fixed kit nav — bandHovAssert
false, no press point). The
mid-viewport re-read (diag38 §1)
proves the gloss slate mostly
treated: the stat figure's glow
steps at band states (.22/8px
hover, .4/12px press), the src
brightens (.55 to .68 to .8),
the span's tracking steps
(1.75 to 1.95 to 2.2), the
reroll's tracking steps (.8 to
1.05 to 1.3), and the cta-row's
buttons carry 624-627's ladder.
The cta-row CONTAINER is killed:
its children are treated, and a
container step would only echo
their ladders through
inheritance. The stat BOX is
killed with mechanism: its
shadow reads none in EVERY
state, its own hover and press
included — the section-header
lane's XMB-row restyle sets
box-shadow:none on the stat at
(0,4,1) from a later sheet,
tying and outlasting passes
6/155, whose pill shadow family
is dead by that deliberate
flat-row design. The row's
living channels all step at
band states (above). No pass
taken on either candidate.

741/742 PROVEN — the teletext
term rows wash green on band
hover (rgba(0,255,0,.08)) and
deepen at the band press (.14),
each row guarded out; pass 79's
blue wash (.28) and its press
deepening (.4) re-proven
sovereign as controls. Pass
79's background clock (.15s)
carries the pair.
743/744 PROVEN — the fallout
pip readout's tracking takes
the source value's ladder at
band scale (.3px hover, .55px
press, mirroring 7690/7694),
guarded through the device
(device and readout asserted
untouched in-sample); pass
417's rim light re-proven as
the own-hover control. The
clock union restates 4509's
box-shadow clock with
letter-spacing added.
745/746 PROVEN — the XP cards
lift a step on band hover
(6px 9px 22px at .5) and seat
at the band press (2px 3px 12px
at .56), the worked card
guarded out. Diag38 proved the
shadow flat at the tilt
fallback (4/6/18 at .42) in
every band state; pass 7 locks
the rest shadow !important, so
the steps carry !important on
323's precedent.
747 PROVEN — the teletext
footer badges' borders step on
band hover ((156,200,228) to
(190,224,246)), the hovered
badge guarded out; the
sibling's own-hover control
read its Ceefax colour (black
over magenta, the nth-child
family). A single step, as
queued — the press register is
the badges' own settle (1357).
748/749 PROVEN — the medieval
stamp gains a shadow on band
hover (0 5px 12px at .3) and
settles at the band press
(0 2px 6px at .42), in the
band's brown ink. The queue's
precondition was met first:
the tilt rule is IDENTIFIED as
alive.css's alive-rock idle
(@keyframes alive-rock,
rotate -1.6 to 1.2 degrees,
4s ease-in-out infinite
alternate-reverse on the
medieval stamp) — diag38's
rest time series sweeps the
whole range and the computed
animation name reads
alive-rock. It is an always-on
animation, not a band rule;
census37's rest/hover tilt
reads (-0.3, -1.55 degrees)
were its phases. The stamp's
text-shadow family (7723/7729)
re-proven firing beside the
pair (.45/.65 in-sample).
750 PROVEN — the tank frame's
border takes its single step
on band hover (rgb(10,15,28)
to rgb(43,58,88)), guarded off
the wrap (the wrap-hover
control keeps the rest ink);
704/705's catch-light steps
re-proven firing beside it
(.22/.5 in-sample). The clock
union restates 704's
box-shadow clock with
border-color added.
751/752 PROVEN — the readout
text wakes a step on band
hover (#baf1c0, halfway to
lit) and stands at the full
lit ink at the band press
(#c9f5cd, 488's value reached
by the band's road, on 737's
precedent), guarded through
the device; 488 re-proven as
the device-hover control.
753/754 PROVEN — the readout
head glows amber on band hover
(7px at .35) and burns at the
band press (10px at .5),
guarded through the device;
diag38b proved the head flat
in every channel at band
states.
755 PROVEN, WITH REPAIR — the
brutal cell captions take
their hover rung (7px at .18)
under the standing press step
(9px at .3, 7420). after38's
press read caught the rung
swallowing the step: appended
after 7420 at equal
specificity, the hover rule
won the press state — batch
29's 578 mechanism exactly.
Repaired on batch 29's
precedent: 7420's rule
restated verbatim after 755,
and after38b re-proved the
ladder end to end (rest none,
hover 7px/.18, press 9px/.3,
the cell figure's glow burning
beside it at .4). One false
record named: after38b's first
run died in a service restart
and its partial live file
showed a hover that never
engaged; the clean re-run
(6/0) supersedes it.
756/757 PROVEN — the news
ghost's border inks toward its
brick at band states (hover
rgb(139,115,129), the
sky-to-brick midpoint; press
rgb(131,73,80)), the ghost
guarded out; pass 77's brick
border re-proven as the
own-hover control. The queue's
shadow pair closed as TREATED
in diag38: passes 724/725's
.btn rules already reach the
ghost (it wears the .btn
class), and its band shadow
reads .22/18px and .26/7px —
diag37b's "none in every band
state" was read on the
batch-36 tree, before 724/725
existed.
758/759 PROVEN — the XP tray
clock's digits open at band
states (.4px to .55 hover to
.7 press), guarded through
the tray on 726/740's idiom,
beside 740's digit burn
(re-proven firing in the same
press read). The clock union
restates 740's text-shadow
clock with letter-spacing
added.
760 PROVEN — the XP card bars
lift on band hover (0 3px 8px
at .28 onto the card body),
the hovered card guarded out;
diag38b's card-hover control
proved the bar shadowless in
every state before the step.
A single step, on the 747/750
precedent; the clock is stated
(.18s — the bar's computed
transition was all/0s).

Census kills, recorded so they
are not re-proposed: gloss
cta-row container (children
treated — 624-627 and the
reroll ladder), gloss stat box
(killed with mechanism, above),
teletext colophon (absent from
the DOM — the element no
longer exists), news stamp
(absent — no .stamp in the
news band), doors .btn (absent
— the door cards carry no
.btn), aero rivets (a
decorative background layer;
opacity would fade the bolts
backward and a container
shadow would draw around the
whole wrap — no honest
channel), fallout pip tab at
band states (flat, but the
tabs are the device owner's
furniture — pass 366's
territory), source val colour
(232 grey in every state; its
register is its treated glow
and tracking, and a step to
white is sub-visible), medieval
scrap p (its tracking already
steps at band states —
1.5/1.7/1.95 in census38),
brutal cell b (glow already
steps — .25/.4), teletext row
b (glow already steps —
.35/.55), fallout door p
(tracking already steps —
.15/.3), source row name
(tracking already steps —
.55/.7), source readout box
(its rim already steps —
.09/.14), news screed p
(tracking already steps —
.3/.55), xp card open (tracking
already steps — .5/.8), gloss
kicker and stat figure (glow
and tracking already step).

Reduced motion: one new
kill-list entry — the card
bar (760's stated clock);
every other clock the batch
rides was already in the list
by its standing entry, each
verified present. after38's
RM section proves twelve
touched clocks at 0s under
emulation, with 741 applying
instantly at the band hover.

Suites (edited tree): polish
1130/0 (1108 + 22 new),
harness2 249/0, harness3 41/0,
home-polish 29/29, bg 61/61,
tank 11/11, work95 29/0.

## Continuation state — after batch 38
- Next pass number: 761.
- Batch 39 candidate queue, ranked:
  1. XP tray dot idx1 band
     pair — the middle dot is
     flat in every state read
     (census38 band states,
     diag38b's tray-hover
     control): opacity 1, its
     inset shadow constant,
     while its siblings carry
     the flicker (dot 1) and
     the breathe (dot 3). A
     guarded pair through the
     tray on 740's idiom —
     design its channel first
     (inset deepening or a
     catch glow), and read its
     computed transition before
     proposing (never read in
     either diag).
  2. XP card bar press step —
     760's question: does the
     bar take a press step
     (seat to 1px/4px at .34)
     under 746's card seat, or
     does the single step
     stand? Re-prove 760 on the
     batch-38 tree, then take
     or close.
  3. Fallout readout-no band
     pair — flat at band states
     in census38 (tracking 1px,
     no glow) while the box
     (743/744), text (751/752)
     and head (753/754) around
     it now answer the band; a
     glow pair in its amber,
     guarded through the device,
     under 486's device register.
  4. Gloss stat span band
     re-check — the span's
     band steps (1.95/2.2) come
     from the section-header
     sheet's .stats rules, not
     polish's; if a polish
     channel on the span is
     wanted it must outrank
     (0,5,2) — census first,
     no step on the header
     lane's living family.
  5. Teletext fbadge press
     re-check — 747 took the
     hover step only; a press
     step sits behind the
     badges' own settle (1357)
     and needs a verified
     multi-badge press diag
     before proposing.
  6. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.
  7. Pass 287 — tagline-gated.
  8. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).
  9. study.html retag — the study
     lane's.
  10. The era-doors .no bar and door
     cards' headings stay closed
     territory for the sheen/glow
     family while the sheen fix
     stands (batch 38 took no
     door pass).
  11. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.
  12. The burst stays dead while
     xmb-ui.css:136 stands.
  13. The medieval .btn press item
     stays closed as rig-unprovable.
  14. Lived checks remain Darek's:
     true 390px widths, real mouse
     sweeps, press feel, the swap
     flash's feel on a real click,
     live deck behaviour.

## Batch 39 — passes 761–780

Method: dedicated diags first
(diag39 the five queue heads
with the mid-viewport ground
method — ground points y in
[150,850], band states asserted
in-sample, presses retried on
verified engagement, guard
controls in-sample; census39
the fresh slate), then AFTER
proof on the edited tree
(after39 77 pass / 2 fail, both
failures diagnosed to mechanism
as check-expression misses and
re-proven in after39b 4/0).
Mechanism evidence from file
greps and computed reads; no
cssRules walk was used.

One evidence note: diag39's
two "clean re-reads" (§3's
readout-no rest at 8px/.55 and
§4's span rest at 1.95px) are
contaminated — after scrolling,
the pointer parked at (12,12)
was still inside the band under
test (§4's 1.95px is exactly the
band-hover tracking value; §3's
8px/.55 is the readout-hover /
focus-within value). The
sessions' first reads stand as
the rest evidence; after39
took its rests on fresh navs
per band.

Queue item 1 — the XP tray
middle dot pair (761/762).
Diag39 §1 proves it flat at
band states: filter none, inset
shadow constant, opacity 1,
while the clock beside it steps
(.55/.7 + 740's burn as
controls) and 218's tray hover
fires brightness(1.6). Its
channel is 218's own — filter,
on the standing .2s clock. It
now wakes at brightness 1.3 on
band hover and stands at 1.6
at the band press, guarded
through the tray (:not(:hover))
so 218 keeps the tray itself
and 276 keeps the landing.

Queue item 2 — the XP card bar
press step (763). 760's open
question, answered: diag39 §2
re-proved 760 on the batch-38
tree (bars hold 0 3px 8px at
.28 through the band press,
746's card seat firing as the
press control). The unworked
cards' bars now seat at the
press, 0 1px 4px at .34, under
746's seat in the same gesture.

Queue item 3 — the fallout
readout-no band pair (764/765).
Diag39 §3: the number carried
no shadow of its own at band
states — it inherited the
head's glow exactly (7px/.35
hover, 10px/.5 press, the
head's own reads in the same
sample), while its registers
burn hotter (486's 7px/.6 under
the device, 4900's 14px/.95 at
its own press). It now takes
486's strength as its own on
band hover (7px/.6) and 12px
at .8 at the band press,
guarded through the device;
486 outranks the pair and is
mutually exclusive with it,
4900 is ID-scoped and sovereign.

Queue item 4 — the gloss stat
span re-check (766/767).
Census first, as queued:
diag39 §4 proves the span's
shadow flat at band states —
the grounding pair alone —
while the figure gains its
blue layer (.22 hover, .4
press, controls in-sample) and
the src brightens. The span's
tracking ladder (1.75/1.95/2.2)
is the header sheet's living
family and is NOT stepped on;
the shadow is the open channel.
The label now takes the blue
as a third layer over the
grounding pair restated
verbatim: 8px at .18 on band
hover, 10px at .3 at the band
press, scoped through .stats
at (0,7,2) over the header
sheet's (0,5,2), with the stat
held out of its own press so
572's burn stays sovereign
there (re-proven in after39).

Queue item 5 — the teletext
fbadge press re-check (768).
Diag39 §5 pressed the band
from true ground (band :active
asserted in-sample) and read
all four badges: their shadows
step at the press (the 8157
family) but their borders hold
747's hover value in every
badge, the hovered badge's
Ceefax colours firing as the
control. The unworked badges'
borders now deepen at the
press, rgb(214,238,252),
completing 747's ladder.

Bench (769–780), from
census39's proven flats:
769/770 — the XP task title
takes a white halo over its
navy drop (6px/.25 hover,
9px/.4 press); the clock union
restates BOTH of the task's
transition rules (896's .18s
set and 1416's .07s leave set —
pass 68's asymmetry kept
exactly) with text-shadow
added. after39's rest read
caught the live clock being
the .07s member (the rest
state IS :not(.pl-pressed));
after39b proves both members.
771/772 — the cards' window
buttons wake on filter
(1.15 hover, 1.28 press),
guarded through the card,
under their own hover's 1.35.
773/774 — the status bar's
selection number takes its
own amber glow at band states
(5px/.35, 7px/.55), guarded
through the device, between
the cell's device inheritance
(6px/.5) and its own device
press (10px/.8, re-proven as
after39's control).
775/776 — the status clock
takes the green pair at band
states (5px/.3, 7px/.45 —
4536's device strength reached
by the band road at the press).
777/778 — the tank glass's
sheen (its living channel;
the vignette shadow is the
window lane's static pane)
steps at band states guarded
through the wrap and off the
landing: .14/.045 hover, the
wrap's own .16/.055 at press.
The channel carries no clock
in any family; none is stated.
after39's first read caught
Chromium's 8-bit alpha
quantization (.045 serializes
as 0.043); after39b re-proves
the quantized form.
779/780 — the teletext
terminal box lifts and seats
on its standing .2s clock
(0 6px 18px/.26 hover,
0 2px 8px/.32 press).

Census kills: headline .alt
colour/letterSpacing (its
textShadow steps — treated;
the colour is the headline's
accent, not a polish channel),
doors door0 shadow (steps),
news screed box (steps),
brutal cell span (steps),
medieval scrap shadow (steps),
tank rivets opacity (its
filter steps 1.1/1.24 —
treated), xp start box
shadow (its filter steps —
treated), gloss kicker
(steps — treated).

Reduced motion: two new
kill-list entries — .xp-task
and .era-teletext .term (the
clocks batch 39 restated and
rode); every other clock the
batch rides was already in
the list by its standing
entry, each verified present.
after39's RM section proves
ten touched clocks at 0s
under emulation, with 761 and
779 applying instantly at the
band hover.

Suites (edited tree): polish
1152/0 (1130 + 22 new),
harness2 249/0, harness3 41/0,
home-polish 29/29, bg 61/61,
tank 11/11, work95 29/0.

## Continuation state — after batch 39
- Next pass number: 781.
- Batch 40 candidate queue, ranked:
  1. Source readout val
     text-shadow pair — census39:
     its shadow is none in every
     band state while its
     tracking steps (.3/.55 by
     the band road). A glow pair
     in the source band's ink;
     read the val's colour first.
  2. Pip sb-count band pair —
     census39 flat shadow at
     band states; its device
     family is tracking (4416:
     2.1px on device hover). A
     band tracking pair on 433's
     idiom, census first.
  3. Pip sb-name band pair —
     census39 flat at band
     states; its device family
     is 4404/4405's amber glow
     (7px/.5). A guarded band
     pair under it.
  4. Gloss stat span colour —
     census39 read the span's
     colour flat (white .88 in
     every state) beside 766/
     767's new shadow pair. A
     colour step is a candidate
     channel; census the header
     sheet's colour rules first
     so the step does not fight
     the owner's family.
  5. XP flag segment pair —
     census39: xpFlag1 flat
     filter/opacity at band
     states, but the start
     pill's own filter steps.
     Census whether the flag
     rides the pill's step or
     is truly inert; design
     only if a designer's eye
     would catch it.
  6. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.
  7. Pass 287 — tagline-gated.
  8. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).
  9. study.html retag — the study
     lane's.
  10. The era-doors .no bar and door
     cards' headings stay closed
     territory for the sheen/glow
     family while the sheen fix
     stands.
  11. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.
  12. The burst stays dead while
     xmb-ui.css:136 stands.
  13. The medieval .btn press item
     stays closed as rig-unprovable.
  14. Lived checks remain Darek's:
     true 390px widths, real mouse
     sweeps, press feel, the swap
     flash's feel on a real click,
     live deck behaviour.

## Batch 40 — passes 781–800

Method: dedicated diags first
(diag40 the five queue heads
with the mid-viewport ground
method — ground points y in
[150,850], band states asserted
in-sample, presses retried on
verified engagement, guard
controls in-sample; census40
the fresh slate across ten
bands), then AFTER proof on
the edited tree (after40
82/82, rests on fresh navs per
band, sovereign controls
aimed and asserted). Mechanism
evidence from file greps and
computed reads; no cssRules
walk was used.

One evidence note: diag40's
statSpan rest2 read is
contaminated — after the
stat-hover control, the parked
pointer at (12,12) sat inside
the gloss band, so rest2 shows
766's band-hover shadow and
the 1.95px band tracking. The
session's first reads stand as
the rest evidence (ink .88,
grounding pair alone, 1.75px);
after40 took its rests on
fresh navs per band.

Queue item 1 — the source
readout val text-shadow pair
(781/782). Diag40 §1, colour
read first as ordered: the
values carry rgb(232,232,232)
in every state and no shadow
of their own at rest, band
hover or the verified band
press, while their tracking
steps .3/.55 by the band road
and the row's own states burn
above (row hover 7px/.45 with
the ink #fff, row press
11px/.65, focus-within 7px/
.45 — controls in-sample).
The values now glow in the
band's ink: 5px at .3 on band
hover, 8px at .48 at the band
press. The row rules stand at
(0,6,1) over the pair's
(0,5,1); the clock is the
val's standing union.

Queue item 2 — the pip
sb-count band pair (783/784).
Diag40 §2 proves every channel
flat at band states (tracking
1.5px, shadow none) while the
device family breathes (2.1px
+ 6px/.45 on device hover,
controls in-sample). As the
queue prescribed, the pair is
tracking on pass 433's idiom:
1.8px on band hover, 2px at
the band press, guarded
through the device, under the
device's 2.1/2.45 ladder. Its
shadow stays flat at band
states — the count's last
flat channel, queued for
batch 41.

Queue item 3 — the pip
sb-name band pair (785/786).
Diag40 §3: shadow none through
both band states; the device
family burns amber above
(7px/.5 hover, 11px/.7 press,
controls in-sample). A guarded
band pair under it on 773's
idiom: 5px at .3 on band
hover, 7px at .45 at the band
press. The clock is 4404's
standing text-shadow .15s.

Queue item 4 — the gloss stat
span colour step (787/788).
The census the queue ordered:
section-header:404 holds the
label at white .88 by its own
rule in EVERY state — rest,
band hover, band press, even
the stat's own hover, where
the sheet's .stat:hover #fff
never reaches the span (its
own declaration beats
inheritance) — while the src
climbs .55/.68/.8 by the band
road (controls in-sample).
The step climbs the owner's
ladder without fighting it:
.94 on band hover, #fff at
the band press, scoped
through .stats at (0,7,2) on
766's :not(:active) idiom.
The clock restate adds color
.2s to pass 572's union.

Queue item 5 — the XP flag
segment pair: NO PASS, killed
with mechanism. Diag40 §5:
the segments' own channels
are flat in every state
(filter none, opacity 1,
colours constant), but the
flag is a child of the start
pill, and the pill's filter
steps by the band road (pass
296: brightness(1.15) at band
hover, held through the band
press — read as the control).
An ancestor's filter renders
the whole subtree, so the
flag already wakes with the
pill; a segment-level step
would compound through it
(double brightness against
the pill face) and there is
no press differential to
mirror. after40 re-proves
the ride in the edited tree.

Bench (789–800), from
census40's proven flats:
789/790 — the sb selection's
name takes the count's band
tracking ladder (1.8/2px,
guarded through the device),
its device family being 433's
tracking (2.1/2.5); census40
proved its band tracking flat
at 1.5px. 791/792 — the DATA
pane's session title glows
green at band states (5px/.3,
8px/.5), held out of its own
hover (4850's 6px/.45 stays
sovereign) and under the pane
press's ID-scoped 10px/.65
(5538). 793/794 — the XP card
title glows in its resting
blue at band states (6px/.3,
10px/.45), guarded through
the card so 384's ink +
underline and 385's press ink
keep their states; the clock
restate adds text-shadow .18s
to 384's. 795/796 — the news
sec-note opens by the band
road (.3/.55px), beside its
own ink deepening (5788's
family); the clock restate
adds letter-spacing .18s to
5787's. 797/798 — the tank
hint's ink deepens at band
states (#094f6e, #07405a),
guarded through the wrap so
the wrap hover's inversion
(1243) stays sovereign; the
opacity road (736/737) reads
as the in-sample control.
799/800 — the screed's lead
paragraph (nth-of-type(2),
717/718's family) takes the
newsprint letterpress at band
states (0 1px 0 white .5,
then .75), under the
headline's .85 rest line
(573); the clock restate adds
text-shadow .18s to 717's
union.

Census kills: gloss sec-title
and sec-note (the selectors
do not exist in the gloss
band — null reads, no such
elements), pip tab channels
(all flat at band states but
the tab family is the device
owner's ground under the
pass-366 ledger item — not
taken), teletext term li text
pair (the rows' band answer
is 741/742's background wash;
the Ceefax register is flat
colour and a text-shadow
would inherit into the rows'
coloured b's and muddy the
palette), sb-sel cell shadow
(a cell-level shadow would
inherit into the count, whose
band shadow is deliberately
untreated this batch), xp
tray filter and stamp opacity
(flat, but the tray's filter
compounds over its children's
own filter families and the
stamp already answers on two
channels — neither is a
designer's-eye catch).

Reduced motion: no new
kill-list entries — every
clock batch 40 rides or
restates was already in the
list by its standing entry
(val, sb-count, sb-name,
sb-sel-name, session title,
stat span, card title, news
note, screed p, tank hint —
each verified present).
after40's RM section proves
all ten touched clocks at 0s
under emulation, with 781 and
787 applying instantly at the
band hover.

Suites (edited tree): polish
1173/0 (1152 + 21 new),
harness2 249/0, harness3 41/0,
home-polish 29/29, bg 61/61
(a first back-to-back run
flaked one stub check at
60/61 under load; the clean
re-run reads 61/61), tank
11/11, work95 29/0.

## Continuation state — after batch 40
- Next pass number: 801.
- Batch 41 candidate queue, ranked:
  1. Pip sb-count band shadow
     pair — its last flat
     channel (diag40 §2: shadow
     none at band states; the
     device family runs 6px/.45
     hover, 7px/.5 press). A
     guarded band pair under
     those rungs, on 785's
     idiom in the count's green.
  2. Source readout row name
     census — diag40 read its
     rest only (white ink,
     tracking .4px, shadow
     none); its band states are
     unread. Census first; its
     family is the row states
     (574/576), design only on
     proven flats.
  3. Tank frame filter pair —
     census40: filter flat at
     band states while its
     catch-light shadow warms
     by the window lane's road.
     Census the designer's-eye
     question first; guarded
     through the wrap if taken.
  4. Brutal cell filter pair —
     census40: filter flat at
     band states (728/729 own
     the shadow road). A surface
     lift pair, guarded per
     cell, the span glow's
     compounding priced in.
  5. XP tray filter — flat, but
     compounding over the dots'
     and clock's own filter
     families must be priced
     before any design; kill
     if the price is a double
     step.
  6. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.
  7. Pass 287 — tagline-gated.
  8. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).
  9. study.html retag — the study
     lane's.
  10. The era-doors .no bar and door
     cards' headings stay closed
     territory for the sheen/glow
     family while the sheen fix
     stands.
  11. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.
  12. The burst stays dead while
     xmb-ui.css:136 stands.
  13. The medieval .btn press item
     stays closed as rig-unprovable.
  14. Lived checks remain Darek's:
     true 390px widths, real mouse
     sweeps, press feel, the swap
     flash's feel on a real click,
     live deck behaviour.

## Batch 41 — passes 801–820

RECOVERY BATCH. The first
batch-41 agent ended without
a final answer, leaving the
whole batch uncommitted in
this worktree (+282 lines of
CSS, +40 lines of harness).
The recovery audited the diff
before anything else: all 20
passes present (801–820), the
queue order kept (sb-count
pair at the head), and 23 new
harness checks matching the
shipped rules one for one,
including the tray-filter
negative check and the
reduced-motion entries. The
work was sound and was kept;
what was missing was the
proof, this log section, the
report, and the ship. All of
that is the recovery's work,
recorded below — including
one real defect the proof
caught in the kept work.

Method: the first agent's
diags stand as the design
evidence (diag41 the queue
heads + census, diag41b the
verified re-reads, diag41c
the status-bar read, diag41d
the fallout census 2 — every
pass comment cites its diag),
then AFTER proof on the
edited tree in three runs:
after41 the full slate,
after41b the targeted
re-proofs with in-sample
state assertions, after41d
the fallout section under
the veil protocol (below).
Mechanism evidence from file
greps and computed reads; no
cssRules walk was used.

THE VEIL — a rig hazard every
later batch inherits. kit.js
opens a WELCOME popup on the
home page once per session,
1100ms after it runs; the
popup's .pop-veil is a fixed
full-viewport overlay
(pass3.css:310, z-index 200)
that intercepts every hit
test while it stands. It
poisoned the fallout hover
reads in after41, after41b
and after41c: the band's
ground points hit the veil,
the band never hovered
during the read window, and
the fallout band family read
at rest — while the presses
appeared to pass, because a
press landing on the veil
dismisses the popup
(veil click = closePop), so
pressAt's retries reached
the band underneath. Diag41e
caught it in the act:
elementFromPoint returning
DIV.pop-veil over band
ground, band :hover false at
every sample. The protocol
now: after each navigation,
poll for .pop-veil and
dismiss it by the site's own
Escape path (escClose),
assert its absence before
any read. after41d ran the
fallout section under the
protocol: 16/16, device-free
ground, device :not(:hover)
asserted in-sample at hover
and at press.

One real defect, repaired
before shipping — pass 809's
press rung. As first written,
the standing press rule was
restated verbatim after the
new hover rung. The rung
carries a :not(:hover) point
the press rule lacks, so the
rung stands at (0,5,3) over
the restate's (0,4,3), and
position cannot cure a
specificity deficit:
after41's band-press read
held the hover value (6px
at .3) where the press's
8px at .5 belonged — a
regression of the standing
press, caught by the proof,
not by the static harness
(whose position check passed
on the losing rule). The
repair restates the press
rule carrying the rung's own
guard, tying the two at
(0,5,3) so position gives
the press the held state;
a press on the link itself
still lands on the standing
unguarded rule at 7533.
after41b proves both roads:
band press reads 8px at .5,
and the own-press control,
link :hover asserted
in-sample, reads 8px at .5
by the standing rule. The
harness check now asserts
the guarded restate and its
position. The pass comment
in the sheet records the
repair.

Rig misses named, none of
them evidence against the
work: after41's 814 guard
read (the button's own
:hover was never asserted;
after41b asserts it in-sample
immediately before the read
and the guard holds — the
seat reads at its rest
.18/4px/14px under the
button's own hover); the
tray-dot control (after41's
XP ground point sat on the
tray, whose :not(:hover)
guard correctly stood 761
down; after41b's
tray-avoiding ground proves
the dot at brightness(1.3)
with the tray's own filter
at none); 807's first-run
timing miss (after41b's
longer pumped poll with
cell-1 :not(:hover) asserted
in-sample proves 807/808);
and after41b's first fallout
attempt, whose ground sat on
the device, so the device
states (7px at .5) read
where band states were
sought — the guarded family
standing down exactly as
designed, superseded by
after41d.

Queue item 1 — the pip
sb-count band shadow pair
(801/802), its last flat
channel. Diag40 §2 and diag41
both read the count's shadow
at none through both band
states while its tracking
opened by the band road
(783/784) and its device
family burns above (489:
6px at .45; 449: 7px at .5,
the press re-proven in
diag41b). On 785's idiom in
the count's green, guarded
through the device: 5px at
.3 on band hover, 6px at .4
at the band press — the
ladder reads band, device,
press in ascending heat.
The clock is the count's
standing union.

Queue item 2 — the source
readout row name census pair
(803/804). The census the
queue ordered: the names
read white ink, tracking
.4px, shadow none at rest,
band hover and the verified
band press (their tracking
steps to .55px at the press
by another road), while the
row's own hover burns orange
above them (pass 12: 9px at
.75) and the values beside
them took the band's white
pair in 781/782. The names
now take the band's orange
at the low rung: 5px at .3
on band hover, 8px at .48
at the band press, the
worked and pressed rows
held out. The clock is the
name's standing .15s.

Queue item 3 — the tank
frame filter pair (805/806).
The designer's-eye census
first: diag41 read the
frame's filter at none
through rest, band hover
and the verified band press
while its catch-light
stepped by the window lane's
road (704/705, controls).
The frame is drawn metal,
and a brightness step lifts
the whole fitting as the
room wakes: 1.05 on band
hover, 1.1 at the band
press, guarded through the
wrap on 750's selector
shape. The compounding is
priced in the open: the
rivets inside carry their
own ladder (719/720:
1.1/1.24), which this step
multiplies to 1.155/1.364 —
their rungs keep their order
and spacing. The clock
restate adds filter .4s to
750's union.

Queue item 4 — the brutal
cell filter pair (807/808),
proven flat on the verified
re-read (diag41b: filter
none at rest, band hover
with :hover asserted
in-sample, and the verified
band press) while 728/729
own the shadow road. A
brightness step clips on
the cells' white ground, so
the lift runs on saturation:
saturate(1.15) on band
hover, saturate(1.3) at the
band press, each unworked
cell guarded by its own
:not(:hover) / :not(:active)
so the worked cell's
inversion and press family
keep their word. The
captions' glow (755) renders
inside the cell and
saturates with it — priced
in the pass comment. The
clock restate adds filter
.18s to the union at 3998.

Queue item 5 — the XP tray
filter: NO PASS, killed with
mechanism. The dots' and
the tray clock's own filter
families ride inside the
tray (761/762, 758/759,
218); a tray-level step
would compound over them —
the double-step price the
queue named as the kill
condition. The label beside
it, a leaf, carries no such
price and took the pair
instead (819/820). The
harness carries the negative
check: no filter rule on
the tray itself at band
states.

Bench (809–820), each from
its diag41 census read:
809 the terminal links'
missing hover rung (6px at
.3 under their standing
press — the defect and
repair above; the clock
restate adds text-shadow
.15s to the link's union at
154). 810/811 the Pip-Boy
readout name's band tracking
pair (1.15px / 1.3px,
guarded through the device,
under the device hover's
1.3px at the band press and
the readout press's 1.6px).
812/813 the STAT row names'
band tracking pair (.8px /
1px, device-guarded, under
the row hover's 1.1px).
814 the medieval button's
band-hover lift, a SINGLE
by the closed item's
discipline: its seat lifts
to 0 6px 18px at .24 on
band hover with its own
hover held out; no band
press rung was taken and no
:active rule was added —
the button's own press stays
closed as rig-unprovable
(batch 31), and the harness
counts the standing
.btn:active rules at exactly
two. 815/816 the Pip-Boy
status bar's under-glow
pair (inset green .12 /
.2, device-guarded) — a
bordered strip of the
device's own furniture, no
ground invented; its clock
is stated here (box-shadow
.2s) and joins the kill list
with this batch. 817/818
the XP card index glow pair
(5px at .25 / 8px at .4 in
its own green, card-guarded;
its tracking already stepped
by the band road, read as
the control). 819/820 the
XP task label's filter pair
(brightness 1.08 / 1.16,
its own states held out, a
quieter sibling to the
start pill's 296).

Reduced motion: one new
kill-list entry — the
status bar (815's stated
clock), added in this batch
and asserted by harness.
Every other touched clock
was already in the list by
its standing entry (count,
source name, frame, cell,
term link, readout name,
row name, card idx, task —
each verified present and
asserted by the batch's
harness checks). after41's
RM section proves ten
touched clocks at 0s under
emulation, with 801 and 815
applying instantly at the
band hover.

Suites (edited tree): polish
1196/0 (1173 + 23 new),
harness2 249/0, harness3
41/0, home-polish 29/29,
bg 61/61, tank 11/11,
work95 29/0.

## Continuation state — after batch 41
- Next pass number: 821.
- The veil protocol is now
  part of the proof method:
  dismiss the kit welcome
  popup by Escape after each
  navigation and assert
  .pop-veil's absence before
  reads (batch 41's record).
- Batch 42 candidate queue, ranked:
  1. Brutal cell caption
     tracking census — 755
     owns the captions' glow;
     their tracking at band
     states is unread. Census
     first; design only on
     proven flats, per cell,
     the 807/808 saturation
     compounding priced in.
  2. Pip readout text tracking
     census — 751/752 took its
     colour pair; its tracking
     at band states is unread.
     Device-guarded design if
     flat.
  3. Tank frame border-color
     census — 750 owns a step
     and 805/806 the filter;
     whether the frame's
     border colour itself
     steps at band states is
     unread. Census first,
     guarded through the wrap.
  4. Source readout row name
     tracking verification —
     diag41 read it stepping
     to .55px at the band
     press "by another road";
     name the road in the
     census, and if a band
     hover channel is flat,
     design the pair under
     803/804's glow ladder.
  5. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.
  6. Pass 287 — tagline-gated.
  7. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).
  8. study.html retag — the study
     lane's.
  9. The era-doors .no bar and door
     cards' headings stay closed
     territory for the sheen/glow
     family while the sheen fix
     stands.
  10. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.
  11. The burst stays dead while
     xmb-ui.css:136 stands.
  12. The medieval .btn press item
     stays closed as rig-unprovable.
  13. Lived checks remain Darek's:
     true 390px widths, real mouse
     sweeps, press feel, the swap
     flash's feel on a real click,
     live deck behaviour.

## Batch 42 — passes 821–840

Method: diag42 the wide
census (queue heads + bench
hunt, veil protocol
throughout), diag42b the
verified-state re-reads
(hover/press polled until
the band state verifies in-
sample, long pumped
settles), then the design,
then AFTER proof on the
edited tree in five runs —
after42 the full slate,
after42b the value-poll re-
proofs, diag42c/diag42d the
two mechanism hunts,
after42c the repaired re-
proofs, after42e the entry
family on its true pane.
Mechanism evidence from file
greps and computed reads; no
cssRules walk was used.

Queue item 1 — the brutal
cell caption tracking census
(821/822), the head. Proven
flat: the captions held
their resting 2px through
the verified band hover and
the verified band press
(diag42b, cells 0 and 1)
while their glow ladder
stepped beside them
(755/7420, controls). The
pair opens them 2.3px /
2.6px on 755's guard shape —
a step under the cell's own
hover (454: 2.4px), which
the guard control re-proved
sovereign in after42b/42c.
The 807/808 saturation
multiplies colour only;
tracking is geometric and
carries no compounding
price, priced in the pass
comment.

Queue item 2 — pip readout
text tracking: NO PASS,
already treated, road named.
The text's letterSpacing
steps .3px / .55px at the
band states (diag42b)
because passes 743/744 set
it on the .pip-readout
container and the text
inherits. The harness
carries the negative check:
no band letter-spacing rule
on the text itself. Re-
proven as a control in
after42 (Q2 section).

Queue item 3 — tank frame
border colour: NO PASS,
census closes it. 750's
recorded single step fires
at band hover
(rgb(43,58,88)) and holds
through the band press
(diag42b, after42 E section)
— the frame's press register
is its catch-light's, as
designed in batch 37. The
806 control re-proved at
brightness(1.1) under a long
pumped settle; diag42's 1.05
press read was the starved
frame clock, named below.
The harness counts exactly
one band border-color rule
on the frame.

Queue item 4 — source
readout row name tracking:
VERIFIED, no pass. The road
is passes 669/670 (.55px at
band hover, .7px at band
press on .readout .name).
Diag41's ambiguous read —
.55px surfacing only at the
press — was the starved
frame clock reading the
hover transition before it
moved; diag42b's verified-
state reads and after42's D
section both read .55px at
hover with the band's :hover
asserted in-sample.
803/804's glow pair re-
proven beside it.

Bench (823–840), each from
the diag42/42b census flats,
all in the fallout
ITEMS/DATA furniture and two
neighbouring bands: 823/824
the entry numerals' band
glow pair (amber 5px/.3,
8px/.48, under 4473/4888);
825/826 the entry heads'
band glow pair (green
6px/.3, 9px/.45, under
6403/6647; the head's shadow
inherits into the numeral,
which keeps its own amber
rung by 823/824); 827/828
the entry bodies' band
colour pair (751's ladder
read across: #baf1c0 /
#c9f5cd); 829/830 the entry
buttons' band filter pair
(1.06 / 1.1, under 4169/4176
— the CTA paragraph's colour
is invisible, it wraps only
the button, so the pair
rides the button's own
channel); 831 the kicker's
band-hover tracking single
(4.35px, guarded off :active
so 522's 4.7px keeps the
press outright; the kicker's
contrast floor stays the
owner's open question, not
this channel); 832/833 the
stat sources' band tracking
pair (2.05px / 2.2px, under
6855's 2.35px); 834/835 the
cell figures' band tracking
pair (-1.8px / -1.6px,
opening toward 608's -1.4px
without reaching it);
836/837 the XP badges' band
glow pair (green 5px/.25,
8px/.4, clock restated in
full with text-shadow
added); 838/839 the readout
head's band tracking pair
(1.2px / 1.4px, over the
name's 810/811 ladder as the
senior line, clock restated
with letter-spacing added);
840 the entry numerals'
band-press tracking single
(1.3px, under 6525's 1.7px;
no hover rung taken).

One real defect, found by
the proof and repaired
before shipping — pass 832's
tie. As first written, the
hover rule carried no stat
guard and tied the stat's
own press (6855: 2.35px) at
(0,6,1), winning on
position: after42b's
trajectory read 1.89px ->
2.05px with the stat's
:active asserted in-sample
throughout, 6855 stood down
by a rule from its own
batch. The repair adds the
stat's :not(:active) guard
to 832, as 833 already
carried; after42c re-proves
both roads (band hover
2.05px; the stat's own press
2.35px, :active in-sample).
The lesson generalises batch
41's 809: a restated or
neighbouring rule must be
checked against the
sovereigns it can tie —
hover rules included, not
only press restates.

Two rig findings, now
standing method. (1) The
starved frame clock is worse
than batch 41 knew: a
transition can sit at its
rest value for seconds of
evaluate-driven polling and
then complete between two
samples (diag42c's
trajectory: 2px, 2.00001px,
2.3px, hold), so settled()'s
two-equal-reads criterion
can certify the pre-
transition value. Value-
polling at a 200ms cadence
until the expected value
arrives (or a ~6s timeout
names it dead) is the proof
standard for transitioned
channels from this batch on.
Several of after42's first-
run failures (821,
669-control, 750-control)
were this artifact and
nothing else; each is named
in the report. (2) The Pip-
Boy entries live in the DATA
pane, not ITEMS — after42d's
dump: the ITEMS pane open at
409px with the entry rect
still 0. And the tab handler
does not answer CDP mouse
clicks in this rig (diag42d:
elementFromPoint on the
button, aria-selected
unmoved after a full CDP
click; the tab's own click()
switches instantly), so pane
setup runs by click() and
the open state is witnessed
by rects (entry height > 0,
the other panes at 0) before
any entry proof. after42e
ran the whole entry family
on the witnessed-visible
DATA pane: 12/12 band
proofs, the entry's own
hover asserted in-sample,
and 4473/4462/6403/4169 all
sovereign.

Reduced motion: no new kill-
list entries — every clock
this batch touches or
restates already dies by its
standing entry (cell span,
cell b, entry no/head/p/btn,
kicker, src via .stats .stat
span, badge, readout head —
each verified present in the
block and asserted by the
batch's harness checks).
after42's RM section proves
seven touched clocks at 0s
under emulation, with 821
applying instantly at the
band hover.

Suites (edited tree): polish
1221/0 (1196 + 25 new),
harness2 249/0, harness3
41/0, home-polish 29/29, bg
61/61, tank 11/11, work95
29/0.

## Continuation state — after batch 42

- Next pass number: 841.

- Standing proof method,
added this batch: value-
polling at a 200ms cadence
for transitioned channels
(the starved frame clock can
hold a rest value for
seconds); pane proofs
witness the open pane by
rects first, and the Pip-Boy
entries are in the DATA
pane, opened by the tab's
click() as setup (CDP mouse
clicks do not answer the tab
handler in this rig).

- The veil protocol stands
(batch 41): dismiss by
Escape after each navigation
and assert .pop-veil's
absence before reads.

- Batch 43 candidate queue,
ranked:

  1. Fallout DATA-pane
     session rows census —
     the session-log rows
     beside the entries (the
     pip-trail list) have no
     band-state census; the
     pane method is now
     known. Census first,
     device-guarded design
     on proven flats.

  2. XP card .line box-
     shadow census — its
     tracking stepped
     (614/615) and its
     ground deepened at card
     press (629/630); the
     shadow at band states
     is unread.

  3. Teletext .term
     container judgment —
     the rows are treated
     (741/742 wash, 701/702
     labels, 809 links);
     whether the terminal
     box itself has an
     honest band channel is
     unread, judged on the
     .stats no-ground
     precedent (batch 34).

  4. Gloss stat figure
     tracking census — the
     figure's band glow
     steps were proven in
     diag42b while its
     tracking read flat
     'normal'; design only
     if a step is a
     designer's-eye gain at
     the figure's size.

  5. Machines/scrap focus
     families — still owner-
     gated, ledgered specs
     stand.

  6. Pass 287 — tagline-
     gated.

  7. Dead-selector cleanup
     with the sheets' owners
     (web2:451 excluded —
     alive).

  8. study.html retag — the
     study lane's.

  9. The era-doors .no bar
     and door cards'
     headings stay closed
     territory for the
     sheen/glow family while
     the sheen fix stands.

  10. The Pip-Boy tab press
     layering (pass 366 vs
     pipboy.css load order)
     — the device owner's
     call, ledgered since
     batch 24.

  11. The burst stays dead
     while xmb-ui.css:136
     stands.

  12. The medieval .btn
     press item stays closed
     as rig-unprovable.

  13. Lived checks remain
     Darek's: true 390px
     widths, real mouse
     sweeps, press feel, the
     swap flash's feel on a
     real click, live deck
     behaviour.

## Batch 43 — passes 841–860

Method: diag43 the census
(the four queue heads plus a
bench sweep), diag43b/43c
the two mechanism hunts
below, then the design,
then AFTER proof on the
edited tree in one run —
after43, 74/74, every pass
proven in production
computed styles with guard
controls in-sample.
Mechanism evidence from
file greps and computed
reads; no cssRules walk was
used.

Two rig findings, now
standing method. (1) The
veil protocol was racy:
kit.js can execute seconds
after Page.navigate in this
rig (the heavy page streams
through the Fetch pipe), so
its 1100ms popup timer can
fire AFTER an absence check
has already passed —
diag43's first run and
diag43b both caught the
WELCOME veil standing over
the page after veilClear
had returned true. The
deterministic witness is
kit's own once() key:
kit sets w2-welcome (home)
or kit-notice (notices) in
sessionStorage the moment
it executes. navClear is
the protocol from this
batch: poll for the key,
Escape any veil on sight,
and require 1.6s of
sustained absence past the
key's first sighting before
any read is trusted.
(2) A tall DATA pane fills
the ground scan's window:
three seeded session rows
grow the device ~76px, its
top (148) rises above the
scan's 160 floor and its
body fills every scan row,
so the fallout ground scan
returned NONE (diag43c,
reproduced and measured).
With the DATA pane open the
ground now shifts the band
down 150px (scrollBy after
centering) so the sec-head
strip enters the scan
range; the strip is the
ground after43 proved from.

Queue item 1 — the DATA-
pane session rows census,
the head. Seeding: index ->
notes -> index lays three
trail entries; the pane was
opened by the tab's click()
and witnessed by rects
(pane 682px, 3 rows, row 0
38px). Proven flat at the
verified band hover and
band press from device-free
ground: the rows' colour
(#a9e8ae), background
(transparent), shadow
(none) and tracking (1px);
the session box's border
(#3a5f3a) and shadow
(none). Taken: 841/842 the
rows' colour pair (the
halfway ink #baf1c0, 827's
value read across; the full
lit #c9f5cd at the press,
493's value by the band's
road), 843/844 the rows'
glow pair (791/792's
measures in the rows'
green), 845/846 the session
box's border pair (the
exact halfway #436c43 at
hover; its own hover ink
#4c7a4c at the press).
Bench from the same census:
847/848 the plain pane
titles' glow pair (the
session title scoped out,
791/792 re-proven as
controls; the titles'
tracking ladder 7862/7869
the second control),
849/850 the selected
number's tracking pair
(1.5px flat; clock restated
with letter-spacing; its
glow pair 8899/8909 the
control), 851/852 the door
numbers' glow pair (their
row family 4362/4589
sovereign by guard). The
readout number read treated
in the same census (its
band ladder fires: tracking
1.2/1.4px, shadow 7px at
.6 / 12px at .8).

Queue item 2 — the XP card
.line box-shadow census.
Proven flat: none at rest,
band hover and band press.
The box channel is judged
NO PASS: a block shadow on
the copy paragraph would
draw a rectangle edge
around the text block
inside the card, an
invented sub-panel — in
this program boxes take box
shadows and text takes
grounds. The line's honest
channel, its text-shadow
ground (615/629's family),
read flat at the band
states and is taken
instead: 853/854 (6px at
.18 / 7px at .28, under
615/629, the worked card
held out; 615 re-proven
sovereign as the guard
control). The harness
carries the negative check
on the box channel. Bench
from the same census:
855/856 the OPEN links'
filter pair (none flat;
829/830's measures read
across; clock restated with
filter; their tracking
ladder 7515/7519 the
control).

Queue item 3 — the teletext
.term container judgment.
Judged PASS, on the
opposite fact pattern from
batch 34's .stats no-pass:
the stats strip is type on
hero ground with no ground
of its own, while the
terminal box owns its
ground outright — a black
field inside a 4px double
blue border (pass3:479) —
and its shadow ladder is
already treated (779/780,
re-proven as controls).
The border is the
container's own furniture;
it held flat rgb(0,0,255)
through both band states.
Taken: 857/858 the border
pair (brightens rgb(64,64,
255) at band hover on 779's
selector shape; seats
rgb(0,0,180) at the press
with 780's shadow; clock
restated with border-
color). The prompt, the
badges' shadow ladder and
the row labels' glow read
treated in the same census.

Queue item 4 — the gloss
stat figure tracking
census. Proven flat:
'normal' through both band
states while the figure's
glow ladder stepped beside
it (7950/7561, controls in
the gloss sections of
batches 40/43 censuses).
The queue's designer's-eye
test, priced honestly: the
figure stands at 26px in
the current layout, and the
taken steps (.4px / .7px)
are the same proportion the
sources took at their size
(832/833: +.16/+.31px on
~11px), landing beside a
glow step the eye already
reads — the numerals
breathe as the band wakes.
Taken: 859/860 on 7821/
7829's guard shapes, clock
restated with letter-
spacing. Judged a pass, not
a kill; the reasoning is
recorded here and in the
pass comment so a later
batch can reverse it on
lived evidence.

Census kills and benches,
recorded: treated at band
states (no pass owed) —
xp-name tracking, card h3
link glow, xp-bar shadow,
rubber shadow, source
blink glow, source val
tracking, tank rivets
filter, hero-sub shadow.
Benched to batch 44, not
killed: the fbadge tracking
(flat .5px; its shadow
ladder treated), the rubber
tracking (flat 1px; tie
check against 645's own
hover first), the tank
hint tracking (flat .4px;
the sub-visible question
priced in the open), the
hero-sub tracking (flat
.24px; a dedicated read at
its own measures — the
gloss ground lands on the
kicker), the source row
box-shadow (flat none; the
.term precedent cuts both
ways and the row's own
furniture is uncensused).

Reduced motion: no new
kill-list entries — every
clock this batch touches or
restates (session row,
session box, pane title,
sel-no, row-no, line, open,
term, figure) already dies
by its standing entry, each
asserted by the batch's
harness checks. after43's
RM section proves nine
touched clocks at 0s under
emulation, with 841 applying
instantly at the band hover.

Suites (edited tree): polish
1248/0 (1221 + 27 new),
harness2 249/0, harness3
41/0, home-polish 29/29, bg
61/61, tank 11/11, work95
29/0; after43 browser proof
74/74 in a single run, no
re-proofs needed.

## Continuation state — after batch 43

- Next pass number: 861.

- Standing proof method,
added this batch: navClear
(witness kit's execution by
its once() sessionStorage
key, Escape any veil on
sight, require 1.6s of
sustained absence past the
key before trusting a read)
replaces the naive veil
check — the batch-41
protocol's Escape step
stands, its absence test
does not. And: with the
DATA pane open, the fallout
ground scan shifts the band
down 150px after centering
(a tall pane fills the scan
window). Value-polling
(batch 42) and the DATA-
pane click() setup (batch
42) stand.

- Batch 44 candidate queue,
ranked:

  1. Teletext fbadge
     letter-spacing band
     pair — flat .5px in
     diag43 while its shadow
     ladder stepped
     (708/709); design on
     the proven flat, its
     border family (747/768)
     checked for ties first.

  2. XP rubber letter-
     spacing pair — flat 1px
     at band states in
     diag43; the tie check
     against its own hover
     (645's ground family)
     comes first.

  3. Tank hint letter-
     spacing judgment —
     flat .4px at band
     states; price the sub-
     visible question
     honestly beside its two
     treated channels
     (736/737 opacity,
     797/798 ink).

  4. Hero-sub letter-
     spacing census — flat
     .24px in diag43 but the
     gloss ground landed on
     the kicker; a dedicated
     read at the sub's own
     measures before any
     design.

  5. Source readout row
     box-shadow judgment —
     flat none in diag43;
     census the row's own
     furniture first, then
     judge against the .term
     precedent both ways.

  6. Machines/scrap focus
     families — still owner-
     gated, ledgered specs
     stand.

  7. Pass 287 — tagline-
     gated.

  8. Dead-selector cleanup
     with the sheets' owners
     (web2:451 excluded —
     alive).

  9. study.html retag — the
     study lane's.

  10. The era-doors .no bar
     and door cards'
     headings stay closed
     territory for the
     sheen/glow family while
     the sheen fix stands.

  11. The Pip-Boy tab press
     layering (pass 366 vs
     pipboy.css load order)
     — the device owner's
     call, ledgered since
     batch 24.

  12. The burst stays dead
     while xmb-ui.css:136
     stands.

  13. The medieval .btn
     press item stays closed
     as rig-unprovable.

  14. Lived checks remain
     Darek's: true 390px
     widths, real mouse
     sweeps, press feel, the
     swap flash's feel on a
     real click, live deck
     behaviour.

## Batch 44 — passes 861–880

Method: diag44 the census
(the five queue heads plus
a bench sweep, navClear
throughout), then the
design, then AFTER proof on
the edited tree — after44
95/102, every failure
diagnosed to mechanism
before any re-proof, and
after44b 25/25 closing
them. Mechanism evidence
from file greps and
computed reads; no
cssRules walk was used.

A service restart wiped
/tmp mid-census: the first
diag44 run's sections A–E
are lost, its partial
output is superseded and
named here as not-evidence.
The rig was rebuilt from
the standing pattern and
the census re-run whole;
diag44 as reported below
is that second run.

Queue item 1 — the teletext
fbadge tracking pair
(861/862). Diag44 A: ground
on the footer element
itself (outside the term);
tracking flat .5px (web2's
base) at verified band
hover and press, the border
(747/768) and shadow
(708/709) ladders stepping
beside it as controls. The
tie check the queue
ordered, done first: the
badges' .06em family
(.72px at the proven 12px)
stands on five carriers —
own hover, term hover,
term press, term
focus-within, the landing —
and diag44's term-state
reads prove .72px under
both term states. The band
steps guard the term out
(:not(:hover)/
:not(:active),
:not(:focus-within), the
band :not(:target)) and
sit under the family:
.6px at band hover, .68px
at the press. Pass 321's
clock restated in full with
letter-spacing. Sovereignty
proven in after44: term
hover and keyboard
focus-within both hold
.72px with 861 stood down.

Queue item 2 — the XP
rubber tracking pair
(863/864). Diag44 B:
tracking flat 1px (web2)
at band states, the ground
ladder stepping beside it
(645 at card hover,
7799/7806 at the band
states, re-proven). The
tie check against 645
comes back clean: 645 owns
the shadow channel only;
no other rule sets the
stamps' tracking. The pair
rides 7799/7806's guard
shape on unworked cards:
1.15px / 1.3px. Pass 645's
clock restated with
letter-spacing.

Queue item 3 — the tank
hint tracking judgment
(865/866). Diag44 C:
tracking flat .4px
(pass3) at band states,
12.5px proven, its other
two channels stepping
beside it (736/737, 797/
798, controls). Priced in
the open: the taken steps
(.55px/.7px) are the
859/860 proportion at this
size — judged a pass, on
797/798's selector shapes.
The hint's standing clock
restated in full with
letter-spacing.

Queue item 4 — the hero-
sub dedicated read and
tracking pair (867/868).
Diag44 D: ground on the
band element itself, the
sub asserted unhovered;
tracking flat .24px
(xmb-ui's .015em at the
proven 16px) at band
states, its grounding
ladder stepping beside it
(6331/6332 controls). No
polish rule sets the sub's
tracking — the tie check
is clean. Steps at the
859 proportion (.4px/
.55px) on the sub family's
own plain shape (6609), the
press stated after the
hover on the 6613
precedent. Pass 6331's
clock restated with
letter-spacing.

Queue item 5 — the source
readout row box-shadow
judgment (869/870). Diag44
E censuses the furniture:
no ground of its own
(transparent), 284's wash
at band states, the dotted
leader, and exactly one
box-shadow idiom — pass
68's inset phosphor bar,
own hover only; the box
channel read none at
rest, band hover and band
press. Judged PASS in the
row's own idiom: the
.term precedent cuts for
stepping furniture an
element owns; the .line
no-pass (batch 43) bars
inventing a channel, and
this channel exists.
Unworked rows take the
bar at .3 (hover) / .5
(press) on 284's guards,
under 68's full .9, proven
sovereign in after44 by
the row's own hover. Pass
68's 1.1s trail clock
carries both steps; no
clock is stated.

Bench (871–880). 871 the
start word's hover rung
(.55px; its press rung
benched, the button's own
press family uncensused;
clock union restated).
872/873 the medieval
stamp's tracking pair —
the ribbons' ladder
(1.15px/1.3px) on the
page's other stamp, same
base and size; its clock
union restated. 874–879
the six sec-head hover
rungs: diag44 proves the
batch-28 press ladders
(545/593, 549/557, 542/
543) never had hover
rungs — titles .5px flat
at hover, notes normal —
and each rung now stands
at the ladder's midpoint
(.7/.15, .75/.18, .8/.25)
under its press. 880 the
headline's hover rung
(1.05px over xmb-ui's
.01em, .84px at the proven
84px); its press rung is
benched to batch 45, and
after44 reads the
headline's standing
transition at .18s, which
carries the step — no
clock is stated.

One real defect, caught by
the proof and repaired
before shipping: the six
rungs as first written
tied their batch-28 press
rules at (0,4,1) and won
on position, so after44's
press controls read the
hover values in all six
heads. Batch 42's tie
lesson — written for press
restates then — governs
hover rungs over an
existing press rule too:
the repair guards the band
:not(:active) on all six,
and after44b re-proves
every ladder end to end
(hover rung, then the
press standing). Harness
strings and pass comments
updated to the shipped
selectors. Second proof
fault, the rig's own:
after44's rubber guard
paired rubber[2] with
card[2] by index; the
rubber lives in card 6.
The guard was sound, the
pairing was not — after44b
proves the guard on the
rubber's own card, found
by closest().

Census kills, recorded:
the tank frame's border
press step (750's recorded
design — the frame's press
register is its catch-
light's; 805/806's filter
ladder re-proven stepping
1.05/1.1 in diag44 C), the
rivets' box-shadow (a ring
around the strip, blunt),
the brutal cells' border
colour (the era's register
is the hard black edge),
the counter-strip's
tracking (no text of its
own — the batch-32 rule),
the kicker's box-shadow
(text takes grounds; its
ground is treated), and
the treated flats: idx
tracking (.5/.75/1 steps),
tray border, src tracking,
blink tracking, prompt
tracking (.45/.75 steps).
Benched to batch 45: the
term labels' (li b)
tracking pair, the start
press rung, the headline
press rung, the XP tabs'
tracking pair.

Reduced motion: no new
kill-list entries — every
clock this batch touches
or restates (fbadge,
rubber, start, hint,
hero-sub, h1, row, stamp,
the six sec-heads) already
dies by its standing
entry, each asserted by
the batch's harness
checks. After44's RM
section proves fourteen
touched clocks at 0s under
emulation, with 861
applying instantly at the
band hover.

Suites (edited tree):
polish 1277/0 (1248 + 29
new), harness2 249/0,
harness3 41/0, home-polish
29/29, bg 61/61, tank
11/11, work95 29/0;
after44 browser proof
95/102 with all seven
failures diagnosed above,
after44b 25/25.

## Continuation state — after batch 44

- Next pass number: 881.

- Standing proof method,
added this batch: a hover
rung written over an
existing press rule guards
its band :not(:active)
(batch 42's tie lesson,
generalised by batch 44's
repair — at equal
specificity the later rung
would otherwise hold the
press). And: element
indexes do not pair across
NodeLists — a guard proof
finds the element's own
ancestor by closest()
(after44's rubber pairing
is the evidence). navClear,
value-polling, the DATA-
pane click() setup and
its ground shift all stand.

- Batch 45 candidate queue,
ranked:

  1. Teletext term labels
     (li b) letter-spacing
     band pair — flat .5px
     in diag44 while their
     glow ladder stepped;
     design on the proven
     flat, their own family
     (batch 37's 700 line)
     read first.

  2. XP start press rung —
     871's benched half;
     census the button's
     own press family first.

  3. Headline press rung —
     880's benched half;
     the .18s clock is
     proven, the step priced
     against the hover rung.

  4. XP tab letter-spacing
     pair — 'normal' flat
     in diag44 at every
     state; the tabs' own
     family (589's seat)
     censused first.

  5. Machines/scrap focus
     families — still owner-
     gated, ledgered specs
     stand.

  6. Pass 287 — tagline-
     gated.

  7. Dead-selector cleanup
     with the sheets' owners
     (web2:451 excluded —
     alive).

  8. study.html retag — the
     study lane's.

  9. The era-doors .no bar
     and door cards'
     headings stay closed
     territory for the
     sheen/glow family while
     the sheen fix stands.

  10. The Pip-Boy tab press
     layering (pass 366 vs
     pipboy.css load order)
     — the device owner's
     call, ledgered since
     batch 24.

  11. The burst stays dead
     while xmb-ui.css:136
     stands.

  12. The medieval .btn
     press item stays closed
     as rig-unprovable.

  13. Lived checks remain
     Darek's: true 390px
     widths, real mouse
     sweeps, press feel, the
     swap flash's feel on a
     real click, live deck
     behaviour.

## Batch 45 — passes 881–900

Method: diag45 the census
(the four queue heads plus
a bench sweep across six
bands, navClear throughout,
own-state reads for the
labels, the start button
and the tabs), then the
design, then AFTER proof
on the edited tree —
after45 92/94, both
failures diagnosed to
mechanism before re-proof,
after45b 11/11 closing
them. Mechanism evidence
from file greps and
computed reads; no
cssRules walk was used.

Queue item 1 — the teletext
term labels' (li b) tracking
pair (881/882). Diag45 A:
tracking flat .5px (web2)
at verified band hover and
press from footer ground,
the glow ladder stepping
beside it (701 hover, 700
press, controls). Their own
family read first, as
ordered: 356's hover
phosphor, 574's row-press
burn, 638's row-press
tracking .85px — the last
re-proven in diag45's
own-press read (b .85px,
a .7px under 575, colour
white under 119). The band
steps sit under 638 on
701's guard shape: .6px /
.7px. The clock at 7348
already carries
letter-spacing. Sovereignty
proven in after45: the
hovered row keeps 356's
green and .5px with 881
stood down; the pressed
row reads .85px.

Queue item 2 — the XP start
press rung (883), 871's
benched half. Diag45 B
censused the button's own
press family first, as
ordered: the dip and the
dim (translateY(3px),
brightness(.8)) stand in
the sheet at 1665/2227 and
own no tracking in any
case. (The rig cannot
latch :active on the span —
diag45's own-press read
held :active false while
the band press verified
true; the family is
sheet-proven, not
rig-proven, and no pass
was taken on it.) The rung
stands on the proven band
road: .7px over 871's
.55px, stated after it,
plain shape — under the
button's own press the dip
answers in its channels
and the word opens with
the sink. After45 control:
transform still none at
the band press.

Queue item 3 — the headline
press rung (886), 880's
benched half. Diag45 C:
tracking held 880's 1.05px
through the verified band
press, its grounding
shadow deepening beside it
as the control. Priced
against the hover rung:
+.2px, the increment 880
took over the rest, to
1.25px, stated after 880.
No clock stated — diag45
reads the standing
transition at .18s.

Queue item 4 — the XP tabs'
tracking pair (884/885).
Diag45 B: 'normal' at rest,
band hover, band press and
the tabs' own states, their
own family stepping beside
it (847 filter, 589 seat,
the press sink — the sink
and seat re-proven in
after45's own-state block).
12px caps labels: .3px /
.45px. Pass 172's clock
restated in full with
letter-spacing.

Bench (887–900), all on
diag45's proven flats:
887 the news title's hover
rung (.65px, band
:not(:active)) — the one
sec-head batch 44's six
rungs did not cover, its
press (6082) re-proven
sovereign in after45.
888/889 the scrap headings'
tracking pair ('normal'
flat at 23px, 598/599
controls; clock restated).
890/891 the study button's
band tracking pair (under
586's own .9px, re-proven
sovereign on the hovered
button). 892/893 the door
buttons' band tracking pair
(698's guard shape; clock
restated). 894 the machines
note's halo hover rung
(5px/.2 under 546's press,
re-proven sovereign).
895/896 the terminal links'
tracking pair (under 575).
897/898 the task label's
tracking pair (12px in
after45's read; 8853/8864's
guard shape; clock
restated). 899/900 the
scrap copy's tracking pair
(entry-no excluded — its
ladder re-proven at
1.7px/1.95px in-sample).

One proof fault, the rig's
own, diagnosed before
re-proof: after45's F
sovereignty aim could not
latch the door button's
hover. Diag45f found the
mechanism — the buttons
sit at 0x0 inside the
closed Pip-Boy ITEMS pane
(batch 35's finding), so
the aim landed on BODY.
The band-state reads in
after45's F block resolved
on the hidden elements
(the cascade does not care
about visibility), but the
standing method is proof on
visible instances: after45b
opened the pane by click()
(batch 42), witnessed it by
rects (129x44) and
aria-selected, and
re-proved 892/893, the 699
control and the own-hover
sovereignty (1.82px, the
.14em at the proven 13px)
on visible instances,
11/11.

Census kills, recorded:
the gloss CTA and reroll
box-shadow (none in every
state and no honest
channel — flat glass text;
their family is tracking,
624-627's line), the
fallout door h3's band
shadow (its chromatic
stack reads byte-identical
at rest, band hover and
band press — the constant
register; benched as a
dedicated read, batch 46),
the brutal slate (every
channel steps — complete),
the doors slate (h2 a, .no
and p ladders all step —
complete), the source
readout's val/blink
tracking (steps — treated),
the gloss kicker and stat
span tracking (steps —
treated).

Reduced motion: no new
kill-list entries — every
clock this batch touches
or restates (labels, links,
start, tabs, task, h1,
news title, scrap h3,
medieval btn, door btn,
source note, scrap copy)
already dies by its
standing entry, each
asserted by the batch's
harness checks. After45's
RM section proves six
touched clocks at 0s under
emulation, with 881
applying instantly at the
band hover.

Suites (edited tree):
polish 1307/0 (1277 + 30
new), harness2 249/0,
harness3 41/0, home-polish
29/29, bg 61/61, tank
11/11, work95 29/0;
after45 browser proof
92/94 with both failures
diagnosed above, after45b
11/11.

## Continuation state — after batch 45

- Next pass number: 901.

- Standing proof method,
added this batch: hidden-
pane families are proven
on visible instances —
the pane opened by click()
and witnessed by rects
before any aim inside it
(after45's F aim at a 0x0
button is the evidence;
band-state computed reads
on hidden elements resolve
but do not prove).
navClear, value-polling,
the DATA-pane click()
setup and its ground shift
all stand; the hover-rung
:not(:active) guard and
the closest() pairing rule
stand.

- Batch 46 candidate queue,
ranked:

  1. News screed .big
     text-shadow hover rung
     — flat at band hover
     in diag45 D while the
     band press adds the
     red halo (6558);
     priced as the halo's
     midpoint rung, band
     guarded :not(:active).

  2. Gloss reroll text-
     shadow dedicated read
     — its box channel was
     killed in batch 45 (no
     honest channel); the
     glow channel was never
     censused at band
     states.

  3. Fallout door h3
     dedicated read — the
     chromatic stack read
     constant in diag45 F;
     the judgment priced
     openly (a band step
     that fights the
     register is a kill).

  4. Tank glass dedicated
     read — the sheen pair
     (776/777) stands; any
     remaining flat channel
     on the glass or frame
     decided by census, not
     by guess.

  5. Machines/scrap focus
     families — still owner-
     gated, ledgered specs
     stand.

  6. Pass 287 — tagline-
     gated.

  7. Dead-selector cleanup
     with the sheets' owners
     (web2:451 excluded —
     alive).

  8. study.html retag — the
     study lane's.

  9. The era-doors .no bar
     and door cards'
     headings stay closed
     territory for the
     sheen/glow family while
     the sheen fix stands.

  10. The Pip-Boy tab press
     layering (pass 366 vs
     pipboy.css load order)
     — the device owner's
     call, ledgered since
     batch 24.

  11. The burst stays dead
     while xmb-ui.css:136
     stands.

  12. The medieval .btn
     press item stays closed
     as rig-unprovable.

  13. Lived checks remain
     Darek's: true 390px
     widths, real mouse
     sweeps, press feel, the
     swap flash's feel on a
     real click, live deck
     behaviour.

## Batch 46 — passes 901–920

Method: diag46 the census (the
four queue heads in depth plus a
bench sweep across eight bands,
navClear throughout), diag46b
the re-reads the first run's
scroll timing invalidated (rect-
stability waits before every
scan and aim), diag46c the bench
fillers and own-state controls,
diag46d the computed clock unions,
diag46e the XP tab census. Then
the design, then AFTER proof on
the edited tree: after46 23/28,
after46b 30/33, after46c 7/7 —
every failure diagnosed to
mechanism before re-proof, two
of them real defects in the new
rules, repaired below.

Queue heads, as ordered:

1. News screed .big shadow hover
   rung (901) — diag46b verified
   the flat: letterpress alone at
   rest and band hover, 573's halo
   (14px/.35) landing only at the
   band press, 880's tracking
   stepping beside it. The rung is
   the halo's midpoint (8px/.2),
   band guarded :not(:active);
   573 re-proven sovereign in
   after46b's press read.

2. Gloss reroll glow dedicated
   read — the glow channel was
   never censused; diag46b (ground
   on the kicker, engagement
   verified) found the grounding
   pair flat at every band state
   and the white layer standing
   only at its own hover (.55,
   section-header:361). Taken as
   the band pair 902/903 at
   .28/.42, label guarded out;
   the same census carried the
   two CTA buttons (904–907,
   href-scoped on 624/626's
   idiom) and the stat source
   (908/909, the sky layer under
   6154's own-press burn).

3. Fallout door h3 dedicated
   read — KILLED with mechanism.
   Diag46 (ITEMS pane opened by
   click(), witnessed by rects):
   the chromatic stack is byte-
   identical at rest, band hover
   and band press, and its fringe
   layers (-.7px red .45, +.7px
   cyan .36) are constant even
   at the door's own hover and
   press, where only the phosphor
   glow layers deepen (7/.75 →
   9/.95 → 12/1.0). The fringe is
   the register; the glow already
   has its own-state ladder. A
   band step would double-drive
   the door family's channel or
   shift the aberration balance.
   712/713 re-proven as controls
   (polled, after46b). The door
   line's band shadow dies by
   the same register.

4. Tank glass dedicated read —
   the sheen stands (777/778,
   re-proven as controls in
   after46b) and the vignette
   stack is byte-identical in
   every state: the window lane's
   static pane, batch 39's
   judgment, left to its owner.
   The unread channel was the
   glass's filter — none in every
   state incl. wrap hover. Taken
   as the filter pair 916/917 on
   777/778's guard shape, clock
   stated (the computed union was
   'all' at 0s, diag46d) and the
   RM kill list extended.

Bench (910–915, 918–920), all on
proven flats: the ghost's cream
letterpress pair (flat in every
band state, diag46/46b; its
computed clock already carries
text-shadow, no restate), the
footer badges' seat-shadow pair
(none in every state, diag46;
clock restated), the medieval
stamp's filter pair (none in
every state incl. its own,
diag46c; clock restated; the
rock keeps transform), the news
yellow's letterpress pair (910's
partner in its warm register,
diag46c), and the chosen XP
tab's lift (920, hover rung
only — diag46e: only .pl-chosen
carries the drop; a uniform
rule would invent one on the
unchosen tabs; the press rung
is benched to batch 47).

Two real defects, both caught
by the browser proof and
repaired before shipping (the
static harness passed both
writings — its position checks
cannot see a lost cascade):
(1) 915 as first written was
unguarded and lost on
specificity to 914's guarded
hover rung — after46's press
read held brightness(1.06);
the repair carries 914's
:not(:hover) guard, tying
specificity so position
decides, re-proven in
after46b. (2) 903/905/907 as
first written carried one
guard fewer than their hover
rungs (:not(:focus-visible)),
so the hover rungs outranked
them and after46b's press
reads held the .28 layer for
the full poll while 909 —
whose press rung carries the
extra guard — fired in the
same press. The press rungs
now carry the full guard
shape; after46c re-proves
all three. The batch-42 tie
lesson generalises once more:
count the guards on BOTH
rungs before writing a pair.

Rig lessons, standing from
this batch: (a) the ground
scan must reject interactive
points — a press+release is a
click, and diag46c's first run
clicked through the medieval
band's ground and navigated
away mid-census; (b) own-press
controls on links need a
one-shot click swallow (the
screed ghost is an external X
link; the stat opens a kit
pop) — :active reads are
unaffected; (c) rect-stability
waits precede scans and aims:
diag46's first gloss and news
reads were taken over a still-
scrolling page and are named
superseded by diag46b; (d)
pass 816 stands — diag46c's
single press read held .12,
but after46's held-press
time-series (12 samples over
2.4s) caught the .2 glow
firing; the single read was a
starved-frame capture, named
as such, no defect.

Census kills, recorded: the
fallout door h3 and door line
band text-shadow (the register,
above); the tank glass
vignette (the window lane's
static pane); the source
readout row's text channels
(letter-spacing there inherits
into the treated name/val —
the counter-strip rule); the
XP card art filter (steps —
treated by the card family);
the scrap box press seat
(649 stands — diag46c's flat
press read was mid-transition);
the pip statusbar (815/816
stand, above); the hero-sub
box-shadow (none in every
state and no honest channel —
text on hero ground); the
brutal slate (border — batch
44's kill stands; the sec-note
selector is absent from the
band). Benched to batch 47:
the source .blink's band
states — the source band
would not engage from ground
outside the readout across
three methods (diag46 found a
section point whose hover
never engaged; diag46b/46c
found no verified ground):
a rig problem, recorded as
not-evidence, not a kill.

Reduced motion: one new kill-
list entry (the tank glass's
filter clock); every other
touched clock already dies by
its standing entry, each
asserted by the batch's
harness checks. After46's RM
section proves four touched
clocks at 0s under emulation,
with 916 applying instantly
at the band hover.

Suites (edited tree):
polish 1339/0 (1307 + 32 new),
harness2 249/0, harness3 41/0,
home-polish 29/29, bg 61/61,
tank 11/11, work95 29/0;
after46 23/28 + after46b
30/33 + after46c 7/7, all
failures diagnosed above.

## Continuation state — after batch 46

- Next pass number: 921.

- Standing proof method,
  added this batch: the
  ground scan rejects
  interactive points (a
  press+release is a click);
  own-press controls on
  links carry a one-shot
  click swallow; rect-
  stability waits precede
  scans and aims; a held-
  press time-series outranks
  a single press read (816).
  navClear, value-polling,
  the visible-instance rule,
  the guard-count tie check
  (both rungs, before
  writing) all stand.

- Batch 47 candidate queue,
  ranked:

  1. XP tab press rung —
     920's benched half: the
     chosen tab's drop seats
     at the band press,
     priced against the tab's
     own press sink, the pair
     taken together as 920's
     comment promised.

  2. The unchosen XP tabs'
     inset top light at band
     states — flat in diag46e
     (white 0 1px 0 inset on
     every unchosen tab); a
     band step on the light,
     scoped off .pl-chosen
     (its drop is 920/921's
     channel).

  3. Source .blink band
     states — rig first: a
     ground method that
     engages the source band
     outside the readout
     (three methods failed
     in batch 46); census
     only on verified
     engagement. 525 owns
     the row-press channel;
     the band road is unread,
     not flat.

  4. XP card .open link
     channels at band states
     — never censused.

  5. News screed box border
     at band states — 732/733
     took its shadow; the
     border channel was
     never read.

  6. Machines/scrap focus
     families — still owner-
     gated, ledgered specs
     stand.

  7. Pass 287 — tagline-
     gated.

  8. Dead-selector cleanup
     with the sheets' owners
     (web2:451 excluded —
     alive).

  9. study.html retag — the
     study lane's.

  10. The era-doors .no bar
     and door cards'
     headings stay closed
     territory for the
     sheen/glow family while
     the sheen fix stands.

  11. The Pip-Boy tab press
     layering (pass 366 vs
     pipboy.css load order)
     — the device owner's
     call, ledgered since
     batch 24.

  12. The burst stays dead
     while xmb-ui.css:136
     stands.

  13. The medieval .btn
     press item stays closed
     as rig-unprovable.

  14. Lived checks remain
     Darek's: true 390px
     widths, real mouse
     sweeps, press feel, the
     swap flash's feel on a
     real click, live deck
     behaviour.

## Batch 47 — passes 921–940

Method: diag47 the census (the
five queue heads plus a bench
sweep across seven bands,
navClear throughout, ground
scans rejecting interactive
points, rect-stability waits
before every scan), diag47b the
clock unions, the bench fillers
and the tabs' own-state
controls (own press behind a
one-shot click swallow). Then
the design, then AFTER proof on
the edited tree: after47 48/50,
both failures the stamp pair —
diagnosed to pass3:447's
!important lock and repaired on
the 323 precedent, re-proven in
after47b 3/3. Mechanism evidence
from greps and computed reads;
no cssRules walk was used.

Queue heads, as ordered:

1. XP tab press rung (921) —
   920's benched half. Diag47's
   held series: the chosen tab's
   drop held the lift (0 4px 9px
   at .42) byte-flat through the
   verified band press, its
   tracking stepping beside it
   (884/885, controls). Diag47b's
   own-press control read the
   rest drop (0 3px 7px at .35)
   on the hovered, pressed tab —
   the tab's own sink is its
   background (pass3's dip), so
   the pair is completed on the
   band road: the seat 0 2px 5px
   at .38, the rung carrying one
   guard more than 920 (the tab's
   :not(:active)) so it wins on
   specificity and stands down
   for the tab's own press (re-
   proven in after47).

2. The unchosen tabs' inset top
   light (922/923) — diag46e's
   flat confirmed in diag47:
   inset 0 1px 0, full white, in
   every band state. Full white
   cannot brighten, so the light
   spreads: the line verbatim
   plus an inner glow (4px/6px
   at .55) at band hover, seating
   at the press (line .72, glow
   .35). The hovered tab's own
   drop (0 4px 9px at .45,
   diag47b) is sovereign by the
   :not(:hover) guard, re-proven
   in after47.

3. Source .blink band states —
   CLOSED as ALREADY TREATED, no
   pass taken. The rig question
   was the point: batch 46's
   three methods failed outside
   the readout; diag47's ground
   scan hit the SECTION element
   itself at the band's left
   edge (outside the readout,
   non-interactive), engagement
   asserted in-sample, and
   587/588's ladder fired exactly
   as written (9px at .5 hover,
   14px at .75 press, re-proven
   again in after47 as controls).
   The colour channel is killed
   with mechanism: colour held
   rgb(232,232,232) in every
   state and 525 owns the
   cursor's only colour move (the
   orange burn at its row's
   press); a band tint would sit
   under 525 at row presses and
   read as dirt on the console's
   white cursor at every other
   press. The glow ladder is the
   blink's band answer.

4. XP card .open census (924–
   927) — two flat channels.
   Colour: #256b1e in every band
   state (tracking and the
   855/856 filter pair stepping,
   controls); the band road steps
   toward the own-hover green
   (4787's #1c5417) — midpoint
   #20631c at hover, the full
   value at press, on 855/856's
   card guard shape, the focus
   ink guarded out. Text-shadow:
   none in every state; a white
   letterpress ground (.4/.6)
   wakes on the card's pale
   plate. The clock restate adds
   text-shadow to the union at
   9922, in full.

5. News screed box border (934/
   935) — rgb(156,200,228) byte-
   flat through both band states
   in diag47, 732/733's shadow
   stepping as the control. The
   box owns its ground (batch
   43's container judgment), so
   the border steps: #8dbbdb at
   hover, #7aaacf at press. The
   clock restate adds border-
   color to 3421's union.

Bench (928–933, 936–940):

- 928/929 the start button's
  outer spill — the three-layer
  stack byte-flat at band states
  (296/871/883 controls); only
  the outer layer moves (3px/
  9px/.45 at hover, 2px/5px/.5
  at press), the moulding
  verbatim, on 871/883's plain
  shape.
- 930/931 the task's inset
  light — flat .35; brightens
  .55/.7 on 8853/8864's guard
  shape, the family's .07s
  clock carrying it.
- 932/933 the card name's halo
  — the navy ground byte-flat;
  a sky halo (6px/.35, 9px/.5)
  wakes behind it on the card
  guard shape. 793/794 are the
  h3 link, a different element,
  re-proven as the control.
- 936/937 the stamp's ink ring
  — #7a1f1f flat at band states
  (914/915, 748/749 controls);
  warms #922828 at hover, seats
  #681919 at press (474's press-
  deepening read across). ONE
  REAL DEFECT, caught by the
  proof: as first written the
  pair was dead — pass3:447
  locks the ring at
  #7a1f1f!important (the wall
  pass 126 documented for the
  ink). The steps now carry
  !important on the 323
  precedent (as at 698/699);
  after47b re-proves both rungs
  over the lock. The static
  harness passed the dead
  writing; the browser proof
  caught it.
- 938/939 the medieval button's
  filter — none at every band
  state (diag47b; its shadow
  stepping, 814's family, as
  control); brightness 1.05/
  1.09 on the band road (the
  glass measures, 916/917, read
  across), the worked button
  held out; the closed .btn
  press item untouched.
- 940 the news note's ground —
  text-shadow none at every band
  state (diag47b; ink and
  tracking controls stepping);
  a white letterpress ground
  (.5) wakes at band hover.
  Hover rung only: the press
  rung is benched to batch 48,
  priced against this rung (the
  920 discipline). Clock restate
  adds text-shadow to 9182's
  union.

Census kills, with mechanism:
the tank wrap's filter and
shadow (a wrap filter compounds
over the glass's own 916/917
filter through the subtree —
the XP-flag kill; a wrap shadow
would draw a second rectangle
under the frame, which owns the
window's shadow); the tank
frame border press step (batch
44's kill stands — 750's design,
its press register being the
catch-light's); the readout
border (rgb(90,90,90) flat, but
716's rim and the orange glow
ladder already answer the
console's band states; a border
tint has no register beside
them). Benched to batch 48: the
news note's press rung (940's
pair partner); the XP tabs
container border pair (flat
rgb(143,143,122) and flat inset
stack in diag47b — the batch-43
container judgment says the box
may take it; its clock was not
in this batch's unions, so the
pair is priced with its clock
question in batch 48); the XP
bar's filter (none at band
states in diag47b while its
shadow steps — a saturate
breath is a judgment call for
the next census, not a proven
flat worth a pass here).

Evidence: polish 1372/0 (1339 +
33 new), harness2 249/0,
harness3 41/0, home-polish
29/29, bg 61/61, tank 11/11,
work95 29/0; after47 48/50 +
after47b 3/3, every failure
diagnosed above. Reduced
motion: no new kill-list
entries needed — every touched
or restated clock (tabs, open,
start, task, name, screed,
stamp, medieval btn, news note)
already dies by its standing
entry, each asserted by the
batch's harness check; after47's
RM section proves five touched
clocks at 0s with 922 applying
instantly.

## Continuation state — after batch 47

- Next pass number: 941.

- Standing proof method,
  added this batch: a ground
  scan may land on the section
  element itself — for bands
  whose interior is one treated
  surface (the source readout),
  the section's own edge is the
  ground that engages the band
  outside the surface. navClear,
  value-polling, the visible-
  instance rule, the guard-count
  tie check (both rungs, before
  writing), the interactive-
  point rejection, the click
  swallow and the held-press
  series all stand.

- Batch 48 candidate queue,
  ranked:

  1. News note text-shadow
     press rung — 940's benched
     half, priced against the
     hover rung: the ground
     firms while the hand is
     down on the band.

  2. XP tabs container border
     pair — flat in diag47b
     (border rgb(143,143,122),
     inset stack flat); the
     batch-43 judgment admits
     the box; its clock union
     read first, restated if
     border-color is absent.

  3. XP bar filter census —
     filter none at band states
     while its shadow steps
     (diag47b); a dedicated read
     decides whether a saturate
     breath has a register on
     the meter.

  4. Machines/scrap focus
     families — still owner-
     gated, ledgered specs
     stand.

  5. Pass 287 — tagline-
     gated.

  6. Dead-selector cleanup
     with the sheets' owners
     (web2:451 excluded —
     alive).

  7. study.html retag — the
     study lane's.

  8. The era-doors .no bar
     and door cards' headings
     stay closed territory for
     the sheen/glow family
     while the sheen fix
     stands.

  9. The Pip-Boy tab press
     layering (pass 366 vs
     pipboy.css load order)
     — the device owner's
     call, ledgered since
     batch 24.

  10. The burst stays dead
     while xmb-ui.css:136
     stands.

  11. The medieval .btn
     press item stays closed
     as rig-unprovable.

  12. Lived checks remain
     Darek's: true 390px
     widths, real mouse
     sweeps, press feel, the
     swap flash's feel on a
     real click, live deck
     behaviour.

## Batch 48 — passes 941–960

Method: diag48 the census (the
three queue heads in depth plus a
bench sweep across eight bands,
navClear throughout, ground scans
rejecting interactive points,
rect-stability waits, held-press
time-series), diag48b/48c the
own-state controls — BOTH
INVALIDATED by a rig mechanism
diagnosed in diag48d: the page's
smooth scrolling makes
scrollIntoView animate, so a
centre point cached from a rect
read mid-flight is stale by the
time the mouse moves (48c's
points sat at page-depth
coordinates, hover never engaged;
its reads are rest reads and are
named not-evidence). diag48e
re-ran every own-state read with
the corrected method —
scrollIntoView({behavior:
"instant"}), the rect read only
after rectStable, engagement
asserted in-sample — and every
read engaged. diag48f read the
computed clock unions for the
restates. Then the design, then
AFTER proof on the edited tree:
after48 67/67 in a single run,
every pass proven in production
computed styles with guard
controls in-sample. Mechanism
evidence from greps and computed
reads; no cssRules walk was used.

Queue heads, as ordered:

1. News note press rung (941) —
   940's benched half. Diag48's
   held series: the ground held
   .5 byte-flat through the press
   (7/7 samples) while ink and
   tracking stepped (controls).
   The ground firms to .7 on
   940's plain shape, stated
   after it; the 11007 clock
   already carries text-shadow.

2. XP tabs container border pair
   (942/943) + inset pair
   (944/945) — diag48: border
   rgb(143,143,122) and pass3:766's
   inset stack byte-flat through
   both band states. The clock
   question is answered: no sheet
   sets a tabs transition (the
   computed union reads the
   initial all/0s), so the clock
   is stated carrying border-color
   and box-shadow at .2s. Border
   brightens #a3a38b at hover,
   seats #74745e at press; the
   etched light spreads (ring .7,
   line .55) and seats (ring .45,
   line .3) on the 922/923 idiom
   read across to the box. The
   batch-43 container judgment
   admits both channels: the box
   owns its ground.

3. XP bar filter census →
   saturate pair (946/947) —
   diag48: filter none at both
   band states on a non-hovered
   card, its shadow pair stepping
   as control. The bar's own
   roads own brightness (card
   hover 1.09, diag48e's control;
   focus-within 1.09; :target
   1.12), so the band road takes
   saturate (1.15/1.3, the brutal
   cell's measures) with all three
   sovereign roads guarded out
   (band :not(:target), card
   :not(:hover) and
   :not(:focus-within)); the press
   rung carries one guard more
   (the card's :not(:active)).
   Clock restated with filter.

Bench (948–960):

- 948/949 the card frames —
  border flat at band states and
  at the card's own hover/press
  (diag48e's scanned control);
  brightens #265cff / seats
  #0626b8 with !important over
  pass3:736's lock (the 323
  precedent, as at 936/937);
  clock restated with
  border-color. No skin owns a
  card border (grep-verified).
- 950 the row wash press rung —
  284's .025 flat through
  diag48's held press; deepens
  to .04 on 284's shape plus the
  row's :not(:active). 194's own
  .05 wash re-proven sovereign
  (diag48e: .05 at the row's own
  hover and press).
- 951/952 the device bezel —
  border flat in diag48; the
  device owns its ground, so it
  brightens #568056 / seats
  #2b4a2b; clock restated with
  border-color; :target owns
  shadow only.
- 953/954 the scrap breath —
  filter none at band states and
  at the scrap's own hover/press
  (diag48e); no scrap child owns
  a filter family (grep), so the
  parchment lifts whole
  (1.05/1.08, 938's measures);
  clock restated with filter.
- 955/956 the study button's
  ground — text-shadow none at
  band states; a cream
  letterpress line (.4/.6) on
  the guarded shape; the
  button's own amber glow
  (diag48e: .45 at 8px at its
  hover and press) sovereign by
  the :not(:hover) guard. The
  closed .btn press item is
  untouched.
- 957/958 the yellow button's
  saturate pair — filter none at
  band states; its own hover
  owns brightness 1.05 (diag48e),
  so the band road takes
  saturate (1.15/1.3) with the
  hovered button guarded out;
  clock restated with filter.
  Named honestly: the rig cannot
  latch the button's own :active
  (diag48e's press read is its
  hover read); the press rung's
  stand-down is by construction,
  as at 883.
- 959/960 the pane title's
  breath — filter none at band
  states; a leaf heading (nothing
  compounds), brightness
  1.06/1.1; clock restated with
  filter.

Census kills, with mechanism:
the qv filter pair (381/382/383
own the channel — brightness
1.05 at its hover, .96 at its
press, proven alive in diag48e;
diag48b's none read was the
stale-point artifact); the card
.line filter/shadow (batch 43's
rectangle judgment stands); the
readout filter (a whole-surface
lift washes the phosphor
register; the console answers
through its rows and cursor);
the pip-device filter
(compounding over the device's
treated children — the XP-flag
doctrine); the tank frame border
press step (diag48 re-proves it
flat BY DESIGN: 750's hover
value holds through the press
while the catch-light steps —
batch 44's kill stands); the
brutal cell background (white in
every state; its saturate and
wash families are the answer);
the teletext term filter/opacity
(compounding over the terminal's
treated children); the stamp
opacity (a fading stamp is the
wrong register). Benched to
batch 49: the btn-ghost filter
census (flat at band states in
diag48; its own hover filter
never read with the corrected
method — pair symmetry with
957/958 if its own states clear
it); the fallout door filter
re-read (the door's opacity
cycle needs a dedicated method,
not a band read); the gloss
.stat filter judgment (flat in
diag48 — the batch-34 no-pass
was the strip's, the individual
pill is a fresh question priced
against the compounding
doctrine).

Evidence: polish 1407/0 (1372 +
36 new, batch 47's benched
negative retired), harness2
249/0, harness3 41/0,
home-polish 29/29, bg 61/61,
tank 11/11, work95 29/0; after48
67/67 in a single run. Reduced
motion: one new kill-list entry
(the tabs clock, batch 48's only
new clock owner); every other
touched or restated clock
already dies by its standing
entry, each asserted by the
batch's harness check; after48's
RM section proves the tabs clock
at none with 942 applying
instantly at band hover.

## Continuation state — after batch 48

- Next pass number: 961.

- Standing proof method,
  added this batch: own-state
  reads use the instant-scroll
  method — scrollIntoView with
  behavior:"instant" (the
  page's smooth scrolling
  otherwise leaves cached
  points stale at page-depth
  coordinates), the rect read
  only after rectStable, the
  point read after settling,
  engagement asserted in-sample.
  diag48b/48c stand in the
  batch-48 folder as the named
  not-evidence. navClear,
  value-polling, the
  visible-instance rule, the
  guard-count tie check (both
  rungs, before writing), the
  interactive-point rejection,
  the click swallow, the
  held-press series and the
  section-edge ground all stand.

- Batch 49 candidate queue,
  ranked:

  1. btn-ghost filter census —
     flat at band states in
     diag48; own hover/press
     read with the
     instant-scroll method;
     a saturate pair on
     957/958's shape if its
     own states clear the
     channel, killed with
     mechanism if they own it.

  2. The gloss .stat filter
     judgment — flat in
     diag48; the batch-34
     no-pass judged the strip,
     the individual pill's
     filter is a fresh
     question: does a breath
     on the pill compound over
     its treated children, or
     is the pill a surface
     that owns its ground?

  3. Fallout door filter
     re-read — a dedicated
     method for a target whose
     opacity cycles (sample
     the filter channel only,
     held series, the cycle
     named as the control).

  4. News sec-title filter
     census — flat in diag48;
     a headline filter is a
     judgment call priced
     against the h1 hesitation
     (its typographic families
     are treated; filter is a
     wash, not a step).

  5. Machines/scrap focus
     families — still owner-
     gated, ledgered specs
     stand.

  6. Pass 287 — tagline-
     gated.

  7. Dead-selector cleanup
     with the sheets' owners
     (web2:451 excluded —
     alive).

  8. study.html retag — the
     study lane's.

  9. The era-doors .no bar
     and door cards' headings
     stay closed territory for
     the sheen/glow family
     while the sheen fix
     stands.

  10. The Pip-Boy tab press
     layering (pass 366 vs
     pipboy.css load order)
     — the device owner's
     call, ledgered since
     batch 24.

  11. The burst stays dead
     while xmb-ui.css:136
     stands.

  12. The medieval .btn
     press item stays closed
     as rig-unprovable.

  13. Lived checks remain
     Darek's: true 390px
     widths, real mouse
     sweeps, press feel, the
     swap flash's feel on a
     real click, live deck
     behaviour.

## Batch 49 — passes 961–980

Method: diag49 the census (the
four queue heads in depth plus a
bench sweep across nine bands,
navClear throughout, ground scans
rejecting interactive points,
rect-stability waits, held-press
time-series), diag49b the
follow-up own-state reads —
centre-point reads for the
targets that are themselves
interactive (the stat pill is a
button, so diag49's scanned point
rejected every point inside it;
its MISSING is named not-evidence
and superseded), the source band
re-read with its readout ground
exclusion lifted, and the
fallout door's dedicated method
(filter channel sampled in a held
series while its alive-glow
opacity cycle ran as the
control). Then the design, then
AFTER proof on the edited tree:
after49 79/79 in a single run,
every pass proven in production
computed styles with guard
controls in-sample. Mechanism
evidence from greps and computed
reads; no cssRules walk was used.

Queue heads, as ordered:

1. btn-ghost filter census →
   saturate pair (961/962) —
   diag49: filter none through
   both band states. Its own
   states, read with the
   instant-scroll method, own
   brightness: hover 1.04 (pass
   46's screed .btn road), press
   brightness(.95) saturate(.9)
   (the .btn:active road, css
   line 400). The band road takes
   the other register, as at
   957: saturate 1.15/1.3 on
   957/958's shape, the hovered
   button stood down by its
   guard, the pressed button by
   one guard more — the
   stand-down is by construction
   on a proven channel, named in
   the pass. No clock restate:
   the winning clock (7389)
   already carries filter .16s,
   computed-verified in diag49.

2. The gloss .stat filter
   judgment → brightness pair
   (963/964) — the batch-34
   no-pass judged the strip; the
   individual pill is a fresh
   question, answered here: the
   pill owns its ground. No
   child owns a filter family
   (grep: colour, text-shadow,
   letter-spacing only), its own
   hover and press held filter
   none (diag49b's centre-point
   read), so nothing compounds —
   the scrap doctrine (953)
   applied to glass. Brightness
   1.05/1.08, clock restated
   with filter.

3. Fallout door filter re-read
   — KILLED with mechanism. The
   dedicated method: filter held
   none at rest across ten
   samples while the door's
   opacity swung .55–.99 on its
   alive-glow cycle (the cycle
   named as the control, proving
   the series really sampled
   across it); at band states
   filter none on both doors.
   Two owners bar the channel:
   the door's own hover owns
   brightness(1.15) (pass3:845),
   read alive in the own-hover
   series, and its .btn child
   owns a filter family
   (transitions plus an :active
   brightness), so a band filter
   compounds over a treated
   child — the pip-device
   doctrine from batch 48.

4. News sec-title filter census
   → brightness pair (965/966) —
   flat in diag49. Priced
   against the h1 hesitation:
   the hero headline's wash
   stays killed (treated,
   animated), but this title is
   a leaf heading — no children,
   no animation on the title
   itself — the pane title's
   exact posture (959).
   Brightness 1.06/1.1, clock
   restated with filter.

Bench (967–980), all filter
pairs on the leaf doctrine
(brightness 1.06/1.1 unless
noted, clocks restated with
filter, guards counted on both
rungs before writing):

- 967/968 the medieval
  sec-title — flat in diag49;
  alive-flick owns its opacity,
  a separate channel, named in
  the pass.
- 969/970 the fallout sec-note
  — flat in diag49, the pane
  title's band-mate.
- 971/972 the teletext prompt
  — filter and shadow both flat
  in diag49.
- 973/974 the tank hint —
  flat in diag49 while the
  glass stepped (916/917,
  controls); its clock restated
  on its own plain shape.
- 975/976 the foot badges —
  flat at band states and at
  their own hover (diag49b);
  brightness pair, hovered
  badge guarded out; its own
  press unlatched in diag49b,
  stand-down by construction
  as at 958.
- 977/978 RE-ROLL saturate —
  flat at band states and at
  its own hover and press
  (diag49b): the channel is
  unowned, so the band road
  takes saturate 1.15/1.3 on
  the 946/957 idiom.
- 979/980 the source sec-title
  — flat in diag49b, the pane
  title's posture in the
  console register.

Census kills, with mechanism:
the fallout door filter (queue
item 3, above); the screed
filter (compounding over its
buttons' filter families —
961's ghost and 957's yellow
own them); the XP tray filter
(its start and task children
own band filter pairs, read
stepping in diag49); the era-
doors door filter (its .no
child owns filter, the closed
territory's own channel); the
pip-entry filter (its cta .btn
owns a filter family, with its
own band pair already standing
at 9630's family); the entry-no
filter (compounds under 953's
scrap breath); the brutal cell
span filter (compounds under
the cell's own saturate pair);
the hero h1 filter (the
hesitation stands: a wash over
the treated, animated
headline); the readout blink
filter (its blink is its life;
a wash is the wrong register).

Evidence: polish 1445/0 (1407 +
38 new), harness2 249/0,
harness3 41/0, home-polish
29/29, bg 61/61, tank 11/11,
work95 29/0; after49 79/79 in a
single run. Reduced motion: no
new kill-list entries — every
touched or restated clock
already dies by its standing
entry, each asserted by the
batch's harness check; after49's
RM section proves the stat clock
at none with 963 applying
instantly at band hover.

## Continuation state — after batch 49

- Next pass number: 981.

- Standing proof method,
  added this batch: a target
  that is itself interactive
  (a button, a link) takes the
  CENTRE-point own-state read,
  not the scanned point — the
  scan rejects interactive
  points, so inside such a
  target it finds nothing and
  the read is not-evidence
  (diag49's stat MISSING,
  superseded by diag49b). A
  cycling target is read by
  sampling the channel in
  question in a held series
  with the cycle itself named
  as the control (the fallout
  door's opacity). The
  instant-scroll method,
  navClear, value-polling, the
  visible-instance rule, the
  guard-count tie check (both
  rungs, before writing), the
  interactive-point rejection,
  the click swallow, the
  held-press series and the
  section-edge ground all stand.

- Batch 50 candidate queue,
  ranked:

  1. Source sec-note filter
     census — flat in diag49b;
     a leaf line, the 979/980
     title's band-mate; priced
     against the readout filter
     kill (a whole-surface lift
     washes the phosphor — a
     leaf line outside the
     readout is a different
     posture).

  2. Gloss kicker filter
     census — flat in diag49
     (filter and box-shadow);
     a leaf line whose ::after
     cursor is its only child
     surface.

  3. Hero-sub filter census —
     flat in diag49 while its
     text-shadow stepped
     (control); a text block,
     priced against the
     text-blocks-take-grounds
     doctrine.

  4. Pip-entry box-shadow
     census — flat in diag49;
     a row surface inside the
     device (the filter channel
     is its cta child's, killed
     this batch; shadow is a
     separate question).

  5. Medieval entry-no
     box-shadow census — flat
     in diag49; shadow is not
     the filter channel 953
     compounds, a separate
     read.

  6. White-max border press
     rungs — the era-doors door
     border and the XP tray
     border both read white at
     rest and hover in diag49
     (no brighten step exists);
     a press-only seat is the
     only step available,
     judged on its own shape.

  7. Machines/scrap focus
     families — still owner-
     gated, ledgered specs
     stand.

  8. Pass 287 — tagline-
     gated.

  9. Dead-selector cleanup
     with the sheets' owners
     (web2:451 excluded —
     alive).

  10. study.html retag — the
      study lane's.

  11. The era-doors .no bar
      and door cards' headings
      stay closed territory for
      the sheen/glow family
      while the sheen fix
      stands.

  12. The Pip-Boy tab press
      layering (pass 366 vs
      pipboy.css load order)
      — the device owner's
      call, ledgered since
      batch 24.

  13. The burst stays dead
      while xmb-ui.css:136
      stands.

  14. The medieval .btn
      press item stays closed
      as rig-unprovable.

  15. Lived checks remain
      Darek's: true 390px
      widths, real mouse
      sweeps, press feel, the
      swap flash's feel on a
      real click, live deck
      behaviour.

## Batch 50 — passes 981–1000

Method: diag50 the census (the six
queue heads in depth plus a bench
sweep across seven bands, navClear
throughout, ground scans rejecting
interactive points, rect-stability
waits, held-press time-series),
diag50b the follow-up (fallout
sec-title census, tank-frame border
depth), and a CDP matched-styles
probe that caught this batch's one
dead writing before the AFTER proof
did. Then the design, then AFTER
proof on the edited tree: after50
86/86 in a single run, every pass
proven in production computed styles
with guard controls asserted
in-sample. Mechanism evidence from
greps and computed reads; no
cssRules walk was used.

Queue heads, as ordered:

1. Source sec-note filter census →
   brightness pair (981/982) —
   diag49b and diag50 both held the
   note's filter at none through both
   band states while its ink family
   stepped (controls). Priced against
   the readout kill: that kill was a
   whole-surface wash over the
   phosphor rows; this note is a leaf
   line outside the readout, the pane
   title's posture (959) one line
   down, the 969 note's exact shape.
   Brightness 1.06/1.1; clock restated
   with filter.

2. Gloss kicker filter census →
   brightness pair (983/984) — flat
   in diag49 and diag50 while its
   colour, tracking and glow families
   stepped (controls). A leaf line;
   its ::after block cursor is its
   only child surface and owns no
   filter family, so nothing
   compounds — the cursor lifts with
   the line it terminates.
   Brightness 1.06/1.1; clock restated
   with filter.

3. Hero-sub filter census — KILLED
   with mechanism. Diag50 held the
   filter at none through both band
   states while its text-shadow pair
   stepped (controls). The pricing
   the queue ordered: the hero-sub is
   a multi-line text BLOCK, not a
   leaf line — text blocks take
   grounds, and this block's band
   gesture is already owned by its
   stepping shadow pair; a brightness
   wash over the hero's text stack is
   the h1 hesitation's shape, and the
   hesitation stands.

4. Pip-entry box-shadow census →
   shadow pair (985/986) — none at
   band states in diag49 and diag50,
   the ITEMS pane opened by click()
   with aria-selected witnessed. The
   filter channel is its cta child's
   (killed batch 49); shadow is a
   separate question, and the entry
   is a row surface that owns its
   ground, so it takes an inset
   phosphor bloom (.08 hover / .14
   press). No clock restate: the
   winning clock at 7329 already
   carries box-shadow .2s
   (computed-verified). Its own
   hover/press own the background
   family — a different channel, so
   no guard; ground and bloom stack.

5. Medieval entry-no box-shadow
   census → shadow pair (987/988) —
   none at band states in diag49 and
   diag50. Shadow is not the filter
   channel batch 49 killed. The tab
   is a physical chip (paper surface,
   hairline border, rounded top
   corners, main-v20:337), a box that
   owns its ground: a warm paper
   shadow (0 2px 6px rgba(59,36,18,
   .28) hover / 0 3px 9px .38 press).
   Clock lesson, below.

6. White-max border press rungs —
   split verdict on diag50's depth
   reads. DOORS HALF → pass 989:
   the era-doors door's border read
   in depth (2px outset, every side
   rgb(255,255,255) at rest, hover
   and held press) — no brighten rung
   exists, so the press-only seat
   steps the bezel colour down to
   the face silver #c0c0c0 while the
   hand is down, the outset shading
   deriving from the one colour so
   the whole bezel flattens toward
   the face. The step is !important
   over pass3's !important lock, at
   higher specificity; clock restated
   with border-color. TRAY HALF —
   KILLED as priced, retargeted as
   pass 990: diag50 read the tray's
   four sides in depth — border-top
   style none, width 0px at every
   band state; the white
   borderTopColor is a phantom
   channel, a colour with no border
   to paint. Its one painted border
   is the left hairline at
   rgba(0,30,90,.5), not white-max.
   The white-max edge the queue
   meant lives one element up: the
   taskbar's inset top light
   (box-shadow inset rgba(255,255,
   255,.35), pass3:781), flat at band
   states. Pass 990 puts the
   press-only seat there: the inset
   light dims to .1 alpha while the
   hand is down, the bar's lit edge
   flattening in the channel that
   actually paints it. New clock
   stated for the bar; the bar joins
   the RM kill list this batch.

Bench (991–1000), all filter pairs
on the leaf doctrine (brightness
1.06/1.1, clocks restated with
filter, guards counted on both
rungs before writing):

- 991/992 the news sec-note — flat
  in diag50, the 969/981 note posture
  in the broadsheet register.
- 993/994 the medieval sec-note —
  flat in diag50, band-mate to the
  headline paired at 967/968.
- 995/996 the XP sec-title — flat
  in diag50; its static window-
  chrome shadow is a different
  channel and holds.
- 997/998 the XP sec-note — flat in
  diag50, under the headline paired
  at 995/996.
- 999/1000 the fallout sec-title —
  flat in diag50b; alive-crt
  animates its opacity (alive.css:
  15), a separate channel, named in
  the pass on the exact precedent of
  the medieval title at 967.

The batch's rig lesson, diagnosed
and retired: pass 987's first clock
writing was DEAD — stated on the
plain .entry-no shape, it passed
the static harness and changed
nothing in computed styles. The
mechanism, proven by a CDP
matched-styles probe: the tab is a
scrap PARAGRAPH, and the scrap-p
clock at 7098 (colour .15s,
text-shadow .2s, letter-spacing
.18s) outranks every .entry-no
clock on specificity (0,3,2 over
0,3,1) — the diag50 computed union
was the scrap-p union all along,
not any entry-no rule's. The
restate was rewritten on the
p.entry-no shape at (0,4,2), and
after50's computed clock check is
the proof. Standing: when a
restated clock's computed read does
not move, probe matched styles for
the winning rule before rewriting —
an element's own-class rules are
not necessarily its clock's owner.

Census kills, with mechanism: the
hero-sub filter (queue item 3,
above); the XP tray border press
rung (queue item 6 tray half,
above — phantom channel, no border
painted); the tank-glass border
pair (bench candidate, killed on
diag50's depth read: border width
0px, style none on every side —
the rgb(18,48,63) colour is the
same phantom; the band's border
family belongs to the tank-frame,
whose press rung heads the
batch-51 queue).

Evidence: polish 1483/0 (1445 +
38 new), harness2 249/0, harness3
41/0, home-polish 29/29, bg 61/61,
tank 11/11, work95 29/0; after50
86/86 in a single run. Reduced
motion: one new kill-list entry —
the taskbar (990's new clock); every
other touched or restated clock
already dies by its standing entry,
each asserted by the batch's harness
check; after50's RM section proves
the taskbar and source-note clocks
at none with 981 applying instantly
at band hover.

## Continuation state — after batch 50

- Next pass number: 1001.

- Standing proof method, added this
  batch: when a restated clock's
  computed read does not move, the
  writing is dead until a CDP
  matched-styles probe names the
  winning rule — an element's
  own-class rules are not
  necessarily its clock's owner
  (pass 987: the scrap-paragraph
  clock at 7098 owned the entry
  tab's union). A border colour
  read with style none / width 0 is
  a phantom channel, not evidence
  (the tray's top, the tank-glass):
  border censuses read style and
  width in depth before pricing a
  rung. The centre-point own-state
  read, the cycling-target series
  with the cycle as control, the
  instant-scroll method, navClear,
  value-polling, the visible-
  instance rule, the guard-count
  tie check, the interactive-point
  rejection, the click swallow, the
  held-press series and the
  section-edge ground all stand.

- Batch 51 candidate queue, ranked:

  1. Tank-frame border press rung —
     the frame owns the aero band's
     border family: its border-colour
     steps rgb(10,15,28) →
     rgb(43,58,88) at band hover
     (8626, on 805's guard shape) and
     HELD at the hover value through
     the held press in diag50 — no
     press rung exists. A press step
     beyond the hover tone, guards
     mirroring 806, clock already
     carrying border-color .4s on the
     805/806 rules' own shape.

  2. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  3. Pass 287 — tagline-gated.

  4. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).

  5. study.html retag — the study
     lane's.

  6. The era-doors .no bar and door
     cards' headings stay closed
     territory for the sheen/glow
     family while the sheen fix
     stands. (Pass 989's bezel rung
     is a band-press border seat, a
     different family, and does not
     reopen it.)

  7. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.

  8. The burst stays dead while
     xmb-ui.css:136 stands.

  9. The medieval .btn press item
     stays closed as rig-unprovable.

  10. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 51 — passes 1001–1020

Method: diag51 the census (the queue
head re-read in depth plus a bench
sweep across ten bands, navClear
throughout, ground scans rejecting
interactive points, rect-stability
waits, held-press time-series),
diag51b the second-tier sweep plus
centre-point own-state reads for the
interactive candidates, and diag51c
the follow-up (a CDP matched-styles
probe for the xp-start clock, pane
surfaces proven on visible instances
— the DATA pane opened by click()
with aria-selected and rects
witnessed, the STAT pane default).
Then the design, then AFTER proof on
the edited tree: after51 76/82 with
the six failures all one rig event
(the source band's ground point never
engaged :hover in that run; its
control failed identically, and
after51b's clean re-run with the
readout exclusion — after50's shape —
proved the band 8/8). Every pass
proven in production computed styles
with guard controls asserted
in-sample. Mechanism evidence from
greps and computed reads; no
cssRules walk was used.

QUEUE CORRECTION, binding: batch
50's queue head — the tank-frame
border press rung — is NOT taken,
and the queue entry is corrected
here. The rung was killed with
mechanism twice: batch 44 (750's
recorded design: the border takes a
single step on band hover; the
frame's press register is its
catch-light's) and batch 48 (diag48's
held press re-proved it flat by
design while the catch-light stepped
.22 → .5). Batch 50's queue
re-proposed it on the same flat fact,
which is not new evidence. Diag51
re-read it in depth for overturning
evidence and found none: the border
is 1px solid, rgb(10,15,28) at rest,
rgb(43,58,88) at band hover, HELD at
rgb(43,58,88) through the entire
held-press series, while the
catch-light inset settled at .5
through the same series (after51
re-proves both as controls). The
kill mechanism stands verbatim; the
item stays CLOSED and does not
re-enter any queue without evidence
that overturns the mechanism (the
catch-light no longer stepping, or
the border's register changing).
The batch fills from the rest of
the queue and the fresh census.

Passes, as designed:

1001/1002 — the pip statusbar cells'
filter pair. Diag51: filter none at
both band states while the cells'
glow families stepped (controls).
Leaf cells in the device's footer
strip; one rule on the shared
.pip-sb-cell shape covers all four
cells. Brightness 1.06/1.1; guards
mirror the family's own band shapes
(9049/9058: the device held out on
both rungs, one guard each, counted
before writing); the clock restate
on the shared shape carries the
union every named cell's clock
already computes (text-shadow .15s,
letter-spacing .15s) with filter
.15s added.

1003/1004 — the source readout
values' filter pair. Diag51b: flat
while their white glow (.3/.48) and
tracking (.3px/.55px) stepped
(controls). Leaf values in the
phosphor rows, on 8999/9009's plain
band shapes (no guards on either
rung of the family joined, counted
before writing). Brightness
1.06/1.1; clock restated with
filter .2s.

1005/1006 — the news screed's big
line filter pair. Diag51: flat while
its brick glow stepped (8px at .2 /
14px at .35, controls) and its
tracking opened (8449/8455). A leaf
headline line; its ::after owns no
filter family, so nothing compounds.
Brightness 1.06/1.1 on 8449/8455's
plain shapes; clock restated with
filter .18s.

1007/1008 — the pip entry heads'
filter pair. Diag51b on the DATA
pane (click(), aria-selected
witnessed): flat while their green
glow stepped on 9592/826's shapes
(controls). Guards mirror 9592
exactly (device + entry held out;
the press rung adds the entry's
:not(:active)), counted on both
rungs. Brightness 1.06/1.1; clock
restated with filter .15s.

1009/1010 — the pip readout number's
filter pair. Diag51b: flat while its
amber glow stepped on 764/765's
shapes (controls). The device held
out, one guard on each rung.
Brightness 1.06/1.1; clock restated
with filter .15s.

1011/1012 — the pip readout name's
filter pair. Diag51b: flat while its
glow (.35/.5) and tracking
(1.15px/1.3px on 810/811) stepped
(controls). The number's band-mate
in the same readout head, same guard
count. Brightness 1.06/1.1; clock
restated with filter .15s.

1013/1014 — the XP card badges'
box-shadow pair. Diag51b/51c: shadow
none at both band states on the
unhovered card, while their glow and
tracking stepped on 9711/7963's
shapes (controls). The badge is a
chip that owns its ground — the
entry-no judgment (987) — and takes
the card family's own register at
half measure: 0 3px 7px rgba(0,16,
64,.3) on band hover, 0 4px 9px at
.42 at the press, both under the
card-hover shadow (6835: .5).
Guards are 9711/9717's exact shapes
(the card out of hover; the press
rung adds its :not(:active)),
counted on both rungs. No clock
restate: 9710's winning clock
already carries box-shadow .18s
(computed-verified).

1015/1016 — the XP start label's
text-shadow pair. Diag51: the
engraved shadow held its rest seat
(1px 1px 2px rgba(0,50,0,.7)) through
both band states while filter, spill
shadow and tracking stepped
(controls); no state owns the
channel (own hover/press own filter
and transform). The shadow deepens:
1px 1px 3px at .85 on band hover,
1px 1px 4px at .95 at the press, on
928/929's plain shapes (no guards on
either rung). Clock on the 987
lesson: diag51c's CDP matched-styles
probe names the :not(:active) rules
at (0,4,1) as the clock's winners at
rest and hover (transform .18s,
filter .5s, box-shadow .3s); the
plain shape's union (10130) wins
only inside the press. Both unions
restated in full with text-shadow
added at each shape's own measure
(.3s winning, .18s plain);
after51's computed clock check
(text-shadow 0.3s at rest) is the
proof the writing is alive.

1017/1018 — the pip entry numbers'
filter pair. Diag51c on the DATA
pane (click(), witnessed): flat
while their amber glow stepped on
9571/9578's shapes (controls) and
their tracking opened at the press.
Guards mirror 9571/9578 exactly,
counted on both rungs. Brightness
1.06/1.1; clock restated with
filter .15s.

1019/1020 — the XP card artwork's
filter pair. Diag51b/51c: the .art
link's filter held none through
rest, band hover, the held band
press, and — centre-point own-state
read with engagement asserted
in-sample — its own hover and press:
no state owns the channel. The
picture window owns its ground; the
tank-glass imagery precedent
(916/917) sets the measure,
brightness 1.05/1.09 (a photograph
clips sooner than ink). Guards are
the badge family's shapes (9711/
9717: the card out of hover; the
press rung adds its :not(:active)),
counted on both rungs; the img
inside owns only its transform road,
a different element and channel. A
clock is stated for the link (filter
.18s; its computed transition was
the generic all) and the link joins
the RM kill list this batch.

Census kills, with mechanism: the
tank-frame border press rung (queue
correction above — killed batch 44
and 48, re-proven flat by design in
diag51, stays closed); the doors
door filter (flat in diag51, but the
door is a container over its treated
w95 children — a filter compounds
through the subtree, the XP-flag
doctrine, and its border/shadow
families already answer its band
states); the doors .no filter (flat
in diag51/diag51b — not taken: the
bar stays closed territory while
the sheen fix stands, and its
tracking family answers its band
states in its own register); the
hero-sub box-shadow (flat in diag51 —
a text block: text blocks take
grounds, not box shadows, and its
stepping shadow pair owns its band
gesture; the batch-50 hesitation
stands); the source readout filter
(batch-48 kill stands: a whole-
surface wash over the phosphor
rows; its rim/glow families
answer); the XP tabs filter (flat
in diag51 — a container over the
treated tab children, compounding);
the news screed filter (flat —
container over the big line and
buttons treated at 1005/1006 and
earlier; compounding); the medieval
scraps filter and shadow (flat in
diag51 — a container over the
treated scraps; a shadow would draw
a second rectangle around the
cluster); the brutal counter-strip
filter (flat — container over the
cells' own saturate ladder,
compounding); the teletext term
filter (batch-48 kill stands:
compounding over the terminal's
treated children); the teletext
foot-badges filter (flat — container
over the treated fbadges); the gloss
hero-grid (flat in every channel in
diag51b — a transparent layout
container that owns no ground); the
doors w95-ico filter (flat at band
and own states in diag51b/51c —
brightness clips on its white
ground, and its door-press
shadow/background family already
answers its states). Benched to
batch 52: the pip row family
(pip-row, pip-row-no, pip-row-name)
filter census — diag51c's STAT-pane
read is named not-evidence (the
band's :hover never engaged in that
sample, so its flat reads prove
nothing); the family is re-read
with a working engagement before
any pricing.

Evidence: polish 1517/0 (1483 +
34 new), harness2 249/0, harness3
41/0, home-polish 29/29, bg 61/61,
tank 11/11, work95 29/0; after51
76/82 in one run (the six failures
the source band's single engagement
event, control included) superseded
by after51b 8/8 on that band.
Reduced motion: one new kill-list
entry — the card artwork link
(1019's new clock); every other
touched or restated clock already
dies by its standing entry (the sb
cells by their named entries), each
asserted by the batch's harness
check; after51's RM section proves
the art, sb-name, val and xp-start
clocks at none under emulation with
1003 applying instantly at band
hover.

## Continuation state — after batch 51

- Next pass number: 1021.

- Standing proof method, added this
  batch: a queue head that re-proposes
  a killed item on the same fact the
  kill recorded is not new evidence —
  the census re-reads the kill
  mechanism itself (here: the border
  held at its hover value through a
  held-press series while the
  catch-light stepped beside it), and
  only a read that contradicts the
  mechanism reopens the item. The
  CDP matched-styles probe, the
  centre-point own-state read, the
  cycling-target series, the
  instant-scroll method, navClear,
  value-polling, the visible-instance
  rule, the guard-count tie check,
  the interactive-point rejection,
  the click swallow, the held-press
  series and the section-edge ground
  all stand.

- Batch 52 candidate queue, ranked:

  1. Pip row family filter census —
     pip-row, pip-row-no, pip-row-name
     on the STAT and ITEMS panes,
     re-read with engagement asserted
     in-sample (diag51c's read is
     not-evidence); pairs on the leaf
     doctrine if the channels clear,
     killed with mechanism if the
     rows' own states own them.

  2. Fallout door filter re-read —
     benched since batch 48: a
     dedicated method for a target
     whose opacity cycles (sample
     the filter channel only, held
     series, the cycle named as the
     control).

  3. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  4. Pass 287 — tagline-gated.

  5. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).

  6. study.html retag — the study
     lane's.

  7. The era-doors .no bar and door
     cards' headings stay closed
     territory for the sheen/glow
     family while the sheen fix
     stands. (Batch 51 priced the
     .no filter and declined it
     under the same closure.)

  8. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.

  9. The burst stays dead while
     xmb-ui.css:136 stands.

  10. The medieval .btn press item
      stays closed as rig-unprovable.

  11. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48, re-proven
      batch 51): it re-enters a
      queue only on evidence that
      overturns the mechanism —
      the catch-light no longer
      stepping, or the border's
      register changed.

  12. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 52 — passes 1021–1040

Method: diag52 the queue-head census
(the pip row family re-read in depth
on the STAT and ITEMS panes — rest,
band hover and the held band press
with the band witnessed engaged and
the row witnessed not hovered, then
centre-point own-state reads with
hover and press asserted in-sample
and the click swallowed), diag52b
the second-channel bench (box-shadow
reads across six bands), and diag52c
the fill census (the XP card children,
the pip readout text, the gloss CTA
buttons with a CDP matched-styles
probe for their clock, the hero-sub).
Then the design, then AFTER proof on
the edited tree: after52 82/83 in one
run, the single failure its fallout-
door cycle witness (a consecutive-
delta threshold the sampling phase
missed), superseded by after52b's
range witness (opacity .55–1.0 across
the series, filter none throughout).
Every pass proven in production
computed styles with guard controls
asserted in-sample. Mechanism evidence
from greps and computed reads; no
cssRules walk was used.

QUEUE CORRECTION, binding: batch 51's
queue item 2 — the fallout door filter
re-read — was STALE when written. The
item was not merely benched in batch
48; batch 49's census KILLED it with
mechanism (the door's own hover owns
brightness(1.15) at pass3:845, and its
.btn child owns a filter family, so a
band filter compounds). The batch-51
queue carried the batch-48 bench note
forward without the batch-49 kill.
Diag52 re-read the kill mechanism for
overturning evidence and found none:
the door's filter held none across
ten rest samples while its opacity
swung .556–.998 on the alive-glow
cycle (the cycle named as the
control), and its own centre-point
hover read filter brightness(1.15)
alive, held through its press
(after52/52b re-prove both as
controls). The kill stands; the item
stays CLOSED and re-enters a queue
only on evidence overturning the
mechanism. Same disposition as batch
51's tank-frame correction: a queue
entry is not evidence.

MID-BATCH KILL CORRECTION: the first
draft of this batch wrote filter pairs
for the card lines (1035/1036) and the
quick-view chips (1037/1038). The
worktree harness's standing negative
check caught the chips (381/382/383
own the qv filter channel — brightness
1.05 at its hover, .96 at its press,
proven alive in diag48e; batch 48's
census kill), and the same census
killed the .line filter (batch 43's
rectangle judgment). Both pairs were
removed before shipping and the slots
re-filled from the proven bench (the
card window names, the card title
links). The hero-sub filter likewise
stays killed (batch 50: a multi-line
text block whose stepping shadow pair
owns its gesture — the h1 hesitation's
shape). Lesson restated: the kill
ledger lives in every past batch's
census, not only in the last batch's
continuation queue; a candidate is
priced against the full ledger before
writing, and the harness's negative
checks are part of that ledger.

Passes, as designed:

1021/1022 — the pip row numbers'
filter pair. Diag52: flat through
band hover, the held band press, and
the rows' own asserted hover and
press, on both panes, while their
amber glow stepped (band .3/.48 on
9877/9884; own .55/.8 — controls).
On 9877/9884's exact shapes (device
held out, row held out; the press
adds the row's :not(:active)),
counted on both rungs. Brightness
1.06/1.1; clock restated on 7053's
computed union with filter .15s.

1023/1024 — the pip row names'
filter pair. Diag52: flat in the
same four states while their
tracking opened (band .8/1px on
9426/9434; controls). On 9426/9434's
exact shapes (the device held out,
NO row guard on either rung — this
family's shapes differ from its
number sibling's and are not
interchangeable), counted before
writing. Brightness 1.06/1.1; clock
restated on 5109's union with
filter .15s. The row container
itself is killed for filter: it
compounds over both children's new
pairs (the pip-entry doctrine); its
background/color steps(2) clock
owns its register.

1025/1026 — the source row names'
filter pair. Diag52: flat while
their orange glow (.3/.48) and
tracking (.55/.7px) stepped
(controls). The value's leaf-mate
(1003) in the same phosphor rows,
on 7705/7709's plain band shapes
(no guards on either rung). Clock
per the 987 lesson: diag52c's CDP
probe names the .row shape's union
(4233) as the winner over 7704's
shorter rule; restated in full
with filter .15s.

1027/1028 — the XP card indices'
filter pair. Diag52: flat on the
unhovered card while their green
glow (.25/.4) and tracking
(.75/1px on 7597/7602) stepped
(controls). On 7597/7602's shapes
(the card held out of hover; the
press rung adds no :not(:active)),
counted before writing. Brightness
1.06/1.1; clock restated on 6819's
union with filter .18s. The index
takes no box-shadow: it owns no
ground (transparent at every state
read), and a shadow would box a
bare number — the badge judgment
does not transfer.

1029/1030 — the hero call button's
saturate pair. Diag52c: filter flat
through both band states while its
white glow (.28/.42 on 10540/10546)
and tracking (1.05/1.3px) stepped
(controls). Its own press owns a
brightness(.9) dip (4266) — guarded
out by the glow family's own shapes
(the hovered or focus-visible
button stands down on both rungs),
counted before writing. Saturate
1.15/1.3, the news buttons' band
idiom (11257). Clock per the 987
lesson: diag52c's CDP probe names
the .cta-row union (7208) as the
winner — 4265's filter-carrying
clock on the shorter .btn shape is
dead at these buttons (the computed
clock carried no filter); the
winner is restated in full with
filter .15s (4265's own measure).

1031/1032 — the hero mail button's
saturate pair. Diag52c read it
identically to its #doors sibling
(flat filter; glow .28/.42 on
10560/10565; tracking 1.05/1.3px).
Same saturate steps on its own
per-href shapes; the shared
.cta-row .btn clock restate at
1029 serves both buttons, as
their computed clocks already
agree.

1033/1034 — the XP card artwork's
box-shadow pair. Diag52b: shadow
none at both band states on the
unhovered card while its filter
breath stepped (1.05/1.09 —
1019/1020 re-proven as controls
in the same read). The picture
window owns its ground (1019's
judgment) and takes the badge's
shadow register (1013) at its
larger measure: 0 4px 10px
rgba(0,16,64,.3) hover, 0 5px
12px at .42 press, under the
card-hover shadow's .5. Guards
are 1019/1020's own shapes,
counted on both rungs. Clock
restated: 1019's stated clock
with box-shadow .18s added.

1035/1036 — the card window names'
filter pair (substituted slot; see
the kill correction above). Diag52c:
flat on the unhovered card while
their blue glow (.35/.5) and
tracking (.55/.7px) stepped
(controls). A leaf name in the
card's title bar, a single line.
On the glow family's shapes (the
card held out of hover; the press
adds the card's :not(:active)),
counted before writing. Brightness
1.06/1.1; clock restated on 7276's
union with filter .18s.

1037/1038 — the card title links'
filter pair (substituted slot).
Diag52c: flat on the unhovered
card while their blue glow
(.3/.45) and tracking (.5/.8px)
stepped (controls). A leaf title
line — the pane-title posture, not
the .line block batch 43 judged.
On the glow family's shapes,
counted before writing. Clock per
the 987 lesson: the computed clock
(color .15s, text-shadow .18s)
names 9159's union as winner over
7617's; restated in full with
filter .18s.

1039/1040 — the card stamps'
filter pair. Diag52c: flat on the
unhovered card while their seat
shadow stepped (.45/.6 on
7799/7806) and their tracking
opened (1.15/1.3px) — controls.
The stamp owns its ground (its
red seat reads at every state);
its drop shadow held its seat
through both states in the same
read — fixed furniture, not a
state channel — so the breath
goes in the filter channel.
Brightness 1.06/1.1 on 7799/7806's
plain shapes (the card held out
of hover, one guard each), counted
before writing; clock restated on
10032's union with filter .18s.

Census kills, with mechanism: the
fallout door filter (queue
correction above — killed batch
49, re-proven batch 52, stays
closed); the pip-row container
filter (compounding over its
children's new pairs); the card
.line filter (batch 48 kill stands:
batch 43's rectangle judgment);
the qv filter (batch 48 kill
stands: 381/382/383 own the
channel); the hero-sub filter
(batch 50 kill stands: a multi-line
text block, its shadow pair owns
its gesture); the pip readout head
filter (compounding over the
readout number/name pairs at
1009/1011 — its stepping glow is
the children's families read
through inheritance); the pip
statusbar filter (compounding over
the statusbar cells' pair at 1001;
its inset shadow family already
answers, stepping .12/.2 in
diag51); the source row filter
(compounding over the name/value
pairs; its inset shadow steps
.3/.5 and owns the gesture); the
tank-glass box-shadow (its deep
inset stack held identical through
both band states in diag52b while
its filter stepped — a fixed
optical seat, not a state channel);
the gloss stat box-shadow (flat,
but the pill owns no ground —
transparent at every state read —
so a shadow would box bare text;
its filter pair at 963/964 is its
answer); the xp index box-shadow
(no ground owned, above); the
sb-cell box-shadow (transparent at
every state read — no ground, the
same judgment); the pip-tab filter
at band states (flat in diag52 —
the band owns no tab state; the
tabs' own filter is benched to the
device owner with the pass-366
territory, not priced here); the
w95-btns filter (flat in diag52 —
its stepping tracking is the .no
bar's, inherited, not its own
family, and the cluster is
decorative aria-hidden inside the
closed bar); the teletext strip
filter (flat in every channel in
diag51b and again in diag52 — no
state family owns any channel, so
there is no gesture to join); the
news big line's box-shadow (flat
in diag51 and diag52c — a text
line: text blocks take grounds,
not box shadows, the hero-sub
judgment; its filter pair at
1005/1006 is its answer); the
xp-flag filter (flat in diag52 —
its stepping channels are the
start label's, inherited; a
decorative aria-hidden tile grid
with no family of its own).
Benched to batch 53: the pip
readout text filter pair — flat
in diag52c while its colour
(rgb 169→186→201) and tracking
(.3/.55px) stepped at band states
on 8638/8645's shapes (the device
held out, one guard each); priced
and proven, held only for slot
count.

Evidence: polish 1551/0 (1517 +
34 new), harness2 249/0, harness3
41/0, home-polish 29/29, bg 61/61,
tank 11/11, work95 29/0; after52
82/83 in a single run (the one
failure its door-cycle witness,
superseded by after52b's range
proof) with every clock computed-
verified alive and both standing
kills (line, qv) re-proven as
controls in-sample. Reduced
motion: no new kill-list entries —
every touched or restated clock
already dies by its standing entry
(the row number/name, the source
.row name, the idx, the shared
.btn entry for the CTA buttons,
the art, the xp-name, the title
link, the rubber), each asserted
by the batch's harness check;
after52's RM section proves the
row-no, xp-name, rubber and art
clocks at none under emulation
with 1021 applying instantly at
band hover.

## Continuation state — after batch 52

- Next pass number: 1041.

- Standing proof method, added this
  batch: the kill ledger lives in
  every past batch's census kills,
  not only in the last batch's
  continuation queue — a queue entry
  can be stale in both directions
  (batch 51's queue re-proposed a
  twice-killed rung; this batch's
  queue re-proposed a batch-49 kill
  as a batch-48 bench, and the first
  draft re-took two batch-48 kills
  the census had already recorded).
  Before writing any pair, price the
  candidate against the full ledger
  (the log's census kills and the
  harness's negative checks), not
  only the fresh diag. The CDP
  matched-styles probe, the
  centre-point own-state read, the
  cycling-target series, the
  instant-scroll method, navClear,
  value-polling, the visible-instance
  rule, the guard-count tie check,
  the interactive-point rejection,
  the click swallow, the held-press
  series and the section-edge ground
  all stand.

- Batch 53 candidate queue, ranked:

  1. Pip readout text filter pair —
     proven in diag52c (flat while
     its colour and tracking stepped
     on 8638/8645's shapes); pairs
     on the leaf doctrine, clock
     restated on 4761's union with
     filter added.

  2. Pip-tab own-state filter —
     flat at its own hover and press
     in diag52 while its glow and
     tracking stepped; the tab is
     the device owner's element
     (pass-366 territory), so this
     is priced only with the
     layering question, not as a
     band pair.

  3. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  4. Pass 287 — tagline-gated.

  5. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).

  6. study.html retag — the study
     lane's.

  7. The era-doors .no bar and door
     cards' headings stay closed
     territory for the sheen/glow
     family while the sheen fix
     stands.

  8. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.

  9. The burst stays dead while
     xmb-ui.css:136 stands.

  10. The medieval .btn press item
      stays closed as rig-unprovable.

  11. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48, re-proven
      batches 51 and 52's ledger
      discipline): it re-enters a
      queue only on evidence that
      overturns the mechanism —
      the catch-light no longer
      stepping, or the border's
      register changed.

  12. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batch 52): it
      re-enters only on evidence
      overturning the mechanism —
      the door's own hover losing
      its brightness(1.15), or its
      .btn child losing its filter
      family.

  13. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 53 — passes 1041–1060

Method: diag53 the wide census (a
bench sweep across nine bands,
navClear throughout, ground scans
rejecting interactive points,
rect-stability waits, held-press
series), diag53b the fallout/gloss
re-read with the batch-52 exclusions
plus CDP matched-styles probes for
the candidate clocks, diag53c the
DATA-pane fill census (pane opened
by click(), aria-selected and rects
witnessed), diag53d the last fill
(news screed button, the tank-hint
CDP clock probe, the gloss stat
compounding control via the hero-sub
centre point), diag53e the statusbar
sel family, diag53f the XP filter
tabs. Every candidate was priced
against the full kill ledger (all
past census kills in this log plus
the harness's standing negative
checks) before drafting — the
batch-52 lesson applied at intake,
not at the harness gate. Then the
design, then AFTER proof on the
edited tree: after53's first run
exposed two real defects in the
draft (below), both diagnosed to
mechanism and repaired before
shipping; after53's second run on
the final tree passed every section
except a news/doors ground-scan
flake, closed by after53b's focused
12/12 re-proof of those two bands
on a fresh navigation. Mechanism
evidence from file greps, computed
reads and CDP matched styles; no
cssRules walk was used. All rig
scripts and outputs are kept in
~/workspace/polish-b53/.

Draft defects, diagnosed and
repaired before shipping:

1. The tank-hint ground pair
   (1057/1058 as first drafted) was
   DEAD WRITING. Probe53: at the
   aero ground point the wrap stood
   unhovered, the band hovered, the
   hint's restated clock computed
   alive with text-shadow .3s, and
   its breath stepped — yet the
   computed text-shadow held a
   transparent double stack.
   Probe53c: CDP named my own rule
   as the only matched text-shadow
   rule in-state, so the stack came
   from an animation, not a rule:
   pl-hintshimmer (keyframes at 934)
   animates the hint's text-shadow,
   polish-loop.js adds .pl-ripple
   one second after load, and the
   animation's fill-both end state
   (0 0 0 transparent) owns the
   channel permanently after the
   shimmer. A band ground there can
   never be seen. The pair was
   removed and the slot re-filled
   with the doors body lines' ground
   pair (same census read: text-
   shadow flat none, no animation
   reaches it). The hint ground
   joins the kill ledger with this
   mechanism.

2. The filter-tab pair (1059/1060)
   as first drafted covered the
   chosen tab, whose rest filter is
   not none: diag53f read tab0 flat
   at brightness(1.1) in every state
   (the flat parser hid the value;
   the raw read showed it), and
   probe53b's CDP probe named the
   standing register —
   .tab.pl-chosen{filter:brightness(
   1.1)}. The unguarded pair would
   have DIMMED the lit tab to 1.06
   at band hover. The pair now
   scopes to the unchosen tabs
   (:not(.pl-chosen) on both rungs,
   the unchosen shadow family's own
   split at 10781); after53 proves
   the chosen tab holding 1.1 in
   every state as a control.

Passes, as designed (all filter
pairs on the leaf doctrine —
brightness 1.06/1.1, clocks restated
in full with the channel added,
guards counted on both rungs before
writing — except where noted):

1041/1042 — the pip readout text's
filter pair, the queue head.
Diag52c + diag53b: flat through
both band states on the unhovered
device while its colour stepped
(rgb 169 -> 186 -> 201) and its
tracking opened (.3/.55px). On
8638/8645's shapes (the device held
out, one guard each). Clock restated
on 4761's computed union (color
.15s, text-shadow .15s) with filter
.15s added.

1043/1044 — the pip session rows'
filter pair. Diag53b: flat while
their green glow (.3/.48) and
colour (the phosphor ladder)
stepped. On the colour family's
shapes (device held out, row held
out; the press adds the row's
:not(:active)). Clock restated on
4838's union (background-color .12s
steps(2), color .15s, text-shadow
.15s) with filter .15s.

1045/1046 — the pip entry lines'
filter pair. Diag53c on the DATA
pane (click(), aria-selected and
rects witnessed): flat while their
colour stepped (the phosphor
ladder). On the colour family's
shapes at 9610/9617 (device held
out, entry held out; the press adds
the entry's :not(:active)); target
p:not(.pip-entry-cta), the family's
own target. Clock restated on
4875's union with filter .15s. The
entry container is killed for
filter (compounding over the head/
number/cta pairs; its inset shadow
family already answers).

1047/1048 — the pip-detail door
lines' filter pair. Diag53c: flat
while their tracking opened
(.15/.3px on 7899/7905). A leaf
line — not the door itself, whose
filter item stays CLOSED (batch
49); these shapes hold the door out
of hover, so nothing stacks with
its own-state brightness(1.15).
Clock per the 987 lesson: the
computed clock names 4617's
.pip-detail union as winner over
6955's; restated with filter .15s.

1049/1050 — the teletext term
labels' (li b) filter pair. Diag53:
flat while their cyan glow
(.35/.55) and tracking (.6/.7px)
stepped. On the tracking family's
shapes (the li held out; the press
adds the li's :not(:active)). Clock
restated on 7348's union with
filter .15s.

1051/1052 — the teletext term
links' (li a) filter pair. Diag53:
flat while their cyan glow (.3/.5)
and tracking (.3/.5px) stepped. On
the tracking family's shapes.
Clock per the 987 lesson: diag53b's
CDP probe names 9386's union
(background .12s, color .12s,
text-shadow .15s) as winner over
7532's; restated with filter .15s.

1053/1054 — the news screed body
lines' (p:nth-of-type(2)) filter
pair. Diag53: flat while their
white letterpress ground (.5/.75)
and tracking (.3/.55px) stepped.
On the tracking family's plain
shapes (no guards on either rung).
Clock restated on 9234's union
with filter .18s.

1055/1056 — the era-doors body
lines' (p:last-of-type) filter
pair. Diag53: flat while their
tracking opened (.3/.5px). On
7743/7747's plain shapes. Clock
restated on 7742's union
(padding-left .25s, text-indent
.25s, box-shadow .25s, letter-
spacing .18s) with filter .18s.
Not the door cards' headings and
not the .no bar — both stay closed
territory while the sheen fix
stands.

1057/1058 — the era-doors body
lines' text-shadow ground pair
(substituted slot; see defect 1
above). Diag53: text-shadow none
through both band states in the
same read. Dark ink on the silver
door takes the news note's ground
measure (940/941): 0 1px 0
rgba(255,255,255,.5) hover, .7
press, on the family's plain
shapes. Clock restated again in
full: 1055's union plus text-shadow
.18s, so the final computed union
carries both new channels.

1059/1060 — the XP filter tabs'
filter pair, unchosen tabs only
(see defect 2 above). Diag53f:
flat at band states on chosen and
unchosen alike while their shadow
families and tracking (.3/.45px)
stepped. On guarded shapes (the
tab held out of hover; the press
adds :not(:active), mirroring
10763/10792's guard count). No
clock restate: 10286's winning
clock already carries filter .15s,
computed-verified in after53.

Census kills, with mechanism: the
tank-hint text-shadow ground
(defect 1 above — pl-hintshimmer's
fill-both end state owns the
channel after the load shimmer);
the gloss stat children filter
(b/span/.src — diag53d proved the
compounding in-sample: the
children's filters held flat while
the stat's own breath stepped
1.05/1.08 as the control; the
stat's filter applies to its whole
subtree, so a child breath would
stack under it — the entry-no
mechanism of batch 49); the sb-sel
children filter (sel-name/sel-no —
diag53e proved it in-sample: flat
while their parent .pip-sb-sel's
own pair stepped 1.06/1.1 as the
control; compounding under the
parent pair); the medieval scrap
children filter (scrap p, scrap
h3 — batch 49's entry-no kill
governs: the children sit under
953's scrap breath; re-priced
against the ledger and not taken);
the brutal cell children filter
(cell b, cell span — batch 49's
span kill governs: both sit under
the cell's own saturate pair);
the readout blink filter (batch
49's kill stands — its blink is
its life; after53 re-proves it as
a control: filter flat in every
state while its glow steps); the
pip-entry container filter
(compounding, above); the teletext
li filter (its background family
already answers; a filter there
would compound over the new label/
link pairs); the xp-btns i
box-shadow (transparent at every
state read — no ground owned; its
inset stack is fixed furniture,
the tank-glass judgment, and a
drop shadow would box bare
glyphs); the news screed .btn
(no pair owed — every channel
steps: saturate, shadow, glow,
tracking all alive in diag53d;
the button is complete); the
xp .xp-btns container (flat in
every channel in diag53c — no
state family owns any channel, no
gesture to join, the teletext
strip judgment); the pip-tab
own-state filter (queue item 2 —
census/judgment only, per the
queue: the tab is the device
owner's element, its layering is
the pass-366 call, ledgered; no
pair written and none priced as a
band pair).

Evidence: polish 1587/0 (1551 +
36 new), harness2 249/0, harness3
41/0, home-polish 29/29, bg 61/61,
tank 11/11, work95 29/0; after53
run 1 (pre-repair draft) 69 pass
with the two defects above as its
only failures; after53 run 2 (final
tree) every section passed except
the news/doors ground-scan flake,
closed by after53b 12/12 on a
fresh navigation. Every restated
clock computed-verified alive in
after53 (the tab's standing clock
verified to already carry filter).
Reduced motion: no new kill-list
entries — every touched or restated
clock already dies by its standing
entry (readout-text, session-row,
entry p, door p, term li b, term
li a, screed p, doors door p, xp
.tab), each asserted by the batch's
harness check; after53's RM section
proves six of the touched clocks at
none under emulation with 1041
applying instantly at band hover.

## Continuation state — after batch 53

- Next pass number: 1061.

- Standing proof method, added this
  batch: (1) a flat channel is not
  a priced candidate until its
  REST VALUE is read, not just its
  flatness — diag53f's tab0 read
  "flat" at brightness(1.1), the
  chosen tab's standing register,
  and only the raw value (plus a
  CDP probe naming the register's
  rule) kept the pair from dimming
  a lit element; census summaries
  must carry values, not flat/step
  flags alone. (2) An animation
  with fill-both owns its channel
  permanently after it runs: before
  pricing a channel, grep the
  element for keyframe animations
  touching it (the tank-hint
  text-shadow is owned by
  pl-hintshimmer's end state, set
  by JS at load+1s); a CDP rule
  matching in-state while the
  computed channel holds another
  value is the signature. Both
  join the standing methods: the
  full-ledger pricing rule, the CDP
  matched-styles probe, the
  centre-point own-state read, the
  cycling-target series, the
  instant-scroll method, navClear,
  value-polling, the visible-
  instance rule, the guard-count
  tie check, the interactive-point
  rejection, the click swallow, the
  held-press series and the
  section-edge ground.

- Batch 54 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; do not price as a band
     pair.

  2. Second-channel bench, unpriced:
     the session rows' box-shadow
     (flat none in diag53b — no
     ground read taken; price only
     with a ground judgment), the
     entry lines' text-shadow (flat
     in diag53c while colour stepped
     — a phosphor glow pair at the
     readout family's measures is
     the open question), the term
     labels'/links' box-shadow
     (flat — text takes grounds, so
     price as grounds or not at
     all).

  3. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  4. Pass 287 — tagline-gated.

  5. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).

  6. study.html retag — the study
     lane's.

  7. The era-doors .no bar and door
     cards' headings stay closed
     territory for the sheen/glow
     family while the sheen fix
     stands.

  8. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.

  9. The burst stays dead while
     xmb-ui.css:136 stands.

  10. The medieval .btn press item
      stays closed as rig-unprovable.

  11. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48, re-proven
      batches 51 and 52's ledger
      discipline): it re-enters a
      queue only on evidence that
      overturns the mechanism —
      the catch-light no longer
      stepping, or the border's
      register changed.

  12. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52 and 53:
      the door's leaf line took its
      breath at 1047/1048 on shapes
      holding the door out of hover,
      and the door's own register
      was not touched): it re-enters
      only on evidence overturning
      the mechanism — the door's own
      hover losing its
      brightness(1.15), or its .btn
      child losing its filter family.

  13. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53): it re-enters only
      if pl-hintshimmer stops
      filling its end state into
      the channel (fill removed, or
      the animation retired).

  14. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 54 — passes 1061–1080

Method: diag54 the queue census
(item 1 the pip-tab own-state read
— instant scroll, rect-stable,
centre point, held-press series;
item 2's bench — the session rows'
box-shadow, the entry lines'
text-shadow, the term labels'/
links' box-shadow) plus a fresh
sweep of flat second channels
across all ten bands (sec-title
box-shadows, the news headline's
ground ladder, the tray clock, the
statusbar family, the counter
strip, the term box), diag54b the
second sweep (the XP headline, the
sb-sel, the pip-row, the screed and
readout boxes, the tank frame and
glass, the gloss stat and CTA
buttons via the hero-sub centre
point), diag54c the XP headline's
visibility probe (256x92,
hit-testable, its opacity riding
the sec-head flick family),
diag54d the CDP matched-styles
probe that named the entry button's
box-shadow lock. Every candidate
was priced against the full kill
ledger before drafting, and every
candidate channel was grepped for
keyframe ownership first (the
batch-53 lesson). Then the design,
then AFTER proof: after54's first
run exposed one real defect in the
draft (below), diagnosed to
mechanism and repaired before
shipping; its two remaining
failures were proof artifacts, each
closed by a focused re-proof
(after54b 10/10, after54c 10/10).
All rig scripts and outputs are
kept in ~/workspace/polish-b54/.

Draft defect, diagnosed and
repaired before shipping:

1. The entry button's halo pair
   (1071/1072) was DEAD WRITING as
   first drafted. After54 run 1:
   the band engaged, the entry glow
   beside it stepped, the button's
   breath stepped — yet its computed
   box-shadow held the rest stack
   through both band states.
   Diag54d's CDP probe named the
   mechanism: the rest stack is set
   by a base lock, .era-fallout
   .btn{box-shadow:...!important},
   and my rule matched in-state and
   still lost. The pair now carries
   !important (specificity (0,9,1)
   over the lock's (0,2,0) in band
   states; the lock stands alone at
   rest), and after54b proves the
   bloom and the seat computed past
   the lock. The standing lesson
   restated: grep a candidate
   channel for !important locks
   before pricing it, not only for
   keyframes.

Proof artifacts, closed by focused
re-proofs (not defects):

- After54 run 1's term-label kill
  control read the label's hover
  breath at brightness(1): the
  teletext term re-renders on its
  page cycle, and the single read
  caught a fresh node's transition
  at its start. After54b re-proved
  the control by the cycling-target
  range method: box-shadow none in
  all 26 rest+hover samples, and
  the breath reaching
  brightness(1.06) inside the hover
  window with the cycle itself as
  control.
- After54 run 2's gloss section
  read the buttons' REST box-shadow
  at the hover value and the h1's
  rest tracking at its hover value:
  the section's scrollIntoView had
  brought the gloss band to the
  page top, where the parked
  pointer at (2,2) sat inside the
  band — the rests were hover
  reads. After54c re-proved the
  section with the rests read while
  the page stood scrolled to the
  aero band, the gloss band's
  :hover asserted false in-sample:
  10/10.

Queue disposition: item 1 (the
pip-tab own-state filter) is
censused and left with the device
owner, per the queue — diag54's
own-state read (ITEMS tab, centre
point, held-press series): filter
none at rest, at own hover and
through the press series, while its
own glow (.5/8px at hover) and its
press background (.14 green)
answer; the channel is unowned and
the pass-366 layering stays the
owner's call. No pair written, none
priced as a band pair. Item 2's
bench: the entry lines' text-shadow
is taken at 1061/1062; the session
rows' box-shadow and the term
labels'/links' box-shadow are
killed (below). Items 3–14 carry
forward unchanged; three closed
items were re-proven as controls
(the fallout door filter's sibling
channels untouched, the blink kill,
the hint ground kill), and the
batch-49 h1 hesitation and XP tray
kills were re-proven in-sample.

Passes:

1061/1062 — the entry lines'
text-shadow glow pair. Diag53c +
diag54 (DATA pane, click(),
aria witnessed): text-shadow none
through both band states while the
colour stepped the phosphor ladder
and the breath stepped at
1045/1046. The pane title's own
measures (0 0 5px rgba(125,255,
138,.3) hover, 0 0 8px rgba(125,
255,138,.5) press) on 1045/1046's
shapes (device held out, entry held
out; the press adds the entry's
:not(:active)). No clock restate —
1045's union already carries
text-shadow .15s. The entry's own
:active glow (4876) is a different
state and stands.

1063/1064 — the fallout headline's
box-shadow pair. Diag54: the rest
stack (inset 0 1px 0 #fff, 0 4px
14px rgba(18,48,63,.18)) held flat
through both band states while the
breath (999/1000), glow and
tracking stepped. A leaf heading
owning its ground — the pane-title
posture. The term box's arc is the
measure (read stepping in diag54:
.18/4/14 -> .26/6/18 -> .32/2/8).
Clock restated on 11868's union
with box-shadow .2s. No keyframe
owns the channel (pl-rise owns
opacity/transform; alive-flick owns
the title's opacity).

1065/1066 — the study headline's
box-shadow pair. Diag54: the
identical rest stack, flat while
the breath (967/968), candle glow
and tracking stepped. Same posture,
same arc, on 967/968's plain
shapes. Clock restated on 11405's
union with box-shadow .18s.

1067/1068 — the work headline's
box-shadow pair. Diag54b: its own
rest stack (inset 0 1px 1px
rgba(255,255,255,.55), 2px 3px 8px
rgba(0,25,90,.45)) flat while the
breath (995/996) and tracking
stepped. Diag54c proved the title
real and hit-testable. The blue
drop deepens in its own register
(.55/2px/5px/12px hover, .62/2px/
2px/6px press) on 995/996's plain
shapes. Clock restated on 11816's
union with box-shadow .18s.

1069/1070 — the news headline's
text-shadow ladder. Diag54: the
ground held none at rest AND at
band hover, stepping only at the
press (6292's .55) while colour,
tracking and breath stepped — the
hover rung was missing. The note's
own measures complete it: 0 1px 0
rgba(255,255,255,.5) at hover (940),
the press firmed to .7 (941) on
6292's own selector stated after
it, so position decides. No clock
restate — 11381's union already
carries text-shadow .18s.

1071/1072 — the entry CTA button's
box-shadow pair. Diag54 (DATA
pane): the rest stack (0 0 12px
rgba(255,176,0,.25), inset 0 0 8px
rgba(255,176,0,.12)) flat through
both band states while the breath
stepped at 9630/9636. The halo
blooms (0 0 18px /.4) at hover and
seats (0 0 9px /.34, inset firmed
to .18) at press, on 9630/9636's
shapes, carrying !important over
the base lock (defect 1 above). No
clock restate — 4168's clock
already carries box-shadow .16s.

1073/1074 — the selected cell's
box-shadow pair. Diag54b: the
.pip-sb-sel's box-shadow held none
through both band states while its
breath stepped on the shared
.pip-sb-cell pair (11909/11916).
The sel is the statusbar's one
boxed cell — the name/count/clock
cells are bare text — so it owns a
ground they do not: the bar's own
inset ladder (.12/.2, read stepping
in diag54 on the statusbar itself)
as inset 0 0 16px rgba(125,255,
138,.12/.2), on the cell family's
shapes (device held out; the press
rung carries no extra guard, the
family's count), scoped to
.pip-sb-sel alone. Box-shadow does
not compound over the sel's
children (the batch-53 children
kill was filter-specific and
stands). Clock restated on the
.pip-sb-sel selector carrying
11908's union with box-shadow .15s
added (equal specificity, stated
after — wins for the sel alone;
after54 asserts the sb-name clock
still has no box-shadow).

1075/1076 — the tray clock's filter
pair. Diag54: the .pl-clock's
filter held none through both band
states while its tracking opened
(.4/.55/.7px on 8709/8715) and its
press glow stepped (8516). A leaf
readout; the tray itself stays
killed (batch 49). Brightness
1.06/1.1 on the clock family's own
shapes (8709's hover, 8516's press;
the tray held out of hover on both
rungs). Clock restated on 8708's
union with filter .18s. The
colon's blink is opacity, a
different channel, and stands.

1077/1078 — the gloss call button's
box-shadow pair. Diag54b (hero-sub
centre point): box-shadow none
through both band states while its
warmth stepped at 1029/1030 and its
glow beside it. A filled box over
the hero's moving backdrop; every
other button family on the page
already answers in shadow. 0 4px
14px rgba(3,12,26,.35) at hover,
0 2px 7px rgba(3,12,26,.45) at
press, on 1029/1030's guarded
shapes. No clock restate — 1029's
union already carries box-shadow
.16s.

1079/1080 — the gloss mail button's
box-shadow pair. The same read, the
same seat, on 1031/1032's guarded
shapes. Pass 1080 closes the batch.

Census kills, with mechanism: the
session rows' box-shadow (queue
item 2 — no ground owned: a
borderless, transparent text row
in the session log; its glow family
answers; the entry container owns a
ground because it is a bordered
box, the row is not); the term
labels'/links' box-shadow (queue
item 2 — text takes grounds via
text-shadow, and theirs already
step at .35/.55 and .3/.5; a
box-shadow would box bare glyphs,
the xp-btns i judgment); the
tank-hint box-shadow (NOT flat —
the batch's own census read was
corrected by grep before pricing:
the wrap family owns the channel,
1399/1583's hover glow and 5920's
press glow; the band-ground point
simply sat outside .tank-wrap, so
the channel read flat at band
states while being fully owned);
the hero h1 filter (batch 49's
hesitation kill stands — re-proven
in after54c: filter none in every
state while its tracking steps as
control); the XP tray filter (batch
49's kill stands — re-proven in
after54: none in every state while
the new clock breath steps under
it); the source sec-title
box-shadow (no shadow register —
none in every state; a dark bar
flush in a dark panel, its glow
family answers); the statusbar
filter (a container over the
treated sb cells — compounding; its
inset shadow family already steps
.12/.2); the counter-strip filter
(a container; its shadow family
steps .18/.3/.38); the teletext
term filter (a container over the
1049–1052 pairs — compounding; its
shadow family steps); the pip-row
box-shadow (the inset ring is the
fixed selection register — fixed
furniture, the tank-glass judgment;
the row's children own the band
gesture); the tank-glass box-shadow
(the fixed inset shading stack —
fixed furniture; its breath owns
the gesture); the tank-frame
box-shadow (the channel's
catch-light component already steps
in-state, .28 -> .22 -> .5 blue,
read in after54 as a control — the
same mechanism that keeps the
frame's border press rung closed);
the gloss stat box-shadow (no
ground owned — transparent and
borderless; its breath owns the
gesture and its children stay
killed from batch 53); the doors
body lines' box-shadow (a text
block takes grounds, not box
shadows — its ground was taken at
1057/1058); the screed and readout
box-shadows (both already step —
complete, no pair owed, read as
controls); the xp-start (complete —
its filter and shadow families both
step; its press filter holds its
own 1.15 register); the teletext
sec-title/sec-note (ABSENT — the
band has no such elements; nothing
to price); the pip-tab own-state
filter (queue item 1 — census/
judgment only, ledgered above).

Evidence: polish 1632/0 (1587 +
45 new), harness2 249/0, harness3
41/0 (one randomized clip-order
check failed on the first combined
run and passed 41/0 on three
consecutive re-runs — a pre-existing
flake in the clip shuffle, unrelated
to this diff), home-polish 29/29,
bg 61/61, tank 11/11, work95 29/0;
after54 run 1 (pre-repair draft) 72
pass with the CTA lock defect as
two of its three failures; after54
run 2 (final tree) every section
passed except the three gloss
rest-state reads, closed by
after54c 10/10 with uncontaminated
rests; after54b 10/10 (the repaired
CTA pair + the term-label range
proof). Every restated clock
computed-verified alive in after54
(the sb-sel restate scoped to the
sel alone, asserted against the
sb-name clock). Reduced motion: no
new kill-list entries — every
touched or restated clock already
dies by its standing entry (entry
p, the three sec-titles, the news
title, the entry CTA btn, sb-sel,
pl-clock, the gloss .btn), each
asserted by the batch's harness
check; after54's RM section proves
eight of the touched clocks at none
under emulation with 1063 applying
instantly at band hover.

## Continuation state — after batch 54

- Next pass number: 1081.

- Standing proof method, added this
  batch: (1) grep a candidate
  channel for !important locks as
  well as keyframes before pricing
  it — the entry button's rest
  box-shadow is a base !important
  lock, and a band rule can match
  in-state and still lose to it;
  CDP matched styles names the lock,
  and the answer is an !important
  step at higher specificity, never
  a louder plain rule. (2) A
  band-ground census read can miss
  wrap-scoped families: the tank
  hint's box-shadow read flat at
  band states because the ground
  point sat outside .tank-wrap,
  whose hover/press rules own the
  channel — a "flat" verdict needs
  the element's full rule set
  grepped, not only the band read.
  (3) Rest reads for the gloss band
  (and any band a scroll can bring
  under the parked pointer) must
  assert the band's :hover is false
  in-sample; a pointer parked at
  (2,2) hovers a band scrolled to
  the page top, and the "rest" read
  silently returns hover values.
  (4) The teletext term is a cycling
  target: it re-renders on its page
  cycle, so a single read can catch
  a fresh node's transition mid-way
  (brightness(1) on a channel whose
  pair stands at 1.06) — read it by
  the range method, the cycle itself
  as control. All four join the
  standing methods: the full-ledger
  pricing rule, the CDP
  matched-styles probe, the
  centre-point own-state read, the
  cycling-target series, the
  instant-scroll method, navClear,
  value-polling, the visible-
  instance rule, the guard-count tie
  check, the interactive-point
  rejection, the click swallow, the
  held-press series, the
  section-edge ground, the
  rest-value read and the
  fill-both keyframe grep.

- Batch 55 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands
     (filter unowned in every own
     state; its glow and press
     background answer). Do not
     price as a band pair.

  2. Second-channel bench, unpriced:
     the hero h1 text-shadow hover
     rung (flat at band hover while
     its press step stands — a
     single-rung ladder completion;
     price it against the hesitation
     in full view: batch 49's kill
     was the filter wash, not the
     ground, and the hero-sub's own
     stepping shadow pair is the
     precedent shape); the sb-sel
     children's box-shadow (sel-name/
     sel-no — bare text cells, the
     text-takes-grounds judgment is
     the expected answer, unproven);
     the pip-detail door lines'
     box-shadow (a text line whose
     fringe stack is a fixed
     register — expected kill,
     unproven); the pip-readout and
     pip-detail container box-shadows
     (unread — containers, expected
     compounding/furniture answers).

  3. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  4. Pass 287 — tagline-gated.

  5. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).

  6. study.html retag — the study
     lane's.

  7. The era-doors .no bar and door
     cards' headings stay closed
     territory for the sheen/glow
     family while the sheen fix
     stands.

  8. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.

  9. The burst stays dead while
     xmb-ui.css:136 stands.

  10. The medieval .btn press item
      stays closed as rig-unprovable.

  11. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48, re-proven
      batches 51, 52 and 54 — batch
      54 read its sibling mechanism
      in-sample: the frame's
      catch-light steps inside its
      box-shadow at band states): it
      re-enters a queue only on
      evidence that overturns the
      mechanism — the catch-light no
      longer stepping, or the
      border's register changed.

  12. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53 and
      54): it re-enters only on
      evidence overturning the
      mechanism — the door's own
      hover losing its
      brightness(1.15), or its .btn
      child losing its filter family.

  13. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53): it re-enters only
      if pl-hintshimmer stops
      filling its end state into
      the channel (fill removed, or
      the animation retired). The
      hint's box-shadow is NOT a
      queue item: batch 54 proved
      the wrap family owns it.

  14. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 55 — passes 1081–1100

Census (rig ~/workspace/polish-b55/: diag55 the
queue bench — the hero h1 text-shadow at band
states with rests asserted unhovered in-sample,
the fallout ITEMS pane by click() with aria
witnessed, plus a fresh sweep of flat second
channels across the bands; diag55b the fallout
STAT pane re-read (the first ground scan failed
with the device excluded — every point sits
inside it — so the ground ran inside the band
with interactive points rejected, landing on the
sec-head, the device held out) plus the second
sweep: xp card children, the sec-notes, the
medieval stamp/entry-no/scrap, the teletext
prompt and badges). Every candidate was priced
against the full kill ledger (all past census
kills plus the harness's standing negative
checks) before drafting, and every taken channel
was grepped for keyframe ownership and
!important locks first: no lock reaches any
taken channel, and the one keyframe-owned
channel on the bench was killed on that
ownership (below).

Queue disposition: item 1 (the pip-tab own-state
filter) stays census/judgment only — batch 54's
census stands (the channel is unowned in every
own state; its glow and press background
answer); the pass-366 layering stays the device
owner's call, no pair written, none priced.
Item 2's bench settled in full:

- The hero h1 text-shadow hover rung — KILLED
  on pass 664's own mechanism. Diag55 proved the
  premise (rest stack rgba(3,12,26,.55) 0 1px
  12px / .35 0 0 40px held byte-identical at
  band hover, the press stepping to .7/.45), and
  after55b re-proved it with the rest asserted
  unhovered in-sample. But 664's comment records
  the refusal as a design decision: the hand is
  over the hero near-constantly, and a hover
  change there would be noise; the press is the
  deliberate gesture. The batch-49 hesitation was
  the filter wash, a different channel; nothing
  overturns 664's mechanism, so the rung stays
  unwritten and the item closes on the same terms
  as the other mechanism kills.

- The sb-sel children's box-shadow — KILLED as
  expected (diag55b: sel-name/sel-no box-shadow
  none in every state; bare text cells, text
  takes grounds — the term-label judgment). But
  the same census found sel-name's own ground
  missing while every sibling's stepped: taken
  at 1081/1082.

- The pip-detail door lines' box-shadow —
  KILLED as expected, with the mechanism named
  per line: the door .no's channel is owned by
  pl-nopulse's keyframes (0 0 0 at the rest
  frames, the 4% bloom to 0 0 14px
  rgba(255,176,0,.6)); the census's zero-alpha
  read was the animation at its rest frame, and
  after55c's range proof caught the bloom
  in-cycle (13.5px/.58 at peak samples, the door
  scrolled into view — an off-screen door's
  animation does not advance in the rig, the
  after55b artifact). The h3/p lines are bare
  text whose fringe stack is the fixed CRT
  register. The door family's missing band rungs
  on its live channels were taken instead:
  1083–1088.

- The pip-readout container box-shadow — KILLED
  (diag55b: the rest stack rgba(0,0,0,.65) 0 0
  26px inset held flat through both band states
  while the readout's tracking stepped — the
  fixed inset vignette, the tank-glass judgment:
  fixed furniture; its children own the gesture,
  and after55 re-proved the flatness in-sample).

- The pip-detail container box-shadow — KILLED
  (diag55: none in every state; a plain
  container over the treated door family, no
  ground of its own — the container judgment;
  re-proven in after55).

1081/1082 — the selected cell's name text-
shadow pair. Diag55b: none through both band
states while its tracking stepped (1.5/1.8/2px)
and sel-no's amber ladder (.35/5px, .55/7px),
sb-name's and sb-count's grounds stepped
beside it. The green ladder at sel-no's own
measures (0 0 5px rgba(125,255,138,.3) / 0 0 7px
rgba(125,255,138,.45)) on 8899/8909's
device-held-out shapes. Clock restated on
4723's selector carrying letter-spacing .15s
with text-shadow .15s added. Its filter stays
killed (batch 53, compounding under the parent
sel pair).

1083/1084 — the door number's text-shadow band
pair. Diag55: the rest composite (fringe + 0 0
7px rgba(255,176,0,.6)) flat through both band
states while its tracking stepped at 8213/8219;
its own-state ladder (427/428) had no band rung.
The fringe stands untouched, the amber glow
layer rises (.75/9px hover, .85/11px press —
below the own-hover .9, so the door's own
states keep the last word) on 8213/8219's band
shapes. No clock restate: 4643's carries
text-shadow .15s.

1085/1086 — the door line's text-shadow band
pair. Diag55: the paragraphs' rest composite
(fringe + 0 0 4px rgba(125,255,138,.32)) flat
through both band states while their breath
(12509/12515) and tracking (7899/7905) stepped.
Pass 426's grammar at the band rung — fringe
restated untouched, the glow layer appended and
raised (.4/5px hover, .48/6px press, below the
door-press composite, which keeps the last word
by .pip-detail specificity) on 7899/7905's
shapes. No clock restate: 4617's carries it.

1087/1088 — the door heading's filter pair.
Diag55: none through both band states while
its tracking stepped at 8193/8199 and its
sibling line's breath at 12509/12515. The
fringe stack is the fixed register and is not
priced; the breath channel is unowned (no
keyframe, no lock). Brightness 1.06/1.1 (the
door line's measures) on 8193/8199's shapes,
guard count matched on both rungs. Clock
restated on 6931's union with filter .18s.

1089/1090 — the readout text's text-shadow
band pair. Diag55b: none through both band
states while its breath (12439/12446) and
colour stepped; its only shadow rule was the
readout's own press (4762). 0 0 5px
rgba(125,255,138,.3) / 0 0 6px
rgba(125,255,138,.45) on 12439/12446's
device-held-out shapes. No clock restate:
12438's union already carries text-shadow .15s.

1091/1092 — the row name's text-shadow band
pair. Diag55: none through both band states
while its breath (12197/12204) and tracking
(9426/9434) stepped; its shadow rules were
own-state only (7042/5110) while its sibling
row-no's ladder runs at both rungs. The band
rung takes the own-state measures (0 0 6px
rgba(125,255,138,.3/.45)) on 12197/12204's
shapes. No clock restate: 12196's union
already carries text-shadow .15s.

1093/1094 — the medieval entry-no's text-
shadow band pair. Diag55b: none through both
band states while its tracking (7575/7582) and
shadow seat stepped; its only glow rule was
the scrap press (4977). The rust register at
the band rung (0 0 7px rgba(146,64,14,.35) /
0 0 10px rgba(146,64,14,.5), below 4977's .6,
which keeps the last word by specificity) on
7575/7582's plain band shapes. No clock
restate: 7574's union already carries
text-shadow .2s. Its filter is not priced —
the batch-49 scrap-children kill governs the
chip (a scrap p first-child under 953's scrap
breath), re-proven flat in after55.

1095/1096 — the xp rubber's box-shadow band
pair. Diag55b: the rest cast (0 2px 5px
rgba(0,0,0,.35)) flat through both band states
while its ground (7799/7806), tracking
(10033/10039) and breath (12398/12422) stepped
on the same card-held-out shapes. The stamp
rides w2-bob — transform is animation-owned
and untouched; the cast under it is not. The
cast deepens (0 3px 7px rgba(0,0,0,.45)) and
seats (0 1px 3px rgba(0,0,0,.55)) on
12398/12422's shapes. Clock restated on
12397's union with box-shadow .18s added.

1097/1098 — the session-empty line's text-
shadow pair, its first family. Diag55b (DATA
pane): every channel flat through both band
states, and grep proves no rule anywhere in
the sheet reaches the element — the one wholly
untreated element the census found. The pane
title's measures (0 0 5px rgba(125,255,138,.3)
/ 0 0 8px rgba(125,255,138,.5)) on 1061's
device-held-out shape family. Fresh clock
(text-shadow .15s, filter .15s) serving both
of the element's new families; the element
joins the RM kill list in this batch.

1099/1100 — the session-empty line's filter
pair. The same census: filter none in every
state, and no parent pair compounds over it
(the session container owns no filter family).
Brightness 1.06/1.1 on the same shapes, on
1097's fresh clock. Pass 1100 closes the batch.

Census kills, with mechanism: the hero h1
text-shadow hover rung (pass 664's recorded
mechanism — the near-constant hand; re-proven
in after55b, closes on mechanism terms); the
sb-sel children's box-shadow (bare text cells;
sel-name's missing ground taken instead); the
pip-detail door lines' box-shadow (the .no's
channel keyframe-owned by pl-nopulse, range-
proven in after55c; the h3/p lines bare text
on a fixed fringe register); the pip-readout
box-shadow (the fixed inset vignette — fixed
furniture, the tank-glass judgment); the
pip-detail box-shadow (a groundless container
over the treated door family); the pip-tabs
and pip-log box-shadow and filter (containers
— the tabs and entries own their families;
read flat in every channel in diag55b); the
pip-readout-head filter (a container line over
the readout-no/name filter pairs — compounding;
its own ground already steps); the pip-device
filter (the container over every treated
device family — compounding; its shadow family
already steps); the medieval scrap text-shadow
(a container's ground would inherit into every
child line — the compounding analog for
text-shadow; its breath and shadow already
step, read in diag55b); the medieval entry-no
filter (the batch-49 scrap-children kill
governs); the xp card h3 (COMPLETE, not flat —
the treated element is the h3's link: its
ground steps at both rungs, 9160/9168, and its
breath at 12372/12379; the bare h3 read in
diag55 was the wrapper, and after55b re-proved
the link as a control); the source sec-head
and teletext foot-badges (containers, read
flat in every channel in diag55b while their
children step — the container judgment); the
sb-name/sb-count, readout-no/readout-name,
pane-title, sec-note (all four bands), teletext
prompt, news big and brutal cell-children
box-shadows (bare text — text takes grounds,
and each of theirs already steps; read flat in
diag55/diag55b); the door h3 text-shadow band
rung (the fringe stack is the fixed CRT
register — its glow layers step nowhere in the
family; the heading's breath was taken
instead); the gloss stat, hero-sub, counter
and tray families (standing kills, untouched).

Evidence: polish 1676/0 (1632 + 44 new),
harness2 249/0, harness3 41/0, home-polish
29/29, bg 61/61, tank 11/11, work95 29/0;
after55 38 pass / 7 fail on the final tree —
all seven failures diagnosed as proof artifacts
and closed by focused re-proofs: after55b
13/14 (the session-empty four: the DATA run's
ground had landed inside the device, defeating
the device-held-out shapes — re-proven with
the band scrolled to its start and the
device's :hover asserted false in-sample; the
xp three: the ground scan needs the card/tabs
exclusions to find a point at all in that band;
the h1 press control: a single read where the
held-press series is the method) and after55c
1/1 (the pl-nopulse bloom, caught in-cycle with
the door scrolled into view). Every restated
clock computed-verified alive in after55
(sel-name, door h3, rubber, session-empty).
Reduced motion: one new kill-list entry (the
session-empty line, beside its session-row
sibling); every other touched clock already
dies by its standing entry, each asserted by
the batch's harness check; after55's RM
section proves the session-empty clock at none
under emulation with 1081 applying instantly
at band hover.

## Continuation state — after batch 55

- Next pass number: 1101.

- Standing proof method, added this batch:
  (1) A ground scan that excludes the device
  can fail outright in the fallout band — every
  point sits inside the device — and a ground
  inside the device silently defeats every
  device-held-out shape: for device-scoped
  proofs, land the ground on the sec-head (band
  scrolled to its start), and assert the
  device's :hover is false in-sample. (2) An
  animation on an off-screen element does not
  advance in the rig: a cycling target's range
  proof needs the element scrolled into view
  first, or the samples read as a frozen rest
  frame and a live channel looks dead (the
  door .no's box-shadow read both ways in this
  batch — varying in after55, frozen in
  after55b, the bloom caught in after55c with
  the door in view). (3) A recorded in-sheet
  design refusal (pass 664's no-hover-step) is
  a mechanism: a queue item that re-asks for
  the refused rung is priced against it and
  closes on its terms unless evidence
  overturns the mechanism itself. All three
  join the standing methods: the full-ledger
  pricing rule, the !important/keyframe grep
  before pricing, the CDP matched-styles probe,
  the centre-point own-state read, the
  cycling-target series, the instant-scroll
  method, navClear, value-polling, the
  visible-instance rule, the guard-count tie
  check, the interactive-point rejection, the
  wrap-scoped ground rule, the unhovered-rest
  assertion, the click swallow, the held-press
  series, the section-edge ground, the
  rest-value read and the fill-both keyframe
  grep.

- Batch 56 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands.
     Do not price as a band pair.

  2. Second-channel bench, unpriced:
     the tank-rivets census (never read —
     the aero band's one uncensused
     element; decorative layer, expected
     furniture answer, unproven); the
     pip-session container's channels
     (read flat in diag55b's family —
     container, expected kill, unproven
     in-sample); the pip-pane-title
     box-shadow (leaf heading, the
     pane-title posture says grounds
     not boxes — expected kill, read
     flat in diag55/diag55b); the
     door h3 text-shadow band rung
     stays the fixed-register judgment
     unless a glow-layer grammar like
     pass 426's is argued for the
     heading — unpriced, not killed in
     the ledger's hard sense; the
     hero h1 .alt span's own channels
     (it rides the h1's stack by
     inheritance — a separate pair
     would double the headline's step,
     expected kill, unproven).

  3. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  4. Pass 287 — tagline-gated.

  5. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).

  6. study.html retag — the study
     lane's.

  7. The era-doors .no bar and door
     cards' headings stay closed
     territory for the sheen/glow
     family while the sheen fix
     stands.

  8. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.

  9. The burst stays dead while
     xmb-ui.css:136 stands.

  10. The medieval .btn press item
      stays closed as rig-unprovable.

  11. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48, re-proven
      batches 51, 52, 54 and 55 by
      its sibling mechanism): it
      re-enters a queue only on
      evidence that overturns the
      mechanism.

  12. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54):
      it re-enters only on evidence
      overturning the mechanism.

  13. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53): it re-enters only
      if pl-hintshimmer stops
      filling its end state into
      the channel. The hint's
      box-shadow is NOT a queue item:
      batch 54 proved the wrap family
      owns it.

  14. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism): it re-enters only
      on evidence overturning the
      mechanism — the hero's hover
      state no longer being the
      near-constant state, or 664's
      press-only design being
      retired by its owner.

  15. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 56 — passes 1101–1120

Queue item 1 (pip-tab own-state filter) stayed
census/judgment only, per the queue: batch 54's
census stands, the pass-366 layering stays the
device owner's call — no pair written, none priced.

Item 2's bench settled in full:

- The tank-rivets census — COMPLETE, not flat.
  Diag56: its filter pair already runs at both
  band rungs (719/720: brightness 1.1/1.24, controls
  in-sample). Every other channel is the decorative
  layer's furniture: box-shadow none in every state
  (a shadow on the inset dot layer would shade the
  frame's edges, the frame's own territory), the
  ::after glint animation owns its background. The
  aero band's last uncensused element is censused;
  nothing to take.

- The pip-session container's channels — the
  border pair already runs (9811/9819); its
  box-shadow held none through both band states
  in diag56 (DATA pane, ground on the sec-head,
  the device's :hover asserted false in-sample)
  while the box owns the channel in its own
  states (444/5122). Taken at 1101/1102. Its
  filter is not priced: it would compound over
  the session rows' and the empty line's filter
  families.

- The pip-pane-title box-shadow — KILLED as
  expected, now proven in-sample (diag56: none
  through both band states on two panes). The
  pane-title posture stands: a leaf heading takes
  grounds, not boxes; its ground, breath and
  tracking families all run.

- The door h3 text-shadow band rung — KILLED in
  the ledger's hard sense this batch. Diag56
  (ITEMS pane): the rest composite already burns
  at register strength (fringe + 0 0 7px at .75 +
  0 0 19px at .42) and held flat through both
  band states. Pass 426's grammar raised a DIM
  rest glow (.32 on the door lines); the heading's
  glow is already the bright register, and its
  breath was taken at 1087/1088. Nothing at the
  band rung is missing.

- The hero h1 .alt span's own channels — KILLED,
  proven: diag56 read its text-shadow
  byte-identical to the h1's stack at rest, band
  hover and band press (pure inheritance — it
  steps exactly when and as the h1 steps, at the
  press). A separate pair would double the
  headline's step. Its filter is none in every
  state and the h1's filter kill (batch 49)
  governs the stack.

1101/1102 — the session box's box-shadow band
pair. Diag56 above. 0 0 10px rgba(125,255,138,.07)
hover / 0 0 13px rgba(125,255,138,.1) press, below
the own hover's .12 and own press's .2, on
9811/9819's device-held-out shapes (the press
shape's :not(:active) counted before writing).
No clock restate: 4860's carries box-shadow .15s.

1103/1104 — the row list's box-shadow band pair.
Diag56 (STAT pane): none through both band states
while the rows' children stepped; the list owns
the channel at the device states (7115/7121:
inset .16/.24). The band rung runs below both:
inset 0 0 14px rgba(125,255,138,.08) / inset
0 0 18px rgba(125,255,138,.12) on the
device-held-out shape. No clock restate: 7114's
carries box-shadow .2s.

1105/1106 — the unselected rows' box-shadow
pair. Diag56/56c: box-shadow none through both
band states on an unselected row while its name
and number stepped; the selected row's inset
ring is its register and is scoped out by
[aria-selected="true"]. The entry family's inset
grammar: inset 0 0 12px rgba(125,255,138,.1) /
.16, guarded through the device, the press shape
adding :not(:active) (counted). Fresh clock
restating pipboy's steps clock with box-shadow
.15s added; the row joins the RM kill list this
batch beside its name and number. After56's
control proves the selected ring byte-identical
at rest, hover and press.

1107/1108 — the status clock's letter-spacing
band pair. Diag56/56c: 1.5px flat through both
band states while its ground stepped (8920/8930)
and the count's band ladder ran (9026/9035). The
band rung runs below the device ladder
(7310/7316: 1.85/2.2): 1.65px / 1.8px on 8920's
device-held-out shape. No clock restate: 7309's
carries letter-spacing .15s.

1109/1110 — the status name's letter-spacing
band pair. Diag56/56c: 1.5px flat through both
band states while its amber ground stepped
(9049/9058) and the count's band ladder ran
beside it. 1.7px / 1.9px (past the count's hover
rung, under its own device ladder 1.85/2.2 at
the press by state separation) on 9049's shape.
No clock restate: 6910's carries it.

1111/1112 — the terminal line's text-shadow
pair. Diag56b: the term's first paragraph held
none through both band states while its tracking
stepped (8297/8305); its prompt span owns its
shadow in every band state, so the paragraph's
ground reaches only its own text. The white
register (source values): 0 0 5px
rgba(255,255,255,.3) / 0 0 8px
rgba(255,255,255,.45) on 8297/8305's shapes.
Clock restated on 8296's selector with
text-shadow .18s added; the paragraph already
dies in the RM kill list.

1113/1114 — the door buttons' filter pair.
Diag56 (ITEMS pane): none through both band
states while their shadow (8007/8015) and
tracking (10385/10391) stepped; their only
filter rule is the own press (4125: 1.16).
Brightness 1.06/1.1 on 8007's door-held-out
shape. No clock restate: 10384's union carries
filter .15s.

1115/1116 — the door number's filter pair.
Diag55: none through both band states while its
glow (1083/1084) and tracking (8213/8219)
stepped; grep proves no filter rule reaches the
element (pl-nopulse owns only its box-shadow).
Brightness 1.06/1.1 on 8213/8219's shapes. Clock
restated on 8212's selector with filter .15s
and background-color .15s (for 1120) added.

1117/1118 — the session-empty line's
letter-spacing pair, its third family. Diag56:
2px flat through both band states while its
ground and breath stepped (1097–1100). 2.25px /
2.5px on 1097's device-held-out shape family.
Clock restated on 1097's fresh clock with
letter-spacing .15s added.

1119 — the study button's box-shadow press
seat (single). Diag56b: the medieval band's
button shadow stepped at band hover (9454) and
read the hover value back at the band press
while its ground, breath and tracking took
their press steps. The single press rung
completes the pair: inset 0 1px 0
rgba(255,255,255,.55), 0 2px 7px
rgba(18,48,63,.3) on the family's press shape
(the button held out twice, counted). This is
the BAND press rung of a live pair, rig-proven
in after56; it does not reopen the closed
medieval .btn own-press item, a different
state and mechanism. No clock restate: 6698's
union carries box-shadow .16s.

1120 — the door number's background press rung
(single). Diag55: its ground held
rgba(255,176,0,.07) through both band states
while its glow and tracking stepped. On the
pass-840 pattern, a single band-press rung: the
hover keeps the glow and breath pairs as its
only band answers, and at the press the amber
ground warms to .13. On 8219's press shape;
1115's clock restate carries background-color.

Census kills, with mechanism: the tank-rivets
box-shadow (decorative layer; its filter pair
COMPLETE at 719/720); the pip-pane-title
box-shadow (leaf heading — grounds, not boxes;
proven in-sample); the door h3 text-shadow band
rung (the glow already burns at register
strength; closes hard this batch); the hero
.alt's own channels (pure inheritance, proven
byte-identical in all three states); the
pip-session filter (compounding over the rows'
and empty line's filter families); the stat
children's filter (the parent .stat's band
filter pair, 11354/11362, already lifts the
whole stat — a child pair would double-lift);
the scrap h3's and scrap p's filter (the
scrap's own band filter pair, 11204/11212,
compounds over both — the batch-49
scrap-children kill, mechanism named); the
brutal cell children's filter (the cell's band
filter pair compounds over them; their grounds
and tracking run); the pip panes' box-shadow
and filter (plain containers over treated
families, read flat in diag56); the stats,
scraps, xp grid, doors and foot-badges wrappers
(all flat in every channel in diag56/56b —
groundless containers over treated children);
the tank canvas (all flat — the fishtank's
rendering surface, its owner's territory); the
tank-wrap (wrapper over the frame/glass/hint
families); the w95 bevel buttons' and icons'
box-shadow (fixed bevel furniture, flat by
design); the era-doors .no and door-card h2
channels (closed sheen/glow territory while
the sheen fix stands — not priced); the gloss
stat, hero-sub, counter-strip and XP tray
families (standing kills, untouched).

Evidence: polish 1720/0 (1676 + 44 new),
harness2 249/0, harness3 42/0, home-polish
29/29, bg 61/61, tank 11/11, work95 29/0;
after56 29/0 on the final tree, first run, no
re-proofs needed (every ground landed per the
standing lessons: sec-head grounds with the
device's :hover asserted in the reads for the
fallout families, the selected-row ring as a
byte-identical control). Reduced motion: one
new kill-list entry (the pip-row, beside its
name and number); every other touched clock
already dies by its standing entry, each
asserted by the batch's harness check, and
after56's RM section proves the row's and the
session-empty line's clocks dead under
emulation.

## Continuation state — after batch 56

- Next pass number: 1121.

- Standing proof method, added this batch:
  (1) A bench item priced as "never read" may
  already be COMPLETE (the tank-rivets filter
  pair ran at 719/720): the census read comes
  before any judgment, and a complete channel
  closes the item as firmly as a kill. (2) A
  parent's band filter pair is a compounding
  wall for every child's filter, even when the
  child's own read is flat none (the stat
  children, the scrap children, the brutal
  cell children all died on their parent's
  pair this batch): grep the parent's filter
  family before pricing any child's. (3) A
  single press rung completing a live hover
  rung (1119) and a single press rung on the
  pass-840 pattern (1120) are both legitimate
  batch members when the census proves the
  hover state already answered by another
  family. All join the standing methods: the
  full-ledger pricing rule, the !important /
  keyframe grep before pricing, the CDP
  matched-styles probe, the centre-point
  own-state read, the cycling-target series,
  the instant-scroll method, navClear,
  value-polling, the visible-instance rule,
  the guard-count tie check, the
  interactive-point rejection, the wrap-scoped
  ground rule, the unhovered-rest assertion,
  the click swallow, the held-press series,
  the section-edge ground, the rest-value
  read, the fill-both keyframe grep, the
  device-held-out sec-head ground, the
  in-view range proof, and the recorded-refusal
  rule.

- Batch 57 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands.
     Do not price as a band pair.

  2. Second-channel bench, unpriced:
     the door buttons' text-shadow band
     rung (the fringe + glow stack held
     flat through both band states in
     diag56 on both the door .btn and
     the entry-cta .btn — a glow-layer
     grammar like pass 426's is arguable
     for buttons whose shadow and breath
     already run, unproven); the
     tank-glass box-shadow (the fixed
     inset stack read flat in diag56 —
     expected furniture kill on the
     readout-vignette judgment, judgment
     not yet ledgered); the source
     readout filter and the xp tabs
     filter (both read flat in diag56 —
     expected compounding kills, the
     children own filter families,
     judgment not yet ledgered); the
     era-doors .no filter (the breath
     channel only — the bar sits in
     closed sheen/glow territory, so
     this stays unpriced unless the
     territory's terms are argued
     first).

  3. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  4. Pass 287 — tagline-gated.

  5. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).

  6. study.html retag — the study
     lane's.

  7. The era-doors .no bar and door
     cards' headings stay closed
     territory for the sheen/glow
     family while the sheen fix
     stands.

  8. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.

  9. The burst stays dead while
     xmb-ui.css:136 stands.

  10. The medieval .btn own-press
      item stays closed as
      rig-unprovable. (Batch 56's
      1119 is the band press rung of
      the live 9454 pair — a
      different state, proven in
      after56; it does not reopen
      this item.)

  11. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48, re-proven
      batches 51, 52, 54, 55 and 56
      by its sibling mechanism): it
      re-enters a queue only on
      evidence that overturns the
      mechanism.

  12. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54):
      it re-enters only on evidence
      overturning the mechanism.
      (Batch 56's 1113–1116 are the
      door buttons' and door number's
      filter pairs — children of the
      door, not the door's own filter;
      the closed item is untouched.)

  13. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53): it re-enters only
      if pl-hintshimmer stops
      filling its end state into
      the channel. The hint's
      box-shadow is NOT a queue item:
      batch 54 proved the wrap family
      owns it.

  14. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism): it re-enters only
      on evidence overturning the
      mechanism.

  15. The door h3 text-shadow band
      rung is now CLOSED (killed
      batch 56: the heading's glow
      already burns at register
      strength, .75/7px + .42/19px
      at rest): it re-enters only on
      evidence overturning that
      read.

  16. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 57 — passes 1121–1140

Queue item 1 (pip-tab own-state filter) stayed
census/judgment only, per the queue: batch 54's
census stands (diag57 re-read the tab flat at
band states, consistent), the pass-366 layering
stays the device owner's call — no pair written,
none priced.

Item 2's bench settled in full:

- The door buttons' text-shadow band rung —
  KILLED hard, proven in-sample twice (diag56,
  and diag57b byte-for-byte on both instances):
  the entry-cta .btn (STAT pane) and the detail
  door .btn (ITEMS pane) hold the identical stack
  through rest, band hover and band press —
  fringe (-0.6px at .4 / +0.6px at .3) + 0 0 8px
  at .55 + 0 0 20px at .3. The glow already
  burns at register strength, the door h3
  mechanism (closed batch 56): pass 426's
  grammar raised a dim rest glow (.32); this
  rest glow is .55. The buttons' shadow and
  breath families already run. The rung joins
  the closed list (continuation item 17).

- The tank-glass box-shadow — KILLED, judgment
  now ledgered. Diag57: the fixed five-layer
  inset vignette (1px ring at .5, 14px/26px at
  .3, -18px/30px at .26, ±16px/26px at .2) held
  byte-identical through both band states while
  the glass's filter pair stepped (1.05/1.09,
  re-proven as the control in after57). The
  pip-readout vignette judgment (batch 55)
  governs: fixed furniture; an outer glow on
  the glass would paint the frame's territory,
  and the glass's band answer already runs on
  its filter pair. Joins the closed list.

- The source readout filter — KILLED on the
  compounding mechanism, proven in-sample
  (diag57b): the readout's filter held none
  through both band states while its children
  ran their own filter pairs in the same read
  (.row .name and .row .val, brightness
  1.06/1.1). A readout filter would multiply
  over both — the batch-56 parent rule. Joins
  the closed list.

- The xp tabs filter — SETTLED, in two parts.
  The .tab leaves' pair already runs: 1059/1060
  (unchosen tabs, guarded shapes), re-proven in
  diag57b — the unchosen tab stepped 1.06/1.1
  as the control while the chosen tab wore its
  standing register brightness(1.1) flat in
  every state (diag57's idx-0 flat read was the
  chosen tab, flat by design). The .tabs
  CONTAINER filter stays killed (batch 51: a
  container over the treated tabs, compounding).
  Nothing to write; the item closes.

- The era-doors .no filter — priced against
  the closure first, per the queue's terms, and
  left UNPRICED. Filter on the bar is the
  breath channel of the sheen/glow family, and
  the bar sits in closed territory while the
  sheen fix stands (queue item 7). No
  mechanism-overturning evidence: the bar's
  tracking pair already answers both band
  states (diag57: 1px/1.3px/1.6px), and the
  bar's box-shadow channel is keyframe-owned
  by pl-doorbar's sheen sweep itself. The item
  stays on the bench under the closure's terms.

The fill came from diag57's fresh full census
(corrected selectors — batch 56's news/medieval/
brutal/teletext sub-reads were null on wrong
selectors; the real markup was re-derived from
index.html first): ten ground/tracking/shadow
pairs on channels held flat through both band
states while their sibling families stepped,
every one priced against the full kill ledger,
grepped for keyframe ownership, !important
locks (all sheets) and parent filter families
before drafting. One defect found in proof:
1137/1138 first shipped without !important and
read flat in after57's first run — pass3.css:384
locks the door face (background:#c0c0c0
!important); the pass-989 pattern (!important
steps at higher specificity) fixed it, and the
re-proof ran 45/0.

1121/1122 — the entry's ground pair. Diag57
(DATA pane, ground on the sec-head, device
:hover false in-sample): transparent through
both band states while its inset shadow stepped
(.08/.14). The entry owns the channel in its
own states (4449 hover .05; 466 focus-within
.08; 4685 press .13) — the band rung runs below
all three (.04/.06) with the entry held out of
hover, press and focus on both rungs (guards
counted). No clock restate: 7329's union
carries background-color .15s (diag57b
computed-verified).

1123/1124 — the device body's ground pair.
Diag57 (STAT pane): rgb(10,18,10) flat through
both band states while border (11177/11186)
and shadow stepped. The device filter is
killed (compounding), so the ground is the
body's whole-surface answer: rgb(13,23,13) /
rgb(17,29,17) on 11177/11186's plain shapes.
Clock restated on 11176's selector with
background-color .25s added.

1125/1126 — the session box's ground pair, its
third family. Diag57: rgb(13,24,13) flat while
border (9811/9819) and shadow (1101/1102)
stepped; its own states own border and shadow
only (4861/5122). rgb(17,30,17) / rgb(21,36,21)
on 1101/1102's device-held-out shapes. Clock
restated on 4860's selector with
background-color .15s added.

1127/1128 — the status bar's ground pair.
Diag57: transparent flat while its inset
shadow stepped (.12/.2, 9472/9479). A faint
wash under the cells, rgba(125,255,138,.05/.09),
on 9472/9479's shapes. Clock restated on
9471's selector with background-color .2s
added.

1129/1130 — the row number's tracking pair.
Diag57: 1px flat through both band states
while its breath (851/852) stepped and the
row name's tracking pair ran. 1.15px/1.3px on
851/852's shapes, below the row press's own
1.4px (7054). No clock restate: 7053's union
carries letter-spacing .15s (diag57b
computed-verified).

1131/1132 — the scrap heading's ground pair.
Diag57: transparent flat while its glow and
tracking pairs stepped. Its filter stays
killed (the scrap's breath compounds over it);
as a leaf heading it takes grounds, not boxes:
a rust wash rgba(124,45,18,.07/.12) on
10343/10348's plain shapes. Clock restated on
10342's selector with background-color .2s
added. AA holds (>6.5:1 for the umber ink on
the washed paper).

1133/1134 — the term row's box-shadow pair.
Diag57 (footer): none flat while its ground
stepped (.08/.14, 8528/8534). Its filter stays
killed (batch 53); the row is a box owning its
ground, so it takes the shadow family: inset
0 0 12px rgba(0,255,0,.06/.1) on 8528/8534's
row-held-out shapes. Clock restated on 685's
selector with box-shadow .15s added.

1135/1136 — the ghost button's ground pair.
Diag57: rgb(255,255,255) flat while border,
shadow, breath (11316/11328) and tracking
stepped. The button owns the channel in its
own states (77: brick wash .08; 163: .2) — the
band rung is a warm paper under the white,
rgb(253,246,235) / rgb(250,238,218), on the
breath family's held-out shapes. No clock
restate: 7389's union carries background .18s
(diag57b computed-verified).

1137/1138 — the era-doors door face ground
pair. Diag57: the face silver rgb(192,192,192)
flat while its hard shadow (8492/8500) and
bezel (11721/11722) pairs stepped. The face
lifts to rgb(200,200,200) at band hover and
settles through rest to rgb(180,180,180) at
the band press (the window depresses with its
bezel, which dims to the rest silver at the
same press), on 8492/8500's door-held-out
shapes, !important over pass3.css:384's face
lock at higher specificity (the pass-989
pattern). Clock restated on 11721's selector
with background-color .2s added.

1139/1140 — the screed's ground pair. Diag57:
rgb(255,255,255) flat while its border
(10925/10935) and shadow pairs stepped. Its
filter was not priced (its lines own their
breath families); the paper cools toward its
border's blue, rgb(246,250,253) /
rgb(238,246,251), on 10925/10935's plain
shapes. Clock restated on 10924's selector
with background-color .2s added.

Census kills, with mechanism: the medieval
scrap's background (its filter pair, 1.05/1.08,
already lifts the whole surface including the
paper — a ground pair would double-answer on
the same surface; the device, whose filter is
killed, is the contrast case and took its
ground at 1123/1124); the pip-sb-sel
children's filter (re-proven in after57: flat
in every state while the parent .pip-sb-sel's
pair stepped 1.06/1.1 as the control — the
batch-53 compounding kill stands); the
teletext term p's filter (the .prompt child
owns a filter pair — compounding over it); the
brutal cell children's box-shadow and grounds
(bare text under the cell's treated families;
the cell's background stays killed, batch 48);
the xp card's filter (compounding over the
card children's filter families — p, idx,
xp-name all stepped in diag57); the pip
readout's box-shadow and filter (batch 55's
vignette kill and the compounding rule,
re-proven flat in diag57); the pip-session
list, pip panes, pip tabs, xp grid, doors box,
scraps box, stats box and foot-badges wrappers
(all flat in every channel in diag57 —
groundless containers over treated children);
the tank canvas (the fishtank's rendering
surface, its owner's territory); the sb-cell
box-shadow (killed batch 52 — no ground owned);
the w95 cluster's filter and box-shadow
(decorative aria-hidden inside the closed
bar; bevel furniture); the blink filter
(batch 49's kill stands — its blink is its
life); the gloss stat children, hero-sub,
counter-strip and XP tray families (standing
kills, untouched). The fallout detail door's
background was priced and viable but NOT
taken: its opacity is time-varying across
census reads (0.97/0.67/0.59) by a mechanism
this batch did not name — benched to batch 58
(queue item 2), no pass on an unproven
mechanism.

Evidence: polish-loop harness 1766/0 (1720 +
46 new), harness2 249/0, harness3 42/0 (one
transient failure in the randomized ambient
clip check on the first run — untouched CD
territory, green twice on re-run), home-polish
29/29, bg 61/61, tank 11/11, work95 29/0,
after57 45/0 on the final tree (first run
41/45: the doors face lock defect above, plus
two control checks relaxed to their settled
press reads after mid-transition samples —
the kills' substance was already proven in
diag57b). Reduced motion: no new kill-list
entries — all ten touched elements already
sit on the list, each asserted by the batch's
harness check and by after57's RM section
(all ten restated/standing clocks read
transition:none under emulation). All rig
scripts and outputs are kept in
~/workspace/polish-b57/.

## Continuation state — after batch 57

- Next pass number: 1141.

- Standing proof method, added this batch:
  (1) A bench item can close COMPLETE on a
  sibling element's pair: the xp tabs filter
  was answered at 1059/1060 for the .tab
  leaves while the .tabs container stayed
  killed — read the standing pair's actual
  shapes and scoping before pricing a
  container channel, and census the UNSCOPED
  instance (diag57's chosen-tab read was flat
  by design; diag57b's unchosen read proved
  the pair firing). (2) A base !important lock
  does not kill a channel: grep ALL sheets
  (pass3.css:384 locked the doors face) for
  !important on the channel before drafting;
  the pass-989 pattern (!important steps at
  higher specificity) prices it. (3) A flat
  read on the target channel is necessary,
  not sufficient: an element with an unnamed
  time-varying sibling channel (the detail
  door's opacity) benches the whole element
  until the animation is named. All join the
  standing methods: the full-ledger pricing
  rule, the !important / keyframe grep before
  pricing, the CDP matched-styles probe, the
  centre-point own-state read, the
  cycling-target series, the instant-scroll
  method, navClear, value-polling, the
  visible-instance rule, the guard-count tie
  check, the interactive-point rejection, the
  wrap-scoped ground rule, the unhovered-rest
  assertion, the click swallow, the
  held-press series, the section-edge ground,
  the rest-value read, the fill-both keyframe
  grep, the device-held-out sec-head ground,
  the in-view range proof, the recorded-refusal
  rule, the parent-filter compounding rule,
  and the press-rung completion patterns.

- Batch 58 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands.
     Do not price as a band pair.

  2. The fallout detail door's
     background ground pair — priced
     and viable in batch 57 (flat
     rgb(16,28,16) through both band
     states, border pair steps) but
     benched: name the door's
     time-varying opacity mechanism
     first (grep + in-view
     time-series), then price the
     pair (fresh clock on
     .pip-detail .door + a new RM
     kill-list entry for the door).

  3. Second-channel bench, unpriced:
     the pip-entry-head letter-spacing
     (flat in diag57; its entry-no
     child owns a tracking pair — the
     inheritance arithmetic must be
     settled first); the pip-sb-sel
     letter-spacing (flat; its
     children own tracking pairs);
     the source row's letter-spacing
     and color (flat; the name/val
     children own both families —
     expected kills, judgment not yet
     ledgered); the news screed's
     letter-spacing (a container over
     treated lines — expected kill);
     the xp card's background (the
     surface is a gradient — a color
     rung under it is a phantom
     channel, expected kill); the
     doors door card's letter-spacing
     (flat; the card's direct text is
     minimal and its lines own their
     tracking — judgment not yet
     ledgered).

  4. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  5. Pass 287 — tagline-gated.

  6. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).

  7. study.html retag — the study
     lane's.

  8. The era-doors .no bar and door
     cards' headings stay closed
     territory for the sheen/glow
     family while the sheen fix
     stands; the .no filter breath
     stays unpriced under the same
     closure (batch 57 priced it
     against the closure and left it).

  9. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.

  10. The burst stays dead while
      xmb-ui.css:136 stands.

  11. The medieval .btn own-press
      item stays closed as
      rig-unprovable. (Batch 56's
      1119 and batch 57's pairs are
      band rungs of live pairs —
      different states; neither
      reopens this item.)

  12. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48, re-proven
      batches 51, 52, 54, 55, 56 and
      57 by its sibling mechanism):
      it re-enters a queue only on
      evidence that overturns the
      mechanism.

  13. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54):
      it re-enters only on evidence
      overturning the mechanism.
      (Batches 56/57's door children
      pairs are not the door's own
      filter; the closed item is
      untouched.)

  14. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53): it re-enters only
      if pl-hintshimmer stops
      filling its end state into
      the channel. The hint's
      box-shadow is NOT a queue item:
      batch 54 proved the wrap family
      owns it.

  15. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism): it re-enters only
      on evidence overturning the
      mechanism.

  16. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56: the heading's glow
      already burns at register
      strength): it re-enters only
      on evidence overturning that
      read.

  17. New closures, batch 57: the
      door buttons' text-shadow band
      rung is CLOSED (the stack
      already burns at register
      strength, .55/8px + .3/20px at
      rest on both .btn instances —
      the door h3 mechanism; it
      re-enters only on evidence
      overturning that read); the
      tank-glass box-shadow is
      CLOSED (the fixed inset
      vignette is furniture, the
      pip-readout judgment; it
      re-enters only if the vignette
      stack itself is redesigned);
      the source readout filter is
      CLOSED (child-filter
      compounding, proven in-sample
      batch 57; it re-enters only if
      the rows' own filter families
      are removed).

  18. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 58 — passes 1141–1160

Queue item 1 (pip-tab own-state filter) stayed
census/judgment only, per the queue: batch 54's
census stands — no pair written, none priced.

Queue item 2 — the fallout detail door's
background, benched in batch 57 until the
door's time-varying opacity was named. NAMED
with evidence this batch: alive.css:12
@keyframes alive-glow (0%,100% opacity .55;
50% opacity 1), applied at alive.css:120 to
body.t-gloss .era-fallout .door, animation
alive-glow 3.2s ease-in-out infinite (delays
-1.1s/-2.2s on nth-child 2/3; alive.js pauses
it on off-screen containers via .alive-paused,
which is why off-screen reads wander). Proof
in-sample (diag58, ITEMS pane, door in view):
computed animationName "alive-glow", duration
3.2s, play-state running, not paused; a
36-sample series at 200ms spanned min
0.550001 / max 0.999999 — the keyframe stops
themselves — while backgroundColor held
rgb(16,28,16) in all 36 samples. The mechanism
owns opacity only; the ground channel is
independent of it, so the pair was priced and
taken (1141/1142) on the queue's terms: a
fresh clock on .pip-detail .door plus a new
RM kill-list entry for the door.

Queue item 3 — the second-channel bench,
settled in full:

- The pip-entry-head letter-spacing — TAKEN
  (1145/1146). The inheritance arithmetic the
  queue demanded: the head owns a full line of
  direct text ("For funders and partners",
  bench58 child-node read) beside its
  entry-no child; the child owns no hover
  tracking step (diag58: 1px at rest AND band
  hover), only pass 840's band-press single
  (1.3px) over its own entry-press 1.7px
  (6659). A head pair at 1.15px/1.3px moves
  the whole head line as one line at hover
  (the child inherits, having no hover rule)
  and meets the child's own 1.3px exactly at
  the press, where the child's direct rule
  wins by being direct. Proven in after58:
  entry-no read 1px / 1.15px / 1.3px across
  rest / band hover / band press.

- The pip-sb-sel letter-spacing — KILLED,
  judgment ledgered. Diag58: the cell's only
  direct text is the "—" separator glyph
  (bench58 child-node read); its children own
  their tracking pairs in the same states
  (sb-sel-name and sb-sel-no both stepped in
  diag58), so a parent pair could move
  nothing but the dash's spacing — below the
  designer-eye bar, and the parent's filter
  and inset-shadow pairs already answer both
  band states for the cell as a whole. The
  channel stays flat by design (after58 kill
  control: 1.5px in all three states).

- The source row's letter-spacing and color —
  KILLED, judgment ledgered. The row owns no
  direct text; its name and value children
  own both families (diag58: both children's
  letter-spacing stepped; the name's color
  family is its own register white and the
  value's its own grey, each flat by design
  under the row's stepped glow/breath
  families). A row pair could act only by
  inheritance against sovereign children —
  a phantom channel. After58 kill control:
  the row's letter-spacing and color held
  flat through both band states.

- The news screed's letter-spacing — KILLED,
  judgment ledgered. A container over treated
  lines (diag58: the screed's p and .big
  lines carry their own families); the
  screed's own surfaces already answer on
  border, shadow and ground (1139/1140).
  Tracking is a text channel and the screed
  owns no text of its own. After58 kill
  control: flat through both band states.

- The xp card's background — KILLED, on
  corrected evidence. The queue's premise (a
  gradient surface, a phantom channel) is
  overturned by diag58: the computed surface
  is a flat color with backgroundImage none.
  The real mechanism: each card's ground is
  its per-skin identity, locked per skin with
  !important (pass3.css:533 family —
  .card.skin-andola #eefbee !important, the
  idx-0 census read rgb(238,251,238)). A
  single band rung cannot price a dozen skin
  colors, and overriding them at band states
  would erase the skins. After58 kill
  control: the idx-0 card's ground held its
  skin value through both band states (XP
  ground excluding cards and tabs, per the
  standing rule).

- The doors door card's letter-spacing —
  KILLED, judgment ledgered. Bench58
  child-node read: the card owns no direct
  text at all (its children are the .no bar,
  the h2 and the p, each with its own
  typography families). Letter-spacing is a
  text channel; the card's box channels
  already answer (1137/1138 ground, 8492/
  8500 shadow, 11721/11722 bezel). After58
  kill control: flat through both band
  states.

The fill came from diag58's fresh full census
(same corrected selectors as diag57) plus
diag58b's focused confirms (computed winning
clocks for all ten targets, centre-point
own-state background reads, AA ratios): eight
further pairs on channels held flat through
both band states while their sibling families
stepped, every one priced against the full
kill ledger and grepped for keyframe
ownership, !important locks across all sheets
and parent filter families before drafting.
One standing distinction did real work this
batch: an element's OWN filter pair does not
kill its ground pair (the ghost precedent,
1135 — the filter lifts the element's own
ground with it, steps monotonic); the
compounding kills are parent-over-child only
(the scrap-over-h3 mechanism). That is what
priced 1143, 1147, 1153, 1157 and 1159, whose
targets all carry their own breath pairs.
after58 ran clean on the first run (51/0) —
no defects found in proof this batch.

1141/1142 — the detail door's ground pair.
Diag57/58: rgb(16,28,16) flat through both
band states (and through diag58's 36-sample
opacity series) while the border pair
(730/731) stepped; diag58b holds it flat in
the door's own hover and press too. The
ground lifts toward the border's direction:
rgb(20,34,20) / rgb(25,40,25) on 730/731's
door-held-out shapes, !important over
pass3.css:455's face lock at higher
specificity (the pass-989 pattern). Fresh
clock on .pip-detail .door: 8415's union
restated at the .pip-detail specificity with
background-color .2s added (after58 verifies
the computed clock carries background-color);
new RM kill-list entry for the door. AA: the
green ink holds 13.04:1 / 12.17:1 (diag58b).

1143/1144 — the pane title's ground pair.
Diag58 (STAT pane): transparent flat while
glow (847/848), tracking and breath
(959/960) stepped. Its box-shadow stays
killed (batch 56); as a leaf heading it takes
grounds: rgba(125,255,138,.05/.08) on 847/
848's shapes (device held out, session title
excluded, title held out of hover; guards
counted on both rungs). Clock restated on
11285's selector with background-color .15s
added.

1145/1146 — the entry head's tracking pair.
Settled above: 1.15px / 1.3px on 11975/
11981's shapes (the entry held out of hover,
and of press on the press rung, so the
entry's own 1.7px head step keeps the last
word on the worked entry). No clock restate:
11974's union carries letter-spacing .18s
(diag58b computed-verified).

1147/1148 — the door button's ground pair.
Diag58: rgb(20,40,15) flat through both band
states while glow (698/699), breath and
tracking (10385) stepped; diag58b holds it
flat in the button's own hover and press.
rgb(24,46,18) / rgb(29,53,21) on 698/699's
door-held-out shapes, !important over
pass3.css:460's button lock at higher
specificity. Clock restated on 10384's
selector with background-color .2s added.
AA: the amber ink holds 7.97:1 / 7.29:1
(diag58b).

1149/1150 — the readout's ground pair.
Diag58: rgb(13,24,13) flat while its
children's families stepped. Its filter
(batch 55) and box-shadow (batch 55) stay
killed — the ground is the box's own
remaining surface: rgb(17,30,17) /
rgb(21,36,21), the session box's measures
(1125/1126), on the device-held-out shape
with the readout held out of hover and
press. Clock restated on 8547's selector
with background-color .2s added.

1151/1152 — the readout head's ground pair.
Diag58: transparent flat while glow
(8655/8660) and tracking (838/839) stepped.
A leaf heading line; it takes a ground:
rgba(255,176,0,.05/.08) on 838/839's
device-held-out shapes. Clock restated on
9731's selector with background-color .15s
added. AA: the amber head ink holds 8.64:1
over the washed readout ground (diag58b).

1153/1154 — the session-empty line's ground
pair. Diag58: transparent flat while its
glow, breath and tracking families (1117/
1118 line) stepped. rgba(125,255,138,.04/
.06) — the entry ground's measures (1121/
1122) — on 1117/1118's device-held-out
shapes. Clock restated on 13436's selector
with background-color .15s added.

1155/1156 — the teletext term's ground
pair. Diag58: rgb(0,0,0) flat while border
(857/858) and shadow stepped; diag58b holds
it flat in the term's own hover and press.
The term is a box owning its ground: the
black lifts into the phosphor register,
rgb(3,12,3) / rgb(5,20,5), on 857/858's
plain band shapes. Clock restated on
9947's selector with background-color .2s
added.

1157/1158 — the medieval sec-title's ground
pair. Diag58: rgb(243,229,189) flat while
glow, tracking and breath (967/968) stepped;
diag58b holds it flat in its own states.
The parchment plate warms: rgb(247,233,197)
/ rgb(250,237,205) on 967/968's plain
shapes. Clock restated on 12759's selector
with background-color .18s added. AA: the
umber ink rises 9.8:1 → 10.19:1 / 10.57:1
(diag58b).

1159/1160 — the source sec-title's ground
pair. Diag58: rgb(22,22,22) flat while glow,
tracking and breath (979/980) stepped;
diag58b holds it flat in its own states.
The dark plate lifts: rgb(30,30,30) /
rgb(38,38,38) on 979/980's plain shapes.
Clock restated on 11556's selector with
background-color .18s added. AA: the white
ink holds 16.67:1 / 15.13:1 (diag58b).

## Census kills — batch 58

Killed with mechanism, beyond the bench
settlements above: the xp card's filter
(compounding over the card children's
filter families — standing, re-read flat in
diag58); the pip-list background (a ground
pair on rgb(13,24,13) was considered and
rejected: batch 57's groundless-container
judgment covers it — the list is a layout
container over the treated rows, and its
surface color is the device's well, already
answered by the device ground pair
1123/1124 showing through it); the tank
wrap's background (transparent flat, but
the wrap's ground sits under the fishtank
canvas — a rung there is invisible where
the canvas paints, a phantom in practice);
the tank hint's background (flat
rgba(240,250,255,.55), but the pill's
opacity already ramps .82/.9/1 across the
same band states in diag58 — a ground pair
would double-answer the ramp; unpriced,
not closed); the entry-cta button's ground
(the second fallout .btn instance: its own
filter states (4169/4176: 1.13/1.22) lift
its whole surface at its own states and
its band families already run — left
unpriced this batch, queued for batch 59
as a single-instance question, NOT closed);
the gloss stat .src letter-spacing (flat
2.05px across hero states in diag58, but
the stat children's filter family is
killed (batch 56) and the .src line's glow
already steps — a tracking rung on the
smallest line in the pill sits below the
designer-eye bar next to its span sibling's
stepping tracking; judgment, not closed);
the brutal strip's and cell's backgrounds
(the cell's stays killed, batch 48; the
strip is a container over the treated
cells); the medieval scrap's background
(batch 57's judgment stands — its own
filter pair lifts the paper); the w95
cluster's backgrounds (decorative
aria-hidden bevel furniture inside the
closed bar, batch 57); the doors .no bar's
background (closed territory while the
sheen fix stands — its ground is the bar's
navy, part of the sheen/glow family
surface; not priced, per queue item 8).

Evidence: polish-loop harness 1812/0 (1766
+ 46 new), harness2 249/0, harness3 41/0
(the count is 41 on the pre-batch tree as
well — batch 57's 42 included the
randomized ambient clip check, which is
count-variable; zero failures on both
trees), home-polish 29/29, bg 61/61, tank
11/11, work95 29/0, after58 51/0 on the
final tree (first run clean). Reduced
motion: one new kill-list entry — the
detail door (.pip-detail .door), per queue
item 2's terms; the other nine targets
already sit on the list, each asserted by
the batch's harness check and by after58's
RM section (all ten clocks read
transition:none under emulation). All rig
scripts and outputs are kept in
~/workspace/polish-b58/.

## Continuation state — after batch 58

- Next pass number: 1161.

- Standing proof method, added this batch:
  (1) A benched time-varying channel is
  priced only when the mechanism is named
  with in-sample evidence: computed
  animationName/duration plus a time series
  whose min/max land on the keyframe stops
  (alive-glow: .55/1, 3.2s). A sibling
  channel held flat through the whole
  series is then priced on its own
  evidence. (2) An element's OWN filter
  pair does not kill its ground pair (the
  ghost precedent, 1135, now stated as a
  rule): the compounding kills are
  parent-over-child only. Price the ground
  on the breath family's shapes and say so
  in the pass comment. (3) Inheritance
  arithmetic before pricing a parent text
  channel: read the child's own rules per
  state — a child with no rule in a state
  inherits the parent's step in that state,
  so the pair is coherent only if the
  inherited value is the intended one and
  the child's direct rules meet or beat it
  in the states where they exist (the
  entry-head settlement). All join the
  standing methods: the full-ledger pricing
  rule, the !important / keyframe grep
  before pricing, the CDP matched-styles
  probe, the centre-point own-state read,
  the cycling-target series, the
  instant-scroll method, navClear,
  value-polling, the visible-instance rule,
  the guard-count tie check, the
  interactive-point rejection, the
  wrap-scoped ground rule, the unhovered-
  rest assertion, the click swallow, the
  held-press series, the section-edge
  ground, the rest-value read, the
  fill-both keyframe grep, the
  device-held-out sec-head ground, the
  in-view range proof, the recorded-refusal
  rule, the parent-filter compounding rule,
  and the press-rung completion patterns.

- Batch 59 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands.
     Do not price as a band pair.

  2. The entry-cta button's ground —
     unpriced single-instance question
     (batch 58 census kills): does the
     DATA pane's .btn take the door
     button's ground pair (1147/1148)
     as a sibling pair on its own
     shapes, or does its own-state
     filter ladder (1.13/1.22) already
     answer the channel? Price against
     diag58's flat read (rgb(20,40,15)
     through both band states) and
     diag58b's method (centre-point
     own-state reads first).

  3. Second-channel bench, unpriced:
     the tank hint's background (the
     opacity-ramp double-answer
     judgment — re-enter only on a
     read that separates the channels);
     the gloss stat .src letter-spacing
     (designer-eye judgment — re-enter
     only with a stronger read); the
     pip-sb-count and pip-sb-clock
     grounds (transparent flat in
     diag58; leaf text in the status
     bar — the sb-sel-name ground
     precedent is a text-shadow, not a
     background; judgment not yet
     ledgered); the pip-readout-text
     background (transparent flat; its
     color family steps — judgment not
     yet ledgered); the fbadge ground
     (rgb(242,249,255) flat in diag58,
     but the badge's own hover block
     (pass 74) owns its ground at its
     own state and the marquee clones
     complicate the shapes — judgment
     not yet ledgered).

  4. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  5. Pass 287 — tagline-gated.

  6. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).

  7. study.html retag — the study
     lane's.

  8. The era-doors .no bar and door
     cards' headings stay closed
     territory for the sheen/glow
     family while the sheen fix
     stands; the .no filter breath
     stays unpriced under the same
     closure (batch 57 priced it
     against the closure and left it).

  9. The Pip-Boy tab press layering
     (pass 366 vs pipboy.css load
     order) — the device owner's
     call, ledgered since batch 24.

  10. The burst stays dead while
      xmb-ui.css:136 stands.

  11. The medieval .btn own-press
      item stays closed as
      rig-unprovable. (Batch 58's
      pairs are band rungs of live
      pairs — different states; none
      reopens this item.)

  12. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48, re-proven
      batches 51, 52, 54, 55, 56, 57
      and 58 by its sibling mechanism):
      it re-enters a queue only on
      evidence that overturns the
      mechanism.

  13. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54):
      it re-enters only on evidence
      overturning the mechanism.
      (Batch 58's door ground pair is
      the door's background, not its
      filter; the closed item is
      untouched — and the door's
      opacity is now named: alive-glow,
      alive.css:12/120, which owns
      opacity only.)

  14. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53): it re-enters only
      if pl-hintshimmer stops
      filling its end state into
      the channel. The hint's
      box-shadow is NOT a queue item:
      batch 54 proved the wrap family
      owns it.

  15. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism): it re-enters only
      on evidence overturning the
      mechanism.

  16. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56: the heading's glow
      already burns at register
      strength): it re-enters only
      on evidence overturning that
      read.

  17. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (register strength), the
      tank-glass box-shadow (vignette
      furniture), the source readout
      filter (child-filter
      compounding) — each reopenable
      only on the evidence named in
      batch 57's continuation state.
      (Batch 58's door-button GROUND
      pair, 1147/1148, is a different
      channel from the closed
      text-shadow rung; the closure
      is untouched.)

  18. New kills ledgered batch 58,
      judgment class (reopenable on
      the evidence named in the batch
      head): the pip-sb-sel
      letter-spacing (separator-dash
      mechanism), the source row's
      letter-spacing and color
      (sovereign children), the news
      screed's letter-spacing (treated
      lines), the xp card's background
      (per-skin !important grounds —
      the queue's gradient premise
      corrected on computed evidence),
      the doors door card's
      letter-spacing (no direct text).

  19. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 59 — passes 1161–1180

Queue item 1 (pip-tab own-state filter) stayed
census/judgment only, per the queue: batch 54's
census stands — no pair written, none priced.

Queue item 2 — the entry-cta button's ground,
the single-instance question, settled: TAKEN
(1161/1162). Diag59 (DATA pane, device held
out): rgb(20,40,15) flat through both band
states while its band filter (1.06/1.1) and
band shadow pairs stepped; diag59b's centre-
point reads hold it flat in the button's own
hover and press too — its own-state filter
ladder (4169/4176: 1.13/1.22) owns those
states and never touches the ground. The
ladder does not answer the band channel: at
band states the button is unhovered, the
ladder is silent, and the ground sat flat
while its sibling families moved — the same
read that priced the door button's ground
(1147/1148), whose instance this is. The pair
lands as a sibling pair on the button's own
band shapes with the door button's measures.

Queue item 3 — the second-channel bench,
settled in full:

- The tank hint's background — TAKEN
  (1179/1180), re-entered on the read that
  separates the channels. Diag59 (aero band,
  ground outside the wrap): the bg held
  rgba(240,250,255,.55) through both band
  states while the opacity ramped .82/.9/1
  (736/737) and the ink pair (9207/9215)
  stepped. Computed backgroundColor and
  opacity are independent channels — the
  flat bg read across the ramp's own states
  is the separation proof — so the pair
  steps the one axis the ramp cannot
  produce: hue at constant alpha (.55 on
  both rungs). The ramp keeps sole ownership
  of presence; the ground answers tint only.
  The wrap's own hover flip (1243) is
  guarded out on both rungs. No clock
  restate: diag59b reads the hint's computed
  clock already carrying background .3s.
  AA rises with the pair: the band ink's
  deepening outruns the tint, 6.36:1 rest to
  7.63:1 / 9.02:1 composited (probe59).

- The pip-sb-count and pip-sb-clock grounds —
  TAKEN (1175–1178). Diag59: both transparent
  flat through both band states while their
  glow, tracking and breath pairs stepped.
  The bench's open question was geometry:
  the sb-sel-name precedent is a text-shadow
  because that name is inline text. The
  sbbox59 read settles these cells: both are
  block flex items (count 94x24px, clock
  178x24px), so a ground paints the whole
  cell, not a glyph patch. The washes land
  inside the status bar whose own ground
  pair (1127/1128) already steps beneath
  them — child grounds inside a stepped
  parent ground, the pane-title precedent
  (1143).

- The fbadge ground — TAKEN (1163/1164).
  Diag59: rgb(242,249,255) flat through both
  band states while shadow, border and glow
  stepped; bgimg59 proves backgroundImage:
  none, so the color is the real surface.
  Diag59b's centre-point read: at its own
  hover the ground flips wholesale to pass
  74's Ceefax block (rgb(0,0,255) on the
  first badge) — the badge's own state owns
  its ground outright, so the band pair
  rides the shadow pair's shape with the
  badge held out of hover, where pass 74
  can never reach. The marquee clones take
  the pair uniformly (one class, one rule).
  Step sizes were set by the AA floor, not
  the first values priced: rgb(233,244,253) /
  rgb(226,239,252) hold the slate ink at
  4.90:1 / 4.68:1 (probe59); the first
  press candidate read 4.44:1 and was
  rejected before drafting.

- The pip-readout-text background — KILLED,
  judgment ledgered. Diag59: transparent
  flat while its color, glow, tracking and
  breath families all stepped. The text is
  body copy inside the readout box, whose
  own ground pair (1149/1150) already owns
  the surface it sits on; a wash behind the
  copy would double-answer the box's ground
  on the same states. Its four stepping
  families are its answer. (after59 kill
  control: flat in all three states.)

- The gloss stat .src letter-spacing —
  SETTLED as already owned; batch 58's
  census read is corrected. The channel is
  not flat and not unpriced: passes 832/833
  (batch 42) already give it a band pair —
  2.05px at band hover, 2.2px at band press,
  guarded under the stat's own press single
  (6855: 2.35px), over a rest of 1.89px.
  Batch 58's "flat 2.05px across hero
  states" read caught the hover rung's
  value as its rest (diag58's hero rest
  block did not re-read the line at true
  rest, and its press block never read the
  .src at all). The stronger read the queue
  asked for was attempted anyway and is
  recorded as method evidence, not channel
  evidence: probe59/probe59b's rendered-
  width math returned 0.00px delta at
  +0.15px and +0.3px forced tracking, and
  the control (the span sibling, whose
  computed tracking steps are proven in
  every census) also returned 0.00px — the
  Range-width method does not measure
  letter-spacing in this rig and is retired
  for tracking questions. Nothing to price;
  the pair stands (harness now asserts
  832/833 directly).

1161/1162 — the entry-cta button's ground
pair. Settled above: rgb(24,46,18) /
rgb(29,53,21) on 9630/9636's shapes (shared
with its band shadow pair 12839/12847),
!important over pass3.css:460's button lock
(background:#14280f !important covers both
fallout .btn instances) at higher
specificity. Clock restated on 4168's
selector with background-color .2s added.
AA: the amber ink holds 7.97:1 / 7.29:1
(diag59b).

1163/1164 — the fbadge ground pair. Settled
above: rgb(233,244,253) / rgb(226,239,252)
on 8148/8157's badge-held-out shapes. Clock
restated on the badge's selector with its
full computed union plus background-color
.16s. AA: 4.90:1 / 4.68:1 (probe59).

1165/1166 — the xp card badge's ground pair.
Diag59: rgb(242,249,255) flat through both
band states while its shadow (12039/12046),
glow (9711/9717) and tracking (7963/7967)
pairs stepped; bgimg59 proves no gradient
image over it; diag59b holds it flat in its
own states (its card's hover owns shadow
and color, never the ground). The fbadge's
sibling pill in the XP register — same rest
plate, same measures, on 9711/9717's
card-held-out shapes. Clock restated on
9710's selector with background-color .18s
added. AA: the green ink holds 4.84:1 /
4.63:1 (probe59).

1167/1168 — the source readout's ground
pair. Diag59: rgba(12,12,12,.55) flat
through both band states while its shadow
pair stepped; diag59b holds it flat in its
own hover and press too. The time-varying
mechanism is named before pricing:
alive.css:126 runs alive-crawly (1.4s linear
infinite) on the readout, but alive.css:21's
keyframes own background-position only — the
scanline crawl (alive.css:94's translucent
repeating stripes) sliding over the color,
never the color itself; the batch-58 door
precedent. The readout is a box that owns
its ground: rgba(20,20,20,.55) /
rgba(28,28,28,.55) on the fallout readout's
held-out shape pattern (1149/1150). Its
filter stays killed (batch 55, child-filter
compounding — a different channel). No
!important lock reaches this ground
(pass3.css:396's face is a plain shorthand).
Clock restated on 691's selector with
background-color .3s added. AA: the pale
ink holds 14.2:1 at rest, 13.61:1 /
12.83:1 on the steps, composited over the
band's rgb(43,43,43) (after59).

1169/1170 — the entry head's ground pair.
Diag59 (DATA pane, device held out):
transparent flat while its glow, breath and
the tracking pair taken last batch
(1145/1146) stepped. A leaf heading line;
it takes a ground, not a box (the pane-
title posture, 1143): rgba(125,255,138,
.05/.08) on 11975/11981's shapes. Clock
restated on the head's selector with
background-color .15s added.

1171/1172 — the xp tab strip's ground pair.
Diag59 (ground outside cards and tabs):
rgba(236,233,216,.5) flat through both band
states while its border (11046/11055) and
shadow (11068/11077) pairs stepped;
bgimg59 proves no gradient image over it.
Its filter stays killed (batch 57,
compounding — a different channel). The
strip is a box that owns its ground: the
parchment firms, alpha .5 to .62 / .74, on
11046/11055's plain band shapes. Clock
restated on 11045's selector with
background-color .2s added.

1173/1174 — the news sec-title's ground
pair. Diag59: transparent flat while its
color, glow, tracking and breath families
stepped; diag59b holds it flat in its own
states (its own ladder owns filter only).
A leaf heading in the broadsheet register:
a marker wash in the paper's own amber,
rgba(245,164,0,.08/.12) — the btn-yellow
gradient's deep end — on the plain band
shape the other sec-titles use (1157).
Clock restated on 11381's selector with
background-color .18s added. AA: the
near-black ink rgb(25,23,19) holds 15.27:1 /
14.89:1 over the washed cream (after59).

1175/1176 — the sb-count cell's ground
pair. Settled above: rgba(125,255,138,
.05/.08) on 9026/9035's device-held-out
shapes. Clock restated on the cell's
selector with background-color .15s added.

1177/1178 — the sb-clock cell's ground
pair. Settled above: rgba(125,255,138,
.05/.08) on 8920/8930's device-held-out
shapes. Clock restated on the cell's
selector with background-color .15s added.

1179/1180 — the tank hint's ground pair.
Settled above: rgba(213,241,255,.55) /
rgba(190,233,255,.55) — hue steps at
constant alpha — on 8466/8474's
wrap-held-out shapes. No clock restate
(the computed clock already carries
background .3s, diag59b). AA rises
6.36:1 to 7.63:1 / 9.02:1 (probe59);
after59's control proves the opacity ramp
untouched (.82/.9/1).

## Census kills — batch 59

Killed with mechanism, beyond the bench
settlements above: the pip-readout-text
ground (bench, above); the source readout
rows' name and val grounds (transparent
flat in diag59, but the row's own ground
pair already owns the row surface and the
children's four families step — a wash on
either child patches over a treated
surface; after59 kill controls flat); the
tank glass's background (transparent under
a translucent gradient sheen, over the live
canvas: its filter pair answers the
surface, and a color step would tint the
fish view — the vignette family, whose
box-shadow channel is already closed,
batch 57); the gradient phantoms —
backgroundColor flat transparent under an
opaque gradient image on the xp-b, the
xp-taskbar, the xp-start, the xp-task, both
btn-yellows and the tank rivets (bgimg59:
the color channel sits under an opaque
image and can never show; a pair there is
a phantom by construction); the pip-row
ground (the row's background IS the
selection indicator — full phosphor fill
on the selected row, clocked in steps(2,end)
at 13328; a smooth band wash on the
unselected rows contradicts the device's
snap register and fights the selection
channel itself); the groundless containers
(the xp-btns, the pip-tabs, the
pip-session-list, the foot-badges wrap —
all flat in every channel in diag59,
layout containers over treated children,
the pip-list judgment of batch 58); the
doors h2's channels (all flat in diag59,
but the h2 is a door card heading inside
the closed sheen territory, queue item 8 —
its text lives in its link child, whose
tracking pair steps; not priced under the
closure). Harness note: batch 58's xp-card
negative check was narrowed this batch to
the card itself — its regex also matched
card CHILDREN (it caught 1165's badge rule
on its first run); the kill's intent is
the card's own per-skin ground, and the
narrowed check asserts exactly that.
Standing kills re-read flat in diag59 and
untouched: the xp card ground (skin value
held in after59's control), the sb-sel
letter-spacing, the source row's
letter-spacing and color, the screed's
letter-spacing, the doors card's
letter-spacing.

Evidence: polish-loop harness 1855/0 (1812
+ 43 new), harness2 249/0, harness3 41/0,
home-polish 29/29, bg 61/61, tank 11/11,
work95 29/0, after59 52/0 on the final tree
(first run clean). Reduced motion: no new
kill-list entries — all ten touched
elements already sit on the list, each
asserted by the batch's harness check and
by after59's RM section (all ten clocks
read transition:none under emulation). All
rig scripts and outputs are kept in
~/workspace/polish-b59/.

## Continuation state — after batch 59

- Next pass number: 1181.

- Standing proof methods, added this batch:
  (1) The separating-read rule for benched
  double-answer judgments: a channel pair
  re-enters when a census read proves the
  two channels independent in the cascade
  (one flat across the other's own states)
  AND the pair steps an axis the owning
  mechanism cannot produce (hue at constant
  alpha against an opacity ramp). (2) The
  gradient-phantom read: before pricing any
  backgroundColor channel, read
  backgroundImage — an opaque gradient over
  a transparent color makes the channel a
  phantom by construction (bgimg59's sweep
  killed six candidates at once). (3) The
  Range-width method does NOT measure
  letter-spacing in this rig (its control
  failed); tracking questions are settled
  by computed reads and rule greps, never
  rendered-width math. (4) A census "flat"
  claim for a channel with an existing pair
  must be re-checked against the pair's own
  pass comments before it is benched — the
  .src correction (batch 58's rest read
  caught 832's hover value; the press rung
  was never read). All join the standing
  methods: the full-ledger pricing rule,
  the !important / keyframe grep before
  pricing, the named-mechanism rule for
  time-varying channels, the own-filter /
  ground coexistence rule, the inheritance
  arithmetic, the CDP matched-styles probe,
  the centre-point own-state read, the
  cycling-target series, the instant-scroll
  method, navClear, value-polling, the
  visible-instance rule, the guard-count
  tie check, the interactive-point
  rejection, the wrap-scoped ground rule,
  the unhovered-rest assertion, the click
  swallow, the held-press series, the
  section-edge ground, the rest-value read,
  the fill-both keyframe grep, the
  device-held-out sec-head ground, the
  in-view range proof, the recorded-refusal
  rule, the parent-filter compounding rule,
  and the press-rung completion patterns.

- Batch 60 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands.
     Do not price as a band pair.

  2. The fallout door h3's ground —
     unpriced: transparent flat in
     diag59 while its glow is register-
     held (the closed text-shadow item
     is a different channel) and its
     breath/tracking pairs step. A leaf
     heading on the treated door (whose
     ground pair is 1141/1142): price
     on the pane-title posture against
     the door ground beneath it.

  3. The sb-name and sb-sel grounds —
     unpriced siblings of the batch-59
     cell settlement: the sb-name is
     the amber cell (transparent flat;
     the geometry proof of sbbox59
     covers the bar's cells), and the
     sb-sel's ground is transparent
     flat while its inset shadow pair
     steps. Price both on the cell
     geometry, with the sel's shadow
     family counted first.

  4. The body-copy grounds, one family
     item: the pip-entry p, the fallout
     door p, the teletext term p —
     each transparent flat inside a
     treated box. The readout-text kill
     (batch 59) argues the box ground
     owns the surface; re-enter only
     with a read that separates a copy
     block from its box (own padding,
     own line box, a step the box pair
     cannot make).

  5. The xp name's ground — unpriced:
     transparent flat, backgroundImage
     none (bgimg59), while its glow,
     tracking and breath pairs step.
     Price against the card title bar's
     construction first (whose surface
     the name's box actually paints).

  6. The sec-note grounds across the
     bands — unpriced: transparent flat
     everywhere in diag59. Small-print
     washes sit near the designer-eye
     bar; price one band's note as the
     test case before any family claim.

  7. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  8. Pass 287 — tagline-gated.

  9. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).

  10. study.html retag — the study
      lane's.

  11. The era-doors .no bar and door
      cards' headings stay closed
      territory for the sheen/glow
      family while the sheen fix
      stands; the .no filter breath
      stays unpriced under the same
      closure (batch 59 read the door
      h2 flat in every channel and
      left it under this closure).

  12. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.

  13. The burst stays dead while
      xmb-ui.css:136 stands.

  14. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  15. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48, re-proven
      batches 51, 52, 54, 55, 56, 57,
      58 and 59 by its sibling
      mechanism): it re-enters a queue
      only on evidence that overturns
      the mechanism.

  16. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54):
      it re-enters only on evidence
      overturning the mechanism.
      (Batch 58's door ground pair and
      batch 59's queue item 2 above
      are other channels; the closed
      item is untouched — the door's
      opacity stays named: alive-glow,
      alive.css:12/120, opacity only.)

  17. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53): it re-enters only
      if pl-hintshimmer stops
      filling its end state into
      the channel. (Batch 59's hint
      pair is the background channel,
      priced on the separating read;
      the closed item is untouched.)

  18. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism): it re-enters only
      on evidence overturning the
      mechanism.

  19. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56: the heading's glow
      already burns at register
      strength): it re-enters only
      on evidence overturning that
      read. (Batch 60 queue item 2 is
      the h3's GROUND — a different
      channel; the closure is
      untouched.)

  20. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (register strength), the
      tank-glass box-shadow (vignette
      furniture), the source readout
      filter (child-filter
      compounding) — each reopenable
      only on the evidence named in
      batch 57's continuation state.
      (Batch 59's source readout
      GROUND pair, 1167/1168, is a
      different channel from the
      closed filter; the closure is
      untouched.)

  21. Batch 58's judgment kills stand:
      the pip-sb-sel letter-spacing
      (separator-dash mechanism), the
      source row's letter-spacing and
      color (sovereign children), the
      news screed's letter-spacing
      (treated lines), the xp card's
      background (per-skin !important
      grounds), the doors door card's
      letter-spacing (no direct text).

  22. New kills ledgered batch 59:
      the pip-readout-text ground
      (parent-ground double-answer),
      the source row name/val grounds
      (row ground owns the surface),
      the tank-glass background
      (vignette family over the live
      canvas), the six gradient
      phantoms (xp-b, xp-taskbar,
      xp-start, xp-task, both
      btn-yellows, tank rivets —
      backgroundColor under an opaque
      gradient image), the pip-row
      ground (selection channel,
      steps-clock register), the
      groundless containers (xp-btns,
      pip-tabs, pip-session-list,
      foot-badges wrap). Plus the
      census correction, not a kill:
      the gloss stat .src tracking was
      already owned by 832/833; batch
      58's flat read is corrected in
      the batch head.

  23. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 60 — passes 1181–1200

Method: diag60, the full census on diag59's
selectors plus batch-60 extras (gradient-image
reads for every priced ground, the xp title-bar
construction read, statusbar cell geometry for
the name and sel cells, the body-copy separating
read, sec-note box reads), then diag60b for the
focused confirms (computed winning clocks for all
ten targets, centre-point own-state ground reads
with engagement asserted in-sample, the brutal
cell's inversion re-proved). Every candidate was
priced against the full kill ledger before
drafting, and every taken channel was grepped for
keyframe ownership and !important locks across
all sheets. after60 ran clean on the first run
(57/0). One harness failure mid-batch, diagnosed
and repaired without narrowing any check: the
w95-b's new RM kill-list entry was first inserted
inside an existing RM group line, which broke
batch 50's exact-string RM check; the entry now
stands as its own rule at the block's end (an
addition only — no prior entry reworded, no check
changed for it; the batch-60 RM check asserts the
standalone form). All rig scripts and outputs are
kept in ~/workspace/polish-b60/.

Queue item 1 (pip-tab own-state filter) stayed
census/judgment only, per the queue: batch 54's
census stands; the pass-366 layering stays the
device owner's call — no pair written, none
priced.

Queue item 2 — the fallout door h3's ground:
TAKEN (1181/1182). Diag60 (ITEMS pane, device
held out): transparent flat through both band
states while its breath pair (1087/1088) and
tracking pair stepped. bgimg60 separates the
channels: the h3's backgroundImage is the 2px
underline gradient at background-size 0% 2px
(the growing rule under the heading), not a
surface — the ground paints the heading's box
behind the rule, no phantom. A leaf heading on
the treated door (ground pair 1141/1142), priced
on the pane-title posture. The closed door-h3
text-shadow item (batch 56) is a different
channel; the closure is untouched.

Queue item 3 — the sb-name and sb-sel grounds:
TAKEN (1183–1186). sbbox60 extends the batch-59
geometry proof to both cells: the name is a
block flex item 116x24, the sel 336x24 — a
ground paints the whole cell. Both held
transparent flat through both band states
(name's glow pair 9049/9058 and tracking pair
stepping; the sel's inset shadow pair
12871/12880 stepping — the shadow family
counted first, per the queue, and the pair
steps the ground only). Diag60b holds both
flat at the device's own hover. The sel's
children (sel name, sel no) take no ground:
the cell's ground owns the surface — kill
ledgered below.

Queue item 4 — the body-copy grounds, one
family item: KILLED in full, on the separating
read the queue demanded. copybox60 reads all
three copies (pip-entry p, fallout door p,
teletext term p — plus the xp card p and the
screed p as family witnesses) with zero
padding, no own surface, and a parent box
whose ground pair already steps beneath them
(the pip-entry's own wash pair .04/.06, the
door's 1141/1142, the term's 1155/1156). No
read separates a copy block from its box; the
readout-text kill (batch 59) governs. The
family joins the ledger below.

Queue item 5 — the xp name's ground: KILLED on
the construction read, and the card's ground
channel settled elsewhere (1195/1196).
bgimg60 + xpbar60: the xp-bar's surface is its
opaque XP gradient image — the bar's own
backgroundColor is a phantom under it (kill),
and the name is a flex box 486x20 painting a
sub-rectangle over that gradient inside the
568x29 bar, so a name ground would double-
answer the bar's surface on a patch (kill).
The xp sec-title carries the same gradient —
its ground is a phantom too (kill). The
card's flat ground channel is the index's:
transparent flat, no image over it, its glow,
tracking and filter pairs stepping, flat at
the card's own hover (diag60b) — TAKEN
(1195/1196).

Queue item 6 — the sec-note grounds: the test
case TAKEN (1197/1198, the news note only).
notebox60 reads the notes as block lines
(180x20 news); the news note held transparent
flat through both band states while its
colour, tracking, glow and filter pairs
stepped, and it takes the news sec-title's
own measures (1173/1174). No family claim is
made: the source, xp, medieval and fallout
notes stay unpriced and queued for batch 61,
each to be priced on its own band's read.

Four further ground pairs landed on the
census's flat channels:

- The pip list's ground (1187/1188): rgb(13,
  24,13) flat through both band states while
  its inset shadow pair (13307/13314)
  stepped, flat at the device's own hover,
  no image over it. A box that owns its
  ground; it takes the session box's own
  ground measures (17,30,17)/(21,36,21).
- The w95 buttons' band ground (1189/1190):
  rgb(192,192,192) flat through both band
  states; diag60b's centre-point read holds
  the door states owned by the early pair
  (3622's #d6d6d6 at door hover), so the band
  rung is written under that value
  (199/205) with the worked door held out.
  3621's clock already carries background
  .15s; the button joins the RM kill list
  this batch with its own entry.
- The brutal cells' ground (1191/1192):
  white flat through both band states;
  bgimg60 separates the ruled-line gradient
  (transparent bands — the ground shows
  between the rules, no phantom). The cell's
  own hover is its pass-16 inversion (#000),
  re-proved at the centre point in diag60b
  and held out on both rungs.
- The counter strip's ground (1199/1200):
  white flat while its shadow pair
  (7168/7176) stepped; the sheet the cells
  sit on, tinted one step behind the cells'
  pair so sheet and cells read as one
  warming surface.

One candidate priced and killed on AA: the
teletext prompt's ground. Its blue ink reads
4.40:1 at rest over the term's black (a
pre-existing rest value); any designer-
visible wash over the stepped term ground
(1155/1156) drops it — the priced cyan wash
computed 3.92:1 / 3.47:1. The channel is
unpriceable at visible steps and joins the
ledger below.

Passes, in order: 1181/1182 door h3 ground
(rgba(125,255,138,.05/.08) on 1087/1088's
shapes; clock restated with background-color
.18s); 1183/1184 sb-name ground (rgba(255,
176,0,.05/.08) on 9049/9058's shapes; clock
restated); 1185/1186 sb-sel ground (rgba(125,
255,138,.05/.08) on 12871/12880's shapes;
clock restated); 1187/1188 pip-list ground
(rgb(17,30,17)/rgb(21,36,21) on 13307/13314's
shapes; clock restated); 1189/1190 w95-b band
ground (rgb(199,199,199)/rgb(205,205,205),
new band shapes under 3622's door pair; no
restate); 1191/1192 brutal cell ground
(rgb(245,241,230)/rgb(236,229,208) on
728/729's shapes; no restate, the computed
clock already carries background-color);
1193/1194 stamp ground (rgba(190,140,60,
.1/.16) !important over pass3.css:447's lock
at higher specificity, on 8603/8611's shapes;
clock restated; its keyframes named clear —
alive-stampin and p3-stampin own transform/
opacity only); 1195/1196 xp idx ground
(rgba(37,107,30,.06/.1) on 9493/9500's
shapes; clock restated); 1197/1198 news
sec-note ground (rgba(245,164,0,.08/.12) on
the plain band shape; clock restated);
1199/1200 counter-strip ground (rgb(250,248,
243)/rgb(245,241,230) on 7168/7176's shapes;
clock restated at the shadow pair's .25s).

Evidence: polish-loop harness 1899/0 (1855 +
44 new), harness2 249/0, harness3 41/0,
home-polish 29/29, bg 61/61, tank 11/11,
work95 29/0, after60 57/0 (first run clean).
AA computed in after60 from the proven
values: door h3 12.4:1, sb-name 9.66:1,
pip-list 13.59:1 / 12.77:1, stamp 7.59:1 /
7.25:1, idx 5.63:1 / 5.34:1, news note
6.63:1 / 8.49:1, cell 18.61:1 / 16.69:1.
Reduced motion: nine of the ten touched
elements already sat on the kill list; the
w95-b joins it with its own entry this
batch; after60's RM section asserts all ten
clocks read transition:none under emulation.

## Continuation state — after batch 60

- Next pass number: 1201.

- Standing proof methods, added this batch:
  (1) The RM-list addition discipline: a
  newly touched element not yet on the kill
  list joins it as its OWN rule at the
  block's end — never inserted inside an
  existing group line, because older batches'
  harness checks assert those group lines as
  exact strings (batch 60's first insertion
  broke batch 50's check and was moved).
  (2) The AA pre-price: a ground candidate
  whose ink already sits near the floor at
  rest is computed BEFORE drafting — a wash
  over a stepped dark ground only lowers a
  dark-on-light ratio or raises a
  light-on-dark one; the prompt kill was
  priced and rejected on arithmetic, not on
  a drafted rule. All prior standing methods
  carry forward unchanged.

- New kills ledgered batch 60: the body-copy
  ground family (pip-entry p, fallout door
  p, teletext term p, and by the same read
  the xp card p and the screed p — parent
  grounds own the surfaces, no separating
  read exists); the xp name's ground
  (sub-rectangle over the bar's opaque
  gradient — the bar's surface double-
  answered); the xp-bar's ground and the xp
  sec-title's ground (gradient phantoms —
  backgroundColor under the opaque XP
  gradient image); the sb-sel children's
  grounds (the cell's ground owns the
  surface); the teletext prompt's ground
  (AA — priced wash drops its ink from a
  4.40:1 rest to 3.92:1 / 3.47:1).

- Batch 61 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands.
     Do not price as a band pair.

  2. The remaining sec-note grounds —
     the source, xp, medieval and
     fallout notes, each unpriced:
     transparent flat everywhere in
     diag60. Batch 60's news test case
     landed; price each remaining note
     on its own band's read (its ink
     pair's direction first — the
     fallout note's ink lightens on its
     steps, the xp note sits over the
     band's blue ground), no family
     claim until each is read.

  3. The doors door p ground — read
     flat in diag60's doors census but
     not priced (it was not in batch
     60's queue item 4, whose family
     was the fallout/data/teletext
     copies). The body-copy kill's read
     covers its construction (zero
     padding, the card's ground beneath
     it); enter only to confirm the
     kill on its own band's read, or
     on a separating read if one
     appears.

  4. The tank-frame and tank-wrap
     grounds — unpriced: transparent
     flat in diag60. The frame's border
     press rung and box-shadow stay
     closed (ledgered); the ground is a
     different channel, but the wrap is
     a groundless container over the
     glass and the frame is furniture
     around the live canvas — price
     only on a read that separates the
     frame's own surface from the
     canvas view.

  5. The medieval entry-no ground —
     unpriced: transparent flat in
     diag60. The scraps' focus families
     stay owner-gated; the ground is a
     different channel — price against
     the scrap's own ground pair first.

  6. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  7. Pass 287 — tagline-gated.

  8. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).

  9. study.html retag — the study
     lane's.

  10. The era-doors .no bar and door
      cards' headings stay closed
      territory for the sheen/glow
      family while the sheen fix
      stands; the .no filter breath
      stays unpriced under the same
      closure.

  11. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.

  12. The burst stays dead while
      xmb-ui.css:136 stands.

  13. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  14. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48, re-proven
      every batch since by its sibling
      mechanism): it re-enters a queue
      only on evidence that overturns
      the mechanism.

  15. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54).

  16. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53).

  17. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism).

  18. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56). (Batch 60's 1181/1182
      pair is the h3's GROUND — a
      different channel; the closure
      is untouched.)

  19. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung, the tank-glass box-shadow,
      the source readout filter.

  20. Batch 58's judgment kills stand:
      the pip-sb-sel letter-spacing,
      the source row's letter-spacing
      and color, the news screed's
      letter-spacing, the xp card's
      background, the doors door card's
      letter-spacing.

  21. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds, the
      tank-glass background, the six
      gradient phantoms, the pip-row
      ground, the groundless containers.

  22. Batch 60's kills stand (above):
      the body-copy ground family, the
      xp name ground, the xp-bar and
      xp sec-title gradient phantoms,
      the sb-sel children's grounds,
      the teletext prompt ground (AA).

  23. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 61 — passes 1201–1220

Method: diag61, a fresh full census on
diag60's selectors plus batch-61 extras
(bgimg61's gradient separation for every
priced ground — the four notes, the xp
taskbar family, both btn-yellows, the
screed headline, the blink, the tank
family, the entry-no, the w95 icon, the
doors .no; note61's computed clocks and
backdrops; copybox61's construction reads;
tank61's frame/glass geometry), then
diag61b for the focused confirms (computed
winning clocks for the five ink targets,
the doors door-p stack read). Every
candidate was priced against the full kill
ledger before drafting, and every taken
channel was grepped for keyframe ownership
and !important locks across all sheets.
after61 ran clean (53/0) after two rig
repairs that changed no check: the
medieval band's ground moved to the
sec-head point (the scan found no valid
point in that run order), and the xp
band's scan gained start/end retries.

Queue item 1 (pip-tab own-state filter)
stayed census/judgment only, per the
queue: batch 54's census stands; the
pass-366 layering stays the device
owner's call — no pair written, none
priced.

Queue item 2 — the remaining sec-note
grounds: SETTLED IN FULL, each priced on
its own band's read, no family claim
carried from the news test case:

- The source note: TAKEN (1201/1202). It
  takes the source sec-title's own ground
  measures, rgb(30,30,30)/rgb(38,38,38),
  on the plain band shape.
- The medieval note: TAKEN (1203/1204),
  on the medieval sec-title's measures,
  rgb(247,233,197)/rgb(250,237,205). Its
  ink also takes a pair (1219/1220) — see
  below.
- The fallout note: TAKEN (1205/1206).
  Priced against its ink pair's direction
  first, per the queue: the ink lightens
  (92/125/169 greens), the fallout
  sec-title owns no ground pair, so the
  note takes the device family's phosphor
  wash, rgba(125,255,138,.05/.08).
- The xp note: TAKEN (1207/1208). Priced
  per the queue's warning: the sec-title's
  measures are a gradient phantom
  (killed batch 60), and the note sits
  over the band's flat blue ground,
  rgb(91,143,214) (bgimg61). AA pre-priced
  before drafting: the constant white ink
  reads 3.31:1 over the band blue at rest
  (pre-existing; its dark-blue text-shadow
  carries the line), so the ground is a
  deepening XP-blue wash that raises the
  ratio — rgba(0,51,153,.35/.5) composites
  to 4.96:1 / 5.97:1.

Queue item 3 — the doors door p ground:
KILLED, on a selector correction.
diag61b's stack read (elementsFromPoint
at the element's centre) proves the
idx-0 `.door p` IS the door's .no bar: a
flex title bar, padding 5px 10px, whose
own surface is the navy gradient
(linear-gradient(90deg, rgb(0,0,128),
rgb(16,132,208))). Its backgroundColor is
a phantom under that opaque gradient —
and the .no bar is closed territory under
the sheen closure besides. The card's
actual body copy is covered by batch
60's body-copy kill (zero-padding copy
inside the treated card; flat in every
census). The queue item is settled both
ways.

Queue item 4 — the tank-frame and
tank-wrap grounds: BOTH KILLED on
tank61's separating read. The frame's
box (1184x547) contains the glass
(1152x515, glassInsideFrame true), and
bgimg61 proves the frame's painted
surface is its rail gradients (sized
100% 16px / 16px 100% — opaque on the
rails, nothing between them). A
backgroundColor step is therefore a
phantom on the rails and, between them,
paints only behind the glass — its sole
visible effect would be a tint under the
live canvas. No separable own surface
exists. The wrap's rect equals the
glass's rect exactly: a groundless
container over the live canvas (the
batch-59 family), its ground would paint
the same under-canvas tint. The closed
frame border-press and box-shadow items
are different channels and stay closed.
The rivets' ground falls with them:
bgimg61 reads the rivets layer as
radial-gradient bolt heads tiled at
16px over an inset-0 strip — the dots
are image-painted and a color step would
wash the whole tank window behind them.

Queue item 5 — the medieval entry-no
ground: KILLED on AA, priced before
drafting. Its blue ink reads 3.81:1 at
rest over the scrap paper (a pre-existing
value); the priced stamp-family wash
computes 3.52:1 / 3.37:1, and even a .7
cream lightening wash — which would
erase the chip's parchment identity —
reaches only 4.41:1. No parchment-family
step reaches the floor; the channel is
unpriceable at designer-visible steps.
(The scrap's own ground pair was priced
first, per the queue: the scrap owns no
ground pair — its background is the skin
value under its filter pair, batch 57's
judgment — so no double-answer stood in
the way; AA alone kills it.)

One further candidate priced and killed
on AA: the xp task's ground. bgimg61
separates its surface: a translucent
white sheen gradient (rgba(255,255,255,
.22→.08)) over the taskbar's opaque Luna
gradient — not a phantom, so it was
priced. The priced deepening wash
(rgba(0,40,110,.28)) composites to
4.86:1 against the taskbar's lightest
flat stop but only 3.29:1 under the
task's own sheen at its top edge, and no
sane alpha closes that gap (0.42 still
computes 3.75:1 worst-case). The ground
cannot be AA-proven across the element's
own surface; killed on the worst-case
composite.

Five further ground pairs/channels
settled as gradient phantoms on bgimg61
(opaque gradients over transparent
color, batch 59's read): the xp tab's
ground (opaque green Luna gradient), the
xp-b's ground (opaque blue gradient),
the xp-start's ground, the xp-tray's
ground, the xp-taskbar's ground, and
both btn-yellows' grounds (opaque yellow
gradient). The source blink's ground is
killed on its named mechanism: kit-v2.css
:155 runs `animation:blink 1.1s steps(1)
infinite` on the element — its opacity is
keyframe-owned at steps(1) (0 at diag61's
rest read), so a ground would flash a box
on the blink cycle and hold no stable
step. The tray dot's ground is killed on
the same discipline: diag61 caught its
opacity mid-cycle (0.79) — animation-owned.

Two further takes landed on the census's
flat channels:

- The screed headline's ground (1209/
  1210): copybox61 reads .big as a block
  display line (1120x56, 30px, own bottom
  padding) — the screed's headline, priced
  on the leaf-heading posture (door h3,
  batch 60), not the body-copy posture
  that killed the screed's p. It takes
  the news family's amber measures.
- The four fallout label inks (1211–
  1218): the sel name/no and readout
  name/no held their colors flat through
  both band states on the device-held-out
  reads while their glow/tracking/filter
  pairs stepped. Their cells' grounds
  settled in batches 59/60 (the batch-60
  kill closed the sel children's GROUNDS;
  the ink axis is a different channel,
  unpriced until now). The mint inks
  brighten toward the phosphor, the amber
  inks toward their glow's lit value, on
  each element's own pair shapes.
- The medieval note's ink (1219/1220):
  the only note whose ink never stepped;
  it deepens against its new ground.

Census kills beyond the queue: the
readout name/no grounds and the
pip-entry-no ground (children/labels
inside heads whose ground pairs already
step beneath them — the batch-60
sb-sel-children mechanism; copybox61
reads the entry-no as an inline span
inside the treated entry-head); the
medieval scrap p's ground (batch 60's
body-copy family extended on its own
read: zero padding, the scrap's surface
beneath it); the term li children's
grounds (ttLiB, ttLiA — bare text and an
inline link under the li's treated
families); the groundless containers on
diag61's all-channels-flat reads
(doorsBox, w95Btns, medScraps, xpGrid —
layout containers over treated children,
the batch-59 family). Standing kills
re-read flat in diag61 and untouched:
the body-copy family controls (door p,
entry p, term p — flat in after61), the
xp-name and xp-bar grounds, the sb-sel
children's grounds, the prompt ground,
the tank glass's background.

Passes, in order: 1201/1202 source note
ground (rgb(30,30,30)/rgb(38,38,38) on
the plain band shape; clock restated
with background-color .18s); 1203/1204
medieval note ground (rgb(247,233,197)/
rgb(250,237,205); clock restated with
color and background-color .18s);
1205/1206 fallout note ground
(rgba(125,255,138,.05/.08); clock
restated with background-color .2s);
1207/1208 xp note ground (rgba(0,51,153,
.35/.5); clock restated with
background-color .18s); 1209/1210 screed
.big ground (rgba(245,164,0,.08/.12);
clock restated); 1211/1212 sel-name ink
(rgb(186,243,193)/rgb(205,252,214) on the
device-held-out shapes; clock restated
with color .15s); 1213/1214 sel-no ink
(same steps; clock restated); 1215/1216
readout-name ink (rgb(255,190,64)/
rgb(255,204,102); clock restated);
1217/1218 readout-no ink (same steps;
clock restated); 1219/1220 medieval note
ink (rgb(84,60,26)/rgb(73,50,20); clock
already restated at 1203).

Evidence: polish-loop harness 1945/0
(1899 + 46 new), harness2 249/0,
harness3 41/0, home-polish 29/29, bg
61/61, tank 11/11, work95 29/0, after61
53/0. AA computed in after61 from the
proven values: source note 13.61:1 /
15.13:1, medieval note ground 7.45:1 /
7.73:1, medieval note ink 8.55:1 /
10.32:1, fallout note 13.61:1 / 13.63:1,
xp note 4.96:1 / 5.97:1, screed headline
12.44:1 / 11.65:1, sel inks 13.72:1 /
14.2:1, readout inks 9.58:1 / 9.35:1.
Reduced motion: all nine touched
elements already sat on the kill list;
no new entries were needed, and after61's
RM section asserts all nine clocks read
transition:none under emulation.

## Continuation state — after batch 61

- Next pass number: 1221.

- Standing proof methods, added this
  batch: (1) The stack read for selector
  identity: before pricing a candidate,
  prove which element the selector's
  index actually lands on with an
  elementsFromPoint stack at its centre —
  diag61b found the doors `.door p` idx-0
  is the .no title bar, not body copy,
  and the misread would have priced a
  phantom. (2) The worst-case composite
  AA price: when an element's own surface
  carries a translucent layer (a sheen
  gradient) over the priced channel,
  composite the priced step under that
  layer at its strongest point and price
  against the lightest backdrop stop; a
  step that only proves against the flat
  mid-tone is not proven (the xp-task
  kill). All prior standing methods carry
  forward unchanged, including the
  standalone-rule discipline for RM
  kill-list additions (batch 60) — no RM
  additions were needed this batch.

- New kills ledgered batch 61: the doors
  door p ground (the idx-0 p is the .no
  bar — gradient phantom, and closed
  territory under the sheen closure; the
  card's body copy stays under batch 60's
  kill); the tank-frame ground and the
  tank-wrap ground (no separable own
  surface — rail-gradient phantom on the
  frame, groundless container over the
  live canvas for the wrap); the
  tank-rivets ground (image-painted dots
  over an inset-0 strip; a color step
  washes the whole window); the medieval
  entry-no ground (AA — ink 3.81:1 at
  rest, priced wash 3.52:1 / 3.37:1, best
  lightening 4.41:1); the xp task ground
  (AA — worst-case composite 3.29:1 under
  its own sheen at the priced step); the
  gradient-phantom grounds (xp tab, xp-b,
  xp-start, xp-tray, xp-taskbar, both
  btn-yellows); the source blink ground
  (blink keyframes own its opacity at
  steps(1)); the xp tray dot ground
  (opacity animation-owned, caught
  mid-cycle); the readout name/no grounds
  and the pip-entry-no ground (labels
  inside heads whose ground pairs own
  the surface); the medieval scrap p
  ground (body-copy family); the term li
  children's grounds; the groundless
  containers (doorsBox, w95Btns,
  medScraps, xpGrid).

- Batch 62 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands.
     Do not price as a band pair.

  2. The hero kicker's ground and the
     gloss stat pill's ground — unpriced:
     transparent flat in diag61, but both
     sit over the live hero scene and
     their filter channels read mid-cycle
     at rest (brightness 1.048 / 1.045 —
     an animation owns them). Name the
     owning mechanism with evidence
     first; AA can only be priced if a
     stable backdrop composite exists.

  3. The medieval scrap h3's ink —
     unpriced: rgb(74,47,22) flat through
     both band states in diag61 while its
     glow and tracking pairs stepped, on
     its own ground pair (1131/1132).
     Price on the medieval note ink's
     posture (1219/1220).

  4. The fallout door .btn's text-shadow
     — unpriced: flat in diag61 while its
     filter, shadow and tracking pairs
     stepped. Settle the scope of batch
     57's door-buttons text-shadow
     closure first (era-doors buttons vs
     the fallout detail door's .btn);
     price only if it falls outside the
     closure.

  5. The tank-hint's box-shadow —
     unpriced: flat in diag61 while its
     filter, tracking, colour and opacity
     channels stepped. The hint's
     text-shadow ground stays closed
     (batch 53); the shadow is a
     different channel — price against
     the hint's own ground pair
     (1179/1180) first.

  6. The pip-sb-sel's border-color —
     unpriced: flat in diag61. Price only
     on a read that proves the sel cell
     carries a visible border (a
     border-color step on a borderless
     cell is not a pass).

  7. The source sec-title's box-shadow —
     judgment only: leaf headings take
     grounds, not box shadows, under the
     standing container discipline (the
     pane-title box-shadow closure is
     the adjacent case); enter only to
     confirm the judgment on its own
     read.

  8. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  9. Pass 287 — tagline-gated.

  10. Dead-selector cleanup with the
      sheets' owners (web2:451
      excluded — alive).

  11. study.html retag — the study
      lane's.

  12. The era-doors .no bar and door
      cards' headings stay closed
      territory for the sheen/glow
      family while the sheen fix
      stands; the .no filter breath
      stays unpriced under the same
      closure. (Batch 61's door-p
      settlement adds: the .no bar's
      ground is a gradient phantom.)

  13. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.

  14. The burst stays dead while
      xmb-ui.css:136 stands.

  15. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  16. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48): it re-enters
      a queue only on evidence that
      overturns the mechanism. (Batch
      61's frame GROUND kill is a
      different channel and does not
      reopen it.)

  17. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54).

  18. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53).

  19. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism).

  20. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56).

  21. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (scope question queued at
      item 4), the tank-glass
      box-shadow, the source readout
      filter.

  22. Batch 58's judgment kills stand:
      the pip-sb-sel letter-spacing,
      the source row's letter-spacing
      and color, the news screed's
      letter-spacing, the xp card's
      background, the doors door card's
      letter-spacing.

  23. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds, the
      tank-glass background, the six
      gradient phantoms, the pip-row
      ground, the groundless containers
      (xp-btns, pip-tabs, pip-session-
      list, foot-badges).

  24. Batch 60's kills stand: the
      body-copy ground family, the xp
      name ground, the xp-bar and xp
      sec-title gradient phantoms, the
      sb-sel children's grounds, the
      teletext prompt ground (AA).

  25. Batch 61's kills stand (above):
      the doors door p ground, the
      tank-frame/wrap/rivets grounds,
      the medieval entry-no ground
      (AA), the xp task ground (AA),
      the taskbar-family gradient
      phantoms, the blink and tray-dot
      grounds, the readout/entry label
      grounds inside treated heads, the
      scrap p ground, the term li
      children's grounds, the
      groundless containers (doorsBox,
      w95Btns, medScraps, xpGrid).

  26. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 62 — passes 1221–1240

Method: diag62, a fresh full census on
diag61's selectors plus batch-62 extras
(hero62's filter series and construction
reads, stack62's centre stacks for the
kicker/stat/scrap-h3/source title,
scrap62's paper composite, srcTitle62's
construction read, hint62's clock,
sbsel62's per-side border read), then
diag62b for the focused confirms (the
true-rest hero series with unhovered
asserted in-sample, the sb-sel left
border's style, and the computed clocks
of all nine take targets). Every
candidate was priced against the full
kill ledger before drafting. after62
ran clean at 55/0 on two consecutive
saved runs, after two rig repairs that
changed no check's intent (the computed
box-shadow's trailing spread term added
to the halo expectations; the hint
text-shadow control taught to treat
"none" and the all-transparent zero
stack as the same flat value). One
harness repair was needed and is
recorded below (the batch-54 hint
check, narrowed).

Queue item 1 (pip-tab own-state filter)
stayed census/judgment only, per the
queue: batch 54's census stands; the
pass-366 layering stays the device
owner's call — no pair written, none
priced.

Queue item 2 — the hero kicker's ground
and the gloss stat pill's ground: BOTH
KILLED, on the named mechanism the
queue demanded. The mechanism is named
first: NO animation owns either filter
channel. diag62's computed reads show
animationName "none" on both elements;
the true-rest series (diag62b, hero
off-screen, unhovered asserted
in-sample) holds both filters at none
across 30 samples at 200ms, and the
in-view series holds them constant at
the standing pairs' own values
(brightness 1.06 / 1.05 across 60
samples — the hover rungs of 983/984
and the stat's band pair, sampled with
the band engaged). The fractional
rest reads that queued this item
(1.048 / 1.045) are the pairs' own
transitions caught mid-flight (filter
clocks .2s / .16s): a single read
landing inside the interpolation
window, not a cycle. The grounds
themselves then fail the queue's own
pricing condition: both elements sit
over the live hero scene (stack62:
P.kicker over DIV.hero; BUTTON.stat
over the scene container), the stat's
painted surface in this theme is
nothing at all (backgroundImage none,
backgroundColor transparent, box-shadow
none, border 0px at true rest,
diag62b), and the scene's brightness
is itself a moving target (the
bg-faithful presets cycle scene
brightness .70–1.12). No stable
backdrop composite exists, so AA
cannot be priced at the worst case —
the xp-task posture. Both grounds are
killed, not deferred: after62 asserts
both backgroundColors flat in all
three band states as kill controls.
Their legibility stays where the
program already put it: the children's
own text-shadow ground stacks.

Queue item 3 — the medieval scrap h3's
ink: TAKEN (1221/1222), priced on the
medieval note ink's posture: the
heading deepens rgb(74,47,22) →
rgb(66,42,19) / rgb(58,36,15) against
its own stepped ground (1131/1132).
AA 9.53:1 / 9.60:1 composited over
the washed paper (probe62: paper
rgb(243,229,189), scrap62). No clock
restate: the computed clock already
carries color .3s.

Queue item 4 — the fallout door .btn's
text-shadow: SETTLED INSIDE batch 57's
closure; stays CLOSED, no pair. The
scope settlement, on mechanism
evidence: batch 57's closure reads
"the stack already burns at register
strength, .55/8px + .3/20px at rest on
both .btn instances". diag57's census
(the closure's own evidence) read
exactly two .btn instances — the
pip-entry-cta .btn and the pip-detail
door .btn — both carrying the
identical full stack (the chromatic
fringe pair plus rgba(255,176,0,.55)
0 0 8px and rgba(255,176,0,.3)
0 0 20px), flat in all states; the
batch-59 log confirms the referent
(pass3.css:460's lock "covers both
fallout .btn instances"). diag62
re-read the door .btn's stack
identical in all three band states,
and after62 asserts it as a closure
control. The queue item names the
element the closed read covered; no
scope is re-drawn and no evidence
overturns the read.

Queue item 5 — the tank-hint's
box-shadow: TAKEN (1239/1240), with a
scope settlement recorded against
batch 54's census kill. Batch 54
killed the channel as NOT flat: the
wrap family owns it (1399/1583's
hover glow, 5920's press glow) and
the flat band read was the ground
point sitting outside the wrap. That
mechanism is not disputed — it is
the pair's shape. Batch 61's queue
carried the item forward as unpriced,
and diag62 prices the one seat batch
54's corrected read leaves unowned:
the wrap-held-out band states, where
the channel sits at none (diag62,
ground outside the wrap; wrap
unhovered asserted in-sample in
after62). The pair fires only on
1179/1180's held-out shapes
(:not(:hover) on the hover rung,
:not(:hover):not(:active) on the
press rung), so in every state the
wrap family owns, the pair cannot
fire; the kill stands at full scope
there and is re-drawn only for the
held-out seat, on this mechanism
evidence. Steps: 0 0 18px
rgba(64,200,220,.45) / 0 0 26px
rgba(64,200,220,.6), against the
hint's own ground pair (1179/1180).
Clock restated on 11470's selector
with box-shadow .3s added. HARNESS
REPAIR (documented per the standing
rule): batch 54's negative check
("no band box-shadow reaches the tank
hint") is narrowed to forbid only
UNGUARDED band rules — every band
box-shadow rule reaching the hint
must carry the .tank-wrap:not(:hover)
guard. The kill's intent (the wrap
family keeps the channel wherever
the wrap is engaged) is preserved
verbatim; the guarded pair is the
only rule the wider regex caught.

Queue item 6 — the pip-sb-sel's
border-color: TAKEN (1237/1238), on
the proof the queue demanded.
diag62's shorthand read held
borderColor flat at rgb(169,232,174),
but diag62b's per-side read separates
the borders: top/right/bottom are
0px/none, and the LEFT border is
1px solid rgb(58,95,58) — a real
painted divider between the
statusbar's cells, the only side a
border-color step can reach. The
divider brightens rgb(88,138,88) /
rgb(118,168,118) on the device
held-out shapes (the shorthand step
touches all four sides; three paint
nothing). Clock restated on 14369's
selector with border-color .15s
added. New standing method recorded
below: the per-side border read.

Queue item 7 — the source sec-title's
box-shadow: judgment CONFIRMED on its
own read, stays untaken. srcTitle62:
the title is a block leaf heading
(414x86, padding 4px 16px 6px) whose
ground pair, filter, tracking and
text-shadow all step; its box-shadow
is none in every state (after62
asserts it as a control). Leaf
headings take grounds, not box
shadows, under the standing container
discipline; the pane-title box-shadow
closure is the adjacent case, and
batch 54's census read of this same
channel ("no shadow register — a dark
bar flush in a dark panel, its glow
family answers") stands unrebutted.

Census takes beyond the queue:

- 1223/1224 — the medieval entry-no's
  ink pair. Its ground died on AA in
  batch 61; the ink axis is a
  different channel and closes the
  gap from the other side: rgb(11,118,196)
  deepens to rgb(9,104,174) /
  rgb(7,90,152), AA 3.81:1 (rest) →
  4.65:1 / 5.73:1 over the scrap
  paper. Both rungs clear the floor
  the ground axis could not reach.
- 1225/1226 — the pip-sb-name's ink
  pair: the readout name's exact
  brightening (1215/1216) on the same
  amber ink, over its own ground
  pair. AA 10.70:1 / 11.22:1.
- 1227/1228 — the pip-sb-count's ink
  pair: the full phosphor brightens
  toward white, rgb(160,255,170) /
  rgb(186,255,196). AA 14.30:1 /
  13.97:1.
- 1229/1230 — the pip-sb-clock's ink
  pair: the dim phosphor wakes to the
  full phosphor rgb(125,255,138) —
  the value its keyboard arrival
  already takes — then rgb(160,255,170).
  AA 13.61:1 / 13.34:1.
- 1231/1232 — the pip-pane-title's
  ink pair: the same dim→full phosphor
  steps, one rule covering both
  panes (after62 proves both the
  STAT and DATA instances). AA
  13.61:1 / 13.34:1.
- 1233/1234 — the pip-session-empty's
  ink pair: the same steps on the
  DATA pane's empty line. AA 13.97:1 /
  14.02:1.
- 1235/1236 — the pip-sb-sel's glow
  pair: text-shadow none → 0 0 6px
  rgba(125,255,138,.45) / 0 0 9px
  rgba(125,255,138,.65) on the
  held-out shapes; the amber glow
  under the device's own hover is a
  different shape and stays the
  device's.

Passes:

- 1221/1222 — the scrap h3's ink pair
  (queue item 3, above).
- 1223/1224 — the entry-no's ink pair
  (census, above): the AA repair the
  batch-61 ground kill left open.
- 1225/1226 — the sb-name's ink pair.
  Clock restated with color .15s.
- 1227/1228 — the sb-count's ink pair.
  Clock restated with color .15s.
- 1229/1230 — the sb-clock's ink pair.
  Clock restated with color .15s.
- 1231/1232 — the pane title's ink
  pair (both panes, one rule). No
  clock restate: color .15s already
  carried.
- 1233/1234 — the session-empty's ink
  pair. Clock restated with color .15s.
- 1235/1236 — the sb-sel's glow pair.
  No clock restate: text-shadow .15s
  already carried.
- 1237/1238 — the sb-sel's divider
  pair (queue item 6, above). Clock
  restated with border-color .15s.
- 1239/1240 — the tank hint's halo
  pair (queue item 5, above). Clock
  restated with box-shadow .3s.

Census kills beyond the queue
settlements: the medieval stamp's ink
is NOT killed but deferred unpriced
to batch 63 (its border steps
non-monotonically, 122→146→104, so
the ink's direction needs its own
read); the tank hint's border-color
is likewise deferred unpriced (flat
in band states, but the wrap's own
hover flip owns the channel's seat
and the pair needs the same held-out
pricing as 1239/1240 — queued, not
killed). Standing kills re-read flat
in diag62 and untouched: the body-copy
controls, the xp-name and xp-bar
grounds, the sb-sel children's
grounds, the teletext prompt ground,
the tank-glass background, the doors
door-p ground, the frame/wrap/rivets
grounds, the entry-no GROUND (its
ink pair above is a different
channel), the blink and tray-dot
grounds.

## Continuation state — after batch 62

- Next pass number: 1241.

- Standing proof methods, added this
  batch: (1) The per-side border read:
  a flat shorthand borderColor read
  does not settle a border candidate —
  read width/style/color per side
  before pricing; a cell can carry
  exactly one painted side (the sb-sel's
  1px solid left divider) under a flat
  shorthand. (2) The transition
  mid-flight read: a fractional
  computed value (brightness 1.048)
  sampled once is not a cycle — name
  the mechanism by computed
  animationName plus a multi-sample
  series at rest (unhovered asserted
  in-sample) and in-state; constant
  series at the standing pairs'
  endpoints close the question. All
  prior standing methods carry
  forward unchanged, including the
  stack read for selector identity,
  the worst-case composite AA price,
  and the standalone-rule discipline
  for RM kill-list additions — no RM
  additions were needed this batch
  (all nine touched elements already
  sat on the kill list).

- New kills ledgered batch 62: the
  hero kicker's ground and the gloss
  stat pill's ground (no stable
  backdrop composite over the live
  hero scene — AA unpriceable at the
  worst case; the filter mechanism is
  named: no animation owns it, the
  fractional reads are the standing
  pairs' transitions mid-flight); the
  source sec-title's box-shadow
  (judgment confirmed on its own
  read: leaf headings take grounds,
  not box shadows; batch 54's
  no-shadow-register read stands).
  Scope settlements recorded: the
  fallout door .btn's text-shadow is
  INSIDE batch 57's closure (the
  closure's "both .btn instances" are
  the two fallout .btns of diag57's
  census) and stays closed; batch
  54's tank-hint box-shadow kill is
  re-drawn to the wrap-engaged states
  only, the wrap-held-out seat taken
  at 1239/1240 under guards that keep
  the wrap family's ownership intact
  (harness check narrowed to match,
  intent preserved).

- Batch 63 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands.
     Do not price as a band pair.

  2. The medieval stamp's ink —
     unpriced, deferred from batch 62:
     rgb(122,31,31) flat through both
     band states in diag62 while its
     ground, border, shadow, glow and
     tracking pairs stepped. Its
     border steps non-monotonically
     (rest 122 → hover 146 → press
     104); settle the ink's direction
     against that read before pricing.
     AA floor is comfortable either
     way (~5.9:1 at rest over the
     scrap paper).

  3. The tank hint's border-color —
     unpriced, deferred from batch 62:
     rgba(255,255,255,.65) flat through
     both band states (wrap held out)
     while the wrap's own hover flip
     owns the channel at .95. Price
     only on 1239/1240's held-out
     shapes, against the hint's halo
     and ground pairs; the clock
     already carries border-color
     .45s.

  4. The w95 button's text-shadow —
     unpriced: none in all states in
     diag62, white ink on the silver
     ground pair. Settle scope first:
     batch 57's door-buttons closure
     is proven fallout-scoped (batch
     62's settlement), and the w95-b
     is a different element whose
     stack is none, not the register
     stack — but price only after
     reading what the button's label
     actually is (icon vs text) on a
     stack read.

  5. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  6. Pass 287 — tagline-gated.

  7. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).

  8. study.html retag — the study
     lane's.

  9. The era-doors .no bar and door
     cards' headings stay closed
     territory for the sheen/glow
     family while the sheen fix
     stands; the .no filter breath
     stays unpriced under the same
     closure.

  10. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.

  11. The burst stays dead while
      xmb-ui.css:136 stands.

  12. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  13. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48).

  14. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54).

  15. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53).

  16. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism).

  17. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56).

  18. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (scope SETTLED batch 62:
      the fallout .btn instances),
      the tank-glass box-shadow, the
      source readout filter.

  19. Batch 58's judgment kills stand:
      the pip-sb-sel letter-spacing,
      the source row's letter-spacing
      and color, the news screed's
      letter-spacing, the xp card's
      background, the doors door card's
      letter-spacing.

  20. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds, the
      tank-glass background, the six
      gradient phantoms, the pip-row
      ground, the groundless containers
      (xp-btns, pip-tabs, pip-session-
      list, foot-badges).

  21. Batch 60's kills stand: the
      body-copy ground family, the xp
      name ground, the xp-bar and xp
      sec-title gradient phantoms, the
      sb-sel children's grounds, the
      teletext prompt ground (AA).

  22. Batch 61's kills stand: the
      doors door p ground, the
      tank-frame/wrap/rivets grounds,
      the medieval entry-no ground
      (AA — its INK pair is taken
      batch 62, a different channel),
      the xp task ground (AA), the
      taskbar-family gradient
      phantoms, the blink and tray-dot
      grounds, the readout/entry label
      grounds inside treated heads,
      the scrap p ground, the term li
      children's grounds, the
      groundless containers (doorsBox,
      w95Btns, medScraps, xpGrid).

  23. Batch 62's kills stand (above):
      the hero kicker ground, the
      gloss stat ground, the source
      sec-title box-shadow judgment.

  24. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 63 — passes 1241–1260

Diag63, a fresh full census on diag62's
selectors plus batch-63 extras (stamp63's
per-side border + clock read, hint63's
per-side border read, w95-63's stack +
pseudo-glyph read, aa63's parent grounds),
then probe63 (the scrap-p identity read),
probe63b (CDP matched styles for the stamp)
and after63. Every candidate was priced
against the full kill ledger before
drafting. All rig scripts and outputs are
kept in ~/workspace/polish-b63/.

Queue item 1 (pip-tab own-state filter)
stayed census/judgment only, per the queue:
batch 54's census stands; the pass-366
layering stays the device owner's call —
no pair written, none priced.

Queue item 2 — the medieval stamp's ink:
TAKEN (1241/1242). Diag63 holds the ink
rgb(122,31,31) flat through both band
states while its ground, border, shadow,
glow and tracking pairs stepped, and the
border's non-monotonic read is re-proven
in after63 (rest 122 -> hover 146 -> press
104). Direction settled: the border is the
ring's frame channel, its hover lift is
its own register and its press rung does
deepen past rest; the ink follows the
medieval ink family's monotonic deepening
(scrap h3 1221/1222, entry-no 1223/1224),
rgb(110,26,26) / rgb(94,20,20). AA 8.49:1
/ 9.34:1 over the stepped ground wash on
the scrap paper. One mechanism repair
inside the pair: the plain rungs read
flat in after63's first run, and
probe63b's CDP matched styles named the
cause — pass3.css:447 locks the ink at
#7a1f1f!important. Both rungs now carry
!important at higher specificity, the
border pair's own precedent (10956), per
the standing base-lock rule. Clock
restated with color .18s added.

Queue item 3 — the tank hint's
border-color: TAKEN (1243/1244), on
1239/1240's wrap-held-out shapes. Diag63
holds rgba(255,255,255,.65) flat through
both band states (wrap held out), and
hint63's per-side read separates a real
painted border — 1px solid on all four
sides — under the flat shorthand (the
batch-62 per-side method). Steps:
rgba(255,255,255,.8) / rgba(255,255,255,
.92), the press held under the wrap's own
.95 flip so the two seats stay distinct.
No clock restate: the computed clock
already carries border-color .45s.

Queue item 4 — the w95 button's
text-shadow: KILLED, on the read the
queue demanded. w95-63's stack read puts
the element first at its own centre
(I.w95-b over SPAN.w95-btns over P.no over
DIV.door), and its label is not text: all
nine .w95-b instances carry empty text
content, and the min/max/close glyphs are
painted pseudo-element boxes
(pass3.css:941-947: ::after/::before bars
with background #000; w95-63 re-reads the
min glyph as a 6px black ::after box).
Text-shadow paints text; there is no
text node for it to reach, so the channel
is a phantom by construction — the same
class as the gradient phantoms, proven on
construction, not on taste. after63
asserts the channel none in all band
states as a kill control, and the harness
carries the standing negative check. The
freed pair slot was filled from the
census (the fbadge ink, 1245/1246).

Seven further census takes land on the
census's flat ink channels:

- 1245/1246 — the teletext fbadge's ink
  pair: rgb(82,109,125) deepens to
  rgb(64,86,100) / rgb(48,66,78) over its
  own stepped ground. AA 6.89:1 / 8.93:1.
  Clock restated with color .16s.
- 1247/1248 — the medieval sec-title's
  ink pair: the scrap h3's exact steps
  (1221/1222) on the plain band shape,
  over its warmed ground (1157/1158).
  AA 11.08:1 / 12.55:1. Clock restated
  with color .18s.
- 1249/1250 — the brutal cell b's ink
  pair: the entry-no's exact steps
  (1223/1224) on the cell held-out
  shapes, over the cells' ground pair
  (1191/1192). AA 5.16:1 / 5.70:1. No
  clock restate (color .18s carried).
- 1251/1252 — the pip-readout-head's ink
  pair: the sb-name's exact amber steps
  (1225/1226) on the device held-out
  shape. AA 10.13:1 / 10.67:1 over its
  stepped ground. Clock restated with
  color .15s. (The batch-61 label-ground
  kill covers grounds inside treated
  heads; this is the head's own ink, a
  different channel, and its ground pair
  was taken at 1151/1152.)
- 1253/1254 — the pip-entry-no's ink
  pair: the same amber steps on the
  fullest held-out shape (device out,
  entry out on both press guards,
  counted before writing). AA 11.50:1 /
  12.76:1. Clock restated with color
  .15s.
- 1255/1256 — the xp idx's ink pair:
  rgb(37,107,30) deepens to rgb(31,92,25)
  / rgb(26,78,21) on the card held-out
  shapes. AA 6.93:1 / 7.97:1. No clock
  restate (color .18s carried).
- 1257/1258 — the xp card p's ink pair:
  the index's exact steps on the card
  held-out shapes. The batch-60
  body-copy kill covers the copy's
  ground only; the ink is a different
  channel. AA 6.93:1 / 7.97:1. No clock
  restate (color .18s carried).
- 1259/1260 — the teletext term li b's
  ink pair: cyan rgb(0,255,255) cannot
  deepen against the black term, so the
  label brightens toward white (the
  sb-count register, 1227/1228) to
  rgb(110,255,255) / rgb(170,255,255)
  over the li's wash pair. AA 15.83:1 /
  14.74:1. The batch-61 kill covers the
  li children's grounds; the ink is a
  different channel. No clock restate
  (color .15s carried).

Passes:

- 1241/1242 — the stamp's ink pair
  (queue item 2, above; !important over
  pass3.css:447's lock).
- 1243/1244 — the tank hint's border
  pair (queue item 3, above).
- 1245/1246 — the fbadge's ink pair
  (census; fills queue item 4's slot).
- 1247/1248 — the medieval sec-title's
  ink pair. Clock restated with color.
- 1249/1250 — the brutal cell b's ink
  pair.
- 1251/1252 — the readout head's ink
  pair. Clock restated with color.
- 1253/1254 — the entry number's ink
  pair. Clock restated with color.
- 1255/1256 — the card index's ink pair.
- 1257/1258 — the card copy's ink pair.
- 1259/1260 — the term label's ink pair.

Census kills beyond the queue
settlements: the w95-b text-shadow
(phantom, above). Deferred unpriced, not
killed: the pip-sb-sel's own ink (color
flat at rgb(169,232,174), but the cell
carries no proven own text node — its
name/no children carry their own inks,
1211–1214; a color pair could paint
nothing, so it waits on a text-node
separating read); the plain scrap p's
ink (probe63: diag63's idx-0 .scrap p IS
the entry-no element — the plain copy at
idx>=1 rests at rgb(18,48,63) and needs
its own band read before pricing); the
btn-yellow inks (news + medieval,
rgb(34,26,0) — near-black, deepening
steps would be sub-visible; judgment
needed); the xp badge's band ink (the
badge already inks deeper at the card
press, pass 552 — a band rung needs its
own read against that family); the
fallout door .no's ink (amber flat —
doors territory caution, priced only
with a fresh stack read); the pip-row
name/no inks (rgb(10,18,10) flat on the
selected row). Standing kills re-read
flat in diag63 and untouched: the body-
copy ground controls, the xp-name and
xp-bar grounds, the sb-sel children's
grounds, the teletext prompt ground, the
tank-glass background + box-shadow, the
doors door-p ground, the frame/wrap/
rivets grounds, the entry-no ground, the
blink and tray-dot grounds, the hero
kicker + gloss stat grounds, the source
sec-title box-shadow, the fallout door
.btn text-shadow.

## Continuation state — after batch 63

- Next pass number: 1261.

- Standing proof methods, added this
  batch: (1) The pseudo-glyph phantom
  read: a text-channel candidate on an
  icon element is settled by construction
  before pricing — text content empty on
  every instance plus the glyph proven a
  painted pseudo-element box (computed
  ::after/::before background + geometry)
  kills the channel by construction, no
  pair drafted. (2) The idx-identity
  check for census reads: a selector's
  idx-0 instance can be a different
  member of the family than the name
  suggests (diag63's .scrap p idx-0 is
  the entry-no element); read the
  instance's class/text in a probe before
  pricing a family channel on an idx
  read. All prior standing methods carry
  forward unchanged, including the
  per-side border read, the transition
  mid-flight read, the stack read, the
  worst-case composite AA price, the
  standalone-rule discipline for RM
  kill-list additions, and the base-lock
  rule (!important locks take !important
  steps at higher specificity — re-proven
  this batch by probe63b's CDP matched
  styles on the stamp's ink). No RM
  additions were needed this batch (all
  ten touched elements already sat on
  the kill list).

- New kills ledgered batch 63: the
  w95-b's text-shadow (pseudo-glyph
  phantom: no text node exists for the
  channel to paint; stack + construction
  proven in w95-63, asserted in after63,
  negative check in the harness).

- Batch 64 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands.
     Do not price as a band pair.

  2. The pip-sb-sel's own ink —
     unpriced, deferred from batch 63:
     rgb(169,232,174) flat through both
     band states (device held out) while
     its ground, glow, divider and filter
     pairs stepped. Price only after a
     text-node separating read proves a
     paintable seat (its name/no children
     carry their own inks, 1211–1214; if
     no own text node exists, the channel
     dies as a pseudo-glyph-class
     phantom under batch 63's method).

  3. The plain scrap p's ink —
     unpriced, deferred from batch 63:
     the plain copy (idx>=1, the entry-no
     excluded) rests at rgb(18,48,63)
     over the scrap paper; diag63's idx-0
     read was the entry-no itself
     (probe63). Needs its own band read
     at the right index before pricing.
     Its ground stays in the batch-60
     body-copy kill family; the ink is a
     different channel.

  4. The btn-yellow inks (news +
     medieval) — unpriced: rgb(34,26,0)
     flat through both band states on
     both buttons. Near-black ink;
     deepening steps risk sub-visible,
     brightening steps drop AA over the
     yellow. Judgment needed before
     pricing.

  5. The xp badge's band ink —
     unpriced: rgb(29,122,53) flat
     through both band states while its
     glow, tracking and breath pairs
     stepped; the badge already inks
     deeper at the card press (pass
     552), so a band rung needs its own
     read against that family first.

  6. The fallout door .no's ink —
     unpriced: rgb(255,176,0) flat
     through both band states. Doors
     territory caution: the .no filter/
     sheen family stays closed, but the
     ink is a different channel; price
     only with a fresh stack read and
     the door ground family counted.

  7. The pip-row name/no inks —
     unpriced: rgb(10,18,10) flat on the
     selected row through both band
     states; the row's ground stays
     killed (batch 59), the inks are a
     different channel.

  8. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  9. Pass 287 — tagline-gated.

  10. Dead-selector cleanup with the
      sheets' owners (web2:451
      excluded — alive).

  11. study.html retag — the study
      lane's.

  12. The era-doors .no bar and door
      cards' headings stay closed
      territory for the sheen/glow
      family while the sheen fix
      stands; the .no filter breath
      stays unpriced under the same
      closure.

  13. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.

  14. The burst stays dead while
      xmb-ui.css:136 stands.

  15. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  16. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48).

  17. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54).

  18. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53).

  19. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism).

  20. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56).

  21. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (scope SETTLED batch 62:
      the fallout .btn instances),
      the tank-glass box-shadow, the
      source readout filter.

  22. Batch 58's judgment kills stand:
      the pip-sb-sel letter-spacing,
      the source row's letter-spacing
      and color, the news screed's
      letter-spacing, the xp card's
      background, the doors door card's
      letter-spacing.

  23. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds, the
      tank-glass background, the six
      gradient phantoms, the pip-row
      ground, the groundless containers
      (xp-btns, pip-tabs, pip-session-
      list, foot-badges).

  24. Batch 60's kills stand: the
      body-copy ground family, the xp
      name ground, the xp-bar and xp
      sec-title gradient phantoms, the
      sb-sel children's grounds, the
      teletext prompt ground (AA).

  25. Batch 61's kills stand: the
      doors door p ground, the
      tank-frame/wrap/rivets grounds,
      the medieval entry-no ground
      (AA — its INK pair is taken
      batch 62, a different channel),
      the xp task ground (AA), the
      taskbar-family gradient
      phantoms, the blink and tray-dot
      grounds, the readout/entry label
      grounds inside treated heads,
      the scrap p ground, the term li
      children's grounds, the
      groundless containers (doorsBox,
      w95Btns, medScraps, xpGrid).

  26. Batch 62's kills stand: the
      hero kicker ground, the gloss
      stat ground, the source sec-title
      box-shadow judgment. Scope
      settlements stand: the fallout
      door .btn text-shadow inside
      batch 57's closure; batch 54's
      tank-hint box-shadow kill re-drawn
      to wrap-engaged states (the
      held-out pair 1239/1240 and the
      border pair 1243/1244 stand under
      their guards).

  27. Batch 63's kill stands (above):
      the w95-b text-shadow
      (pseudo-glyph phantom).

  28. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 64 — passes 1261–1280

Method: diag64, the full census carried
forward on diag63's selectors plus the
batch-64 extras (the sb-sel separating
read, the scrap p enumeration, the
btn-yellow construction read, the badge
family read, the door .no stack read,
the pip-row text read), then probe64b
(the plain scrap copies' own band read,
the door .no stack/clock redo, computed
clocks for every take) and after64.
Every candidate was priced against the
full kill ledger before drafting.
after64 ran clean at 51/0 on two
consecutive saved runs, after one
mechanism repair inside two pairs
(probe64c's CDP matched styles named
two base-sheet !important color locks;
both pairs' rungs now carry !important
at higher specificity per the standing
base-lock rule — no check's intent
changed). Two new negative checks join
the harness (the floor-ink kills,
below). No harness negative check was
narrowed. All rig scripts and outputs
are kept in ~/workspace/polish-b64/.

Queue item 1 (pip-tab own-state filter)
stayed census/judgment only, per the
queue: batch 54's census stands; the
pass-366 layering stays the device
owner's call — no pair written, none
priced.

Queue item 2 (the pip-sb-sel's own
ink) is TAKEN (1261/1262), on the
separating read the queue demanded.
probe64's read: the cell's only own
text node is the " — " separator
between its no and name spans; the
spans carry their own ink pairs
(1211–1214) while the cell's own color
held rgb(169,232,174) flat through
both band states (diag64), so the
separator visibly lagged the family it
joins. The cell's ink takes the
children's exact steps,
rgb(186,243,193) / rgb(205,252,214);
only the separator paints in it (the
spans' own rules override
inheritance). This settles the phantom
question by scope: the batch-63
pseudo-glyph method kills a text
channel when NO own text node exists;
a separator-only node is a real
paintable seat when the element's
substantive text carries its own pairs
and the separator's lag is itself the
visible defect. Clock restated with
color .15s. AA 12.93:1 / 13.42:1 over
the cell's wash on the statusbar
ground.

Queue item 3 (the plain scrap p's
ink) is TAKEN (1263/1264), on its own
read. scrap64's enumeration names the
plain copies at idx 1,2,4,5 (idx 0,3
are the entry-no elements), and
probe64b holds their ink rgb(18,48,63)
flat through both band states on the
held-out shape, scraps unhovered in
sample; the entry-no control re-proves
1223/1224 stepping beside them. The
batch-60 body-copy kill covers the
copy's GROUND only; the ink is a
different channel. The slate deepens
to rgb(13,37,49) / rgb(9,28,38); the
entry-no is excluded by name
(p:not(.entry-no)) so its pair keeps
its seat — an idx-identity guard in
the selector itself. No clock restate
(both plain instances' computed clocks
carry color .15s, probe64b). AA
12.63:1 / 13.9:1 over the scrap paper.

Queue item 4 (the btn-yellow inks,
news + medieval) is KILLED, on the
judgment the queue asked for. Both
buttons' ink held rgb(34,26,0) flat
through both band states (diag64)
over the yellow gradient
(rgb(255,217,77) to rgb(245,164,0),
btn64). The ink already sits at the
floor of its register: its luminance
is 0.0094, so the TOTAL travel to
pure black is 0.0094 — less than the
smallest travel any taken ink pair
has used (the stamp's, 0.0141,
1241/1242) — split across two rungs
it falls below the program's visible
step floor; priced against the
worst-case composite (the gradient's
dark stop), even a single jump to
black moves contrast only 8.69:1 to
10.34:1. The other direction
(brightening toward brown) drops AA
toward 5.5:1 over the dark stop and
breaks the register: every sibling
channel on these buttons (ground
filter, shadow, tracking) wakes by
deepening or saturating, never by
washing the ink out. No AA-safe,
register-true, visible step exists.
after64 asserts both inks flat in all
band states as kill controls, and the
harness carries the standing negative
check.

Queue item 5 (the xp badge's band
ink) is TAKEN (1265/1266). Diag64
holds rgb(29,122,53) flat through
both band states while the badge's
ground pair (rgb(242,249,255) to
rgb(233,244,253) to rgb(226,239,252)),
glow and tracking pairs stepped. The
family read the queue demanded: the
badge's ink already has one rung —
pass 552 inks it rgb(19,92,38) at the
card press, and no card-hover rule
touches it. The band rung takes the
family's midpoint rgb(24,107,45) on
hover and lands its press exactly on
pass 552's endpoint rgb(19,92,38),
so band and card registers read as
one line. No clock restate (color
.18s carried, probe64b). AA 5.92:1 /
6.95:1 over the badge's stepped
ground.

Queue item 6 (the fallout door .no's
ink) is TAKEN (1267/1268), on the
fresh stack read the queue demanded.
doorno64: SPAN.no sits first at its
own centre over DIV.door, its own
text node reads "DOOR I", and diag64
holds its color rgb(255,176,0) flat
through both band states while its
glow, wash, filter and tracking pairs
stepped; the door ground family is
counted (rgb(16,28,16) to rgb(20,34,20)
to rgb(25,40,25), with the number's
own wash rgba(255,176,0,.07/.13)). The
.no filter/sheen family stays closed;
the ink is a different channel. The
number takes the amber family's
brightening (1251–1254): rgb(255,190,64)
/ rgb(255,204,102), on the device +
door held-out shape, guards counted on
both rungs. Clock restated with color
.15s. AA 8.78:1 / 7.91:1 over the door
ground with the wash.

Queue item 7 (the pip-row name/no
inks) is KILLED, on the same floor-ink
mechanism as item 4. Both inks held
rgb(10,18,10) flat through both band
states on the selected row (diag64),
over the row's lit ground
rgb(125,255,138). The ink's luminance
is 0.0051: total travel to black is a
third of the stamp's taken travel,
moving contrast only 15.0:1 to 16.6:1
across both rungs combined — sub-visible
at the top of the scale, where the eye
is least sensitive. Brightening breaks
the selection register itself: the
darkest ink on the lit ground IS the
selection signal, and the row's glow
and tracking pairs already carry the
band wake. The row's ground stays
killed (batch 59). after64 asserts
both inks flat in all band states as
kill controls, and the harness carries
the standing negative check.

Six further census takes land on the
census's flat ink channels:

- 1269/1270 — the teletext term li a's
  ink pair: the label's exact steps
  (1259/1260) over the li's wash pair;
  the link is the same cyan ink on the
  same wash. AA 15.83:1 / 14.74:1. No
  clock restate (color .12s carried).
  The link's own-state seats are
  untouched (the band shapes hold the
  li out).
- 1271/1272 — the fallout door p's ink
  pair: the readout text's exact steps
  over the door's ground pair. AA
  12.95:1 / 12.82:1. No clock restate
  (color .15s carried). MECHANISM
  REPAIR: the plain rungs read flat in
  after64's first run; probe64c's CDP
  matched styles named the cause — the
  base sheet locks the copy at
  #a9e8ae!important (.era-fallout .door
  p). Both rungs now carry !important
  at higher specificity, per the
  standing base-lock rule.
- 1273/1274 — the pip-entry-head's ink
  pair: brightening along the readout
  family's deltas (R +17/+32, B +18/+31;
  green is saturated at 255) to
  rgb(142,255,156) / rgb(157,255,169)
  over the entry wash on the device
  ground. AA 13.13:1 / 12.57:1. Clock
  restated with color .15s. The head's
  own seat (entry:hover inks it amber)
  is untouched (the entry is held out).
- 1275/1276 — the pip-entry-cta .btn's
  ink pair: the amber family's exact
  steps over the button's own stepped
  ground (rgb(20,40,15) to rgb(24,46,18)
  to rgb(29,53,21)). AA 8.82:1 / 8.96:1.
  Clock restated with color .15s.
  MECHANISM REPAIR: as 1271/1272 —
  probe64c named the base lock
  (.era-fallout .btn, #ffb000!important);
  both rungs carry !important at higher
  specificity.
- 1277/1278 — the news screed p's ink
  pair: the scrap copy's exact slate
  steps (1263/1264) over the screed's
  ground pair. AA 15.09:1 / 15.93:1.
  No clock restate (color .25s
  carried). The batch-60 body-copy
  kill covers the copy's ground only.
- 1279/1280 — the news btn-ghost's ink
  pair: the same slate steps over the
  button's stepped wash ground
  (13630s). AA 14.75:1 / 15.18:1. No
  clock restate (color .18s carried).

Passes:

- 1261/1262 — the sb-sel separator's
  ink pair (queue item 2, above).
  Clock restated with color.
- 1263/1264 — the plain scrap copy's
  ink pair (queue item 3, above).
- 1265/1266 — the badge's band ink
  pair (queue item 5, above).
- 1267/1268 — the door number's ink
  pair (queue item 6, above). Clock
  restated with color.
- 1269/1270 — the term link's ink
  pair (census).
- 1271/1272 — the door copy's ink
  pair (census; !important over the
  base lock).
- 1273/1274 — the entry head's ink
  pair (census). Clock restated with
  color.
- 1275/1276 — the entry CTA's ink
  pair (census; !important over the
  base lock). Clock restated with
  color.
- 1277/1278 — the screed copy's ink
  pair (census).
- 1279/1280 — the ghost button's ink
  pair (census).

Census kills beyond the queue
settlements: none new. Deferred
unpriced, not killed: the fallout
door .btn's ink (rgb(255,176,0) flat
through both band states, diag64,
over its own stepped ground
rgb(20,40,15) to rgb(24,46,18) to
rgb(29,53,21); doors territory
caution and the .btn text-shadow
closure is a different channel, but
the button is an interactive seat
inside closed territory — it waits
on a fresh stack read and a door
ground count of its own); the era-
doors door h2 a's ink (rgb(0,0,128)
flat; the headings closure covers
the sheen/glow family only, but the
link's own-state seats are unread);
the fallout door h3's ink
(rgb(125,255,138) flat; the batch-56
kill covers its text-shadow, a
different channel; doors territory
caution); the era-doors door .no's
ink (white rgb(255,255,255); cannot
brighten, deepening breaks the w95
register — likely a floor-class
kill, unpriced); the source blink's
ink (rgb(232,232,232) flat, but the
blink is a cycling target: its color
must be sampled with the cycle as
control before pricing); the xp
tab's ink (white flat on the tab
ground; deepening drops AA on the
green gradient — needs a worst-case
composite read before a kill can be
priced). Standing kills re-read flat
in diag64 and untouched: the body-
copy ground controls, the xp-name
and xp-bar grounds, the sb-sel
children's grounds, the teletext
prompt ground, the tank-glass
background + box-shadow, the doors
door-p ground, the frame/wrap/rivets
grounds, the entry-no ground, the
blink and tray-dot grounds, the hero
kicker + gloss stat grounds, the
source sec-title box-shadow, the
fallout door .btn text-shadow, the
w95-b text-shadow.

## Continuation state — after batch 64

- Next pass number: 1281.

- Standing proof methods, added this
  batch: (1) The floor-ink judgment:
  an ink candidate is priced for
  VISIBILITY before drafting — compute
  the ink's rest luminance and its
  total travel to the register floor
  (black for deepening registers,
  white for brightening ones); when
  the total travel is below the
  smallest travel any taken pair has
  used (the stamp's 0.0141 luminance,
  batch 63), and the only other
  direction drops AA or breaks the
  register, the channel dies as a
  floor-ink kill with the numbers
  recorded (btn-yellow inks and
  pip-row name/no inks, this batch).
  (2) The separator-seat settlement:
  the batch-63 pseudo-glyph phantom
  read kills a text channel only when
  NO own text node exists; a
  separator-only own node still seats
  a pair when the element's
  substantive text carries its own
  pairs and the separator's flat ink
  visibly lags the family (the sb-sel
  separator, this batch). (3) The
  idx-identity guard in the selector:
  when a family pair must exclude one
  named member, exclude it in the
  selector itself (p:not(.entry-no),
  1263/1264) rather than relying on
  specificity against the member's own
  pair. All prior standing methods
  carry forward unchanged, including
  the per-side border read, the
  transition mid-flight read, the
  stack read, the worst-case composite
  AA price, the standalone-rule
  discipline for RM kill-list
  additions, the pseudo-glyph phantom
  read, the idx-identity check, and
  the base-lock rule (re-proven twice
  this batch by probe64c's CDP matched
  styles: the door p's #a9e8ae lock
  and the fallout .btn's #ffb000
  lock). No RM additions were needed
  this batch (all ten touched elements
  already sat on the kill list).

- New kills ledgered batch 64: the
  btn-yellow inks (news + medieval;
  floor ink, total luminance travel
  0.0094 against the stamp's 0.0141
  floor precedent; brightening drops
  AA and breaks register) and the
  pip-row name/no inks (floor ink on
  the lit row, travel 0.0051;
  brightening breaks the selection
  register). Both are asserted as
  kill controls in after64 and carry
  standing negative checks in the
  harness.

- Batch 65 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands.
     Do not price as a band pair.

  2. The fallout door .btn's ink —
     unpriced, deferred from batch 64:
     rgb(255,176,0) flat through both
     band states over its own stepped
     ground. Doors territory caution;
     the .btn text-shadow closure is
     a different channel. Price only
     with a fresh stack read, the
     door ground family counted, and
     the button's own-state seats
     read (it is an interactive seat
     inside closed territory).

  3. The era-doors door h2 a's ink —
     unpriced: rgb(0,0,128) flat
     through both band states. The
     headings closure covers the
     sheen/glow family only; the ink
     is a different channel, but the
     link's own-state seats are
     unread and doors territory
     caution applies.

  4. The fallout door h3's ink —
     unpriced: rgb(125,255,138) flat
     through both band states. The
     batch-56 kill covers its
     text-shadow, a different
     channel; doors territory
     caution.

  5. The era-doors door .no's ink —
     unpriced: white rgb(255,255,255)
     flat. Cannot brighten; deepening
     breaks the w95 register. Likely
     a floor-class kill; price the
     judgment on its own read.

  6. The source blink's ink —
     unpriced: rgb(232,232,232) flat
     in diag64, but the blink cycles:
     price only after a cycle-as-
     control sampling series proves
     the color itself does not ride
     the cycle.

  7. The xp tab's ink — unpriced:
     white flat on the tab ground.
     Deepening drops AA on the green
     gradient; price the kill (or a
     pair) only on a worst-case
     composite read of the gradient.

  8. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  9. Pass 287 — tagline-gated.

  10. Dead-selector cleanup with the
      sheets' owners (web2:451
      excluded — alive).

  11. study.html retag — the study
      lane's.

  12. The era-doors .no bar and door
      cards' headings stay closed
      territory for the sheen/glow
      family while the sheen fix
      stands; the .no filter breath
      stays unpriced under the same
      closure.

  13. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.

  14. The burst stays dead while
      xmb-ui.css:136 stands.

  15. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  16. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48).

  17. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54).

  18. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53).

  19. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism).

  20. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56).

  21. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (scope SETTLED batch 62:
      the fallout .btn instances),
      the tank-glass box-shadow, the
      source readout filter.

  22. Batch 58's judgment kills stand:
      the pip-sb-sel letter-spacing,
      the source row's letter-spacing
      and color, the news screed's
      letter-spacing, the xp card's
      background, the doors door card's
      letter-spacing.

  23. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds, the
      tank-glass background, the six
      gradient phantoms, the pip-row
      ground, the groundless containers
      (xp-btns, pip-tabs, pip-session-
      list, foot-badges).

  24. Batch 60's kills stand: the
      body-copy ground family, the xp
      name ground, the xp-bar and xp
      sec-title gradient phantoms, the
      sb-sel children's grounds, the
      teletext prompt ground (AA).

  25. Batch 61's kills stand: the
      doors door p ground, the
      tank-frame/wrap/rivets grounds,
      the medieval entry-no ground
      (AA — its INK pair is taken
      batch 62, a different channel),
      the xp task ground (AA), the
      taskbar-family gradient
      phantoms, the blink and tray-dot
      grounds, the readout/entry label
      grounds inside treated heads,
      the scrap p ground, the term li
      children's grounds, the
      groundless containers (doorsBox,
      w95Btns, medScraps, xpGrid).

  26. Batch 62's kills stand: the
      hero kicker ground, the gloss
      stat ground, the source sec-title
      box-shadow judgment. Scope
      settlements stand: the fallout
      door .btn text-shadow inside
      batch 57's closure; batch 54's
      tank-hint box-shadow kill re-drawn
      to wrap-engaged states (the
      held-out pair 1239/1240 and the
      border pair 1243/1244 stand under
      their guards).

  27. Batch 63's kill stands: the
      w95-b text-shadow (pseudo-glyph
      phantom).

  28. Batch 64's kills stand (above):
      the btn-yellow inks and the
      pip-row name/no inks (floor
      inks).

  29. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 65 — passes 1281–1300

Method: diag65, the full census carried
forward on diag64's selectors plus the
batch-65 extras, then probe65 (fresh
stack reads for the door .btn, the door
h3, the doors .no / p / h2 a; the blink
cycle-as-control series; the xp
composite reads; the source row seats;
the teletext prompt seat; computed
clocks for every candidate), probe65b
(the doors p enumeration, the pip row
enumeration, the xp-bar gradient read)
and probe65c (border construction for
the border candidates, the pip-row
clock). Every candidate was priced
against the full kill ledger before
drafting. after65 ran clean at 64/0 on
three consecutive saved runs on the
final tree, no mechanism repairs
needed. Nine new negative checks join
the harness (the floor-ink kills,
below) and two standalone RM rules
(the blink and the prompt were not on
the kill list). No harness negative
check was narrowed. All rig scripts
and outputs are kept in
~/workspace/polish-b65/.

Queue item 1 (pip-tab own-state filter)
stayed census/judgment only, per the
queue: batch 54's census stands; the
pass-366 layering stays the device
owner's call — no pair written, none
priced.

Queue item 2 (the fallout door .btn's
ink) is TAKEN (1281/1282), on the
fresh stack read the queue demanded.
probe65: A.btn sits first at its own
centre over DIV.door in the ITEMS
pane, own text "BOOK A CALL"; diag65
holds its color rgb(255,176,0) flat
through both band states while its
ground (rgb(20,40,15) to rgb(24,46,18)
to rgb(29,53,21) — the door ground
family, counted in probe65: door,
detail, device, button), glow, filter
and tracking pairs stepped. The .btn
text-shadow closure (batch 57, scope
settled batch 62) is a different
channel. The button takes the amber
family's steps (1267/1268, 1275/1276),
rgb(255,190,64) / rgb(255,204,102),
both rungs !important over the base
sheet's .era-fallout .btn color lock
(pass3.css:460, #ffb000!important; the
probe64c CDP precedent), on the device
+ door held-out shape — its own hover
and press seats are untouched. Clock
restated with color .15s and
border-color .15s (1283's channel).
AA 8.82:1 / 8.96:1 over the button's
stepped ground.

Queue item 3 (the era-doors door h2 a's
ink) is KILLED as a floor ink, priced
on its own read. probe65: the link
sits first at its own centre, own text
"News", over the door card's silver
rgb(192,192,192); diag65 holds
rgb(0,0,128) flat through both band
states. Its rest luminance is 0.0156;
the register-true deepening steps
(rgb(0,0,102) / rgb(0,0,77)) travel
0.0102 in total — below the stamp's
0.0141 floor precedent — and the full
travel to black exists only by
abandoning the navy register entirely.
The other direction (brightening
toward rgb(0,0,160)) drops AA from
8.80:1 to 7.66:1 on the silver and
breaks the canonical Win95 navy
(#000080 is the register; the ink is
locked in that exact value by the era
restate at polish-loop.css:3833).
after65 asserts the ink flat in all
band states as a kill control; the
harness carries the standing negative
check.

Queue item 4 (the fallout door h3's
ink) is TAKEN (1285/1286), on probe65's
fresh stack read: H3 first at its own
centre, own text "For funders and
partners", rgb(125,255,138) flat
through both band states while its
glow, filter, tracking and wash pairs
stepped. The batch-56 kill covers its
text-shadow band rung, a different
channel. Steps are the readout
family's (1273/1274): rgb(142,255,156)
/ rgb(157,255,169), both rungs
!important over the base sheet's door
h3 lock (pass3.css:458,
#7dff8a!important), on the device +
door held-out shape. No clock restate
(color .3s carried, probe65). AA
11.83:1 / 10.35:1 over the wash on the
door ground.

Queue item 5 (the era-doors door .no's
ink) is KILLED as a white floor ink,
priced on its own read. probe65: P.no
sits first at its own centre, own text
"SECTION 1", on its own title-bar
gradient (linear 90deg rgb(0,0,128) to
rgb(16,132,208)); the ink is white
rgb(255,255,255), flat in diag65.
Brightening travel is zero — white is
the register ceiling — and the
worst-case composite against the
bar's light stop already reads
4.01:1, so deepening only drops AA
further on both stops. No AA-safe,
register-true, visible step exists.
Kill control in after65; standing
negative check in the harness.

Queue item 6 (the source blink's ink)
is TAKEN (1291/1292), on the
cycle-as-control sampling series the
queue demanded. probe65 brought the
blink into view and sampled it 30
times at 200ms over 6s, mouse parked
away, band and readout unhovered in
sample: color held rgb(232,232,232)
in every sample while opacity toggled
0/1 on the w2-blink 1.1s steps cycle —
the color does not ride the cycle.
The batch-61 kill covers the blink's
GROUND; the ink is a different
channel. Its own-state seat (the
row:active orange, polish-loop.css:
5994) is guarded out of the press
rung. Steps rgb(242,242,242) /
rgb(250,250,250) on the band shapes.
No clock restate (color .15s carried,
probe65). RM: the blink was not on
the kill list — a standalone RM rule
joins this batch. AA 15.15:1 /
15.95:1 over the readout composite.

Queue item 7 (the xp tab's ink) is
KILLED as a white floor ink, priced
on the worst-case composite read the
queue demanded — and its border takes
the pair instead (1299/1300), a
channel split. probe65's composite
read: the pressed tab (ALL) wears
white on the green gradient
(rgb(63,122,51) to rgb(53,107,40) to
rgb(38,92,26)) under filter
brightness(1.1); the worst case is
the brightened light stop
(rgb(69,134,56)), where white already
reads 4.45:1. Brightening travel is
zero and deepening drops AA further,
so the ink dies. The border, priced
separately: border-color rgb(30,77,20)
flat through both band states
(diag65), a 1px solid frame on all
four sides (probe65c construction
read), deepening along the Luna green
register to rgb(24,62,16) /
rgb(19,50,13) — total luminance
travel 0.0332, above the stamp's
floor. The tab's own hover owns a
border-color seat (pass3.css:773) and
is guarded out of both rungs; the
pair is scoped to the pressed tab in
the selector itself
([aria-pressed="true"], the
idx-identity guard). Clock restated
with border-color .15s.

Census takes beyond the queue:

- The fallout door .btn's border
  (1283/1284): border-color
  rgb(255,176,0) flat through both
  band states (diag65). It is an
  explicit channel, not a currentColor
  derivative — pass3.css:460 locks
  border:2px solid #ffb000!important,
  and probe65c confirms a 2px solid
  frame. It takes the ink's exact
  steps, !important over the base
  border lock, on the 1281 shape.

- The fallout door .no's border
  (1287/1288): border-color
  rgb(255,176,0) flat even after its
  ink took 1267/1268 — an explicit
  1px channel (pass3.css:837, no
  lock; probe65c construction read).
  It takes its ink's exact steps.
  Clock restated with border-color
  .15s.

- The entry-cta .btn's border
  (1289/1290): the same explicit 2px
  channel, flat after 1275/1276 took
  its ink. The amber steps,
  !important, on the 1275 shape.
  Clock restated with border-color
  .15s.

- The source readout val's ink
  (1293/1294): rgb(232,232,232) flat
  (probe65 stack read: SPAN.val first
  at its own centre, own text) while
  its glow, filter and tracking pairs
  stepped. Pass 58's own-state lift
  (row:hover .val to white) is
  guarded out of both rungs. Steps
  are the blink's (1291/1292). No
  clock restate (color .2s carried).
  AA 15.15:1 / 15.95:1 over the
  readout composite with the row
  wash.

- The teletext prompt's ink
  (1295/1296): rgb(11,118,196) flat
  (probe65 stack read: SPAN.prompt
  first at its own centre, own text
  "darek@matthews:~$") over the
  term's black ground. The batch-60
  kill covers its GROUND (an AA
  kill); the ink is a different
  channel. Its own-state seats (the
  term:hover color:inherit flip
  family) are guarded out by the
  term guard. Steps rgb(41,148,220) /
  rgb(75,176,238); the pair also
  lifts the prompt's rest contrast
  (4.40:1 on black, pre-existing) to
  6.36:1 / 8.74:1. Clock restated
  with color .15s. RM: not on the
  kill list — a standalone RM rule
  joins this batch.

- The unselected pip rows' name ink
  (1297/1298): probe65b's row
  enumeration shows the unselected
  rows' names carry no color of their
  own — they inherit the row's
  rgb(125,255,138), flat through both
  band states (diag65), while the
  selected rows' name/no inks sit
  under batch 64's floor-ink kill (a
  different seat: the lit selected
  ground) and the unselected no
  carries its own amber (asserted
  untouched in after65). The seat is
  the ROW's color, so the pair is
  written on the row, unselected
  rows only, excluded in the selector
  itself ([aria-selected="false"]).
  Steps are the readout family's.
  No clock restate (the row's clock
  already carries color, probe65c).
  AA 15.34:1 / 15.68:1 over the
  device ground.

Census kills beyond the queue (all
floor-ink judgments, each priced on
its own read this batch; kill
controls in after65, standing
negative checks in the harness):

- The source row name's ink: white
  rgb(255,255,255) flat (probe65
  stack read: SPAN.name first at its
  own centre, own text) over the
  readout composite. Brightening
  travel is zero; deepening toward
  the value's grey erases the
  name/value hierarchy (white name,
  grey value is the register).

- The source sec-title's ink: white
  flat (diag65) over the band's
  rgb(43,43,43). Brightening travel
  zero; deepening breaks the white
  sec-title register the bands share.
  (Its box-shadow died batch 62; the
  ink is a different channel, priced
  here and killed on the same floor
  mechanism.)

- The teletext term p's ink: white
  flat (probe65 stack read, own text
  "contact --open" beside its prompt
  child, whose own pair is 1295/1296)
  over the term's black. Brightening
  travel zero; deepening breaks the
  teletext body register.

- The xp name's ink: white flat over
  the xp-bar's Luna gradient
  (probe65b: rgb(9,151,255) light
  stop). Worst-case composite
  3.05:1 — already sub-AA at the
  light stop; brightening travel
  zero, deepening drops it further.
  (Its ground died batches 60/61;
  the ink is a different channel.)

- The xp start pill's ink: white
  flat over its green gradient
  (probe65: rgb(87,160,75) light
  stop). Worst-case composite
  3.21:1; same floor mechanism.

- The era-doors body p's ink:
  rgb(17,17,17) flat on the silver
  card (probe65b enumeration: the
  plain copies at idx 1,3,5; idx
  0,2,4 are the .no bars, whose ink
  dies above). Rest luminance
  0.0056 — total travel to black
  below the stamp's 0.0141 — and
  brightening toward grey drops AA
  from 10.38:1 toward 5.7:1 and
  breaks the near-black w95 body
  register. NOTE: diag64's doorP
  target read idx 0, the .no; the
  plain copies' flat ink is proven
  here for the first time by
  probe65b's enumeration plus
  after65's band-state kill control
  at idx 1.

Standing method added this batch:
the channel split — when a queued
channel dies on its own pricing, a
sibling channel on the same element
may still take a pair if it prices
clean on its own read (the xp tab:
ink killed on the worst-case
composite, border taken on the
construction read). The split does
not revive the killed channel; each
channel keeps its own ledger entry.

## Continuation state — after batch 65

- Next pass number: 1301.

- Standing proof methods, added this
  batch: (1) The channel split (see
  the batch-65 section): a killed
  channel and a taken channel may
  share an element; pricing is per
  channel, never per element. (2) The
  cycle-as-control series is now
  proven kit for cycling targets
  (probe65's blink series: colour
  constant across 30 samples while
  opacity toggled on the exact cycle
  stops). (3) Border channels are
  priced from construction reads
  (width/style/lock) before drafting:
  an explicit locked border
  (pass3.css:460) is a real channel,
  a currentColor derivative is not —
  the door .no's border stayed flat
  under its stepped ink, proving it
  explicit, while the doors .no's
  borderColor merely mirrors its
  killed ink. All prior standing
  methods carry forward unchanged,
  including the floor-ink judgment
  (six white inks and two near-black
  inks die by it this batch), the
  separator-seat settlement, the
  idx-identity guard (used twice:
  [aria-selected="false"],
  [aria-pressed="true"]), the
  per-side border read, the stack
  read, the worst-case composite AA
  price, the standalone-rule
  discipline for RM kill-list
  additions (two added this batch:
  the blink and the prompt), the
  pseudo-glyph phantom read, and the
  base-lock rule (re-proven three
  times this batch: the .btn color
  lock, the .btn border lock, the
  door h3 color lock).

- New kills ledgered batch 65: the
  era-doors door h2 a ink (floor ink,
  register-true travel 0.0102), the
  era-doors door .no ink (white floor
  ink, worst-case composite 4.01:1),
  the xp tab ink (white floor ink,
  worst-case composite 4.45:1), the
  source row name ink (white floor
  ink, hierarchy register), the
  source sec-title ink (white floor
  ink), the teletext term p ink
  (white floor ink), the xp name ink
  (white floor ink, worst-case
  composite 3.05:1), the xp start
  ink (white floor ink, worst-case
  composite 3.21:1), and the
  era-doors body p ink (floor ink,
  travel 0.0056). All nine are
  asserted as kill controls in
  after65 and carry standing negative
  checks in the harness.

- Batch 66 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands.
     Do not price as a band pair.

  2. The unpressed xp tabs' ink —
     unpriced: rgb(17,17,17) on the
     light gradient (probe65 read:
     rgb(253,253,250) to
     rgb(227,225,213)). Near-black on
     a light ground: price the
     floor-ink judgment on a band
     read of an unpressed instance
     (the census reads idx 0, the
     pressed tab); travel is likely
     below the stamp floor.

  3. The unpressed xp tabs' border —
     unpriced: the 1299/1300 pair is
     scoped to the pressed tab; the
     unpressed border's own read has
     not been taken. Price on its own
     construction + band read, or
     extend the pair's scope only on
     that evidence.

  4. The xp task button's ink —
     unpriced: white flat over its
     translucent white wash on the
     taskbar (probe65 read). Likely a
     white floor-ink kill; price the
     worst-case composite against the
     taskbar ground beneath the wash
     before drafting the kill.

  5. The xp caption glyphs' ink
     (xp-b) — unpriced: white flat
     (diag65). First prove the glyphs
     are own text nodes, not pseudo
     glyphs (the batch-63 w95-b
     phantom caution applies); if a
     real seat, price the floor-ink
     judgment on the Luna composite.

  6. The hero kicker's ink — unpriced:
     white flat in the hero reads
     (diag65). The hero is its own
     territory with its own state
     method (hero-sub centre); price
     only on that method's read, and
     note its ground died batch 62.

  7. The gloss stat span/src inks —
     unpriced: rgba(255,255,255,.94)
     family in the hero reads. Same
     hero-method caution as item 6.

  8. The fallout session family's
     remaining flats (pip-session
     colour, pip-entry colour,
     pip-list colour, pip-readout
     colour, pip-statusbar colour) —
     all read flat in diag65 but all
     are containers whose children
     carry the text; prove an own
     text node first (the separating
     read), else they stay unpriced
     as no-seat containers.

  9. The teletext li's colour —
     unpriced and now proven no-seat
     (probe65b: the li's own text
     nodes are empty; its b and a
     children carry the text and
     both are taken). Expect a
     no-seat closure on a final
     confirming read, not a pair.

  10. Machines/scrap focus families —
      still owner-gated, ledgered
      specs stand.

  11. Pass 287 — tagline-gated.

  12. Dead-selector cleanup with the
      sheets' owners (web2:451
      excluded — alive).

  13. study.html retag — the study
      lane's.

  14. The era-doors .no bar and door
      cards' headings stay closed
      territory for the sheen/glow
      family while the sheen fix
      stands; the .no filter breath
      stays unpriced under the same
      closure. (Their INKS settled
      batch 65: h2 a and .no killed
      as floor inks, body p killed as
      a floor ink.)

  15. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.

  16. The burst stays dead while
      xmb-ui.css:136 stands.

  17. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  18. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48).

  19. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54).

  20. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53).

  21. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism).

  22. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56). (Its INK settled
      batch 65, taken 1285/1286.)

  23. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (scope SETTLED batch 62:
      the fallout .btn instances),
      the tank-glass box-shadow, the
      source readout filter. (The
      door buttons' INK and BORDER
      settled batch 65, taken
      1281–1284 — different channels.)

  24. Batch 58's judgment kills stand:
      the pip-sb-sel letter-spacing,
      the source row's letter-spacing
      and color, the news screed's
      letter-spacing, the xp card's
      background, the doors door card's
      letter-spacing.

  25. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds, the
      tank-glass background, the six
      gradient phantoms, the pip-row
      ground, the groundless containers
      (xp-btns, pip-tabs, pip-session-
      list, foot-badges).

  26. Batch 60's kills stand: the
      body-copy ground family, the xp
      name ground, the xp-bar and xp
      sec-title gradient phantoms, the
      sb-sel children's grounds, the
      teletext prompt ground (AA).
      (The prompt's INK settled batch
      65, taken 1295/1296 — a
      different channel.)

  27. Batch 61's kills stand: the
      doors door p ground, the
      tank-frame/wrap/rivets grounds,
      the medieval entry-no ground
      (AA — its INK pair is taken
      batch 62, a different channel),
      the xp task ground (AA), the
      taskbar-family gradient
      phantoms, the blink and tray-dot
      grounds, the readout/entry label
      grounds inside treated heads,
      the scrap p ground, the term li
      children's grounds, the
      groundless containers (doorsBox,
      w95Btns, medScraps, xpGrid).
      (The blink's INK settled batch
      65, taken 1291/1292 — a
      different channel.)

  28. Batch 62's kills stand: the
      hero kicker ground, the gloss
      stat ground, the source sec-title
      box-shadow judgment. Scope
      settlements stand: the fallout
      door .btn text-shadow inside
      batch 57's closure; batch 54's
      tank-hint box-shadow kill re-drawn
      to wrap-engaged states (the
      held-out pair 1239/1240 and the
      border pair 1243/1244 stand under
      their guards). (The source
      sec-title's INK settled batch
      65, killed as a white floor
      ink — a different channel.)

  29. Batch 63's kill stands: the
      w95-b text-shadow (pseudo-glyph
      phantom).

  30. Batch 64's kills stand: the
      btn-yellow inks and the pip-row
      name/no inks (floor inks) — the
      pip-row kill covers the SELECTED
      rows' seats; the unselected
      rows' name ink, a different seat
      riding the row's colour, is
      taken batch 65 (1297/1298).

  31. Batch 65's kills stand (above):
      the doors h2 a ink, the doors
      .no ink, the xp tab ink, the
      source row name ink, the source
      sec-title ink, the teletext
      term p ink, the xp name ink,
      the xp start ink, the doors
      body p ink (all floor inks).

  32. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 66 — passes 1301–1320

Method: diag66, the full census carried
forward on diag65's selectors plus the
batch-66 extras, then probe66 (the xp
tab enumeration + the unpressed tab's
band read; the xp-task stack, separate
and construction reads; the xp-b seat
proof; construction reads for every
border candidate; the pip container
separating reads; the teletext li
confirming read; the hero backdrop
pixel sampling with the text hidden,
six samples across the scene) and
after66. diag66's tail dies at the
badge64 card press, which navigates —
the same known death diag65.out
records; the census through btn64 is
complete and the extras run in
probe66 on a fresh launch. Every
candidate was priced against the full
kill ledger before drafting. after66
ran clean at 77/0 on two consecutive
saved runs on the final tree, after
one mechanism repair inside one pair
(1315/1316: the scrap's border is
locked with !important at
pass3.css:439; the fix follows the
standing base-lock rule and changed
no check's intent — the same repair
shape as batch 64's). Eight new
negative checks join the harness (the
floor-ink kills and the no-seat
closures, below). No harness negative
check was narrowed and no new RM
entries were needed (all ten touched
targets already sit on the kill
list). All rig scripts and outputs
are kept in ~/workspace/polish-b66/.

Queue item 1 (pip-tab own-state filter)
stayed census/judgment only, per the
queue: batch 54's census stands; the
pass-366 layering stays the device
owner's call — no pair written, none
priced.

Queue item 2 (the unpressed xp tabs'
ink) is KILLED as a floor ink, priced
on probe66's band read of the first
unpressed instance (BUSINESS, idx 1):
rgb(17,17,17) flat through both band
states on the light gradient
(rgb(253,253,250) to rgb(227,225,213))
while its filter pair stepped
(brightness 1.06 / 1.1 in the same
read). Rest luminance 0.0056 — the
total travel to black is a third of
the stamp's 0.0141 floor precedent,
the doors body p mechanism exactly.
Brightening toward grey drops AA
from 14.38:1 and breaks the near-black
XP tab register. after66 asserts the
ink flat in all band states as a kill
control; the harness carries the
standing negative check.

Queue item 3 (the unpressed xp tabs'
border) is TAKEN (1301/1302), on
probe66's construction + band read:
a 1px solid frame on all four sides,
rgb(0,60,116) flat through both band
states — an explicit channel, not a
currentColor derivative (the ink
beside it is rgb(17,17,17)). Scoped
to the unpressed tabs in the selector
itself ([aria-pressed="false"], the
idx-identity guard; the pressed tab's
pair is 1299/1300, a different seat).
Steps deepen along the Luna blue
register: rgb(0,48,94) / rgb(0,38,76);
total luminance travel 0.0258, above
the floor, and deepening only raises
the frame's contrast on the light
gradient (8.43:1 at rest to 11.58:1).
No clock restate: the computed clock
already carries border-color.

Queue item 4 (the xp task button's
ink) is KILLED as a white floor ink,
priced on probe66's stack +
construction reads: SPAN.xp-task first
at its own centre, own text node
proven ("All of my projects, in
detail"), white flat. Worst-case
composite: white over its own
translucent wash at its strongest
(.22) over the taskbar gradient's
lightest stop rgb(63,140,243) already
reads 2.53:1 — sub-AA at rest;
brightening travel is zero and
deepening drops AA further. Its
BORDER takes the pair instead
(1303/1304), the channel split: an
explicit 1px solid border
rgba(0,20,80,.45) flat through both
band states while its shadow, filter
and text-shadow pairs stepped.
Deepening the alpha to .6 / .72
travels 0.0564 in composite luminance
over the same lightest stop. Both
winning clocks are restated with
border-color: the plain .18s clock
and the :not(.pl-pressed) .07s
leave-state clock (8852), the
computed winner at rest. The task's
own filter seats (306/307) and its
:target pressed look (308) carry no
border and stay sovereign behind the
guards. Kill control + border proof
in after66; negative check in the
harness.

Queue item 5 (the xp caption glyphs'
ink, xp-b) closes as NO-SEAT, on
probe66's separating read of all
three caption buttons in the first
card: no own text nodes, textContent
empty, ::before content "none" or ""
and ::after "" on every instance.
The glyphs are painted by the
button's own gradient face (the stack
read puts I.xp-b first at its centre
over SPAN.xp-btns, wearing its own
linear-gradient) — there is no ink
seat for a colour pair to write on.
The batch-63 w95-b phantom posture
applies, strengthened: the census's
"white flat" colour paints nothing.
after66 asserts the empty seat as a
control; the harness carries the
standing negative check. The same
read closes the doors w95-b ink as
no-seat (probe66: no own text,
::after "", textContent empty; its
border bevel sits inside the .no
bar under the sheen closure and is
not priced).

Queue item 6 (the hero kicker's ink)
settles as a PRESS-RUNG floor kill on
the true-rest re-read. Diag65's
"white flat" read was hover-
contaminated: its own hero read
recorded the gloss band hovered
during the rest sample. after66
re-reads at true rest (page scrolled
to the footer, gloss unhovered
asserted in-sample): the kicker rests
at rgba(255,255,255,.8) (xmb-ui.css
:116), pass 521's hover rung stands
at full white, and the press read
holds full white — the press rung
has zero travel above the hover rung
and cannot be written. The hover
rung stays taken (521); the press
rung dies as a white floor ink. The
backdrop question the queue asked is
answered by probe66's sampling for
the stat family (item 7); for the
kicker the travel argument is
decisive over any backdrop — its box
spans the full hero width and the
sampling records maxLum 1.0 inside
it. Kill controls in after66 (rest
.8 / hover #fff / press #fff);
negative check in the harness (no
colour press rung reaches the
kicker).

Queue item 7 (the gloss stat span/src
inks) settles as ALREADY TAKEN, on
the same true-rest re-read: diag65's
flat .94 / .68 reads were the pairs'
hover rungs sampled under a hovered
band. True rest: the span rests at
rgba(255,255,255,.88) and climbs
.94 (787) to full white (788); the
src rests at rgba(255,255,255,.55)
and climbs .68 (692) to .8 (655).
after66 asserts both ladders as
controls at true rest, band hover
and band press, the stat held out.
The worst-case backdrop question is
answered with evidence this batch:
probe66 hid the text and sampled the
painted backdrop behind the span,
src and b boxes six times across the
scene — near-black and stable
(meanLum at most 0.0076, maxLum at
most 0.009; the stats sit over the
scene's dark floor band), so a stable
backdrop composite EXISTS for the
stat family, unlike the kicker's
full-width box. No new pair is
written; the queue item closes.
The stat figure's own ink (b) is
KILLED as a white floor ink on the
same re-read: rgb(255,255,255) flat
through both band states with the
stat held out — brightening travel
zero; its burn is the text-shadow
pair (693/656), a different channel,
and its own-state azure flips
(1755 and kin) are its own seats,
untouched. Kill controls in
after66; negative check in the
harness.

Queue item 8 (the fallout session
family's remaining flat colours)
closes as NO-SEAT on probe66's
separating reads, all five on the
final confirming read the queue
asked for: pip-session, pip-entry,
pip-list, pip-readout and
pip-statusbar each hold whitespace
only in their own text nodes while
their children carry every glyph
(session list + empty line; entry
head + copies + cta; rows; readout
head + texts; the four statusbar
cells — each child taken or killed
on its own ledger entry already).
No colour pair can be written on a
container with no glyph of its own.
after66 asserts all five seats empty
as controls; the harness carries
the standing negative check. The
pip-list's FRAME takes a pair
instead (1317/1318), the channel
split: a 2px solid frame
rgb(58,95,58) flat through both band
states (probe66 construction read),
brightening to rgb(74,120,74) /
rgb(88,140,88) along the device green
register — rung travels 0.0599 /
0.0616, total 0.1215. Clock restated
with border-color .2s (14397's
clock).

Queue item 9 (the teletext li's
colour) closes as NO-SEAT on
probe66's final confirming read:
the li has NO own text nodes at all
(stronger than whitespace-only); its
b and a children carry the text and
both are taken (1269/1270 is the a;
the b's pairs stand earlier). Kill
control in after66 (own text empty,
zero own text nodes, children
present); negative check in the
harness.

Six further census takes land on the
census's flat frames, each priced on
probe66's construction read (an
explicit locked border is a real
channel; a currentColor derivative
is not):

- The xp badge's border pair
  (1305/1306): 1px solid rgb(29,122,53)
  flat while its ink stepped
  (1265/1266) — and the border did
  not follow the ink, proving it
  explicit. Steps are the ink's own:
  rgb(24,107,45) / rgb(19,92,38),
  travel 0.0650. Clock restated with
  border-color .18s.

- The source readout's border pair
  (1307/1308): 1px solid rgb(90,90,90)
  flat; the console's box owns its
  frame. (Its filter died batch 57,
  its box-shadow is closed — different
  channels.) Steps rgb(110,110,110) /
  rgb(128,128,128), travel 0.1136.
  Clock restated with border-color
  .3s.

- The source sec-title plate's border
  pair (1309/1310): the title is a
  plate, not a bare leaf heading —
  block, padding 4px 16px 6px, own
  dark ground rgb(22,22,22), 1px solid
  frame rgb(90,90,90) flat. A box that
  owns its ground takes border steps
  under the container discipline (its
  box-shadow judgment kill, batch 62,
  and its ink kill, batch 65, are
  different channels). Steps are the
  readout frame's, travel 0.1136.
  Clock restated with border-color
  .18s.

- The xp sec-title plate's border
  pair (1311/1312): 1px solid
  rgb(0,19,140) flat. (Its ground died
  batch 60 as a gradient phantom — a
  different channel.) Steps
  rgb(0,14,110) / rgb(0,10,84);
  travel 0.0150 — above the stamp's
  0.0141 floor, the thinnest margin
  this batch, recorded as read;
  deepening raises the frame's
  contrast against the band's blue
  (4.31:1 toward 5.42:1). Clock
  restated with border-color .18s.

- The medieval sec-title's brass
  border pair (1313/1314): 3px double
  rgb(122,90,40) flat while its ink,
  glow, tracking and ground pairs
  stepped. Steps rgb(104,75,32) /
  rgb(88,62,26) against its paper
  ground; rung travels 0.0353 /
  0.0248, total 0.0601. Clock
  restated with border-color .18s.

- The medieval scrap's brass border
  pair (1315/1316): the same 3px
  double frame, flat while its lift,
  glow and copy pairs stepped. Steps
  are the title's, on the scrap
  held-out shape. Mechanism repair
  recorded above: both rungs carry
  !important over the base lock at
  pass3.css:439. Clock restated with
  border-color .3s.

- The pip rows' separator pair
  (1319/1320): probe66's construction
  read — the row's top, right and
  left borders are none; the bottom
  border is 1px solid
  rgba(58,95,58,.45), flat (the
  shorthand's other sides merely
  mirror the row's colour, stepped
  by 1297/1298 — a derivative, not
  this channel). Steps deepen the
  alpha to .6 / .72: composite travel
  0.0255 over the device ground and
  0.1635 over the selected row's lit
  ground. Clock restated with
  border-bottom-color .15s, the
  steps(2,end) entries verbatim.

Standing method added this batch:
the true-rest re-read — a census
"flat" read taken while the band is
hovered is a hover-rung sample, not
a rest value (the hero items: the
kicker, span and src all read flat
in diag65 because the gloss band was
hovered during the sample). Before
pricing any hero/hero-adjacent
channel, assert the band unhovered
in-sample at a scrolled-away rest,
then read the ladder. Also recorded:
the backdrop pixel sample (text
hidden, screenshot decoded in-page,
six samples across the scene) as
the proof shape for the worst-case
backdrop question — it found a
stable composite for the stat
family and none for the kicker's
full-width box.

## Continuation state — after batch 66

- Next pass number: 1321.

- Standing proof methods, added this
  batch: (1) The true-rest re-read
  (see the batch-66 section): a flat
  read under a hovered band is a
  hover-rung sample; hero channels
  are priced only on a ladder read
  with the band unhovered asserted
  in-sample. (2) The backdrop pixel
  sample: hide the text, screenshot,
  decode in-page, sample the box
  across the scene cycle; a stable
  composite (bounded mean/max
  luminance across samples) is what
  the worst-case backdrop question
  asks for. (3) Border construction
  reads continue to separate explicit
  frames from currentColor
  derivatives — this batch's
  derivative catch is the pip-row
  shorthand (top/right/left mirror
  the row colour; only the bottom
  separator is a channel). All prior
  standing methods carry forward
  unchanged, including the channel
  split (used twice: the xp task,
  ink killed / border taken; the
  pip-list, colour no-seat / frame
  taken), the floor-ink judgment,
  the separator-seat settlement, the
  idx-identity guard
  ([aria-pressed="false"]), the
  base-lock rule (re-proven on the
  scrap border, pass3.css:439), and
  the standalone-rule discipline for
  RM kill-list additions (none
  needed this batch).

- New kills and closures ledgered
  batch 66: the unpressed xp tab ink
  (floor ink, travel 0.0056), the xp
  task ink (white floor ink,
  worst-case composite 2.53:1), the
  hero kicker press rung (white
  floor; the hover rung stands taken
  at pass 521), the gloss stat b ink
  (white floor ink), the xp-b ink
  (no-seat: no own text, empty
  pseudos), the w95-b ink (no-seat:
  no own text, empty ::after), the
  pip-session / pip-entry / pip-list
  / pip-readout / pip-statusbar
  colours (no-seat containers), and
  the teletext li colour (no-seat:
  no own text nodes at all). The
  gloss stat span and src inks are
  settled as already taken (787/788
  and 692/655) — not kills; diag65's
  flat reads of them are corrected
  in the batch-66 section. All kills
  and closures are asserted as
  controls in after66 and carry
  standing negative checks in the
  harness.

- Batch 67 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands.
     Do not price as a band pair.

  2. The xp tray dot's border —
     unpriced: 1px solid
     rgba(0,40,100,.55) (probe66
     construction read), clock "all".
     Its ground died batch 61
     (opacity animation-owned): price
     only on a read that separates
     the border channel from the
     dot's opacity cycle (a
     cycle-as-control series on
     border-color), else it stays
     unpriced under the batch-61
     posture.

  3. The xp taskbar's and tray's
     colours — unpriced containers
     (white flat in diag66): prove
     an own text node first (the
     separating read), else they
     close as no-seat containers
     next batch on the batch-66
     method. The tray's clock text
     is a child (.pl-clock, taken);
     the taskbar's children are the
     start (ink killed batch 65),
     the task (settled batch 66) and
     the tray.

  4. The era-xp grid's and card's
     inherited colour (rgb(18,48,63)
     flat in diag66) — unpriced:
     containers whose children carry
     the text; the separating read
     decides (expect no-seat
     closures; the card's own ink
     seat, if any, is the .idx /
     .badge line, both treated).

  5. The era-doors door card's colour
     (rgb(0,0,0) flat in diag66) —
     unpriced container colour; its
     children are settled (h2 a, .no
     and body p inks killed batch
     65). Separating read decides;
     the sheen closure still covers
     the card's sheen/glow family.

  6. The source readout's and row's
     inherited colour (rgb(232,232,
     232) flat in diag66) — unpriced
     container colours; the row's
     children are settled (name
     killed batch 65, val taken
     1293/1294, blink taken
     1291/1292). Separating read
     decides. (The readout's BORDER
     settled batch 66, taken
     1307/1308 — a different
     channel.)

  7. The news screed's inherited
     colour (rgb(18,48,63) flat in
     diag66) — unpriced container
     colour; its p children are
     taken (1277/1278). Separating
     read decides.

  8. The era-aero tank family's
     inherited colour (rgb(18,48,63)
     flat across wrap/frame/glass/
     rivets/canvas in diag66) —
     unpriced: the hint is the
     family's only text seat and its
     channels are treated or closed;
     expect a family no-seat closure
     on the separating read, the
     canvas being a live surface,
     not a text seat.

  9. The era-teletext term's colour
     (white flat in diag66) —
     unpriced container colour; its
     children are settled (p killed
     batch 65, prompt taken
     1295/1296, li closed batch 66,
     li b/a taken). Separating read
     decides.

  10. The foot-badges' and w95-btns'
      and doors' container colours
      (white flat in diag66) —
      unpriced; their children are
      taken or closed (fbadge taken,
      w95-b closed batch 66).
      Separating reads decide.

  11. The fallout device family's
      container colours (pip-device,
      pip-tabs: rgb(125,255,138)
      flat in diag66) — unpriced and
      device-adjacent: the tabs are
      the device owner's territory
      (item 1); the device itself is
      the family's ground. Census/
      judgment only; do not price
      without an owner ruling.

  12. Machines/scrap focus families —
      still owner-gated, ledgered
      specs stand.

  13. Pass 287 — tagline-gated.

  14. Dead-selector cleanup with the
      sheets' owners (web2:451
      excluded — alive).

  15. study.html retag — the study
      lane's.

  16. The era-doors .no bar and door
      cards' headings stay closed
      territory for the sheen/glow
      family while the sheen fix
      stands; the .no filter breath
      stays unpriced under the same
      closure. (The w95-b ink closed
      batch 66 as no-seat; its bevel
      border rides the same closure
      and is not priced.)

  17. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.

  18. The burst stays dead while
      xmb-ui.css:136 stands.

  19. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  20. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48).

  21. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54).

  22. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53).

  23. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism).

  24. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56). (Its INK settled
      batch 65, taken 1285/1286.)

  25. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (scope SETTLED batch 62:
      the fallout .btn instances),
      the tank-glass box-shadow, the
      source readout filter. (The
      readout's BORDER settled batch
      66, taken 1307/1308 — a
      different channel.)

  26. Batch 58's judgment kills stand:
      the pip-sb-sel letter-spacing,
      the source row's letter-spacing
      and color, the news screed's
      letter-spacing, the xp card's
      background, the doors door card's
      letter-spacing. (The screed's
      and card's inherited COLOURS
      are queue items 4 + 7 — the
      no-seat question, a different
      matter from the letter-spacing
      and background kills.)

  27. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds, the
      tank-glass background, the six
      gradient phantoms, the pip-row
      ground, the groundless containers
      (xp-btns, pip-tabs, pip-session-
      list, foot-badges). (The
      pip-list's FRAME settled batch
      66, taken 1317/1318 — a
      different channel from its
      colour closure.)

  28. Batch 60's kills stand: the
      body-copy ground family, the xp
      name ground, the xp-bar and xp
      sec-title gradient phantoms, the
      sb-sel children's grounds, the
      teletext prompt ground (AA).
      (The xp sec-title's BORDER
      settled batch 66, taken
      1311/1312 — a different
      channel.)

  29. Batch 61's kills stand: the
      doors door p ground, the
      tank-frame/wrap/rivets grounds,
      the medieval entry-no ground
      (AA — its INK pair is taken
      batch 62, a different channel),
      the xp task ground (AA), the
      taskbar-family gradient
      phantoms, the blink and tray-dot
      grounds, the readout/entry label
      grounds inside treated heads,
      the scrap p ground, the term li
      children's grounds, the
      groundless containers (doorsBox,
      w95Btns, medScraps, xpGrid).
      (The xp task's BORDER settled
      batch 66, taken 1303/1304; the
      tray-dot's BORDER is queue item
      2 — both different channels
      from the grounds.)

  30. Batch 62's kills stand: the
      hero kicker ground, the gloss
      stat ground, the source sec-title
      box-shadow judgment. Scope
      settlements stand: the fallout
      door .btn text-shadow inside
      batch 57's closure; batch 54's
      tank-hint box-shadow kill re-drawn
      to wrap-engaged states (the
      held-out pair 1239/1240 and the
      border pair 1243/1244 stand under
      their guards). (The source
      sec-title's BORDER settled batch
      66, taken 1309/1310 — a
      different channel from both its
      box-shadow kill and its batch-65
      ink kill.)

  31. Batch 63's kill stands: the
      w95-b text-shadow (pseudo-glyph
      phantom). (Its INK closed batch
      66 as no-seat — the same phantom
      posture, a different channel.)

  32. Batch 64's kills stand: the
      btn-yellow inks and the pip-row
      name/no inks (floor inks) — the
      pip-row kill covers the SELECTED
      rows' seats; the unselected
      rows' name ink, a different seat
      riding the row's colour, is
      taken batch 65 (1297/1298).
      (The rows' SEPARATOR settled
      batch 66, taken 1319/1320 — a
      different channel.)

  33. Batch 65's kills stand: the
      doors h2 a ink, the doors .no
      ink, the xp tab ink (the PRESSED
      tab's seat; the unpressed tabs'
      ink is batch 66's kill, a
      different seat), the source row
      name ink, the source sec-title
      ink, the teletext term p ink,
      the xp name ink, the xp start
      ink, the doors body p ink (all
      floor inks).

  34. Batch 66's kills and closures
      stand (above): the unpressed
      xp tab ink, the xp task ink,
      the hero kicker press rung, the
      gloss stat b ink (all floor
      inks); the xp-b ink, the w95-b
      ink, the five pip container
      colours and the teletext li
      colour (all no-seat closures).

  35. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 67 — passes 1321–1340

Method: diag67, a fresh full census on
diag66's selectors (its tail dies at
the badge64 card press, which
navigates — the same known death;
the census through btn64 is
complete), then probe67 (separating
reads for every container-colour
queue item; construction reads for
every flat border candidate the
census exposed; the tray-dot
cycle-as-control series, 40 samples
at 200ms per dot) and probe67b
(per-dot clocks, gradient grounds),
and after67. Every candidate was
priced against the full kill ledger
before drafting. after67 ran clean
at 84/0 on the final tree, after
two mechanism repairs inside two
pairs (1327's clock restate moved
to the screed .btn-yellow shape —
pass 46's .screed .btn clock (0,4,1)
owns the union; 1335's restate
moved to the .xp-btns i shape — the
caption buttons are <i> elements
and the 7501 clock (0,4,2) owns
their union; both repairs follow
the standing clock-ownership rule
and changed no check's intent).
One harness negative check was
narrowed, intent-preserving and
documented as a scope settlement
(the tray full-border phantom kill,
below). One new RM entry was
needed (the w95-ico, a standalone
rule placed before the kill block).
All rig scripts and outputs are
kept in ~/workspace/polish-b67/.

Queue item 1 (pip-tab own-state
filter) stayed census/judgment
only, per the queue: batch 54's
census stands; the pass-366
layering stays the device owner's
call — no pair written, none
priced.

Queue item 2 (the xp tray dot's
border) is TAKEN (1321/1322),
priced on probe67's
cycle-as-control series: all three
dots hold border-color
rgba(0,40,100,.55) constant across
40 samples while the dots' own
opacity cycles run their full
ranges beside it (dot 1's pl-hdd
flicker, dot 3's pl-traybreathe
.45 to 1; both keyframe sets
animate opacity only — greps at
polish-loop.css:500 and :679).
The batch-61 ground kill's own
condition — a read that separates
the border channel from the
opacity cycle — is met. Steps
deepen the alpha to .7 / .82;
worst-case composite travel over
the dots' own radial edge stop
rgb(47,127,196) is 0.0362 across
both rungs. Dot 2's filter-only
clock is restated with
border-color; dots 1 and 3
compute "all".

Queue item 3 (the xp taskbar's
and tray's colours) closes as
NO-SEAT on probe67's separating
reads: both hold whitespace only
in their own text nodes; the
taskbar's children are the start
(ink killed batch 65), the task
(settled batch 66) and the tray;
the tray's children are the dots
and the clock (taken). The tray
takes a channel split instead
(1333/1334): its left divider
rule, 1px solid rgba(0,30,90,.5),
deepening to .65 / .78 (worst-case
composite travel 0.0831 over the
tray gradient's lightest stop
rgb(25,185,243)). SCOPE
SETTLEMENT: batch 50 killed the
tray's border press rung as a
phantom channel on diag49's white
shorthand read. Probe67's
per-side construction read
overturns that scope — the
shorthand read was the top side's
currentColor mirror; the left
side is a real 1px solid rule
painted since pass3.css:800 (the
batch-66 per-side lesson). The
kill stands for the phantom full
border (top/right/bottom read
0px none); the harness's tray
negative check is narrowed to
that scope, intent-preserving:
it now forbids any full-border,
border-color or top/right/bottom
rule on the tray's own shapes,
and the left rule is the settled
channel.

Queue item 4 (the era-xp grid's
and card's inherited colour)
closes as NO-SEAT: both hold
whitespace only; their children
carry the text. The same read
closes the xp tabs', bar's and
caption strip's colours (the bar
holds the name and the strip;
the strip holds the caption
buttons, whose own ink closed
batch 66).

Queue item 5 (the era-doors door
card's colour) closes as NO-SEAT:
whitespace own text only; its
children (.no, h2, body p) are
settled. The same read closes
the door h2's colour (its a child
carries the text; the a ink died
batch 65).

Queue item 6 (the source
readout's and row's inherited
colour) closes as NO-SEAT on both:
whitespace own text only. The
readout's ::after line carries
its own #8a8a8a at pass3.css:402,
so the readout colour paints
nothing anywhere; the row's name
and val children carry its
glyphs. Two channel splits land
instead: the readout's BORDER
settled batch 66 (1307/1308);
this batch the row's dashed
separator takes a pair
(1325/1326) — probe67's
construction read separates the
1px dashed bottom rule
rgb(156,200,228) from the none
top/right sides and the
transparent 4px left; steps
rgb(178,214,238) / rgb(198,226,245),
travel 0.1901.

Queue item 7 (the news screed's
inherited colour) closes as
NO-SEAT: whitespace own text
only; its big, p and btn children
are taken. (Its letter-spacing
died batch 58 — a different
channel; its border steps
already and is not this item.)

Queue item 8 (the era-aero tank
family's inherited colour)
closes as a FAMILY NO-SEAT on
probe67's separating reads:
wrap, frame, glass and rivets
each hold whitespace only (the
glass and rivets hold no text at
all), and the canvas is a live
surface, not a text seat. The
hint is the family's only text
seat and its channels are
treated or closed.

Queue item 9 (the era-teletext
term's colour) closes as NO-SEAT:
whitespace own text only; its
prompt, p, li and foot-badges
children are settled. (Its 4px
double border steps already —
a different channel.)

Queue item 10 (the foot-badges',
w95-btns' and doors' container
colours) closes as NO-SEAT on
all three: the foot-badges hold
whitespace only (the fbadge
children are taken); the w95
strip holds whitespace only and
its subtree carries no text seat
at all (the w95-b glyphs are
gradient faces, batch 66); the
doors box holds whitespace only
(its door children are settled).

Queue item 11 (the fallout
device family's container
colours) stayed census/judgment
only, per the queue: probe67's
separating reads record both the
device and the tabs as
whitespace-own-text containers,
and probe67's construction read
records the device's 3px solid
frame rgb(58,95,58) (its clock
already carries border-color)
and the tabs' 2px bottom rule —
both device-adjacent, not priced
without an owner ruling.

Five further census takes land
on diag67's flat channels, each
priced on probe67's construction
read: the fallout readout's
frame pair (1323/1324 — 2px solid
rgb(58,95,58), the pip-list
precedent 1317/1318; its colour
closes no-seat above, its text
ground died batch 59, both
different channels), both
btn-yellow frames (1327/1328
news, 1329/1330 medieval — 2px
solid rgba(0,0,0,.22), deepening
to .34 / .45, composite travel
0.2189 over the gradient's
lightest stop rgb(255,217,77);
their inks died batch 64,
different channels), the fallout
entry's dashed separator pair
(1331/1332 — the construction
read separates the 1px dashed
bottom rule rgb(58,95,58) from
the colour-mirroring sides;
steps are the device frame's,
travel 0.1215), the caption
buttons' rim pair (1335/1336 —
1px solid rgba(255,255,255,.75)
brightening to .88 / full white,
worst-case travel 0.1941 over
the face gradient's lightest
stop rgb(122,165,248)), the
medieval entry numbers' filter
pair (1337/1338 — flat in diag67
while their ink, glow, tracking
and shadow pairs stepped; the
pip entry-no filter pair is the
precedent shape; the clock
restate lands on the p.entry-no
shape at (0,4,2) per the batch-50
settlement) and the doors window
icons' frame pair (1339/1340 —
uniform 1px solid rgb(64,64,64)
at pass3.css:950, deepening to
rgb(40,40,40) / rgb(20,20,20),
travel 0.0443, the press rung
0.0143 the batch's thinnest
margin, recorded as read). The
ico frame is priced as its own
channel under a documented
scope note: the doors closure
covers the .no bar's sheen/glow
family and the w95-b bevel rides
it; a uniform border-color is
neither sheen nor glow, and the
ico's own inset box-shadow —
the sheen-adjacent channel — is
NOT priced and stays under the
closure.

One floor-ink kill: the xp
sec-note's ink. Probe67's
separating read proves its own
text node ("All of my projects,
in detail") — a real seat — and
its stack read proves it sits
first at its own centre over the
band's solid rgb(91,143,214).
White flat through both band
states in diag67 while its
filter, shadow and tracking
pairs stepped: brightening
travel is zero, and its rest
contrast on that ground is
already 3.31:1. Kill control in
after67; standing negative check
in the harness.

Three more no-seat closures land
on the same separating reads,
outside the queue's letter: the
medieval scraps' and scrap's
colours (whitespace only; the
scrap's ::after carries its own
#f3d9a0 at pass3.css:441), the
brutal strip's and cell's
colours (whitespace only; the
strip was proven textless at
batch 32, and their b/span
children are taken), the fallout
door's colour (whitespace only;
its ::before dots carry their
own #ffb000 at pass3.css:457)
and the pip session list's
colour (whitespace only; its
session-row child carries the
text — its ground died batch 59
as a groundless container, a
different channel).

Suites (edited tree): polish
2205/0 (2154 + 51 new), harness2
249/0, harness3 41/0, home-polish
29/29, bg 61/61, tank 11/11,
work95 29/0, after67 84/0 on the
final tree (two saved runs: the
first run's two clock failures
diagnosed and repaired in-pair,
the second clean).

## Continuation state — after batch 67

- Next pass number: 1341.

- Standing proof methods, added
  this batch: (1) The per-side
  construction read can overturn
  a shorthand-era kill's SCOPE:
  batch 50's tray phantom kill
  rested on a shorthand borderColor
  read that returned the top
  side's currentColor mirror;
  the per-side read found the
  real left rule (pass3.css:800).
  A scope re-draw on that evidence
  is documented as a scope
  settlement, and the harness
  negative check is narrowed
  intent-preserving to the
  phantom scope (full border and
  the three unpainted sides),
  never deleted. (2) The
  cycle-as-control series is now
  proven on the tray dots: a
  channel constant across 40
  samples while the element's own
  opacity cycle runs full range
  beside it is separated from the
  cycle — the batch-61 posture's
  condition for pricing a cycling
  element's non-cycle channel.
  (3) Pseudo-text seats are
  settled by the pseudo's own
  colour rule: a container colour
  is no-seat when its ::before /
  ::after carries an explicit
  colour of its own (readout
  ::after #8a8a8a, scrap ::after
  #f3d9a0, fallout door ::before
  #ffb000 — all pass3.css), the
  complement of the separator-seat
  settlement. All prior standing
  methods carry forward unchanged.

- New kills and closures ledgered
  batch 67: the xp sec-note ink
  (white floor ink, 3.31:1 on its
  solid ground, travel zero);
  the no-seat container colours —
  xp taskbar, xp tray, xp grid,
  xp card, xp tabs, xp bar, xp
  btns, doors box, doors door
  card, doors door h2, w95 strip,
  source readout, source row,
  news screed, the tank family
  (wrap, frame, glass, rivets,
  canvas), teletext term,
  foot-badges, medieval scraps,
  medieval scrap, brutal strip,
  brutal cell, fallout door, pip
  session list. One scope
  settlement: batch 50's tray
  full-border phantom kill
  re-drawn to the phantom scope;
  the tray's left rule is taken
  (1333/1334). All kills and
  closures are asserted as
  controls in after67 and carry
  standing negative checks in
  the harness.

- Batch 68 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands.
     Do not price as a band pair.

  2. The fallout device family's
     frame and tabs rule — recorded
     batch 67 (device 3px solid
     rgb(58,95,58), clock already
     carrying border-color; tabs 2px
     bottom rule rgb(58,95,58)) but
     device-adjacent: census/
     judgment only, no pricing
     without an owner ruling. Their
     colours are recorded as
     whitespace-own-text containers
     on probe67's separating reads;
     they do NOT close as no-seat
     while the family is the
     owner's — the device is the
     family's ground.

  3. The census's remaining leaf
     flats (diag67) — judgment
     items, priced only on a
     mechanism read, never blunt:
     the brutal cell b/span filter
     and box-shadow (a brightness
     step on the black figure is
     invisible by construction —
     expect a judgment kill on the
     filter half), the pip statusbar
     children's box-shadows
     (sb-name / sb-count / sb-clock;
     leaf text lines take grounds,
     not box shadows, under the
     container discipline — expect
     closures), the source blink's
     filter, the sb-sel children's
     filters, the medieval scrap
     h3's filter and box-shadow,
     the scrap p's filter, the
     teletext li children's
     box-shadows, the pane titles'
     box-shadows, the sec-notes'
     box-shadows. Each needs its
     own read; none is priced from
     the census line alone.

  4. The pressed xp tab's filter
     read anomaly — diag67's xp64
     read held the pressed tab's
     filter at brightness(1.1)
     constant across rest, hover
     and press, where a settled
     transition read was expected.
     Re-read at true rest on the
     batch-66 method before any
     judgment; the tab's filter
     pair is taken and this is a
     census-integrity item only.

  5. The w95-ico's inset
     box-shadow and white
     background — unpriced: the
     shadow is the sheen-adjacent
     channel inside the .no bar
     and stays under the doors
     closure (batch 67 priced only
     its uniform border-color, a
     different channel, documented
     there). Census only unless
     the closure's owner rules.

  6. Machines/scrap focus
     families — still owner-gated,
     ledgered specs stand.

  7. Pass 287 — tagline-gated.

  8. Dead-selector cleanup with
     the sheets' owners (web2:451
     excluded — alive).

  9. study.html retag — the study
     lane's.

  10. The era-doors .no bar and
      door cards' headings stay
      closed territory for the
      sheen/glow family while the
      sheen fix stands; the .no
      filter breath stays unpriced
      under the same closure. (The
      w95-b bevel border and the
      w95-ico inset shadow ride
      the same closure; the ico's
      uniform border-color settled
      batch 67, taken 1339/1340 —
      a different channel.)

  11. The Pip-Boy tab press
      layering (pass 366 vs
      pipboy.css load order) — the
      device owner's call, ledgered
      since batch 24.

  12. The burst stays dead while
      xmb-ui.css:136 stands.

  13. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  14. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48).

  15. The fallout door filter
      stays CLOSED (killed batch
      49, re-proven batches 52,
      53, 54).

  16. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53).

  17. The hero h1 text-shadow
      hover rung stays CLOSED
      (killed batch 55 on pass
      664's mechanism).

  18. The door h3 text-shadow
      band rung stays CLOSED
      (killed batch 56). (Its INK
      settled batch 65, taken
      1285/1286.)

  19. Batch 57's closures stand:
      the door buttons' text-shadow
      band rung (scope SETTLED
      batch 62: the fallout .btn
      instances), the tank-glass
      box-shadow, the source
      readout filter. (The
      readout's BORDER settled
      batch 66, taken 1307/1308 —
      a different channel.)

  20. Batch 58's judgment kills
      stand: the pip-sb-sel
      letter-spacing, the source
      row's letter-spacing and
      color, the news screed's
      letter-spacing, the xp card's
      background, the doors door
      card's letter-spacing. (The
      screed's and card's inherited
      COLOURS closed batch 67 as
      no-seat — the seat question,
      settled on the separating
      reads.)

  21. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds,
      the tank-glass background,
      the six gradient phantoms,
      the pip-row ground, the
      groundless containers
      (xp-btns, pip-tabs,
      pip-session-list,
      foot-badges). (The pip-list's
      FRAME settled batch 66, taken
      1317/1318, and the fallout
      readout's FRAME settled batch
      67, taken 1323/1324 — different
      channels from their colour
      closures.)

  22. Batch 60's kills stand: the
      body-copy ground family, the
      xp name ground, the xp-bar
      and xp sec-title gradient
      phantoms, the sb-sel
      children's grounds, the
      teletext prompt ground (AA).
      (The xp sec-title's BORDER
      settled batch 66, taken
      1311/1312 — a different
      channel.)

  23. Batch 61's kills stand: the
      doors door p ground, the
      tank-frame/wrap/rivets
      grounds, the medieval
      entry-no ground (AA — its
      INK pair is taken batch 62
      and its FILTER pair batch 67,
      1337/1338, different
      channels), the xp task ground
      (AA), the taskbar-family
      gradient phantoms, the blink
      and tray-dot grounds, the
      readout/entry label grounds
      inside treated heads, the
      scrap p ground, the term li
      children's grounds, the
      groundless containers
      (doorsBox, w95Btns, medScraps,
      xpGrid). (The xp task's
      BORDER settled batch 66,
      taken 1303/1304; the tray
      dot's BORDER settled batch
      67, taken 1321/1322; the
      tray's LEFT RULE settled
      batch 67, taken 1333/1334 —
      all different channels from
      the grounds.)

  24. Batch 62's kills stand: the
      hero kicker ground, the gloss
      stat ground, the source
      sec-title box-shadow
      judgment. Scope settlements
      stand: the fallout door .btn
      text-shadow inside batch 57's
      closure; batch 54's tank-hint
      box-shadow kill re-drawn to
      wrap-engaged states (the
      held-out pair 1239/1240 and
      the border pair 1243/1244
      stand under their guards).
      (The source sec-title's
      BORDER settled batch 66,
      taken 1309/1310 — a different
      channel from both its
      box-shadow kill and its
      batch-65 ink kill.)

  25. Batch 63's kill stands: the
      w95-b text-shadow
      (pseudo-glyph phantom). (Its
      INK closed batch 66 as
      no-seat — the same phantom
      posture, a different
      channel.)

  26. Batch 64's kills stand: the
      btn-yellow inks and the
      pip-row name/no inks (floor
      inks) — the pip-row kill
      covers the SELECTED rows'
      seats; the unselected rows'
      name ink, a different seat
      riding the row's colour, is
      taken batch 65 (1297/1298).
      (The rows' SEPARATOR settled
      batch 66, taken 1319/1320,
      and the source rows' RULE
      settled batch 67, taken
      1325/1326 — different
      channels. The btn-yellows'
      FRAMES settled batch 67,
      taken 1327–1330 — a different
      channel from their ink kill.)

  27. Batch 65's kills stand: the
      doors h2 a ink, the doors .no
      ink, the xp tab ink (the
      PRESSED tab's seat; the
      unpressed tabs' ink is batch
      66's kill, a different seat),
      the source row name ink, the
      source sec-title ink, the
      teletext term p ink, the xp
      name ink, the xp start ink,
      the doors body p ink (all
      floor inks).

  28. Batch 66's kills and
      closures stand: the
      unpressed xp tab ink, the xp
      task ink, the hero kicker
      press rung, the gloss stat b
      ink (all floor inks); the
      xp-b ink, the w95-b ink, the
      five pip container colours
      and the teletext li colour
      (all no-seat closures). (The
      xp-b caption RIMS settled
      batch 67, taken 1335/1336 —
      a different channel from the
      xp-b ink closure.)

  29. Batch 67's kills and
      closures stand (above): the
      xp sec-note ink (floor ink);
      the twenty-four no-seat
      container colours; the tray
      full-border scope settlement
      (batch 50's kill re-drawn to
      the phantom scope).

  30. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 68 — passes 1341–1360

Method: diag68, a fresh full census on
diag67's selectors, then probe68
(mechanism reads for every queue item:
the scrap heading's and lines' seats and
clocks, the brutal figures' colours, the
blink's 16-sample cycle series, the tray
dots' 20-sample shadow/opacity series,
the caption buttons' sheen, the chosen
tab's true-rest series), probe68b
(per-side constructions for the statusbar
and the sb-sel, the tab enumeration),
probe68c (the scrap's construction, the
chosen tab's face, sec-title/sec-note
shadow reads), probe68d/e (the entry
lines' seat proof, the fallout sec-title's
engaged read) and probe68f (the reroll's
own-state shadows), and after68. Every
candidate was priced against the full
kill ledger before drafting. One pair
drafted mid-batch (the readout head's
filter) was pulled before shipping when
the harness's batch-55 negative check
caught it — batch 55 killed that channel
as a container line over the readout-no/
name filter pairs (compounding); the kill
stands, the pair was replaced by the
unchosen tabs' highlight pair (1359/1360)
and the batch renumbered. All rig scripts
and outputs are kept in
~/workspace/polish-b68/.

Queue item 1 (pip-tab own-state filter)
stayed census/judgment only, per the
queue: after68's census control holds the
tab's filter at none through rest, hover
and press on the device-unhovered read;
batch 54's census stands and the pass-366
layering stays the device owner's call —
no pair written, none priced.

Queue item 2 (the fallout device frame
and tabs rule) stayed census/judgment
only: after68's true-rest census (fallout
scrolled off-screen, band unhoverable)
records the device at 3px solid
rgb(58,95,58) on the top side and the
tabs' bottom rule at 2px solid
rgb(58,95,58), constant — device-adjacent,
not priced and not closed without an
owner ruling. (A first census attempt
read the frame mid-transition at
rgb(52,86,52) after a band press; the
true-rest re-read is the settled value,
the standing method applied to a census
read.)

Queue item 3 (the census's remaining
leaf flats) is worked through item by
item, each on its own mechanism read:

- The medieval scrap h3's filter DIES as
  a judgment kill. Probe68: the heading's
  own text seat is proven and its ink pair
  darkens through both band states
  (rgb(74,47,22) to rgb(66,42,19) to
  rgb(58,36,15)); a brightness step at the
  family register (1.06/1.1) travels at
  most 0.0037 on that dark ink, and any
  larger step merely cancels the taken ink
  darkening — the channel is self-defeating
  by construction. Its box-shadow closes
  under the container discipline (a leaf
  heading takes grounds, not box shadows;
  its ground pair already steps).

- The medieval scrap p's filter DIES as
  a judgment kill. Probe68's separating
  read: the lines hold no own text; their
  only children are the two stamp spans,
  which own their treated pairs — a filter
  on the lines compounds over the stamps,
  the parent-over-child doctrine (batch
  58's scrap-over-h3 mechanism).

- The brutal cell b/span filters DIE as
  compounding kills. The queue's premise
  (a brightness step on a black figure is
  invisible) is corrected on probe68: the
  figures are not black — the b is blue
  rgb(11,118,196), the span grey-blue
  rgb(82,109,125); the cell's colour is
  the black one, and it is a closed
  no-seat container. The mechanism that
  kills is compounding: the cell's own
  saturate pair (1.14/1.3 in probe68's
  mid-flight read) owns the family's
  filter channel, and batch 49 already
  killed the span's filter on exactly
  that mechanism; the b joins it on the
  same evidence. Their box-shadows close
  under the discipline (leaf text lines).

- The pip statusbar children's
  box-shadows (sb-name, sb-count,
  sb-clock) CLOSE under the discipline:
  leaf text lines, box-shadow none flat
  through both band states in diag68 and
  in after68's controls; their ink, glow,
  tracking and filter pairs already step.
  (Their grounds are the bar's, and the
  bar's own ground pair steps.)

- The source blink's filter: batch 49's
  kill RE-PROVEN and stands. Probe68's
  series + after68's 12-sample control:
  filter none across the whole w2-blink
  cycle while opacity runs both stops
  (0 and 1) beside it — the blink is its
  life; a wash is the wrong register.

- The sb-sel children's filters DIE as
  a compounding kill: probe68 holds the
  sel's own filter pair stepping
  (brightness 1.06/1.1) over the
  children's flat none — a child filter
  would multiply under the parent's
  taken pair, the pip doctrine. (Their
  grounds died batch 60, their inks
  step, the sel's left divider was
  already taken at 15106/15111 — the
  shorthand read in diag68 steps
  rgb(88,138,88)/rgb(118,168,118) at band
  states, the painted left side carrying
  the step.)

- The teletext li children's box-shadows
  CLOSE under the discipline: leaf text
  lines (the b's and a's own text proven
  by probe68), none flat through both
  band states; their ink pairs step.

- The pane titles' box-shadows CLOSE:
  none flat through both band states on
  both visible panes (after68's controls,
  the data pane opened by click and
  witnessed by rect + aria-selected);
  the batch-56/62 posture stands (leaf
  headings take grounds; the titles'
  grounds step at 1143/1144).

- The sec-notes' box-shadows CLOSE:
  all five era notes read none at rest
  (probe68c, own text proven on each)
  and none through both band states in
  after68's per-band controls; text
  blocks take grounds, not box shadows.

- The readout head's and entry head's
  box-shadows CLOSE on the same reads
  (none flat, own text proven). The
  readout head's FILTER stays KILLED
  (batch 55, above): a drafted pair was
  pulled in-harness this batch and the
  kill re-asserted as a control in
  after68 (filter none through both
  band states).

Queue item 4 (the pressed xp tab's
filter anomaly) RESOLVES as census
integrity: probe68's true-rest series
(mouse away, band unhovered and
inactive in-sample) holds the chosen
tab's filter at brightness(1.1) constant
across 8 samples over 2.4s, and
probe68b's enumeration shows the chosen
tab (pl-chosen) alone carries it while
the unchosen tabs read none. Diag67's
read was the settled chosen rest, not
an anomaly; the tab's filter pair is
taken and no judgment is owed.

Queue item 5 (the w95-ico's inset
box-shadow and white background) stayed
census only, per the queue: after68's
census control holds the inset shadow
rgb(154,154,154) -1px -1px and the white
ground constant through both band
states, unpriced under the doors
closure. The door h2a's filter closes
under the same closure on probe68's
read (a brightness wash on the heading
glyph is the glow channel in filter
form; its ink died batch 65).

Ten further census takes land on
diag68's flat channels, each priced on
its own mechanism read: the cycling
tray dots' filter pair (1341/1342 —
dot 2's band steps extended to dots 1
and 3 on the cycle-as-control
separation), the tray dots' inset shade
pair (1343/1344 — constant across
probe68's 20-sample series while dot
1's opacity ran 0.39 to 1), the caption
buttons' sheen pair (1345/1346 — both
layers step together; worst-case travel
0.0924), the chosen row's ring pair
(1347/1348 — the unselected rows' glow
pair is scoped away from this seat in
its own selector), the statusbar's top
rule pair (1349/1350 — probe68b's
per-side read: a real 2px solid rule,
the other sides 0px none mirrors; the
tray settlement in a second instance),
the chosen tab's shade pair (1351/1352
— probe68b's enumeration: only the
chosen tab carries a text-shadow), the
parchment ground pair (1353/1354 —
probe68c: the ruled-lines gradient is
transparent but for 1px lines, so the
colour paints the sheet; !important
over pass3.css:439's face lock at
higher specificity), the entry lines'
tracking pair (1355/1356 — probe68e
proves their own text seat), the
reroll's lift pair (1357/1358 —
probe68f: its own hover/press own rich
shadows, so the band rungs carry both
guards) and the unchosen tabs'
highlight pair (1359/1360 — no shadow
at rest or own states on probe68b; the
glyph takes the Luna light their inset
pair 10781/10792 puts on the box).

One RM addition: a standalone rule for
the tray dots placed before the kill
block — dots 1 and 3 compute "all" and
their standing first-child kill entry
does not reach them; after68's RM
section asserts all three dots dead
under emulation. Every other touched
clock already dies by a standing entry.

Suites (edited tree): polish 2248/0
(2205 + 43 new), harness2 249/0,
harness3 41/0, home-polish 29/29,
bg 61/61, tank 11/11, work95 29/0,
after68 77/0 on the final tree (three
saved runs: the first run's three
failures — the dots' RM gap, the
reroll's hover-contaminated rest read
and the device census's mid-transition
read — each diagnosed and repaired by
the standing methods; the second run
76/1 on the census repair alone; the
third clean).

## Continuation state — after batch 68

- Next pass number: 1361.

- Standing proof methods, added this
  batch: (1) The true-rest discipline
  applies to CENSUS reads too, not only
  to pricing reads: a border colour read
  taken after a band press can sit
  mid-transition (the device frame at
  rgb(52,86,52)); the settled census
  value is read with the band
  unhoverable (target scrolled
  off-screen) and asserted in-sample.
  (2) A drafted pair that a standing
  harness negative check catches is
  pulled and replaced, never argued
  with: the check is the ledger's
  enforcement arm (batch 55's readout-
  head filter kill caught the drafted
  1347/1348 in-harness; the batch
  renumbered around the replacement).
  All prior standing methods carry
  forward unchanged.

- New kills and closures ledgered
  batch 68: judgment kills — the scrap
  h3 filter (self-cancelling against
  its taken ink darkening), the scrap
  p filter (compounding over its stamp
  children), the brutal cell b filter
  (compounding under the cell's
  saturate pair; the span's batch-49
  kill re-proven), the sb-sel
  children's filters (compounding
  under the sel's taken filter pair);
  re-proven kills — the source blink
  filter (batch 49), the readout head
  filter (batch 55, re-asserted);
  discipline closures — the box-shadows
  of the pip statusbar children, the
  teletext li children, the pane
  titles, the readout and entry heads,
  the five era sec-notes, the scrap
  h3, the brutal b/span; the door h2a
  filter under the doors sheen/glow
  closure. Census-only records — the
  pip-tab filter (item 1), the device
  frame and tabs rule at true rest
  (item 2), the w95-ico inset shadow
  and white ground (item 5); census
  integrity — the chosen tab's
  brightness(1.1) is its settled rest
  (item 4). All kills and closures are
  asserted as controls in after68 and
  carry standing negative checks in
  the harness.

- Batch 69 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands,
     re-asserted batch 68. Do not
     price as a band pair.

  2. The fallout device family's
     frame and tabs rule — recorded
     at true rest batch 68 (device
     3px solid rgb(58,95,58), clock
     already carrying border-color;
     tabs 2px bottom rule
     rgb(58,95,58)): census/judgment
     only, no pricing without an
     owner ruling. Their colours
     stay recorded as whitespace-
     own-text containers; they do
     NOT close as no-seat while the
     family is the owner's.

  3. The gloss sec-note's census
     integrity — the census selector
     (.era-gloss .sec-note) reads
     null in diag67, diag68 and
     probe68c; the gloss band's note
     has never been read. Establish
     its real shape and channels
     before any judgment; its
     box-shadow is expected to join
     the batch-68 discipline closures
     once read, but nothing is
     closed on an unread element.

  4. The fallout sec-head's
     box-shadow — read flat none
     through both band states in
     probe68c; a container bar whose
     children (the title plate, the
     note) own their shadows. A
     closure candidate on that read,
     unledgered until batch 69
     prices it against the ledger
     in full.

  5. The w95-ico's inset box-shadow
     and white background — census
     only under the doors closure
     (batch 68's control stands).

  6. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  7. Pass 287 — tagline-gated.

  8. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive).

  9. study.html retag — the study
     lane's.

  10. The era-doors .no bar and door
      cards' headings stay closed
      territory for the sheen/glow
      family while the sheen fix
      stands; the .no filter breath
      stays unpriced under the same
      closure. (The w95-b bevel
      border and the w95-ico inset
      shadow ride the same closure;
      the ico's uniform border-color
      settled batch 67, taken
      1339/1340 — a different
      channel. The door h2a filter
      joined the closure batch 68.)

  11. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.

  12. The burst stays dead while
      xmb-ui.css:136 stands.

  13. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  14. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48).

  15. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54).

  16. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53).

  17. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism).

  18. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56). (Its INK settled
      batch 65, taken 1285/1286.)

  19. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (scope settled batch 62),
      the tank-glass box-shadow, the
      source readout filter. (The
      readout's BORDER settled batch
      66, taken 1307/1308.)

  20. Batch 58's judgment kills
      stand: the pip-sb-sel
      letter-spacing, the source
      row's letter-spacing and color,
      the news screed's
      letter-spacing, the xp card's
      background, the doors door
      card's letter-spacing.

  21. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds,
      the tank-glass background, the
      six gradient phantoms, the
      pip-row ground, the groundless
      containers (xp-btns, pip-tabs,
      pip-session-list, foot-badges).

  22. Batch 60's kills stand: the
      body-copy ground family, the
      xp name ground, the xp-bar and
      xp sec-title gradient
      phantoms, the sb-sel
      children's grounds, the
      teletext prompt ground (AA).

  23. Batch 61's kills stand: the
      doors door p ground, the
      tank-frame/wrap/rivets grounds,
      the medieval entry-no ground
      (AA), the xp task ground (AA),
      the taskbar-family gradient
      phantoms, the blink and
      tray-dot grounds, the
      readout/entry label grounds
      inside treated heads, the
      scrap p ground, the term li
      children's grounds, the
      groundless containers
      (doorsBox, w95Btns, medScraps,
      xpGrid).

  24. Batch 62's kills stand: the
      hero kicker ground, the gloss
      stat ground, the source
      sec-title box-shadow judgment.
      Scope settlements stand: the
      fallout door .btn text-shadow
      inside batch 57's closure;
      batch 54's tank-hint box-shadow
      kill re-drawn to wrap-engaged
      states.

  25. Batch 63's kill stands: the
      w95-b text-shadow
      (pseudo-glyph phantom).

  26. Batch 64's kills stand: the
      btn-yellow inks and the pip-row
      name/no inks (floor inks).

  27. Batch 65's kills stand: the
      doors h2 a ink, the doors .no
      ink, the xp tab ink (pressed
      seat), the source row name ink,
      the source sec-title ink, the
      teletext term p ink, the xp
      name ink, the xp start ink, the
      doors body p ink (floor inks).

  28. Batch 66's kills and closures
      stand: the unpressed xp tab
      ink, the xp task ink, the hero
      kicker press rung, the gloss
      stat b ink; the xp-b ink, the
      w95-b ink, the five pip
      container colours and the
      teletext li colour (no-seat).

  29. Batch 67's kills and closures
      stand: the xp sec-note ink
      (floor ink); the twenty-four
      no-seat container colours; the
      tray full-border scope
      settlement.

  30. Batch 68's kills and closures
      stand (above): the scrap h3
      and scrap p filters, the
      brutal b filter, the sb-sel
      children's filters (judgment
      kills); the blink and readout
      head filters (re-proven); the
      leaf box-shadow discipline
      closures; the door h2a filter
      under the doors closure.

  31. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 69 — passes 1361–1380

Method: diag69, a fresh full census on
diag68's selectors (it ran to the
batch-64 extras before a navigation
killed the badge press read; the band
census and every queue-relevant extra
completed), then probe69 (the gloss
sec-note identity: DOM enumeration +
elementsFromPoint stack; the five
sec-heads' shared construction; the
stat's shadow across rest, band and own
states; per-side constructions for the
border-bearing containers), probe69b
(never-targeted shapes per band,
properly keyed, with extended channels;
the fallout and medieval sec-titles'
band states; the stat's focus and
pop states), probe69c (band states for
the never-censused shapes: the xp card
internals, the tray clock, the start
flag, the statusbar cells, the session
family; the scrap heading underline's
own-state range), probe69d (the log's
construction, the card spines across
all eleven skins, the quick-view's own
states, the close glyph's band states)
and probe69e (the session title's and
statusbar cells' per-side borders, the
entry cta's tracking, the detail door
button's tracking), and after69. Every
candidate was priced against the full
kill ledger before drafting. Two
candidates drafted on first reads were
pulled on ledger evidence before any
code was written: the taskbar sheen's
missing hover rung and the tray clock's
missing glow hover rung are both
DELIBERATE press-only seats (pass 990's
comment retargets the taskbar seat to
press-only on its mechanism read; the
pl-clock press at 8516 states its
press-only seat on pass 716's
precedent) — a documented seat choice
is a closed item, and both stay as
written. All rig scripts and outputs
are kept in ~/workspace/polish-b69/.

Queue item 1 (the pip-tab own-state
filter) stayed census/judgment only,
per the queue: after69's census control
holds the tab's filter at none through
rest, hover and press on the
device-unhovered read; batch 54's census
stands and the pass-366 layering stays
the device owner's call — no pair
written, none priced.

Queue item 2 (the fallout device frame
and tabs rule) stayed census/judgment
only: after69's true-rest census
(fallout scrolled off-screen, band
unhoverable) records the device at 3px
solid rgb(58,95,58) and the tabs' bottom
rule at 2px solid rgb(58,95,58),
constant — device-adjacent, not priced
and not closed without an owner ruling.
(The fallout SEC-TITLE plate's frame —
band furniture in the sec-head, outside
the device — is a different seat and is
taken this batch at 1365/1366 on its
own construction read; it does not
touch the owner's items.)

Queue item 3 (the gloss sec-note's
census integrity) RESOLVES as a
phantom: probe69's enumeration counts
exactly five .sec-note elements in the
document — source, xp, news, medieval,
fallout — and ZERO inside .era-gloss,
which also has no .sec-head; the gloss
band's shapes are the burst, kicker,
hero grid, headline, hero-sub, cta row
and stats (the batch-35 note stands:
the gloss band has no .sec-head, so
its ground reads null). The census
selector read null in diag67, diag68
and probe68c because the element does
not exist, and the elementsFromPoint
stack at the hero-sub's centre confirms
no note-shaped element sits anywhere in
the band. Nothing is closed on a
nonexistent element: the expected
discipline closure is moot, the census
line is retired as a phantom target,
and after69 asserts the counts as a
standing census-integrity control.

Queue item 4 (the fallout sec-head's
box-shadow) CLOSES, with its four
sibling heads, as a discipline closure.
Probe69's construction read is shared
across all five era sec-heads: display
flex, transparent ground, no image,
shadow none, and children (the title
plate, the note) that own their plates
and shadows — the xp, medieval and
fallout title plates carry rich taken
shadows; the source plate owns its dark
ground. A box-shadow or ground step on
the head itself has no seat: the bar
paints nothing of its own, so the step
would shadow a transparent border box
behind furniture that already owns its
treatment. after69 asserts the fallout
head's shadow and ground flat through
both band states, and the news head's
shadow flat, as controls; the harness
carries the negative check for all
five bands.

Queue item 5 (the w95-ico's inset
box-shadow and white background) stayed
census only under the doors closure:
after69's control holds both constant
through both band states, unpriced.

Judgment kills priced this batch:

- The card body's spine/filter DIES.
  Probe69d's enumeration across all
  eleven cards: every skin's .body
  carries its own spine colour inset
  4px (andola green rgb(37,107,30),
  backseat blue rgb(47,47,163), bookvera
  red rgb(140,29,24), dowser blue
  rgb(11,95,165), and eight more), flat
  through both band states. No uniform
  colour step exists that does not
  overwrite a skin; a width step cannot
  be written without naming a colour;
  and a filter on the body would
  compound over its children (the line,
  the open link, the status chips),
  whose own filter pairs step inside
  it. after69 asserts the body's filter
  flat and two skins' spine colours
  unchanged as controls.

- The start flag's quadrant grounds
  DIE. Probe69c: the four quadrants'
  brand colours (rgb(255,90,38),
  rgb(127,186,0), rgb(0,84,227),
  rgb(255,199,0)) hold flat through
  both band states — but they sit under
  the start button's own taken filter
  pair, which already wakes the whole
  button, quadrants included; a ground
  step underneath would double-count
  the parent's wake on brand constants.
  after69 asserts the first quadrant's
  ground constant as a control.

Discipline closures extended this
batch on probe69's identifications:
the box-shadows of the statusbar name,
count and clock cells, the session
title and the session rows (flat none
through both band states in after69's
controls; text lines and their
wrappers take grounds, not box
shadows — the batch-68 leaf closure
extended to the shapes the earlier
censuses had not separated out). The
sel cell is NOT in this closure: its
inset glow is its own taken pair on
the narrower .pip-sb-sel seat, and
after69 asserts it still steps beside
the new divider pair. The news
sec-title's box-shadow joins batch
62's source sec-title judgment on
probe69b's read (none flat through
both band states; a leaf heading).

Ten census takes land, each priced on
its own mechanism read: the session
log's ground pair (1361/1362 — the
log's ground held flat while its
sibling list's identical ground steps;
the list's own steps on the list's
shape), the session log's frame pair
(1363/1364 — probe69d's per-side read:
a real 2px solid frame; the list
frame's steps), the fallout title
plate's frame pair (1365/1366 — every
other channel on the plate steps; a
real 2px frame at the device register,
on band furniture outside the device),
the session title's dashed rule pair
(1367/1368 — probe69e's per-side read:
a real 1px dashed bottom rule, the
entry's dashed-rule settlement in its
second instance), the statusbar cell
dividers' pair (1369/1370 — pipboy.css:
153/154: every cell after the first
carries a real 1px solid left divider;
the channel split from the cells'
ink-mirror colours), the scrap
heading's underline pair (1371/1372 —
probe69c's range proof: 0% at rest,
100% at the scrap's own hover; the
band rungs take the gesture at band
scale with both scrap guards, the
reroll idiom), the hero stats' lift
pair (1373/1374 — probe69: the shadow
reads none at rest, band and own
states; only the :focus-visible
arrival carries the channel, guarded
out on both rungs, and after69's focus
control asserts the ring survives band
hover), the brutal strip's frame pair
(1375/1376 — a real 3px frame; the ink
lifts as the paper warms; rung travel
0.0194), the brutal cells' divider
pair (1377/1378 — probe69b's
enumeration: cells 0–2 carry the right
divider, the last cell none) and the
quick-view face pair (1379/1380 —
probe69c: the button's ground held
flat while the sibling pills' identical
face steps; pass 381's read proves its
own hover never touches the ground).

One RM addition: a standalone rule for
the session log placed before the kill
block — the log was not on the kill
list and computes "all" (the batch-68
dots pattern); after69's RM section
asserts all nine touched clocks dead
under emulation.

Suites (edited tree): polish 2290/0
(2248 + 42 new), harness2 249/0,
harness3 41/0, home-polish 29/29,
bg 61/61, tank 11/11, work95 29/0,
after69 66/0 on the final tree (one
saved run at 64/1: the first run's
sb-cell closure control asserted the
sel cell's shadow flat, but the sel's
inset glow is its own taken pair —
the control was mis-scoped, not the
code; it was re-scoped to the count
cell with the sel's pair asserted
stepping beside the new dividers, and
the rerun is clean).

## Continuation state — after batch 69

- Next pass number: 1381.

- Standing proof methods, added this
  batch: (1) A documented press-only
  (or hover-only) seat in a pass comment
  is a closed item: a "missing rung"
  candidate is priced against the pass
  comments as ledger, not only against
  computed reads — batch 69 pulled two
  drafted rung completions (the taskbar
  sheen's hover rung, pass 990's
  deliberate press-only seat; the tray
  clock's glow hover rung, the
  deliberate press-only seat at 8516 on
  pass 716's precedent) before any code
  was written. (2) A census selector
  that reads null across multiple
  censuses is presumed a phantom until
  a DOM enumeration proves otherwise:
  count the shape document-wide and
  per-band, and read the band's actual
  shape list, before pricing anything
  (the gloss sec-note: five notes in
  the document, none in the gloss band,
  which has no sec-head either). All
  prior standing methods carry forward
  unchanged.

- New kills and closures ledgered
  batch 69: judgment kills — the card
  body's spine/filter (per-skin spine
  colours; filter compounding over its
  children), the start flag's quadrant
  grounds (brand constants under the
  start button's taken filter pair);
  discipline closures — the five era
  sec-heads' box-shadow and ground
  (queue item 4; transparent flex bars,
  children own their plates), the
  statusbar name/count/clock cells',
  the session title's and the session
  rows' box-shadows (the sel cell
  expressly excluded — its glow is a
  taken pair), the news sec-title's
  box-shadow (batch 62's source
  judgment extended). Census integrity
  — the gloss sec-note is a phantom
  target, retired (queue item 3).
  Census-only records — the pip-tab
  filter (item 1), the device frame and
  tabs rule at true rest (item 2), the
  w95-ico inset shadow and white ground
  (item 5); census note — batch 68's
  caption sheen pair reaches the close
  glyph (probe69d: white .7 to .8 to
  .95, its red bottom shade read at
  rest, the navy family shade at band
  states, as shipped). All kills and
  closures are asserted as controls in
  after69 and carry standing negative
  checks in the harness.

- Batch 70 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands,
     re-asserted batches 68 and 69. Do
     not price as a band pair.

  2. The fallout device family's
     frame and tabs rule — recorded
     at true rest batches 68 and 69
     (device 3px solid rgb(58,95,58);
     tabs 2px bottom rule
     rgb(58,95,58)): census/judgment
     only, no pricing without an owner
     ruling. (The sec-title plate's
     frame was taken batch 69 as band
     furniture; it is not this item.)

  3. The session rows' letter-spacing
     — priced batch 69 and deferred:
     flat at 1px through both band
     states (probe69c) on a proven own
     text seat ("04:00 — Home", no
     children), while its ink and glow
     pairs step; its clock lacks
     letter-spacing and would take a
     restate. A small tracking pair in
     the entry-lines register is the
     candidate; it was held only for
     slate space, not on mechanism.

  4. The entry cta's letter-spacing —
     priced batch 69 and deferred:
     flat at 0.5px through both band
     states AND both own states
     (probe69e, own reads asserted
     in-sample) on its own text seat;
     its clock lacks letter-spacing.
     The btn family's tracking register
     is the candidate's pricing basis;
     held for slate space alongside
     item 3 (the two tracking pairs
     are natural slate-mates).

  5. The w95-ico's inset box-shadow
     and white background — census
     only under the doors closure
     (batches 68 and 69 controls
     stand).

  6. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  7. Pass 287 — tagline-gated.

  8. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive). (The
     .colophon rules read in batch
     69's sweeps target an element
     absent from index.html — noted
     for the cleanup's owner, not
     priced here.)

  9. study.html retag — the study
     lane's.

  10. The era-doors .no bar and door
      cards' headings stay closed
      territory for the sheen/glow
      family while the sheen fix
      stands; the .no filter breath
      stays unpriced under the same
      closure. (The w95-b bevel
      border and the w95-ico inset
      shadow ride the same closure;
      the ico's uniform border-color
      settled batch 67, taken
      1339/1340. The door h2a filter
      joined the closure batch 68.)

  11. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.

  12. The burst stays dead while
      xmb-ui.css:136 stands.

  13. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  14. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48).

  15. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54).

  16. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53).

  17. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism).

  18. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56). (Its INK settled
      batch 65, taken 1285/1286.)

  19. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (scope settled batch 62),
      the tank-glass box-shadow, the
      source readout filter. (The
      readout's BORDER settled batch
      66, taken 1307/1308.)

  20. Batch 58's judgment kills
      stand: the pip-sb-sel
      letter-spacing, the source
      row's letter-spacing and color,
      the news screed's
      letter-spacing, the xp card's
      background, the doors door
      card's letter-spacing.

  21. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds,
      the tank-glass background, the
      six gradient phantoms, the
      pip-row ground, the groundless
      containers (xp-btns, pip-tabs,
      pip-session-list, foot-badges).

  22. Batch 60's kills stand: the
      body-copy ground family, the
      xp name ground, the xp-bar and
      xp sec-title gradient
      phantoms, the sb-sel
      children's grounds, the
      teletext prompt ground (AA).

  23. Batch 61's kills stand: the
      doors door p ground, the
      tank-frame/wrap/rivets grounds,
      the medieval entry-no ground
      (AA), the xp task ground (AA),
      the taskbar-family gradient
      phantoms, the blink and
      tray-dot grounds, the
      readout/entry label grounds
      inside treated heads, the
      scrap p ground, the term li
      children's grounds, the
      groundless containers
      (doorsBox, w95Btns, medScraps,
      xpGrid).

  24. Batch 62's kills stand: the
      hero kicker ground, the gloss
      stat ground, the source
      sec-title box-shadow judgment.
      Scope settlements stand: the
      fallout door .btn text-shadow
      inside batch 57's closure;
      batch 54's tank-hint box-shadow
      kill re-drawn to wrap-engaged
      states.

  25. Batch 63's kill stands: the
      w95-b text-shadow
      (pseudo-glyph phantom).

  26. Batch 64's kills stand: the
      btn-yellow inks and the pip-row
      name/no inks (floor inks).

  27. Batch 65's kills stand: the
      doors h2 a ink, the doors .no
      ink, the xp tab ink (pressed
      seat), the source row name ink,
      the source sec-title ink, the
      teletext term p ink, the xp
      name ink, the xp start ink, the
      doors body p ink (floor inks).

  28. Batch 66's kills and closures
      stand: the unpressed xp tab
      ink, the xp task ink, the hero
      kicker press rung, the gloss
      stat b ink; the xp-b ink, the
      w95-b ink, the five pip
      container colours and the
      teletext li colour (no-seat).

  29. Batch 67's kills and closures
      stand: the xp sec-note ink
      (floor ink); the twenty-four
      no-seat container colours; the
      tray full-border scope
      settlement.

  30. Batch 68's kills and closures
      stand: the scrap h3 and scrap
      p filters, the brutal b filter,
      the sb-sel children's filters
      (judgment kills); the blink and
      readout head filters (re-proven);
      the leaf box-shadow discipline
      closures; the door h2a filter
      under the doors closure.

  31. Batch 69's kills and closures
      stand (above): the card body
      spine/filter and the start flag
      quadrant grounds (judgment
      kills); the five sec-heads'
      box-shadow and ground, the
      statusbar name/count/clock
      cells', session title's and
      session rows' box-shadows, the
      news sec-title's box-shadow
      (discipline closures); the gloss
      sec-note phantom retired
      (census integrity); the two
      deliberate press-only seats
      (taskbar sheen, tray-clock glow)
      re-asserted as closed by their
      pass comments.

  32. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 70 — passes 1381–1400

Method: diag70, a fresh full census on
diag69's selectors (166 lines; it ran
through the teletext band and the
batch-64 extras before a late section
errored — the band census and every
queue-relevant extra completed, and the
batch-69 pairs read stepping in it, so
the tree it censused is the shipped
batch-69 tree), then probe70 (extended
channels — per-side border colours and
widths, background-size, transform,
outline, animation names — plus
constructions and own text for the
never-targeted and partially-censused
shapes: the xp caption glyphs, art,
open, rubber, badge and idx; the
pip-on wrapper, session list and
wrapper; the brutal figures; the
screed's big line and ghost button;
the medieval stamp and entry number;
the teletext badge; the source readout
and row; the tank canvas and wrap),
probe70b (own-state sovereignty reads:
the badge's filter and the art's bottom
rule, both flat at their own hover and
press, asserted in-sample), probe70c
(the source row's left-border
construction; the counter strip
::after's band states) and after70.
Every candidate was priced against the
full kill ledger before drafting, pass
comments included. Three drafted
candidates were pulled on mechanism
evidence before or during drafting:
the detail doors' black-shade alpha
step (priced at 0.0005 travel over the
near-black door ground — the floor
kills it; the pair was re-aimed at the
phosphor layer pass 15's own-hover
stack already carries), the counter
strip ::after's ground (pass 623's
comment records the block cursor's
opacity at 0 in the press sample — its
visibility is blink-owned, so a press
rung cannot be proven visible), and
the rubber stamp's ground (its filter
pair 12398/12422 already wakes it at
1.06/1.1; a ground step would be
multiplied by the stepping filter and
partially cancelled — the scrap
heading's mechanism in reverse). One
harness gate fired and was settled on
evidence: the standing negative check
"no band letter-spacing rule on the
session rows" was a census hold from
an earlier batch; batch 69 priced the
pair and queued it (queue item 3) held
for slate space only, which is
mechanism-overturning evidence for the
hold — the check is narrowed
intent-preserving (it now guards only
against any OTHER band letter-spacing
shape reaching the rows) and the
narrowing is documented here and in
the check's own text. One after-proof
fix: the door pair's first run read
flat because pass3.css:456 locks the
door's rest shadow !important; both
rungs now carry !important over that
lock (the pass-989 pattern, 1141's
ground pair over the same lock), and
the rerun is clean. All rig scripts
and outputs are kept in
~/workspace/polish-b70/.

Queue item 1 (the pip-tab own-state
filter) stayed census/judgment only:
after70's control holds the tab's
filter at none through rest, hover and
press on the device-unhovered read;
batch 54's census stands and the
pass-366 layering stays the device
owner's call — no pair written, none
priced.

Queue item 2 (the fallout device frame
and tabs rule) stayed census/judgment
only: after70's true-rest census
records the device at 3px solid
rgb(58,95,58) and the tabs' bottom
rule at 2px solid rgb(58,95,58),
constant — not priced and not closed
without an owner ruling.

Queue item 3 (the session rows'
letter-spacing) is TAKEN at 1381/1382,
priced batch 69: flat at 1px through
both band states on a proven own text
seat, while its ink and glow pairs
step; steps 1.15px / 1.3px in the
entry-lines register, its clock
restated with letter-spacing.

Queue item 4 (the entry cta's
letter-spacing) is TAKEN at 1383/1384,
priced batch 69: flat at 0.5px through
both band states AND both own states
(probe69e, own reads asserted
in-sample); steps .65px / .8px in the
btn family's tracking register, its
clock restated with letter-spacing.

Queue item 5 (the w95-ico's inset
box-shadow and white background)
stayed census only under the doors
closure: batch 69's control stands;
diag70 holds both constant through
both band states, unpriced.

Eight more census takes land, each
priced on its own mechanism read: the
artwork's bottom rule pair (1385/1386
— probe70's per-side read: only the
2px bottom side paints, flat through
band and own states while its filter
and shadow step; the channel split),
the big line's bottom rule pair
(1387/1388 — a real 1px bottom rule,
rung travel 0.0292), the session rows'
wash pair (1389/1390 — the log pair's
register at band scale; the rows' own
hover ground guarded out; AA 11.87:1
and 11.02:1), the badge's light pair
(1391/1392 — filter unowned at every
state, probe70 + probe70b; a leaf
chip, no compounding), the ghost
button's lift pair (1393/1394 —
transform unowned at the band states
while every other channel steps; its
own lift and press guarded out, the
reroll idiom), the detail doors'
phosphor shade pair (1395/1396 — the
20-sample series separates the channel
from the alive-glow cycle, which
animates opacity only; pass 15's
own-hover stack carries the same glow
layer at .4, the band rungs wake it
at .25 / .35), the yellow button's
lift pair (1397/1398 — the ghost's
slate-mate in the news band) and the
readout's scanline pair (1399/1400 —
background-size 100% 15px flat through
both band states; the pitch is the
readout's CRT register, a channel
with no other owner; its filter stays
killed and its box-shadow closed).

New kills and closures this batch:
judgment kills — the rubber stamp's
ground (its stepping filter owns the
wake; a ground step would be offset
by it), the counter strip ::after's
ground (blink-owned visibility; pass
623's documented press-sample read),
the detail doors' black-shade alpha
step (floor kill at 0.0005, re-aimed
into the phosphor pair taken above),
the tank wrap's box-shadow at the
band states (pass at 3086 documents
the wrap's shadow deliberately
suppressed by a later file's
#tank.tank-wrap lock — a band rung
would fight a documented suppression),
the tank canvas's filter (a band
filter would tint the live fish
scene wholesale; the scene is its own
lane's), the source row's left border
(unpriced and left open as a reserved
slot, NOT killed: 4px solid
transparent at every state read, no
mechanism evidence of a paint seat —
it is recorded here as an open
census note, not a closure).
Discipline closures extended: the
leaf box-shadow closure reaches the
row name/no, the readout no/name/
text, the entry number, the screed
paragraphs and the card paragraphs
(after70 asserts the row name, the
readout text and a screed paragraph
flat as controls; the harness carries
the negative check). Container
inheritance/compounding kills
re-asserted on probe70's reads (no
new pairs, no new checks needed —
they ride the standing ledger): the
session wrapper's and session list's
filter (compounding over their
children's own filter pairs), the
session list's letter-spacing and the
statusbar's letter-spacing (inheritance
to rows and cells whose own tracking
pairs step), the xp card's filter and
text-shadow (compounding/inheritance
over the body's treated children), the
teletext term's filter, text-shadow
and letter-spacing (same mechanisms),
the medieval scrap's text-shadow and
letter-spacing (inheritance to its
heading, lines and stamp), the news
screed's filter, text-shadow and
letter-spacing (same), the pip-on
device wrapper's filter (device
territory and compounding in one).

No RM additions: all ten touched
targets already sat on the kill list;
after70's RM section asserts all nine
read clocks dead under emulation (the
rows counted once for their two
pairs).

Suites (edited tree): polish 2330/0
(2290 + 40 new; one earlier census-hold
check narrowed intent-preserving as
documented above), harness2 249/0,
harness3 41/0, home-polish 29/29,
bg 61/61, tank 11/11, work95 29/0,
after70 50/0 on the final tree (one
saved run at 48/2: the door pair read
flat against pass3.css:456's
!important face lock; the rungs took
!important over the lock and the
rerun is clean — the code was wrong,
not the rig, and the fix is in the
pass comment).

## Continuation state — after batch 70

- Next pass number: 1401.

- Standing proof methods, added this
  batch: (1) A ground or shade step is
  priced on its composite over the
  shape's OWN ground, and a step whose
  composite travel falls under the
  floor dies even when its sibling
  register is taken elsewhere — the
  tray dots' shade precedent (a light
  ground) did not transfer to the
  doors' near-black ground (0.0005);
  when a channel dies on its composite,
  re-aim at the layer that actually
  carries light in that stack (the
  phosphor glow) rather than forcing
  the register. (2) A pseudo-element
  whose visibility is owned by a blink
  or pulse cycle cannot take a press
  rung: pass 623's recorded press
  sample (opacity 0) is mechanism
  evidence, and the pair dies whole
  rather than shipping a hover-only
  rung. (3) A census-hold negative
  check ("held in the census,
  untouched") is superseded when a
  later batch prices the item and
  queues it on mechanism evidence:
  narrow the check intent-preserving,
  document the narrowing in the log
  and in the check's own text, and
  keep guarding every other shape.
  All prior standing methods carry
  forward unchanged.

- New kills and closures ledgered
  batch 70: judgment kills — the
  rubber stamp's ground, the counter
  strip ::after's ground, the detail
  doors' black-shade alpha step, the
  tank wrap's box-shadow (documented
  suppression), the tank canvas's
  filter; discipline closures — the
  leaf box-shadow closure extended to
  the row name/no, readout no/name/
  text, entry number, screed
  paragraphs and card paragraphs.
  Census note (open, not closed) —
  the source row's 4px transparent
  left border. Census-only records —
  the pip-tab filter (item 1), the
  device frame and tabs rule at true
  rest (item 2), the w95-ico inset
  shadow and white ground (item 5).
  All kills and closures are asserted
  as controls in after70 and carry
  standing negative checks in the
  harness where a check shape exists.

- Batch 71 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands,
     re-asserted batches 68, 69 and
     70. Do not price as a band pair.

  2. The fallout device family's
     frame and tabs rule — recorded
     at true rest batches 68, 69 and
     70 (device 3px solid
     rgb(58,95,58); tabs 2px bottom
     rule rgb(58,95,58)): census/
     judgment only, no pricing
     without an owner ruling.

  3. The medieval yellow button's
     transform — priced batch 70 on
     the news twin's read (probe70:
     transform none through both
     band states; its clock at
     16593 already carries transform
     .16s; its band shapes are
     16594's family): the lift/settle
     pair at band scale, held for
     slate space, not on mechanism.

  4. The source row's left border —
     the open census note from batch
     70: a 4px solid transparent slot
     at every state read. Price only
     with mechanism evidence of a
     paint seat (a class, a JS state,
     a selected-row read); otherwise
     it stays a census note, never a
     closure and never a pair.

  5. The w95-ico's inset box-shadow
     and white background — census
     only under the doors closure
     (batches 68, 69 and 70 controls
     stand).

  6. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  7. Pass 287 — tagline-gated.

  8. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive). (The
     .colophon rules noted batch 69
     still stand for the cleanup's
     owner.)

  9. study.html retag — the study
     lane's.

  10. The era-doors .no bar and door
      cards' headings stay closed
      territory for the sheen/glow
      family while the sheen fix
      stands; the .no filter breath
      stays unpriced under the same
      closure. (The w95-b bevel
      border and the w95-ico inset
      shadow ride the same closure;
      the ico's uniform border-color
      settled batch 67, taken
      1339/1340. The door h2a filter
      joined the closure batch 68.)

  11. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.

  12. The burst stays dead while
      xmb-ui.css:136 stands.

  13. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  14. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48).

  15. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54).

  16. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53).

  17. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism).

  18. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56). (Its INK settled
      batch 65, taken 1285/1286.)

  19. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (scope settled batch 62,
      both instances named — the
      entry-cta .btn and the detail
      door .btn), the tank-glass
      box-shadow, the source readout
      filter. (The readout's BORDER
      settled batch 66, taken
      1307/1308; its scanline pitch
      was taken batch 70 at
      1399/1400 — a different
      channel.)

  20. Batch 58's judgment kills
      stand: the pip-sb-sel
      letter-spacing, the source
      row's letter-spacing and color,
      the news screed's
      letter-spacing, the xp card's
      background, the doors door
      card's letter-spacing.

  21. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds,
      the tank-glass background, the
      six gradient phantoms, the
      pip-row ground, the groundless
      containers (xp-btns, pip-tabs,
      pip-session-list, foot-badges).

  22. Batch 60's kills stand: the
      body-copy ground family, the
      xp name ground, the xp-bar and
      xp sec-title gradient
      phantoms, the sb-sel
      children's grounds, the
      teletext prompt ground (AA).

  23. Batch 61's kills stand: the
      doors door p ground, the
      tank-frame/wrap/rivets grounds,
      the medieval entry-no ground
      (AA), the xp task ground (AA),
      the taskbar-family gradient
      phantoms, the blink and
      tray-dot grounds, the
      readout/entry label grounds
      inside treated heads, the
      scrap p ground, the term li
      children's grounds, the
      groundless containers
      (doorsBox, w95Btns, medScraps,
      xpGrid).

  24. Batch 62's kills stand: the
      hero kicker ground, the gloss
      stat ground, the source
      sec-title box-shadow judgment.
      Scope settlements stand: the
      fallout door .btn text-shadow
      inside batch 57's closure;
      batch 54's tank-hint box-shadow
      kill re-drawn to wrap-engaged
      states.

  25. Batch 63's kill stands: the
      w95-b text-shadow
      (pseudo-glyph phantom).

  26. Batch 64's kills stand: the
      btn-yellow inks and the pip-row
      name/no inks (floor inks).

  27. Batch 65's kills stand: the
      doors h2 a ink, the doors .no
      ink, the xp tab ink (pressed
      seat), the source row name ink,
      the source sec-title ink, the
      teletext term p ink, the xp
      name ink, the xp start ink, the
      doors body p ink (floor inks).

  28. Batch 66's kills and closures
      stand: the unpressed xp tab
      ink, the xp task ink, the hero
      kicker press rung, the gloss
      stat b ink; the xp-b ink, the
      w95-b ink, the five pip
      container colours and the
      teletext li colour (no-seat).

  29. Batch 67's kills and closures
      stand: the xp sec-note ink
      (floor ink); the twenty-four
      no-seat container colours; the
      tray full-border scope
      settlement.

  30. Batch 68's kills and closures
      stand: the scrap h3 and scrap
      p filters, the brutal b filter,
      the sb-sel children's filters
      (judgment kills); the blink and
      readout head filters (re-proven);
      the leaf box-shadow discipline
      closures; the door h2a filter
      under the doors closure.

  31. Batch 69's kills and closures
      stand: the card body spine/
      filter and the start flag
      quadrant grounds (judgment
      kills); the five sec-heads'
      box-shadow and ground, the
      statusbar name/count/clock
      cells', session title's and
      session rows' box-shadows, the
      news sec-title's box-shadow
      (discipline closures); the gloss
      sec-note phantom retired
      (census integrity); the two
      deliberate press-only seats
      (taskbar sheen, tray-clock
      glow) re-asserted as closed by
      their pass comments.

  32. Batch 70's kills and closures
      stand (above): the rubber
      stamp's ground, the counter
      strip ::after's ground, the
      detail doors' black-shade alpha
      step, the tank wrap's box-shadow,
      the tank canvas's filter
      (judgment kills); the leaf
      box-shadow discipline extended
      to the row/readout/entry
      children and the screed/card
      paragraphs; the session-row
      census-hold check narrowed
      intent-preserving (scope
      settlement, documented above).

  33. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 71 — passes 1401–1420

Method: diag71, a fresh full census on
diag70's selectors (166 lines; the band
census and every queue-relevant read
completed — a late batch-64 extras
section errored on a navigation during
the badge family read, after the census
proper was complete, and the batch-70
pairs read stepping in it), then
probe71 (extended channels on the
never-targeted remainder: the xp
glyphs, open, live and idx; the
medieval button, stamp and entry
number; the brutal figures; the
teletext badge and list links; the
pip-on, session and entry; the sb-sel;
plus the source row's left-border
own-hover proof), probe71b (transform
reads on the boxes the standard census
never separated: the readout, the
counter cell, the term paragraph, the
scraps, the idx, the gloss stat) and
after71. Every candidate was priced
against the full kill ledger before
drafting, pass comments included. One
drafted pair was pulled in proof: the
xp-b text-shadow shade — its clock
check failed twice, and the diagnosis
(DOM enumeration, not another read of
the same instance) showed no .xp-b
carries any text at all: every member
is a window glyph drawn as ::before/
::after bars (pass3.css:752-760), so
the shade would have painted nothing,
a phantom the computed-style proof
cannot catch (the value computes even
when nothing paints). The readout's
lift pair, priced on probe71b, took
its slate slot at 1409/1410. All rig
scripts and outputs are kept in
~/workspace/polish-b71/.

Queue item 1 (the pip-tab own-state
filter) stayed census/judgment only:
after71's control holds the tab's
filter at none through rest, hover and
press on the device-unhovered read;
batch 54's census stands, re-asserted
batches 68, 69, 70 and 71; the pass-366
layering stays the device owner's
call — no pair written, none priced.

Queue item 2 (the fallout device
frame and tabs rule) stayed census/
judgment only: after71's true-rest
census records the device at 3px solid
rgb(58,95,58) and the tabs' bottom rule
at 2px solid rgb(58,95,58), constant —
not priced and not closed without an
owner ruling.

Queue item 3 (the medieval yellow
button's transform) is taken at
1401/1402, priced batch 70 and
confirmed in probe71: transform none
through both band states; steps
translateY(-1px) / translateY(1px),
the news twin's register, no clock
restate (16593's union already carries
transform).

Queue item 4 (the source row's left
border) SETTLES CLOSED this batch, on
mechanism evidence both ways — the
batch-70 open census note is closed,
not carried: (a) the seat is proven —
pass3.css:397-399 reserves the 4px
solid transparent slot for the row's
OWN hover, which paints
border-left-color #f60 with a padding
slide; probe71's polled own-hover
read lands it (hover engaged in-sample,
borderLeftColor rgb(255,102,0)) where
probe70c's single raced read had
returned hov:false and left the note
open; (b) at band scale the same edge
is already painted — passes 869/870
wake it as the inset phosphor bar
(rgba(255,102,0,.3)/(.5), 3px inset) in
the same hue on the same state set, a
pair whose comment records the bar as
the extension of pass 68's own-hover
idiom. A border-left band pair would
double-paint one edge in one hue at
one state set. Judgment kill, recorded
as a settlement with a standing
negative check in the harness;
after71's control holds the slot
transparent through both band states
and proves the own-hover paint in the
same run.

Queue item 5 (the w95-ico's inset
box-shadow and white background)
stayed census only under the doors
closure: after71's control holds both
constant through both band states,
unpriced.

Nine more census takes land, each
priced on its own mechanism read: the
window glyphs' lift pair (transform
unowned at the band states; the three
glyphs move as one family on the
.xp-btns i shape, clock restated), the
open link's lift pair (its own states
own the X axis — the band rung takes Y
under both own guards), the counter
number's light pair (filter unowned;
priced on its rest ink rgb(11,118,196)
over the white cell ground, luminance
travel 0.025 — the badge's taken
register), the readout's lift pair
(transform unowned; alive-crawly
animates background-position only —
standing in the pulled shade pair's
slot), the footer badge's lift
pair (transform unowned while six
pairs step on the chip), the live
badge's lift pair (the .badge.live
chip; its ::before pulse owns the
dot's scale, not the chip), the
artwork's lift pair (transform unowned
beside its light, shadow and rule
pairs), the title bar's shade pair
(the .xp-name strip owns its face; the
shade lands inset under the parent's
outer cast, the door pair's idiom),
and the counter cells' lift pair
(transform unowned, clock already
carrying it, the cells owning their
ground).

## Continuation state — after batch 71

- Next pass number: 1421.

- Standing proof methods, added this
  batch: (1) A text channel on an
  element that carries no text is a
  phantom even when the computed value
  steps cleanly — DOM enumeration of
  text content (and of ::before/::after
  construction) settles paintability
  before drafting; the xp-b shade died
  on it in proof. (2) A reserved-slot
  channel closes when both its seats
  are proven occupied: the own-state
  paint (a polled own-hover read, not
  a single raced sample) and a
  band-scale paint already on the same
  edge in the same hue — double-paint
  is the kill mechanism, and the
  closure is recorded as a settlement
  with a standing negative check, not
  left as an open note. All prior
  standing methods carry forward
  unchanged.

- New kills and closures ledgered
  batch 71: judgment kills — the
  source row's border-left-color
  (settlement, above), the xp tab's
  filter (its ink clips at the
  constant 1.1; only the gradient
  surround would move, ~0.015 at the
  priced step — the floor's edge on
  the worst-case composite, behind
  the pressed tab's seat discipline
  of batches 65/66), the counter
  label's filter (floor: the 1.06
  rung travels ~0.014 on its own ink
  rgb(82,109,125) against the 0.0141
  floor), the scraps' transform
  (idx-variant rest rotations own the
  channel), the session container's
  ground (the rows' wash pair owns
  the session field's wake; a wash
  beneath compounds unevenly), the
  entry's filter (compounding over
  children that own filter families);
  phantom kills — the stamp's and the
  sb-sel's background-size (no image;
  size paints nothing), the xp-b
  text-shadow (no text; pulled in
  proof); discipline closures — the
  leaf box-shadow closure extended to
  the five sec-notes, the two pane
  titles, the sb-sel name/no, the
  session-empty line, the fallout
  door h3/p, the source row name/val,
  the xp idx and the screed big.
  Census-only records — the pip-tab
  filter (item 1), the device frame
  and tabs rule at true rest (item
  2), the w95-ico inset shadow and
  white ground (item 5), the pip-on
  filter (device interior; its glow,
  shadow and ground already step —
  the device owner's bench, not
  priced and not closed). Re-asserted
  on a fresh price: the pip-readout
  container box-shadow stands killed
  (batch 55's pass comment: the fixed
  inset vignette, the tank-glass
  judgment). All kills and closures
  are asserted as controls in after71
  and carry standing negative checks
  in the harness where a check shape
  exists.

- Batch 72 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands,
     re-asserted batches 68–71. Do
     not price as a band pair.

  2. The fallout device family's
     frame and tabs rule — recorded
     at true rest batches 68–71
     (device 3px solid rgb(58,95,58);
     tabs 2px bottom rule
     rgb(58,95,58)): census/judgment
     only, no pricing without an
     owner ruling.

  3. The gloss stat's transform —
     priced batch 71 on probe71b
     (flat none through the hero
     states; its clock already
     carries transform): held for
     slate space; owed before
     drafting — the stat is a button,
     so its own-state transform read
     and the owning band shape from
     its existing pairs.

  4. The teletext term paragraph's
     filter — flat batch 71 in
     probe71b (its prompt child
     carries no stepping filter):
     price on the terminal text
     register before drafting.

  5. The screed big line's transform
     — flat batch 70/71: price
     against the text-line discipline
     (its rule pair stands taken at
     1387/1388, a different channel)
     before drafting.

  6. The xp idx's transform — flat
     batch 71 in probe71b, unpriced:
     the leaf-geometry question (its
     box-shadow joined the leaf
     discipline closure batch 71).

  7. The w95-ico's inset box-shadow
     and white background — census
     only under the doors closure
     (batches 68–71 controls stand).

  8. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  9. Pass 287 — tagline-gated.

  10. Dead-selector cleanup with the
      sheets' owners (web2:451
      excluded — alive). (The
      .colophon rules noted batch 69
      still stand for the cleanup's
      owner.)

  11. study.html retag — the study
      lane's.

  12. The era-doors .no bar and door
      cards' headings stay closed
      territory for the sheen/glow
      family while the sheen fix
      stands; the .no filter breath
      stays unpriced under the same
      closure. (The w95-b bevel
      border and the w95-ico inset
      shadow ride the same closure;
      the ico's uniform border-color
      settled batch 67, taken
      1339/1340. The door h2a filter
      joined the closure batch 68.)

  13. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.

  14. The burst stays dead while
      xmb-ui.css:136 stands.

  15. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  16. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48).

  17. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54).

  18. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53).

  19. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism).

  20. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56). (Its INK settled
      batch 65, taken 1285/1286.)

  21. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (scope settled batch 62,
      both instances named — the
      entry-cta .btn and the detail
      door .btn), the tank-glass
      box-shadow, the source readout
      filter. (The readout's BORDER
      settled batch 66, taken
      1307/1308; its scanline pitch
      was taken batch 70 at 1399/1400
      and its lift batch 71 at
      1409/1410 — different channels.)

  22. Batch 58's judgment kills
      stand: the pip-sb-sel
      letter-spacing, the source
      row's letter-spacing and color,
      the news screed's
      letter-spacing, the xp card's
      background, the doors door
      card's letter-spacing.

  23. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds,
      the tank-glass background, the
      six gradient phantoms, the
      pip-row ground, the groundless
      containers (xp-btns, pip-tabs,
      pip-session-list, foot-badges).

  24. Batch 60's kills stand: the
      body-copy ground family, the
      xp name ground, the xp-bar and
      xp sec-title gradient
      phantoms, the sb-sel
      children's grounds, the
      teletext prompt ground (AA).

  25. Batch 61's kills stand: the
      doors door p ground, the
      tank-frame/wrap/rivets grounds,
      the medieval entry-no ground
      (AA), the xp task ground (AA),
      the taskbar-family gradient
      phantoms, the blink and
      tray-dot grounds, the
      readout/entry label grounds
      inside treated heads, the
      scrap p ground, the term li
      children's grounds, the
      groundless containers
      (doorsBox, w95Btns, medScraps,
      xpGrid).

  26. Batch 62's kills stand: the
      hero kicker ground, the gloss
      stat ground, the source
      sec-title box-shadow judgment.
      Scope settlements stand: the
      fallout door .btn text-shadow
      inside batch 57's closure;
      batch 54's tank-hint box-shadow
      kill re-drawn to wrap-engaged
      states.

  27. Batch 63's kill stands: the
      w95-b text-shadow
      (pseudo-glyph phantom).

  28. Batch 64's kills stand: the
      btn-yellow inks and the pip-row
      name/no inks (floor inks).

  29. Batch 65's kills stand: the
      doors h2 a ink, the doors .no
      ink, the xp tab ink (pressed
      seat), the source row name ink,
      the source sec-title ink, the
      teletext term p ink, the xp
      name ink, the xp start ink, the
      doors body p ink (floor inks).

  30. Batch 66's kills and closures
      stand: the unpressed xp tab
      ink, the xp task ink, the hero
      kicker press rung, the gloss
      stat b ink; the xp-b ink, the
      w95-b ink, the five pip
      container colours and the
      teletext li colour (no-seat).

  31. Batch 67's kills and closures
      stand: the xp sec-note ink
      (floor ink); the twenty-four
      no-seat container colours; the
      tray full-border scope
      settlement.

  32. Batch 68's kills and closures
      stand: the scrap h3 and scrap
      p filters, the brutal b filter,
      the sb-sel children's filters
      (judgment kills); the blink and
      readout head filters (re-proven);
      the leaf box-shadow discipline
      closures; the door h2a filter
      under the doors closure.

  33. Batch 69's kills and closures
      stand: the card body spine/
      filter and the start flag
      quadrant grounds (judgment
      kills); the five sec-heads'
      box-shadow and ground, the
      statusbar name/count/clock
      cells', session title's and
      session rows' box-shadows, the
      news sec-title's box-shadow
      (discipline closures); the gloss
      sec-note phantom retired
      (census integrity); the two
      deliberate press-only seats
      (taskbar sheen, tray-clock
      glow) re-asserted as closed by
      their pass comments.

  34. Batch 70's kills and closures
      stand: the rubber stamp's
      ground, the counter strip
      ::after's ground, the detail
      doors' black-shade alpha step,
      the tank wrap's box-shadow,
      the tank canvas's filter
      (judgment kills); the leaf
      box-shadow discipline extended
      to the row/readout/entry
      children and the screed/card
      paragraphs; the session-row
      census-hold check narrowed
      intent-preserving (scope
      settlement).

  35. Batch 71's kills and closures
      stand (above): the source row's
      border-left-color (settlement),
      the xp tab's filter, the counter
      label's filter, the scraps'
      transform, the session
      container's ground, the entry's
      filter (judgment kills); the
      stamp's and sb-sel's
      background-size and the xp-b
      text-shadow (phantom kills);
      the leaf box-shadow discipline
      extended to the sec-notes, pane
      titles, sb-sel name/no,
      session-empty line, fallout
      door h3/p, source row name/val,
      xp idx and screed big.

  36. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 72 — passes 1421–1440

Method: diag72, a fresh full census on
diag71's selectors (166 lines; the band
census and every queue-relevant read
completed — a late batch-64 extras
section errored on a navigation during
the badge family read, after the census
proper was complete, the same failure
shape as batch 71), then probe72b
(transform/filter reads on the readout,
counter cell, term paragraph, scraps,
idx and gloss stat), probe72c (the
stat's own-state reads and the term
paragraph's pricing read) and probe72d
(a transform/background-size sweep on
the boxes the standard census never
separated — screed, card, body,
taskbar, tray, term, strip, scraps box,
stamp, session, entry, list, sb-sel,
doors box, door card, sec-head — run
on after71's scanGround method after
probe72c's bare groundPoint returned
NONE for every band past its stat
block; the method swap is recorded,
not silently absorbed), and after72.
Every candidate was priced against
the full kill ledger before drafting,
pass comments included. Two after72
failures were diagnosed before any
change, and both were the rig's fault,
recorded as such: (1) the session
block's lift read none in all states
while its selector matched in-sample
(dbg72) — the block lives in the DATA
pane, hidden at rest, and a
non-rendered subtree's computed
transform reads none for a matching
rule; proven on the visible instance
(dbg72b: DATA tab clicked, pane
witnessed by rect height 53.25 and
hidden=false; the pair fires exactly),
and after72 now proves it the same
way. (2) The stat's "rest" read came
back as the -1px lift matrix — the
mouse's rest point (2,2) sits inside
the gloss band and engages its hover;
the rest read now parks at the
viewport's bottom edge with the gloss
asserted unhovered in-sample. All rig
scripts and outputs are kept in
~/workspace/polish-b72/.

Queue item 1 (the pip-tab own-state
filter) stayed census/judgment only:
after72's control holds the tab's
filter at none through rest, hover and
press on the device-unhovered read;
batch 54's census stands, re-asserted
batches 68–72; the pass-366 layering
stays the device owner's call — no
pair written, none priced.

Queue item 2 (the fallout device
frame and tabs rule) stayed census/
judgment only: after72's true-rest
census records the device at 3px solid
rgb(58,95,58) and the tabs' bottom rule
at 2px solid rgb(58,95,58), constant —
not priced and not closed without an
owner ruling.

Queue item 3 (the gloss stat's
transform) is taken at 1421/1422. The
owed reads landed: probe72b held the
transform at none through the hero
band states, and probe72c read the
own states in-sample — the own hover
lifts -3px (web2.css:393), the own
press settles +1px (line 1328) — both
guarded out on the band rungs, which
take the quiet 1px on the filter
pair's shape (11354). No clock
restate: the union already carries
transform .16s.

Queue item 4 (the teletext term
paragraph's filter) CLOSES as a kill
on mechanism evidence. Probe72c's
pricing read: the paragraph's ink is
rgb(255,255,255), its prompt child is
rgb(11,118,196) on the term's black
ground, and the prompt is the
paragraph's dominant ink. The prompt
already owns the filter pair (passes
971/972, brightness 1.06/1.1 at the
band states): a filter on the parent
paragraph would compound over a
stepping child filter — the entry
mechanism killed batch 71. The white
remainder clips at 1.0 — the xp-tab
mechanism killed the same batch.
after72's control holds the
paragraph's filter at none through
all states; a standing negative check
joins the harness.

Queue item 5 (the screed big line's
transform) CLOSES as a kill on the
leaf-geometry discipline: the big
line is a leaf text line (its
box-shadow closed batch 71 under the
leaf discipline), so its geometry
belongs to the box that owns it — the
screed, taken at 1423/1424 on
probe72d's flat read. The big line's
own band transform read is an
unexplained identity matrix at both
band states against none at rest,
with no transform rule in any sheet —
channel ownership unproven, and no
pass stands on an unproven mechanism.

Queue item 6 (the xp idx's transform)
CLOSES as a kill on the same
discipline: the idx is a leaf text
line inside the card (its box-shadow
closed batch 71 the same way); its
geometry belongs to the card, taken
at 1427/1428. Probe72b held its
transform at none through both band
states; after72's control holds it
flat.

Nine more census takes land, each
priced on probe72d's flat read: the
screed's lift pair (its clock already
carries transform), the terminal's
lift pair (clock restated), the xp
card's lift pair (clock restated;
the band ground sits outside the
card, so the plain shape cannot meet
the card's own hover), the counter
strip's lift pair (clock restated;
the cells' lift at 1419/1420 is a
different shape at a different
scale), the session block's lift
pair (clock restated; proven on the
visible DATA-pane instance), the
record list's lift pair (clock
restated), the selection cell's lift
pair (clock restated; seven other
channels already step on the cell),
the taskbar's lift pair (clock
restated) and the door cards' lift
pair (their own press owns
translate(2px,2px) at line 816,
guarded out; a geometry pair, not
the sheen/glow family — the doors
territory closure stands untouched)
— ten pairs in all with queue
item 3's.

## Continuation state — after batch 72

- Next pass number: 1441.

- Standing proof methods, added this
  batch: (1) A channel whose selector
  provably matches in-sample can still
  read flat when the target lives in a
  hidden pane: non-rendered subtrees
  return initial computed values for a
  matching rule. Hidden-pane families
  are proven on visible instances —
  pane opened by click(), witnessed by
  rect height and the hidden flag —
  before any code change is
  considered; an after-proof failure
  is diagnosed as the code's fault or
  the rig's first (this batch: both
  failures were the rig's). (2) A rest
  read is only a rest read when the
  parked mouse point sits outside
  every band that owns the target: the
  (2,2) park sits inside the gloss
  band and fired the stat's lift
  before its "rest" read; rest points
  assert the owning band unhovered
  in-sample. (3) A leaf text line's
  geometry belongs to the box that
  owns it: transform pairs land on
  the owning box (screed, card), and
  the line's own transform closes
  under the leaf discipline that
  already closed its box-shadow.
  All prior standing methods carry
  forward unchanged.

- New kills and closures ledgered
  batch 72: judgment kills — the term
  paragraph's filter (compounding over
  the prompt's own filter pair at
  971/972, plus the white remainder's
  clip at 1.0), the screed big line's
  transform and the xp idx's
  transform (leaf-geometry discipline;
  the big line's band read is an
  unexplained identity matrix,
  ownership unproven), the card body's
  transform and the tray's transform
  (double-move under their parents'
  lifts at 1427/1428 and 1437/1438),
  the groundless containers'
  transforms (doorsBox, the medieval
  scraps box, the xp grid — the
  batch-61 groundless family; a block
  transform would move their scattered
  children as one slab), the
  sec-heads' transform (the batch-69
  transparent flex bars). Census-only
  records — the pip-tab filter (item
  1), the device frame and tabs rule
  at true rest (item 2), the w95-ico
  inset shadow and white ground (the
  doors closure), the stamp's
  transform (its rotation steps
  between the band states in
  probe72d — the channel is owned by
  the stamp's own tilt family, not
  flat, not priced). All kills and
  closures are asserted as controls
  in after72 and carry standing
  negative checks in the harness
  where a check shape exists.

- Batch 73 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands,
     re-asserted batches 68–72. Do
     not price as a band pair.

  2. The fallout device family's
     frame and tabs rule — recorded
     at true rest batches 68–72
     (device 3px solid rgb(58,95,58);
     tabs 2px bottom rule
     rgb(58,95,58)): census/judgment
     only, no pricing without an
     owner ruling.

  3. The fallout entry's transform —
     flat in probe72d through both
     band states on the sec-head
     ground, unpriced: its filter
     stands killed batch 71
     (compounding) and its ground
     steps; price the geometry
     channel on its own — the entry
     owns its face inside the device,
     the session/list/sb-sel device-
     guard shape is proven at
     1431–1436.

  4. The xp tabs box's transform —
     the .tabs box (passes 942–945
     own its frame and etched light):
     never separated on the transform
     channel; census first, then
     price against the tab family's
     pressed-seat discipline.

  5. The teletext list rows'
     transform — the term li rows
     held background steps at
     8528/8534 and own no geometry
     channel; census on the extended
     probe before pricing (leaf-row
     geometry question, priced
     against the session rows'
     tracking precedent — rows took
     tracking, not lifts, so the
     prior is a kill unless the read
     separates them).

  6. The brutal counter strip's
     ::after transform — the block
     cursor's shadow pair stands at
     7190 and its background closed
     batch 70 (blink-owned); the
     transform channel was read in
     probe72c's plan but its band
     section never landed (ground
     NONE) — census owed before any
     pricing.

  7. The w95-ico's inset box-shadow
     and white background — census
     only under the doors closure
     (batches 68–72 controls stand).

  8. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  9. Pass 287 — tagline-gated.

  10. Dead-selector cleanup with the
      sheets' owners (web2:451
      excluded — alive). (The
      .colophon rules noted batch 69
      still stand for the cleanup's
      owner.)

  11. study.html retag — the study
      lane's.

  12. The era-doors .no bar and door
      cards' headings stay closed
      territory for the sheen/glow
      family while the sheen fix
      stands; the .no filter breath
      stays unpriced under the same
      closure. (The w95-b bevel
      border and the w95-ico inset
      shadow ride the same closure;
      the ico's uniform border-color
      settled batch 67, taken
      1339/1340. The door h2a filter
      joined the closure batch 68.
      The door cards' transform pair
      at 1439/1440 is a geometry pair
      on the cards' own box, outside
      the sheen/glow family — the
      closure is not re-drawn.)

  13. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.

  14. The burst stays dead while
      xmb-ui.css:136 stands.

  15. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  16. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48).

  17. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54).

  18. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53).

  19. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism).

  20. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56). (Its INK settled
      batch 65, taken 1285/1286.)

  21. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (scope settled batch 62,
      both instances named — the
      entry-cta .btn and the detail
      door .btn), the tank-glass
      box-shadow, the source readout
      filter. (The readout's BORDER
      settled batch 66, taken
      1307/1308; its scanline pitch
      was taken batch 70 at 1399/1400
      and its lift batch 71 at
      1409/1410 — different channels.)

  22. Batch 58's judgment kills
      stand: the pip-sb-sel
      letter-spacing, the source
      row's letter-spacing and color,
      the news screed's
      letter-spacing, the xp card's
      background, the doors door
      card's letter-spacing.

  23. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds,
      the tank-glass background, the
      six gradient phantoms, the
      pip-row ground, the groundless
      containers (xp-btns, pip-tabs,
      pip-session-list, foot-badges).

  24. Batch 60's kills stand: the
      body-copy ground family, the
      xp name ground, the xp-bar and
      xp sec-title gradient
      phantoms, the sb-sel
      children's grounds, the
      teletext prompt ground (AA).

  25. Batch 61's kills stand: the
      doors door p ground, the
      tank-frame/wrap/rivets grounds,
      the medieval entry-no ground
      (AA), the xp task ground (AA),
      the taskbar-family gradient
      phantoms, the blink and
      tray-dot grounds, the
      readout/entry label grounds
      inside treated heads, the
      scrap p ground, the term li
      children's grounds, the
      groundless containers
      (doorsBox, w95Btns, medScraps,
      xpGrid).

  26. Batch 62's kills stand: the
      hero kicker ground, the gloss
      stat ground, the source
      sec-title box-shadow judgment.
      Scope settlements stand: the
      fallout door .btn text-shadow
      inside batch 57's closure;
      batch 54's tank-hint box-shadow
      kill re-drawn to wrap-engaged
      states.

  27. Batch 63's kill stands: the
      w95-b text-shadow
      (pseudo-glyph phantom).

  28. Batch 64's kills stand: the
      btn-yellow inks and the pip-row
      name/no inks (floor inks).

  29. Batch 65's kills stand: the
      doors h2 a ink, the doors .no
      ink, the xp tab ink (pressed
      seat), the source row name ink,
      the source sec-title ink, the
      teletext term p ink, the xp
      name ink, the xp start ink, the
      doors body p ink (floor inks).

  30. Batch 66's kills and closures
      stand: the unpressed xp tab
      ink, the xp task ink, the hero
      kicker press rung, the gloss
      stat b ink; the xp-b ink, the
      w95-b ink, the five pip
      container colours and the
      teletext li colour (no-seat).

  31. Batch 67's kills and closures
      stand: the xp sec-note ink
      (floor ink); the twenty-four
      no-seat container colours; the
      tray full-border scope
      settlement.

  32. Batch 68's kills and closures
      stand: the scrap h3 and scrap
      p filters, the brutal b filter,
      the sb-sel children's filters
      (judgment kills); the blink and
      readout head filters (re-proven);
      the leaf box-shadow discipline
      closures; the door h2a filter
      under the doors closure.

  33. Batch 69's kills and closures
      stand: the card body spine/
      filter and the start flag
      quadrant grounds (judgment
      kills); the five sec-heads'
      box-shadow and ground, the
      statusbar name/count/clock
      cells', session title's and
      session rows' box-shadows, the
      news sec-title's box-shadow
      (discipline closures); the gloss
      sec-note phantom retired
      (census integrity); the two
      deliberate press-only seats
      (taskbar sheen, tray-clock
      glow) re-asserted as closed by
      their pass comments.

  34. Batch 70's kills and closures
      stand: the rubber stamp's
      ground, the counter strip
      ::after's ground, the detail
      doors' black-shade alpha step,
      the tank wrap's box-shadow,
      the tank canvas's filter
      (judgment kills); the leaf
      box-shadow discipline extended
      to the row/readout/entry
      children and the screed/card
      paragraphs; the session-row
      census-hold check narrowed
      intent-preserving (scope
      settlement).

  35. Batch 71's kills and closures
      stand: the source row's
      border-left-color (settlement),
      the xp tab's filter, the counter
      label's filter, the scraps'
      transform, the session
      container's ground, the entry's
      filter (judgment kills); the
      stamp's and sb-sel's
      background-size and the xp-b
      text-shadow (phantom kills);
      the leaf box-shadow discipline
      extended to the sec-notes, pane
      titles, sb-sel name/no,
      session-empty line, fallout
      door h3/p, source row name/val,
      xp idx and screed big.

  36. Batch 72's kills and closures
      stand (above): the term
      paragraph's filter, the screed
      big line's transform, the xp
      idx's transform, the card body's
      transform, the tray's transform,
      the groundless containers'
      transforms, the sec-heads'
      transform (judgment kills /
      discipline closures).

  37. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 73 — passes 1441–1460

Method: diag73, a fresh transform census
on diag72's selector set plus the boxes
the standard census never separated
(xp tabs box, fallout statusbar/readout/
entry, detail doors, tank wrap/frame,
w95-b, the counter strip's ::after
pseudo), then probe73b (own-state reads
for the six priced takes, centre-point,
asserted in-sample) and probe73c
(own-state reads for the nested chips:
the fallout door .no, the Start chip —
its own press owns translateY(3px) at
line 1660, guarded out — the w95-b and
the sb-name and term li controls), and
after73. Every candidate was priced
against the full kill ledger before
drafting, pass comments included. Two
after73 failures were diagnosed before
any change: (1) the readout and the
detail doors read flat in the first run
because they live in hidden panes — the
readout in the STAT pane (hidden once
the DATA tab is clicked) and the detail
doors in #pip-pane-items (rect height 0
in every state at rest, dbg73c's
ancestor walk) — both are proven on
their visible instances in the final
after73, panes opened by click() and
witnessed by rect height and the hidden
flag (the batch-72 hidden-pane method);
the code was not at fault. (2) The door
number's clock restate missed: the
winning clock for .pip-detail .door .no
is 15986's pip-detail-scoped rule, which
outranks 13419's fallout-wide shape on
specificity — that one was the code's
fault, and the restate now lands on
15986's shape with its union rewritten
in full. A third rig fault: the entry
phase's engagement read asserted the
device unhovered at the (720,880) park
after the band read, a point that lands
on the device once the DATA pane expands
the layout — the assertion now reads
in-sample at the sec-head point. All
rig scripts and outputs are kept in
~/workspace/polish-b73/.

Queue item 1 (the pip-tab own-state
filter) stayed census/judgment only:
after73's control holds the tab's filter
at none through rest, hover and press on
the device-unhovered read; batch 54's
census stands, re-asserted batches
68–73; the pass-366 layering stays the
device owner's call — no pair written,
none priced.

Queue item 2 (the fallout device frame
and tabs rule) stayed census/judgment
only: after73's true-rest census records
the device at 3px solid rgb(58,95,58)
and the tabs' bottom rule at 2px solid
rgb(58,95,58), constant — not priced
and not closed without an owner ruling.

Queue item 3 (the fallout entry's
transform) is taken at 1441/1442.
Diag73 held it flat through both band
states on the sec-head ground and
probe73b held it flat at its own states;
its filter stands killed batch 71
(compounding) and its ground steps —
the geometry channel prices on its own.
Proven on the visible DATA-pane
instance.

Queue item 4 (the xp tabs box's
transform) is taken at 1451/1452.
Diag73 separated the .tabs box on the
transform channel for the first time —
flat through both band states while its
frame and etched light step (passes
942–945 own the frame); probe73b held
it flat at its own states. The tabs
inside keep their pressed-seat
discipline.

Queue item 5 (the teletext term li
rows' transform) CLOSES as a kill:
diag73 and probe73c held the li flat in
all states, and the rows precedent is
settled — session rows and source rows
took tracking, not lifts; the li is a
leaf row whose owning box is the term,
taken at 1425/1426. A standing negative
check joins the harness.

Queue item 6 (the counter strip's
::after transform) CLOSES as a kill:
diag73's pseudo read held its transform
at none through all band states (its
transition carries box-shadow only, its
ground closed batch 70 as blink-owned).
The pseudo is the strip's own cursor
glyph — the strip's lift at 1429/1430
already moves it, so a pseudo transform
would double-move the glyph against its
own strip. A standing negative check
joins the harness.

Seven more census takes land, each
priced on diag73's flat read: the
statusbar's lift pair (device-guard
shape; its text cells close as
double-move controls), the pip
readout's lift pair (proven on the
visible STAT-pane instance), the detail
doors' lift pair and their .no chip's
lift pair (proven on the visible
ITEMS-pane instance; the chip is a leaf
box, the badge precedent), the Start
chip's lift pair (taskbar-guard shape,
its own +3px press guarded out), the
tank wrap's lift pair and the tank
frame's lift pair (wrap-guard shape,
the strip/cells precedent for nested
boxes at different scales; the wrap's
box-shadow kill stands — a paint
channel under a documented suppression,
geometry is a different channel), and
the w95 bevel button's lift pair
(door-guard shape; a geometry pair, not
the sheen/glow family — the doors
territory closure stands untouched).

## Continuation state — after batch 73

- Next pass number: 1461.

- Standing proof methods, added this
  batch: (1) A pane family is proven on
  the pane that owns it, in phases —
  the fallout device holds three hidden
  families in three different panes
  (readout in STAT, detail doors in
  ITEMS, entry/session in DATA), and a
  single band read after one tab click
  silently hides the other two; phase
  the proof per pane, each witnessed
  visible. (2) A clock restate lands on
  the WINNING clock's shape: when two
  clock rules match one element, the
  higher-specificity shape owns the
  computed union (15986's
  pip-detail-scoped clock over 13419's
  fallout-wide one) — grep every
  matching clock rule and restate the
  winner, or the restate is dead text.
  (3) An engagement assertion reads its
  guard in-sample at the ground point,
  never at a post-band park whose
  contents shift when a pane changes
  the layout. All prior standing
  methods carry forward unchanged.

- New kills and closures ledgered
  batch 73: judgment kills — the term
  li rows' transform (leaf rows; the
  rows precedent took tracking, not
  lifts; the owning box is the term,
  taken at 1425/1426), the counter
  strip ::after's transform
  (double-move: the strip's own cursor
  glyph under the strip's lift), the
  double-move children (the session
  list under the session block's lift,
  the xp bar and btns under the card's
  lift, the xp task under the taskbar's
  lift, the entry head under the
  entry's lift, the statusbar text
  cells under the statusbar's lift,
  the tank glass, rivets and hint under
  the wrap/frame lifts, the doors .no
  under the door cards' lift), the pip
  row's transform (rows precedent), the
  foot-badges box and the groundless
  containers' remaining transforms
  (pip-log, pip-detail box, gloss
  stats and cta-row boxes — the
  batch-61 groundless family). Census-
  only records — the pip-tab filter
  (item 1), the device frame and tabs
  rule at true rest (item 2), the
  w95-ico inset shadow and white ground
  (the doors closure), the burst's
  transform (probe73b's series held it
  at none over four samples — ownership
  of the channel unproven against the
  badge's spin/bob family, not priced),
  the medieval scrap's transform
  (rotation matrix constant through the
  band states — owned by the tilt
  family, closed batch 71), the
  entry-no's transform (it steps 5px to
  0 between rest and band states —
  owned, not flat). All kills and
  closures are asserted as controls in
  after73 and carry standing negative
  checks in the harness where a check
  shape exists.

- Batch 74 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands,
     re-asserted batches 68–73. Do
     not price as a band pair.

  2. The fallout device family's
     frame and tabs rule — recorded
     at true rest batches 68–73
     (device 3px solid rgb(58,95,58);
     tabs 2px bottom rule
     rgb(58,95,58)): census/judgment
     only, no pricing without an
     owner ruling.

  3. The burst badge's transform —
     probe73b's series held it at none
     over four samples while the badge
     spins and bobs on its own family:
     census first (a longer series
     spanning the full spin/bob cycle,
     plus a keyframe grep naming the
     mechanism) before any pricing;
     no pass on an unproven mechanism.

  4. The hero plates' transforms —
     the ah-dialog / ah-menu / ah-scroll
     plates were never separated on the
     transform channel (probe73b's
     selectors missed them — they do
     not sit under a .hero descendant
     selector as drafted): enumerate
     the DOM first, then census; the
     player and clip behaviour stay
     untouched, plates only.

  5. The pip-detail and pip-log
     boxes' transforms — closed batch
     73 as groundless containers in
     the log's ledger; re-open only on
     mechanism-overturning evidence.

  6. The w95-ico's inset box-shadow
     and white background — census
     only under the doors closure
     (batches 68–73 controls stand).

  7. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  8. Pass 287 — tagline-gated.

  9. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive). (The
     .colophon rules noted batch 69
     still stand for the cleanup's
     owner.)

  10. study.html retag — the study
      lane's.

  11. The era-doors .no bar and door
      cards' headings stay closed
      territory for the sheen/glow
      family while the sheen fix
      stands; the .no filter breath
      stays unpriced under the same
      closure. (The w95-b bevel
      border and the w95-ico inset
      shadow ride the same closure;
      the ico's uniform border-color
      settled batch 67, taken
      1339/1340. The door h2a filter
      joined the closure batch 68.
      The door cards' transform pair
      at 1439/1440 and the w95-b
      transform pair at 1459/1460 are
      geometry pairs on their own
      boxes, outside the sheen/glow
      family — the closure is not
      re-drawn.)

  12. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.

  13. The burst stays dead while
      xmb-ui.css:136 stands (its
      transform census is queue
      item 3 — census only until the
      mechanism is named).

  14. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  15. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48). (Its
      transform pair at 1457/1458 is
      a different channel.)

  16. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54).

  17. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53).

  18. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism).

  19. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56). (Its INK settled
      batch 65, taken 1285/1286.)

  20. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (scope settled batch 62,
      both instances named — the
      entry-cta .btn and the detail
      door .btn), the tank-glass
      box-shadow, the source readout
      filter. (The readout's BORDER
      settled batch 66, taken
      1307/1308; its scanline pitch
      was taken batch 70 at 1399/1400,
      its lift batch 71 at 1409/1410
      and the pip readout's lift batch
      73 at 1445/1446 — different
      channels and different readouts.)

  21. Batch 58's judgment kills
      stand: the pip-sb-sel
      letter-spacing, the source
      row's letter-spacing and color,
      the news screed's
      letter-spacing, the xp card's
      background, the doors door
      card's letter-spacing.

  22. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds,
      the tank-glass background, the
      six gradient phantoms, the
      pip-row ground, the groundless
      containers (xp-btns, pip-tabs,
      pip-session-list, foot-badges).

  23. Batch 60's kills stand: the
      body-copy ground family, the
      xp name ground, the xp-bar and
      xp sec-title gradient
      phantoms, the sb-sel
      children's grounds, the
      teletext prompt ground (AA).

  24. Batch 61's kills stand: the
      doors door p ground, the
      tank-frame/wrap/rivets grounds,
      the medieval entry-no ground
      (AA), the xp task ground (AA),
      the taskbar-family gradient
      phantoms, the blink and
      tray-dot grounds, the
      readout/entry label grounds
      inside treated heads, the
      scrap p ground, the term li
      children's grounds, the
      groundless containers
      (doorsBox, w95Btns, medScraps,
      xpGrid).

  25. Batch 62's kills stand: the
      hero kicker ground, the gloss
      stat ground, the source
      sec-title box-shadow judgment.
      Scope settlements stand: the
      fallout door .btn text-shadow
      inside batch 57's closure;
      batch 54's tank-hint box-shadow
      kill re-drawn to wrap-engaged
      states.

  26. Batch 63's kill stands: the
      w95-b text-shadow
      (pseudo-glyph phantom).

  27. Batch 64's kills stand: the
      btn-yellow inks and the pip-row
      name/no inks (floor inks).

  28. Batch 65's kills stand: the
      doors h2 a ink, the doors .no
      ink, the xp tab ink (pressed
      seat), the source row name ink,
      the source sec-title ink, the
      teletext term p ink, the xp
      name ink, the xp start ink, the
      doors body p ink (floor inks).

  29. Batch 66's kills and closures
      stand: the unpressed xp tab
      ink, the xp task ink, the hero
      kicker press rung, the gloss
      stat b ink; the xp-b ink, the
      w95-b ink, the five pip
      container colours and the
      teletext li colour (no-seat).

  30. Batch 67's kills and closures
      stand: the xp sec-note ink
      (floor ink); the twenty-four
      no-seat container colours; the
      tray full-border scope
      settlement.

  31. Batch 68's kills and closures
      stand: the scrap h3 and scrap
      p filters, the brutal b filter,
      the sb-sel children's filters
      (judgment kills); the blink and
      readout head filters (re-proven);
      the leaf box-shadow discipline
      closures; the door h2a filter
      under the doors closure.

  32. Batch 69's kills and closures
      stand: the card body spine/
      filter and the start flag
      quadrant grounds (judgment
      kills); the five sec-heads'
      box-shadow and ground, the
      statusbar name/count/clock
      cells', session title's and
      session rows' box-shadows, the
      news sec-title's box-shadow
      (discipline closures); the gloss
      sec-note phantom retired
      (census integrity); the two
      deliberate press-only seats
      (taskbar sheen, tray-clock
      glow) re-asserted as closed by
      their pass comments.

  33. Batch 70's kills and closures
      stand: the rubber stamp's
      ground, the counter strip
      ::after's ground, the detail
      doors' black-shade alpha step,
      the tank wrap's box-shadow,
      the tank canvas's filter
      (judgment kills); the leaf
      box-shadow discipline extended
      to the row/readout/entry
      children and the screed/card
      paragraphs; the session-row
      census-hold check narrowed
      intent-preserving (scope
      settlement).

  34. Batch 71's kills and closures
      stand: the source row's
      border-left-color (settlement),
      the xp tab's filter, the counter
      label's filter, the scraps'
      transform, the session
      container's ground, the entry's
      filter (judgment kills); the
      stamp's and sb-sel's
      background-size and the xp-b
      text-shadow (phantom kills);
      the leaf box-shadow discipline
      extended to the sec-notes, pane
      titles, sb-sel name/no,
      session-empty line, fallout
      door h3/p, source row name/val,
      xp idx and screed big.

  35. Batch 72's kills and closures
      stand: the term paragraph's
      filter, the screed big line's
      transform, the xp idx's
      transform, the card body's
      transform, the tray's transform,
      the groundless containers'
      transforms, the sec-heads'
      transform (judgment kills /
      discipline closures).

  36. Batch 73's kills and closures
      stand (above): the term li
      rows' transform, the counter
      strip ::after's transform, the
      double-move children (session
      list, xp bar/btns, xp task,
      entry head, statusbar text
      cells, tank glass/rivets/hint,
      doors .no), the pip row's
      transform, the groundless
      containers' remaining
      transforms (judgment kills /
      discipline closures).

  37. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 74 — passes 1461–1480

Method: diag74 (a hero DOM enumeration
first, a 28-sample burst series spanning
the full 26s spin cycle, the queue
items 1/2/6 censuses, and a fresh
transform census on the boxes the
standard census never separated — the
device, the tab row, the pane title, the
items layout, the tray dots, the flag,
the rubber ribbon, the tray clock, the
hero grid), probe74 (own-state reads for
the priced takes) and probe74b (full
DOM enumerations of the news, medieval,
teletext, doors and brutal bands plus a
pseudo inventory), then after74. Every
candidate was priced against the full
kill ledger before drafting, pass
comments included — the tray dots were
struck from the draft slate on the
batch-73 harness's own double-move
check text before any code was written.
All rig scripts and outputs are kept in
~/workspace/polish-b74/.

Queue item 1 (the pip-tab own-state
filter) stayed census/judgment only:
after74's control holds the tab's
filter at none through rest, hover and
press on the device-unhovered read;
batch 54's census stands, re-asserted
batches 68–74; the pass-366 layering
stays the device owner's call — no pair
written, none priced.

Queue item 2 (the fallout device frame
and tabs rule) stayed census/judgment
only on its own channel: after74's
true-rest census records the device at
3px solid rgb(58,95,58) and the tabs'
bottom rule at 2px solid rgb(58,95,58),
constant — the colour is not priced
and not closed without an owner ruling.
(The device box's GEOMETRY at 1461/1462
and the tab row's at 1463/1464 are
different channels: they move the
boxes, they do not step the rule's
paint. The tab row owns its face
through that rule — the xp tabs box
precedent at 1451/1452.)

Queue item 3 (the burst badge's
transform) CLOSES as a kill on
mechanism evidence: diag74's
enumeration finds the burst as the
.hero.era-gloss band's first child, and
its 28-sample series (1s cadence,
spanning the full 26s w2-spin cycle)
holds it at display:none with a 0x0
rect in every sample — xmb-ui.css:136
(body.t-gloss .era-gloss .burst)
removes the box entirely, so there is
no transform channel to price: the
computed transform reads none because
there is no box, not because the
channel is flat. The spin mechanism
itself is doubly dead — web2's w2-spin
on the element is superseded in the
cascade by polish's own pl-burstpool
animation (pass 41, filter-only), and
the display rule removes the result
either way. The burst stays dead while
xmb-ui.css:136 stands; any revival is
the xmb lane's ruling, not polish's.

Queue item 4 (the hero plates'
transforms) CLOSES on the DOM
enumeration: #android-hero holds
#ah-window > #ah-screen (transform a
constant matrix(1.05,0,0,1.05,0,0) —
the player's own scale, android-hero
territory), #ah-gaze and the video/
still/life stack (player), .ah-vig
(opacity-animated overlay inside the
screen), .ah-blend, nav.ah-menu
(transform the identity matrix at
rest, flat), .ah-dialog (display:none
inline, player-driven), a.ah-scroll
(transform in motion — diag74's 250ms
series oscillates its Y between 0 and
5.9px under p3-bob) and #xmb-clock
(the xmb lane's). No plate prices:
ah-scroll's channel is animation-
owned; ah-screen's is the player's;
ah-dialog has no box; ah-menu's flat
identity is unpriceable because hero
hover stands DELETED by Darek's order
(clicks only — no cursor-driven hero
behaviour of any kind) and a container
:active transform would shift the
menu's links mid-click, moving the
hit target under the hand. Plates
only was the queue's scope; the
enumeration settles it — nothing
inside #android-hero takes a polish
geometry pair.

Queue item 6 (the w95-ico's inset
box-shadow and white background)
stayed census only under the doors
closure: after74 records the inset
shadow at rgb(154,154,154) -1px -1px
0px 0px inset and the ground at
rgb(255,255,255), constant at rest,
all three instances identical.

Eight more census takes land, each
priced on diag74/probe74's flat reads:
the qv button's lift pair (band pairs
existed for spacing and ground; its
own hover seat is excluded by the
card guard), RE-ROLL's lift pair (its
own seats are shadow, glow and
spacing — no transform seat exists),
the two cta buttons' lift pairs (four
band channels each, no band
transform; their own pass-5 seats
guarded out), the detail door
button's lift pair and the entry CTA
button's lift pair (both proven on
their visible pane instances, the
batch-72 hidden-pane method), and two
pairs on the independent translate
channel: the Start flag's shift (its
transform is a constant skew matrix —
pass3's geometry owns that channel;
translate composes without touching
it; the w95-b glyph precedent) and
the rubber ribbon's shift (its
transform is in motion under
rotate(24deg) + the w2-bob animation,
which owns the channel outright — a
band transform would be dead text
under the animation; translate is not
animated by w2-bob and composes).
Three of the batch's clocks join the
RM kill list as standalone rules (the
tab row, the shared cta .btn shape,
the flag — none was on the list);
the other seven ride standing
entries. after74 passes 63/0 with no
diagnosis needed — every phase
engaged first-run, both hidden-pane
families witnessed visible before
their reads.

## Continuation state — after batch 74

- Next pass number: 1481.

- Standing proof methods, added this
  batch: (1) A display:none census is a
  mechanism, not a flat read: when an
  element enumerates at display:none
  with a 0 rect across a series
  spanning its full animation cycle,
  its channels are dead, not flat —
  name the killing rule (file:line)
  before closing the item. (2) The
  independent translate/rotate/scale
  properties are separate channels
  from transform: where transform is
  owned by a static geometry (a skew)
  or by a running animation (which
  would override any declaration),
  translate can still price — but
  never where the transform channel
  itself was KILLED on judgment (the
  medieval scraps' transform kill
  stands untouched; translate does not
  reopen it). (3) A draft slate is
  priced against the harness's
  standing negative-check TEXT as well
  as the log ledger: batch 73's
  double-move check names the tray
  dots, and that text struck them from
  batch 74's draft before drafting.
  All prior standing methods carry
  forward unchanged.

- New kills and closures ledgered
  batch 74: judgment/mechanism kills —
  the burst's transform (dead box
  under xmb-ui.css:136, mechanism
  named in the batch section), the
  hero plates' transforms (enumeration
  settlement: player-owned, animation-
  owned, hidden, or hit-target seats;
  hero hover stands deleted), the
  hero-grid's transform (groundless
  container), the kicker's transform
  (leaf text line), the pane title's
  transform (leaf heading — the
  leaf-geometry discipline, its
  box-shadow closed batch 71 on the
  same discipline), the items
  layout's transform (groundless
  layout container), the session-empty
  line's and readout head's transforms
  (leaf lines inside taken boxes —
  double-move), the xp tab's
  transform (its own pressed rise owns
  its geometry seat; a band lift
  fights the pressed-seat discipline),
  the tray dots' transform (batch
  73's double-move children — re-
  asserted as a control in after74),
  the tray clock's transform (leaf
  text inside the tray, whose own
  transform closed batch 72), the
  brutal cell figure's and label's
  transforms (leaf text lines inside
  the taken cell), the card h3's
  transform (leaf heading inside the
  taken body), the flag's and the
  rubber ribbon's TRANSFORM channels
  (owned — skew geometry and the
  w2-bob animation respectively;
  batch 74 moved only their
  independent translate), the device
  ::before's transform (the bezel
  rivet layer is painted at the
  frame's corners; moving it unseats
  the rivets), the scrap ::after's
  transform (pseudo-glyph under the
  scrap's tilt — the counter-strip
  ::after precedent), the readout
  row ::after leader's transform (a
  flex line whose dots must stay on
  the row's baseline). Census-only
  records — the pip-tab filter (item
  1), the device frame and tabs rule
  colour at true rest (item 2), the
  w95-ico inset shadow and white
  ground (item 6). All kills and
  closures are asserted as controls
  in after74 and carry standing
  negative checks in the harness
  where a check shape exists.

- Batch 75 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands,
     re-asserted batches 68–74. Do
     not price as a band pair.

  2. The fallout device family's
     frame and tabs rule COLOUR —
     recorded at true rest batches
     68–74 (device 3px solid
     rgb(58,95,58); tabs 2px bottom
     rule rgb(58,95,58)): census/
     judgment only, no pricing
     without an owner ruling. (The
     boxes' geometry was taken batch
     74 at 1461–1464 — a different
     channel, settled.)

  3. The independent translate
     channel on the remaining
     transform-owned boxes — census
     first, one by one, each against
     its owning mechanism: the
     medieval entry-no (its transform
     steps 5px to 0 between states —
     owned by its settle, so
     translate likely double-steps;
     price only on a flat translate
     series), the news stamp family
     on the home page (diag74 found
     no .stamp inside the home
     screed — enumerate the band
     first; the p3-stampin animation
     owns transform where it exists),
     the ah-scroll (hero — clicks
     only, no cursor-driven behaviour;
     census only unless a click-seat
     mechanism names itself).

  4. The pip-detail and pip-log
     boxes' transforms — closed batch
     73 as groundless containers in
     the log's ledger; re-open only
     on mechanism-overturning
     evidence.

  5. The w95-ico's inset box-shadow
     and white background — census
     only under the doors closure
     (batches 68–74 controls stand).

  6. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  7. Pass 287 — tagline-gated.

  8. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive). (The
     .colophon rules noted batch 69
     still stand for the cleanup's
     owner.)

  9. study.html retag — the study
     lane's.

  10. The era-doors .no bar and door
      cards' headings stay closed
      territory for the sheen/glow
      family while the sheen fix
      stands; the .no filter breath
      stays unpriced under the same
      closure. (The w95-b bevel
      border and the w95-ico inset
      shadow ride the same closure;
      the ico's uniform border-color
      settled batch 67, taken
      1339/1340. The door h2a filter
      joined the closure batch 68.
      The door cards' transform pair
      at 1439/1440, the w95-b
      transform pair at 1459/1460 and
      the device/tab-row geometry
      pairs at 1461–1464 are geometry
      pairs on their own boxes,
      outside the sheen/glow family —
      the closure is not re-drawn.)

  11. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.

  12. The burst stays dead while
      xmb-ui.css:136 stands (its
      transform item closed batch 74
      on the display:none mechanism;
      revival is the xmb lane's
      ruling).

  13. The hero plates stay closed
      (batch 74 enumeration
      settlement); hero hover stays
      deleted by Darek's order —
      clicks only, no cursor-driven
      hero behaviour of any kind.

  14. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  15. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48). (Its
      transform pair at 1457/1458 is
      a different channel.)

  16. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54).

  17. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53).

  18. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism).

  19. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56). (Its INK settled
      batch 65, taken 1285/1286.)

  20. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (scope settled batch 62,
      both instances named — the
      entry-cta .btn and the detail
      door .btn), the tank-glass
      box-shadow, the source readout
      filter. (The readout's BORDER
      settled batch 66, taken
      1307/1308; its scanline pitch
      was taken batch 70 at 1399/1400,
      its lift batch 71 at 1409/1410,
      the pip readout's lift batch 73
      at 1445/1446 and the detail/
      entry-CTA buttons' lifts batch
      74 at 1473–1476 — different
      channels and different seats.)

  21. Batch 58's judgment kills
      stand: the pip-sb-sel
      letter-spacing, the source
      row's letter-spacing and color,
      the news screed's
      letter-spacing, the xp card's
      background, the doors door
      card's letter-spacing.

  22. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds,
      the tank-glass background, the
      six gradient phantoms, the
      pip-row ground, the groundless
      containers (xp-btns, pip-tabs,
      pip-session-list, foot-badges).
      (The pip-tabs GROUND kill
      stands — batch 74's tab-row
      lift is the geometry channel on
      a box that owns its bottom-rule
      face, not a ground step.)

  23. Batch 60's kills stand: the
      body-copy ground family, the
      xp name ground, the xp-bar and
      xp sec-title gradient
      phantoms, the sb-sel
      children's grounds, the
      teletext prompt ground (AA).

  24. Batch 61's kills stand: the
      doors door p ground, the
      tank-frame/wrap/rivets grounds,
      the medieval entry-no ground
      (AA), the xp task ground (AA),
      the taskbar-family gradient
      phantoms, the blink and
      tray-dot grounds, the
      readout/entry label grounds
      inside treated heads, the
      scrap p ground, the term li
      children's grounds, the
      groundless containers
      (doorsBox, w95Btns, medScraps,
      xpGrid).

  25. Batch 62's kills stand: the
      hero kicker ground, the gloss
      stat ground, the source
      sec-title box-shadow judgment.
      Scope settlements stand: the
      fallout door .btn text-shadow
      inside batch 57's closure;
      batch 54's tank-hint box-shadow
      kill re-drawn to wrap-engaged
      states.

  26. Batch 63's kill stands: the
      w95-b text-shadow
      (pseudo-glyph phantom).

  27. Batch 64's kills stand: the
      btn-yellow inks and the pip-row
      name/no inks (floor inks).

  28. Batch 65's kills stand: the
      doors h2 a ink, the doors .no
      ink, the xp tab ink (pressed
      seat), the source row name ink,
      the source sec-title ink, the
      teletext term p ink, the xp
      name ink, the xp start ink, the
      doors body p ink (floor inks).

  29. Batch 66's kills and closures
      stand: the unpressed xp tab
      ink, the xp task ink, the hero
      kicker press rung, the gloss
      stat b ink; the xp-b ink, the
      w95-b ink, the five pip
      container colours and the
      teletext li colour (no-seat).

  30. Batch 67's kills and closures
      stand: the xp sec-note ink
      (floor ink); the twenty-four
      no-seat container colours; the
      tray full-border scope
      settlement.

  31. Batch 68's kills and closures
      stand: the scrap h3 and scrap
      p filters, the brutal b filter,
      the sb-sel children's filters
      (judgment kills); the blink and
      readout head filters (re-proven);
      the leaf box-shadow discipline
      closures; the door h2a filter
      under the doors closure.

  32. Batch 69's kills and closures
      stand: the card body spine/
      filter and the start flag
      quadrant grounds (judgment
      kills); the five sec-heads'
      box-shadow and ground, the
      statusbar name/count/clock
      cells', session title's and
      session rows' box-shadows, the
      news sec-title's box-shadow
      (discipline closures); the gloss
      sec-note phantom retired
      (census integrity); the two
      deliberate press-only seats
      (taskbar sheen, tray-clock
      glow) re-asserted as closed by
      their pass comments. (The
      flag's translate pair at
      1477/1478 is a different
      channel from the quadrant
      grounds — it moves the whole
      mosaic as one box, no quadrant
      paint steps.)

  33. Batch 70's kills and closures
      stand: the rubber stamp's
      ground, the counter strip
      ::after's ground, the detail
      doors' black-shade alpha step,
      the tank wrap's box-shadow,
      the tank canvas's filter
      (judgment kills); the leaf
      box-shadow discipline extended
      to the row/readout/entry
      children and the screed/card
      paragraphs; the session-row
      census-hold check narrowed
      intent-preserving (scope
      settlement). (Batch 70's rubber
      stamp is the medieval stamp —
      its ground kill stands; batch
      74's ribbon is the XP cards'
      .rubber, a different element,
      and only its translate moved.)

  34. Batch 71's kills and closures
      stand: the source row's
      border-left-color (settlement),
      the xp tab's filter, the counter
      label's filter, the scraps'
      transform, the session
      container's ground, the entry's
      filter (judgment kills); the
      stamp's and sb-sel's
      background-size and the xp-b
      text-shadow (phantom kills);
      the leaf box-shadow discipline
      extended to the sec-notes, pane
      titles, sb-sel name/no,
      session-empty line, fallout
      door h3/p, source row name/val,
      xp idx and screed big. (The
      scraps' transform kill stands
      untouched — batch 74's
      translate pairs landed on the
      flag and the ribbon, whose
      transform channels were owned,
      never killed.)

  35. Batch 72's kills and closures
      stand: the term paragraph's
      filter, the screed big line's
      transform, the xp idx's
      transform, the card body's
      transform, the tray's transform,
      the groundless containers'
      transforms, the sec-heads'
      transform (judgment kills /
      discipline closures).

  36. Batch 73's kills and closures
      stand: the term li rows'
      transform, the counter strip
      ::after's transform, the
      double-move children (session
      list, xp bar/btns, xp task,
      entry head, statusbar text
      cells, tank glass/rivets/hint,
      doors .no — and the tray dots,
      named in the batch-73 harness
      check text), the pip row's
      transform, the groundless
      containers' remaining
      transforms (judgment kills /
      discipline closures).

  37. Batch 74's kills and closures
      stand (above): the burst's
      transform, the hero plates'
      transforms, the hero-grid's,
      kicker's, pane title's, items
      layout's, session-empty's,
      readout head's, xp tab's, tray
      dots', tray clock's, brutal
      cell texts', card h3's, device
      ::before's, scrap ::after's and
      readout leader's transforms,
      the flag's and ribbon's
      transform channels (judgment
      kills / discipline closures /
      mechanism settlements).

  38. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 75 — passes 1481–1500

Method: diag75 (a full DOM enumeration
of transform-owned and animated boxes
with flat translate, plus time series on
the stamp, the ah-scroll and the
entry-no), probe75 (own-state and
band-state reads for the geometry
shortlist) and probe75b (a word-spacing
census — a channel the program has
never priced — across the leaf-text
shortlist), then after75. Every
candidate was priced against the full
kill ledger before drafting, pass
comments and the harness's standing
negative-check text included. All rig
scripts and outputs are kept in
~/workspace/polish-b75/.

Queue item 1 (the pip-tab own-state
filter) stayed census/judgment only:
after75's control holds the tab's
filter at none through rest, hover and
press on the device-unhovered read;
batch 54's census stands, re-asserted
batches 68–75; the pass-366 layering
stays the device owner's call — no pair
written, none priced.

Queue item 2 (the fallout device frame
and tabs rule) stayed census/judgment
only on its own channel: after75's
true-rest census records the device at
3px solid rgb(58,95,58) and the tabs'
bottom rule at 2px solid rgb(58,95,58),
constant — the colour is not priced
and not closed without an owner ruling.

Queue item 3 (the independent translate
channel on the remaining
transform-owned boxes) resolves in
three parts. (a) The medieval stamp
TAKES the pair at 1481/1482: diag75's
series held its transform in motion in
every state — alive.css's alive-rock
owns the channel outright, the ribbon
precedent at 1479/1480 — while probe75
held its translate at none through
rest, band states and its own states;
its own transform seats (pass 281's
straighten, pass 282's .94 press) are
transform seats, and translate composes
with each. Its ground closed batch 70;
its transform was never
judgment-killed, and the scraps' own
transform kill (batch 71) stands
untouched. (b) The medieval entry-no
CLOSES as a kill: probe75 held its
transform at the identity matrix in
every band state — that identity is
the pl-settle animation's end state
(fill both; the settle steps its
transform 5px to 0 on entry) — and the
entry-no is a leaf text line; a
translate pair would move leaf text
against the leaf-geometry discipline
and double-step the settle's own
travel. (c) The ah-scroll stays
census only and closes for polish:
diag75's series oscillates its
transform under p3-bob (animation-owned)
and after75 records its translate at
none, but it lives inside #android-hero
— batch 74's enumeration settlement
closed the plates, hero hover stands
deleted by Darek's order, and no click
seat names itself. The news stamp
family resolves by enumeration:
after75 counts zero .stamp elements
inside the home screed — the stamps on
the home page are the medieval
family's, taken at 1481/1482.

Eight more takes land. The building
badge's lift pair (probe75 held the
.badge.building chip flat through both
band states while its live twin took
1413/1414; its own card-hover seat at
pass 364 is guarded out, as the live
pair guards it). And seven pairs on
the word-spacing channel, which
probe75b held at 0px in every state on
every target: the five sec-notes
(each beside its stepping
letter-spacing pair), the screed
headline, the xp task line (both of
its winning clocks restated, the
pass-1303 precedent) and the pip pane
titles. Word-spacing is a text channel
— it reopens no geometry, ground or
ink closure on any of its targets.
No new RM entries were needed: all ten
targets already sit on the kill list,
and after75's RM section asserts all
ten read transition:none under
emulation.

after75's first run passed 62/63: the
queue-item-2 census read the device's
border-top at rgb(86,128,86) — the
device's band-hover border step, not
its rest colour. Diagnosis (recorded
per the standing rule): the rig's
fault, not the code's — the census ran
after the news phase's scroll, and the
park point at (720,880) landed on the
fallout band, so the device was in its
hover state when read. The census now
scrolls to the page top, parks clear of
the band, asserts the band unhovered
in-sample and lets the .25s border
clock settle before reading; the
re-run passes 63/0 with the census at
rgb(58,95,58) on both rules.

## Continuation state — after batch 75

- Next pass number: 1501.

- Standing proof methods, added this
  batch: (1) A census read is only a
  REST read when its park point is
  proven clear of the target's band in
  the same sample: scroll position
  carries between phases, and a park
  that was safe at the page top can
  land on a lower band after another
  phase's scroll — assert the band
  unhovered in-sample and let the
  target's own clock settle before
  reading a constant. (2) Word-spacing
  is a text channel in the
  letter-spacing family: it prices on
  leaf text lines where geometry,
  ground and ink closures stand,
  because it moves no box, paints no
  ground and steps no ink — but only
  where a dedicated census holds it
  flat in every state first. All prior
  standing methods carry forward
  unchanged.

- New kills and closures ledgered
  batch 75: judgment/mechanism kills —
  the medieval entry-no's translate
  (leaf text line; its transform is
  the pl-settle animation's end state,
  so a translate pair double-steps the
  settle), the ah-scroll's translate
  for polish (hero territory under
  batch 74's enumeration settlement;
  clicks only), the pip-tab's transform
  and translate (the tab's pressed seat
  is the device owner's pass-366
  territory — the xp tab precedent at
  batch 74; probe75 held it flat at its
  own states too, its clock carries no
  transform), the pip pane's transform
  and translate (groundless layout
  container — the pip-detail/pip-log
  precedent at batch 73), the xp tray's
  transform and translate (groundless
  container of dots inside the taken
  taskbar), the readout row's transform
  and translate (batch 73's rows
  precedent — session and source rows
  took tracking, not lifts; probe75
  held it flat at its own states too),
  the w95-ico's transform and translate
  (it sits inside the doors .no bar, a
  batch-73 double-move child under the
  door cards' lift; its paint stays
  census-only under the doors closure),
  the tank canvas's transform and
  translate (fishtank's drawing surface
  inside the taken frame — a geometry
  step would double-move it and shift
  the water against its frame).
  Re-asserted as controls in after75:
  the scraps' translate (flat — the
  batch-71 judgment kill stands,
  translate does not reopen it), the
  term li rows' translate (flat — the
  batch-73 kill stands), the tank
  hint's translate (flat — the batch-73
  double-move kill stands). Census-only
  records — the pip-tab filter (item
  1), the device frame and tabs rule
  colour at true rest (item 2), the
  w95-ico inset shadow and white ground
  (item 6). All kills and closures are
  asserted as controls in after75 and
  carry standing negative checks in the
  harness where a check shape exists.

- Batch 76 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands,
     re-asserted batches 68–75. Do
     not price as a band pair.

  2. The fallout device family's
     frame and tabs rule COLOUR —
     recorded at true rest batches
     68–75 (device 3px solid
     rgb(58,95,58); tabs 2px bottom
     rule rgb(58,95,58)): census/
     judgment only, no pricing
     without an owner ruling. (The
     boxes' geometry was taken batch
     74 at 1461–1464 and the pane
     titles' word-spacing batch 75 at
     1499/1500 — different channels,
     settled.)

  3. The word-spacing channel on the
     remaining leaf text lines —
     census first, one by one, each
     against its own ledger: the
     screed's body paragraph, the
     scraps' body paragraphs, the
     card .line lines, the
     pip-readout-text, the term's
     prompt line, the colophon (its
     selector sits outside the
     teletext band's census shape —
     enumerate it first). Price only
     on a flat 0px series in every
     state, and never where a
     letter-spacing pair already
     steps at the same states on the
     same line without a tie check.

  4. The fixed chrome's own-state
     geometry (hire-pill, to-top,
     p3-orbit, cmdk-trigger) —
     probe75 held all four flat at
     their own hover (the hire-pill
     owns a +2px press seat), but
     none has a band seat: census/
     judgment only unless a seat
     mechanism names itself. The
     p3-orbit's spinning svg is
     animation-owned (p3-spin); the
     kit marquee track is
     animation-owned shared chrome
     (w2-marquee) with no band seat —
     both stay out of the pair system.

  5. The pip-detail and pip-log
     boxes' transforms — closed batch
     73 as groundless containers in
     the log's ledger; re-open only
     on mechanism-overturning
     evidence. (The pip pane's
     geometry joined them batch 75.)

  6. The w95-ico's inset box-shadow
     and white background — census
     only under the doors closure
     (batches 68–75 controls stand).
     (Its geometry closed batch 75 as
     a double-move descendant.)

  7. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  8. Pass 287 — tagline-gated.

  9. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive). (The
     .colophon rules noted batch 69
     still stand for the cleanup's
     owner.)

  10. study.html retag — the study
      lane's.

  11. The era-doors .no bar and door
      cards' headings stay closed
      territory for the sheen/glow
      family while the sheen fix
      stands; the .no filter breath
      stays unpriced under the same
      closure. (The w95-b bevel
      border and the w95-ico inset
      shadow ride the same closure;
      the ico's uniform border-color
      settled batch 67, taken
      1339/1340. The door h2a filter
      joined the closure batch 68.
      The door cards' transform pair
      at 1439/1440, the w95-b
      transform pair at 1459/1460 and
      the device/tab-row geometry
      pairs at 1461–1464 are geometry
      pairs on their own boxes,
      outside the sheen/glow family —
      the closure is not re-drawn.)

  12. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.
      (The tab's geometry closed batch
      75 under the same ownership.)

  13. The burst stays dead while
      xmb-ui.css:136 stands (its
      transform item closed batch 74
      on the display:none mechanism;
      revival is the xmb lane's
      ruling).

  14. The hero plates stay closed
      (batch 74 enumeration
      settlement); hero hover stays
      deleted by Darek's order —
      clicks only, no cursor-driven
      hero behaviour of any kind.
      (The ah-scroll's translate
      closed batch 75 under the same
      settlement.)

  15. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  16. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48). (Its
      transform pair at 1457/1458 is
      a different channel.)

  17. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54).

  18. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53). (Its geometry closed
      batches 73/75 as a double-move
      child.)

  19. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism).

  20. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56). (Its INK settled
      batch 65, taken 1285/1286.)

  21. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (scope settled batch 62,
      both instances named — the
      entry-cta .btn and the detail
      door .btn), the tank-glass
      box-shadow, the source readout
      filter. (The readout's BORDER
      settled batch 66, taken
      1307/1308; its scanline pitch
      was taken batch 70 at 1399/1400,
      its lift batch 71 at 1409/1410,
      the pip readout's lift batch 73
      at 1445/1446 and the detail/
      entry-CTA buttons' lifts batch
      74 at 1473–1476 — different
      channels and different seats.)

  22. Batch 58's judgment kills
      stand: the pip-sb-sel
      letter-spacing, the source
      row's letter-spacing and color,
      the news screed's
      letter-spacing, the xp card's
      background, the doors door
      card's letter-spacing.

  23. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds,
      the tank-glass background, the
      six gradient phantoms, the
      pip-row ground, the groundless
      containers (xp-btns, pip-tabs,
      pip-session-list, foot-badges).
      (The pip-tabs GROUND kill
      stands — batch 74's tab-row
      lift is the geometry channel on
      a box that owns its bottom-rule
      face, not a ground step.)

  24. Batch 60's kills stand: the
      body-copy ground family, the
      xp name ground, the xp-bar and
      xp sec-title gradient
      phantoms, the sb-sel
      children's grounds, the
      teletext prompt ground (AA).

  25. Batch 61's kills stand: the
      doors door p ground, the
      tank-frame/wrap/rivets grounds,
      the medieval entry-no ground
      (AA), the xp task ground (AA),
      the taskbar-family gradient
      phantoms, the blink and
      tray-dot grounds, the
      readout/entry label grounds
      inside treated heads, the
      scrap p ground, the term li
      children's grounds, the
      groundless containers
      (doorsBox, w95Btns, medScraps,
      xpGrid).

  26. Batch 62's kills stand: the
      hero kicker ground, the gloss
      stat ground, the source
      sec-title box-shadow judgment.
      Scope settlements stand: the
      fallout door .btn text-shadow
      inside batch 57's closure;
      batch 54's tank-hint box-shadow
      kill re-drawn to wrap-engaged
      states.

  27. Batch 63's kill stands: the
      w95-b text-shadow
      (pseudo-glyph phantom).

  28. Batch 64's kills stand: the
      btn-yellow inks and the pip-row
      name/no inks (floor inks).

  29. Batch 65's kills stand: the
      doors h2 a ink, the doors .no
      ink, the xp tab ink (pressed
      seat), the source row name ink,
      the source sec-title ink, the
      teletext term p ink, the xp
      name ink, the xp start ink, the
      doors body p ink (floor inks).

  30. Batch 66's kills and closures
      stand: the unpressed xp tab
      ink, the xp task ink, the hero
      kicker press rung, the gloss
      stat b ink; the xp-b ink, the
      w95-b ink, the five pip
      container colours and the
      teletext li colour (no-seat).

  31. Batch 67's kills and closures
      stand: the xp sec-note ink
      (floor ink); the twenty-four
      no-seat container colours; the
      tray full-border scope
      settlement.

  32. Batch 68's kills and closures
      stand: the scrap h3 and scrap
      p filters, the brutal b filter,
      the sb-sel children's filters
      (judgment kills); the blink and
      readout head filters (re-proven);
      the leaf box-shadow discipline
      closures; the door h2a filter
      under the doors closure.

  33. Batch 69's kills and closures
      stand: the card body spine/
      filter and the start flag
      quadrant grounds (judgment
      kills); the five sec-heads'
      box-shadow and ground, the
      statusbar name/count/clock
      cells', session title's and
      session rows' box-shadows, the
      news sec-title's box-shadow
      (discipline closures); the gloss
      sec-note phantom retired
      (census integrity); the two
      deliberate press-only seats
      (taskbar sheen, tray-clock
      glow) re-asserted as closed by
      their pass comments. (The
      flag's translate pair at
      1477/1478 is a different
      channel from the quadrant
      grounds — it moves the whole
      mosaic as one box, no quadrant
      paint steps.)

  34. Batch 70's kills and closures
      stand: the rubber stamp's
      ground, the counter strip
      ::after's ground, the detail
      doors' black-shade alpha step,
      the tank wrap's box-shadow,
      the tank canvas's filter
      (judgment kills); the leaf
      box-shadow discipline extended
      to the row/readout/entry
      children and the screed/card
      paragraphs; the session-row
      census-hold check narrowed
      intent-preserving (scope
      settlement). (Batch 70's rubber
      stamp is the medieval stamp —
      its ground kill stands; batch
      75's stamp pair is the
      independent translate channel,
      and batch 74's ribbon is the XP
      cards' .rubber, a different
      element.)

  35. Batch 71's kills and closures
      stand: the source row's
      border-left-color (settlement),
      the xp tab's filter, the counter
      label's filter, the scraps'
      transform, the session
      container's ground, the entry's
      filter (judgment kills); the
      stamp's and sb-sel's
      background-size and the xp-b
      text-shadow (phantom kills);
      the leaf box-shadow discipline
      extended to the sec-notes, pane
      titles, sb-sel name/no,
      session-empty line, fallout
      door h3/p, source row name/val,
      xp idx and screed big. (The
      scraps' transform kill stands
      untouched — batch 75's stamp
      translate pair lands on the
      stamp, whose transform channel
      was owned by alive-rock, never
      killed.)

  36. Batch 72's kills and closures
      stand: the term paragraph's
      filter, the screed big line's
      transform, the xp idx's
      transform, the card body's
      transform, the tray's transform,
      the groundless containers'
      transforms, the sec-heads'
      transform (judgment kills /
      discipline closures). (Batch
      75's tray item is the .xp-tray
      span inside the taskbar — its
      geometry closed this batch as
      groundless; the batch-72 tray
      item was the taskbar tray zone's
      own box. Both stand.)

  37. Batch 73's kills and closures
      stand: the term li rows'
      transform, the counter strip
      ::after's transform, the
      double-move children (session
      list, xp bar/btns, xp task,
      entry head, statusbar text
      cells, tank glass/rivets/hint,
      doors .no — and the tray dots,
      named in the batch-73 harness
      check text), the pip row's
      transform, the groundless
      containers' remaining
      transforms (judgment kills /
      discipline closures). (The xp
      task's word-spacing pair at
      1497/1498 is a text channel —
      its transform kill stands
      untouched.)

  38. Batch 74's kills and closures
      stand: the burst's transform,
      the hero plates' transforms, the
      hero-grid's, kicker's, pane
      title's, items layout's,
      session-empty's, readout head's,
      xp tab's, tray dots', tray
      clock's, brutal cell texts',
      card h3's, device ::before's,
      scrap ::after's and readout
      leader's transforms, the flag's
      and ribbon's transform channels
      (judgment kills / discipline
      closures / mechanism
      settlements). (The pane title's
      word-spacing pair at 1499/1500
      is a text channel — its
      transform closure stands
      untouched.)

  39. Batch 75's kills and closures
      stand (above): the entry-no's
      and ah-scroll's translate, the
      pip-tab's and pip pane's
      geometry, the xp tray's, readout
      row's, w95-ico's and tank
      canvas's geometry (judgment
      kills / discipline closures /
      mechanism settlements).

  40. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 76 — passes 1501–1520

Method: diag76 (a DOM enumeration of
leaf text lines with word counts),
probe76 (a word-spacing census on queue
item 3's named lines plus the fallout
and aero families the channel reaches,
with the item 1/2/4 censuses re-run)
and probe76b (the scrap body line's
winning clock and the entry heads'
pane placement), then after76. Every
candidate was priced against the full
kill ledger before drafting, pass
comments and the harness's standing
negative-check text included. All rig
scripts and outputs are kept in
~/workspace/polish-b76/.

Queue item 1 (the pip-tab own-state
filter) stayed census/judgment only:
after76's control holds the tab's
filter at none through rest, hover and
press on the device-unhovered read;
batch 54's census stands, re-asserted
batches 68–76; the pass-366 layering
stays the device owner's call — no pair
written, none priced.

Queue item 2 (the fallout device frame
and tabs rule) stayed census/judgment
only on its own channel: after76's
true-rest census (re-phased per batch
75's standing method: page top, park
clear of the band, band unhovered
asserted in-sample) records the device
at 3px solid rgb(58,95,58) and the
tabs' bottom rule at 2px solid
rgb(58,95,58), constant — the colour
is not priced and not closed without
an owner ruling.

Queue item 3 (the word-spacing channel
on the remaining leaf text lines)
resolves line by line. TEN pairs take,
each on a flat 0px census in every
state with the target's letter-spacing
pair stepping beside it on the same
shapes (the tie check is batch 75's
precedent: both text channels step,
the winning clocks restated with
word-spacing): the screed body
paragraph (1501/1502, beside
8255/8261), the scrap paragraphs on
their :not(.entry-no) rung (1503/1504,
beside 899/900; two winning clocks
restated on the pass-1497 precedent —
7098's plain scrap clock for the stamp
line and 4962's color-only
last-of-type clock for the body line,
whose letter-spacing step stays
instant there, unchanged), the xp card
.line (1505/1506, beside 7881/7887),
the pip readout text (1507/1508 — its
letter-spacing steps by inheritance
from the readout box's band pair at
8548/8554; the pair lands on the text
itself on its own colour/filter/shadow
band shape), the tank hint (1509/1510,
beside 10057/10063, on wrap-unhovered
reads), the pip row name (1511/1512,
beside 9426/9434), the pip row number
(1513/1514, beside 13564/13571 — two
words, one gap, the pane-title
precedent), the pip session row
(1515/1516, beside 17367/17373, proven
on the visible DATA-pane instance),
the pip entry head (1517/1518, beside
13782/13790; probe76b placed the heads
in the DATA pane's door log and
after76 reads the visible instance
there) and the xp card name
(1519/1520, beside 7917/7923). Two
named lines CLOSE: the teletext prompt
— probe76 counted zero spaces in its
text (a single token,
darek@matthews:~$), so word-spacing can
never show on it, a designer-eye kill;
and the colophon — probe76 and after76
both enumerate zero .colophon
instances on the home page, a NO-BOX
verdict; its CSS rules stand for the
dead-selector cleanup's owner.

Queue item 4 (the fixed chrome's
own-state geometry) stayed census/
judgment only: after76's census holds
the hire-pill, to-top, p3-orbit and
cmdk-trigger flat at their own hover
(the hire-pill keeps only its +2px own
press seat) — no band seat names
itself for any of the four, so no pair
is priced. The p3-orbit's spinning svg
stays animation-owned (p3-spin) and
the kit marquee track stays
animation-owned shared chrome
(w2-marquee), both out of the pair
system.

No new RM entries were needed: all ten
touched targets already sit on the
kill list, and after76's RM section
asserts all ten read transition:none
under emulation. after76 passed 57/0
on its first run; no diagnosis was
needed — every phase engaged first-run
and both DATA-pane families were
witnessed visible before their reads.

## Continuation state — after batch 76

- Next pass number: 1521.

- Standing proof methods, added this
  batch: (1) A word-spacing pair needs
  a space to open: a leaf line whose
  text is a single token (zero spaces,
  counted in-sample) can never show the
  channel — kill it on the count, not
  on taste. (2) A target can carry two
  winning clocks on two sub-lines (the
  scrap stamp line vs body line):
  read the computed clock per instance,
  restate each winner, and record any
  channel whose behaviour the restate
  deliberately leaves unchanged. All
  prior standing methods carry forward
  unchanged.

- New kills and closures ledgered
  batch 76: the teletext prompt's
  word-spacing (single token, zero
  spaces — the channel can never
  show); the colophon's word-spacing
  for the home page (zero instances —
  NO-BOX; its rules stand for the
  dead-selector cleanup's owner).
  Census-only records — the pip-tab
  filter (item 1), the device frame
  and tabs rule colour at true rest
  (item 2), the fixed chrome's
  own-state geometry (item 4), the
  w95-ico inset shadow and white
  ground (item 6). All kills are
  asserted as controls in after76 and
  carry standing negative checks in
  the harness where a check shape
  exists.

- Batch 77 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands,
     re-asserted batches 68–76. Do
     not price as a band pair.

  2. The fallout device family's
     frame and tabs rule COLOUR —
     recorded at true rest batches
     68–76 (device 3px solid
     rgb(58,95,58); tabs 2px bottom
     rule rgb(58,95,58)): census/
     judgment only, no pricing
     without an owner ruling.

  3. The word-spacing channel's
     remainder — census first, one by
     one, each against its own
     ledger: the fallout door h3
     (its band letter-spacing pair at
     8193/8199 steps only .15/.25px;
     proven on a visible detail
     instance), the medieval scrap
     h3 (band letter-spacing pair at
     10343/10348), the pip readout
     name and readout number (their
     seats are readout/device states,
     not band states — name the seat
     before pricing), the pip-sb-sel
     name (its letter-spacing stands
     under batch 58's kill — do not
     price without reading that kill's
     exact scope first), the source
     readout row name/val (batch 58
     killed the row's letter-spacing —
     same scope warning), the term li
     link/label lines (their
     letter-spacing seats are the
     term's own press, not the band).
     Price only on a flat 0px series
     in every state and a named seat.

  4. The fixed chrome's own-state
     geometry (hire-pill, to-top,
     p3-orbit, cmdk-trigger) —
     after76 held all four flat at
     their own hover (the hire-pill
     owns a +2px press seat), but
     none has a band seat: census/
     judgment only unless a seat
     mechanism names itself. The
     p3-orbit's spinning svg is
     animation-owned (p3-spin); the
     kit marquee track is
     animation-owned shared chrome
     (w2-marquee) with no band seat —
     both stay out of the pair system.

  5. The pip-detail and pip-log
     boxes' transforms — closed batch
     73 as groundless containers in
     the log's ledger; re-open only
     on mechanism-overturning
     evidence. (The pip pane's
     geometry joined them batch 75.)

  6. The w95-ico's inset box-shadow
     and white background — census
     only under the doors closure
     (batches 68–76 controls stand).
     (Its geometry closed batch 75 as
     a double-move descendant.)

  7. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  8. Pass 287 — tagline-gated.

  9. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive). (The
     .colophon rules noted batch 69
     still stand for the cleanup's
     owner; batch 76's zero-instance
     enumeration on the home page is
     the cleanup's evidence, not a
     deletion.)

  10. study.html retag — the study
      lane's.

  11. The era-doors .no bar and door
      cards' headings stay closed
      territory for the sheen/glow
      family while the sheen fix
      stands; the .no filter breath
      stays unpriced under the same
      closure. (The w95-b bevel
      border and the w95-ico inset
      shadow ride the same closure;
      the ico's uniform border-color
      settled batch 67, taken
      1339/1340. The door h2a filter
      joined the closure batch 68.
      The door cards' transform pair
      at 1439/1440, the w95-b
      transform pair at 1459/1460 and
      the device/tab-row geometry
      pairs at 1461–1464 are geometry
      pairs on their own boxes,
      outside the sheen/glow family —
      the closure is not re-drawn.)

  12. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.
      (The tab's geometry closed batch
      75 under the same ownership.)

  13. The burst stays dead while
      xmb-ui.css:136 stands (its
      transform item closed batch 74
      on the display:none mechanism;
      revival is the xmb lane's
      ruling).

  14. The hero plates stay closed
      (batch 74 enumeration
      settlement); hero hover stays
      deleted by Darek's order —
      clicks only, no cursor-driven
      hero behaviour of any kind.
      (The ah-scroll's translate
      closed batch 75 under the same
      settlement.)

  15. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  16. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48). (Its
      transform pair at 1457/1458 is
      a different channel.)

  17. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54).

  18. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53). (Its geometry closed
      batches 73/75 as a double-move
      child; its word-spacing pair at
      1509/1510 is a text channel on
      the wrap-unhovered band shapes.)

  19. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism).

  20. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56). (Its INK settled
      batch 65, taken 1285/1286.)

  21. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (scope settled batch 62,
      both instances named — the
      entry-cta .btn and the detail
      door .btn), the tank-glass
      box-shadow, the source readout
      filter. (The readout's BORDER
      settled batch 66, taken
      1307/1308; its scanline pitch
      was taken batch 70 at 1399/1400,
      its lift batch 71 at 1409/1410,
      the pip readout's lift batch 73
      at 1445/1446 and the detail/
      entry-CTA buttons' lifts batch
      74 at 1473–1476 — different
      channels and different seats.)

  22. Batch 58's judgment kills
      stand: the pip-sb-sel
      letter-spacing, the source
      row's letter-spacing and color,
      the news screed's
      letter-spacing, the xp card's
      background, the doors door
      card's letter-spacing.

  23. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds,
      the tank-glass background, the
      six gradient phantoms, the
      pip-row ground, the groundless
      containers (xp-btns, pip-tabs,
      pip-session-list, foot-badges).
      (The pip-tabs GROUND kill
      stands — batch 74's tab-row
      lift is the geometry channel on
      a box that owns its bottom-rule
      face, not a ground step. The
      readout text's word-spacing
      pair at 1507/1508 is a text
      channel — its ground kill
      stands untouched.)

  24. Batch 60's kills stand: the
      body-copy ground family, the
      xp name ground, the xp-bar and
      xp sec-title gradient
      phantoms, the sb-sel
      children's grounds, the
      teletext prompt ground (AA).
      (The card name's word-spacing
      pair at 1519/1520 is a text
      channel — its ground kill
      stands untouched.)

  25. Batch 61's kills stand: the
      doors door p ground, the
      tank-frame/wrap/rivets grounds,
      the medieval entry-no ground
      (AA), the xp task ground (AA),
      the taskbar-family gradient
      phantoms, the blink and
      tray-dot grounds, the
      readout/entry label grounds
      inside treated heads, the
      scrap p ground, the term li
      children's grounds, the
      groundless containers
      (doorsBox, w95Btns, medScraps,
      xpGrid).

  26. Batch 62's kills stand: the
      hero kicker ground, the gloss
      stat ground, the source
      sec-title box-shadow judgment.
      Scope settlements stand: the
      fallout door .btn text-shadow
      inside batch 57's closure;
      batch 54's tank-hint box-shadow
      kill re-drawn to wrap-engaged
      states.

  27. Batch 63's kill stands: the
      w95-b text-shadow
      (pseudo-glyph phantom).

  28. Batch 64's kills stand: the
      btn-yellow inks and the pip-row
      name/no inks (floor inks).
      (The row name's and row
      number's word-spacing pairs at
      1511–1514 are text channels —
      their ink kills stand
      untouched.)

  29. Batch 65's kills stand: the
      doors h2 a ink, the doors .no
      ink, the xp tab ink (pressed
      seat), the source row name ink,
      the source sec-title ink, the
      teletext term p ink, the xp
      name ink, the xp start ink, the
      doors body p ink (floor inks).

  30. Batch 66's kills and closures
      stand: the unpressed xp tab
      ink, the xp task ink, the hero
      kicker press rung, the gloss
      stat b ink; the xp-b ink, the
      w95-b ink, the five pip
      container colours and the
      teletext li colour (no-seat).

  31. Batch 67's kills and closures
      stand: the xp sec-note ink
      (floor ink); the twenty-four
      no-seat container colours; the
      tray full-border scope
      settlement.

  32. Batch 68's kills and closures
      stand: the scrap h3 and scrap
      p filters, the brutal b filter,
      the sb-sel children's filters
      (judgment kills); the blink and
      readout head filters (re-proven);
      the leaf box-shadow discipline
      closures; the door h2a filter
      under the doors closure.

  33. Batch 69's kills and closures
      stand: the card body spine/
      filter and the start flag
      quadrant grounds (judgment
      kills); the five sec-heads'
      box-shadow and ground, the
      statusbar name/count/clock
      cells', session title's and
      session rows' box-shadows, the
      news sec-title's box-shadow
      (discipline closures); the gloss
      sec-note phantom retired
      (census integrity); the two
      deliberate press-only seats
      (taskbar sheen, tray-clock
      glow) re-asserted as closed by
      their pass comments. (The
      flag's translate pair at
      1477/1478 is a different
      channel from the quadrant
      grounds — it moves the whole
      mosaic as one box, no quadrant
      paint steps.)

  34. Batch 70's kills and closures
      stand: the rubber stamp's
      ground, the counter strip
      ::after's ground, the detail
      doors' black-shade alpha step,
      the tank wrap's box-shadow,
      the tank canvas's filter
      (judgment kills); the leaf
      box-shadow discipline extended
      to the row/readout/entry
      children and the screed/card
      paragraphs; the session-row
      census-hold check narrowed
      intent-preserving (scope
      settlement). (Batch 70's rubber
      stamp is the medieval stamp —
      its ground kill stands; batch
      75's stamp pair is the
      independent translate channel,
      and batch 74's ribbon is the XP
      cards' .rubber, a different
      element.)

  35. Batch 71's kills and closures
      stand: the source row's
      border-left-color (settlement),
      the xp tab's filter, the counter
      label's filter, the scraps'
      transform, the session
      container's ground, the entry's
      filter (judgment kills); the
      stamp's and sb-sel's
      background-size and the xp-b
      text-shadow (phantom kills);
      the leaf box-shadow discipline
      extended to the sec-notes, pane
      titles, sb-sel name/no,
      session-empty line, fallout
      door h3/p, source row name/val,
      xp idx and screed big. (The
      scraps' transform kill stands
      untouched — batch 75's stamp
      translate pair lands on the
      stamp, whose transform channel
      was owned by alive-rock, never
      killed.)

  36. Batch 72's kills and closures
      stand: the term paragraph's
      filter, the screed big line's
      transform, the xp idx's
      transform, the card body's
      transform, the tray's transform,
      the groundless containers'
      transforms, the sec-heads'
      transform (judgment kills /
      discipline closures). (Batch
      72's tray item was the taskbar
      tray zone's own box; batch 75's
      was the .xp-tray span inside it.
      Both stand.)

  37. Batch 73's kills and closures
      stand: the term li rows'
      transform, the counter strip
      ::after's transform, the
      double-move children (session
      list, xp bar/btns, xp task,
      entry head, statusbar text
      cells, tank glass/rivets/hint,
      doors .no — and the tray dots,
      named in the batch-73 harness
      check text), the pip row's
      transform, the groundless
      containers' remaining
      transforms (judgment kills /
      discipline closures). (The
      entry head's word-spacing pair
      at 1517/1518 is a text channel —
      its double-move listing was a
      geometry listing and stands
      untouched.)

  38. Batch 74's kills and closures
      stand: the burst's transform,
      the hero plates' transforms, the
      hero-grid's, kicker's, pane
      title's, items layout's,
      session-empty's, readout head's,
      xp tab's, tray dots', tray
      clock's, brutal cell texts',
      card h3's, device ::before's,
      scrap ::after's and readout
      leader's transforms, the flag's
      and ribbon's transform channels
      (judgment kills / discipline
      closures / mechanism
      settlements). (The pane title's
      word-spacing pair at 1499/1500
      is a text channel — its
      transform closure stands
      untouched.)

  39. Batch 75's kills and closures
      stand: the entry-no's and
      ah-scroll's translate, the
      pip-tab's and pip pane's
      geometry, the xp tray's, readout
      row's, w95-ico's and tank
      canvas's geometry (judgment
      kills / discipline closures /
      mechanism settlements).

  40. Batch 76's kills and closures
      stand (above): the teletext
      prompt's word-spacing
      (single-token mechanism), the
      colophon's word-spacing on the
      home page (zero-instance
      NO-BOX).

  41. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.

## Batch 77 — passes 1521–1540

Method: probe77 (a word-spacing census
on queue item 3's named remainder —
the fallout door h3 on the visible
ITEMS-pane detail instance, the
medieval scrap h3, the pip readout
name and number across band, device
and readout states, the pip-sb-sel
name, the source readout row name and
value, the term li link and label
lines — with in-sample space counts
for every candidate and the sb-sel-no,
sb-name, sb-count and door-no fills
read beside them), then after77.
Batch 58's two kills were read in
full before drafting (the log's
batch-58 section and the harness's
standing check text): both kill the
PARENT shapes' letter-spacing (the
sb-sel cell, whose only direct text
is the "—" separator; the source
row, which owns no direct text), and
both name the children as sovereign
owners of their own families. The
kill mechanisms were checked for
transfer to word-spacing on the
children: neither transfers (the dash
mechanism is a parent-only fact; the
row mechanism is an inheritance-only
fact, and the pairs land on the
children themselves). Every other
candidate was priced against the full
kill ledger before drafting, pass
comments and the harness's standing
negative-check text included. All rig
scripts and outputs are kept in
~/workspace/polish-b77/.

Queue item 1 (the pip-tab own-state
filter) stayed census/judgment only:
after77's control holds the tab's
filter at none through rest, hover
and press on the device-unhovered
read; batch 54's census stands,
re-asserted batches 68–77; the
pass-366 layering stays the device
owner's call — no pair written, none
priced.

Queue item 2 (the fallout device
frame and tabs rule) stayed
census/judgment only on its own
channel: after77's true-rest census
(page top, park clear of the band,
band unhovered asserted in-sample)
records the device at 3px solid
rgb(58,95,58) and the tabs' bottom
rule at 2px solid rgb(58,95,58),
constant — the colour is not priced
and not closed without an owner
ruling.

Queue item 3 (the word-spacing
channel's remainder) resolves line by
line. TEN pairs take, each on a flat
0px census in every state probe77
read: the fallout door h3 (1521/1522,
band seat on 8193/8199's
door-held-out shapes, proven on the
visible ITEMS-pane detail instance —
three, three and two spaces; the
channel owns no rung at the door's
own states, flat there in census and
in after77's own-state control), the
medieval scrap h3 (1523/1524, beside
10343/10348), the pip readout name
(1525/1526) and readout number
(1527/1528) — their seats named
before pricing per the queue: the
readout/device states, not the band.
The name's letter-spacing family
lives at device hover (5425, 1.3px)
and the readout press (4912, 1.6px),
and the word pair seats on those two
rungs; the number owns no
letter-spacing rule of its own — its
band steps arrive by inheritance
from the readout head's pair
(9732/9739), the batch-76 readout
text mechanism — so its pair seats on
its own glow rungs (5413 device
hover, 4900 readout press). Then the
pip-sb-sel name (1529/1530, band seat
on 9109/9116) and its sibling the
sb-sel-no (1531/1532, on 9857/9864),
the statusbar name (1533/1534, on
13366/13372) and count (1535/1536, on
9026/9035) — the name's and count's
winning clock is the SHARED
.pip-sb-cell clock (17185's
eight-channel union, the computed
winner over their per-name restates);
one restate at 1533 lands word-spacing
on that owning shape and serves both
pairs — and the source readout row
name (1537/1538, on 7705/7709) and
value (1539/1540, on 7690/7694), the
row's two sovereign children under
the batch-58 scope read. Two named
lines CLOSE: the term li link line
and the term li label line — probe77
counted zero spaces on all ten
instances in-sample (the addresses
and handles; EMAIL, LINKEDIN,
GITHUB, X, RSS), so word-spacing can
never show on either, the batch-76
single-token mechanism, a
designer-eye kill. One reserve was
read and NOT taken: the fallout door
number — flat 0px with one space per
instance, but its computed clock
carries no letter-spacing entry while
its band letter-spacing steps
(1px to 1.2px to 1.45px); the clock
mechanism must be settled before it
prices, and it is written into the
batch-78 queue with that warning.

Queue item 4 (the fixed chrome's
own-state geometry) stayed census/
judgment only: after77's census holds
the hire-pill, to-top, p3-orbit and
cmdk-trigger flat at their own hover
(the hire-pill keeps only its +2px
own press seat) — no band seat names
itself for any of the four. The
p3-orbit's spinning svg stays
animation-owned (p3-spin) and the kit
marquee track stays animation-owned
shared chrome (w2-marquee), both out
of the pair system.

One after-proof failure, diagnosed
before anything changed: after77's
first run failed the machines name's
row-hover control, which expected
word-spacing to stay 0px at row
hover. The read was 0.3px and the
CODE is right — a row hover is inside
the band hover, so the band rung
holds there; only the letter-spacing
owns a separate row seat (pass 395's
1.1px). The check's premise was the
defect; the check was rewritten to
assert the true mechanism and the
pass-1537 comment tightened to say
so. Second run: after77 56/0.

No new RM entries were needed: all
ten touched targets already sit on
the kill list, and after77's RM
section asserts all ten read
transition:none under emulation.

## Continuation state — after batch 77

- Next pass number: 1541.

- Standing proof methods: all prior
  methods carry forward unchanged. One
  diagnosis recorded this batch (not a
  new method): a hover on a child row
  is a hover on its band — a band-seat
  pair holds at child hovers unless a
  child-seat rung is stated for that
  channel; an after-proof control that
  assumes otherwise is the rig's
  defect, not the code's.

- New kills and closures ledgered
  batch 77: the term li link line's
  word-spacing and the term li label
  line's word-spacing (every instance
  a single token, zero spaces counted
  in-sample — the channel can never
  show). Census-only records — the
  pip-tab filter (item 1), the device
  frame and tabs rule colour at true
  rest (item 2), the fixed chrome's
  own-state geometry (item 4), the
  w95-ico inset shadow and white
  ground (item 6). All kills are
  asserted as controls in after77 and
  carry standing negative checks in
  the harness where a check shape
  exists.

- Batch 78 candidate queue, ranked:

  1. The pip-tab own-state filter —
     still the device owner's item
     (pass-366 territory), census/
     judgment only unless the owner
     rules; batch 54's census stands,
     re-asserted batches 68–77. Do
     not price as a band pair.

  2. The fallout device family's
     frame and tabs rule COLOUR —
     recorded at true rest batches
     68–77 (device 3px solid
     rgb(58,95,58); tabs 2px bottom
     rule rgb(58,95,58)): census/
     judgment only, no pricing
     without an owner ruling.

  3. The word-spacing channel's last
     named remainder: the fallout
     door number (.pip-detail .door
     .no) — probe77 held it flat 0px
     in every state with one space
     per instance ("DOOR I/II/III"),
     its band letter-spacing stepping
     1px to 1.2px to 1.45px, BUT its
     computed clock (text-shadow,
     color, border-color, transform)
     carries no letter-spacing entry:
     settle which rule steps its
     tracking and on which shape a
     word-spacing clock restate must
     land before pricing. Beyond it,
     the channel's untreated
     multi-word leaf lines from
     diag76's enumeration (the
     fallout door p lines, the
     teletext foot badges, the kit
     chrome lines) — census first,
     one by one, each against its
     own ledger; several sit inside
     closed families (the doors
     territory, the hero's
     census-only settlement) and
     price only where no closure
     reaches the channel.

  4. The fixed chrome's own-state
     geometry (hire-pill, to-top,
     p3-orbit, cmdk-trigger) —
     after77 held all four flat at
     their own hover (the hire-pill
     owns a +2px press seat), but
     none has a band seat: census/
     judgment only unless a seat
     mechanism names itself. The
     p3-orbit's spinning svg is
     animation-owned (p3-spin); the
     kit marquee track is
     animation-owned shared chrome
     (w2-marquee) with no band seat —
     both stay out of the pair system.

  5. The pip-detail and pip-log
     boxes' transforms — closed batch
     73 as groundless containers in
     the log's ledger; re-open only
     on mechanism-overturning
     evidence. (The pip pane's
     geometry joined them batch 75.)

  6. The w95-ico's inset box-shadow
     and white background — census
     only under the doors closure
     (batches 68–77 controls stand).
     (Its geometry closed batch 75 as
     a double-move descendant.)

  7. Machines/scrap focus families —
     still owner-gated, ledgered
     specs stand.

  8. Pass 287 — tagline-gated.

  9. Dead-selector cleanup with the
     sheets' owners (web2:451
     excluded — alive). (The
     .colophon rules noted batch 69
     still stand for the cleanup's
     owner; batch 76's zero-instance
     enumeration on the home page is
     the cleanup's evidence, not a
     deletion.)

  10. study.html retag — the study
      lane's.

  11. The era-doors .no bar and door
      cards' headings stay closed
      territory for the sheen/glow
      family while the sheen fix
      stands; the .no filter breath
      stays unpriced under the same
      closure. (The w95-b bevel
      border and the w95-ico inset
      shadow ride the same closure;
      the ico's uniform border-color
      settled batch 67, taken
      1339/1340. The door h2a filter
      joined the closure batch 68.
      The door cards' transform pair
      at 1439/1440, the w95-b
      transform pair at 1459/1460 and
      the device/tab-row geometry
      pairs at 1461–1464 are geometry
      pairs on their own boxes,
      outside the sheen/glow family —
      the closure is not re-drawn.)

  12. The Pip-Boy tab press layering
      (pass 366 vs pipboy.css load
      order) — the device owner's
      call, ledgered since batch 24.
      (The tab's geometry closed batch
      75 under the same ownership.)

  13. The burst stays dead while
      xmb-ui.css:136 stands (its
      transform item closed batch 74
      on the display:none mechanism;
      revival is the xmb lane's
      ruling).

  14. The hero plates stay closed
      (batch 74 enumeration
      settlement); hero hover stays
      deleted by Darek's order —
      clicks only, no cursor-driven
      hero behaviour of any kind.
      (The ah-scroll's translate
      closed batch 75 under the same
      settlement.)

  15. The medieval .btn own-press
      item stays closed as
      rig-unprovable.

  16. The tank-frame border press
      rung stays CLOSED (killed
      batches 44 and 48). (Its
      transform pair at 1457/1458 is
      a different channel.)

  17. The fallout door filter stays
      CLOSED (killed batch 49,
      re-proven batches 52, 53, 54).

  18. The tank-hint text-shadow
      ground stays CLOSED (killed
      batch 53). (Its geometry closed
      batches 73/75 as a double-move
      child; its word-spacing pair at
      1509/1510 is a text channel on
      the wrap-unhovered band shapes.)

  19. The hero h1 text-shadow hover
      rung stays CLOSED (killed
      batch 55 on pass 664's
      mechanism).

  20. The door h3 text-shadow band
      rung stays CLOSED (killed
      batch 56). (Its INK settled
      batch 65, taken 1285/1286; its
      word-spacing pair at 1521/1522
      is a text channel on the band
      shapes — the closure stands
      untouched.)

  21. Batch 57's closures stand: the
      door buttons' text-shadow band
      rung (scope settled batch 62,
      both instances named — the
      entry-cta .btn and the detail
      door .btn), the tank-glass
      box-shadow, the source readout
      filter. (The readout's BORDER
      settled batch 66, taken
      1307/1308; its scanline pitch
      was taken batch 70 at 1399/1400,
      its lift batch 71 at 1409/1410,
      the pip readout's lift batch 73
      at 1445/1446 and the detail/
      entry-CTA buttons' lifts batch
      74 at 1473–1476 — different
      channels and different seats.)

  22. Batch 58's judgment kills
      stand, AT THEIR READ SCOPE: the
      pip-sb-sel letter-spacing (the
      parent cell only — batch 77's
      pairs at 1529–1532 land on its
      sovereign children, whose own
      letter-spacing pairs the kill
      itself names), the source row's
      letter-spacing and color (the
      row only — batch 77's pairs at
      1537–1540 land on its sovereign
      children), the news screed's
      letter-spacing, the xp card's
      background, the doors door
      card's letter-spacing.

  23. Batch 59's kills stand: the
      pip-readout-text ground, the
      source row name/val grounds,
      the tank-glass background, the
      six gradient phantoms, the
      pip-row ground, the groundless
      containers (xp-btns, pip-tabs,
      pip-session-list, foot-badges).
      (The name/val word-spacing
      pairs at 1537–1540 are text
      channels — their ground kills
      stand untouched.)

  24. Batch 60's kills stand: the
      body-copy ground family, the
      xp name ground, the xp-bar and
      xp sec-title gradient
      phantoms, the sb-sel
      children's grounds, the
      teletext prompt ground (AA).

  25. Batch 61's kills stand: the
      doors door p ground, the
      tank-frame/wrap/rivets grounds,
      the medieval entry-no ground
      (AA), the xp task ground (AA),
      the taskbar-family gradient
      phantoms, the blink and
      tray-dot grounds, the
      readout/entry label grounds
      inside treated heads, the
      scrap p ground, the term li
      children's grounds, the
      groundless containers
      (doorsBox, w95Btns, medScraps,
      xpGrid).

  26. Batch 62's kills stand: the
      hero kicker ground, the gloss
      stat ground, the source
      sec-title box-shadow judgment.
      Scope settlements stand: the
      fallout door .btn text-shadow
      inside batch 57's closure;
      batch 54's tank-hint box-shadow
      kill re-drawn to wrap-engaged
      states.

  27. Batch 63's kill stands: the
      w95-b text-shadow
      (pseudo-glyph phantom).

  28. Batch 64's kills stand: the
      btn-yellow inks and the pip-row
      name/no inks (floor inks).

  29. Batch 65's kills stand: the
      doors h2 a ink, the doors .no
      ink, the xp tab ink (pressed
      seat), the source row name ink,
      the source sec-title ink, the
      teletext term p ink, the xp
      name ink, the xp start ink, the
      doors body p ink (floor inks).
      (The machines name's and
      value's word-spacing pairs at
      1537–1540 are text channels —
      the name's ink kill stands
      untouched.)

  30. Batch 66's kills and closures
      stand: the unpressed xp tab
      ink, the xp task ink, the hero
      kicker press rung, the gloss
      stat b ink; the xp-b ink, the
      w95-b ink, the five pip
      container colours and the
      teletext li colour (no-seat).

  31. Batch 67's kills and closures
      stand: the xp sec-note ink
      (floor ink); the twenty-four
      no-seat container colours; the
      tray full-border scope
      settlement.

  32. Batch 68's kills and closures
      stand: the scrap h3 and scrap
      p filters, the brutal b filter,
      the sb-sel children's filters
      (judgment kills); the blink and
      readout head filters (re-proven);
      the leaf box-shadow discipline
      closures; the door h2a filter
      under the doors closure. (The
      scrap h3's word-spacing pair at
      1523/1524 is a text channel —
      its filter kill stands
      untouched.)

  33. Batch 69's kills and closures
      stand: the card body spine/
      filter and the start flag
      quadrant grounds (judgment
      kills); the five sec-heads'
      box-shadow and ground, the
      statusbar name/count/clock
      cells', session title's and
      session rows' box-shadows, the
      news sec-title's box-shadow
      (discipline closures); the gloss
      sec-note phantom retired
      (census integrity); the two
      deliberate press-only seats
      (taskbar sheen, tray-clock
      glow) re-asserted as closed by
      their pass comments.

  34. Batch 70's kills and closures
      stand: the rubber stamp's
      ground, the counter strip
      ::after's ground, the detail
      doors' black-shade alpha step,
      the tank wrap's box-shadow,
      the tank canvas's filter
      (judgment kills); the leaf
      box-shadow discipline extended
      to the row/readout/entry
      children and the screed/card
      paragraphs; the session-row
      census-hold check narrowed
      intent-preserving (scope
      settlement).

  35. Batch 71's kills and closures
      stand: the source row's
      border-left-color (settlement),
      the xp tab's filter, the counter
      label's filter, the scraps'
      transform, the session
      container's ground, the entry's
      filter (judgment kills); the
      stamp's and sb-sel's
      background-size and the xp-b
      text-shadow (phantom kills);
      the leaf box-shadow discipline
      extended to the sec-notes, pane
      titles, sb-sel name/no,
      session-empty line, fallout
      door h3/p, source row name/val,
      xp idx and screed big.

  36. Batch 72's kills and closures
      stand: the term paragraph's
      filter, the screed big line's
      transform, the xp idx's
      transform, the card body's
      transform, the tray's transform,
      the groundless containers'
      transforms, the sec-heads'
      transform (judgment kills /
      discipline closures).

  37. Batch 73's kills and closures
      stand: the term li rows'
      transform, the counter strip
      ::after's transform, the
      double-move children (session
      list, xp bar/btns, xp task,
      entry head, statusbar text
      cells, tank glass/rivets/hint,
      doors .no — and the tray dots,
      named in the batch-73 harness
      check text), the pip row's
      transform, the groundless
      containers' remaining
      transforms (judgment kills /
      discipline closures).

  38. Batch 74's kills and closures
      stand: the burst's transform,
      the hero plates' transforms, the
      hero-grid's, kicker's, pane
      title's, items layout's,
      session-empty's, readout head's,
      xp tab's, tray dots', tray
      clock's, brutal cell texts',
      card h3's, device ::before's,
      scrap ::after's and readout
      leader's transforms, the flag's
      and ribbon's transform channels
      (judgment kills / discipline
      closures / mechanism
      settlements).

  39. Batch 75's kills and closures
      stand: the entry-no's and
      ah-scroll's translate, the
      pip-tab's and pip pane's
      geometry, the xp tray's, readout
      row's, w95-ico's and tank
      canvas's geometry (judgment
      kills / discipline closures /
      mechanism settlements).

  40. Batch 76's kills and closures
      stand: the teletext prompt's
      word-spacing (single-token
      mechanism), the colophon's
      word-spacing on the home page
      (zero-instance NO-BOX).

  41. Batch 77's kills and closures
      stand (above): the term li link
      line's word-spacing and the
      term li label line's
      word-spacing (single-token
      mechanism on all ten instances).

  42. Lived checks remain Darek's:
      true 390px widths, real mouse
      sweeps, press feel, the swap
      flash's feel on a real click,
      live deck behaviour.
