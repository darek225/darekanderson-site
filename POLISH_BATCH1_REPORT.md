# POLISH BATCH 1 REPORT — passes 1–20, recovered and shipped

Recovery note: the original polish lane ended without reporting and left
batch 1 entirely uncommitted in worktree
`~/workspace/darekanderson-site-wt/polishloop` (branch `polish-loop`,
base c9f52f2). This lane audited that work as-is, verified it, and
shipped it. No pass was redone. Full per-pass before/change/why:
`POLISH_LOG.md`.

Shipped to main as `366de8e` (batch) merged forward over the mobile,
BG V3 and hero-calm landings; final main push `598fc1d`
(2026-12-02). Commits under the darek225 identity.

## Audit findings

- `index.html` diff = exactly 2 lines: the `polish-loop.css` link
  (after alive.css) and the `polish-loop.js` script tag. No copy, no
  facts, no other markup touched.
- `assets/polish-loop.css` / `assets/polish-loop.js` are loaded ONLY
  by index.html (grep across all pages: index only), so every pass is
  home-scoped by construction.
- No `android-hero.js` behavior touched (hero work is plates/chrome
  CSS only, pass 20); `fishtank.js` internals untouched (pass 18 is a
  ::before sheen + hint pill styling around the canvas).
- All 20 log entries match a corresponding PASS block in the CSS and
  the JS hooks (passes 4, 7, 10). Reduced-motion end-block kills every
  polish animation.

## The 20 passes, one line each

1. Selection + focus rings in the home register (azure selection, 3px accent focus-visible).
2. Custom scrollbar, gloss azure gradient thumb (webkit + Firefox).
3. Headline accent sheen sweep across the h1 accent span (resting color pixel-identical).
4. RE-ROLL earns its click: button spin + staggered card pulse cascade on shuffle.
5. Button press physics: hover lift, active compress, transitioned shadow arc.
6. Stat pills get the gloss treatment: shine sweep + glow ring on hover.
7. Work-card tilt gains light-reactive shadow fed by the same pointer vars as the tilt.
8. Card art wakes up on hover: 1.05 scale + gentle saturate/contrast grade.
9. XP caption buttons react: title bar brightens, close button blooms red on card hover.
10. The XP taskbar tells time: live local clock in the tray, 20s refresh (visitor's own time only).
11. Win95 doors: title bars wake on hover (inactive grey → active navy), shadow deepens, link underline slides in.
12. Source readout console light: inset CRT vignette + orange name glow on row hover.
13. Newspaper drop cap becomes a boxed initial: rule border, ink-tint block, letterpress headline shadow.
14. Study scraps sit like pinned paper: ±0.5° rest tilts; hover straightens/lifts, wax seal twists 12°.
15. Fallout doors: phosphor responds — deeper inset glow, heading bloom, amber button glow, scanlines breathe.
16. Brutalist counters invert on hover: black field/white type flip, red numeral keeps its red.
17. Teletext footer: blinking block cursor after the prompt; links highlight as solid teletext blocks.
18. Tank band: caustic light pool on the water's surface + the feed hint becomes a frosted glass pill.
19. Section heads enter in two beats: title rises, note follows 150ms later (visible by default, animation only).
20. Hero plates: scroll cue gains a glow pulse composed with its bob; menu diamond rotates like a status jewel.

## Verification (final merged tree, pre-push)

- polish-loop-harness.js: **50/50 PASS** (harness was complete as
  recovered; nothing had to be finished).
- clipv3/harness2.js: **204/204 PASS**
- clipv3/harness3.js: **44/44 PASS**
- tank-harness.js: **11/11 PASS**
- bg-harness.js: **56/56 PASS**
- home-polish-harness.js: **29/29 PASS** on the merged tree (one run).

Known flake, documented with A/B evidence: home-polish-harness and
the old-base harness2 ambient assertions are timing-sensitive (they
sample a live animated backdrop / randomized ambient picks in headless
Chromium). Across this recovery the same code produced varying single
failures (D3 contrast sampling, D1 guard-hook/geometry probes,
harness2 ambient pick) on BOTH the merged tree and unmodified
origin/main, and full-green runs on both. No failure traced to the
polish files: polish CSS/JS touches none of the measured surfaces
(hero-sub color, bg canvas, pass3 chrome guard), and a 29/29
home-polish run plus 50/50 polish harness were recorded with the
polish files in place. No pass was dropped; nothing was renumbered.

## Live verification

2026-12-02 15:43 ET (20:43 UTC), after push `598fc1d`:

- `https://www.darekanderson.me/assets/polish-loop.css` sha256
  `8b26a062…` — byte-identical to the shipped file.
- `https://www.darekanderson.me/assets/polish-loop.js` sha256
  `7d4f1d13…` — byte-identical to the shipped file.
- Production `index.html` serves both polish-loop references (2).

## Continuation state (from POLISH_LOG.md, unchanged)

- Next pass number: **21**
- Batch 2 candidate queue (ranked, as recorded by the original lane):
  1. Gloss band: bubble (DOM toy) rim light reacts to the XMB palette vars.
  2. XP band: window-open micro-animation when filter tabs re-flow the grid.
  3. Fallout doors: rivets get individual glints on a slow stagger.
  4. News band: column-rule centre ornament diamond at the headline join.
  5. Footer: foot-badge marquee at very wide viewports only.
  6. Machines band: readout rows type-on their values on first entry.
  7. Tank band: hint pill gets a one-time ripple ring 1s after first entry.
  8. Hero plates: menu tick strip gets a slow travelling highlight.
  9. Brutal band: tabular figures + hairline baseline grid behind the counters.
  10. Study band: scrap stamps rotate -4° with a worn-edge mask.
