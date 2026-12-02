# POLISH BATCH 7 REPORT — passes 121–140, shipped

Continuation of the standing polish program (batch 1: passes 1–20,
batch 2: passes 21–40, batch 3: passes 41–60, batch 4: passes
61–80, batch 5: passes 81–100, batch 6: passes 101–120). **The
program continues past 100**, per Darek's "try to do like a
hundred passes of that and then just keep adding." Batch 7 ran
in the existing worktree `~/workspace/darekanderson-site-wt/polishloop`
(branch `polish-loop`), same rules: copy/facts unchanged, no
first-person text, AA holds, content visible by default,
reduced-motion respected, transform/opacity-led animation,
home-scoped via `assets/polish-loop.css` / `assets/polish-loop.js`
(loaded only by index.html). Full per-pass before/change/why:
`POLISH_LOG.md`.

Shipped to main as `bf57828` (batch commits: log `47fac18`, CSS/JS
`0e9b93b`, harness `90c08ee`; darek225 identity). origin/main
advanced twice mid-flight — the deboring lane landed (study/story
files, then its report merge `711dacb`) — so the batch merged
forward twice with no conflicts: the polish files are home-scoped
and the merges touched none of that lane's work. No changes to
index.html — batch 7 is entirely CSS inside the polish files,
plus the one-line pass counter in polish-loop.js's test hook
(120 → 140). `android-hero.js` behavior/clips, `fishtank.js`
internals, CD pages and WildClash untouched (guard-rail
assertions in the harness). No pass depends on the hero rest
clip: pass 122 works the menu plates' numbers only, and holds
whether the rest is the clip or the photo-still.

## The 20 passes, one line each

121. The machines caret blinks while its row is read:
    pass 102's stepped, flared caret now runs pl-blink
    under hover/focus-within — the DOS cursor idiom
    completed (killed under reduced motion).
122. Menu numbers take the full edge color: pass3's 65%
    mix of --ah-edge on .ah-mi goes to the full sampled
    color on link hover/focus-visible.
123. The SECTION bar's letters open on door hover: the
    Win95 doors' .no bars letterspace to .22em, joining
    passes 87/108/118's label idiom in Tahoma.
124. The drop cap's border lands with its ink: pass 13's
    2px rule thickens to 3px on the same screed hover
    that fills the initial (pass 105's twin).
125. The caustic pools brighten as you lean in: both
    tank pools (passes 18/47/84) take a 1.45 filter
    brightness step on wrap hover — filter is the free
    channel, pass 47's opacity crossfade untouched.
126. The study stamps' ink deepens under the hand:
    pass3 already holds color/border at full brick via
    !important, so the deepening lands on pass 30's
    grain (6% → 13% alpha) plus an ink-bleed inset
    shadow, as the stamp straightens (pass 89's twin).
127. The reticle corners go amber on the press: pass 49's
    phosphor-green corners take the .no chip's #ffb000
    while the Fallout door is :active — green acquires,
    amber confirms.
128. The brutal table's paper darkens under the hand:
    the whole counter strip's cells take a 5% inset
    shade on strip hover, over pass3's white.
129. The SEARCH entry takes the gloss glow: hover-only
    azure text-shadow, completing the nav trio (pass 52's
    neon ARCADE, pass 116's warm CD RACK).
130. The CTA rim fires on the press too: pass 101's
    palette rim and glow survive into :active, laid
    over pass 5's press inset.
131. Fallout button labels open for the keyboard:
    pass 87's .14em spread gains its :focus-visible twin.
132. The stat hint takes the azure: the .src hint pass 118
    left flat now takes #0b76c4 (4.9:1) when its pill
    lights on hover/focus.
133. The machines leaders deepen on the read line:
    pass 35's dotted leaders go 35% → 80% orange on
    the hovered row.
134. Door titles draw for the keyboard: pass 11's
    underline draw gains its :focus-within twin.
135. The news ghost inks in for the keyboard: pass 77's
    brick wash/border/type gains its :focus-visible twin.
136. XP caption buttons answer the keyboard: pass 93's
    brightness (and the close button's red glow) gains
    :focus-visible twins.
137. Footer badges letterspace open on hover: the text
    opens to .06em as the badge flips to its Ceefax
    block (pass 74), joining the label idiom.
138. XP card art wakes for the keyboard: pass 8's zoom
    and grade gain their :focus-within twin.
139. The tank hint's rim goes full white: pass 18's
    65%-white border completes to 95% on wrap hover,
    finishing passes 115's lean-in.
140. Machines values hold tabular figures: the readout's
    .val takes tabular-nums — the last proportional
    figures on the page — so pass 26's type-on lands
    on a steady line.

## Verification (final merged tree, pre-push)

- polish-loop-harness.js: **269/269 PASS** (extended this
  batch: CSS blocks 1–140, the test hook reporting 140
  passes, reduced-motion coverage for the one new
  animation state — pass 121's caret blink — and five
  batch-7 spot checks: SEARCH glow, caustic :has
  brighten, reticle amber press, drop-cap border,
  CTA rim on :active). Re-run after the final merge
  onto the deboring landing: still 269/269.
- clipv3/harness2.js: **204/204 PASS**
- clipv3/harness3.js: **44/44 PASS**
- tank-harness.js: **11/11 PASS**
- bg-harness.js: **56/56 PASS**
- home-polish-harness.js: 27/29 on the batch-7 tree; the
  only failures are the two D3 hero-sub contrast checks,
  the live-canvas sampling flake documented in batches
  1–6. A/B this batch (same session): pristine origin/main
  (`711dacb`, fresh worktree) failed the same two D3
  checks, worse on both measures (worst contrast 2.73 vs
  3.97 on the batch-7 tree; sub-AA residue 0.0293 vs
  0.0146). The check samples `#bg-canvas` pixels (wave
  phase + transient bubble speculars), a surface batch 7
  does not touch. Per standing instruction the flake was
  not chased; this paragraph is the recorded A/B evidence.

## Live verification

2026-12-02 16:54 ET (21:54 UTC), after push `bf57828` —
byte-identical on fetch after the deploy settled:

- `https://www.darekanderson.me/assets/polish-loop.css`
  sha256 `1d24b7f3…` — byte-identical to the shipped file.
- `https://www.darekanderson.me/assets/polish-loop.js`
  sha256 `ee9c3b55…` — byte-identical to the shipped file.
- Production `index.html` serves both polish-loop references.

## Continuation state (from POLISH_LOG.md)

- Next pass number: **141** — the program keeps going.
- Batch 8 candidate queue (ranked):
  1. Gloss band: RE-ROLL takes the CTA rim (passes
     101/130) on hover/focus — pass 5 treats it as a
     .btn sibling for physics, but the rim skipped it.
  2. Doors band: the body text's hanging indent
     (pass 82) fires on focus-within as well as hover.
  3. News band: the ornament diamond's quarter-turn
     (pass 114) fires on screed focus-within.
  4. Tank band: the hint pill's text takes the foam
     white on wrap hover, completing passes 115/139.
  5. Machines band: the leaders' deepening (pass 133)
     extends to focus-within rows.
  6. XP band: the chosen tab's rise (pass 34) holds
     while its filter is active — a JS class twin of
     pass 104's task press.
  7. Fallout band: the door panels' dip (pass 97)
     gains a focus-within twin via the door's button.
  8. Study band: scrap titles' underline draw (pass 67)
     takes a brick-darkening on the drawn state.
  9. Hero plates: the menu plate's tick strip (pass 69)
     brightens while a menu link is hovered.
  10. Footer: the term rows' links take the Ceefax
      yellow on focus-visible.
