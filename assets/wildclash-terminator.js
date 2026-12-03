/* WILDCLASH — TERMINATOR VISION (page-specific; loads last on work/wildclash.html)
   Jobs:
   1. NO POPUPS, ever, on this page (standing rule): remove kit.js's hire-me
      pill + any popup veil, and keep removing them if anything re-adds them.
   2. De-tab the case file: enhance.js turns .case-tabs into a tab widget and
      hides 3 of 4 sections. Reading wins: strip the tablist, unhide all
      panels, stack them.
   3. Pixel endoskull (own SVG pixel art, homage motif) in the header.
   4. Glitch slices for the H1 (CSS animates; this just clones the text).
   5. Targeting computer: SCAN cycles lock-on across the case sections;
      target buttons + section hover drive the HUD readout. All readout
      facts are copied from this page's own copy.
   6. Gun-sight reticle on the hero playfield (round 4): follows the
      pointer over the machine-hall plate like the cabinet gun it is.
      Fine pointers only, never under reduced motion; without JS the
      reticle stays parked at screen center and the cursor stays. */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. popup purge ---------- */
  function purge() {
    document.querySelectorAll(".hire-pill, .pop-veil").forEach(function (n) { n.remove(); });
  }
  purge();
  if ("MutationObserver" in window) {
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        for (var j = 0; j < muts[i].addedNodes.length; j++) {
          var n = muts[i].addedNodes[j];
          if (n.nodeType === 1 && (n.classList.contains("hire-pill") || n.classList.contains("pop-veil"))) { purge(); return; }
        }
      }
    });
    mo.observe(document.body, { childList: true });
  }

  /* ---------- 2. de-tab: every section visible, stacked ---------- */
  document.querySelectorAll(".case-tabs").forEach(function (root) {
    var list = root.querySelector(".tab-list");
    if (list) list.remove();
    root.querySelectorAll(".tab-panel").forEach(function (p) {
      p.hidden = false;
      p.removeAttribute("role");
      p.removeAttribute("aria-labelledby");
    });
  });

  /* ---------- 3. pixel endoskull ---------- */
  var SKULL = [
    "....########....",
    "..############..",
    ".##############.",
    ".##..######..##.",
    ".#............#.",
    ".#.RR.####.RR.#.",
    ".#.RR.####.RR.#.",
    ".#....#..#....#.",
    "..#...#..#...#..",
    "..##..####..##..",
    "...###.##.###...",
    "...#.#.##.#.#...",
    "...#.#.##.#.#...",
    "....########....",
    ".....#....#....."
  ];
  var COLORS = { "#": "#c7ccd4", "R": "#ff2a1e" };
  var mount = document.querySelector(".wc-endo");
  if (mount) {
    var rects = "";
    for (var y = 0; y < SKULL.length; y++) {
      for (var x = 0; x < SKULL[y].length; x++) {
        var c = COLORS[SKULL[y][x]];
        if (c) rects += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + c + '"/>';
      }
    }
    mount.innerHTML = '<svg viewBox="0 0 16 ' + SKULL.length + '" role="img" aria-label="Pixel-art endoskeleton skull">' + rects + "</svg>";
  }

  /* ---------- 4. H1 glitch slices ---------- */
  var title = document.querySelector(".chapter-title");
  if (title && !reduce) {
    var titleText = title.textContent;
    ["g1", "g2"].forEach(function (cls) {
      var s = document.createElement("span");
      s.className = "wc-glitch " + cls;
      s.setAttribute("aria-hidden", "true");
      s.textContent = titleText;
      title.appendChild(s);
    });
  }

  /* ---------- 4b. starfield strips (round 2): JS-scattered twinkling stars.
     The strips are their own decorative bands — no text ever sits on them.
     With JS off the strips still show the sprite + gradient field. ---------- */
  document.querySelectorAll(".wc-stars").forEach(function (field) {
    var frag = document.createDocumentFragment();
    for (var s = 0; s < 42; s++) {
      var star = document.createElement("i");
      var size = Math.random() < 0.22 ? 3 : 2;
      star.style.left = (Math.random() * 98).toFixed(1) + "%";
      star.style.top = (4 + Math.random() * 44).toFixed(0) + "px";
      star.style.width = size + "px";
      star.style.height = size + "px";
      var roll = Math.random();
      if (roll > 0.86) star.className = "r"; else if (roll > 0.72) star.className = "a";
      star.style.animationDelay = (Math.random() * 2.8).toFixed(2) + "s";
      star.style.animationDuration = (2 + Math.random() * 2.4).toFixed(2) + "s";
      frag.appendChild(star);
    }
    field.appendChild(frag);
  });

  /* ---------- 6. gun-sight reticle over the playfield ---------- */
  var heroFig = document.querySelector(".wc-hero-art");
  var reticle = heroFig ? heroFig.querySelector(".wc-reticle") : null;
  if (heroFig && reticle && !reduce &&
      window.matchMedia && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    heroFig.classList.add("wc-aim");
    heroFig.addEventListener("pointermove", function (e) {
      var r = heroFig.getBoundingClientRect();
      reticle.style.left = (e.clientX - r.left) + "px";
      reticle.style.top = (e.clientY - r.top) + "px";
    });
    heroFig.addEventListener("pointerleave", function () {
      reticle.style.left = "";
      reticle.style.top = "";
    });
  }

  /* ---------- 5. targeting computer ---------- */
  var readout = document.getElementById("wc-readout");
  var scanBtn = document.getElementById("wc-scan-btn");
  if (!readout) return;

  var TARGETS = [
    { id: "panel-built", name: "TARGET 01 // THE BUILD", lines: [
      '<span class="wc-r">TARGET LOCK:</span> <span class="wc-w">THE BUILD</span>',
      "PUBLISH SLOTS ......... 09:00 + 17:00 ET, TWO SHORTS A DAY",
      "PIPELINE .............. SCRIPTS / FOOTAGE / EDIT / CAPTIONS / SOUND / PUBLISH",
      '<span class="wc-a">THREAT ASSESSMENT:</span> FULLY AUTOMATED. HUMAN INPUT: ZERO.'
    ]},
    { id: "panel-broke", name: "TARGET 02 // WHAT BROKE", lines: [
      '<span class="wc-r">TARGET LOCK:</span> <span class="wc-w">WHAT BROKE</span>',
      "DAMAGE ................ VM REPLACED; EPISODES KILLED MID-RENDER; TIMERS WIPED",
      "WORST NIGHT ........... EPISODE BANK 0 OF 3; ONE PUBLISH SLOT LOST",
      '<span class="wc-a">RECOVERY:</span> CANONICAL TIMER REINSTALL; BANK REFILLS AHEAD OF SCHEDULE.'
    ]},
    { id: "panel-judge", name: "TARGET 03 // HOW IT IS JUDGED", lines: [
      '<span class="wc-r">TARGET LOCK:</span> <span class="wc-w">HOW IT IS JUDGED</span>',
      "JUDGE ................. THE FACTORY HEARTBEAT, TIMESTAMPED EVERY CYCLE",
      "WATCHDOG .............. WAKES THE OPERATOR ONLY ON STALE HEARTBEAT OR LOW BANK",
      '<span class="wc-a">SECOND OPINION:</span> CHEAP MODEL, LOGGED. THE DETERMINISTIC GATE STAYS IN CHARGE.'
    ]},
    { id: "panel-results", name: "TARGET 04 // RESULTS", lines: [
      '<span class="wc-r">TARGET LOCK:</span> <span class="wc-w">RESULTS</span>',
      "AS OF ................. NOV 16, 2026 WEEKLY REVIEW",
      "SUBSCRIBERS 51 ........ VIEWS 37,569 ........ FACTORY 14 OF 14",
      '<span class="wc-a">BANK 3 OF 3 ........ ESCAPES: ZERO.</span>'
    ]},
    { id: null, name: "TARGET 05 // THE CHANNEL", lines: [
      '<span class="wc-r">TARGET LOCK:</span> <span class="wc-w">THE CHANNEL</span>',
      "COORDINATES ........... YOUTUBE.COM/@WILDCLASHARENAHQ",
      "STATUS ................ LIVE PIPELINE // PROOF OF CONCEPT",
      '<span class="wc-a">DIRECTIVE:</span> TWO VIDEOS A DAY. THE OPERATOR NEVER TOUCHES IT.'
    ]}
  ];

  var current = -1;
  var typing = null;
  function showTarget(i) {
    current = i;
    var t = TARGETS[i];
    document.querySelectorAll(".wc-target-btn").forEach(function (b, bi) {
      b.setAttribute("aria-pressed", bi === i ? "true" : "false");
    });
    document.querySelectorAll(".tab-panel.wc-locked").forEach(function (p) { p.classList.remove("wc-locked"); });
    var panel = t.id ? document.getElementById(t.id) : null;
    if (panel) { void panel.offsetWidth; panel.classList.add("wc-locked"); }
    var full = t.lines.join("\n");
    function addCursor() {
      var cur = document.createElement("span");
      cur.className = "wc-cursor";
      cur.setAttribute("aria-hidden", "true");
      cur.textContent = "█";
      readout.appendChild(cur);
    }
    if (reduce) { readout.innerHTML = full; addCursor(); return; }
    /* staggered line render: first line lands instantly, rest tick in */
    if (typing) window.clearInterval(typing);
    readout.innerHTML = "";
    var li = 0;
    function nextLine() {
      if (li >= t.lines.length) { window.clearInterval(typing); typing = null; addCursor(); return; }
      var div = document.createElement("div");
      div.innerHTML = t.lines[li];
      readout.appendChild(div);
      li++;
    }
    nextLine();
    typing = window.setInterval(nextLine, 150);
  }

  document.querySelectorAll(".wc-target-btn").forEach(function (btn, i) {
    btn.addEventListener("click", function () { showTarget(i); });
  });
  if (scanBtn) {
    scanBtn.addEventListener("click", function () { showTarget((current + 1) % TARGETS.length); });
  }
  TARGETS.forEach(function (t, i) {
    if (!t.id) return;
    var panel = document.getElementById(t.id);
    if (panel) panel.addEventListener("pointerenter", function () { if (current !== i) showTarget(i); });
  });

  showTarget(3); /* open locked on RESULTS: the numbers page visitors want */
  window.__wcTermTest = {
    panelsVisible: function () {
      return Array.prototype.every.call(document.querySelectorAll(".tab-panel"), function (p) { return !p.hidden; });
    },
    popups: function () { return document.querySelectorAll(".hire-pill, .pop-veil").length; },
    lock: function (i) { showTarget(i); return readout.children.length > 0 || readout.textContent.length > 0; },
    reticle: function () { return !!document.querySelector(".wc-reticle"); },
    targets: TARGETS.length
  };
})();
