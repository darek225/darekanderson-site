# AI STORY CHAPTER 2 REPORT — the Clawdbot/OpenClaw chapter

Status: shipped and live-verified (see ship record appended at the end).

## What was done

Chapter 1 (the ChatGPT-to-Muse arc) landed on main as the `#ai-story`
story-block on story.html (commit a51a5df). Chapter 2 was appended inside
that same block, immediately after chapter 1's last paragraph, in the same
design: one factual date label in the block's own `entry-no` style, then
four paragraphs of Darek's dictation.

Sequencing: chapter 1 was already on origin/main when this lane started
(the section was present in story.html), so no polling wait was needed and
the branch was cut from the updated main.

## Exact published chapter-2 text (verbatim from story.html, entities decoded)

Label: JANUARY 2026

> The big thing with Muse, well, you know what, I started messing with AI personally beyond just like chatting when OpenClaw came out, or it was called Clawdbot, this was before it was even OpenClaw, it was called Clawdbot, and I saw it on Twitter, I'm like whoa, you can run an agentic AI on your computer, install any skill onto it. This is the first time I had heard of skills and giving AI different capabilities and giving it hands to do stuff. It's where I saw utility. And I had just started up Andola, in fact this was before I even had an LLC, it must have been January.
>
> We were trying to run it through OpenRouter free models into my computer and talk to it through Discord, I think. Oh, it might have lived on a Linux VM too, I think that's where it was first set up, on like an AWS or an Azure or something, it was some VM, and it was pretty terrible. And then I think we put it on my friend's computer, like actually running on his computer with Ollama. His computer was really slow, it's like an i5 and GTX 1660, so that went terrible too.
>
> But setting it up I remember just took hours and hours and hours and failures and was very clunky, but I'm good at working through clunky software and figuring it out and getting it to work, like I've always messed around with computers. I remember messing around with Blender, Audacity, Roblox Studio and whatever else little programs when I was a kid, I'd always try to like break stuff, like Reshade, I'd put that into games and mods. So it wasn't really out of my league, but I just remember thinking yeah, this isn't there yet.
>
> And then it became OpenClaw, still wasn't there yet. And then I just stayed hands off because I didn't want to pay for API usage, until Muse. And Muse literally solved all the problems with OpenClaw.

## Voice/editing notes

- Source: Darek's dictation, verbatim. Only punctuation, paragraph breaks,
  and HTML entity encoding (apostrophes as &rsquo;, matching chapter 1)
  were applied. No rephrasing, nothing added.
- Product-name spellings normalized per the brief (transcription
  artifacts): Clawdbot, OpenRouter, Discord, Ollama, Reshade.
- No em dashes (page-wide count of "—" is 0).
- Date label: the verified fact (checked at Darek's request, Wikipedia)
  is that the tool first released Nov 24, 2025 as Clawdbot, went viral
  mid-January 2026, was renamed Moltbot Jan 27, 2026, then OpenClaw
  Jan 29-30, 2026. His "must have been January" is right, so the printed
  label is JANUARY 2026.

## Checks

- HTML parses clean (balanced tags, no unclosed elements).
- No other copy on the page changed (single insertion inside #ai-story).
- No-JS / reduced-motion / 390px: the addition is plain paragraphs and
  one label inside chapter 1's existing block, using only that block's
  existing classes; no new CSS, JS, or layout elements, so it inherits
  the block's already-verified behavior. No fresh headless render was
  run in this lane (no Chromium available in the worktree).

## Ship record

- Chapter commit: `43d49fc` on branch `ai-story-2` ("story: AI story
  chapter 2, the Clawdbot/OpenClaw chapter (dictated 2026-12-05)"),
  authored darek225.
- Merged to main via a clean detached worktree (several competing lane
  merges required repeated fetch/merge cycles; the chapter commit is an
  ancestor of origin/main, verified with merge-base).
- Deploy: the Vercel webhook missed the merges as usual, and production
  initially served a story.html old enough to lack even chapter 1. One
  empty darek225 re-trigger commit ("re-trigger deploy: ai-story
  chapter 2") was pushed; production then served the new page.
- Live verification (Python requests against
  https://www.darekanderson.me/story.html): all four chapter-2 markers
  present — "JANUARY 2026", "Clawdbot", "GTX 1660", and "literally
  solved all the problems with OpenClaw".
