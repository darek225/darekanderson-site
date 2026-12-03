# HERO MEMORY REPORT — the android remembers you + the Pip-Boy logs your session

Branch `hero-memory` (worktree `heromemory`). Direction: Darek-approved
overnight edit, Dec 3 01:36 ET — two of the five proposed deepening
edits: (1) return-visit memory in the home hero, (2) a real session
log in the Fallout band's Pip-Boy DATA tab.

**Outcome: shipped and live-verified.** Production serves all five
touched files byte-identical to the merged tree (hashes in §6).

## 1. Return-visit memory — mechanics (`assets/android-hero.js`)

A localStorage record, key **`ah-visits`**, value JSON `{n, last}`:

- `n` = home-page visits, this load included; `last` = this visit's
  date (ISO, day precision). Nothing else is stored.
- The record is resolved at the top of the player, beside
  `AMBIENT_MIN_MS` — deliberately above the init branch, the same
  placement trap that block already documents: `armAmbient()` runs
  during initial execution, so the flags must hold their values
  before it.
- **Return visit = `n >= 2`.** Any failure resolves to a first
  visit: no `localStorage`, a throw on access (blocked storage), a
  corrupt or shape-less record. A first visit is byte-for-byte the
  shipped player — same arms, same weights, same everything.
- Reduced-motion / data-saver: the record still counts the visit
  (a visit is a visit), but those branches never run the ambient
  scheduler, so the shift below simply never engages there. The
  photograph fallback is untouched.

### The first-cycle shift (return visits only, one-shot)

While the internal flag `memFirstCycle` stands — set at load on a
return visit, cleared by the first successful `fireAmbient` pick —
exactly two things change, both inside the existing scheduler:

| parameter | shipped | return-visit first cycle |
|---|---|---|
| ambient arm delay | `AMBIENT_MIN_MS + rand × (MAX−MIN)` = 75–150s | `AMBIENT_MIN_MS + rand × (MAX−MIN) × 0.25` = **75–93.75s** (lower quarter of the span) |
| pick weights | table weights (looks 3 each) | look-family entries × **`MEM_LOOK_BOOST = 4`** (look share ≈ 55% → ≈ 83%) |

- The look class is the shipped four (up / down / left / right);
  look-down sits in it at the boosted weight and reads as the nod.
  No clip files were touched; no new clips exist.
- Blocked re-arms during the first cycle (post-poke window,
  cooldown) draw the short end too — it is still the first cycle.
  After the first fire, every arm and every pick is the shipped
  formula for the rest of the session.
- **Nothing is displayed.** No counter, no copy, no UI surface. The
  only new outward artifact is a `memory()` reader on the existing
  `__androidTest` surface (test-only, like the rest of that object).

## 2. Pip-Boy DATA session log

### The trail writer (`assets/kit.js`, additive block, ~19 lines)

Loaded site-wide via the kit, as specified. On every page load it
appends one entry to sessionStorage key **`pip-trail`**:

```json
[{"p":"notes.html","t":1796278800000},{"p":"story.html","t":1796278860000}]
```

- Records **page path + timestamp only** — the kit's own `page`
  value (`index.html`, `work/work-*.html` form). No titles, no
  referrers, no identifiers, nothing else.
- **Privacy: the trail never leaves the browser.** It is written
  to and read from `sessionStorage` on the visitor's machine only;
  no request carries it; it dies with the tab session. Capped at
  the last 80 entries.
- Consecutive duplicates collapse at write (a reload is not a new
  visit). The whole block is wrapped in try/catch — a storage
  failure can never break a page; worst case the log is empty.

### The rendering (`index.html` + `assets/pipboy.js` + `pipboy.css`)

The DATA pane gains a **SESSION LOG** section under the DOOR LOG:
a `SESSION LOG` pane title in the band's own style, then the trail
rendered as rows of the form **`HH:MM — <page title>`** (visitor's
local time, zero-padded, matching the status-bar clock's voice).

- Titles are the pages' own `<title>` heads with the shared
  ": Darek Anderson" suffix dropped (`Field Notes`, `The
  Researcher`, `WildClash Arena`, …) via a `PAGE_TITLES` map in
  pipboy.js; a path with no title on record shows as itself.
- Rendering re-checks the trail when the DATA tab is activated, so
  the log is fresh when opened. Consecutive duplicates collapse
  again at render (defensive: trails written by anything else).
- **Empty state:** with no trail (storage blocked, or the trail
  cleared), the section shows the label **NO ENTRIES LOGGED** —
  a label in the band's vocabulary, no invented prose. With JS
  off, the band stacks as before and the section shows its heading
  + empty label; nothing is hidden that was visible before.
- The three doors' content and the STAT / ITEMS tabs are
  untouched; the session rows use their own class
  (`pip-session-row`), so the DOOR LOG's `.pip-entry` set is
  exactly the three door entries it always was.

## 3. Fences — kept

- No clip files touched; poke / reach behaviour byte-identical
  (harness2/harness3 poke, buffer, reach contracts pass unchanged).
- The ambient schedule's base contract is untouched:
  `AMBIENT_MIN_MS=75000`, `AMBIENT_MAX_MS=150000`, the shipped
  full-window draw is still the literal code path for every arm
  after the first cycle (and for all arms on first visits). The
  return-visit shift is a first-cycle modifier implemented inside
  `armAmbient` / `pickAmbient` / `fireAmbient`, as specified.
- Trail writer is additive in kit.js and fully guarded; it has
  zero visible effect on any page (the other overnight lanes'
  kit.js additions — Cmd+K among them — merged cleanly alongside).

## 4. Harness contracts — zero re-contracts needed

Baseline on the pristine tree: harness2 **242/0**, harness3
**41/0**, pipboy-smoke **33/33**. After this lane, on the merged
tree: **identical counts, zero re-contracts.**

- harness2's static check for the ambient arm expression
  (`AMBIENT_MIN_MS+Math.random()*(AMBIENT_MAX_MS-AMBIENT_MIN_MS)`)
  still matches verbatim — the first-cycle draw is a separate
  branch, the shipped expression is the other branch, untouched.
- The stub worlds have no `localStorage`, so both harnesses
  exercise the first-visit path end-to-end — which is the design:
  first visit = shipped player. The return-visit path is covered
  by the dedicated browser test (§5) instead of by bending the
  stub contracts.
- pipboy-smoke's "DATA log holds all 3 entries" counts
  `.pip-entry` — session rows are not `.pip-entry`, so the door
  log contract stands as written.

## 5. Tests — `heromemory-audit/memory-test.js`, 32/32 PASS

Real sandboxed Chromium, worktree served by Fetch interception,
run twice (feature tree and merged tree), 32/32 both times.

**Phase 1 — fresh profile (first visit):** `memory()` =
{visits:1, returning:false, firstCycle:false}; record written
{n:1, last:<today>}; init arm delay inside the full [75s,150s]
range; 3,000-pick look share 0.55 band (<0.70, >0.40); no page
exceptions.

**Phase 2 — same profile, visits 2–7 (return visits):** every load
reports returning with the first-cycle flag standing; the record
increments to n=7; **all six loads' arm delays land in
[75s, 93.75s]** (setTimeout wrapped before page scripts run —
the deterministic short-end proof); 3,000-pick look share while
the flag stands **>0.72** (measured ≈0.83); a real
`ambientNow()` fire consumes the flag; post-cycle look share is
back in the shipped band; no page exceptions.

**Phase 3 — fresh profile, the trail:** notes → story → home
writes three entries in order, keys exactly `{p, t}`, timestamps
non-decreasing; the DATA tab renders three rows
`HH:MM — Field Notes` / `— The Researcher` / `— Home`; the empty
label hides while entries exist; reloading home keeps three
entries (consecutive duplicate collapsed); clearing the trail and
re-opening DATA shows **NO ENTRIES LOGGED** with zero rows; no
page exceptions on any of the three pages.

**life-smoke: 12/13 — one pre-existing failure, A/B-proven.** The
Phase B check "rest: computed opacity 1" reads 0 in this sandbox.
The identical failure, same check, same counts, reproduces on the
**pristine origin/main tree** with this lane's changes stashed —
it is an environment artifact of the fallback-phase sampling, not
a regression from this lane (nothing here touches the still-life
stack, `setLife`, or the fallback path). Recorded, not hidden.

## 6. Ship record

- Feature commit `1ac4303` (authored darek225), merged forward
  three times over the night's landing stream (Cmd+K, basement,
  notes-restyle, SEO — auto-merges, no conflicts in this lane's
  files), final merge `8a5131c`, pushed `HEAD:main`.
- The push missed its Vercel deploy (the night's recurring
  pattern); empty re-trigger `1127b63` landed it.
- **Live verification (Python requests, first poll after the
  re-trigger): production byte-identical** — `assets/android-
  hero.js` sha256 `48e2fafb…`, `assets/kit.js` `91ce8cea…`,
  `assets/pipboy.js` `83f595fe…`, `assets/pipboy.css`
  `50deee14…`, `index.html` `7ca87700…`.
- Evidence on disk: `heromemory-audit/memory-test.js` (the test
  above), `pipboy-captures/04-data.png` (the DATA pane with the
  SESSION LOG section rendered).

## 7. What the visitor gets

Come back a second time and he notices you — sooner than usual,
and with a glance: within the first minute-and-a-half he looks
away and back, the way someone does when a familiar person walks
in. Nothing announces it; there is nothing to read. Then the
room settles to exactly the calm it always had. And if you wander
the site and open the Pip-Boy's DATA tab, the device has been
keeping the log a Pip-Boy should: where you have been this
session, in order, with the times — kept on your machine, in
your browser, nowhere else.
