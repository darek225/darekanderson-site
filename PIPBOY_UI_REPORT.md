# PIP-BOY UI — the Fallout band is a device now, not a web page in a costume

Darek (Dec 2, 19:06 ET): "the Pip boy thing like the actual UI on it it doesn't look like the Pip Boy UI like it looks like a Pip Boy screen but there's not a Pip Boy UI."

Shipped: the home page's Fallout band (the THREE DOORS section, `.era-fallout`) now runs as a working Pip-Boy 3000 interface — STAT / ITEMS / DATA tabs, list menus with a moving selection bar, detail readouts that follow the selection, and a persistent bottom status bar. The CRT screen stack he liked (scanlines, grille, vignette, roll bar, phosphor) is untouched in pass3.css.

## Recovery audit (this lane died in the Dec 2 runtime restart)

The previous lane's work sat uncommitted in the `pipboy` worktree: modified `index.html` (+65/−6), new `assets/pipboy.css` (160 lines), `assets/pipboy.js` (149 lines), `pipboy-smoke.js`, and 5 captures. Zero commits. Audit verdict: the work was sound and nearly complete — correct band (the doors section IS the `.era-fallout` band), content used verbatim, degradation designed in from the start. It was kept whole. What this recovery added:

1. **Pane-title contrast bump** — `.pip-pane-title` was #4caf5e ≈ 6.8:1, below the band's established ~8.55:1. Now #63d573 ≈ 10.1:1, matching the tab green.
2. **Smoke robustness** — the no-JS step polled for the DOM instead of a fixed sleep (it errored on a not-yet-parsed document); captures and mouse clicks now use instant scrolls with rect-stability polls (the page's smooth scroll races the frame-starved sandbox compositor — one intermittent "click row 0" failure in 3 runs, diagnosed to stale click coordinates); the Chrome profile dir is created before spawn (a cleaned /tmp made every run exit silently — root-caused to the sandbox wrapper requiring the dir to pre-exist).
3. **home-polish harness adaptation** — see "Interactions" below. The only test file changed, and only where the device's geometry made the old cases physically impossible.

## What the device does

- **Tabs** — STAT / ITEMS / DATA as real buttons in an ARIA tablist: click, plus ArrowLeft/ArrowRight/Home/End with automatic activation and roving tabindex. The active tab is lit, underlined by the selection bar, sitting on the pane seam like the device's.
- **STAT pane ("DOOR STATUS")** — the three doors as a list menu; a readout below it carries the selected door's own first paragraph, verbatim.
- **ITEMS pane ("DOOR RECORDS")** — the same list beside the band's ORIGINAL door card (title, full text, CTA) as the selected record. Enter on a STAT row opens its record here; Enter on an ITEMS row focuses the record's CTA.
- **DATA pane ("DOOR LOG")** — all three doors as a scrollable log, full text and CTAs, in device framing.
- **One shared selection cursor** — both lists, the STAT readout, the ITEMS record, and the status bar all track the same door. ArrowUp/Down/Home/End move it; mouse click sets it.
- **Status bar** — real labels only: `THREE DOORS | DOORS 3 | <selected door> | <visitor's real date/time, device format>`. No invented STAT numbers, no fake HP/AP/S.P.E.C.I.A.L. — the bar carries the band's own data. The clock sets once under reduced motion instead of ticking.
- **Frame** — dark device bezel with corner rivets drawn in CSS, inset screen shadow; the band's CRT stack renders over it as before.

Content mapping: every word is the band's existing copy — door titles, both Door I paragraphs, Door II and III texts, and the three CTAs (BOOK A CALL / EMAIL ME / FOLLOW ON X + READ THE NOTES), redistributed across panes. Nothing written, nothing dropped (the DATA log carries the complete set).

## Degradation and constraints

- **No JS = the band as it was.** Every hiding/restacking rule in pipboy.css is gated on `.pip-on`, a class pipboy.js adds only when it actually runs. Scripts disabled: all panes stacked, all three door cards visible in their grid, log at natural height. Proven by the smoke's script-disabled pass.
- **Reduced motion** — state changes are 120ms steps(2) mechanical ticks, removed entirely under `prefers-reduced-motion: reduce`; clock set once. Smoke-verified.
- **Contrast** (computed): readout/body green #a9e8ae on #0d180d ≈ 13.0:1; tab + pane-title green #63d573 ≈ 10.1:1; amber #ffb000 ≈ 10.1:1; selection bar is the inverse pair (#7dff8a bar, #0a120a text). All at or above the band's previous ~8.55:1.
- **390px** — no horizontal overflow; tabs and rows ≥44px targets (smoke-measured).

## Interactions with other lanes' work (logged honestly)

- **polish-loop.css/js: untouched**, and their band rules still land — the door titles/chips the polish passes address (206, 216, 251, 262 family) still exist inside the ITEMS detail and render as before. Polish harness: 556/556.
- **home-polish harness (D1/D2 chrome-guard cases)** — the device legitimately broke 3 of its 7 cases' geometry, and the fix is documented in the harness itself: the door cards now live in a hidden pane (a hidden card has no geometry), DOOR I's card column (x from 567) can no longer reach the left orbit badge (ends x=84), and DOOR III's paragraph (right=1169) stops 13px short of the TOP button (left=1182) while the list row (right=1184) only ties the guard's strict >2px inset rule. Adaptations, all measured in-browser: door cases drive the device via its own `__pipTest` hook to the state where the target is on screen; the badge case targets DOOR I's STAT row (x 80..1184, an `li` — itself a guard candidate); the TOP case targets the DOOR III card (`.door`, right=1186, also a guard candidate); the HIRE case is unchanged (the wider pill overlaps the paragraph by 22px). The case scroll is now instant instead of the page's smooth scrollBy (frame-starved sandbox made the animated scroll take seconds to commit; the harness's own release check already freezes transitions for the same reason), and the poll exits on clear only when the case's own target is the one under the chrome. Assertions themselves are unchanged. Result: 29/29 (pristine-main baseline 29/29).
- **xmb-ui.css** loads before pipboy.css; no conflicts observed. The CRT stack in pass3.css is untouched.

## Verification

- `pipboy-smoke.js`: **33/33** — initial state, STAT keyboard walk (arrows/Home/End), readout follows selection, Enter → ITEMS record with focus move, ITEMS walk + Enter → CTA focus, mouse row click, DATA tab + 3 log entries, tab-row keyboard wrap, selection-bar computed colors, no-JS degradation (pip-on absent, nothing hidden, all doors visible), 390px (overflow 0, tab/row ≥44px), reduced motion (transitions collapsed, clock set).
- Suites on the merged tree: polish-loop **556/556**, clipv3 harness3 **39/0** (= pristine-main baseline; the count moved with the hero-animated landing), bg **61/61** (one first-run 60/61 was the documented GL perf flake; re-ran clean), tank **11/11**, home-polish **29/29**, clipv3 harness2 **230 pass / 8 fail — all 8 are the pre-existing tagline family** (the robot-dogs removal emptied the list; batch 15 owns that contract fix). Zero new failures.
- Captures in `pipboy-captures/`: 01 STAT pane (DOOR I selected, readout, status bar), 02 ITEMS with DOOR II record, 03 ITEMS DOOR III after keyboard walk, 04 DATA log, 05 portrait 390px device.

## Follow-up candidate (out of scope, one line)

The Frontier project's page wears the same Pip-Boy screen without the device UI — it is the natural next candidate for this same treatment.

## Live proof

Verified Dec 2 (ET evening) after the push landed (main at `43ba268`, the pipboy-ui ship merge): production `assets/pipboy.css` sha256 `d930957e4cbd91009494c46c1ef894036ce61448e21b464f0518f6436ee436ed` and `assets/pipboy.js` sha256 `580664f4d5bd6e3177903762dd60697a1ddbc285ada33910c72df1f70484713c` — both byte-identical to the merged tree; production `/` serves the `pip-device` markup and the `assets/pipboy.css` link. As with every visual lane, Darek's lived verdict on the real site is the final gate.
