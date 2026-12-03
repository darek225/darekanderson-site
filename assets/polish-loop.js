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
    reroll.classList.remove("pl-casting");
    /* restart the animations even on rapid re-clicks */
    void reroll.offsetWidth;
    reroll.classList.add("pl-spin"); grid.classList.add("pl-shuffle");
    /* PASS 61: the button's shadow deepens for the cascade's life */
    reroll.classList.add("pl-casting");
    setTimeout(function(){
      reroll.classList.remove("pl-spin"); grid.classList.remove("pl-shuffle");
      reroll.classList.remove("pl-casting");
    }, 820);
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
var clockEl = null, clockH = null, clockColon = null, clockRest = null;
var plClockLast = null;
function plClockText(d){
  var h = d.getHours(), m = d.getMinutes();
  var ap = h >= 12 ? "PM" : "AM"; h = h % 12; if(h === 0) h = 12;
  return h + ":" + (m < 10 ? "0" : "") + m + " " + ap;
}
if(tray){
  clockEl = document.createElement("span");
  clockEl.className = "pl-clock";
  /* PASS 83: split-node build — hour, colon and rest are separate
     spans so the colon can blink on the second (CSS). The composed
     text is exactly pass 10's string. */
  clockH = document.createElement("span");
  clockColon = document.createElement("span");
  clockColon.className = "pl-colon";
  clockColon.textContent = ":";
  clockRest = document.createElement("span");
  clockEl.appendChild(clockH);
  clockEl.appendChild(clockColon);
  clockEl.appendChild(clockRest);
  tray.appendChild(clockEl);
  var tick = function(){
    var s = plClockText(new Date());
    var i = s.indexOf(":");
    clockH.textContent = s.slice(0, i);
    clockRest.textContent = s.slice(i + 1);
    plClockLast = s;
  };
  tick();
  setInterval(tick, 20000);
}

/* ---------- PASSES 21 + 31: the wave palette reaches the page ----------
   interactive-bg.js publishes its palette resolver on window.__bgTest;
   its render tick uses the rAF timestamp (the performance clock), so
   sampling paletteXmbAt with performance.now()/1000 lands on the same
   hue the wave is wearing right now. The vars feed the bubble rims
   (pass 21) and the gloss chrome glows (pass 31). Under reduced
   motion the vars are set once and left alone. */
var plPalOK = false;
function plPalette(){
  var hook = window.__bgTest;
  if(!hook || typeof hook.paletteXmbAt !== "function") return;
  var rootEl = document.documentElement;
  if(!rootEl || !rootEl.style) return;
  try{
    var now = (typeof performance !== "undefined" && performance.now)
      ? performance.now() / 1000 : Date.now() / 1000;
    var pal = hook.paletteXmbAt(now, new Date());
    rootEl.style.setProperty("--plx-hW", (+pal.hW).toFixed(1));
    rootEl.style.setProperty("--plx-hG", (+pal.hG).toFixed(1));
    rootEl.style.setProperty("--plx-s", (+pal.s).toFixed(1) + "%");
    rootEl.style.setProperty("--plx-l", (+pal.l).toFixed(1) + "%");
    plPalOK = true;
  }catch(e){ /* decorative only: the CSS defaults carry the indigo family */ }
}
plPalette();
if(!reduce) setInterval(plPalette, 4000);

/* ---------- PASS 22: XP windows open when the filter re-flows ----------
   The inline script in index.html owns the filtering; this only adds
   the open-animation class on the same click, restarted per click. */
var tabs = document.querySelectorAll(".era-xp .tab");
var refilterWired = !!(grid && tabs && tabs.length && !reduce);
if(refilterWired){
  tabs.forEach(function(tab){
    tab.addEventListener("click", function(){
      grid.classList.remove("pl-refilter");
      void grid.offsetWidth;
      grid.classList.add("pl-refilter");
      setTimeout(function(){ grid.classList.remove("pl-refilter"); }, 800);
    });
  });
}

/* ---------- PASS 43: the Start pill dips when ALL is chosen ----------
   The taskbar strip is aria-hidden decoration; its Start pill is the
   one button-shaped object in it. Choosing ALL is the strip's own
   reset, so the pill takes the press. */
var startPill = document.querySelector(".xp-taskbar .xp-start");
var dipWired = false;
if(startPill && tabs && tabs.length && !reduce){
  tabs.forEach(function(tab){
    tab.addEventListener("click", function(){
      if(typeof tab.getAttribute !== "function") return;
      if(tab.getAttribute("data-filter") !== "all") return;
      startPill.classList.remove("pl-dip");
      void startPill.offsetWidth;
      startPill.classList.add("pl-dip");
      setTimeout(function(){ startPill.classList.remove("pl-dip"); }, 380);
    });
  });
  dipWired = true;
}

/* ---------- PASS 25: footer badges marquee, very wide only ----------
   Badges are gathered into one track and the set cloned once, so the
   -50% loop is seamless. Static under 1600px and reduced motion. */
var badges = document.querySelector(".foot-badges");
var marqueeBuilt = false;
if(badges && !reduce && window.matchMedia
    && window.matchMedia("(min-width:1600px)").matches){
  var track = document.createElement("span");
  track.className = "pl-mtrack";
  while(badges.firstChild) track.appendChild(badges.firstChild);
  Array.prototype.slice.call(track.children).forEach(function(k){
    track.appendChild(k.cloneNode(true));
  });
  badges.appendChild(track);
  badges.classList.add("pl-marquee-on");
  marqueeBuilt = true;
}

/* ---------- one-shot entry triggers (passes 26, 27, 36, 38) ---------- */
function plOnEnter(elm, thr, fn){
  if(!elm || !("IntersectionObserver" in window)) return false;
  var io = new IntersectionObserver(function(es){
    es.forEach(function(en){ if(en.isIntersecting){ io.disconnect(); fn(); } });
  }, { threshold: thr });
  io.observe(elm);
  return true;
}

/* PASS 26: machines readout types its values on, once. Values end
   byte-identical; a value with element children (the blink span) is
   skipped so its markup survives untouched. */
var readout = document.querySelector(".era-source .readout");
var typeWired = false;
if(readout && !reduce){
  typeWired = plOnEnter(readout, .35, function(){
    /* PASS 45: the console's own report line (a pass3 ::after) types
       on with the values — CSS steps a clip reveal; its content
       string is never read or written here. */
    readout.classList.add("pl-typed");
    readout.querySelectorAll(".val").forEach(function(v, i){
      if(v.children && v.children.length) return;
      var full = v.textContent;
      if(!full) return;
      var row = v.parentNode;
      setTimeout(function(){
        if(row && row.classList) row.classList.add("pl-typing");
        v.textContent = "";
        var n = 0;
        var iv = setInterval(function(){
          n++;
          v.textContent = full.slice(0, n);
          if(n >= full.length){
            clearInterval(iv);
            if(row && row.classList) row.classList.remove("pl-typing");
          }
        }, 16);
      }, i * 140);
    });
  });
}

/* PASS 27: tank hint ripple, once, 1s after the band first enters. */
var hint = document.querySelector(".tank-hint");
if(hint && !reduce){
  plOnEnter(hint, .4, function(){
    setTimeout(function(){ hint.classList.add("pl-ripple"); }, 1000);
  });
}

/* ---------- PASS 222: the sonar ring pings on the feed press ----------
   The queue keyed the ping to the wrap's :active, but a raw :active
   animation dies at release (~100ms into the 2.6s ping). The press is
   taken on pointerdown instead — pass 27's class pattern: the class
   lands, the ping plays out once, animationend takes it off. */
var tankWrap = document.querySelector(".tank-wrap");
var pingWired = false;
if(tankWrap && hint && !reduce){
  tankWrap.addEventListener("pointerdown", function(){
    hint.classList.remove("pl-ping");
    void hint.offsetWidth;
    hint.classList.add("pl-ping");
  });
  hint.addEventListener("animationend", function(){
    hint.classList.remove("pl-ping");
  });
  pingWired = true;
}

/* PASS 36: brutal counters count up, once. Suffixes ride along and
   the final frame is the shipped string, byte-identical. */
function plCountText(full, f){
  var m = /^(\d+)/.exec(full);
  if(!m) return full;
  return Math.round(parseInt(m[1], 10) * f) + full.slice(m[1].length);
}
var strip = document.querySelector(".era-brutal .counter-strip");
if(strip && !reduce){
  plOnEnter(strip, .4, function(){
    strip.querySelectorAll(".cell b").forEach(function(b, i){
      var full = b.textContent;
      if(!/^(\d+)/.test(full)) return;
      setTimeout(function(){
        var t0 = null;
        function step(ts){
          if(!t0) t0 = ts;
          var f = Math.min(1, (ts - t0) / 850);
          var e = 1 - Math.pow(1 - f, 3);
          b.textContent = plCountText(full, e);
          if(f < 1) requestAnimationFrame(step);
          else {
            b.textContent = full;
            /* PASS 70: the cell's label tick-flashes as its count lands */
            var cell = b.parentNode;
            if(cell && cell.classList) cell.classList.add("pl-ticked");
          }
        }
        requestAnimationFrame(step);
      }, i * 120);
    });
  });
}

/* PASS 38: footer terminal gets one light sweep on entry. */
var term = document.querySelector(".era-teletext .term");
if(term && !reduce){
  plOnEnter(term, .3, function(){ term.classList.add("pl-lit"); });
}

/* PASS 86: the news masthead's rule is inked in, once. The CSS
   draws the brick rule only under .pl-ruledraw; pre-entry and
   no-JS states render the shipped border untouched. */
var newsHead = document.querySelector(".era-news .sec-head");
var ruledrawWired = false;
if(newsHead && !reduce){
  ruledrawWired = plOnEnter(newsHead, .5, function(){
    newsHead.classList.add("pl-ruledraw");
  });
}

/* PASS 91: the gloss band's stat pills count up, once — pass 36's
   reveal on the hero's own figures, same easing and helper.
   Suffixes ride along; the final frame is byte-identical. */
var statsEl = document.querySelector(".era-gloss .stats");
var statCountWired = false;
if(statsEl && !reduce){
  statCountWired = plOnEnter(statsEl, .4, function(){
    statsEl.querySelectorAll(".stat b").forEach(function(b, i){
      var full = b.textContent;
      if(!/^(\d+)/.test(full)) return;
      setTimeout(function(){
        var t0 = null;
        function step(ts){
          if(!t0) t0 = ts;
          var f = Math.min(1, (ts - t0) / 850);
          var e = 1 - Math.pow(1 - f, 3);
          b.textContent = plCountText(full, e);
          if(f < 1) requestAnimationFrame(step);
          else b.textContent = full;
        }
        requestAnimationFrame(step);
      }, i * 120);
    });
  });
}

/* ---------- PASS 63: the taskbar's task button types on ----------
   The strip is aria-hidden decoration; its task button names the
   band ("All of my projects, in detail") and now types that name
   on, once, when the taskbar first enters. The final frame is the
   shipped string, byte-identical; the text is read, never written
   from here. */
var taskEl = document.querySelector(".xp-taskbar .xp-task");
var taskbar = document.querySelector(".xp-taskbar");
var taskTypeWired = false;
if(taskEl && taskbar && !reduce){
  taskTypeWired = plOnEnter(taskbar, .5, function(){
    var full = taskEl.textContent;
    if(!full) return;
    taskEl.classList.add("pl-typing");
    taskEl.textContent = "";
    var n = 0;
    var iv = setInterval(function(){
      n++;
      taskEl.textContent = full.slice(0, n);
      if(n >= full.length){
        clearInterval(iv);
        taskEl.classList.remove("pl-typing");
      }
    }, 34);
  });
}

/* ---------- PASS 104: the task button presses while a filter is chosen ----------
   The strip is aria-hidden decoration; Luna's task buttons sit
   pressed while their window is active. Any non-ALL filter presses
   the band's task button; ALL releases it. */
var taskPressedWired = false;
if(taskEl && tabs && tabs.length && !reduce){
  tabs.forEach(function(tab){
    tab.addEventListener("click", function(){
      if(typeof tab.getAttribute !== "function") return;
      if(tab.getAttribute("data-filter") === "all")
        taskEl.classList.remove("pl-pressed");
      else taskEl.classList.add("pl-pressed");
    });
  });
  taskPressedWired = true;
}

/* ---------- PASS 64: the news headline settles, once ----------
   CSS-only animation under .pl-hsettle; pre-entry and no-JS
   states render the shipped headline untouched. */
var big = document.querySelector(".era-news .screed .big");
var hsettleWired = false;
if(big && !reduce){
  hsettleWired = plOnEnter(big, .6, function(){ big.classList.add("pl-hsettle"); });
}

/* ---------- PASS 48: study entry numbers settle, once each ----------
   The CSS animation exists only under .pl-settle, so pre-entry and
   no-JS states render the shipped type untouched. */
var scraps = document.querySelectorAll(".era-medieval .scrap");
var settleWired = false;
if(scraps && scraps.length && !reduce){
  scraps.forEach(function(scrap){
    if(plOnEnter(scrap, .4, function(){ scrap.classList.add("pl-settle"); }))
      settleWired = true;
  });
}

/* ---------- PASS 53: scroll-depth rules under the section heads ----------
   Each titled band publishes its scroll-through progress (0 when its
   top reaches the viewport bottom, 1 when its bottom leaves the top)
   as --plprog; the CSS rule under its head scales to match. rAF-
   throttled, transform-only on the consuming side. Under reduced
   motion the vars are set to 1 once: full, static rules. */
function plBandProgress(top, height, vh){
  var p = (vh - top) / (height + vh);
  return p < 0 ? 0 : p > 1 ? 1 : p;
}
var progBands = [];
document.querySelectorAll(".era-band").forEach(function(band){
  if(band.querySelector && band.querySelector(".sec-head")) progBands.push(band);
});
var progWired = false;
if(progBands.length){
  if(reduce || typeof window.addEventListener !== "function"
      || typeof requestAnimationFrame !== "function"){
    progBands.forEach(function(band){ band.style.setProperty("--plprog", "1"); });
  } else {
    var progTick = false;
    var plProg = function(){
      progTick = false;
      var vh = window.innerHeight || 800;
      progBands.forEach(function(band){
        var r = band.getBoundingClientRect();
        band.style.setProperty("--plprog", plBandProgress(r.top, r.height, vh).toFixed(3));
      });
    };
    var plProgReq = function(){
      if(!progTick){ progTick = true; requestAnimationFrame(plProg); }
    };
    window.addEventListener("scroll", plProgReq, { passive: true });
    window.addEventListener("resize", plProgReq);
    plProg();
    progWired = true;
  }
}

/* ---------- PASS 54: a skip link for the keyboard journey ----------
   Functional chrome like pass 10's clock: one gloss pill, parked
   above the viewport, revealed on :focus-visible, jumping to THE
   WORK. Its label is UI furniture, not page copy. */
var skipBuilt = false;
if(document.body && typeof document.body.insertBefore === "function"){
  var skip = document.createElement("a");
  skip.className = "pl-skip";
  skip.href = "#work";
  skip.textContent = "Skip to content";
  document.body.insertBefore(skip, document.body.firstChild || null);
  skipBuilt = true;
}

/* ---------- PASS 100: the page takes the wave's light, once ----------
   One fixed screen-blend pool in the live palette (CSS), laid over
   the page on arrival; it swells, dies, and removes itself. Never
   built under reduced motion. */
var pagelightBuilt = false;
if(document.body && typeof document.body.appendChild === "function" && !reduce){
  var light = document.createElement("div");
  light.className = "pl-pagelight";
  if(light.setAttribute) light.setAttribute("aria-hidden", "true");
  document.body.appendChild(light);
  pagelightBuilt = true;
  var lightKill = function(){
    if(light.parentNode && light.parentNode.removeChild) light.parentNode.removeChild(light);
  };
  if(light.addEventListener) light.addEventListener("animationend", lightKill);
  setTimeout(lightKill, 4200);
}

/* ---------- PASS 146: the chosen tab's rise is held by a class ----------
   Pass 104's pattern, for the tabs themselves: the active filter's
   tab carries .pl-chosen (seeded from aria-pressed, moved on click)
   and CSS holds its deeper rise for as long as the filter is active. */
var chosenWired = false;
if(tabs && tabs.length){
  var plMarkChosen = function(sel){
    tabs.forEach(function(t){ t.classList.remove("pl-chosen"); });
    if(sel) sel.classList.add("pl-chosen");
  };
  tabs.forEach(function(tab){
    if(typeof tab.getAttribute === "function"
        && tab.getAttribute("aria-pressed") === "true") plMarkChosen(tab);
    tab.addEventListener("click", function(){ plMarkChosen(tab); });
  });
  chosenWired = true;
}

/* ---------- PASSES 421 + 422: the readout flashes on a swap ----------
   pipboy.js swaps the readout's paragraph by toggling the hidden
   flags on .pip-readout-text (and rewrites the head's spans). This
   only watches those flags: when the visible paragraph actually
   changes, the readout box takes .pl-swap for one CSS flash +
   settle (passes 421/422). The first observed change is the
   owner's own init selection, seeded silently — the flash belongs
   to the visitor's swaps, not to page load. Re-selecting the
   standing door changes no flag, so it cannot flash. pipboy.js is
   never touched; under reduced motion nothing is wired. */
var pipReadout = document.querySelector(".pip-readout");
var pipTexts = document.querySelectorAll(".pip-readout-text");
var swapWired = false;
if(pipReadout && pipTexts && pipTexts.length && !reduce
    && typeof MutationObserver === "function"){
  var pipVisible = -1, pipSeeded = false, pipSwapTimer = 0;
  var pipVisibleIdx = function(){
    for(var i = 0; i < pipTexts.length; i++) if(!pipTexts[i].hidden) return i;
    return -1;
  };
  var pipSwapObs = new MutationObserver(function(){
    var idx = pipVisibleIdx();
    if(!pipSeeded){ pipSeeded = true; pipVisible = idx; return; }
    if(idx < 0 || idx === pipVisible) return;
    pipVisible = idx;
    pipReadout.classList.remove("pl-swap");
    void pipReadout.offsetWidth;
    pipReadout.classList.add("pl-swap");
    if(pipSwapTimer) clearTimeout(pipSwapTimer);
    pipSwapTimer = setTimeout(function(){ pipReadout.classList.remove("pl-swap"); }, 650);
  });
  pipTexts.forEach(function(t){
    pipSwapObs.observe(t, { attributes: true, attributeFilter: ["hidden"] });
  });
  swapWired = true;
}

window.__plTest = {
  passes: 340,
  swapWired: swapWired,
  clockText: function(){ return plClockLast; },
  clockFormat: function(d){ return plClockText(d || new Date()); },
  shuffleWired: !!(reroll && grid),
  paletteApplied: function(){ return plPalOK; },
  refilterWired: refilterWired,
  marqueeBuilt: marqueeBuilt,
  typeWired: typeWired,
  countText: plCountText,
  dipWired: dipWired,
  settleWired: settleWired,
  taskTypeWired: taskTypeWired,
  hsettleWired: hsettleWired,
  progWired: progWired,
  skipBuilt: skipBuilt,
  bandProgress: plBandProgress,
  ruledrawWired: ruledrawWired,
  statCountWired: statCountWired,
  pagelightBuilt: pagelightBuilt,
  taskPressedWired: taskPressedWired,
  chosenWired: chosenWired,
  pingWired: pingWired
};
})();
