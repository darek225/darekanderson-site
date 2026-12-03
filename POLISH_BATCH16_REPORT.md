# Polish Batch 16 — passes 301–320

Status: SHIPPED + LIVE. Merged to main at fe33592 (commits 3dfb66f
passes, 3c880bc harness + log, merge of a1dc1a5). Production verified
byte-identical Dec 2 evening ET: assets/polish-loop.css sha256
72b2dab0b683…, assets/polish-loop.js sha256 0aebf0800ec7… (fetched
via requests; curl's chunked stream is mangled by the egress proxy
mid-body — noted for future lanes).

Method: full Chromium (headless=new) serving the worktree, REAL mouse
state via Input.dispatchMouseEvent, rAF-pumped settling with double
samples, CSS.getMatchedStylesForNode dumps. Two shell facts worth
keeping: CSS.forcePseudoState does not work in this environment at
all, and the kit's first-visit veil re-shows itself in the shell
after dismissal (the kit's JS undoes clicks and even display:none
within a scroll or two), so probes hold it down with a
MutationObserver — the state a real reader reaches by closing it
once. Every repair below is proven in computed styles BEFORE and
AFTER in that browser.

## Queue verdicts (batch 15's four items, in order)

1. **Pass 283 — BROKEN, repaired as 304.** The stat is a `<button>`:
   a real press focuses it, the band holds :focus-within, and pass
   256's sibling sweep (0,5,2) outranks 283's :active rule (0,4,2).
   Clean record: hover left 220.281px (135%); press (:active true,
   :focus-within true) left still 220.281px, never the 23% hold.
   **Pass 294 — CONFIRMED WORKING, no repair.** With the veil held
   down, scrap hover reads exactly its written shadow
   (rgba(0,0,0,.45) 0 2px 4px) and transform, stable across samples.
   Its batch-15 unprovability was the veil, not the cascade. Its
   :focus-within twin can never fire (no focusable in any scrap) —
   logged as a stated twin under 284's convention.
2. **Pass 277 — restated as 301.** The band holds zero focusable
   descendants (counted live); its :focus-within rim could never
   fire. Declarations restated verbatim on 284's proven band-hover
   carrier; the original rule stays as the stated twin.
3. **Sweep — no new instance.** All 523 selector cores from the nine
   home sheets (comment/string-safe disk parse) tested against the
   live post-JS DOM; JS mutations inventoried. polish-loop.css holds
   no live :last-child selector. Tray :last-of-type rules land on
   their intended dots (clock is a `<span>` among `<i>` dots);
   badge nth-child(4n+k) phase-matches originals and marquee clones.
   Foreign :last-child selectors all land intended today — listed in
   POLISH_LOG.md, not fixed (web2 readout rows and counter cells,
   pass3 brutal cells, pipboy rows/entries/paragraphs).
4. **Pass 250 — dead on its only surface, repaired as 302.** The
   tank-window lane's `#tank.tank-wrap{box-shadow:none}` (1,1,0)
   outranks it; proven none under :target while --plx-hW runs live.
   That neutralization is Darek's no-halo order, so the arrival light
   moved onto the physical window instead of resurrecting the halo.
   The same evidence exposed **pass 299 dead by the same channel**
   (batch 15's matched-styles proof showed the declaration present;
   presence is not winning against (1,1,0)) — repaired as 303.

Death ledger (recorded in the log, not repaired — targets removed
by Darek's direct orders via other lanes): all .colophon passes
(50, 90, 170, 229, 280; element gone site-wide) and pass 21's
.dom-bubble half (background bubbles deleted; its gloss half lives).

## The passes

- **301 — REPAIR 277:** machines readout takes its half rim (0 0 26px
  rgba(255,102,0,.09)) on band hover. Proven: insets-only before;
  full stack ending in the .09 rim after, band hovered, readout not,
  band not :target.
- **302 — REPAIR 250:** #tank arrival lights the tank's physical
  window: frame catch-light takes the palette tint at .55, glass
  sheen .12→.20, rivets 1.35. Proven at #tank (frame inset computes
  the resolved tint at .55; first read caught the transition's first
  frame in the starved shell, settled reads unambiguous).
- **303 — REPAIR 299:** the feed tap lights the frame catch-light at
  .70. Proven under a held press at #tank.
- **304 — REPAIR 283:** the pressed stat's sheen hold (left:23%)
  restated on the armed carrier (band :focus-within + :active +
  :not(:focus-visible), (0,6,2)). Proven: 37.5156px under a real
  press, twice. Keyboard traversal keeps 256's design.
- **305 — REPAIR 217/260/261:** the SCROLL cue's press (1.45) and tab
  (1.25) brightnesses were dead — pass 22's pl-glow animation owns
  the filter channel. The states now retire the glow only (bob +
  cue pulse restated verbatim), and hover completes the set at 1.25.
  The hover rule carries the body.t-gloss prefix because a
  matched-styles dump proved xmb-ui.css's
  `body.t-gloss .ah-scroll{filter:none}` (0,2,1) sovereign over any
  (0,2,0) filter once the glow retires. Proven: press computes
  brightness(1.45) with the animation list cut to bob + pulse; hover
  computes brightness(1.25). The :focus-visible half shares the
  construction; the shell cannot raise :focus-visible synthetically
  (batch-17 queue keeps a real-browser tab-walk).
- **306 — task button hover:** the XP task button (no state answers
  in any sheet, grep-verified) lightens to brightness(1.18) for the
  hand. Proven.
- **307 — task button press:** dips to brightness(.92). Proven.
- **308 — task button arrival:** at #work it holds the pressed look
  (brightness(1.12) over a deepened inset), joining the tray dots'
  arrival holds. Proven at #work.
- **309 — colon arrival hold:** the tray clock's colon freezes lit
  (animation:none, opacity 1) at #work with its dots. Proven at two
  samples 1.3s apart.
- **310 — colon hover steady:** the same hold on tray hover, the
  approach twin. Proven.
- **311 — entry title hover ink:** the scrap's h3 (bare text, no
  anchor — markup-checked; the first version of this pass targeted
  a nonexistent h3 a and was caught by its own AFTER probe) takes
  the deep brick #7c2d12 on scrap hover. Proven: #4a2f16 →
  rgb(124,45,18). The rubricated first letter keeps its own colour.
- **312 — entry title press ink:** deepens to #5f2108 under the
  press. Proven: rgb(95,33,8).
- **313 — tank window hover light:** 302's light at half strength
  for the hand (frame .30, glass .16, rivets 1.18), :not(:active)
  keeping the press sovereign. Proven.
- **314 — teletext prompt arrival flip:** the prompt takes pass 17's
  color:inherit flip on :target. Proven at #contact:
  rgb(11,118,196) → rgb(255,255,255), the flipped line colour. (The
  hover comparison read caught the line's colour-cycle animation
  mid-phase in the starved shell; the :target value is the flip's
  own inherit, read directly.)
- **315 — start pill keyboard pre-light:** while the work band holds
  :focus-within (not :target) the pill takes brightness(1.08)
  saturate(1.08). Proven after pumped settling (the first read
  caught the pill's .18s filter transition at progress 0; the
  matched dump confirms the rule is the state's only filter
  declaration).
- **316 — entry number press:** the scrap's entry number takes the
  brick under the press with pin, stamp, paper and title. Proven:
  rgb(124,45,18) under a held press.
- **317 — Fallout selection:** #ffb000 on #0a0f0a. Proven
  (::selection computes rgb(255,176,0)).
- **318 — teletext selection:** #ffff00 on black. Proven.
- **319 — XP selection:** Luna blue #316ac5, white text. Proven.
- **320 — machines selection (capstone):** console orange #f60 on
  black. Proven. The selection set is closed — every chromatic band
  now selects in its own colours.

## Suites (merged tree)

- polish-loop harness: **636/0** (extended to 320 passes + spot
  checks for every new pass)
- clipv3/harness2: **235/0** — the empty-tagline contract holds
- clipv3/harness3: **39/0**
- home-polish: **29/29**
- bg: **61/61** (one run flaked 60/1 on the GL-stub fallback check;
  immediate re-run clean with no change — recorded as a flake)
- tank: **11/11**

Copy/facts untouched; implementation only in assets/polish-loop.css
+ assets/polish-loop.js; no first-person text; no new animations
(305 removes one in-state; the colon holds reuse animation:none);
reduced-motion posture unchanged.

## Continuation

- Next pass: **321**.
- Batch-17 queue: (1) real-browser tab-walk proof of 305's
  :focus-visible half; (2) the kit veil's shell re-show — flagged
  for the kit lane, not fixable from polish files, Darek's
  real-browser use is the standing counter-evidence; (3) machines
  :focus-within row twins stay stated until the band gains a
  control; (4) brutal/news selection still browser-default (little
  running text; revisit if copy grows); (5) lived checks remain
  Darek's — true 390px, real mouse sweeps, press feel of 303/304/307.
