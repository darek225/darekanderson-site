/* Search Aqua parallax: the decorative depth layers drift a few px
   against the pointer and the scroll so the world reads as layered
   water, not a flat backdrop. Transform-only, rAF-lerped, and fully
   off under prefers-reduced-motion. Presentation only — it never
   touches search behavior or content. */
(function () {
  "use strict";
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var layers = Array.prototype.slice.call(document.querySelectorAll(".aqua-layer, .aqua-front"));
  if (!layers.length) return;
  var tx = 0, ty = 0, ts = 0;      /* targets: pointer x/y, scroll */
  var cx = 0, cy = 0, cs = 0;      /* current (lerped) values */
  var running = false;

  function frame() {
    cx += (tx - cx) * 0.055;
    cy += (ty - cy) * 0.055;
    cs += (ts - cs) * 0.08;
    for (var i = 0; i < layers.length; i++) {
      var d = parseFloat(layers[i].getAttribute("data-depth") || "6");
      layers[i].style.transform =
        "translate3d(" + (cx * d).toFixed(2) + "px," + (cy * d + cs * d * 0.9).toFixed(2) + "px,0)";
    }
    if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002 || Math.abs(ts - cs) > 0.002) {
      requestAnimationFrame(frame);
    } else { running = false; }
  }
  function kick() { if (!running) { running = true; requestAnimationFrame(frame); } }

  window.addEventListener("pointermove", function (e) {
    tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * -1;
    ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * -1;
    kick();
  }, { passive: true });
  window.addEventListener("scroll", function () {
    ts = Math.max(-1, Math.min(0, -window.scrollY / 700));
    kick();
  }, { passive: true });
})();
