# Polish Batch 17 Report — passes 321–340

Status: SHIPPED + LIVE-VERIFIED. Main at `080133e`
(merge of CD R3 + sheen fix included). Production
`assets/polish-loop.css`, `assets/polish-loop.js`
and `index.html` all sha256-identical to the
merged tree (fetched via Python requests).

## Queue verdicts (batch 16's four items)

1. **Pass 305 :focus-visible — PROVEN, closed.**
   Real keyboard tab-walk: 24 Tab presses landed
   on `.ah-scroll`, `matches(":focus-visible")`
   true, computed filter brightness(1.25),
   animation list `p3-bob, pl-cuepulse` (glow
   stays retired), stable across settled reads.
2. **Machines :focus-within twins (277/301)** —
   remain STATED, unfirable (zero focusable
   descendants in the band). Left stated, not
   counted.
3. **Brutal/news selection revisit** — NOT
   triggered: 0 commits touched index.html
   since batch-16 base `3dfb66f`; copy did not
   grow. Logged only.
4. **Death ledger** — stands (colophon passes
   50/90/170/229/280, pass 21's bubble half).
   Two NEW evidence-grade findings, ledgered in
   POLISH_LOG.md, neither repaired (see below):
   pass 111's shadow half DEAD, pass 33's shadow
   half IMPAIRED.

## Per-pass one-liners (all 20 proven in production computed styles)

- 321 fbadge press dip: verified press reads translateY(0) + inset shadow, vs hover's −2px/none.
- 322 screed arrival warmth: brick ring + warm glow read at #notes (also re-proven on the merged tree).
- 323 Fallout door arrival rim: DEAD on first proof (pass3:456 locks the rest shadow !important); repaired with !important (pass 262 precedent), re-proven at #doors.
- 324 Pip-Boy device hover glow: base stack + 14px/.1 layer appended under verified hover.
- 325 Pip-Boy device arrival glow: 22px/.16 layer read at #doors; written after 324 so landing wins ties.
- 326 screed hover lift: translateY(−2px) + deepened shadow under verified hover.
- 327 screed :focus-within lift: 326's values held with focus inside.
- 328 XP card :focus-within lift: held transform matrix equals web2.css:420's hover values exactly.
- 329 ticker pause: marquee track animationPlayState running→paused under verified hover.
- 330 xp-close press dip: dedicated press (actOk true) reads brightness(0.92) vs hover's 1.25.
- 331 console cursor arrival hold: blink reads animation none / opacity 1 at #machines. REPLACEMENT slot: the original (XP task :focus-visible) was killed in proofing — the taskbar is aria-hidden and the task a span; the state can never fire.
- 332 gloss ::selection: computes rgb(11,118,196) — the last band still on browser default.
- 333 door button keyboard pre-light: door :focus-within → btn 8px/.3 glow held. REPLACEMENT slot: the original (Win95 door :focus-within shadow) duplicated pass 33's existing declaration.
- 334 door button arrival warm: rest 12px/.25 → 16px/.38 at #doors. REPLACEMENT slot: the original (btn :focus-visible bloom) duplicated pass 154's existing declaration.
- 335 screed headline hover ink: .big computes rgb(122,31,31) under screed hover.
- 336 blink row-hover hold: 3 hit-verified samples, animation none / opacity 1 (rest oscillates in the same runs).
- 337 stat :focus-visible lift: tab-walk (tab 24, fv true) + settled read = −3px. Early reads sample the transition's first frame; noted in the log.
- 338 screed button pre-light: btn brightness(1.05) under screed hover, btn untouched.
- 339 door button hover pre-light: 8px/.3 under hit-verified door hover; first proof dead against pass3:841's lock, !important repair re-proven.
- 340 screed headline :focus-within ink: brick held with focus inside. Three hundred and forty.

## Ledger findings (queue item 4)

- **Pass 111 box-shadow half — DEAD.** The
  section-header lane's XMB restyle zeroes the
  stat shadow at (0,5,1) vs 111's (0,4,1);
  computed shadow is none at rest/hover/focus.
  No repair: the skin retired the channel by
  design (flat XMB rows, text-shadow glow);
  forcing it back would fight shipped work.
  111's ::after sweep half is suspect against
  the skin, queued for batch 18.
- **Pass 33 box-shadow half — IMPAIRED.** Three
  held :focus-within reads never showed the
  declared 10px offset (alpha moved twice, full
  rest once), despite the rule matching with
  !important in matched-styles dumps; no inline
  style, no CSS/WAAPI animation on the door.
  Mechanism unresolved after two diagnostic
  rounds. Queued for batch 18 with the dumps.
  (The sheen-fix lane's sheet, landed mid-batch,
  explicitly preserves "pass 11/33's hover pop" —
  their expectation matches the declaration, not
  the computed read.)
- Controls 287 (hero dialog hover rim) and 292
  (chip pulse pause) remain UNPROVEN in the
  shell: 287's element is display:none until the
  android speaks; 292's landing missed every
  probe run. Both stay on Darek's lived-evidence
  channel. No action taken on either.

## Proof notes (rig)

Full-Chromium CDP-over-pipe rig, real mouse and
real Tab walks, rect-stability waiting before
inputs, hit-verified samples. Recurring traps,
all diagnosed and recorded in the log's batch
head: transition first-frame reads (<~300ms;
the stat lift needs its full ~1s ease),
smooth-scroll coordinate drift, stat/card
presses opening kit popups or navigating
(release off-element + veil clean per press),
CDP CSS/DOM agents must enable after navigation.
The Pip-Boy device was operated with real clicks
(ITEMS pane) before the door-button proofs; its
own chrome (tabs, rows, panes) is fully
self-covered by pipboy.css and was left alone.

## Suites (merged tree, all first-run clean)

- polish-loop: **676/0**
- harness2: **235/0** (empty-tagline contract holds)
- harness3: **39/0**
- home-polish: **29/29**
- bg: **61/61**
- tank: **11/11**

## Live proof

Pushed `7d3690d..080133e` to main (3 batch
commits + merge of CD R3/sheen-fix). Production
fetches (Python requests): polish-loop.css
180,354 bytes sha256-identical, polish-loop.js
and index.html sha256-identical. Spot arrivals
(322/325/331/334) re-proven on the merged tree
in the shell rig before the push.

## Continuation

- Next pass: **341**.
- Batch-18 queue: (1) pass 33 mechanism hunt
  with dumps in hand; (2) pass 111 ::after half
  vs the XMB skin; (3) pass 292 control proof /
  287 lived verdict; (4) machines twins stay
  stated, brutal/news selection stays
  copy-gated; (5) kit veil shell re-show is the
  kit lane's; (6) lived checks (390px, mouse
  sweeps, press feel) remain Darek's.
