# BANDS AUTHENTICITY PASS — XP Luna + Pip-Boy CRT (2026-12-02)

Darek (Dec 2, 13:30 ET): the work band "is pretty good, I like the Windows XP style, but make it even more Windows XP looking." The Fallout band: "the three doors look pretty cool but it doesn't have that full Pip-Boy feel — the font's off and there needs to be more effects to really look like a Pip-Boy, like chromatic aberration, the real CRT effect, some blowout."

Scope: home page only — the `.era-xp` work band and the `.era-fallout` Three Doors band in `index.html` + one appended block in `assets/pass3.css`. No other bands, no hero, no frontier.html. Facts/copy unchanged: every added text string is the band's own words (card title bars repeat each card's existing project name; the taskbar task button repeats the section note verbatim; the Start pill carries the band title "THE WORK"). Homage is pure CSS — no Microsoft or Bethesda assets, logos, or artwork.

## XP band — what changed

- **Every work card is now a Luna window** (11/11): a title bar inserted as first child of each card carrying the documented Luna title-bar gradient (multi-stop #0997ff → #003ed7), a generic app-icon chip, the project name in bold white Tahoma with the XP title text-shadow, and the three caption buttons at 21×21 in XP candy style: blue gloss for minimize (bottom-bar glyph) and maximize (square glyph), the XP red-orange gradient for close (X drawn with two rotated bars, not a font glyph). Card frame: 1px Luna blue border, 8px top radius, layered XP drop shadows; body falls back to the XP olive #ECE9D8 while the per-project skin interiors from the polish pass still win on specificity, untouched. The rubber stamp moved from top:12px to top:42px so it stamps the art instead of covering the caption buttons.
- **Band title** restyled to the same Luna gradient bar with inset top highlight.
- **Bliss backdrop** rebuilt: azure sky gradient + three soft cloud radials + a rolling green hill radial rising from the band base (visible behind the last row of windows in the render check).
- **Filter tabs** now sit in an etched XP group box (olive border + inner white etch line on a translucent #ECE9D8 wash) and are Luna push buttons: #ECE9D8 face, 1px #003C74 border, white inset top light, the XP orange hover ring (inset 2px #FFC33C-class glow). The pressed tab keeps the Start-green identity, re-graded to a deeper Luna green gradient so white text passes AA (below).
- **Taskbar strip at the band's base** (full band width, negative-margin to the section edges): documented XP taskbar blue gradient, a green Start pill with sloped right edge, italic bold "THE WORK", and a CSS four-pane flag glyph (colored panes, not the logo); one inset task button reading "All of my projects, in detail"; a sky-blue tray inset at right with three glossy tray dots.

## Pip-Boy band — what changed

- **FONT (the headline fix):** the band was set in IBM Plex Mono — too wide and humanist. Pip-Boy UI type is a condensed monospace (Monofonto). Switched the whole band (section, title, buttons, door chips) to **Share Tech Mono**, the closest freely loadable match, loaded by extending the site's existing Google Fonts link in `index.html` (same mechanism as IBM Plex Mono); fallback stack `'Share Tech Mono','IBM Plex Mono',monospace`. Verified rendering in the headless render check: headings and body now sit in the condensed phosphor register.
- **CRT overlay stack** (`.era-fallout::before`, extended): horizontal scanlines (kept) + a subtle vertical RGB aperture grille (3px period, ~3% alpha stripes) + a barrel vignette radial that darkens the corners, plus a 150px inset box-shadow on the band for tube falloff.
- **Chromatic aberration + blowout:** every text element carries small RGB-split text-shadows (≤0.8px offsets at title size, ≤0.45px at body size, so type stays crisp) layered under phosphor bloom stacks (3-layer green glow on titles/headings, amber glow on buttons and the door rivet dots). The door number chips (DOOR I/II/III) were restyled from solid chips to amber-outline terminal labels with amber bloom to match the register.
- **Flicker + roll bar** (`.era-fallout::after`): a soft bright band drifts down the screen on a 9s linear loop while a steps() brightness flicker wobbles the overlay between 0.68 and 1.0 opacity on an irregular 4.7s pattern — subtle, ±few percent of a ≤10%-alpha wash.
- **Phosphor persistence on the doors:** door panels transition box-shadow/border/filter over 1.6s ease-out on release but 0.12s ease-in on hover/focus-within — they flash up fast and decay slowly, the afterimage behavior of a real tube. The tilt interaction from pass3.js is untouched.
- **Section note brightened** #4CAF5E → #5CC46E for margin (it was already AA at 6.89:1; now 8.68:1).

## Contrast (WCAG, computed; effects on — aberration shadows don't change base pairs)

XP: white title on Luna mid #0052EE **6.10:1**, on lightest bar stop #0061FF **5.06:1**; tab text #111 on #ECEBE5 **15.81:1**; active tab white on the stops behind the glyphs #3C7A24 **5.25:1** / #2F6B1C **6.48:1**; Start pill white on #357C34 **5.14:1** / #2C6E2B **6.23:1** / #256B24 **6.55:1**; task button white on #245EDB **5.68:1**; section note white on the sky at head height (~#2263CB interpolated) **5.65:1**. Honest note: the thin gloss strips at the very top of the green tab/Start gradients (#6DB95F / #57A04B, ~2–3px tall, above the glyphs) measure 2.4–3.1:1 — no text sits on them; the gradients were re-graded once specifically to pull every text-bearing stop above 4.5:1.
Pip-Boy: title green #7DFF8A on #0A120A **14.99:1**; door headings on #101C10 **13.84:1**; body #A9E8AE on #101C10 **12.41:1**; amber #FFB000 on door **9.59:1**, on button face #14280F **8.55:1**; note #5CC46E **8.68:1**. All AA with the glow stacks active.

## Reduced motion

Flicker and roll-bar animations exist only inside `@media (prefers-reduced-motion: no-preference)`. Under reduce: static scanlines + grille + vignette, full aberration/bloom (they're static shadows), door transitions disabled — a clean, still green terminal.

## Verification

- HTML parse check: no errors, no unclosed tags; CSS brace balance 459/459; git diff is exactly 2 files (index.html +13/−1 lines, pass3.css +136 lines appended, zero edits to existing rules except none — the block only adds/overrides by cascade order).
- Real render check (headless Chromium on the VM against a local copy with only the welcome modal suppressed): XP band screenshot shows Luna bars + candy buttons + group-box tabs + green active tab; taskbar screenshot shows Start pill, task button, tray, Bliss hill; Pip-Boy screenshot shows Share Tech Mono, scanlines, title bloom, amber chips/buttons. Screenshots were taken pre-deploy on the identical local bytes.
- Live verification: see below (filled at deploy time).

## Live verification

Merged over the concurrent tank-v3/BG landings with zero conflicts; pushed to main as `12e9f99` (branch commit `b595b26`). Verified against production at **13:40 ET, Dec 2 2026**: `https://www.darekanderson.me/` serves all 11 `xp-bar` title bars, the `xp-taskbar`, and the `Share+Tech+Mono` font load; the served `assets/pass3.css` contains the BANDS AUTHENTICITY block including the `pip-roll`/`pip-flick` keyframes. First check at ~45s post-push still showed the prior deploy; markers confirmed on the recheck after the build propagated.
