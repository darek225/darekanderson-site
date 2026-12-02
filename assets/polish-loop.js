/* POLISH LOOP — home-only micro-interactions. Pass numbers match
   POLISH_LOG.md. Loaded only by index.html (defer). Everything here
   is decorative enhancement: if any piece is missing from the DOM,
   that piece silently does nothing. No copy is read or written
   except the taskbar clock, which shows the visitor's own time. */
(function(){
"use strict";
var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var finePointer = window.matchMedia && window.matchMedia("(pointer:fine)").matches;

/* ---------- PASS 4: RE-ROLL earns its click ----------
   The inline script in index.html does the actual shuffle; this
   only adds the feedback classes (button spin + card cascade). */
var reroll = document.getElementById("reroll");
var grid = document.getElementById("grid");
if(reroll && grid && !reduce){
  reroll.addEventListener("click", function(){
    reroll.classList.remove("pl-spin"); grid.classList.remove("pl-shuffle");
    /* restart the animations even on rapid re-clicks */
    void reroll.offsetWidth;
    reroll.classList.add("pl-spin"); grid.classList.add("pl-shuffle");
    setTimeout(function(){
      reroll.classList.remove("pl-spin"); grid.classList.remove("pl-shuffle");
    }, 750);
  });
}

/* ---------- PASS 7: tilt-reactive shadow on the work cards ----------
   pass3.js owns the tilt transform; this only feeds numeric px vars
   (--plshx/--plshy) that polish-loop.css consumes for box-shadow,
   so light, glare and shadow agree about the pointer. */
if(finePointer && !reduce){
  document.querySelectorAll(".era-xp .card").forEach(function(card){
    card.addEventListener("pointermove", function(e){
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - .5;
      var py = (e.clientY - r.top) / r.height - .5;
      card.style.setProperty("--plshx", (4 - px * 16).toFixed(1) + "px");
      card.style.setProperty("--plshy", (6 - py * 12).toFixed(1) + "px");
    });
    card.addEventListener("pointerleave", function(){
      card.style.removeProperty("--plshx");
      card.style.removeProperty("--plshy");
    });
  });
}

/* ---------- PASS 10: the XP taskbar tells time ----------
   The taskbar strip is aria-hidden decoration; the clock shows the
   visitor's local time in the XP tray idiom ("3:42 PM"). */
var tray = document.querySelector(".xp-taskbar .xp-tray");
var clockEl = null;
function plClockText(d){
  var h = d.getHours(), m = d.getMinutes();
  var ap = h >= 12 ? "PM" : "AM"; h = h % 12; if(h === 0) h = 12;
  return h + ":" + (m < 10 ? "0" : "") + m + " " + ap;
}
if(tray){
  clockEl = document.createElement("span");
  clockEl.className = "pl-clock";
  tray.appendChild(clockEl);
  var tick = function(){ clockEl.textContent = plClockText(new Date()); };
  tick();
  setInterval(tick, 20000);
}

window.__plTest = {
  passes: 20,
  clockText: function(){ return clockEl ? clockEl.textContent : null; },
  clockFormat: function(d){ return plClockText(d || new Date()); },
  shuffleWired: !!(reroll && grid)
};
})();
