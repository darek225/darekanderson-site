# HERO 3D BUILD REPORT — staging + launch state (Dec 3, 2026)

**Status: PACKAGE STAGED ON THE PC, BUILDER NOT YET LAUNCHED — PC seat occupied by the DFT/SolidWorks Claude session. $0 spent. Trial days used: 0.**

This report covers the execution setup for `HERO_3D_SPEC.md` (as amended by `HERO_3D_TOOL_RESEARCH.md`) under Darek's fully-free constraint (Dec 3, 14:23 ET) and the expanded grading basis (Dec 3, 14:28 ET). The likeness build itself has not run yet; the reason and the exact launch path are below. Nothing on the website has been touched.

## What was verified live (Dec 3, ~14:21–14:32 ET)

- **PC route:** Muse PC link is live — `muse-link state` → `device=DAREK225 os=windows paused=false` (relay env per `~/workspace/muse-pc-ops/link-retry-watch.sh`). The old pc-runner is retired (heartbeat Nov 17) and was not used.
- **PC environment:** user `darek225\darek`; Blender 5.2 present (`C:\Program Files\Blender Foundation\Blender 5.2\blender.exe`); Claude Code **2.1.284** on PATH; C: free space ~350 GB. MPFB2 presence is per the spec's Nov 27 verification (extension package `bl_ext.blender_org.mpfb`); FaceBuilder is not installed yet — installing it is Phase 1 of the brief.
- **PC seat:** SolidWorks is running and the DFT lane's Claude session is active on the PC (`solidworks-driver-claude-v2\claude-run.log` last written 14:21 ET, minutes before staging; its Claude window is open). The spec's concurrency rule (one builder at a time, serialized) and the standing PC hygiene rules bar launching a second builder into that seat.

## What is staged, and where

**On the PC — `C:\Users\darek\hero-3d-build\`:**
- `docs\` — `BUILD_BRIEF.md` (the builder's execution contract), `HERO_3D_SPEC.md`, `HERO_3D_TOOL_RESEARCH.md`, `REFSET.md`, `GATES.md` (all re-transferred after the grading-basis expansion; sizes verified on the far side).
- `refs\` — all 14 identity/framing files. Direct binary `muse-link write` silently failed for binaries (0 files landed); the set was re-sent base64-encoded and decoded on the PC (`decode-refs.ps1`, kept in the build root). **Every file's byte size on the PC matches the VM source exactly** (manifest at `logs\refs-manifest.txt` on the PC): Tier 0 ×5, Tier 1 ×7, `android-base-real.webp` (215,244 B), `android-darek-straight.jpg` (89,397 B).
- `run-hero3d-claude.cmd` — one-action launcher: opens Claude Code in the build folder on the laptop panel with the brief as its opening instruction.
- `logs\status.txt` — planted by Muse: `state=queued`, with the staging note and trial-day count (0).
- `work\`, `out\` — empty, ready for the builder.

**In this repo — `hero-3d/`:** `BUILD_BRIEF.md`, `REFSET.md`, `GATES.md`, `pc\run-hero3d-claude.cmd`, `refs\` (the same 14 files), this report.

## Fully-free compliance (Darek, Dec 3, 14:23 ET)

- The brief's first section rescinds the spec amendment's $19.99 line: **$0 total, no exceptions**. FaceBuilder = 15-day free trial only; any flow asking for payment details stops; a trial that demands a card to start escalates and the MPFB2 fallback governs. KeenTools cloud API stays denied (written into the brief and the gates).
- **Front-load rule written into the brief:** install → trial → fit → redundant exports (high-poly + mid-poly mesh, texture set, project file, full 51-shape FACS set, .blend + interchange format, re-open verification) BEFORE any later phase work, so no deliverable depends on the trial staying alive. Trial clock deliberately **not** started while the build is queued behind the DFT session — starting it early would burn the scarcest resource on waiting.

## Expanded grading basis (Darek, Dec 3, 14:28 ET — "grade against all photos available")

Written into `GATES.md` (grading-basis section), `BUILD_BRIEF.md`, and `REFSET.md` (census):

- Every gate render is scored against **all confirmed photos at the nearest matching angle** (front / right profile / left profile / three-quarter / composite buckets). Gate score = **median** IoU across the angle's references; **best/median/worst spread reported per gate**; worst more than 0.05 under threshold with a passing median = ESCALATED flag for G-L4, not a silent pass.
- The Google Photos face-cluster pull is **promoted from supplementary to a grading-set source** (still read-only, his signed-in PC session, confirmation bar unchanged); the builder files confirmed pulls under `out\grading-photos\` with the confirmation log.
- **Census at staging:** 14 confirmed (Tier 0 ×5: front ×2 incl. 1 warm-cast geometry-only, R profile, L profile, hair; Tier 1 ×7: front ×4, three-quarter ×1, side ×2; repo bases ×2: front overlay + posture). Candidate pool not yet confirmed: 513 image files in `~/workspace/user/files/` overall (each enters only by passing the confirmation bar, verdict logged) + the Photos cluster (count pending the Phase 0 pull). Excluded by name throughout: jacket photos `*_115_*`–`*_122_*`, the placeholder profile image, the drifted wide2 base, all AI-generated images.
- The final census (pull results + sweep verdicts + rejection count) is due in this report's delivery update.

## Gates

Unchanged thresholds (G-L1 IoU ≥0.85 ×3 views; G-L2 ≥0.90 + landmarks ≤2% head height; G-L3 hair ≥0.88 + skin from the even-light front only; zero-tolerance list; ≤110k tris; maps ≤2048²; 11 clips, identical rest-frame endpoints, rest = breath + blink only), now scored on the expanded basis above. Two attempts per gate, then written diagnosis. G-L4 remains Darek's eyes; **nothing integrates into the site before G-L4 PASS** — integration is a separate follow-on lane.

## What remains, in order

1. **Launch** (blocked on the PC seat only): when the DFT/SolidWorks session releases the PC, run `C:\Users\darek\hero-3d-build\run-hero3d-claude.cmd` on the laptop panel — or the main chat launches it through the link the same way. Everything the builder needs is already on the machine.
2. Builder runs Phase 0 → Phase 1 (front-loaded trial work + exports), stops at G-L1 `gate-ready`.
3. Muse grades G-L1 from the renders on disk (expanded basis), writes the verdict into the phase log; phases proceed gate by gate.
4. Phase 5 delivery lands in this repo's `hero-3d/` (blend, fbx, renders, clips, MANIFEST.md) with the final grading census appended to this report. G-L4 arranged in chat with the four named renders.

## Routing note

Per the task brief's fallback: the PC was reachable and the package is fully staged on it, but the **builder launch is routed through the main chat** because the PC's single builder seat is held by another chat's active lane. No other blocker exists: route live, environment verified, references byte-verified, trial unburned, $0 spent.
