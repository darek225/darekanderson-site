/* XMB UI SKIN — JS half (home page only, see assets/xmb-ui.css).
   Two jobs, both presentation-only:
   1. Sentence-case the chrome text. The XMB sets its labels in
      sentence case, but the shared shell writes its nav/menu text in
      all caps and CSS cannot turn all-caps source into sentence case.
      This rewrites TEXT NODES ONLY (words, facts and hrefs untouched;
      two-letter marks like DA / CD keep their caps). It runs deferred,
      after kit.js / pass3.js have built the header, and never touches
      the header clock's subtree (retired on this page by the CSS).
   2. The XMB date/time readout in the top-right corner of the hero
      screen, formatted like the XMB ("M/D H:MM", 24-hour) from the
      VISITOR's own clock. Decorative chrome (aria-hidden), updated
      every 15 s; under reduced motion it is set once and left alone,
      matching the header clock's behaviour on other pages. */
(function () {
  "use strict";

  var PROTECT = { WILDCLASH: "WildClash" }; /* brand casing survives */
  function recase(text) {
    return text.replace(/[A-Za-z]+/g, function (word) {
      if (PROTECT[word]) return PROTECT[word];
      if (word.length <= 2) return word;
      if (word === word.toUpperCase()) return word.charAt(0) + word.slice(1).toLowerCase();
      return word;
    });
  }
  function recaseTree(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        return node.parentElement && node.parentElement.closest(".p3-clock")
          ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (t) { t.nodeValue = recase(t.nodeValue); });
  }
  recaseTree(document.querySelector(".kit-top"));
  recaseTree(document.querySelector(".kit-marquee"));
  recaseTree(document.querySelector(".ah-menu"));
  recaseTree(document.querySelector(".ah-scroll"));

  var win = document.getElementById("ah-window");
  if (win) {
    var clock = document.createElement("div");
    clock.id = "xmb-clock";
    clock.setAttribute("aria-hidden", "true");
    win.appendChild(clock);
    function tick() {
      var d = new Date(), mm = d.getMinutes();
      if (mm < 10) mm = "0" + mm;
      clock.textContent = (d.getMonth() + 1) + "/" + d.getDate() + " " + d.getHours() + ":" + mm;
    }
    tick();
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) setInterval(tick, 15000);
  }
})();
