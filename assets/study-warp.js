/* study-warp.js — pointer parallax for the Study poster (progressive
   enhancement only). Sets --px/--py (-1..1) on each .opener and
   --bx/--by on the book stage from a rAF-throttled pointer listener;
   the CSS turns those into small transform offsets on the sparkle
   layer, the gloss tab, and the 3D book's tilt. Transform-only.
   No-op on coarse pointers or under prefers-reduced-motion; the page
   is complete and fully static without this file. */
(function () {
  "use strict";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  var openers = document.querySelectorAll(".opener");
  var stage = document.querySelector(".book-stage");
  if (!openers.length && !stage) return;
  var ticking = false, lastEv = null;
  function rel(el, e) {
    var r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight || r.width === 0) return null;
    return {
      x: Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2)),
      y: Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2))
    };
  }
  function apply() {
    ticking = false;
    if (!lastEv) return;
    openers.forEach(function (op) {
      var p = rel(op, lastEv);
      if (!p) return;
      op.style.setProperty("--px", p.x.toFixed(3));
      op.style.setProperty("--py", p.y.toFixed(3));
    });
    if (stage) {
      var b = rel(stage, lastEv);
      if (b) {
        stage.style.setProperty("--bx", b.x.toFixed(3));
        stage.style.setProperty("--by", b.y.toFixed(3));
      }
    }
  }
  window.addEventListener("pointermove", function (e) {
    lastEv = e;
    if (!ticking) { ticking = true; window.requestAnimationFrame(apply); }
  }, { passive: true });
  window.__studyWarpTest = { parallax: true };
})();
