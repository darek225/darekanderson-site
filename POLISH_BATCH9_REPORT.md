# POLISH BATCH 9 REPORT — passes 161–180, shipped

Continuation of the standing polish program (batch 1: passes 1–20,
batch 2: passes 21–40, batch 3: passes 41–60, batch 4: passes
61–80, batch 5: passes 81–100, batch 6: passes 101–120, batch 7:
passes 121–140, batch 8: passes 141–160). **The program continues
past 100**, per Darek's "try to do like a hundred passes of that
and then just keep adding." Batch 9 ran in the existing worktree
`~/workspace/darekanderson-site-wt/polishloop` (branch
`polish-loop`), same rules: copy/facts unchanged, no first-person
text, AA holds, content visible by default, reduced-motion
respected, transform/opacity-led animation, home-scoped via
`assets/polish-loop.css` / `assets/polish-loop.js` (loaded only
by index.html). Full per-pass before/change/why: `POLISH_LOG.md`.

Shipped to main as `1435ed7` (batch commits: log `95bd166`, CSS
`963a198`, harness/JS `d4ed761`, merge of origin/main; darek225
identity). origin/main had advanced to the story-gaps landing
(`f8778e2`) before the push; the merge forward was clean (one
added report file, no conflicts, polish files untouched) and the
polish harness re-ran 340/340 on the merged tree. No changes to
index.html. `android-hero.js` behavior/clips, `fishtank.js`
internals, CD pages and WildClash untouched (guard-rail
assertions in the harness). No pass depends on which background
renderer is live: passes 161/164 spend the `--plx-*` palette vars
and a fixed teal, both published renderer-agnostically by
polish-loop.js's palette feed, and pass 175 only colors a rule
whose `--plprog` feed is renderer-independent.

Three queue items were adapted honestly to the shipped DOM, all
logged in `POLISH_LOG.md` itself:

- **Pass 165** (queue: "machines values' white lift extends to
  focus-within rows") — already shipped: pass 88 carries
  `.row:focus-within .val{color:#fff}` (the queue was drafted
  from pass 58's one-liner). The pass became what the lift
  genuinely lacked on both hands: a transition (the white
  snapped), plus a soft text-shadow lift for the keyboard's row.
- **Pass 170** (queue: "colophon's palette cycle starts on
  focus-visible of any term link") — pass 50's rule already
  reached the cycle via `:focus-within`; the pass states the
  queue's precise case by name (`:has(a:focus-visible)`), so the
  keyboard's arrival is a declared state, not a side effect.
- **Pass 173** (find slot; an earlier draft targeted the stat
  hint's azure) — already shipped: pass 132 carries
  `:focus-visible`. The pass took the genuine gap of the same
  shape: pass 116's CD RACK nav warmth was hover-only and now
  fires on `:focus-visible`.

Batch 9 is a state-parity batch: all 20 passes are interaction
states and transitions — **zero new keyframes**, zero new JS
behavior (the JS change is the test-hook counter, 160 → 180).

## The 20 passes, one line each

161. RE-ROLL's rim fires on the press: pass 141's palette rim
    and glow on :active with the inset press shade inside it,
    held out while casting.
162. The filing edge deepens for the direct tab: pass 142's
    navy edge gains a soft bleed into the card while the door's
    title itself is :focus-visible.
163. The ghost button takes a press: 1px settle and a brick
    wash a step past hover on :active.
164. The inverted hint glows from inside: pass 144's pill gains
    a soft outer teal glow on wrap hover; box-shadow joins its
    transition list.
165. Machines values fade their lift (adapted): the white lift
    gains a transition on both hands, plus a text-shadow lift
    for focus-within rows.
166. The task button's press releases with a snap: the
    unpressed state carries a .07s release while the press
    keeps its .18s settle.
167. The phosphor draw lands lit: at full draw the Fallout
    title steps to #a5ffb0 with its underline.
168. Entry numbers deepen on the drawn state: the study entry
    number takes pass 148's #5f2413, matching its title's ink.
169. The tagline plate's ticks brighten over its links: pass
    149's 1.6 filter step via :has, over the tagline's own link.
170. The colophon cycle answers the keyboard: the palette cycle
    starts by name while any term link is :focus-visible.
171. The drop cap stamps under the press: the full stamp lands
    while the screed is :active.
172. The chosen tab casts its rise: pass 146's held rise gains
    a soft taskbar shadow for as long as its filter is active.
173. The CD RACK entry warms for the keyboard: pass 116's amber
    glow on :focus-visible.
174. XP caption buttons take a press: the close button settles
    1px and brightens on :active; transform joins the .xp-b
    transition list.
175. The doors band takes its depth rule: pass 53's
    scroll-depth rule in title-bar navy #000080 — the last band
    without one.
176. The study ruling deepens under the hand: pass 95's ledger
    lines go 10% → 20% brown on the scrap's lift states.
177. The tagline link presses its glow: the --ah-edge glow
    swells and the link settles 1px on :active.
178. The reticle corners close on the press: pass 49's corners
    step 1px inward in pass 127's amber :active state.
179. XP tabs settle under the press: 1px settle into a shallow
    inset on :active.
180. The SECTION bar's letters take the wake's glow: a soft
    white text-shadow joins pass 123's letterspacing states.

## Verification (final merged tree, pre-push)

- polish-loop-harness.js: **340/340 PASS** (extended this
  batch: CSS blocks 1–180, the test hook reporting 180 passes,
  22 batch-9 spot checks — one per pass plus the two
  reduced-motion kills for the new colophon trigger and the
  newly transitioned elements).
- clipv3/harness2.js: **212 PASS, 0 FAIL**
- clipv3/harness3.js: **44 PASS, 0 FAIL**
- tank-harness.js: **11/11 PASS**
- bg-harness.js: **56/56 PASS**
- home-polish-harness.js: run twice on the batch-9 tree and
  once on pristine origin/main (`f8778e2`, fresh worktree).
  Batch-9 run 1: 28 pass / 1 fail — the D1/D2 geometry-sanity
  line ("badge over // EST. 2026 kicker"), the sandbox
  frame-starvation flake batch 8's report already documented
  (failed one of two runs there too); it passed on the batch-9
  re-run and on pristine main. Batch-9 run 2: only the two
  documented D3 hero-sub checks failed (worst contrast 2.02,
  residue 0.0798). Pristine origin/main in the same session:
  the same two D3 checks failed (worst 3.54, residue 0.0192) —
  mixed measures in both directions, as in every prior batch:
  the check samples `#bg-canvas` pixels (wave phase +
  transient bubble speculars), a surface batch 9 does not
  touch. Per standing instruction the flake was not chased;
  this paragraph is the recorded A/B evidence.

## Live verification

2026-12-02, after push `1435ed7` — byte-identical on first
fetch:

- `https://www.darekanderson.me/assets/polish-loop.css`
  sha256 `d68bebf2…` — byte-identical to the shipped file.
- `https://www.darekanderson.me/assets/polish-loop.js`
  sha256 `70be3d5a…` — byte-identical to the shipped file.
- Production `index.html` serves both polish-loop references.

## Continuation state (from POLISH_LOG.md)

- Next pass number: **181** — the program keeps going.
- Batch 10 candidate queue (ranked):
  1. Nav: the SEARCH entry's gloss glow (pass 129) takes its
     :focus-visible twin — the last of the nav trio lit for one
     hand only (ARCADE is ambient, CD RACK completed by 173).
  2. Gloss band: the stat hint's azure (pass 132) holds through
     the pill's press.
  3. Doors band: the filing edge's bleed (pass 162) softens
     back on the title's blur with a slower release.
  4. Tank band: the hint's glow (pass 164) warms toward the
     --plx-* hue at the amber phase.
  5. Machines band: the caret's blink (pass 121) starts on
     :focus-visible of a row link as well as the row states.
  6. XP band: the task button's snap release (pass 166) gains
     its filter twin — brightness returns on the same .07s.
  7. Fallout band: the reticle corners (pass 178) return
     outward on release with pass 49's full .25s.
  8. Study band: the stamp's grain (pass 126) deepens a second
     step on scrap :focus-visible.
  9. Hero plates: the menu plate's tick brighten (pass 149)
     takes a :focus-within twin.
  10. Footer: the badge letters (pass 137) open on
      :focus-visible of a badge link row.
