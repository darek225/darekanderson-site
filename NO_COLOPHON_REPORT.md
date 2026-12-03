# NO COLOPHON — removal report

Darek (Dec 2, 19:06 ET): "there's some weird shit like the colophon thing like I don't even know what that is… it's just weird stuff." Every user-visible colophon block, heading, and label is removed site-wide. A colophon is a publishing-production credit block (typefaces, tools, "built by hand" notes) — insider clutter, cut outright per his verdict.

## What was cut, per location

**14 chapter pages** — notes.html, story.html, study.html, work/andola.html, work/backseat.html, work/bookvera.html, work/carolina-trade-sites.html, work/continuous-ai.html, work/deal-snipers.html, work/dowser.html, work/frontier.html, work/muse-pc.html, work/neverreteach.html, work/wildclash.html. Each had the same footer construction, and all three pieces went:
- the `<div class="colophon">` block (COLOPHON stamp + one production line, per-page text below),
- the footer heading "Contact + Colophon" → now just "Contact",
- the chapter gloss "Get in touch. How this was made." → now "Get in touch." (the second sentence only existed to point at the colophon).

**Contents listings pointing at that footer:** story.html contents row "Contact + Colophon" → "Contact", its gloss "Email, X, and how this logbook was made." → "Email and X."; study.html contents entry "Contact + Colophon" → "Contact".

**index.html** (home teletext footer): the line `COLOPHON: Built by hand. A different design on every page, real numbers only. Set in Nunito and Verdana. No tracking.` — deleted. The foot-badges directly above it (HAND-BUILT IN MATTHEWS, NC / EVERY PAGE A DIFFERENT DESIGN / NO TRACKING / EST. 2026) already carry the factual claims, so nothing unique was lost here.

**news.html**: the closing `<div class="colophon">` ("CLASSIFIEDS: No frameworks, no stock photography, no tracking. Set in Playfair Display and Old Standard TT, like a newspaper.") — deleted with its dashed rule.

**assets/search-index.json**: regenerated with the site's own `scripts/build-nav-search.js` after the HTML edits; the rebuilt index contains zero "colophon" matches (it previously scraped the term from page bodies and the "Contact + Colophon" section titles).

## Exact per-page lines cut (for Darek's veto)

Every chapter page carried the same formula — "This site was built by hand. Set in [fonts + era simile]. No frameworks, no stock photography, no tracking." — differing only in the font pair: notes (VT323, teletext style), story (Caveat and Patrick Hand), study (PT Serif and Libre Franklin), andola (Archivo Black and Tahoma), backseat (Work Sans and Geneva), bookvera (Playfair Display and Old Standard TT), carolina-trade-sites (Silkscreen and Tahoma), continuous-ai (Space Grotesk and IBM Plex Mono), deal-snipers (VT323 and IBM Plex Mono), dowser (UnifrakturMaguntia and IM Fell English), frontier (IBM Plex Mono), muse-pc (Work Sans and IBM Plex Mono), neverreteach (Special Elite and Courier Prime), wildclash (Archivo Black and Verdana). Plus the index and news lines quoted above.

**Lines folded into a footer: NONE.** No cut line was a required attribution (the fonts are Google Fonts, no attribution obligation) and none carried a fact that exists nowhere else — the home page's badges already state the hand-built / no-tracking claims. Per the brief's rule, doubtful lines were cut and are listed here verbatim for veto rather than silently kept.

## Layout close-up (no holes)

- study.html footer height 714.7px → 612.9px; the contact list now runs straight into the foot-nav rule (before/after: `nocolophon-captures/before-study.png`, `after-study.png`).
- index.html footer height 386.4px → 322.7px; the terminal box ends at the badges row (`before-index.png`, `after-index.png`).
- news.html: main now ends after the Field Notes row; the dashed rule + CLASSIFIEDS line are gone (`before-news.png`, `after-news.png`).
- Anchors: no `#colophon` anchor existed anywhere. All `#contact` links (kit nav, story/study contents) still land on the same footer; its heading id `contact-title` is unchanged.

## Verification

- **Rendered-DOM scan (headless Chromium, all 16 affected pages):** `innerText` contains no "colophon" (case-insensitive), zero `.colophon` / `.colophon-stamp` elements remain, and every chapter footer's heading reads exactly "Contact".
- **Source grep:** zero "colophon" matches in any shipped `.html`; zero in the regenerated `assets/search-index.json`.
- **Suites (this tree):** polish-loop 556/0, home-polish 29/0, bg 61/0, tank 11/11, clipv3 harness3 FAIL 0, clipv3 harness2 230 pass / 8 fail — the 8 are the pre-existing tagline checks (they assert the robot-dogs tagline Darek ordered removed; a different lane owns that contract fix). No new failures.

## Dead selectors left behind (not edited, per lane rules)

polish-loop.css is untouched; these rules now match nothing and are listed for the polish program to clean in a later batch:
- Pass 50: `body.t-gloss .era-teletext .colophon`, `.term:hover .colophon`, `.term:focus-within .colophon`
- Pass 90: `.term:hover .colophon`, `.term:focus-within .colophon` (badge-palette cycle)
- Pass 170: `.term:has(a:focus-visible) .colophon`
- Pass 229: `.term:active .colophon`
- Pass 280: `.era-teletext:target .term .colophon`, plus its reduced-motion kill-list entries naming `.colophon`

Also now-dead, in files outside this lane's edit scope (harmless, match nothing): `.colophon` / `.colophon-stamp` rules in assets/alive.css, kit-v2.css, main-v20.css (and legacy main-v4/v5/v6.css), pass3.css's aqua contrast rule for `.colophon p`, study-scholastic.css's `body.t-textbook .colophon` block, and the `.colophon-stamp` entry in alive.js's inview watch selector.

## Live proof

Shipped as `b0e1607` + merge `c669566` (both darek225-authored), pushed to main and confirmed by ls-remote. Vercel lagged ~13 minutes behind the push (fresh fetches at 00:27–00:33 UTC still served the previous deployment; the parent chat's other lanes hit the same queue that night). Fresh production fetches at 00:38–00:41 UTC confirm the new deployment:

- **news.html**: the CLASSIFIEDS colophon line is gone — the extracted page now ends at "Field Notes — Read the notes" (14 lines vs 16 with the colophon).
- **notes.html**: full-text find for "Colophon" returns zero matches across all 1,114 extracted lines.
- **index.html (home)**: full-text find for "COLOPHON" returns zero matches.
- The page-text extractor does not surface the footer blocks on index/notes/study, so the chapter footers' production state rests on the same landed deployment (proven by news.html above) plus the local rendered-DOM scan in Verification; Darek's lived read is the final gate, as with all visual lanes.
