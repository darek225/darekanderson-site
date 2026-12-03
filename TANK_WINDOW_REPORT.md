# TANK WINDOW — the glow feather replaced by a physical riveted window

Darek (Dec 2, 19:05 ET): "Fish tank I really like it and how it looks but I think the window around it there's like glowing white light to like try to make it blend into the page but it doesn't match the colors around it I think it should be more maybe just like a window like a like you're looking through a fish tank window or something like some window with like rivets maybe but it's like see through."

Recovery note: the original lane died in the Dec 2 runtime restart. This lane audited its worktree first, kept what was sound, and completed the brief.

## Partial-work audit (what the dead lane left)

- **Zero commits, zero code changes.** The branch held no implementation at all.
- What existed, untracked: `tank-window-capture.js` (a complete CDP capture + interaction-proof harness, written against a planned `.tank-frame` / `.tank-glass` / `.tank-rivets` markup contract) and `tank-window-captures/` with a full "before" set (desktop, portrait, fed, startled, :target, facts JSON). Both were sound and were kept as-is; the implementation below follows the harness's own contract exactly, and all "after" evidence was produced by the same script.
- The branch was 6 commits behind origin/main; merged forward before building.

## What the old glow was

`assets/pass3.css`, `.tank-wrap::after`: two pale feather gradients (`#bfe6f7` / `#e8f8ff`, up to 100% opacity at the edges) laid over all four sides of the water, dissolving the tank's rectangle into the page. That wash is the white light Darek rejected. (It was itself an earlier direction — "integrated, no frame," Dec 1 — superseded by this one.)

## What shipped

Markup (index.html, home tank section only): two decorative layers inside `.tank-wrap` — `.tank-frame` (carrying `.tank-rivets`) and `.tank-glass` — both `aria-hidden`, both `pointer-events:none`. New file `assets/tank-window.css`, linked from index.html after xmb-ui.css. `fishtank.js` untouched; the hint still reads exactly "click the water to feed them."

- **The feather is off for the home tank only**: `#tank .tank-wrap::after{display:none}`. The pass3 rule is shared, so it is scoped, not edited — the Arcade page's second tank instance keeps its own black feather via arcade.css, untouched.
- **The frame** (`.tank-frame`, 16px rails, 11px at ≤700px): four metal rail faces as stacked gradients on one overlay box — top rail lit from above, bottom rail falling to shadow, sides lit from their outer edge; a 1px outer seam (`#0a0f1c`), a mounting shadow where the frame meets the page, and an inner seam (`::after`) where metal meets glass.
- **The rivets** (`.tank-rivets`): one bolt-head gradient (bright core toward the light at top-left `#c9d7ec`, steel mid `#7186a3`, dark seat `#2c3648`) tiled into the rails — four corner bolts plus a bolt every 92px along each rail, offset half a pitch.
- **The glass** (`.tank-glass`): an inset shadow ring (14–30px, `rgba(4,8,18,.20–.30)` + a 1px inner line) that reads as the inner lip of a thick pane — you look INTO the water — and one faint diagonal sheen (`rgba(225,240,255,.12 → 0)` at 112deg). No halo; nothing bleeds onto the page; the water runs to the inner edge of the metal.

### Sampled palette (the values the metal is keyed to)

Sampled from the dead lane's `before-desktop.png` (1280×800, tank scrolled to centre):

| Where | Value |
|---|---|
| Page room left of the wrap | `#111430` |
| Page room right of the wrap | `#262a40` |
| Far corners of the room | `#050713` / `#040510` |
| Aero band strip above the wrap | `#c4e4f2` |
| Old feather washing the water's edge | `#8daba5` / `#89a197` (murk + pale wash) |

The frame's outer edge meets the deep indigo room (`#111430` family) on the sides, so the metal is that family lifted to steel: face gradient `#4a5a76 → #2e394f → #1d2536` (top rail), sides `#435270 → #273144 → #171e2e`, seam `#0a0f1c`. One light throughout: highlights top/left, shadow bottom/right (rails, rivet cores, glass lip all agree).

### Polish-program interactions (their files untouched)

- **Pass 250** (`.era-aero:target .tank-wrap` — a 26px palette-fed glow rim around the wrap on anchor arrival) is the same halo bleed in a second place, so it is neutralised from this file only: `#tank .tank-wrap{box-shadow:none}` (ID specificity beats their rule; their CSS and harness are untouched). Capture proof: `:target` wrap shadow measured `rgba(53,169,214,.4) 0 0 26px` before → `none` after.
- **Pass 236** (small glow on the hint pill on arrival) sits inside the glass and stays. **Pass 18** (caustic light pool on the water) is light on the water itself and stays. **Pass 62** (hint sonar ring on hover) stays.

## Verification

Suites (this tree): tank **11/11** · polish-loop **556/556** · home-polish **29/29** · bg **61/61** (first run 60/61 under four-suite load, clean on re-run — the documented perf flake; no bg code touched) · harness3 **FAIL 0** (39–40 passes across runs, oscillating identically on pristine origin/main — a conditional check, not a regression) · harness2 **230 pass / 8 fail**, and all 8 failures are the pre-existing tagline family from Darek's robot-dogs removal (the polish batch-15 lane owns that contract fix). Zero new failures.

Interaction proof (the kept capture harness, real CDP mouse events at the canvas centre, through the frame):
- `elementFromPoint` at the water's centre = `tank-canvas` at both viewports — the frame eats nothing.
- Click-feed: pellets **0 → 5**; the fed capture shows fish converging on the pellets.
- Startle: the sim's own log records `startle: 1` after the paired pointerdown, pellets held **5 → 5**. (The harness's fish-speed sampler read 0.00 in the after run — a frozen-frame sampling artifact under SwiftShader; the before run's sampler read 0.56 mean / 0.90 max by the same method. The log entry is the proof relied on.)
- Portrait 390px: document overflow **0**, rails at 11px, hint legible inside the frame.

Captures in `tank-window-captures/`: `before-*` (dead lane's set) and `after-*` (desktop, portrait, fed, startled, target, facts JSON). Known harness flaw, noted not fixed: the `*-clip.png` shots use viewport coordinates against a page-coordinate clip, so they frame the hero, not the tank — the full-viewport shots are the evidence.

## Live proof

Code confirmed in main at `6fdd485` (ancestor-verified after a multi-attempt push race — a dozen recovery lanes were landing simultaneously). Production byte verification is **pending Vercel**: fetches of `/assets/tank-window.css` and `/tank-window-captures/after-facts.json` at 00:48–00:55 UTC returned 404, i.e. the deployment carrying this commit was still queued behind the landing burst (the same lag the tagline removal and polish batch 14 hit). Expected production hashes when it lands: `assets/tank-window.css` sha256 `39c722671ab481ac12e7e36c87ec93841dcbada0336854969afa8675d58e19b2`, `index.html` sha256 `ae1a3e091a50c0eecd88a37a2a7c96148ec54ca8fe0fd4d137e3715eda07e857`. The parent agent should re-fetch and confirm rather than take this lane's word for live.
