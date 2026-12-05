# Cull Execution Report — the 6 approved clear cuts

Executed Dec 5, 2026, per Darek's approval ("Cut all 6 clear cuts"). Source list: CONTENT_CULL_LIST.md (branch `content-cull`). Cut #1 ("Bought out my partner") is NOT in this lane — a separate buyout-removal lane owns it, and that note is untouched here (verified still present on main at execution time).

Every removed block is quoted verbatim below. Nothing else was changed: all other words/facts byte-identical, nothing folded into footers. Generated files (assets/search-index.json, assets/project-posts.json, the project-posts sections in work pages) were rebuilt with the site's own builder, `node scripts/build-nav-search.js`; the builder's stray blank-line regeneration drift on unrelated work pages was stripped so only substantive diffs shipped.

## Cut 2 — note `#note-messy-books` removed (duplicate)

Removed from notes.html (article, verbatim):

> <article class="note" id="note-messy-books" data-tags="business bookkeeping">
>   <span id="note-3" class="rss-anchor" aria-hidden="true"></span>
>   <p class="note-date">OCT 2026</p>
>   <h3 class="note-title">Bookvera exists because my own books were a mess.</h3>
>   <p>The reason I'm building an AI bookkeeper is that I lived inside messy books. Duplicate income entries, phantom transactions, categories that meant nothing. I kept finding problems months after they cost me clarity. Software that watches the books in the background isn't a nice-to-have for a small business. It's the difference between knowing your numbers and guessing.</p>
>   <p class="note-tags"><span class="tag">#business</span> <span class="tag">#bookkeeping</span></p>
>   <!-- note-projects:start --><p class="note-projects">About: <a href="work/bookvera.html">Bookvera</a></p><!-- note-projects:end -->
> </article>

Also removed: its JSON-LD ItemList entry in notes.html (position 40, "Bookvera exists because my own books were a mess."), its RSS item in notes.xml (title "Bookvera exists because my own books were a mess.", link …/notes.html#note-3, full body as description), its entry in assets/project-posts.json (projects.bookvera.posts, id "note-messy-books"), its search-index entry, and the generated card in work/bookvera.html:

> <li class="pp-item">
>   <p class="pp-meta"><time>OCT 2026</time> · <span class="pp-tags">#business #bookkeeping</span></p>
>   <h3 class="pp-head"><a href="../notes.html#note-messy-books">Bookvera exists because my own books were a mess.</a></h3>
>   <p class="pp-excerpt">The reason I'm building an AI bookkeeper is that I lived inside messy books. Duplicate income entries, phantom transactions, categories that meant nothing. I kept finding problems…</p>
> </li>

The Bookvera card header count updated by the builder: "12 posts from Field Notes mention Bookvera by name." → "11 posts …".

## Cut 3 — note `#note-daemon-die` removed (duplicate)

Removed from notes.html (article, verbatim):

> <article class="note" id="note-daemon-die" data-tags="automation systems">
>   <span id="note-1" class="rss-anchor" aria-hidden="true"></span>
>   <p class="note-date">OCT 2026</p>
>   <h3 class="note-title">If the daemon can die silently, it will.</h3>
>   <p>My bridge watcher died four times in one day. No error, no alert, just gone: the VM reaps background daemons whenever it feels like it. I found out by noticing the data was stale. The fix was a systemd service with Restart=always, kill -9 tested, back up in fifteen seconds. Lesson I'm keeping: a background process you can't see dying is a background process you don't have. Supervise everything or assume it's dead.</p>
>   <p class="note-tags"><span class="tag">#automation</span> <span class="tag">#systems</span></p>
> </article>

Also removed: JSON-LD ItemList entry (position 38, "If the daemon can die silently, it will."), RSS item in notes.xml (link …/notes.html#note-1, body as description), search-index entry, project-posts.json notes-map key.

## Cut 4 — note `#note-vercel-commits` removed (trivia + aphorism ending)

Removed from notes.html (article, verbatim):

> <article class="note" id="note-vercel-commits" data-tags="ai authorship">
>   <span id="note-2" class="rss-anchor" aria-hidden="true"></span>
>   <p class="note-date">OCT 2026</p>
>   <h3 class="note-title">Vercel doesn't trust my AI's commits.</h3>
>   <p>Vercel refused to deploy because the commit author was "Muse," an unrecognized identity. Same code, same repo, blocked on authorship. The fix: an empty commit authored under my own name, redeployed clean. It's a small thing, but it's a preview of a real problem: as agents write more of the world's code, every system built around human identity has to decide what counts as a legitimate author.</p>
>   <p class="note-tags"><span class="tag">#ai</span> <span class="tag">#authorship</span></p>
> </article>

Also removed: JSON-LD ItemList entry (position 39, "Vercel doesn't trust my AI's commits."), RSS item in notes.xml (link …/notes.html#note-2, body as description), search-index entry, project-posts.json notes-map key.

Notes feed consistency after cuts 2–4: 37 → 34 articles; JSON-LD ItemList now ends at position 37 (the three removed entries were the last three, so no renumbering); JSON-LD re-parsed OK; notes.xml re-parsed as valid XML; filters/counts are DOM-driven and unaffected.

## Cut 5 — killed tagline out of index.html `<title>`

Before: `<title>Darek Anderson: I turn ideas into things that exist.</title>`
After: `<title>Darek Anderson</title>`

og:title was already just "Darek Anderson" (verified), so the title now matches it. No new tagline added.

## Cut 6 — stock phrase "found empirically" removed everywhere

The audit counted 6 body instances; execution found 6 more carrying the same phrase in notes-page metadata, the RSS channel description, and kit.js's Pip-Boy notice strings. All 12 were cut with the smallest grammatical stitch; every before/after:

1. index.html (Study blurb): "what AI is actually good for, found empirically. Published here as field notes grow into essays." → "what AI is actually good for. Published here as field notes grow into essays."
2. index.html (Pip-Boy readout, Door III): "what's actually working with AI, found empirically, no hype." → "what's actually working with AI, no hype."
3. index.html (Door III pane copy): same sentence, same stitch.
4. index.html (Door III entry copy): same sentence, same stitch.
5. story.html (Study blurb): same as #1.
6. study.html (Study blurb): same as #1.
7. notes.html meta description: "What AI is actually good for, found empirically, written down as it happens." → "What AI is actually good for, written down as it happens."
8. notes.html og:description: "what AI is actually good for, found empirically. Newest first." → "what AI is actually good for. Newest first."
9. notes.html twitter:description: "what AI is actually good for, found empirically." → "what AI is actually good for."
10. notes.xml channel description: "what AI is actually good for, found empirically." → "what AI is actually good for."
11. assets/kit.js (Study notice string): same sentence as #1, same stitch.
12. assets/kit.js (Notes notice string): "What is actually working with AI, found empirically, no hype." → "What is actually working with AI, no hype."

Post-cut sweep: zero instances of "found empirically" remain in any live page, metadata, JSON, XML, or JS string (remaining hits are in historical report .md files and code comments only).

## Cut 7 — Arcade Living Background card: stale bubble copy removed

Before: "The home page background is alive: a PS3-style wave that shifts color with the month and brightness with the time of day, with real soap bubbles drifting in it. Clicks push the bubbles around; press and drag one and it follows."
After: "The home page background is alive: a PS3-style wave that shifts color with the month and brightness with the time of day."
Removed verbatim: "with real soap bubbles drifting in it. Clicks push the bubbles around; press and drag one and it follows."

## Files changed

arcade.html, assets/kit.js, assets/project-posts.json, assets/search-index.json (234 → 231 entries), index.html, notes.html, notes.xml, story.html, study.html, work/bookvera.html — plus this report.
