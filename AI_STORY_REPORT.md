# AI STORY — Darek's AI arc added to story.html, in his own words

Status: SHIPPED AND LIVE-VERIFIED on main. Production https://www.darekanderson.me/story.html serves the new section (verified by Python requests: HTTP 200, all five marker strings present).

## What shipped

One new section on story.html, placed in the Researcher chapter body after the thesis card and before the closing tail sheet. It reuses the page's own grammar exactly: a `story-block sheet` with an `entry-no` label and plain paragraphs, same classes as its neighbors (RIGHT NOW / HOW I WORK / OFF THE CLOCK), no new CSS, no new JS. The label is a plain functional one with no voice: "AI, 2022 TO NOW".

The text is Darek's Dec 5, 2026 dictation, verbatim in wording and sequence. The only edits are punctuation, sentence breaks, and paragraph breaks. No word was rephrased, added, or substituted. No em dashes (his rule); apostrophes use the page's `&rsquo;` entity convention, same as the rest of story.html.

## The exact published text (in full)

> I remember AI coming out in 2022, ChatGPT, and it was really just like a funny chatbot for most people, and of course I immediately used it to start helping me on homework and shit like everybody, and that's kind of all it was limited to. I remember when it first started being able to do code, and it could do it into like a text file that you have to paste. And it was pretty garbage. And I remember making like a, it must have been in like HTML or something, a little Pong game in the browser, and it made it, and I thought that was cool. And then I never paid much mind to it, because you know I was an engineer, I was focused on the physical and like mechanical engineering.
>
> And then I saw what people were building with it, and Claude and Codex came out. And it was very cost prohibitive, like I'm not spending 200 a month for usage, and then it still wasn't at the right level. And then Muse came out, I'm like whoa. And then DeepSeek, which I started using right before Muse. And all those Opus came out.
>
> And I mean it's now at the point where you can pretty much build anything with it. Not in one go. A lot of people think it's one go, but no, you know, you have to do iterative design and come up with a road map and a game plan and work through it. You know, it's like building a real product with a real team of people. There needs to be communication. You don't just do it in one go.

## Omissions (named, per the brief)

1. **The garbled word is OUT.** In the dictation, one word before "all those Opus came out" was unintelligible (sounded like "Astra"). It is not in the published text; that beat renders as just the Opus models arriving: "And all those Opus came out." If Darek names the word, it goes back in with one edit.
2. **"Deep seek four" rendered as "DeepSeek".** He said "deep seek four"; the published text follows the brief's normalization to the product name he uses everywhere else, "DeepSeek", and the word "four" was dropped. Flagged here so he can restore a version number if he meant one.

The filler "um" in the raw dictation does not appear in the published text. Nothing else was dropped.

## Scope check

- The story.html change is exactly +6 lines (one block) against the main it branched from; every other byte of the page is identical, and no other file's copy changed. (Later merges brought in other lanes' work, e.g. the search-rain fix and the how-i-work story.html edit; those are theirs, preserved untouched.)
- No-JS: the section is static HTML paragraphs, fully readable with scripts off.
- Reduced motion: the block adds no animation of its own; it carries the same sheet classes as its neighbors and inherits their existing reduced-motion behavior.
- 390px: no new CSS, no fixed widths; the block uses the same `.story-block` layout as the three neighboring blocks already verified at phone width.

## Ship record

- Commit `a51a5df` "story: add Darek's AI story in his own words (dictated 2026-12-05)" on branch `ai-story`, merged to main through the day's parallel-lane merge traffic (merge tips `3dbd4c4`, `c642ab7`).
- The Vercel webhook missed the merge: production served the old 28,709-byte story.html through 22 polls. Two empty re-trigger commits authored as darek225 (`12de3d3`, `de8f9c2`) were pushed; after the second, production flipped to the new build (32,302 bytes, including the other lanes' merges) with all markers present: "little Pong game", "cost prohibitive", "AI, 2022 TO NOW", "road map and a game plan", "don't just do it in one go" (as `don&rsquo;t` in source).
