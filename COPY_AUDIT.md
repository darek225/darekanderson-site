# COPY_AUDIT.md — Writing Pass 1 (Dec 2, 2026)

Every page read in full: index, businesses, cds, news, notes (37 posts
skimmed at headline level, full text for the flagged ones), resume, search,
story, study, updates, and all 11 work case files.

Classes: (A) AI-sounding/phoned-in phrasing. (B) Factual gap or stale fact,
source cited. (C) Thin section needing fleshing out. (D) First-person /
pitch line: APPROVAL REQUIRED, never shipped by this pass.

Disposition key: SHIPPED = merged to main in this pass (safe half only).
PACK = proposal waits here for Darek's approval. NOTED = recorded, no text
proposed.

Baseline finding: the Dec 1 copy pass (REDESIGN_REPORT.md) already removed
most class A material. What remains is mostly staleness (B) and thin spots
(C), plus the first-person layer (D), which is largely his real words and
mostly needs no change.

---

## SHIPPED ITEMS

### B-1. Deal Snipers: site says paused; it went live Nov 28 — SHIPPED
- Location: work/deal-snipers.html (stamp, STATUS dd, RESULTS paragraph);
  index.html (work card badge + line).
- Current: "PIPELINE PAUSED" / "Paused since November 2026... its best
  candidate scored 75 against the 80 bar, so nothing has posted." Index:
  "Posting is paused at the Amazon wall; the scout still watches."
- Problem: superseded fact. The pipeline cut over to GitHub Actions live on
  2026-11-28 under the stricter gate (score 90+, 50% off), first live post
  to Telegram and Bluesky. Sources: ~/MEMORY.md line 100 (live-cycle every
  3h, DEALSNIPER_LIVE=true since the 2026-11-28 cutover);
  ALIGNMENT_SYNTHESIS.md ("Deal Snipers is now LIVE on GitHub Actions...
  the canonical gate is the stricter score 90-plus and 50 percent off");
  the site's own resume.html ("Deal Snipers — Live, automated... strict
  gate: score 90 or higher and at least 50% off").
- Shipped text (status labels): "LIVE, AUTOMATED".
- Shipped text (RESULTS, appended dated update, history kept): "Update,
  Nov 28, 2026: the pipeline is live again, on GitHub Actions, on the same
  3-hour cycle, under the stricter gate: a candidate posts only when it
  scores 90 or higher and is at least 50% off. The first live post went to
  Telegram and Bluesky. The VM timer and the watchdog stay off; the only
  open item is the X account's credentials."
- Shipped text (index card line): "A multi-agent system that hunts deep
  discounts, verifies them against price history, and posts the real ones.
  Live on GitHub Actions since Nov 28, 2026, under the 90-and-50 gate."

### B-2. Dowser: "verification is the active phase" is stale — SHIPPED
- Location: work/dowser.html, RESULTS (the Nov 17 update paragraph stands;
  a new dated update is appended after the RESULTS block).
- Problem: Dowser's jobs were ordered down on Nov 22, 2026 and stay down;
  on Nov 26 the dataset was backed up off the VM (232 of 232 files, about
  65.5 GB, sha256 manifest) with nothing deleted before verification.
  Sources: ALIGNMENT_SYNTHESIS.md (Dowser section); ~/MEMORY.md (Dowser
  backup record).
- Shipped text: "Update, Nov 26, 2026: Dowser's jobs are paused, by call,
  not by failure. The full dataset was backed up off the build machine to a
  private repository with a checksum manifest: 232 of 232 files, about
  65.5 GB, verified before anything comes off the machine. The 100 million
  target stands; the engine restarts when I say so." — LAST SENTENCE CUT
  before shipping (first-person decision phrasing). Shipped version ends at
  "...verified before anything comes off the machine. The target is still
  100 million."

### B-3. Continuous AI: RESULTS predates WS6/WS10 closures — SHIPPED
- Location: work/continuous-ai.html, RESULTS paragraph.
- Problem: page reports workstream 2 as the frontier. Since then WS6
  closed and WS10 closed with a pass; Layer 1 works except exact transform
  amounts; Layer 3's planning core passes; Layer 2 is still a hand-built
  tracker stand-in. Source: ALIGNMENT_SYNTHESIS.md (continuous-AI section,
  Dec 1 state).
- Shipped text (appended): "Update, Dec 1, 2026: two more workstreams have
  closed since the report above: WS6 is closed, and WS10 closed with a
  pass. Layer 1 works except on exact transform amounts. Layer 3's
  planning core passes. Layer 2 is still a hand-built tracker stand-in.
  Grading is still per run, against bars written before the build."

### C-1. updates.html: 8 of 10 rows have no status line — SHIPPED
- Location: updates.html rows for BOOKVERA, BACKSEAT, DOWSER, CONTINUOUS
  AI, MUSE PC, FRONTIER, NEVERRETEACH (7 rows; ANDOLA is a business and
  not listed here).
- Problem: the page promises "Software projects and what they are doing";
  most rows are just a link. Each line below is copied from that project's
  own case file facts (status + one verifiable fact), neutral register.
- Shipped lines:
  - BOOKVERA: "In development. Bookkeeping plugin for QuickBooks Online;
    the Intuit app review has not passed yet."
  - BACKSEAT: "Live, open source. Phone-to-PC bridge for coding agents,
    at v0.9.14."
  - DOWSER: "In development. 10,231,786 prospects census-certified;
    jobs paused since Nov 2026."
  - CONTINUOUS AI: "In development. Native continuous AI; first real
    task is driving a PC screen."
  - MUSE PC: "Live. Desktop link between Muse and his PC, in daily
    use since Nov 19, 2026."
  - FRONTIER: "In development. Browser strategy game rebuilt from an
    OpenFront fork; playable on his PC, not public yet."
  - NEVERRETEACH: "Live, open source. Memory wiki for AI coding agents,
    public since Oct 21, 2026."

---

## APPROVAL PACK (not shipped)

### D-1. "found empirically" ×4 — APPROVAL REQUIRED
- Locations: index.html (Study band gloss + Door III), study.html (Essays
  gloss), story.html (From The Study gloss).
- Current: "what AI is actually good for, found empirically" (×3 variants)
  and Door III: "what's actually working with AI, found empirically, no
  hype."
- Problem: the voice skill names this exact phrase as an invented-voice
  tell, and it repeats four times, which is the stock-phrase pattern.
- Proposal: cut the phrase in the three gloss lines (the sentences stand
  without it: "Longer writing on the ideas in The Hypothesis: what AI is
  actually good for."). Door III is pitch copy; if Darek wants a closer
  there, it needs his words. No replacement invented here.

### D-2. Hero metadata still carries the killed tagline — APPROVAL REQUIRED
- Location: index.html <title> and og:title.
- Current: "Darek Anderson: I turn ideas into things that exist."
- Problem: Darek killed this line as the hero tagline on Dec 1 ("very
  corny"). It still ships in page metadata. Already an open item from
  Dec 1; restated here so the pack is complete.
- Proposal: his call. Options he can pick from: plain "Darek Anderson",
  or a line from his supplied tagline list. Nothing proposed as his voice.

### D-3. Door I / Door II / Door III (index.html) — APPROVAL REQUIRED
- Class: first-person pitch, the strongest claims on the home page
  ("Why back me: I run a real business with real revenue...").
- Audit verdict: the text is largely his register (concrete, verifiable,
  "I'm going to build either way, with my own businesses"). No rewrite
  proposed. Two flags only: the "found empirically" instance (D-1), and
  Door II's "someone who thinks in webs" (metaphor, uncharacteristic;
  his call to keep or cut).

### D-4. story.html closing thesis paragraph — APPROVAL REQUIRED
- Current: "The thread through all of it: having the capability to design
  and build any system or solution with simply a thought is the largest
  advancement in human productivity... I believe advancement never truly
  regresses once an idea is brought into the world."
- Class: first-person belief. The Dec 1 pass flagged the same class on
  this page and left it. It reads as his thesis in his words; listed so
  he can confirm it is his wording and not a paraphrase that drifted.

### D-5. Case-file ledes (continuous-ai, muse-pc, frontier) — NOTED
- These openers are his own essay-style dictation ("Why retrofit an
  inherently flawed system when software and hardware are capable of
  running a continuous model?"). Reviewed, left verbatim, per the Dec 1
  pass's identical call. No action proposed.

### A-1. Andola BUILT: filler sentence — PACK (deletion needs approval)
- Location: work/andola.html, BUILT.
- Current: "AI tools help automate and run the business better."
- Problem: vague filler, and the next sentence already says the concrete
  version ("Making invoice templates was one of my first real uses of AI
  for Andola."). Proposal: delete the filler sentence. Deleting copy from
  his page is his approval, so it waits here.

### B-4. Businesses page: estate-sale LLC missing — PACK
- Location: businesses.html ("The operating businesses").
- Gap: Carolina Heirloom Estate Sales LLC (Darek, Carter, Aaron;
  Matthews/Charlotte; planning stage, name leaning not locked) has no
  entry. Source: ~/memory/groups/estate-sale-partners.md.
- Why packed, not shipped: the company name is not locked and the venture
  is planning-stage; listing it publicly is his call.
- Proposed entry (neutral, ready when he says go): "Carolina Heirloom
  Estate Sales — An estate-sale company in the Matthews and Charlotte
  area, co-founded with Carter and Aaron. In formation."

### B-5. Resume-only projects have no case files — PACK (see backlog)
- LongRun Bench, Offsides+, and SubBoard appear on resume.html with real
  stats (SubBoard: release build verified Nov 23, 2026, 1,111 tests;
  Muse PC hardening Nov 30, 2026, 138 checks) but have no work pages and
  no home work cards. The home counter says 11 case files / 10 software
  systems; adding pages changes those numbers. Backlog items CB-7/CB-8;
  his call on scope.

### C-2. cds.html copy predates the current page — PACK
- Location: cds.html intro and rack text.
- Current: "Drag a shiny disc out of the crate..." / "Six albums in the
  crate."
- Problem: the 3D round-2 lane replaced the crate with a rack and the
  Spotify lane is expanding the collection well past six albums. Copy
  will be stale the day those lanes land. Packed because two lanes are
  actively editing this page; rewriting it here would collide. Proposed
  direction (for the owning lane or a follow-up): describe the room and
  the rack, drop the album count from prose entirely (counts belong in
  the data, not the copy).

### C-3. study.html LATEST: "Nothing posted yet" — NOTED
- The essay slot is empty by design until Darek supplies his own words
  (standing blocked item). No filler proposed. The backlog (CB-5) lists
  essay material that exists in his notes and book drafts.

### C-4. news.html is an index, not a page — NOTED
- news.html contains only section links (117 words). That matches its
  role in the SECTION 1/2/3 split. No change proposed; flagged so the
  thinness is a decision on record, not an oversight.

### B-6. WildClash numbers are dated Nov 16 — NOTED
- work/wildclash.html RESULTS are honestly dated ("Nov 16, 2026
  review"), so nothing is false. A refresh needs a current verified
  pull (subscribers/views/bank), which is the WildClash workstream's
  data, not this pass's. Backlog item CB-9.

### A-2. Remaining AI-phrase scan — clean
- Full-text scan for the kill list (leverage, unlock, seamless, robust,
  cutting-edge, game-changer, supercharge, revolutionize, ecosystem) and
  for corporate-tail patterns across all pages after the Dec 1 pass:
  no hits outside the items above. The notes (Field Notes) are his field
  logs and were not rewritten; two posts carry first-person thesis lines
  that are his to keep (they are signed, dated posts, not page copy).

## Counts
- Class A: 2 items (1 packed deletion, 1 clean-scan result).
- Class B: 6 items (3 shipped, 3 packed/noted).
- Class C: 4 items (1 shipped, 3 packed/noted).
- Class D: 5 items (all approval-required or noted; none shipped).
