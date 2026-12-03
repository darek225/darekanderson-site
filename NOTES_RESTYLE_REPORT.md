# NOTES RESTYLE — per-note template re-roll (Dec 3, 2026)

Darek-approved overnight edit (Dec 3, 01:36 ET): every Field Note can be
re-rolled through the 31-template registry, per note, reader's choice —
the archive as a toy, without touching a word. Shipped on branch
`notes-restyle`; files: `assets/notes-restyle.js` (new),
`assets/notes95.css` (control styles appended), `notes.html` (one script
tag), `notes-restyle-smoke.js` (new test). `assets/post-templates.js`
and the registry are byte-untouched — consumed as published.

## Control design

Each `article.note` card (37 on the index) gets a silver chrome bar
injected at the bottom of the card by JS:

- Readout: `TEMPLATE:` label + the card's current template name
  (registry display name, e.g. "Fallout Vault Panel"), kept in sync on
  every roll and after a global re-roll.
- Button: `RESTYLE`, the page's own Win95 bevel recipe (raised 2px
  bevel, inverted on `:active`, VT323, black on `#c0c0c0` = 11.5:1),
  dotted-rect focus (`outline-offset:-5px`, matching `.filter-btn`),
  44px min-height under 700px like the rest of the page's chrome. The
  button's aria-label names the note it restyles.
- The bar keeps the page's silver whatever template the card wears —
  it is the card's Win95 furniture, not part of the template's palette.
- A roll picks a random template from the registry **excluding the
  current one** (a roll always changes the card), and applies it with
  the same inline-style recipe `post-templates.js apply()` uses: CSS
  vars, texture background, font pairing, `data-applied-template`, and
  the `TEMPLATE: X // ORN` pt-tag line. One deliberate difference: the
  pt-tag's accent colour is refreshed too (apply() only sets it at
  creation, so after the global re-roll the tag kept the first
  template's colour; the per-note path does not inherit that quirk).
- The amiga-workbench specimen stays in the rotation like any other
  template. The adjacency rule remains a property of the site's
  default assignment only; a reader's rolls are free choice.

## Persistence and reset

- Choices persist per note in `localStorage` under
  `notes-restyle-v1` (`{noteId: templateId}`). On load, saved choices
  are applied on top of the default/session assignment, so a returning
  visitor finds their arrangement as they left it.
- `RESET TEMPLATES` (same bevel recipe, own class so it does not
  inherit the filter buttons' folder icon or tag-count badge) sits in
  the FILTER BY TAG group box. It clears the saved choices **and** the
  sessionStorage `pt-reroll` flag, then reloads — `post-templates.js`
  re-derives the published default assignment for every note.
- Interplay with the global RE-ROLL TEMPLATES button: unchanged and
  still session-only. While its shuffle is on screen it wins visually
  and the readouts re-sync to what is displayed; saved per-note choices
  re-assert on the next load.

## Per-note vs note-page behaviour, as built

There are no individual note pages. `notes.html` is the only page on
the site that loads `post-templates.js`, and every note lives there as
an index card (deep links are `#note-…` anchors). The control therefore
exists only on the index cards, and there is no second surface for a
choice to diverge from. The three HIGHLIGHTS teasers at the top get no
control: they are link summaries of notes that appear in full below,
and the full card carries the control.

## No-JS / visibility

Every element the feature owns is JS-injected, so with no JS the
control is simply absent and the notes render in their published
default templates, complete (proven in the smoke with all `.js`
requests blocked: 0 bars, 37/37 notes, text intact). Note content —
text, links, tags, dates — is byte-untouched; the only `notes.html`
change is the one script tag.

## Tests

`notes-restyle-smoke.js` — **16/16 ALL PASS**:

- 37/37 notes carry exactly one bar; every readout names the applied
  template; every button reads RESTYLE; RESET TEMPLATES is inside the
  FILTER BY TAG group box.
- Roll changes only the rolled card (neighbour byte-identical template),
  updates readout + pt-tag, and writes the choice to localStorage.
- A second roll changes the card again.
- The choice (and readout) persists across a full page reload.
- Reset clears storage and restores the default assignment for the
  rolled note and for all 37 notes (full applied-map equality).
- No-JS: control absent, notes complete.

Existing suites, all green:

- `story-gaps-smoke.js` — ALL CHECKS PASS.
- `notes95-probe.js` — PASS (its fixed 2.2s wait flaked once under
  parallel-lane load with a null start button; rerun produced the full
  expected probe output; the probe asserts nothing this lane touches).
- `clipv3/harness2.js` — **PASS 242 FAIL 0**.
- `clipv3/harness3.js` — **PASS 41 FAIL 0** on rerun. First run failed
  one hero ambient sampling check (`p2 null`, a clip-timing read on
  index.html — outside this diff); pristine origin/main scores 41/0 and
  the rerun in this worktree scores 41/0, i.e. the documented
  frame-starvation flake family, not a regression.

Visual check: capture of the first note wearing Fallout Vault Panel
shows the silver bar seated inside the card's dark chrome, readout
"TEMPLATE: Fallout Vault Panel", RESTYLE button right, clear of the
taskbar.

## Live verification

Feature commit on `notes-restyle`, merged forward three times over
parallel overnight lanes (SEO pass `0ffa4ac`, its report commit, the
basement/cmd-k merges) and pushed to main at `ddae2e4`. The first push
(`d62089a`) missed its Vercel deploy — production served the previous
build through ~7.5 minutes of polling (notes-restyle.js answered a
79-byte 404 body) — so an empty darek225 re-trigger commit (`a46f23e`)
went in with the next merge, per the standing pattern. After that push,
Python-requests polling confirmed production
`notes.html`, `assets/notes-restyle.js`, and `assets/notes95.css`
**sha256-identical to the shipped tree** (match on the 5th poll,
~2 minutes after the push).
