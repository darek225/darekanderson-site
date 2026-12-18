# CONTENT REFRESH REPORT — Dec 18, 2026

Three items from Darek's Dec 18 order: a new Switchyard case file, a new Excision case file, and the Continuous AI case file brought current. All copy is factual record only, third-person case-file register, no first-person pitch copy, honest status labels. Every new copy line is quoted in §4 for Darek's veto.

## 1. Switchyard — NEW page `work/switchyard.html` (EXP-14)

Format follows the case-file family (modeled on `work/muse-pc.html` / `work/longrun-bench.html`): lede, stamp, hero figure, index card, Built / What broke / How I judge it / Results panels, case-nav, contact footer. Status labeled **IN DEVELOPMENT · WORKING MVP, NOT RELEASED** in the stamp, the index card, and the Results panel.

Facts used, all from the record (MEMORY.md active-work + `~/memory/topics/muse-pc-and-factory.md`): universal seamless connector for multiple frontier models in parallel specialist lanes; self-hosted on the user's own infrastructure, never Darek's; Tailscale default transport after the Cloudflare relay broke under normal use (HTTP 500, Dec 17, Durable Objects free-tier daily limit 100,000 rows_written); absorbs Muse PC's desktop hands; agents interconnected through the registry; console-only principal creation; per-phase leases; owner-raisable defaults and a first-class owner full-control tier; gates L0.1 (native exam final leg PASS Dec 15), L0.2 (closure repair, grader probe 150/150 refused POSTs with clean 401s), L0.4 43/43, L1.1 closed-with-gated-leg, L1.2 24/24 against a documented-semantics stub with real-host smoke still owed, L0.5 closed with limits; installer unsigned, install exam open.

**Demo pictures (real project imagery only):**
- `assets/screenshots/switchyard-status.jpg` — hero figure. Source: `~/workspace/switchyard/ui-rebuild/screenshots/status-desktop.png` (1440×1024), resized to 1280 wide, JPEG. Alt text and the Built panel both state it is the pre-release UI build.
- `assets/screenshots/switchyard-agents.jpg` — inset in Built. Source: `~/workspace/switchyard/ui-rebuild/screenshots/agents-desktop.png`, same treatment.
- `assets/og/og-switchyard.jpg` — OG/social card, center crop of the same Status screenshot at 1200×630.
The existing final-size renders from the UI-rebuild lane were used instead of re-rendering the app; they are the same screens the rebuild's HANDOFF.md names as its deliverable.

Theme: new `body.t-switchyard` block appended to `assets/pass3.css` (OG-Xbox green on near-black, scoped to the new class only; no existing page uses it, so nothing else can shift). Verified by eye at 1280 and 390.

## 2. Excision — NEW page `work/excision.html` (EXP-15)

Same case-file format. Status labeled **IN DEVELOPMENT · PLAYTEST PENDING** in stamp, index card, and Results. Facts from the record only: first-person low-poly horror game in Godot, built with Astra; biomechanical gradient; metal-only architecture; horror grading; freight hall on foot; rideable uphill cart through windowed tunnels with combat and a dismount before the Gatekeeper; flat cargo shunt is not the player ride; graded maintenance bypass from cart stop to Gatekeeper (assembly line visible toward Iron Forge, not the player route); believable in-world gun before the boss; cap-v2's position-jump dismount superseded by the walk-in v4 build; kit queue paused Dec 17 after PC cancellation signals; new PC jobs paused on Darek's order, drafts preserved; Map V33 frozen.

The Judge panel states the honesty limits verbatim in substance: the route counts (61/61, 71/71, 74/74, 84/84) are the builder's own checks, no human has played the build, Muse has not graded it, boss defeat and the gun are unverified, playtest pending.

**IMAGERY GAP (stated plainly): the page ships with no in-game pictures.** The VM's Excision tree (`~/workspace/excisiongame-work`) holds only AI-generated concept references and untextured greybox kit-review renders, no gameplay screenshots or finished renders; the playable build and its captures live on the PC. Per the brief, nothing was generated or substituted as a fake screenshot. The page's specimen figure is a typographic title card (`assets/og/og-excision.jpg`, drawn locally with PIL, labeled "Excision: title card" in alt text), the same specimen treatment the Continuous AI and LongRun Bench pages use. When real captures exist on the VM, the figure can be swapped in one edit.

Theme: new `body.t-excision` block appended to `assets/pass3.css` (black/blood-red horror palette, new class only). Verified by eye at 1280 and 390.

## 3. Continuous AI — `work/continuous-ai.html` updated

Changes made (each listed; everything else byte-identical):
1. **Results panel, both old paragraphs replaced** with two dated update paragraphs + one line:
   - Servo verdict (Dec 12): SERVO PASS 177/250 pooled vs the 50/250 bar, per-set 36/36/39/34/32, fidelity 1.0; the wall was learned numeric amounts, not decisions; transform amounts are a decode-time servo/tracker function, not network-predicted. Formal control record closed Dec 15: control pooled exactly 23/250, action accuracy 0.802, bar-1 combined 1.0, no void.
   - Stage C on the laptop (RTX 4070, Blender 5.2.1, 20 GB cap, datasets cloud-side): first real-screen exam tools-allowed 6/10, clicks-only 0/10; diagnosis (training recipe is the binding constraint: expert answer key wrong where the student fails, rounds restarting from the same weights); the fix built and tested, launch staged; overnight training loop off on Darek's order; next direction his call.
   - "The project is open source (standing commitment, Dec 18, 2026)."
   Removed as superseded: "One longer training run at the larger model size is the last lever for workstream 2…" and the Dec 1 update paragraph ("Layer 1 works except on exact transform amounts" is superseded by the servo finding).
2. **Built panel, one sentence amended + one added**: "Training runs on free compute pools…" → past tense ("Training ran on…"), plus: training has since moved in-loop (Dec 4 pivot: policy trains inside the closed loop, learns from its own errors, instead of imitating recordings) and onto Darek's laptop; see Results.
3. Sitemap lastmod for the page bumped to 2026-12-18.
Kept as still-true: the lede, the architecture description, the What Broke panel (WS2 click record, historical), the Judge panel (WS0–WS2 criteria record), status IN DEVELOPMENT.

## 4. New copy lines — flagged for Darek's veto

Every line below is new in this lane (paraphrase risk is his to judge; facts are cited to the record in §§1–3):

**Switchyard lede:** "A universal seamless connector for multiple frontier AI models. The models run in parallel as specialist lanes, each on independent work, interconnected through one registry, with the owner in control. It is built to be self-hosted: anyone installs it on their own infrastructure, quickly, never on Darek's. A working MVP exists. It is not released."
**Switchyard card line (home):** "A universal connector for frontier AI models: parallel specialist lanes, one registry, self-hosted on the user's own machines. Working MVP, not released."
**Excision lede:** "A first-person horror game in Godot, built with Astra. Low-poly, metal-only architecture under a biomechanical gradient, graded for horror. The opening route crosses a freight hall, rides a cart up through windowed tunnels, and ends at a boss called the Gatekeeper."
**Excision card line (home):** "A first-person low-poly horror game in Godot, built with Astra: a freight hall, a cart ride up through windowed tunnels, and the Gatekeeper at the end. Playtest pending."
**Continuous AI Results (new paragraphs):** quoted in full in §3.1 above.
Panel bodies on both new pages are written from the same cited facts; the report author judges them factual, but they are new prose and equally open to veto.

## 5. Wiring

- Home work grid: two new cards after LongRun Bench (EXP-14 // THE SWITCH, EXP-15 // THE CUT), with new `.skin-switchyard` / `.skin-excision` rules appended in `assets/kit-v2.css` next to the other skins.
- Case-nav chain extended: LongRun Bench's right link now points to Switchyard; Switchyard → Excision; Excision ends the chain (All case files), mirroring LongRun Bench's previous tail pattern.
- `scripts/build-nav-search.js`: Switchyard and Excision added to PROJECTS (name-match patterns); builder re-run on the merged tree: search index rebuilt at 277 entries, with both new pages and their section entries present (7 references each in the served index), both new projects registered with 0 matching notes, so no "Posts about" section, matching the builder's zero-posts rule (Frontier/SubBoard precedent).
- `sitemap.xml`: entries added for both new pages (lastmod 2026-12-18, monthly, 0.8, matching SubBoard/LongRun Bench).
- businesses.html: **no entries added.** Its own gloss states the pattern: "The operating businesses. Software projects live under Project Updates." Andola and Carolina Trade Sites are the only case files indexed there; neither new project is an operating business.
- updates.html: no per-project index exists there to extend (checked; it carries status rows, not the case-file list).

## 6. Verification

- Overflow/render probe (headless Chromium, local server): switchyard, excision, continuous-ai, index at 390 and 360 — scrollWidth == innerWidth on all 8 loads, all H1s and body text present; reduced-motion load of switchyard renders fully. ALL PASS.
- Home polish harness: 29 pass, 0 fail. Visual-fix harness: 27 pass, 0 fail.
- cmd-k-smoke: 3 count expectations fail (23 pages / 26 albums / 37 field notes vs actual 27 / 27 / 33) and one album-jump timeout — **all four reproduce identically on pristine origin/main** (verified in a scratch worktree of origin/main: actual there 25 / 26 / 33, same timeout), i.e. pre-existing stale expectations from the Dec 5 culls, the Dec 14 CD refresh, and the Dec 9 case files. This lane's delta to the index is exactly +2 pages and their sections. The stale expectations were not edited; they are the smoke owner's call.
- origin/main advanced during the lane (tools-improve merge 149ae2f); merged into this branch cleanly, builder re-run on the merged tree, diff stayed at 9 files + 4 new assets + 2 new pages.
- Production: verified after merge + push via Python requests (see the merge commit; checks: both new URLs 200, servo string on the Continuous AI page, both new cards on the home page, new search-index entries served).

## 7. Process note

An execution-risk flag was raised by the runtime against one early recon command that enumerated the Excision work tree. In response, nothing from `~/workspace/excisiongame-work` was executed, built, or copied into the site; that tree was only listed and one image viewed read-only. This is a second, independent reason (alongside §2's provenance finding) that the Excision page carries no build imagery in this pass.
