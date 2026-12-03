# GATES — Hero 3D build evaluator checklist

Grader: a Muse lane that did not build. Builder: PC Claude. Final gate G-L4: Darek. Source: `HERO_3D_SPEC.md` criteria 1–8 as amended, plus Darek's fully-free rule (Dec 3, 14:23 ET) which supersedes the spec's $19.99 amendment line.

## Grading basis — ALL confirmed photos (Darek, Dec 3, 14:28 ET: "grade against all photos available")

- Every gate render is scored against **every confirmed photo of Darek at the nearest matching angle**, never a single reference: front renders against all confirmed fronts, right-profile renders against all confirmed right profiles, and so on (front / right profile / left profile / three-quarter / in-window composite buckets).
- The confirmed set = Tier 0 (5) + Tier 1 (7) named in REFSET.md + the repo hero bases (`android-base-real.webp` front overlay; `android-darek-straight.jpg` posture/framing) + **the Google Photos face-cluster pull, promoted from supplementary to a grading-set source** (read-only, his signed-in PC session; builder files confirmed pulls under `out\grading-photos\` with the confirmation log) + any further `~/workspace/user/files/` images that pass the confirmation bar.
- **Confirmation bar unchanged:** every found or pulled image is verified against the confirmed selfies before entering the set, with the verdict logged. Excluded by name, always: jacket photos `*_115_*`–`*_122_*`, `~/workspace/profile-images/user-profile-reference.jpg`, the drifted `android-neutral-wide2.jpg`, and any AI-generated image.
- **Scoring rule:** each gate's score at each angle is the **median** IoU across that angle's confirmed references. Best and worst reference scores are reported alongside the median (the spread). One flattering photo cannot carry a pass: if the worst reference at an angle falls more than 0.05 below the gate threshold while the median passes, the gate is flagged ESCALATED in the grade record for Darek's G-L4 review rather than passed silently.
- The build report carries the **grading-set census**: total photos, by source (Tier 0 / Tier 1 / repo / user-files sweep / Google Photos), by angle bucket, and the count of candidates rejected at the confirmation bar.

## Money gate (checked first, checked always)

- [ ] Total spend = $0. No purchase, no subscription, no card on file anywhere in the flow.
- [ ] FaceBuilder ran on the 15-day free trial only; trial start/end timestamps recorded in `phase-1-log.md`.
- [ ] Trial-day usage at delivery recorded in HERO_3D_BUILD_REPORT.md.
- [ ] KeenTools cloud API never used (local add-on, manual pin fit only) — builder's phase log states this.

## Trial front-load check

- [ ] Phase 1 exports exist in `out\exports\` BEFORE any post-Phase-1 work: fitted head mesh (high-poly + mid-poly), blended skin texture set, FaceBuilder project file, full FACS blendshape set (51 shapes), in .blend + at least one interchange format.
- [ ] Exported .blend re-opens clean in a fresh Blender with geometry + blendshapes present (grader spot-check or builder's logged verification).

## G-L1 (fit) — Phase 1 render set

- [ ] Silhouette IoU ≥ 0.85 front vs `1000008748_4_k9f6.jpg` (cross-check `android-base-real.webp`)
- [ ] Silhouette IoU ≥ 0.85 right profile vs `1000008750_6_sgv4.jpg`
- [ ] Silhouette IoU ≥ 0.85 left profile vs `1000008749_7_uvhc.jpg`
- [ ] Bounding-box W/H within 5% of reference, all three views

## G-L2 (forms + eyes) — Phase 2 render set + landmark table

- [ ] Silhouette IoU ≥ 0.90 front and both profiles (111/114 as secondary profile checks)
- [ ] Landmark errors ≤ 2% of head height: eye line + spacing, nose width + length, mouth width, ear span + position
- [ ] Eyeball geometry present; iris color matches samples from 108/110

## G-L3 (finish) — Phase 3 beauty set + in-window composite

- [ ] Hair silhouette IoU ≥ 0.88 front and profile vs `1000008752_5_y7l4.jpg` curl mass/hairline
- [ ] Hair color within range sampled from Tier 0/Tier 1
- [ ] Skin tone within range sampled from the even-light Tier 0 primary front only (warm-cast 1000008751_8 excluded from sampling)
- [ ] Graded at hero eye level in the in-window composite, not orbit renders

## Zero-tolerance checklist (any one item = FAIL, no appeal to numeric passes)

- [ ] No temple ring, no LED, nothing drawn/painted/engraved on the face
- [ ] No accessories not present in the references
- [ ] No invented branding or costume elements
- [ ] Hair not straightened (curl pattern intact)
- [ ] Rest posture = head straight / shoulders level per `android-darek-straight.jpg`

## Validate (mechanical)

- [ ] Non-manifold edges = 0; zero-area faces = 0; normals consistent; scale/rotation applied
- [ ] UVs in 0–1, ≥ 75% utilisation; ≤ 4 bone influences per vertex
- [ ] .blend loads clean in fresh Blender; .fbx round-trips with matching counts

## Budget

- [ ] Total ≤ 110,000 tris (head + hair + eyes/teeth + bust), declared vs actual in MANIFEST.md
- [ ] Skin maps ≤ 2048×2048 each

## Clip family

- [ ] All 11 slots rendered: rest, look-down, look-left, look-right, look-up, poke-left, poke-right, poke-nose, poke-top, reach-poke, laugh
- [ ] Every clip's first and last frame = identical rest frame (frame-diff at noise level, measured per clip)
- [ ] Rest loop: breathing + blink only. **Mouth motion at rest = FAIL**
- [ ] Clip dimensions/fps/codec match or exceed incumbent clips

## Gate discipline

- [ ] Two attempts per gate max; a second failure has a written diagnosis in the phase log (mechanism, from the numbers), not a third attempt
- [ ] Fallback (MPFB2-only face) invoked only after FaceBuilder fails G-L1 twice or the trial lapses; fallback graded under these same gates

## G-L4 (Darek)

- [ ] Darek's eyes-on verdict on front / profile / three-quarter / in-window composite renders
- [ ] Nothing integrates into the site before G-L4 PASS; integration is a separate follow-on lane
