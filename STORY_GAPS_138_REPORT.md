# STORY GAPS 1, 3, 8 — shipped Dec 2, 2026

Darek answered gaps 1, 3, and 8 (Dec 2, 17:00 ET). All three are built,
merged to main, and live-verified. Ship commits: feature `f636726`,
merged forward over the idle-likeness landing (`aa3a1e1`) and polish
batch 8 (`38e7f94`); main at `1d2cbda` on push. Live verification
Dec 2, 2026: production sha256 byte-identical to the shipped files for
story.html (`2a8d1b2a…`), study.html (`6c8da1a0…`),
assets/study-scholastic.css (`5f9e6b49…`), and STORY_GAPS.md
(`67e04b00…`).

## Sources found

- **Band Instagram — @demon_monkey_official**
  https://www.instagram.com/demon_monkey_official/
  Found via instagram-cli account search; read through the Instagram
  connector (Darek's linked account). Profile bio states: booking email
  Demonmonkeybooking@gmail.com; "@john.gaz lead guitar", "@darek_225
  rhythm guitar", "@adam_rintamaa drums", "in need of vocalist".
  16 posts, Dec 2021 – Dec 2022. Supports: the lineup, the genre tags
  (the account tags its posts #doommetal #groovemetal #heavymetal),
  and the covers below.
- **Band post — "one of our first gigs"**
  https://www.instagram.com/p/CYw114yOj-3/ (Jan 15, 2022): "Had fun
  playing one of our first gigs last night." Supports: first gigs by
  January 2022.
- **Band posts — covers and Weddington games** (same account, Feb 2022):
  "Lets go BIG DUB!!!! Enter Sandman", "For Whom the Bells Toll!!!!!",
  "Crazy Train!!!!!", "hot for teacher IN DA SCHOOL!!!!!", plus
  "Had fun at the game last night, we crushed them!" and "What a
  night!!!!!!! Couldnt have asked for a bigger crowd!!!!!! Lets go BIG
  DUB!!!!!!" Supports: covers of Metallica, Ozzy Osbourne, and Van
  Halen, and performances at Weddington ("BIG DUB") games.
- **Charlotte Observer article — NOT retrieved.** Five web searches
  (including a site:charlotteobserver.com query) returned no article
  about the band; it is not indexed under the band's name and could not
  be fetched. Per the brief, no article facts, quotes, or link were
  used. The article's existence appears on the page only inside Darek's
  own quoted words.
- **Book manuscript** — ~/workspace/goals/universal-schematic-book-rewrite/files/the-universal-schematic-v2.html
  ("The Universal Schematic — Revised Manuscript", the current v2 in
  the book-rewrite goal workspace). The excerpt below was verified
  byte-for-byte against the raw HTML source before placement.

## Gap 1 — the band (Story → stop 2, "The band")

The stop had no drawer; it has one now (`#keep-band`, same keepsake
pattern as the other stops), and its date chip changed from
"HIGH SCHOOL" to "2020–2024" (his stated years). Exact text placed:

> "Demon Monkey guitar. 2020-2024. there's instagram posts and a charlotte observer article about us"

His verbatim words; the only normalization is "theres" → "there's".

> Demon Monkey · heavy metal · the band's Instagram lists the lineup: @john.gaz (lead guitar), @darek_225 (rhythm guitar), @adam_rintamaa (drums)

> Posts from Dec 2021 to Dec 2022 show covers of Metallica, Ozzy Osbourne, and Van Halen, and the band playing Weddington games

Cross-reference links: "Demon Monkey on Instagram" →
https://www.instagram.com/demon_monkey_official/ and ""One of our
first gigs"" → https://www.instagram.com/p/CYw114yOj-3/ (JAN 15, 2022).
No members, venues, or quotes beyond what the account itself states.

## Gap 3 — swim (Story → stop 3, "Swim captain" drawer)

His words added as the drawer's first line, above the existing resume
lines (Weddington · Class of 2024 · captain 2023-24; Lifeguard, Life
Time Inc.), which are unchanged. Exact text placed:

> "swam competitively since I was 5 stopped in college. was year round swam for SwimMAC"

Verbatim; only normalizations: "competitvely" → "competitively" and
"swim mac" → "SwimMAC" (the club's name, per the brief).

## Gap 8 — the excerpt (Study → No. 01, "Universal Schematic" drawer)

He said yes. Placed inside the No. 01 entry's drawer, under the
existing pull-quote, as a specimen block labeled "EXCERPT · FROM THE
INTRODUCTION: THE BOOT SEQUENCE" and attributed "FROM UNIVERSAL
SCHEMATIC (DRAFT)". The passage is the opening paragraph of the
Introduction — short, self-contained, reads complete out of context.
Exact text placed (reproduced exactly from the manuscript, no edits):

> Since the beginning of recorded history, human beings have expressed an innate desire for purpose and meaning. Every culture we know of has asked where it came from, what it is for, and what happens at the end, and the asking starts early, long before anyone teaches it: children ask why the sun shines and why rocks exist. It is tempting to file that hunger under philosophy, as if it were a pastime some minds take up and others skip. The evidence points the other way. The hunger shows up before philosophy does, and it survives everything education does to it. That is worth slowing down for, because it changes what the hunger is. A taste some people develop is one thing. Equipment every human arrives with is another.

Styling: four scoped rules added to assets/study-scholastic.css
(excerpt block separated by a dotted rule, body set upright instead of
the pull-quote's italic, label in the entry's label register).

## STORY_GAPS.md

Gaps 1, 3, and 8 marked ANSWERED with his words and what shipped.
Gaps 2, 4, 5, 6, 7 remain open, untouched.

## Verification

- New committed check `story-gaps-smoke.js` (headless Chromium, real
  pages): **34/34 PASS** on the merged tree — exact-text assertions for
  all three pieces at 1280px and 390px, zero horizontal overflow on
  both pages at both widths, band drawer toggles open/closed, excerpt
  visible when its drawer opens, both pieces visible in the no-JS
  static render, zero page errors.
- Suites: tank-harness 11/11; clipv3 harness2 204/204, harness3
  44/44; bg-harness 56/56 (one run flaked 55/56; pristine origin/main
  flaked identically the same session and both trees passed on rerun —
  pre-existing, unrelated to these files).
- New text inherits the pages' existing AA-verified drawer/keepsake
  styles; the one new color use (excerpt label) is the Study's brick
  accent on its cream panel, the same pairing the reskin verified.
- WildClash untouched.
