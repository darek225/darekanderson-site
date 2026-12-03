# Task Spec: 20261203-hero-3d-darek - One rigged 3D Darek for the portfolio hero (Detroit presentation)

- **Task ID:** 20261203-hero-3d-darek
- **Requested by:** Darek (chat, Dec 3, 2026, 14:07 ET)
- **SDLC stage:** plan (this spec) → build (PC Claude route) → test (independent grading) → review (Darek's gate)
- **Autonomy level:** L2 for the build (act on the PC, chat approval at the likeness gate); L4 for any spend (one expected item: FaceBuilder, $19.99 max, per the amendment section) and for Darek's final likeness verdict
- **Repo / workspace:** Build on Darek's PC (Blender 5.2, RTX 4070) via the standing PC Claude route. Deliverables land in `~/workspace/darekanderson-site/hero-3d/`. Site integration is a separate follow-on lane, out of scope here.

## Objective
Recreate Darek once as a rigged 3D human bust (head, neck, shoulders, upper torso) in Blender, from confirmed reference photos of him, and render the hero's full clip family from that single mesh, so every hero animation is the same face. This replaces the generative-video route, which redraws his face on every generation and drifts (8 idle generations, 0 passes against the calibrated bar; best span MAD 15.59 vs bar 10).

## Why
One mesh cannot drift. The same face renders from every angle and every animation, the poke seam problem disappears by construction (every clip starts and ends on the identical rest frame), and the look-up slot, empty since the hero best-of rebuild because no generation could produce it, can be filled by posing the rig.

## Inputs

### Tooling (verified, not assumed)

> **AMENDED Dec 3, 2026 by the tool-research lane** (`HERO_3D_TOOL_RESEARCH.md`, same repo). The original spec named MPFB2 as the sole generator. The research verdict: MPFB2 alone is the weakest likeness path in the field because it has no photo-fit. The stack below replaces it. Everything not mentioned in the amendment section at the end of this spec is unchanged.

- **The head front end is KeenTools FaceBuilder for Blender** — a Blender add-on purpose-built for likeness: it solves virtual cameras from the reference photos (EXIF + AI auto-alignment), the builder pin-fits its head geometry against each view (front + both profiles is its documented preferred input — exactly the Tier 0 set), and it projects/blends the skin texture from those same photos. It ships **51 built-in ARKit-compatible FACS blendshapes** with the head, which Phase 4 uses as the facial-animation base. Current release line: KeenTools 2026.4 (Nov 20, 2026), Blender 2.80+. It is **not yet installed** on the PC; acquisition is in the amendment section. FaceBuilder's own topology is mandatory (no custom base mesh) — Phase 2 sculpt works on its topology. Its head includes configurable parts (eyes/teeth toggles); hair is NOT included and remains a dedicated build, as before.
- **The bust base is MPFB2** — MPFB v2.0.18 line (build info 20261010), the official Blender extension `mpfb`, installed 2026-11-27 on the PC's Blender 5.2 (`C:\Program Files\Blender Foundation\Blender 5.2\blender.exe`) for the GI Go Home / Tech Demon character work and verified running headless (`HumanService.create_human`). Install quirks already solved and scripted: the extension package lives at `bl_ext.blender_org.mpfb` and scripts must alias it to top-level `mpfb`; Blender's online-access preference must be on. Fix/probe scripts: `~/workspace/goals/tech-demon-roblox-demo/hidden_files/pc/` (`probe_mpfb.py`, `gen_head*.py`, `build_head.py`). MPFB2 supplies the neck/shoulders/upper torso the FaceBuilder head attaches to, and is the **fallback front end**: if the FaceBuilder fit fails G-L1 twice, the build reverts to the original MPFB parametric path below and the failure is escalated with the overlay numbers.
- **Measured facts about MPFB2 output** (Nov 27 proof, stats from the exported scene): default `create_human` yields ONE basemesh, 19,158 verts / 36,972 tris, height 1.659 m, head region 11,058 tris, with **no materials and no eyeball geometry** (empty sockets). These facts now bind only the bust/fallback path; the FaceBuilder head carries its own geometry and texture.
- MPFB is **parametric**: it generates a realistic human from sliders/targets. It has no photo-fit. That is precisely why it no longer owns the face.
- MPFB is **not installed on the VM's Blender** (addons there: `blender_mcp.py` only). This build is PC-only, which matches the standing split (VM does code/coordination, PC renders/builds).
- **Cross-check tool (optional): RealityScan** (Epic's photogrammetry, formerly RealityCapture) — free under $1M annual revenue, runs on the PC (Windows + CUDA). Used only in optional Phase 0b to reconstruct an independent geometry reference for grading. Its output is never the shipped mesh.
- **Not available, do not substitute silently:** no MetaHuman install exists anywhere in the stack (researched and rejected as the delivery pipeline — see the research doc; it remains a rejected alternative, not a fallback), HumanGen is not installed (researched; a paid parametric peer of MPFB with no photo-fit — rejected), Reallusion Character Creator / Headshot is not installed (researched; $498 and weakest on profile likeness — rejected), Angelo (VM, Wine) is a retopology tool only and may be used for retopo/decimation support, not generation.
- **Acquisition:** FaceBuilder only — see the amendment section for the trial/subscription steps and the spend gate. Only free/official MPFB core + any MPFB system assets already on the PC may be used for the bust. Any other download must be free and official; anything else costing money stops the build and escalates (L4).

### Reference set (the builder gets exactly this, nothing else as identity evidence)
**Tier 1 — named confirmed files** (in `~/workspace/user/files/`, all previously confirmed as Darek):
- `1000006810_108_fxdg.jpg` — front
- `1000006999_109_mi8a.jpg` — front
- `1000005475_110_unrx.jpg` — front
- `1000008735_123_0nq9.jpg` — front; source photo of the locked hero base (primary)
- `1000004707_111_6ln3.jpg` — side profile
- `323810fb-55d3-4c1b-9182-8b3372944675_113_aehc.jpg` — front/three-quarter
- `33c36a33-31d3-43ec-a32a-adc514398c6e_114_2560.jpg` — gym side profile (secondary profile)

**Tier 0 — the confirmed core set (owner-supplied, arrived Dec 3, 14:11 ET).** Five photos Darek shot of himself minutes apart, all in a red shirt against the same window, in `~/workspace/user/files/`. Front + both true profiles + hair: this is the complete minimum a human-generator build needs, and it outranks every other tier as identity evidence.
- `1000008748_4_k9f6.jpg` — front, neutral expression, even light. **Primary front reference** (overlay target + skin-tone sampling source).
- `1000008750_6_sgv4.jpg` — right profile, full side view. **Primary right-profile reference.**
- `1000008749_7_uvhc.jpg` — left profile, full side view. **Primary left-profile reference.**
- `1000008752_5_y7l4.jpg` — head bowed, full hair mass from front/top. **Curl pattern + hairline reference.**
- `1000008751_8_wd5w.jpg` — front, warmer/redder light. Secondary front only: **it carries a warm color cast; the builder must not bake that cast into the skin tone.** Skin samples come from the even-light primary front.

**Tier 2 — Google Photos face-cluster pull** (added by Darek, Dec 3, 14:09 ET; demoted to supplementary by the Tier 0 arrival — the core set is complete without it, so it is not a blocker and the build never waits on it):
- On the PC, using **Darek's signed-in Google Photos access**, pull candidates from his own People face cluster (the account's grouping for him) for **supplementary angles and expressions only** (extra three-quarters, a genuine laugh for the laugh clip, alternate hair states). **Read-only pull**: view and download originals only; no edits, no sharing changes, no album changes. This is the one step that needs his signed-in session on the PC; if the session is not live, skip it and log the gap — Tier 0 + Tier 1 already carry the build.
- Selection criteria, applied in order: (1) front-facing neutral expression; (2) left profile; (3) right profile; (4) three-quarter views, both sides; (5) even lighting, no harsh shadow across the face; (6) no sunglasses, hats, or occlusion; (7) highest available resolution (originals, not compressed copies); (8) sharp focus on the face. **A spread across angles beats many near-duplicates**: target working set is at least 3 front neutral, 1 left profile, 1 right profile, 2 three-quarter (one per side), capped at 20 images total, with a written selection log (filename, angle, why kept, why the rejects were cut).
- **Confirmation bar:** every Photos-sourced image must be verified as Darek against the Tier 1 confirmed selfies before it enters the build set. An image that cannot be confirmed does not enter, however good it looks. Confirmations are recorded in the selection log.

**Tier 3 — owner-supplied, confirmed on receipt: FILLED.**
- This slot was filled on Dec 3, 14:11 ET by the five photos now listed as Tier 0 above; they were confirmed by Darek on receipt and promoted to the core set. If he sends more, they are confirmed the same way and join at the next open phase gate.

**Repo framing references** (in `~/workspace/darekanderson-site/assets/photos/`):
- `android-base-real.webp` — the locked hero poster (framing-only derivative of the 123 photo). Primary front overlay target.
- `android-darek-straight.jpg` — Darek's named best-results base: head straight, shoulders straight. This is the posture/framing reference for the rest pose.
- `android-darek.jpg`, `hero-darek.jpg`, `android-neutral.jpg` — secondary framing reference only.

**EXCLUDED — never identity inputs, no exceptions:**
- `~/workspace/user/files/*_115_*` through `*_122_*` — room-sale jacket photos, **not Darek**.
- `~/workspace/profile-images/user-profile-reference.jpg` — generic placeholder, not him.
- `assets/photos/android-neutral-wide2.jpg` — a generated base proven drifted; survives as a museum piece only.
- Any AI-generated image, including prior hero generation outputs, as evidence of what he looks like.

### Prior decisions that bind this task
- Standing split: Muse specs and grades, Claude builds on the PC, Darek is the gate.
- Gated-modeling protocol (`~/workspace/custom-skills/local_gated_modeling/SKILL.md`) governs phases and gates; its Roblox budgets (20k MeshPart cap, 10,742 character budget) do **not** apply to this web-render build — the budget below replaces them.
- No temple ring, no LED, nothing drawn or painted on his face. Ever. (Standing, from the photo-hero rounds.)
- Nothing about the site's current hero behavior changes in this task: hub-and-spoke player, pokes, ambient family, poster bridge, `TAGLINE_LINES` stays empty.
- PC hygiene: build runs serialized through the PC lock, on the laptop panel only, and every window/process the build opens is closed at the end of each session.

## Outputs (named artifacts)
All delivered into `~/workspace/darekanderson-site/hero-3d/`:
- `REFSET.md` — the final reference set: Tier 1 list, Tier 2 selection log with confirmations, Tier 3 arrivals, exclusions honored.
- `darek-bust.blend` — the rigged bust (source of truth), plus `darek-bust.fbx` export.
- `renders/` — gate render sets per phase at the protocol's fixed views (front / right profile / top / three-quarter), clay, silhouette, wireframe-overlay, and finish beauty passes, named by phase and view.
- `clips/` — the rendered clip family (see Delivery format), each clip in the player's incumbent formats.
- `MANIFEST.md` — per the gated protocol's delivery manifest: source .blend path, build script paths, tri counts per mesh, texture files + sizes, budget declared vs actual, gate scores (IoU per view, landmark errors, validate output), render/clip paths.

## Delivery format — decision
**Recommended: (a) offline-rendered clips from the one rig, dropped into the existing player.** (b) is rejected for v1.

- The player's slots today: rest idle, look-down, look-left, look-right, poke-left, poke-right, poke-nose, poke-top, reach-poke, laugh, plus the currently empty look-up slot. The build renders exactly these 11.
- Incumbent clip family on disk: 0.15–0.73 MB per clip, ~6.3 MB total. New renders at matched framing/encode are estimated 0.5–1.5 MB per clip, ~5–15 MB total: same order, no page-weight regression.
- Every clip starts and ends on the identical rest frame, so transitions meet the hero best-of seam standard (endpoint frame difference at photo-to-photo noise, measured ~0.00 MAD in the shipped seam test).
- Cycles on the PC's RTX 4070 renders a bust-only scene at photographic quality the browser cannot match in real time at full-bleed size; the site's whole hero stack (ambient light sampler, glass plates, poster bridge, harnesses) keeps working untouched.
- (b) Real-time WebGL (glTF + three.js) would need a player rewrite, a browser rig/animation stack, a lighting match against the window, and carries mobile GPU perf risk and a game-render read at 100vw×100vh. It stays a possible later phase, evaluated only after (a) ships and Darek asks. Nothing in this build may foreclose it: the .blend and .fbx are deliverables either way.

## Success criteria (numbered, testable, written before the build)
Likeness gates are graded by a **different agent than the builder**, from the render sets on disk, per the gated protocol. Darek's eyes-on verdict is the final gate and overrides any numeric pass.

1. **G-L1 (fit):** silhouette IoU ≥ 0.85 front (vs the Tier 0 primary front `1000008748_4_k9f6.jpg`, cross-checked against `android-base-real.webp`) and ≥ 0.85 in both profiles (vs `1000008750_6_sgv4.jpg` right, `1000008749_7_uvhc.jpg` left); bounding-box W/H within 5% of reference in all three views. Renders: Phase 1 set.
2. **G-L2 (forms + eyes):** silhouette IoU ≥ 0.90 front and both profiles (111/114 as secondary profile checks); landmark errors ≤ 2% of head height for eye line and spacing, nose width and length, mouth width, ear span and position; eyeball geometry present and eye color matching samples from the 108/110 photos.
3. **G-L3 (finish):** hair silhouette IoU ≥ 0.88 front and profile, and the curl pattern/hairline graded against `1000008752_5_y7l4.jpg` (his curly volume is identity, not styling); hair color within the range sampled from Tier 0/Tier 1 photos; skin-tone samples under the grading rig within the range sampled from the even-light Tier 0 primary front (the warm-cast `1000008751_8_wd5w.jpg` is excluded from skin sampling); finish graded at hero eye level (in-window composite render), not from orbit renders.
4. **Zero-tolerance checklist (any one fails the build):** no temple ring, no LED, nothing drawn/painted/engraved on the face, no accessories not present in the references, no invented branding or costume elements, hair not straightened, rest posture = head straight / shoulders level per `android-darek-straight.jpg`.
5. **Validate (mechanical):** non-manifold edges = 0; zero-area faces = 0; normals consistent; scale/rotation applied; UVs exist in 0–1 with ≥ 75% utilisation; ≤ 4 bone influences per vertex; the .blend loads clean in a fresh Blender and the .fbx round-trips with matching counts.
6. **Budget:** total ≤ 110,000 tris (basemesh ~37k as generated + hair ≤ 60k + eyes/teeth ≤ 10k); skin texture set ≤ 2048×2048 per map. Budget declared vs actual recorded in the manifest. **(Amended Dec 3:** the head is now FaceBuilder's topology, not MPFB's — if its high-poly topology breaks the total, use its mid-poly topology with a normal bake from the high-poly fit; the ≤110k cap and the texture cap do not move.)
7. **Clip family:** all 11 slots rendered; every clip's first and last frame is the identical rest frame (frame-diff at noise level, measured and reported per clip); rest loop is breathing + blink only (no mouth motion at rest — the "mouth breathing" complaint is a named failure mode); clip dimensions/fps/codec match or exceed the incumbent clips as read from disk.
8. **G-L4 (Darek):** Darek's eyes-on verdict on the front, profile, three-quarter, and in-window composite renders. PASS ships; anything else is rework with his notes as the spec.

## Out of scope / boundaries
- No site changes: `assets/android-hero.js`, the player, index.html, and the current clip files are untouched by this task. Integration of `clips/` into the player is a follow-on lane after G-L4 passes.
- No new video or image generation of Darek (the generative route is what this task replaces).
- No purchases, no subscriptions, no new accounts — **except the single FaceBuilder subscription in the amendment section, which requires Darek's explicit approval before purchase (L4).** No Monofonto-style license questions arise here.
- Google Photos access is read-only and limited to his own face cluster on his PC. No other albums, no other people's clusters.
- Do not touch the GI Go Home / Tech Demon character work or its files; the MPFB install and its fix scripts are shared infrastructure and may be read and reused, not modified in place (copy scripts into this build's folder if changes are needed).

## Tools allowed
- PC Claude route (Claude Code on the PC) driving Blender 5.2 + KeenTools FaceBuilder (head) + MPFB2 (bust) headless scripts; RealityScan on the PC for the optional Phase 0b cross-check only; PC runner for file transfer and status.
- Blender MCP on the VM for inspection renders of delivered files only (VM does not build).
- Angelo (retopo) if a mesh needs retopology for budget; logged in the manifest if used.
- Tools explicitly denied: any generative image/video model for the likeness; any face-swap or photo-to-3D one-click service (this includes KeenTools' cloud photo-to-head API — only the local Blender add-on's manual pin fit is allowed); Tripo/Meshy/Hunyuan-class AI mesh generators (standing modeling rule); the live browser for anything except the Google Photos pull on the PC, which happens in Darek's own signed-in session.

## Execution limits
- Max retries / pivot point: a gate gets **2 attempts**; a second failure stops the phase, the builder writes the diagnosis (mechanism, from the overlay/metrics) into the phase log, and the approach changes or escalates. No third attempt on the same approach (standing diagnose-before-retry rule; gated protocol failure handling).
- Timeout / heartbeat: each phase is a bounded PC task with a checkpoint file per phase (`hero-3d/phase-<n>-log.md` updated as it runs); a phase with no checkpoint update is treated as stalled, not running.
- Token / cost budget: **$19.99 maximum spend** (one month of FaceBuilder Freelancer, only if the free 15-day trial does not cover the fit; purchase gated on Darek's approval). PC time is the rest of the budget: phases are sized to single PC sessions; the Phase 5 render batch is the only overnight-class step and is dispatched as its own bounded task.
- Concurrency: one builder at a time on the PC (serialized through the PC lock); grading runs on the VM in parallel with nothing PC-bound.
- Stop condition: any zero-tolerance checklist item appearing in a render, any unconfirmable reference image entering the set, any spend requirement, or G-L4 rejection without a rework path Darek states.

## Failure path
- Retry: within a phase, per the 2-attempt gate rule, after a written diagnosis.
- Rollback: the site is never touched, so there is nothing live to roll back. Failed phases leave their renders and logs on disk as evidence; versioned filenames, never overwrites.
- Escalate to Darek in chat: a gate's second failure (with the overlay numbers), the Google Photos sign-in being unavailable when Phase 0 runs, any spend or license question, and G-L4 itself.

## Build phases (PC Claude route; each ends at its gate, no phase starts before the previous gate passes)
- **Phase 0 — Reference assembly.** Tier 0 core set + Tier 1 copied in (already on disk; no waiting on anyone). Optional Tier 2 pull on the PC (read-only, his signed-in Photos; selection criteria + confirmation bar above) for supplementary angles/expressions, run only if the session is live. Evidence: `REFSET.md` + a contact sheet of the final set. Scale calibration: no measured dimension of Darek exists in the set, so head height is class-typical (~24 cm) and logged `inferred` per the protocol; if Darek supplies a measurement it replaces the inference at any open gate.
- **Phase 0b (optional, non-blocking) — Photogrammetry cross-check.** If Darek shoots the orbit capture (spec in the amendment section), reconstruct it in RealityScan on the PC, clean and scale-align the result, and file it as `hero-3d/crosscheck-scan.obj` + a capture log. The grader uses it at G-L1/G-L2 as independent geometry truth (face region only; hair masked out — photogrammetry cannot capture hair). If the capture never happens, the gates grade against photos alone, exactly as originally specced. This phase never blocks Phase 1.
- **Phase 1 — FaceBuilder fit (amended; was MPFB parametric fit).** Install FaceBuilder (amendment section), load the Tier 0 views (+ Tier 1 ¾ views), auto-align, then pin-fit the head geometry against front + both profiles; generate the blended photo texture. In parallel, generate the MPFB2 bust at his proportions and fit its neck to the head. Evidence: Phase 1 render set (clay + silhouette, fixed views) + the FaceBuilder project file. Gate: G-L1.
- **Phase 2 — Forms, sculpt, eyes.** Sculpt refinement of the FaceBuilder head against overlays (its topology, not MPFB's — amended); verify/repair its eye geometry and set iris color from the Tier 0/Tier 1 samples; teeth/inner mouth only as far as the laugh clip requires. (On the MPFB fallback path only: eyeball meshes built from scratch, since MPFB ships none.) Evidence: Phase 2 render set + landmark table. Gate: G-L2.
- **Phase 3 — Finish: skin + hair.** Skin texture starts from FaceBuilder's projected/blended texture from the confirmed references (color-graded to the even-light Tier 0 primary front, never to the warm-cast secondary) and is authored out to a full PBR set (the known biggest realism lever from the Nov 27 proof); hair built to the curly silhouette and curl pattern of `1000008752_5_y7l4.jpg` (particle hair or sculpted/card hair — builder's choice, the gate is the silhouette, pattern, and color, not the technique). Evidence: Phase 3 beauty set + in-window composite. Gates: G-L3 + zero-tolerance checklist.
- **Phase 4 — Rig + animation.** Head/neck/shoulder rig with eye and jaw control; facial animation starts from FaceBuilder's 51 built-in FACS blendshapes (blink, gaze, jaw, laugh shapes are blendshape work, not from-scratch rigging — amended), corrected where the blendshapes fight the likeness; the 11 slot animations posed/keyed, every one opening and closing on the rest frame; rest = breath + blink, mouth still. Evidence: per-slot contact sheets + first/last frame-diff numbers.
- **Phase 5 — Render + deliver.** Cycles renders of all slots at hero framing on the PC, encode to player specs, validate pass (criterion 5), manifest written, deliverables copied to `~/workspace/darekanderson-site/hero-3d/`. Gate: G-L4 (Darek), arranged by Muse in chat with the four named renders.

## Evidence required for completion
- Files on disk: every artifact under Outputs, in `~/workspace/darekanderson-site/hero-3d/`.
- Gate record: per-gate PASS/FAIL with the IoU numbers, landmark table, validate output, and render paths, in the manifest.
- Live check: none (no site change in this task). The follow-on integration lane carries its own live verification.

## Evaluation (filled by a different agent than the builder)
- Evaluator: a Muse lane that did not build, grading from `renders/` + `MANIFEST.md` against criteria 1–7; Darek grades criterion 8.
- Criteria results: 1 PASS/FAIL + evidence, 2 ..., 3 ...
- Verdict: accept / rework / reject

## Amendment — Dec 3, 2026 tool research (FaceBuilder hybrid stack)

Source: `HERO_3D_TOOL_RESEARCH.md` in this repo (Darek's directive, Dec 3, 14:19 ET: "Research if that's the best tool we can use. I want the best stack so we could get really close results to actual me."). The research compared MPFB2 against KeenTools FaceBuilder, Reallusion CC5 + Headshot, MetaHuman (Mesh to MetaHuman), HumanGen3D, and photogrammetry (RealityScan/Meshroom/Polycam + Angelo retopo), scored on likeness ceiling from the actual reference set, rig/facial animation, hair, cost, license, PC fit, and pipeline fit.

**Verdict:** MPFB2 alone is not the best stack. The head is built with **KeenTools FaceBuilder for Blender** (photo pin-fit + projected texture + 51 FACS blendshapes); **MPFB2** supplies the bust and is the fallback front end; **hair** is authored in Blender as before; **RealityScan** photogrammetry is an optional grading cross-check only. Runners-up: MetaHuman (best rig/hair, wrong pipeline — a back end that still needs a mesh, and it re-platforms rendering to Unreal) and photogrammetry alone (best raw geometry, worst downstream: no hair, no rig, baked-light texture).

**Forced changes (complete list — anything not listed here is unchanged):**
1. Tooling section rewritten (above): FaceBuilder owns the head; MPFB2 owns the bust + fallback; RealityScan added as cross-check tool.
2. Spend: $0 → **$19.99 max**, gated on Darek's explicit approval before purchase (L4). All other $0 statements in this spec are superseded by this line where they conflict.
3. Phase 1 is now the FaceBuilder fit (was: MPFB parametric fit). New optional Phase 0b (photogrammetry cross-check) added; it never blocks Phase 1.
4. Phase 4 facial animation starts from FaceBuilder's 51 FACS blendshapes (was: facial control authored from scratch). Head/neck/shoulder rigging unchanged.
5. Criterion 6 note: FaceBuilder high-poly head may need its mid-poly topology + normal bake to hold the ≤110k total. The cap itself is unchanged.
6. Tools denied now names KeenTools' cloud photo-to-head API and the Tripo/Meshy/Hunyuan class explicitly. Only the local FaceBuilder add-on's manual pin fit is an allowed tool.
7. Unchanged, explicitly: reference tiers, exclusions, and the confirmation bar; gates G-L1–G-L4 and every threshold; the zero-tolerance checklist; delivery format (11 Cycles-rendered clips into the existing player); phase/gate discipline (2 attempts, then diagnosis/escalation).

**Acquisition steps (Phase 1, PC, in order):**
1. Download KeenTools FaceBuilder for Blender from keentools.io (official) and install the Blender pack on the PC's Blender 5.2. Start the **15-day free trial** (full-featured) — no purchase, no approval needed.
2. Run the fit inside the trial. If the trial will expire before the fit + texture pass is graded at G-L1, stop and get Darek's approval to buy **one month of FaceBuilder Freelancer (node-locked, $19.99/mo)**; cancel immediately after purchase so it cannot renew past the month the build needs. Do NOT buy the annual plan ($95.94 first year on sale / $191.88 list) — the build needs weeks, not a year.
3. Record the license state (trial dates / subscription month) in `hero-3d/phase-1-log.md`. All FaceBuilder output belongs to Darek per KeenTools' terms; the subscription expiring after delivery does not encumber the delivered mesh, renders, or clips.

**New capture Darek must shoot (optional — Phase 0b only; the build never waits on it):**
- Orbit set for photogrammetry: a helper walks a slow full circle around his head with the OnePlus at highest resolution, ~80 photos in three arcs (eye level, ~30° above, ~30° below), head still, neutral expression, mouth closed, even diffuse light all around (no one-sided window light), plain background, hair as-is.
- Plus, if convenient, two eye-level stills: ¾ left and ¾ right — these also complete FaceBuilder's preferred view set and are useful even if the scan never happens.
