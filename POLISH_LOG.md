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
