# SHEEN FIX REPORT — Win95 section doors lose the gloss sheen/glow

Darek (Dec 2, 19:17 ET): "There's some more overlap from the PS3 stuff like section one section two section three which are news project updates and businesses it's like a Windows 95 thing when I hover over them now they like sheen with a glow which they shouldn't do I like how they like pop up though and have that background shadow but the sheen isn't era correct."

## Recovery audit

This lane died twice (runtime restart, then an interrupted resume). The orphaned worktree held: a one-line `index.html` change (adds the `assets/section-sheen-fix.css` link after polish-loop.css), the override stylesheet itself, the capture harness `sheen-capture.js`, and a before-capture set. Audit verdict: the work was sound and complete in scope. The diagnosis below was re-verified rule by rule against current `origin/main` (the worktree predated Work 95, section-header, and polish batches 15–16), the branch was merged forward, and fresh before/after evidence was captured on the merged tree. One merge conflict, in the `index.html` stylesheet chain, resolved as a union: all of main's links kept, `section-sheen-fix.css` last in the chain (it only needs to follow `polish-loop.css`).

## Source rules found (all in `assets/polish-loop.css`)

Every offending rule lives in polish-loop.css; none in pass3.css, xmb-ui.css, section-header.css, alive.css, web2.css, or pass2.css (grep-verified on current main). Polish passes involved, for later absorption by the polish program:

| Pass | Rule | Effect |
|---|---|---|
| 44 | `.era-doors .door .no::before` + `@keyframes pl-doorbar` | Skewed white gradient glint sweeping the SECTION title bar, 8s infinite — the sheen |
| 11 | `.door:hover .no{filter:brightness(1.45) saturate(1.2)}` | Title-bar bloom on hover |
| 33 | `.door:focus-within .no{filter:brightness(1.45) saturate(1.2)}` | Same bloom for keyboard |
| 180 | `.door:hover/:focus-within .no{text-shadow:0 0 6px rgba(255,255,255,.55)}` | White text glow on the bar |
| 271 | `.era-doors.p3-inview .door:not(:active) .no{text-shadow:…}` | The same glow standing whenever the band is in view |
| 215 | `.door:active .no{text-shadow:0 0 10px rgba(255,255,255,.8)}` | Deeper glow on press |
| 193 | `.door h3 a:active{filter:brightness(1.3)}` | Brightness bloom on the title link at press |

## Fix mechanism

`polish-loop.css` is the polish program's file and was not edited. The fix is the scoped override `assets/section-sheen-fix.css` (loaded last in the index.html chain), mirroring each offending selector at equal specificity so cascade order decides, scoped to `.era-doors` only:

- Pass 44: `.no::before{content:none}` — no pseudo, no sweep.
- Passes 11/33: `filter:none` on the bar at hover/focus-within — the bar stays its flat navy gradient.
- Passes 180/271/215: `text-shadow:none` on the bar at hover/focus-within/in-view/press.
- Pass 193: `filter:none` on the title link at press.

## What was kept (verified unchanged)

- The pop he likes: pass 11/33's hard offset shadow (`10px 10px 0 rgba(0,0,0,.4)`) on hover/focus-within and pass 92's press step (translate into a 6px shadow) — the override never touches `box-shadow`/`transform` on `.door`.
- Pass 103/262's navy link inversion (`background-color:#000080;color:#fff`) on hover/focus-visible/press — the era-correct Win95 response.
- Keyboard parity: pass 55's navy `:focus-visible` outline color and Work 95's dotted rect (`pass3.css`: `.door h3 a:focus-visible{outline:1px dotted #000}`) — present and unchanged; the focus state now gets the flat bar + hard shadow + dotted rect, no glow.
- Work 95's beveled caption buttons and title icons on the doors — untouched, visible in the captures.
- The gloss-era cards keep their sheen: the Fallout band's hover (rivet sheen sweep, green glow, brightness) is byte-identical in the before/after style probes.

## Evidence (merged tree, `sheen-capture.js`, forced pseudo-states, settled transitions)

`sheen-captures/{before,after}-styles.json` + hover captures:

- Doors, all states: glint `content` `""` → `none`; bar `filter` and `text-shadow` glow values → `none` at hover, focus-within, press, and in-view.
- Doors box-shadow readings identical before/after in every state (pop/press preserved).
- Focus: `linkOutline: rgb(0,0,0) dotted 1px` both sides; bar filter/text-shadow `none` after.
- Fallout hover: `doorFilter brightness(1.15)`, `h3TextShadow rgba(125,255,138,.85) 0 0 12px`, sheen animation `pl-rivet` — identical before/after.

## Suites (merged tree)

- polish-loop 636/0 · harness2 235/0 (empty-tagline contract holds) · harness3 39/0 · home-polish 29/0 · bg 61/0 · tank 11/11.

## Ship record

Branch `sheen-fix`: recovered-WIP commit `82a1018`, merge of origin/main `fa3337f` (conflict resolved as above), report + captures commit, pushed to main at `c067438` (ls-remote confirmed).

## Live proof

Dec 2, ~22:3x ET, minutes after the push (no lag this time): production `assets/section-sheen-fix.css` returns 200 with sha256 `e1492d62c34a…` (2,297 bytes), byte-identical to the shipped file; production `/` serves the stylesheet link, positioned after `polish-loop.css` in the chain.
