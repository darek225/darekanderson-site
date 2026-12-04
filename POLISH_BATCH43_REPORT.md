# Polish Batch 43 — Passes 841–860

Batch 43 of the standing polish program: 20 passes on the home page, implementation only in `assets/polish-loop.css` (index.html only), copy and facts unchanged, no first-person text, AA holds, visible by default, reduced motion respected, transform/opacity-only animation. `polish-loop.js` untouched this batch.

Method: diag43 the census (the four queue heads plus a bench sweep, veil protocol throughout), diag43b/diag43c the two mechanism hunts, then the design, then AFTER proof on the edited tree in a single run — after43, 74/74, every pass proven in production computed styles with guard controls asserted in-sample. Mechanism evidence came from file greps and computed reads; no cssRules walk was used.

## Two rig findings, now standing method

- **The veil protocol was racy; navClear replaces its absence test.** kit.js can execute seconds after `Page.navigate` in this rig (the heavy page streams through the Fetch pipe), so its 1100ms popup timer can fire *after* an absence check has passed — diag43's first run and diag43b both caught the WELCOME veil standing over the page after the old check returned true. The deterministic witness is kit's own `once()` key: kit sets `w2-welcome` (home) or `kit-notice` (notice pages) in sessionStorage the moment it executes. navClear: poll for the key, Escape any veil on sight, require 1.6s of sustained absence past the key's first sighting before trusting a read. Batch 41's Escape step stands; its absence test does not.
- **A tall DATA pane fills the ground scan's window.** Three seeded session rows grow the device ~76px; its top (148) rises above the scan's 160 floor and its body fills every scan row, so the fallout ground scan returned NONE (diag43c, reproduced and measured). With the DATA pane open, the ground now shifts the band down 150px after centering so the sec-head strip enters the scan range; after43 proved from that strip.

## Queue items, as ordered in batch 42's continuation

1. **Fallout DATA-pane session rows census → pairs 841/842 (colour), 843/844 (glow), 845/846 (session box border).** Seeding index → notes → index laid three trail entries; the pane was opened by the tab's `click()` and witnessed by rects (pane 682px, 3 rows, row 0 at 38px). Proven flat at verified band hover/press from device-free ground: row colour #a9e8ae, background transparent, shadow none, tracking 1px; box border #3a5f3a, shadow none. The rows wake at the halfway ink #baf1c0 (827's entry value read across) and stand lit at #c9f5cd (493's value by the band's road); their glow pair takes the session title's measures (5px/.3, 8px/.48) in the rows' green; the box border takes the exact halfway #436c43 at hover and its own hover ink #4c7a4c at the press. Bench from the same census: **847/848** the plain pane titles' glow pair (session title scoped out — 791/792 re-proven as controls; the titles' tracking ladder the second control), **849/850** the selected number's tracking pair (1.5px flat; clock restated with letter-spacing; its glow pair the control), **851/852** the door numbers' glow pair (row family sovereign by guard). The readout number read treated in the same census (band ladder firing: tracking 1.2/1.4px, shadow 7px/.6 → 12px/.8). Guards re-proven in after43: under row 0's own hover, 4826's ink is sovereign and the row's shadow stays none — 841/843 stood down.
2. **XP card .line box-shadow census → the box channel judged NO PASS; the honest channel taken as 853/854.** Box-shadow read none at rest, band hover and band press. A block shadow on the copy paragraph would draw a rectangle edge around the text block inside the card — an invented sub-panel; in this program boxes take box shadows and text takes grounds. The line's own channel, its text-shadow ground (615/629's family), read flat at the band states and is taken instead: 6px/.18 at band hover, 7px/.28 at the press, under 615/629, the worked card held out (615 re-proven sovereign as the guard control). The harness carries the negative check on the box channel. Bench: **855/856** the OPEN links' filter pair (none flat at band states; 829/830's measures read across; clock restated with filter; their tracking ladder the control).
3. **Teletext .term container judgment → PASS taken, 857/858 (border pair).** The opposite fact pattern from batch 34's .stats no-pass: the stats strip is type on hero ground with no ground of its own, while the terminal box owns its ground outright — a black field inside a 4px double blue border (pass3:479) — and its shadow ladder is already treated (779/780, re-proven as controls). The border is the container's own furniture and held flat rgb(0,0,255) through both band states; it now brightens to rgb(64,64,255) at band hover (779's selector shape) and seats to rgb(0,0,180) at the press with 780's shadow. Clock restated with border-color.
4. **Gloss stat figure tracking census → pair 859/860, the queue's designer's-eye test passed on proportion.** Tracking read 'normal' through both band states while the figure's glow ladder stepped beside it. At 26px, the taken steps (.4px/.7px) are the same proportion the sources took at their size (832/833: +.16/+.31px on ~11px), landing beside a glow step the eye already reads — the numerals breathe as the band wakes. Guards mirror 7821/7829; the clock restate adds letter-spacing. The reasoning is recorded in the pass comment and the log so a later batch can reverse it on lived evidence.

## Census kills and benches

Treated at band states, no pass owed: xp-name tracking, card h3 link glow, xp-bar shadow, rubber shadow, source blink glow, source val tracking, tank rivets filter, hero-sub shadow. Benched to batch 44, not killed: fbadge tracking (flat .5px), rubber tracking (flat 1px, tie check against 645 first), tank hint tracking (flat .4px, sub-visible question priced in the open), hero-sub tracking (flat .24px, dedicated read owed — the gloss ground lands on the kicker), source row box-shadow (flat none, judgment deferred until the row's furniture is censused).

## Evidence

| Suite / run | Result |
|---|---|
| polish-loop harness | 1248/0 (1221 + 27 new) |
| harness2 | 249/0 |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |
| after43 (browser, full slate) | 74/74 in a single run — no re-proofs needed |

Reduced motion: no new kill-list entries were needed — every clock this batch touches or restates (session row, session box, pane title, sel-no, row-no, line, open, term, figure) already dies by its standing entry, each asserted by the batch's harness checks. After43's RM section proves nine touched clocks at 0s under emulation, with 841 applying instantly at the band hover.

Standing ledger unchanged: machines rows + medieval scraps focus families owner-gated; pass 287 closed (tagline); dead-selector cleanup and the study retag are their owners'; pass-366 layering is the device owner's call; the medieval .btn press item stays closed; the doors territory stays closed while the sheen fix stands; the gloss `.stats` container no-pass (batch 34) stands.

Batch-44 queue is written into POLISH_LOG.md's continuation state (head: the teletext fbadge tracking pair on diag43's proven flat; then the XP rubber tracking pair with its tie check, the tank hint tracking judgment, the hero-sub dedicated read, the source row box-shadow judgment), along with the two new standing proof methods. Next pass: 861.

## Ship record

- Code + harness: `4c7f3f7`; log: `c9c06fa`; report: `800c83c` (branch polish-loop). Merge to main: `3862745`, made in a clean detached worktree; the main checkout (hero lane's clip-v3 branch, its uncommitted files, and the unstaged `work/wildclash.html` modification) and this worktree's pre-existing `work95-captures/*.png` modifications were never touched. `git ls-remote` confirms origin main `3862745`, origin polish-loop `800c83c` (before this addendum). All commits authored darek225.
- Live proof: production `assets/polish-loop.css` returned sha256 `99eb5991…` on the second poll (~30s after push), byte-identical to the shipped file; the first poll still served batch 42's `0a004598…`. Home 200. No re-trigger needed. Deploy inspection from the VM remains unavailable (stored Vercel CLI token invalid); production bytes are the verification, per the standing rule.
