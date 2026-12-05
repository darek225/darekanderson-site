# HOW I WORK framing fix — report

Date: 2026-12-05. Branch: `how-i-work`, off origin/main `0299a2c`.
Trigger: Darek's correction (Dec 5): the site framed his work as AI-only. His words: AI "is just one way, it's a tool that I use, but I work physically too."

Method: read `local_his_voice_copy` skill, then grepped and read every spot that describes HOW he works (home meta/hero/doors, story.html, resume.html, plus news/businesses/updates/contact/study ledes). Two fix types per the brief: (a) factual/structural summaries rebalanced in plain neutral language from facts already on the site; (b) first-person voice spots changed only with his dictated words, minimally stitched: "AI is just one tool I use. I work physically too." Every first-person change is quoted below for his veto. No facts, numbers, or dates changed anywhere else. No em dashes in any new text (the one em dash in the diff is the pre-existing label separator on news.html, unchanged from the original line).

## Changed

### 1. index.html — meta description (factual summary)
- Before: "Darek Anderson, 20, runs a real landscaping business and ships real software with AI as the builder. Every experiment, labeled honestly."
- After: "Darek Anderson, 20, runs a real landscaping business and ships real software. He does the physical work himself; AI is one tool he uses for the software. Every experiment, labeled honestly."

### 2. index.html — og:description (factual summary)
- Before: "A 20-year-old builder running a real business and shipping real software, with AI as the builder. Every experiment, labeled honestly."
- After: "A 20-year-old running a real landscaping business and shipping real software. He does the physical work himself; AI is one tool he uses for the software. Every experiment, labeled honestly."

### 3. index.html — twitter:description (factual summary)
- Before: "A 20-year-old builder running a real business and shipping real software, with AI as the builder."
- After: "A 20-year-old running a real landscaping business and shipping real software. He does the physical work himself; AI is one tool he uses for the software."

### 4. index.html — Door I ("Why back me") copy, all 3 instances (Pip-Boy readout, doors detail, Pip-Boy entry) — FIRST PERSON, his dictated words appended, nothing else touched
- Before (ends): "...and I build with AI in a way most teams have not figured out yet. Everything claimed on this page is verifiable: the business, the repos, the pipelines, the numbers I chose to publish."
- After (ends): "...the numbers I chose to publish. AI is just one tool I use. I work physically too."

### 5. story.html — Contents gloss for the How I work section (label)
- Before: "AI builds. I decide what gets built."
- After: "AI is one tool I use. I work physically too."

### 6. story.html — How I work section — FIRST PERSON, his dictated words added as a closing paragraph, existing three paragraphs untouched
- Added: "AI is just one tool I use. I work physically too."
- The section now reads: "AI is the builder. I am the one who decides what gets built and whether it is any good." / "AI lets me be the dreamer instead of getting stuck being the builder." / "I move fast on the ones worth building." / "AI is just one tool I use. I work physically too."

### 7. news.html — How I work pointer line (same gloss as #5)
- Before: "How I work — AI builds. I decide what gets built."
- After: "How I work — AI is one tool I use. I work physically too."

## Found, considered, NOT changed (with reason)

- index.html H1 "Software that runs without me." — a headline about the software systems, not a claim about all his work; the hero-sub directly under it names the landscaping business first and never mentions AI.
- index.html hero-sub ("I'm a 20-year-old builder running a landscaping business and shipping software solutions...") — no AI mention; already names both kinds of work. (Its "software solutions" phrasing is a content-cull item, other lane.)
- index.html Door II ("I can run the business side and build the system side...") — already two-sided; "AI automation work" there is an offered service, not a method claim.
- index.html Door III ("what's actually working with AI, found empirically...") — scoped to the notes feed; "found empirically" is the cull lane's item.
- index.html notes section note "Build logs from my work with AI" — label scoped to the notes feed, which is in fact the AI build logs.
- index.html work-grid card "built by AI and audited by humans" — one project's (Carolina Trade Sites) production method; project case content, out of scope.
- story.html meta/og descriptions — path summaries that lead with the landscaper and the physical stops (band, swim, engineering); balanced as written.
- story.html thesis card ("...building stops being the bottleneck...") — his AI thesis statement in his own words (book material); the Dec 5 correction corrects the personal framing, it does not retract the thesis. Left for him to amend if he wants it amended.
- story.html timeline "Coding with AI" entry — factual record of when he started coding with AI; notes his Andola use of AI. Not a method claim about all his work.
- resume.html meta description ("owner of Andola Landscape Services, builder of AI systems...") — names the physical business first, AI systems second; balanced.
- resume.html Skills list — leads with AI skills but is a mixed list (business operations, sales and quoting, team leadership, CAD, mechanical systems); not AI-only.
- resume.html body — the Experience section is entirely physical work (Andola field work, Life Time, Junk Monkeys); already the strongest physical record on the site.
- index.html `<title>` ("I turn ideas into things that exist") — the cull lane's approved cut, not touched here.

## Verification
- Diff is 3 files, 9 insertions / 8 deletions, exactly the changes above.
- Ship record: branch commit `1252923`, pushed to origin/how-i-work; merged to main through a clean merge worktree (main checkout was occupied). Other lanes were pushing concurrently (buyout re-trigger, search-rain-fix), so the merge took three fetch-merge rounds; final main `4213fa1` contains `1252923` (ancestry verified). All changes confirmed intact after the auto-merges (grep counts on the merged tree: index.html 3x appended Door I sentence, 3x new meta phrase; story.html gloss + added paragraph; news.html gloss).
- Live production byte check via Python requests: PASS on the second poll. www.darekanderson.me/, /story.html, and /news.html all serve the new text; "with AI as the builder" and "AI builds. I decide what gets built." no longer appear anywhere in the production bytes checked.
