/* CONTACT // XBOX DASHBOARD selection model (contact-xbox lane, 2026-12-02).
   Progressive enhancement only: the menu entries are plain links and
   the detail panel ships with the Email channel already filled in, so
   the page is complete with this file absent. With JS, hovering or
   focusing an entry moves the dashboard selection highlight and the
   Channel panel follows; ArrowUp / ArrowDown walk the selection the
   way the dashboard's D-pad did. No intro, no gating, nothing plays. */
(function () {
  "use strict";
  var items = Array.prototype.slice.call(document.querySelectorAll(".xb-item"));
  if (!items.length) return;
  var slotEl = document.getElementById("xb-detail-slot");
  var nameEl = document.getElementById("xb-detail-name");
  var valueEl = document.getElementById("xb-detail-value");
  var noteEl = document.getElementById("xb-detail-note");
  var slots = ["A", "B", "C", "D"];

  function select(item, focus) {
    items.forEach(function (it) { it.classList.toggle("xb-sel", it === item); });
    var i = items.indexOf(item);
    if (slotEl) slotEl.textContent = "Slot " + (slots[i] || "");
    if (nameEl) nameEl.textContent = item.getAttribute("data-name") || "";
    if (valueEl) valueEl.textContent = item.getAttribute("data-value") || "";
    if (noteEl) noteEl.textContent = item.getAttribute("data-note") || "";
    if (focus) item.focus();
  }

  items.forEach(function (item) {
    item.addEventListener("pointerenter", function () { select(item, false); });
    item.addEventListener("focus", function () { select(item, false); });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    var cur = items.indexOf(document.activeElement);
    if (cur === -1) return;
    e.preventDefault();
    var next = e.key === "ArrowDown"
      ? Math.min(cur + 1, items.length - 1)
      : Math.max(cur - 1, 0);
    select(items[next], true);
  });

  window.__xbTest = { items: items.length, select: select };
})();
