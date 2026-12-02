/* story.js — The Researcher, de-boring pass (2026-12-02).
   Progressive enhancement only: the page is fully composed and readable
   with this file disabled (toys.js photo drag is a separate, older
   layer). Adds keepsake-drawer toggling (drawers ship open in the DOM,
   the enhance.js tabs pattern), the backstory stop jumper, the
   scroll-drawn timeline thread with pin pops, the doodle draw-in,
   gentle reveals whose hidden state this script alone applies, and
   the album plate viewer. Viewer captions are read from each photo's
   own figcaption; nothing is created or rewritten. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;

  /* ---------- keepsake drawers ---------- */
  document.querySelectorAll(".keepsake-btn").forEach(function (btn) {
    var box = document.getElementById(btn.getAttribute("aria-controls"));
    if (!box) return;
    function setOpen(open, animate) {
      box.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open && animate && !reduced) {
        box.classList.remove("keepsake-in");
        void box.offsetWidth;
        box.classList.add("keepsake-in");
      }
    }
    setOpen(false, false);
    btn.addEventListener("click", function () { setOpen(box.hidden, true); });
  });

  /* ---------- reveals (hidden state exists only if we add it) ---------- */
  if (!reduced && hasIO) {
    var rv = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("db-in"); rv.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".story-block, .thesis-card, .contents-spread").forEach(function (el) {
      el.classList.add("db-rv");
      rv.observe(el);
    });
  }

  /* ---------- timeline: drawn thread + pin pops + stop jumper ---------- */
  var timeline = document.querySelector(".timeline");
  var entries = Array.prototype.slice.call(document.querySelectorAll(".timeline-entry"));
  if (timeline && entries.length) {
    if (!reduced && hasIO) {
      var pinIO = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("tl-in"); pinIO.unobserve(en.target); }
        });
      }, { threshold: 0.35 });
      entries.forEach(function (e) { pinIO.observe(e); });

      var fill = document.createElement("div");
      fill.className = "timeline-fill";
      fill.setAttribute("aria-hidden", "true");
      timeline.appendChild(fill);
      var ticking = false;
      function draw() {
        var r = timeline.getBoundingClientRect();
        var mid = window.innerHeight * 0.62;
        var p = (mid - r.top) / r.height;
        p = Math.max(0, Math.min(1, p));
        fill.style.height = (p * r.height) + "px";
        ticking = false;
      }
      window.addEventListener("scroll", function () {
        if (!ticking) { ticking = true; window.requestAnimationFrame(draw); }
      }, { passive: true });
      window.addEventListener("resize", draw);
      draw();
    }
    document.querySelectorAll(".stop-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var target = document.getElementById(chip.getAttribute("data-stop"));
        if (!target) return;
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
        chip.classList.add("stop-hit");
        target.classList.add("pin-flash");
        window.setTimeout(function () {
          chip.classList.remove("stop-hit");
          target.classList.remove("pin-flash");
        }, 1300);
      });
    });
  }

  /* ---------- the doodle draws itself ---------- */
  var doodle = document.querySelector(".ix-doodle");
  if (doodle && !reduced && hasIO) {
    var paths = doodle.querySelectorAll("path");
    paths.forEach(function (p) {
      var len = p.getTotalLength();
      p.style.strokeDasharray = len + "";
      p.style.strokeDashoffset = len + "";
      p.style.transition = "stroke-dashoffset 1.1s ease 0.1s";
    });
    var dIO = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) {
          paths.forEach(function (p) { p.style.strokeDashoffset = "0"; });
          dIO.disconnect();
        }
      });
    }, { threshold: 0.4 });
    dIO.observe(doodle);
  }

  /* ---------- album plate viewer ---------- */
  var frames = Array.prototype.slice.call(document.querySelectorAll(".photo-frame")).filter(function (f) {
    return f.querySelector("img") && f.querySelector("[data-plate-view]");
  });
  if (!frames.length) return;
  var viewer = document.createElement("div");
  viewer.className = "plate-viewer";
  viewer.hidden = true;
  viewer.setAttribute("role", "dialog");
  viewer.setAttribute("aria-modal", "true");
  viewer.setAttribute("aria-label", "Plate viewer");
  viewer.innerHTML =
    "<div class=\"pv-frame\">" +
      "<div class=\"pv-stage\"><img alt=\"\"></div>" +
      "<p class=\"pv-cap\"></p>" +
      "<div class=\"pv-bar\">" +
        "<button type=\"button\" class=\"pv-btn pv-prev\">PREV</button>" +
        "<button type=\"button\" class=\"pv-btn pv-zoom-btn\">ZOOM</button>" +
        "<button type=\"button\" class=\"pv-btn pv-next\">NEXT</button>" +
        "<button type=\"button\" class=\"pv-btn pv-close\">CLOSE</button>" +
      "</div>" +
    "</div>";
  document.body.appendChild(viewer);
  var stage = viewer.querySelector(".pv-stage");
  var vimg = viewer.querySelector("img");
  var vcap = viewer.querySelector(".pv-cap");
  var zoomBtn = viewer.querySelector(".pv-zoom-btn");
  var closeBtn = viewer.querySelector(".pv-close");
  var prevBtn = viewer.querySelector(".pv-prev");
  var nextBtn = viewer.querySelector(".pv-next");
  if (frames.length < 2) { prevBtn.hidden = true; nextBtn.hidden = true; }
  var lastFocus = null, zoomed = false, tx = 0, ty = 0, current = 0;

  function applyTransform() {
    vimg.style.transform = zoomed ? "translate(" + tx + "px," + ty + "px) scale(2)" : "";
  }
  function setZoom(on) {
    zoomed = on; tx = 0; ty = 0;
    stage.classList.toggle("pv-zoom", on);
    zoomBtn.textContent = on ? "FIT" : "ZOOM";
    applyTransform();
  }
  function show(i) {
    current = (i + frames.length) % frames.length;
    var img = frames[current].querySelector("img");
    var cap = frames[current].querySelector(".photo-caption");
    vimg.src = img.currentSrc || img.src;
    vimg.alt = img.alt || "";
    vcap.textContent = cap ? cap.textContent.replace(/\s+/g, " ").trim() : "";
    setZoom(false);
  }
  function openViewer(i) {
    lastFocus = document.activeElement;
    show(i);
    viewer.hidden = false;
    closeBtn.focus();
  }
  function closeViewer() {
    viewer.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  frames.forEach(function (f, i) {
    f.querySelector("[data-plate-view]").addEventListener("click", function () { openViewer(i); });
  });
  closeBtn.addEventListener("click", closeViewer);
  prevBtn.addEventListener("click", function () { show(current - 1); });
  nextBtn.addEventListener("click", function () { show(current + 1); });
  zoomBtn.addEventListener("click", function () { setZoom(!zoomed); });
  viewer.addEventListener("click", function (ev) { if (ev.target === viewer) closeViewer(); });
  document.addEventListener("keydown", function (ev) {
    if (viewer.hidden) return;
    if (ev.key === "Escape") closeViewer();
    else if (ev.key === "ArrowLeft") show(current - 1);
    else if (ev.key === "ArrowRight") show(current + 1);
  });
  var drag = null;
  stage.addEventListener("pointerdown", function (ev) {
    if (!zoomed) return;
    drag = { x: ev.clientX - tx, y: ev.clientY - ty };
    stage.setPointerCapture(ev.pointerId);
  });
  stage.addEventListener("pointermove", function (ev) {
    if (!drag) return;
    var maxX = vimg.clientWidth / 2, maxY = vimg.clientHeight / 2;
    tx = Math.max(-maxX, Math.min(maxX, ev.clientX - drag.x));
    ty = Math.max(-maxY, Math.min(maxY, ev.clientY - drag.y));
    applyTransform();
  });
  ["pointerup", "pointercancel"].forEach(function (t) {
    stage.addEventListener(t, function () { drag = null; });
  });

  window.__storyTest = {
    keepsakes: document.querySelectorAll(".keepsake-btn").length,
    stops: document.querySelectorAll(".stop-chip").length,
    plates: frames.length
  };
})();
