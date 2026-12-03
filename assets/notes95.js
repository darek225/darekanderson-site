/* NOTES 95 — taskbar behaviour: the tray clock (visitor-local, Win95
   tray format h:mm AM/PM) and the Start menu. Progressive enhancement
   only: with no JS the clock span stays empty and the Start menu stays
   shut, while every link inside it also lives in the header nav. */
(function () {
  "use strict";
  var clk = document.getElementById("n95-clock");
  function tickClock() {
    if (!clk) return;
    var d = new Date(), h = d.getHours(), m = d.getMinutes();
    var ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    clk.textContent = h + ":" + (m < 10 ? "0" : "") + m + " " + ap;
  }
  tickClock();
  setInterval(tickClock, 10000);

  var btn = document.getElementById("n95-start-btn"),
      menu = document.getElementById("n95-start-menu");
  if (!btn || !menu) return;
  function close() {
    menu.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  }
  btn.addEventListener("click", function () {
    if (menu.hidden) {
      menu.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      var first = menu.querySelector("a");
      if (first) first.focus();
    } else close();
  });
  document.addEventListener("click", function (e) {
    if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) close();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menu.hidden) { close(); btn.focus(); }
  });
})();
