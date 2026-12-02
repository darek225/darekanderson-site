# POLISH BATCH 8 REPORT — passes 141–160, shipped

Continuation of the standing polish program (batch 1: passes 1–20,
batch 2: passes 21–40, batch 3: passes 41–60, batch 4: passes
61–80, batch 5: passes 81–100, batch 6: passes 101–120, batch 7:
passes 121–140). **The program continues past 100**, per Darek's
"try to do like a hundred passes of that and then just keep
adding." Batch 8 ran in the existing worktree
`~/workspace/darekanderson-site-wt/polishloop` (branch
`polish-loop`), same rules: copy/facts unchanged, no first-person
text, AA holds, content visible by default, reduced-motion
respected, transform/opacity-led animation, home-scoped via
`assets/polish-loop.css` / `assets/polish-loop.js` (loaded only
by index.html). Full per-pass before/change/why: `POLISH_LOG.md`.

Shipped to main as `38e7f94` (batch commits: log `827c317`,
CSS/JS `33030a6`, harness `68af195`, merge `38e7f94`; darek225
identity). origin/main advanced mid-flight — the idle-likeness
lane landed (`aa3a1e1`) — so the batch merged forward once with
no conflicts: the polish files are home-scoped and the merge
touched none of that lane's work. No changes to index.html.
`android-hero.js` behavior/clips, `fishtank.js` internals, CD
pages and WildClash untouched (guard-rail assertions in the
harness). No pass depends on the hero rest state: pass 149 works
the menu plate's tick strip and pass 160 the plates' focus ring,
both of which hold whether the rest is a clip or the photo-still.

Two queue items were adapted honestly to the shipped DOM, and
both adaptations are logged in `POLISH_LOG.md` itself:

- **Pass 142** (queue: "pass 82's indent gains focus-within") —
  pass 82 as shipped already carries hover AND focus-within; the
  queue was drafted from its batch-5 one-liner. The pass became
  what the indent genuinely lacked: the pulled paragraph now
  shows a navy filing edge, completing the file-card metaphor.
- **Pass 144** (queue: "hint text takes the foam white") — as
  specified it would have put #eafffb on the pill's light glass
  at ~1:1, an AA failure. The pill inverts instead: ground
  deepens to the hint's own ink, text takes the foam (~6.6:1).
  The pass also repaired a real seam it exposed: pass 139's
  border-only transition re-state had been snapping pass 115's
  ground change since batch 7; the full transition list is now
  re-stated so background, border and color fade together.

## The 20 passes, one line each

141. RE-ROLL takes the CTA rim: pass 101's live-palette rim and
    glow on hover/focus, held out while .pl-casting so pass 61's
    deepened shadow owns the cascade.
142. The pulled door card shows its filing edge: an inset 3px
    navy edge on the indented paragraph, hover and focus-within
    (adapted — pass 82 already had the focus trigger).
143. The news ornament turns for the keyboard: pass 114's
    quarter-turn gains its :focus-within state.
144. The tank hint inverts to carry its foam: ground deepens to
    the hint's ink, text takes #eafffb at ~6.6:1 under pass 139's
    white rim, and the pill's full transition list is restored.
145. Machines leaders deepen for the keyboard: pass 133's 80%
    dots on :focus-within rows.
146. The chosen tab's rise is held by a class: polish-loop.js
    marks the active tab .pl-chosen (pass 104's pattern, seeded
    from aria-pressed); a deeper -2px rise holds while its
    filter is active.
147. Fallout doors dip for the keyboard: pass 97's 2px dip on
    :focus-within, so the press reads before it lands.
148. Study underlines ink as they draw: the title deepens to
    #5f2413 on the drawn state and pass 67's currentColor rule
    darkens with the word.
149. The menu plate's ticks brighten over its rows: a 1.6
    filter step on pass 69's strip while any menu link is
    hovered or focus-visible (filter, since opacity is the
    animation's channel).
150. Footer links take the Ceefax yellow on focus: #ff0 block,
    black text, on :focus-visible — hover keeps pass 17's blue,
    so pointer and keyboard read differently.
151. Machines names glow for the keyboard: pass 12's console
    glow on :focus-within rows.
152. Study scraps lift for the keyboard: pass 14's straighten,
    lift, shadow and pin twist on :focus-within.
153. XP title-bar sheen sweeps for the keyboard: pass 37's
    sweep on card :focus-within, waking with pass 138's art.
154. Fallout buttons glow amber for the keyboard: pass 15's
    halo on :focus-visible.
155. Stat pills take a press: a 1px :active settle into a
    shallow inset — the last buttons on the page without one.
156. Teletext rows wash for the keyboard: pass 79's blue wash
    on :focus-within.
157. Teletext links press yellow: pass 17's block flips to
    pass 150's Ceefax yellow on :active.
158. The news drop cap stamps for the keyboard: passes
    105/124's full stamp on screed :focus-within.
159. Footer badges press back: pass 74's lift returns to
    translateY(0) on :active, block colors held.
160. The hero's focus ring takes the sampled light: menu and
    dialog links keep pass 1's ring geometry in --ah-edge.

## Verification (final merged tree, pre-push)

- polish-loop-harness.js: **298/298 PASS** (extended this
  batch: CSS blocks 1–160, the test hook reporting 160 passes,
  six batch-8 spot checks — RE-ROLL rim casting guard, filing
  edge, hint inversion, chosen-tab class, :has tick brighten,
  footer focus yellow — the reduced-motion transition kill for
  the two newly transitioned elements, and stub-DOM tests for
  the pass-146 hook: wired, and a tab click marks the tab
  chosen). Re-run after the merge onto the idle-likeness
  landing: still 298/298.
- clipv3/harness2.js: **204/204 PASS**
- clipv3/harness3.js: **44/44 PASS**
- tank-harness.js: **11/11 PASS**
- bg-harness.js: **56/56 PASS** (also re-run post-merge)
- home-polish-harness.js: the two documented D3 hero-sub
  checks failed on the batch-8 tree (worst contrast 2.73,
  sub-AA residue 0.0414), with one D1/D2 geometry-sanity line
  failing in one of two runs and passing in the other (the
  sandbox frame-starvation flake noted in earlier batches).
  A/B this session: pristine origin/main (`aa3a1e1`, fresh
  worktree) failed the same two D3 checks, worse on both
  measures (worst 1.79 vs 2.73; residue 0.1012 vs 0.0414).
  The D3 check samples `#bg-canvas` pixels (wave phase +
  transient bubble speculars), a surface batch 8 does not
  touch. Per standing instruction the flake was not chased;
  this paragraph is the recorded A/B evidence.

## Live verification

2026-12-02 17:10 ET (22:10 UTC), after push `38e7f94` —
byte-identical on fetch after the deploy settled:

- `https://www.darekanderson.me/assets/polish-loop.css`
  sha256 `faf6385c…` — byte-identical to the shipped file.
- `https://www.darekanderson.me/assets/polish-loop.js`
  sha256 `28b1dc3e…` — byte-identical to the shipped file.
- Production `index.html` serves both polish-loop references.

## Continuation state (from POLISH_LOG.md)

- Next pass number: **161** — the program keeps going.
- Batch 9 candidate queue (ranked):
  1. Gloss band: RE-ROLL's rim (pass 141) fires on the press
     too — pass 130's twin for the band's other button family.
  2. Doors band: the filing edge (pass 142) deepens to full
     navy while the door's title is :focus-visible.
  3. News band: the ghost button's brick (pass 135) takes a
     press — :active inks a step deeper than hover.
  4. Tank band: the hint's inversion (pass 144) gains a soft
     outer teal glow.
  5. Machines band: the values' white lift (pass 58) extends
     to focus-within rows, completing the read line's set.
  6. XP band: the task button's pressed inset (pass 104)
     releases with a soft snap (transition asymmetry).
  7. Fallout band: the door titles' phosphor draw (pass 107)
     brightens at full draw.
  8. Study band: the entry numbers' brick (pass 106) deepens
     on the drawn state, riding pass 148's ink.
  9. Hero plates: the tagline plate's tick strip takes pass
     149's :has brighten over its own links.
  10. Footer: the colophon's palette cycle (passes 50/90)
      starts on focus-visible of any term link.
