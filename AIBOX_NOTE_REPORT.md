# AI BOX NOTE — REPORT

**Task:** new Field Note, "the AI box", from Darek's Dec 22, 2026 dictation.
**Branch:** `aibox-note` (worktree `~/workspace/darekanderson-site-wt/aibox-note`), off origin/main `d7855e0`.
**Status:** built, verified locally, merged to main, live-verified (see Verification).

## What shipped

- `notes.html`: new article `note-ai-box` at the top of the feed (newest first), dated DEC 22, 2026, RSS anchor `note-38`, tags `#ai #systems`. Markup follows the existing note format exactly (article.note, rss-anchor span, note-date, note-title, body paragraphs, note-tags). The Win95 restyle chrome attaches generically (notes-restyle-smoke passes, including "no-JS: notes render complete [The AI Box]").
- `notes.html` JSON-LD ItemList: appended as position 37, name "The AI Box" (the list's existing positions/order were left untouched).
- `notes.xml`: new RSS item at the top (link/guid `…/notes.html#note-38`, pubDate Tue, 22 Dec 2026 22:30:00 GMT, description = full note text, feed conventions matched); `lastBuildDate` updated to match. XML validated.
- Builder (`node scripts/build-nav-search.js`) regenerated:
  - `assets/project-posts.json` — `note-ai-box` → `continuous-ai`.
  - `assets/search-index.json` — new Field Note entry `notes.html#note-ai-box` (277 entries total).
  - The note carries the builder-injected chip: `Project: Continuous AI → work/continuous-ai.html`.
  - `work/continuous-ai.html` "Posts about Continuous AI" section now lists 2 posts, The AI Box first.
  - No other files changed by the builder run (idempotency held).

## Title — FLAGGED, changeable

**"The AI Box"** — picked plainly from his own words for the machine ("turn this into an AI box"). One-word change if he wants something else; the RSS item, JSON-LD name, search entry, and project-page listing all derive from the same title string in notes.html plus the two feed files.

## Published text, verbatim (for his veto)

> **The AI Box** — DEC 22, 2026 — #ai #systems
>
> I've wanted to do this for a while. I've had this gaming computer since 2018, and I retired it a few years ago. Now there's real utility for it again, so it's coming back as an AI box.
>
> Here's how far it's gotten. The box runs local models through a router with seats: a fast seat for quick work, a smart seat running Qwen4, about 25.8 tokens a second at short context and 12.2 at the full 128k context, and an uncensored seat kept behind a flag for when the aligned model refuses something. The workload it exists for is Continuous AI, my training and eval program.
>
> The hardware is aging, but it's still very capable for stuff like this. The whole job is pushing it to its limits and optimizing the software itself, looking in every nook and cranny to get any percentage difference. On the CPU, 4000 MHz wouldn't hold, so it stepped back to 3800, and 3900 at 1.40V is going in as a live trial, with the training program itself as the test. Speculative decoding and a DP4A patch comparison are in progress.
>
> What really set me off to do it now: Anthropic and OpenAI are restricting levels of intelligence to large entities, or whoever they deem fit. OpenAI is already saying a tier is enterprise-only, and Anthropic is doing similar. The bubble of being able to pay $20 a month and get frontier-level intelligence is over. It's not sustainable, and these companies have to become profitable now. And they don't want us to do our own research and come up with breakthrough technologies, because they could just do that all in house themselves and make even more money.

Everything in paragraphs 1, 3 (first two sentences), and 4 is his Dec 22 dictation, structured and punctuated only. No argument was added and none of his claims were softened.

## Record facts woven in, with sources

Only the middle material, kept sparse, all from the current project record:

| Fact in the post | Source |
|---|---|
| Router with seats (fast / smart / uncensored behind a flag) | Task brief (main-chat record); uncensored seats + aligned-default/uncensored-as-option confirmed in `~/memory/2026-12-22.md` (uncensored-spare audit; Darek's preference entry, Dec 22) |
| Smart seat = Qwen4, 12.2 tok/s at full 128k context | `~/memory/2026-12-22.md`, aibox overnight final report: Qwen4-35B-A3B "was the only local model to pass needle recall at 128k with GPU-resident KV (12.2 tok/s at depth)" |
| Smart seat ≈ 25.8 tok/s at short context | Task brief (main-chat record, stated current). Not independently in the Dec 22 daily file; included on the brief's attestation |
| CPU: 4000 MHz unstable → back to 3800; 3900 at 1.40V going in as live trial, training program as the test | Task brief (latest main-chat state). The Dec 22 daily file's earlier entries (3900 @ 1.375V stress pass; 4000 @ 1.40V run unverified when the tunnel died) predate it |
| Speculative decoding + DP4A patch comparison in progress | `~/memory/2026-12-22.md`: standing speculative-decoding directive (Qwen4 DFlash bench first); Pascal survey top item = A/B the sm_61 DP4A patch stack for llama.cpp vs upstream; Dec 22 16:55 ruling puts DP4A first in the speed program |
| Workload = Continuous AI training/eval program | Task brief; project record `~/memory/topics/continuous-ai.md` |

Deliberately left out (record has them, post didn't need them): the fast seat's current model and speed, the RAM/DDR4-2933 wall, the incoming Ryzen 9 3900X + RX 5700 XT upgrade. His dictation didn't raise them; adding them would have padded his narrative with record-keeping.

## Verification (local, pre-merge)

- notes-restyle-smoke: **ALL PASS** (every note incl. the new one gets exactly one restyle bar; no-JS render complete, first note = The AI Box).
- Custom probe (390px and 360px, headless Chromium): **12/12 PASS** — notes.html overflow 0 at both widths; AI Box is the first note, visible, full text present; Continuous AI chip present with correct href; work/continuous-ai.html overflow 0 at both widths; its Posts section lists the note ("2 posts from Field Notes mention Continuous AI by name.").
- notes.xml parses as valid XML; all JSON-LD blocks in notes.html parse as valid JSON; article count 34.
- cmd-k-smoke: 2 failures, both the documented stale count expectations ("index has 23 pages", actual 27 since the Dec 18 Switchyard/Excision pages; "index has 37 field notes", actual 34). Both reproduce on pristine origin/main per the Dec 18 content-refresh verification; the index's Field Note count of 34 exactly matches the 34 articles. No new failures.

## Spotted, not changed (his call)

The notes page seed line still reads "…deep dives from August to November 2026, newest first." A December note now exists, so the range is stale by one month. It's page furniture copy, outside this task's scope; one-line fix whenever he says.

## Live verification

- Branch commit `0d1f99e`, merged to main as `f7918b6` (ls-remote confirmed `f7918b6` at refs/heads/main).
- Production byte check via Python requests, poll 2 of 2 (~45 s after push, no re-trigger needed): **ALL LIVE** —
  - `www.darekanderson.me/notes.html` serves `id="note-ai-box"`, "The AI Box", the full body text, and the Continuous AI chip href.
  - `www.darekanderson.me/notes.xml` serves the `#note-38` item.
  - `www.darekanderson.me/work/continuous-ai.html` lists the note ("2 posts").
  - `www.darekanderson.me/assets/search-index.json` contains the `note-ai-box` entry.
