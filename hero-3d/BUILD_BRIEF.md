# BUILD BRIEF — Hero 3D Darek (for the PC Claude builder)

You are the builder. Muse (VM side) is the spec author and grader; Darek is the final gate. The governing documents are `HERO_3D_SPEC.md` and `HERO_3D_TOOL_RESEARCH.md` (copies in this folder). This brief is the execution contract; where it and the spec conflict, the spec wins except on money: the rule below overrides the spec's amendment.

## HARD RULE — FULLY FREE, $0, NO EXCEPTIONS (Darek, Dec 3, 14:23 ET)

- Total spend for this build is **$0**. The spec amendment's $19.99 FaceBuilder subscription is **rescinded**. Paying is not an option at any point, for anything.
- FaceBuilder runs on its **15-day free trial only**. No purchase, no card on file, no subscription. If any flow asks for payment details, stop that flow and log it.
- If a trial signup asks for an email/account, create the free trial account only if it requires no payment instrument; if it requires a card to start the trial, STOP and escalate in your phase log (the MPFB2 fallback path then governs).
- KeenTools **cloud API is denied**. Local Blender add-on, manual pin fit only.
- No other purchases, subscriptions, or paid assets. Any other download must be free and official.

## FRONT-LOAD RULE — the trial clock is the scarcest resource

All FaceBuilder-dependent work happens FIRST, before any non-FaceBuilder phase work beyond Phase 0:

1. Install FaceBuilder, start the trial, record trial start/end timestamps in `phase-1-log.md` the moment the trial activates.
2. Complete the Phase 1 pin fit.
3. **Export early, export redundantly, before touching anything else:** the fitted head mesh (high-poly AND mid-poly), the blended skin texture set, the FaceBuilder project file, and the full 51-shape FACS blendshape set, each saved into `out\exports\` in at least two formats where the tool allows (.blend + .fbx/.obj). The deliverables must never depend on the trial staying alive.
4. Only after those exports are on disk and verified (re-open the exported .blend in a fresh Blender and confirm geometry + blendshapes are present) do you proceed to later phases.

If the trial lapses mid-build or the fit fails G-L1 twice inside it, fall back to the **MPFB2-only face path** (spec's original Phase 1) under the SAME gates. If the fallback also fails a gate twice, stop and write the diagnosis; do not attempt a third run at the same approach.

## WORKING DIRECTORY + CHECKPOINTS (how Muse monitors and grades you)

- Build root on this PC: `C:\Users\darek\hero-3d-build\` — `refs\` (identity photos, read-only), `docs\` (spec + research + this brief), `work\` (your Blender files/scripts), `out\` (exports, renders, clips), `logs\`.
- After EVERY meaningful step, append to the current phase log `logs\phase-<n>-log.md` and update `logs\status.txt` with one line: `phase=<n> step=<short name> utc=<ISO time> state=<running|gate-ready|blocked> note=<one line>`.
- A phase that reaches its gate sets `state=gate-ready` in status.txt and stops for grading. Do NOT start the next phase until the phase log shows a `GATE <id> PASS` line written by the grader (Muse writes it into the log via the link), except: Phase 0 needs no gate to proceed to Phase 1, and the Phase 1 export step (above) never waits on anything.

## REFERENCES

`refs\` holds exactly the identity set (see `docs\REFSET.md` for the annotated list). Tier 0 (the five `10000087*` photos) outranks everything. The warm-cast front `1000008751_8_wd5w.jpg` is NEVER a skin-tone sampling source. The excluded files listed in the spec (jacket photos, placeholder, wide2) are not on this machine and must never be fetched or used. Tier 2 (Google Photos pull) is optional and supplementary: only if Darek's signed-in session is already live in Chrome; read-only; selection criteria + confirmation bar are in the spec. If the session is not live, skip it and log the gap — never wait on it.

## PHASES (summary; the spec's phase text governs)

- **Phase 0 — Reference assembly.** Verify every refs\ file opens and matches REFSET.md; build the contact sheet into `out\`; write `out\REFSET-PC.md` confirming the set. Head height ~24 cm, logged `inferred`.
- **Phase 1 — FaceBuilder fit + MPFB2 bust (FRONT-LOADED, see above).** Fit head to Tier 0 front + both profiles (+ Tier 1 three-quarters). Generate the MPFB2 bust in parallel and fit its neck to the head. Evidence: Phase 1 render set (clay + silhouette at front / right profile / left profile / three-quarter, fixed camera rig — build the rig once and reuse it for every phase) into `out\renders\phase1\`. Gate G-L1.
- **Phase 2 — Forms, sculpt, eyes.** Sculpt refinement on FaceBuilder topology; eyes verified/repaired, iris color sampled from Tier 1 108/110. Evidence: render set + landmark table in the phase log. Gate G-L2.
- **Phase 3 — Finish: skin + hair.** Skin PBR set graded to the even-light Tier 0 front only. Hair authored to the curl silhouette/pattern of `1000008752_5_y7l4.jpg` — curly volume is identity; do not straighten, thin, or stylize it. Evidence: beauty set + in-window composite (hero framing) into `out\renders\phase3\`. Gates G-L3 + zero-tolerance checklist.
- **Phase 4 — Rig + animation.** Head/neck/shoulder rig; facial work starts from the exported FACS set. Pose/key the 11 slots: rest, look-down, look-left, look-right, look-up, poke-left, poke-right, poke-nose, poke-top, reach-poke, laugh. Every clip opens AND closes on the identical rest frame. Rest = breath + blink only; **any mouth motion at rest is a named failure**. Evidence: per-slot contact sheets + first/last frame-diff numbers in the phase log.
- **Phase 5 — Render + deliver.** Cycles renders of all 11 slots at hero framing on the RTX 4070; encode to the incumbent clips' specs (read them from the brief's docs or ask via the phase log — do not guess); mechanical validate (spec criterion 5); write `out\MANIFEST.md` per spec. Then STOP. Nothing goes on the website. G-L4 is Darek's eyes-on verdict, arranged by Muse in chat.

## GRADING BASIS — ALL CONFIRMED PHOTOS (Darek, Dec 3, 14:28 ET)

Grading scores every render against **every confirmed photo of Darek at the nearest matching angle**, not one reference per view. Consequences for you: (1) the Tier 2 Google Photos pull is no longer just supplementary angles for the build — confirmed pulls also join the **grading set**: copy every confirmed pull into `out\grading-photos\` with its confirmation-log entry (filename, angle bucket, why confirmed). (2) If you find further photos of Darek in the transferred set's sources, they enter only after verification against the Tier 0/Tier 1 selfies, logged the same way. (3) Gate scores are the **median** across each angle's references, with best/worst reported — build to the median, not to the single most flattering photo. Full rules in `docs\GATES.md`.

## GATES (graded by Muse from your renders on disk; you never grade yourself)

- G-L1: silhouette IoU ≥ 0.85 front + both profiles; bbox W/H within 5%.
- G-L2: IoU ≥ 0.90 all three views; landmark errors ≤ 2% of head height; eyes present, color sampled.
- G-L3: hair silhouette IoU ≥ 0.88; skin within the range sampled from the even-light front; graded at hero eye level in the composite.
- Zero-tolerance (any one = build fails): temple ring, LED, anything drawn/painted on the face, accessories not in the references, invented branding/costume, straightened hair, rest posture other than head straight / shoulders level.
- Budget: ≤ 110,000 tris total; skin maps ≤ 2048×2048. If the FaceBuilder high-poly breaks the cap, use its mid-poly + normal bake from the high-poly fit. The cap does not move.
- Two attempts per gate. Second failure: stop the phase, write the diagnosis (mechanism, from the overlay numbers) into the phase log, set status `blocked`. No third attempt on the same approach.

## HYGIENE (standing PC rules)

- Run on the laptop panel only; Darek's main display and his own windows are his — never touch them.
- One builder at a time: if SolidWorks or another agent's session is active on this PC, do file prep only and wait; never kill another session's processes.
- Close every window/process you open when a session ends. Leave `logs\status.txt` current at all times — if you are stopped, that file is how anyone knows where the build stands.

## ESCALATE (write it in the phase log + status.txt, then stop that thread)

Trial flow demanding payment details; a gate's second failure; any zero-tolerance item appearing in a render; any spend or license question of any kind; Google Photos session not live (log + skip, not a blocker).
