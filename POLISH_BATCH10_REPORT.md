# POLISH BATCH 10 REPORT — passes 181–200, shipped

Continuation of the standing polish program (batch 1: passes
1–20, batch 2: passes 21–40, batch 3: passes 41–60, batch 4:
passes 61–80, batch 5: passes 81–100, batch 6: passes
101–120, batch 7: passes 121–140, batch 8: passes 141–160,
batch 9: passes 161–180). **The program reaches pass 200**,
per Darek's "try to do like a hundred passes of that and
then just keep adding." Batch 10 ran in the existing
worktree `~/workspace/darekanderson-site-wt/polishloop`
(branch `polish-loop`), same rules: copy/facts unchanged,
no first-person text, AA holds, content visible by
default, reduced-motion respected, transform/opacity-led
animation, home-scoped via `assets/polish-loop.css` /
`assets/polish-loop.js` (loaded only by index.html). Full
per-pass before/change/why: `POLISH_LOG.md`.

Shipped to main as `792ed6f` (batch commits: log `1581c1a`,
CSS `4177884`, harness/JS `47ed7f5`, merge of origin/main;
darek225 identity). origin/main advanced twice under the
batch — the BG revert (v2 default restored, GL kept behind
its opt-in flag) and the no-bubbles lane both landed; the
merge forward was clean (no conflicts, polish files
untouched by either lane) and every suite re-ran green on
the merged tree. No changes to index.html. `android-hero.js`
behavior/clips, `fishtank.js` internals, CD pages and
WildClash untouched (guard-rail assertions in the harness).

Batch 10 is a state-parity batch like batch 9: all 20
passes are interaction states and transitions — **zero new
keyframes**, zero new JS behavior (the JS change is the
test-hook counter, 180 → 200).

Bubbles: the background bubbles were removed by the
no-bubbles lane while this batch ran. No batch-10 pass
touches bubbles. Pass 21's rim rule targets `.dom-bubble`
(the DOM toy's bubbles); if those elements ever leave the
page the rule simply matches nothing — inert by
construction, left in place as history, and the note is
recorded in `POLISH_LOG.md` itself. The `--plx-*` palette
feed (pass 21's sibling machinery) is untouched and
load-bearing for passes 184/200 in this batch.

Four queue items were adapted honestly to the shipped
DOM, all logged in `POLISH_LOG.md` itself:

- **Pass 182** (queue: "the stat hint's azure holds
  through the pill's press") — hover/focus already
  carried the azure through most presses; the pass names
  `:active` as a declared state and gives the hint its
  own press glow.
- **Pass 185** (queue: "the caret's blink starts on
  :focus-visible of a row link") — verified in
  index.html: the readout's rows hold no links and the
  machines band holds **no focusable element at all**,
  so the `:focus-within` clauses of passes
  121/133/145/151/165 can never fire either (their hover
  clauses carry them). The blink keys on the band's real
  arrival state, `:target` (pass 88's precedent).
- **Pass 186** (queue: "the task button's snap release
  gains its filter twin") — pass 166's own re-state
  already carries filter at .07s (the queue was drafted
  from its one-liner). The twin landed where the
  asymmetry was still missing: the chosen tab's
  brightness (pass 146) now returns at .07s.
- **Pass 190** (queue: "the badge letters open on
  :focus-visible of a badge link row") — the badges are
  aria-hidden spans and take no focus (verified in
  index.html). They live inside `.term`, whose contact
  rows do; the opening keys on any term link's
  `:focus-visible`.

## The 20 passes, one line each

181. SEARCH glows for the keyboard: pass 129's azure
    text-shadow on :focus-visible — the nav trio is
    complete for both hands.
182. The stat hint's azure holds through the press
    (adapted): :active named as a declared state, with
    the hint's own soft azure glow for the beat.
183. The filing edge softens back slowly: arrivals keep
    their pace (.25s pull, .18s bleed), the resting
    paragraph carries a .45s box-shadow release.
184. The hint's glow warms with the room: pass 164's
    fixed teal becomes the live --plx-* hue — amber at
    the palette's amber phase.
185. The machines carets blink on arrival (adapted):
    every row's caret blinks on pl-blink while
    #machines is :target.
186. The chosen tab's brightness snaps home (adapted):
    the unchosen tab returns filter at .07s while rise
    and shadow keep .15s.
187. The reticle lets go at full tempo: the press keeps
    its .18s amber snap-in; the resting corners carry
    border-color at .25s so color and geometry release
    together.
188. The stamp's grain deepens a second step: 19% alpha
    and a darker ink-bleed on :focus-visible inside the
    scrap, past pass 126's 13%.
189. The menu ticks brighten for in-between tabs:
    :focus-within on the plate takes pass 149's 1.6
    filter step.
190. The badge letters open for the keyboard (adapted):
    the badges' letters open while any term link is
    :focus-visible.
191. The Start pill takes a real press: :active drives
    it 3px down and a step darker, deeper than pass
    43's dip and in its direction.
192. OPEN THE FILE steps further under the press: 6px
    while the card is :active, past pass 59's 4px.
193. The door title brightens under the press: pass
    103's inverted navy bar steps up on :active.
194. The machines row takes a wash: the hovered row
    washes 5% orange, pass 68's fast edge and slow
    trail kept.
195. The study's button warms for the keyboard: pass
    113's sepia step on :focus-visible.
196. The tank lights when you land on it: both caustic
    pools hold pass 125's brighten while the band is
    :target; their filter transition joins the
    reduced-motion kills.
197. Menu rows answer the press with light: a soft
    --ah-edge text-shadow swells on :active (plates
    only).
198. The Fallout title flashes amber on the shot: the
    door's title takes the .no chip's amber while the
    door is :active.
199. The study scrap presses under the click: back to
    1px with a shallower shadow on :active, lift
    returns on release.
200. The first tab stop wears the room's light
    (capstone): pass 54's skip link takes pass 101's
    palette rim and glow as it reveals on
    :focus-visible.

## Verification (final merged tree, pre-push)

- polish-loop-harness.js: **383/383 PASS** (extended this
  batch: CSS blocks 1–200, the test hook reporting 200
  passes, 23 batch-10 spot checks — one per pass plus
  the reticle's second tempo and the two reduced-motion
  kills for the new blink selector and transition set).
- clipv3/harness2.js: **212 PASS, 0 FAIL**
- clipv3/harness3.js: **44 PASS, 0 FAIL**
- tank-harness.js: **11/11 PASS**
- bg-harness.js: **61/61 PASS** (the no-bubbles lane's
  extended harness, on the merged tree)
- home-polish-harness.js: **29/29 PASS** on the final
  merged tree. A/B record for the D3 checks, this
  session: on the pre-merge batch-10 tree (which still
  carried the old background bubbles) the two D3 checks
  failed twice (worst contrast 3.2 / 3.6, residue
  0.0218 / 0.0196 — the harness's own failure text names
  "transient bubble specular highlights crossing behind
  the text"), plus one D1/D2 geometry-sanity line, the
  sandbox frame-starvation flake documented since batch
  8. Pristine origin/main (`bc63a11`, post-no-bubbles)
  in a fresh worktree in the same session: **29/29**,
  D3 included — with the bubbles gone there are no
  speculars to sample. The final merged tree then ran
  29/29 as well, D1/D2 line included. The flake was
  not chased; this paragraph is the recorded evidence,
  and the D3 surface is one batch 10 does not touch
  (no hero-sub or background-canvas changes; pass 197
  styles hero menu links' press shadow only).

## Live verification

2026-12-02, after push `792ed6f` — byte-identical on
first fetch:

- `https://www.darekanderson.me/assets/polish-loop.css`
  sha256 `6835dd15…` — byte-identical to the shipped file.
- `https://www.darekanderson.me/assets/polish-loop.js`
  sha256 `2dcdc89b…` — byte-identical to the shipped file.
- Production `index.html` serves both polish-loop
  references.

## Continuation state (from POLISH_LOG.md)

- Next pass number: **201** — the program keeps going.
- Batch 11 candidate queue (ranked):
  1. Gloss band: the stat pill's number takes the azure
     family on the press (pass 182 lit the hint; the
     figure itself still rides the resting ink down).
  2. Doors band: the filing edge's bleed (passes
     162/183) gains a :focus-within step at half depth,
     for tabs resting inside the door off the title.
  3. Tank band: the sonar ring (pass 62) fires once on
     :target arrival, joining pass 196's lit pools.
  4. Machines band: the readout rows take pass 194's
     wash in stagger on :target arrival, under pass
     185's blinking carets.
  5. XP band: the Start pill's press (pass 191) gains
     pass 166's release asymmetry — brightness returns
     slower than it fell.
  6. Fallout band: the title's amber press (pass 198)
     holds while the door's own button is :active, not
     only the door.
  7. Study band: the scrap press (pass 199) gains a pin
     shadow step — the pin's shadow tightens as the
     paper gives.
  8. Hero plates: the menu press glow (pass 197) takes
     a :focus-visible pre-glow at half strength.
  9. Footer: the badge letters (pass 190) open on term
     :focus-within as well as :focus-visible —
     mouse-down tabs included.
  10. Nav: the ARCADE entry's neon (pass 52) takes a
      press step — the trio's last unpressed light.
