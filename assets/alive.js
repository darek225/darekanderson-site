/* alive.js - "Alive" pass companion. Adds: page class for per-page CSS
   scoping, IntersectionObserver pause/inview toggling, and a few small
   era-true decorative injections. Everything is additive and defensive:
   any failure leaves the page exactly as it was. Decorations are
   aria-hidden and pointer-events:none (except the wiki dice, a real
   button). No content is created, hidden, or rewritten. */
(function () {
  "use strict";
  var b = document.body; if (!b) return;
  var file = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "");
  var pg = file === "" ? "index" : file;
  b.classList.add("alive-pg-" + pg);
  var rm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var injected = [];
  function el(tag, cls, parent) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    e.setAttribute("aria-hidden", "true");
    if (parent) parent.appendChild(e);
    return e;
  }
  function first(sel) { return document.querySelector(sel); }

  /* ---- injections, keyed by theme/page ---- */
  try {
    if (b.classList.contains("t-gloss") && pg === "index") {
      var band = first(".era-teletext");
      if (band) {
        var strip = el("div", "alive-tele-strip", band);
        for (var i = 0; i < 8; i++) {
          var s = el("span", "", strip);
          s.style.animationDelay = (-0.35 * i) + "s";
        }
        injected.push("teletext-strip");
      }
    }
    if (b.classList.contains("t-forum")) {
      var en = first(".opener .entry-no");
      if (en) { var d = el("span", "alive-dot"); en.insertBefore(d, en.firstChild); injected.push("online-dot"); }
    }
    /* era-commit (2026-12-02): the t-y2k chrome CD-disc and the t-aqua
       macOS traffic-lights injections were removed — Y2K/Aqua ornaments
       on pages that now commit to Mac OS 9 Platinum / NeXTSTEP. */
    if (b.classList.contains("t-medieval")) {
      var mop = first(".opener");
      if (mop) {
        el("div", "alive-candle al-c1", mop);
        el("div", "alive-candle al-c2", mop);
        for (var m = 0; m < 6; m++) {
          var mo = el("span", "alive-mote", mop);
          mo.style.left = (12 + m * 15) + "%";
          mo.style.animationDelay = (-1.5 * m) + "s";
        }
        injected.push("candles", "motes");
      }
    }
    if (b.classList.contains("t-wiki")) {
      var wop = first(".opener");
      if (wop) {
        var dice = document.createElement("button");
        dice.type = "button";
        dice.className = "alive-dice";
        dice.textContent = "\u2684";
        dice.title = "Jump to a random section";
        dice.setAttribute("aria-label", "Jump to a random section");
        wop.appendChild(dice);
        injected.push("dice");
        dice.addEventListener("click", function () {
          var targets = Array.prototype.filter.call(
            document.querySelectorAll(".chapter, .index-card, .project"),
            function (t) { return !wop.contains(t); }
          );
          if (!targets.length) return;
          var pick = targets[Math.floor(Math.random() * targets.length)];
          dice.classList.remove("alive-rolling");
          void dice.offsetWidth;
          dice.classList.add("alive-rolling");
          window.setTimeout(function () {
            pick.scrollIntoView({ behavior: rm ? "auto" : "smooth", block: "start" });
          }, rm ? 0 : 420);
        });
      }
    }
  } catch (e) { /* decorations are optional; page must never break */ }

  /* ---- off-screen pause + inview triggers ---- */
  var watchSel = ".opener,.index-card,.project,.note,.job,.job-card,.scrap,.entry,.row,.colophon-stamp," +
    ".era-band .sec-head,.era-band .card,.era-band .scrap,.era-band .doors,.era-band .counter-strip,.era-band .term";
  var watched = Array.prototype.slice.call(document.querySelectorAll(watchSel));
  if ("IntersectionObserver" in window && !rm) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en2) {
        en2.target.classList.toggle("alive-paused", !en2.isIntersecting);
        if (en2.isIntersecting) en2.target.classList.add("alive-inview");
      });
    }, { rootMargin: "60px 0px" });
    watched.forEach(function (w) { io.observe(w); });
  } else {
    watched.forEach(function (w) { w.classList.add("alive-inview"); });
  }

  window.__aliveTest = { pg: pg, watched: watched.length, injected: injected.slice(), reducedMotion: !!rm };
})();
