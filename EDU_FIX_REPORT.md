# EDU FIX REPORT — UNCC attendance years corrected (2026-12-05)

Darek's stated timeline (Dec 5): freshman + sophomore years at UNCC (first semester regular Mechanical Engineering, then Mechanical Engineering Technology); junior year at CPCC (Fall 2026 Mechanical Engineering Technology; Spring 2027 in the AI program A25710). The site said UNCC was "previously attended 2024 to 2025" (one year) in two places. Both now read 2024 to 2026 (two years). Every other word byte-identical.

## Changes (2)

### 1. resume.html (line 121, UNCC entry, `.job-dates`)
- Before: `Mechanical Engineering Technology · previously attended 2024 to 2025 (started in Mechanical Engineering)`
- After: `Mechanical Engineering Technology · previously attended 2024 to 2026 (started in Mechanical Engineering)`

### 2. story.html (line 212, UNC Charlotte timeline entry, `.keep-line`)
- Before: `University of North Carolina at Charlotte &middot; Mechanical Engineering Technology &middot; previously attended 2024 to 2025 (started in Mechanical Engineering)`
- After: `University of North Carolina at Charlotte &middot; Mechanical Engineering Technology &middot; previously attended 2024 to 2026 (started in Mechanical Engineering)`

Diff total: 2 files, 2 lines, one word each. Zero remaining `2024 to 2025` strings anywhere in the tree after the fix.

## Site-wide sweep (no other changes)

Grepped all pages for UNCC / UNC Charlotte / CPCC / program / year-range statements. Everything else already matches Darek's stated timeline and was left byte-identical:
- resume.html CPCC line: "Mechanical Engineering Technology through Fall 2026. Program change into the Artificial Intelligence Technology associate program (A25710) submitted Nov 6, 2026; registered for Spring 2027 in the new program, tuition paid." — matches; untouched. The A25710 catalog name was NOT renamed (his "applied AI engineering" is a description).
- story.html UNC Charlotte narrative ("I started in Mechanical Engineering, switched to Mechanical Engineering Technology at UNC Charlotte…") — no years stated; matches; untouched.
- story.html CPCC keep-line (A25710, Nov 6 2026, Spring 2027, tuition paid) — matches; untouched.
- notes.html program-switch mention (MET → AI Technology at CPCC) — matches; untouched.
- Remaining "Charlotte" hits are geographic (Charlotte area / Charlotte, NC job locations), not education claims.

## Ship record
- Branch `edu-fix` off origin/main; fix commit + this report merged to main and pushed (see git log; authored darek225).
- Live verification: production resume.html and story.html fetched via Python requests and confirmed serving "previously attended 2024 to 2026" with no "2024 to 2025" remaining (filled in below if a re-trigger was needed).

## Live verification result
- PASS. Production `https://www.darekanderson.me/resume.html` and `https://www.darekanderson.me/story.html` fetched via Python requests: both serve "previously attended 2024 to 2026" and neither contains "2024 to 2025". The deploy lagged ~3.5 minutes (7 stale polls, fixed on poll 8); no empty re-trigger commit was needed.
- Ship record: fix `23c3107`, report `c0c6553`, merged to main (origin/main at `c0c6553` after the merge push, ls-remote confirmed); this addendum follows on the same path.
