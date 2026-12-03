/* story-garage.js — The Garage (2026-12-02). Progressive enhancement
   for story.html's garage: the bulb's pull-chain (bright work-light /
   dim evening mood), hanging tools that sway when the pointer brushes
   them, a whisper of parallax across the room's layers, the workbench
   toolbox whose drawer is the landscaper's keepsake (its state is the
   keepsake's own hidden state, driven by story.js's buttons), and a
   sheet reader that pulls a pinned sheet forward to read. The page is
   complete and readable with this file disabled. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var garage = document.getElementById("garage");
  if (!garage) return;

  /* ---------- pull-chain: bright <-> dim ---------- */
  var chain = document.getElementById("gr-chain");
  if (chain) {
    chain.addEventListener("click", function () {
      var dim = garage.classList.toggle("mood-dim");
      chain.setAttribute("aria-pressed", dim ? "true" : "false");
      if (!reduced) {
        chain.classList.remove("pulled");
        void chain.offsetWidth;
        chain.classList.add("pulled");
      }
    });
  }

  /* ---------- tools sway when brushed ---------- */
  if (!reduced) {
    document.querySelectorAll(".gr-tools .tool").forEach(function (tool) {
      tool.addEventListener("pointerenter", function () {
        if (tool.classList.contains("swaying")) return;
        tool.classList.add("swaying");
        tool.addEventListener("animationend", function h() {
          tool.classList.remove("swaying");
          tool.removeEventListener("animationend", h);
        });
      });
    });
  }

  /* ---------- parallax: light and decor drift, sheets stay put ---- */
  var fine = window.matchMedia("(pointer: fine)").matches;
  if (!reduced && fine) {
    var glow = garage.querySelector(".gr-glow");
    var cone = garage.querySelector(".gr-cone");
    var decors = garage.querySelectorAll(".gr-decor:not(.gr-crates), .gr-tools");
    var ticking = false, px = 0, py = 0;
    function apply() {
      ticking = false;
      if (glow) glow.style.transform = "translateX(calc(-50% + " + (px * 16).toFixed(1) + "px)) translateY(" + (py * 8).toFixed(1) + "px)";
      if (cone) cone.style.transform = "translateX(calc(-50% + " + (px * 10).toFixed(1) + "px))";
      decors.forEach(function (d) {
        d.style.transform = "translate3d(" + (px * 6).toFixed(1) + "px," + (py * 4).toFixed(1) + "px,0)";
      });
    }
    garage.addEventListener("pointermove", function (ev) {
      var r = garage.getBoundingClientRect();
      px = ((ev.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
      py = ((ev.clientY - r.top) / Math.max(1, r.height)) * 2 - 1;
      if (!ticking) { ticking = true; window.requestAnimationFrame(apply); }
    });
    garage.addEventListener("pointerleave", function () {
      px = 0; py = 0;
      if (!ticking) { ticking = true; window.requestAnimationFrame(apply); }
    });
  }

  /* ---------- the toolbox drawer = the landscaper's keepsake ------ */
  var box = document.getElementById("keep-landscaper");
  var toolbox = document.getElementById("toolbox");
  var lid = document.getElementById("toolbox-lid");
  var sheetBtn = document.querySelector('[aria-controls="keep-landscaper"].keepsake-btn');
  function syncDrawer(animate) {
    if (!box || !toolbox) return;
    var open = !box.hidden;
    toolbox.classList.toggle("drawer-shut", !open);
    if (lid) lid.setAttribute("aria-expanded", open ? "true" : "false");
    if (open && animate && !reduced) {
      toolbox.classList.remove("drawer-in");
      void toolbox.offsetWidth;
      toolbox.classList.add("drawer-in");
    }
  }
  if (box && toolbox) {
    new MutationObserver(function () { syncDrawer(true); })
      .observe(box, { attributes: true, attributeFilter: ["hidden"] });
    syncDrawer(false);
    if (lid && sheetBtn) {
      lid.addEventListener("click", function () { sheetBtn.click(); });
    }
    if (sheetBtn) {
      sheetBtn.addEventListener("click", function () {
        window.requestAnimationFrame(function () {
          if (!box.hidden) toolbox.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
        });
      });
    }
  }

  /* ---------- sheet reader: pull a sheet off the board ------------ */
  var sheets = Array.prototype.slice.call(document.querySelectorAll(".garage .sheet"));
  if (!sheets.length) return;
  var reader = document.createElement("div");
  reader.className = "sheet-reader";
  reader.hidden = true;
  reader.setAttribute("role", "dialog");
  reader.setAttribute("aria-modal", "true");
  reader.setAttribute("aria-label", "Sheet reader");
  reader.innerHTML = "<div class=\"sr-sheet\"><button type=\"button\" class=\"sr-close\">CLOSE</button><div class=\"sr-body\"></div></div>";
  document.body.appendChild(reader);
  var srBody = reader.querySelector(".sr-body");
  var srClose = reader.querySelector(".sr-close");
  var lastFocus = null;

  function openReader(sheet) {
    lastFocus = document.activeElement;
    srBody.innerHTML = "";
    var clone = sheet.cloneNode(true);
    clone.removeAttribute("id");
    clone.classList.remove("sheet");
    clone.removeAttribute("style");
    clone.querySelectorAll("[id]").forEach(function (n) { n.removeAttribute("id"); });
    clone.querySelectorAll(".sheet-read").forEach(function (n) { n.remove(); });
    clone.querySelectorAll(".keepsake").forEach(function (k) {
      k.hidden = false;
      var wrap = k.parentElement;
      var btn = wrap ? wrap.querySelector(".keepsake-btn") : null;
      if (btn) {
        btn.setAttribute("aria-expanded", "true");
        btn.addEventListener("click", function () {
          k.hidden = !k.hidden;
          btn.setAttribute("aria-expanded", k.hidden ? "false" : "true");
        });
      }
    });
    clone.querySelectorAll("[data-plate-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        closeReader();
        var frame = btn.closest(".photo-frame");
        var src = null;
        document.querySelectorAll(".photo-frame").forEach(function (f) {
          if (frame && f.querySelector("img") && frame.querySelector("img") &&
              f.querySelector("img").getAttribute("src") === frame.querySelector("img").getAttribute("src")) src = f;
        });
        var orig = (src || document).querySelector("[data-plate-view]");
        if (orig) orig.click();
      });
    });
    srBody.appendChild(clone);
    reader.hidden = false;
    document.body.style.overflow = "hidden";
    srClose.focus();
  }
  function closeReader() {
    reader.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  sheets.forEach(function (sheet) {
    var tab = document.createElement("button");
    tab.type = "button";
    tab.className = "sheet-read";
    tab.textContent = "READ";
    tab.setAttribute("aria-label", "Pull this sheet forward to read");
    tab.addEventListener("click", function () { openReader(sheet); });
    sheet.appendChild(tab);
  });
  srClose.addEventListener("click", closeReader);
  reader.addEventListener("click", function (ev) { if (ev.target === reader) closeReader(); });
  document.addEventListener("keydown", function (ev) {
    if (!reader.hidden && ev.key === "Escape") closeReader();
  });

  window.__garageTest = {
    sheets: sheets.length,
    dim: function () { return garage.classList.contains("mood-dim"); },
    drawerOpen: function () { return box ? !box.hidden : null; }
  };
})();
