# POLISH BATCH 11 REPORT — passes 201–220, shipped

Continuation of the standing polish program (batch 1: passes
1–20 … batch 10: passes 181–200). **The program reaches
pass 220**, per Darek's "try to do like a hundred passes
of that and then just keep adding." Batch 11 ran in the
existing worktree `~/workspace/darekanderson-site-wt/polishloop`
(branch `polish-loop`), same rules: copy/facts unchanged,
no first-person text, AA holds, content visible by
default, reduced-motion respected, transform/opacity-led
animation, home-scoped via `assets/polish-loop.css` /
`assets/polish-loop.js` (loaded only by index.html). Full
per-pass before/change/why: `POLISH_LOG.md`.

Shipped to main as `9471148` (batch commits: log `f710068`,
CSS `124fa4c`, harness/JS `7a097b5`, then a merge forward
over the CD panel landing `d3e9bd2`; darek225 identity).
No changes to index.html. `android-hero.js` behavior/clips,
`fishtank.js` internals, CD pages and WildClash untouched.
Batch 11 is a state-pass batch like 9 and 10: all 20 passes
are interaction states and transitions — **zero new
keyframes**, and the only JS change is the test-hook
counter (200 → 220). No pass touches the removed
background bubbles; the `--plx-*` palette feed is
untouched and remains load-bearing.

All ten queued items landed as specified — no adaptations
were needed this batch. The queue's premises were verified
against the shipped DOM first (stat figure is the pill's
`b`; the readout holds exactly six `.row` children; the
pin is pass3's `.scrap::after` seal with a real resting
shadow, so pass 207 tightens a shadow that exists).

## The 20 passes, one line each

201. The stat figure takes the azure on the press:
    pass 182 lit the hint; the pill's number now takes
    #0b76c4 on :active too.
202. The filing edge bleeds at half depth off the
    title: focus-within without the title's
    :focus-visible (a mouse-set focus) gets 162's
    bleed at 6px/.22.
203. The sonar ring fires once on arrival: while the
    tank band is :target, the hint's ring runs
    pl-sonar once, joining 196's lit pools.
204. The readout rows wash in stagger on arrival:
    all six rows take 194's 5% wash in .07s steps
    on :target; the delay lives on the target state.
205. The Start pill's light returns slowly: the
    resting pill carries a .5s filter return
    against the press's .18s fall (166's asymmetry).
206. The Fallout title answers its own button: the
    198 amber pairing stated via :has(.btn:active),
    guaranteed where :active doesn't propagate.
207. The pin's shadow tightens as the paper gives:
    on scrap :active the pin's shadow closes from
    0 2px 6px to 0 1px 2px.
208. Menu rows pre-glow for the keyboard:
    :focus-visible takes half of 197's press glow
    (6px of --ah-edge) before the press lands.
209. The badge letters open for resting focus:
    term :focus-within takes 190's .06em opening —
    mouse-down tabs included.
210. The ARCADE entry takes its press step: the
    neon owns text-shadow, so the press rides
    transform — 1px down on :active.
211. The marquee holds still under a held touch:
    the strip's :active pauses the track, inside
    pass 25's 1600px gate (touch parity for 25).
212. The hint inverts for the tap too: wrap :active
    takes 144's deep ground and foam text for the
    feed tap's beat.
213. The card art settles under the press: while
    the card is :active the art eases from its
    1.05 zoom to 1.02, grade eased with it.
214. The stamp presses with the paper: on scrap
    :active the stamp scales to .94 at its
    straightened angle; even-scrap twin stated.
215. The SECTION bar's glow deepens on the press:
    180's 6px/.55 wake glow goes to 10px/.8 under
    the door's :active.
216. The door tick holds its breath on the shot:
    while a Fallout door is pressed, its chip's
    amber pulse pauses — the confirmation reads
    steady.
217. The SCROLL cue flashes on the press: filter
    brightness 1.45 on :active — the free channel,
    since its animations own transform and shadow.
218. The tray's middle light answers the pointer:
    the one inert tray dot lights (brightness 1.6)
    on tray hover, via filter.
219. The ornament finishes its turn under the
    press: the screed's diamond turns from 135deg
    to 225deg on :active — the half-turn completes.
220. The first tab stop presses too (capstone):
    the revealed skip link settles 1px on :active —
    bookend to pass 200's rim.

## Verification (final merged tree, pre-push)

- polish-loop-harness.js: **426/426 PASS** (extended this
  batch: CSS blocks 1–220, the test hook reporting 220
  passes, 25 batch-11 spot checks — one per pass plus
  the three reduced-motion kills for the new sonar
  selector, the pin transition, and the tray-dot
  transition).
- clipv3/harness3.js: **44 PASS, 0 FAIL**
- tank-harness.js: **11/11 PASS**
- bg-harness.js: **61/61 PASS**
- home-polish-harness.js: **29/29 PASS** — the D3 checks
  included; no flake appeared in this session's runs.
- clipv3/harness2.js: **212 PASS, 0 FAIL** on the final
  tree. A/B record: the first run on the batch-11 tree
  failed two checks, one named — "replay: ambient plays
  after the window (got "nod", want null)" — the
  randomized ambient-timing family documented since
  batch 1. Two immediate re-runs on the same tree ran
  212/0. Batch 11 touches no hero files (polish-loop
  assets, log, and harness only), so the flake was
  recorded, not chased, per standing instruction.

Post-merge re-runs (after the CD panel landing merged
forward): polish-loop 426/426, tank 11/11, home-polish
29/29, bg-harness 61/61 — with one bg run at 60/61 in
between whose only failure was the GL ribbon stress-build
perf assertion (avg 5.128 ms against the 5 ms line), the
environmental flake the BG revert report documented on
pristine main (7.556 ms under the same saturation); the
re-run was 61/61.

## Live verification

2026-12-02 17:48 ET, after push `9471148` — byte-identical
on first fetch:

- `https://www.darekanderson.me/assets/polish-loop.css`
  sha256 `aefb6c0d…` — byte-identical to the shipped file.
- `https://www.darekanderson.me/assets/polish-loop.js`
  sha256 `04f8d568…` — byte-identical to the shipped file.
- Production `index.html` serves both polish-loop
  references.

## Continuation state (from POLISH_LOG.md)

- Next pass number: **221** — the program keeps going.
- Batch 12 candidate queue (ranked):
  1. Gloss band: the stat figure's azure (pass 201)
     gains a :focus-visible pre-state at half
     strength.
  2. Tank band: the sonar ring (62/203) pings once
     on wrap :active — the feed tap gets the
     arrival's answer too.
  3. Doors band: the filing edge takes pass 162's
     full bleed while the door is :active.
  4. Machines band: the readout values lift white
     (pass 58) in stagger behind pass 204's wash
     on :target arrival.
  5. Fallout band: the reticle corners take the
     amber at half strength on door :focus-within.
  6. XP band: the task button's caret (pass 63)
     blinks while the band is :target.
  7. Study band: the pin (207) twists flat on
     scrap :active — rotate(0) scale(.95).
  8. Hero plates: the tagline plate's links take
     pass 208's pre-glow at half strength on
     :focus-visible.
  9. Footer: the colophon cycle (50/90/170) starts
     while the term is :active.
  10. Nav: SEARCH and CD RACK take pass 210's
      press step — the trio's press parity
      completes.
