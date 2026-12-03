/* =====================================================================
   SECTION HEADER (Dec 2, Darek: "when you scroll down on the page
   like the header should match whatever you're on") — home page only.

   An IntersectionObserver over the home page's sections swaps one
   theme class (sh-*) on the sticky top bar; the paints live in
   assets/section-header.css. The bar itself is the ORIGINAL pill
   header (the XMB skin's floating bar was reverted in xmb-ui.css);
   over the gloss/PS3 section the theme is sh-ps3, which has no
   rules — the original pills, as asked.

   Discipline: the observer only swaps a class on an existing,
   always-visible element. No JS (or no IntersectionObserver) means
   no themes and the plain pill header everywhere — fully usable,
   nothing gated, nothing hidden.
   ===================================================================== */
(function () {
  "use strict";
  var top = document.querySelector(".kit-top");
  if (!top || !("IntersectionObserver" in window)) return;

  /* section -> theme, in page order */
  var MAP = [
    ["#android-hero", "detroit"],   /* the Android hero: Detroit glass */
    [".hero.era-gloss", "ps3"],     /* the gloss band: original pills */
    ["#tank", "tank"],              /* the tank room: dark wall + steel (tank-section.css) */
    [".era-doors", "win95"],        /* section doors: Windows 95 */
    ["#machines", "source"],        /* on the machines: Source menu */
    ["#work", "xp"],                /* the work: Windows XP Luna */
    ["#notes", "news"],             /* field notes: broadsheet */
    ["#study", "study"],            /* from the study: scholastic */
    ["#doors", "fallout"],          /* three doors: Pip-Boy */
    [".era-brutal", "brutal"],      /* the counters: brutalist */
    ["#contact", "teletext"]        /* contact: Ceefax teletext */
  ];
  var secs = [];
  MAP.forEach(function (pair) {
    var el = document.querySelector(pair[0]);
    if (el) secs.push({ el: el, theme: pair[1] });
  });
  if (!secs.length) return;

  var current = null, armed = false;
  function setTheme(theme) {
    if (theme === current) return;
    if (current) top.classList.remove("sh-" + current);
    current = theme;
    if (theme) top.classList.add("sh-" + theme);
    top.setAttribute("data-sh-theme", theme || "");
    if (!armed) {
      /* arm the CSS cross-fade only once the first theme is on, so
         the initial paint never animates pills -> detroit */
      armed = true;
      requestAnimationFrame(function () {
        document.documentElement.classList.add("sh-ready");
      });
    }
  }

  /* The probe line sits a third of the viewport down (or just under
     the bar, whichever is deeper): the active section is the last one
     whose top has reached it. A shallower probe could never land the
     short final bands — at max scroll the footer's top rests ~35%
     down the screen while the footer fills the view. Recomputed from
     live rects on every observer callback, so a short band (the
     counters) between tall ones still lands its theme. */
  function probe() {
    var y = Math.max(top.getBoundingClientRect().bottom + 24, window.innerHeight * 0.35);
    /* at max scroll the last section's top may never reach the probe
       line (measured: at rest it sits at 478px in an 800px viewport
       while the probe line is at ~280px). Rule: parked at the very
       bottom (within 2px of max scroll) with the last section's top
       in the upper two-thirds of the screen, the last section owns
       the bar. The 2px gate matters: the counters band just above
       it is only ~170px tall and sits within half a viewport of the
       document end, so a wider bottom rule would hand the bar to
       the last section for the counters' whole pass-through window
       and the brutal theme could never land at all. */
    var sh = document.documentElement.scrollHeight;
    var maxScroll = sh - window.innerHeight;
    var lastTop = secs[secs.length - 1].el.getBoundingClientRect().top;
    if (maxScroll > 0 && window.scrollY >= maxScroll - 2 && lastTop < window.innerHeight * 0.62) {
      setTheme(secs[secs.length - 1].theme);
      return;
    }
    var theme = secs[0].theme;
    for (var i = 0; i < secs.length; i++) {
      if (secs[i].el.getBoundingClientRect().top <= y) theme = secs[i].theme;
    }
    setTheme(theme);
  }

  var io = new IntersectionObserver(probe, {
    rootMargin: "-60px 0px -45% 0px", threshold: 0
  });
  secs.forEach(function (s) { io.observe(s.el); });

  /* belt and braces: a rAF-throttled scroll pass covers fast flicks
     that can jump a short band between observer callbacks */
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; probe(); });
  }, { passive: true });
  window.addEventListener("resize", probe);
  probe();

  window.__sectionHeaderTest = {
    theme: function () { return current; },
    probe: probe,
    sections: secs.map(function (s) { return s.theme; })
  };
})();
