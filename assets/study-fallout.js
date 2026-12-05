/* study-fallout.js — THE STUDY TERMINAL view model (progressive
   enhancement only). See STUDY_FALLOUT_PLAN.md v2 §4.
   The screen ships with every entry present and readable in the DOM
   (no-JS = the whole page, stacked in order). With JS, the screen
   becomes a terminal: the CONTENTS block is the entry INDEX;
   selecting an entry shows that entry alone on the screen, with a
   RETURN TO INDEX key at its head (and foot, on the long book
   entry); Esc also returns. Deep links keep working — a view hash
   (#entry-book, #latest, ...) opens that entry directly, and view
   changes update the hash. Focus is managed: opening an entry moves
   focus to its heading; returning restores focus to the index row
   that opened it. Also here: the case knob (rotates with page
   scroll) and the book's pointer tilt (the study-warp.js var
   contract, ported). No content is created or rewritten; the only
   DOM additions are the RETURN TO INDEX keys (runtime furniture,
   plan §8) and the state classes on <body>. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var screen = document.querySelector(".screen");
  if (!screen) return;
  var views = Array.prototype.slice.call(screen.querySelectorAll("[data-view]"));
  if (!views.length) return;
  var byId = {};
  views.forEach(function (v) { byId[v.getAttribute("data-view")] = v; });
  var HASHMAP = {
    "entry-book": "entry-book",
    "entry-essays": "entry-essays",
    "entry-offtheclock": "entry-offtheclock",
    "latest": "latest",
    "field-notes": "field-notes"
  };
  var current = "index";
  var lastRow = null;

  /* RETURN TO INDEX keys: one at each entry's head, one at the book
     entry's foot. Runtime furniture — absent without JS, where the
     stacked page needs no way back. */
  views.forEach(function (v) {
    if (v.getAttribute("data-view") === "index") return;
    var mk = function (cls) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "term-back" + (cls ? " " + cls : "");
      b.textContent = "RETURN TO INDEX";
      b.addEventListener("click", function () { goIndex(true); });
      return b;
    };
    v.insertBefore(mk(""), v.firstChild);
    if (v.getAttribute("data-view") === "entry-book") v.appendChild(mk("end"));
  });

  function settle() {
    if (reduced) return;
    screen.classList.remove("view-in");
    void screen.offsetWidth;
    screen.classList.add("view-in");
  }
  screen.addEventListener("animationend", function (e) {
    if (e.target === screen) screen.classList.remove("view-in");
  });

  function show(id, opts) {
    opts = opts || {};
    if (!byId[id]) id = "index";
    current = id;
    views.forEach(function (v) {
      v.hidden = v.getAttribute("data-view") !== id;
    });
    document.body.classList.toggle("term-entry", id !== "index");
    document.body.classList.toggle("term-index", id === "index");
    if (opts.settle !== false) settle();
    if (opts.focus) {
      var head = byId[id].querySelector("h1, h2, h3, .contents-label");
      if (head) {
        head.setAttribute("tabindex", "-1");
        head.focus({ preventScroll: true });
      }
    }
  }

  function goIndex(restoreFocus) {
    show("index", { focus: false });
    if (window.location.hash) {
      history.pushState(null, "", window.location.pathname + window.location.search);
    }
    if (restoreFocus && lastRow && document.contains(lastRow)) {
      lastRow.focus({ preventScroll: true });
    }
  }

  function openFromHash(focus) {
    var id = HASHMAP[window.location.hash.slice(1)];
    if (id) { show(id, { focus: !!focus }); return true; }
    return false;
  }

  /* index rows: intercept only the view rows; #contact keeps its
     shipped anchor behavior (it leaves the screen for the footer). */
  var index = byId["index"];
  if (index) {
    index.querySelectorAll('a[href^="#"]').forEach(function (a) {
      var id = HASHMAP[a.getAttribute("href").slice(1)];
      if (!id) return;
      a.addEventListener("click", function (e) {
        e.preventDefault();
        lastRow = a;
        show(id, { focus: true });
        history.pushState(null, "", "#" + a.getAttribute("href").slice(1));
        var unit = document.querySelector(".unit");
        if (unit) unit.scrollIntoView({ block: "start", behavior: reduced ? "auto" : "smooth" });
      });
    });
  }

  window.addEventListener("hashchange", function () {
    var id = HASHMAP[window.location.hash.slice(1)];
    if (id && id !== current) show(id, { focus: false });
    if (!id && !window.location.hash && current !== "index") show("index", { focus: false });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && current !== "index") goIndex(true);
  });

  /* initial state: a view hash opens that entry directly */
  if (!openFromHash(false)) {
    show("index", { settle: false });
  } else {
    /* LAYOUT FIX 2026-12-05 (D1b): the browser's own anchor scroll ran
       against the stacked no-JS layout, before the other views were
       hidden; once the screen collapses to the single entry, the parked
       scroll position overshoots the entry's head (measured ~85px on
       phones: the RETURN key, kicker and title top land above the
       viewport). Re-anchor on the now-visible entry so a deep link
       lands on its head, the way the row-click path already lands via
       the unit. Instant, so reduced-motion is unaffected. The first
       correction can itself be overridden when the webfonts land and
       the browser adjusts the scroll for the grown layout, so when the
       fonts settle, re-anchor once more, but only if the head is still
       cut off and the reader has not taken the scroll over. */
    var hv = byId[HASHMAP[window.location.hash.slice(1)]];
    if (hv) {
      var anchorHead = function () { hv.scrollIntoView({ block: "start", behavior: "auto" }); };
      anchorHead();
      var userTookScroll = false;
      ["wheel", "touchstart", "pointerdown", "keydown"].forEach(function (ev) {
        window.addEventListener(ev, function () { userTookScroll = true; }, { passive: true, once: true });
      });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
          if (userTookScroll || current === "index") return;
          var head = hv.querySelector(".term-back") || hv;
          if (head.getBoundingClientRect().top < -1) anchorHead();
        });
      }
    }
  }

  /* ---------- the detent knob: rotates with page scroll (M3) ---------- */
  var knob = document.querySelector(".knob");
  if (knob && !reduced) {
    var ktick = false;
    var turn = function () {
      ktick = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var f = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      knob.style.setProperty("--knob", (-78 + 156 * f).toFixed(1) + "deg");
    };
    window.addEventListener("scroll", function () {
      if (!ktick) { ktick = true; window.requestAnimationFrame(turn); }
    }, { passive: true });
    turn();
  }

  /* ---------- the book tilt (M6, ported var contract) ---------- */
  if (!reduced && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var stage = document.querySelector(".book-stage");
    if (stage) {
      var ticking = false, lastEv = null;
      var apply = function () {
        ticking = false;
        if (!lastEv) return;
        var r = stage.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight || r.width === 0) return;
        var x = Math.max(-1, Math.min(1, ((lastEv.clientX - r.left) / r.width - 0.5) * 2));
        var y = Math.max(-1, Math.min(1, ((lastEv.clientY - r.top) / r.height - 0.5) * 2));
        stage.style.setProperty("--bx", x.toFixed(3));
        stage.style.setProperty("--by", y.toFixed(3));
      };
      window.addEventListener("pointermove", function (e) {
        lastEv = e;
        if (!ticking) { ticking = true; window.requestAnimationFrame(apply); }
      }, { passive: true });
    }
  }

  window.__studyFalloutTest = {
    views: views.length,
    current: function () { return current; },
    show: show
  };
})();
