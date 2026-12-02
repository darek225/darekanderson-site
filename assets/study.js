/* study.js — From The Study, de-boring pass (2026-12-02).
   Progressive enhancement only: the page is fully composed and readable
   with this file disabled. Adds catalog-drawer toggling (drawers ship
   open in the DOM, exactly like enhance.js case-file tabs ship stacked),
   the specimen loupe + plate viewer for PLATE 01, and gentle scroll
   reveals whose hidden state is applied by this script alone.
   No content is created or rewritten; the viewer caption is read from
   the plate's own figcaption. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var hasIO = "IntersectionObserver" in window;

  /* ---------- catalog drawers ---------- */
  document.querySelectorAll(".consult-btn").forEach(function (btn) {
    var drawer = document.getElementById(btn.getAttribute("aria-controls"));
    if (!drawer) return;
    function setOpen(open, animate) {
      drawer.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open && animate && !reduced) {
        drawer.classList.remove("drawer-in");
        void drawer.offsetWidth;
        drawer.classList.add("drawer-in");
      }
    }
    setOpen(false, false); /* JS on: entries start consulted-closed, as tabs do */
    btn.addEventListener("click", function () {
      setOpen(drawer.hidden, true);
    });
  });

  /* ---------- scroll reveals (hidden state exists only if we add it) ---------- */
  if (!reduced && hasIO) {
    var rv = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("db-in"); rv.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".study-contents, .scrap, .xref-log").forEach(function (el) {
      el.classList.add("db-rv");
      rv.observe(el);
    });
  }

  /* ---------- the plate: loupe + viewer ---------- */
  var frame = document.querySelector(".plate-frame");
  if (!frame) return;
  var img = frame.querySelector("img");
  if (!img) return;
  var caption = frame.querySelector(".photo-caption");

  if (finePointer) {
    frame.classList.add("loupe-on");
    var loupe = document.createElement("div");
    loupe.className = "loupe";
    loupe.setAttribute("aria-hidden", "true");
    frame.appendChild(loupe);
    var ZOOM = 2;
    function place(ev) {
      var r = img.getBoundingClientRect();
      var x = ev.clientX - r.left, y = ev.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) { loupe.style.display = "none"; return; }
      var fr = frame.getBoundingClientRect();
      loupe.style.display = "block";
      loupe.style.backgroundImage = "url(\"" + (img.currentSrc || img.src) + "\")";
      loupe.style.backgroundSize = (r.width * ZOOM) + "px " + (r.height * ZOOM) + "px";
      loupe.style.backgroundPosition = (-(x * ZOOM - 75)) + "px " + (-(y * ZOOM - 75)) + "px";
      var lx = ev.clientX - fr.left - 75, ly = ev.clientY - fr.top - 75;
      lx = Math.max(-10, Math.min(lx, fr.width - 140));
      ly = Math.max(-10, Math.min(ly, fr.height - 140));
      loupe.style.left = lx + "px";
      loupe.style.top = ly + "px";
    }
    img.addEventListener("pointermove", place);
    img.addEventListener("pointerleave", function () { loupe.style.display = "none"; });
  }

  /* viewer overlay */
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
        "<button type=\"button\" class=\"pv-btn pv-zoom-btn\">ZOOM</button>" +
        "<button type=\"button\" class=\"pv-btn pv-close\">CLOSE</button>" +
      "</div>" +
    "</div>";
  document.body.appendChild(viewer);
  var stage = viewer.querySelector(".pv-stage");
  var vimg = viewer.querySelector("img");
  var vcap = viewer.querySelector(".pv-cap");
  var zoomBtn = viewer.querySelector(".pv-zoom-btn");
  var closeBtn = viewer.querySelector(".pv-close");
  var lastFocus = null, zoomed = false, tx = 0, ty = 0;

  function applyTransform() {
    vimg.style.transform = zoomed ? "translate(" + tx + "px," + ty + "px) scale(2)" : "";
  }
  function setZoom(on) {
    zoomed = on; tx = 0; ty = 0;
    stage.classList.toggle("pv-zoom", on);
    zoomBtn.textContent = on ? "FIT" : "ZOOM";
    applyTransform();
  }
  function openViewer() {
    lastFocus = document.activeElement;
    vimg.src = img.currentSrc || img.src;
    vimg.alt = img.alt || "";
    vcap.textContent = caption ? caption.textContent.replace(/\s+/g, " ").trim() : "";
    setZoom(false);
    viewer.hidden = false;
    closeBtn.focus();
  }
  function closeViewer() {
    viewer.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  var viewBtn = frame.querySelector("[data-plate-view]");
  if (viewBtn) viewBtn.addEventListener("click", openViewer);
  img.addEventListener("click", openViewer);
  closeBtn.addEventListener("click", closeViewer);
  zoomBtn.addEventListener("click", function () { setZoom(!zoomed); });
  viewer.addEventListener("click", function (ev) { if (ev.target === viewer) closeViewer(); });
  document.addEventListener("keydown", function (ev) {
    if (!viewer.hidden && ev.key === "Escape") closeViewer();
  });
  /* pan while zoomed */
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

  window.__studyTest = { drawers: document.querySelectorAll(".consult-btn").length, viewer: true };
})();
