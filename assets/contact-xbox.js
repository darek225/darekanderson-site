/* CONTACT // XBOX DASHBOARD selection model (fidelity build, 2026-12-03;
   Memory panel build, xbox-left lane, 2026-12-05). Progressive
   enhancement only: the channel bars and the Memory panel's save
   blocks are plain links and the panel ships with the Email channel
   already filled in, so the page is complete with this file absent.
   With JS, hovering or focusing a bar OR a save block moves the
   dash's yellow selection on both, and the panel's detail readout
   follows — the way the real Memory screen follows its selection.
   The readout flickers as it swaps. ArrowUp / ArrowDown walk the
   selection like the D-pad. No intro, no gating, nothing blocks the
   content. */
(function () {
  "use strict";
  var items = Array.prototype.slice.call(document.querySelectorAll(".xb-item"));
  var blocks = Array.prototype.slice.call(document.querySelectorAll(".xb-block"));
  if (!items.length) return;
  var slotEl = document.getElementById("xb-detail-slot");
  var nameEl = document.getElementById("xb-detail-name");
  var valueEl = document.getElementById("xb-detail-value");
  var noteEl = document.getElementById("xb-detail-note");
  var readoutMain = document.querySelector(".xb-readout-main");
  var slots = ["A", "B", "C", "D"];
  var swapTimer = null;

  function pulse() {
    if (readoutMain) {
      readoutMain.classList.add("xb-swap");
      window.clearTimeout(swapTimer);
      swapTimer = window.setTimeout(function () { readoutMain.classList.remove("xb-swap"); }, 170);
    }
  }

  function select(item, focus, silent) {
    var changed = !item.classList.contains("xb-sel");
    var i = items.indexOf(item);
    items.forEach(function (it) { it.classList.toggle("xb-sel", it === item); });
    blocks.forEach(function (b, bi) { b.classList.toggle("xb-sel", bi === i); });
    if (slotEl) slotEl.textContent = "Slot " + (slots[i] || "");
    if (nameEl) nameEl.textContent = item.getAttribute("data-name") || "";
    if (valueEl) valueEl.textContent = item.getAttribute("data-value") || "";
    if (noteEl) noteEl.textContent = item.getAttribute("data-note") || "";
    if (focus) item.focus();
    if (changed && !silent) pulse();
  }

  items.forEach(function (item) {
    item.addEventListener("pointerenter", function () { select(item, false); });
    item.addEventListener("focus", function () { select(item, false); });
  });
  blocks.forEach(function (block, bi) {
    block.addEventListener("pointerenter", function () { select(items[bi], false); });
    block.addEventListener("focus", function () { select(items[bi], false); });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    var cur = items.indexOf(document.activeElement);
    if (cur === -1) cur = blocks.indexOf(document.activeElement);
    if (cur === -1) return;
    e.preventDefault();
    var next = e.key === "ArrowDown"
      ? Math.min(cur + 1, items.length - 1)
      : Math.max(cur - 1, 0);
    select(items[next], true);
  });

  window.__xbTest = { items: items.length, blocks: blocks.length, select: select };
})();
