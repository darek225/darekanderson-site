/* PASS 3 — interesting navigation + movement/interaction on every page.
   Components injected site-wide (era skin comes from each page's CSS vars):
   1. Nav upgrade: glyph per link, current-page pill, live clock chip,
      scroll-progress bar under the nav. Works on .kit-top and .site-nav.
   2. Orbit badge: rotating circular text (page title, real), fixed
      bottom-left; click cycles spin speed -> pause. Movement on load.
   3. ON THIS PAGE panel: built from the page's own h2/h3 headings,
      scrollspy highlight follows scroll; click scrolls to the section.
   4. SECTION INDEX card on the main pages: News / Project Updates /
      Businesses (real destinations from Pass 2 IA).
   5. Card tilt: pointer parallax tilt on cards (not hover-only CSS:
      real pointer tracking), skipped for touch + reduced motion.
   Test hook: window.__p3Test = {components:[...], tilt:fn, badge:el} */
(function(){
"use strict";
var reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var comps=[], log=[];
function el(tag,cls,html){var e=document.createElement(tag); if(cls)e.className=cls; if(html!=null)e.innerHTML=html; return e;}

/* ---------- 1. NAV UPGRADE ---------- */
var nav=document.querySelector(".kit-top nav, .site-nav .nav-links, .site-nav");
var navRoot=document.querySelector(".kit-top, .site-nav");
if(navRoot){
  var GLYPH={"work":"▣","notes":"✎","study":"§","story":"❧","resume":"▤","contact":"✉","news":"▦","updates":"↻","businesses":"▤","index":"⌂"};
  var links=navRoot.querySelectorAll("nav a, .nav-links a");
  var here=(window.location.pathname.split("/").pop()||"index.html").toLowerCase();
  links.forEach(function(a){
    var href=(a.getAttribute("href")||"").toLowerCase();
    var key=Object.keys(GLYPH).find(function(k){return href.indexOf(k)!==-1;})||"index";
    if(!a.querySelector(".p3-glyph")){ var g=el("span","p3-glyph",GLYPH[key]); g.setAttribute("aria-hidden","true"); a.insertBefore(g,a.firstChild); }
    var target=href.split("#")[0].split("/").pop();
    if(target===here || (here==="index.html"&&href.indexOf("#work")!==-1&&false)) a.classList.add("p3-active");
    if(a.hasAttribute("aria-current")) a.classList.add("p3-active");
  });
  var clock=el("span","p3-clock","--:--:--"); clock.setAttribute("aria-hidden","true");
  navRoot.appendChild(clock);
  function tickClock(){ var d=new Date(); function p(n){return (n<10?"0":"")+n;} clock.textContent=p(d.getHours())+":"+p(d.getMinutes())+":"+p(d.getSeconds())+" ET-LOCAL"; }
  tickClock(); if(!reduce) setInterval(tickClock,1000);
  var bar=el("div","p3-progress"); navRoot.appendChild(bar);
  window.addEventListener("scroll",function(){
    var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
    bar.style.transform="scaleX("+(max>0?(h.scrollTop/max):0)+")";
  },{passive:true});
  comps.push("nav-dock","nav-clock","scroll-progress");
}

/* ---------- 2. ORBIT BADGE (rotating, clickable) ---------- */
var badge=el("button","p3-orbit"); badge.type="button";
badge.setAttribute("aria-label","Spinning badge. Activate to change spin.");
var title=(document.title||"DAREK ANDERSON").split(":")[0].toUpperCase();
badge.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true"><defs><path id="p3circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"/></defs><text><textPath href="#p3circ">'+title.replace(/</g,"")+' ★ EST. 2026 ★ MATTHEWS NC ★ </textPath></text><circle cx="50" cy="50" r="4"/></svg>';
document.body.appendChild(badge);
var spins=["14s","5s","1.6s","paused"], spinIx=0;
badge.addEventListener("click",function(){
  spinIx=(spinIx+1)%spins.length;
  var svg=badge.querySelector("svg");
  if(spins[spinIx]==="paused"){ svg.style.animationPlayState="paused"; }
  else { svg.style.animationPlayState="running"; svg.style.animationDuration=spins[spinIx]; }
  log.push("badge-spin:"+spins[spinIx]);
});
comps.push("orbit-badge");

/* ---------- 3. ON THIS PAGE (from the page's own headings) ---------- */
var main=document.querySelector("main")||document.querySelector(".page");
var heads=main?main.querySelectorAll("h2, h3"):[];
if(main && heads.length>=2){
  var panel=el("aside","p3-otp","<p class='p3-otp-head'>ON THIS PAGE</p>");
  var list=el("nav","p3-otp-list"); panel.appendChild(list);
  var items=[];
  heads.forEach(function(hd,ix){
    if(!hd.id) hd.id="p3-sec-"+ix;
    var a=el("a","",hd.textContent.trim().slice(0,42)); a.href="#"+hd.id;
    a.addEventListener("click",function(){ log.push("otp-jump:"+hd.id); });
    list.appendChild(a); items.push([a,hd]);
  });
  main.insertBefore(panel, main.children[1]||null);
  window.addEventListener("scroll",function(){
    var cur=items[0];
    items.forEach(function(it){ if(it[1].getBoundingClientRect().top<180) cur=it; });
    items.forEach(function(it){ it[0].classList.toggle("p3-otp-on", it===cur); });
  },{passive:true});
  comps.push("on-this-page");
}

/* ---------- 4. SECTION INDEX (main pages only) ---------- */
var page=(window.location.pathname.split("/").pop()||"index.html").toLowerCase();
var inWork=window.location.pathname.indexOf("/work/")!==-1;
if(!inWork && ["news.html","updates.html","businesses.html","notes.html","story.html","study.html"].indexOf(page)!==-1 && main){
  var base=window.location.pathname.replace(/[^/]*$/,"");
  var idx=el("aside","p3-secindex",
    "<p class='p3-otp-head'>SECTIONS</p>"+
    "<a href='"+base+"news.html'>NEWS — PERSONAL WRITING</a>"+
    "<a href='"+base+"updates.html'>PROJECT UPDATES</a>"+
    "<a href='"+base+"businesses.html'>BUSINESSES</a>");
  main.insertBefore(idx, main.children[1]||null);
  comps.push("section-index");
}

/* ---------- 5. CARD TILT (pointer-tracked, real interaction) ---------- */
var tilted=0;
if(!reduce && window.matchMedia && window.matchMedia("(pointer:fine)").matches){
  document.querySelectorAll(".card, .index-card, .job-card, .door, .note").forEach(function(card){
    if(tilted>=24) return; tilted++;
    card.classList.add("p3-tilt");
    card.addEventListener("pointermove",function(e){
      var r=card.getBoundingClientRect();
      var px=(e.clientX-r.left)/r.width-.5, py=(e.clientY-r.top)/r.height-.5;
      card.style.transform="perspective(700px) rotateX("+(-py*5)+"deg) rotateY("+(px*5)+"deg)";
      card.style.setProperty("--p3mx",(px*100+50)+"%"); card.style.setProperty("--p3my",(py*100+50)+"%");
    });
    card.addEventListener("pointerleave",function(){ card.style.transform=""; });
  });
  if(tilted) comps.push("card-tilt x"+tilted);
}
window.__p3Test={components:function(){return comps.slice();},log:function(){return log.slice();},badge:function(){badge.click(); return log[log.length-1];}};
})();

/* ---------- 6. SCROLL REVEAL for era bands (home era journey) ---------- */
(function(){
  /* FIX (2026-12-01): this IIFE previously read `reduce` from the first
     IIFE's scope -> ReferenceError on the home page, so .p3-inview was
     never added and every .era-band sat at the old CSS opacity:0 forever.
     `reduce` is now defined locally. Bands are also visible by default in
     CSS now; this observer only adds an entrance animation. */
  var reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var bands=document.querySelectorAll(".era-band");
  if(!bands.length) return;
  if(reduce || !("IntersectionObserver" in window)){ bands.forEach(function(b){b.classList.add("p3-inview");}); return; }
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("p3-inview"); io.unobserve(e.target); } }); },{threshold:.08});
  bands.forEach(function(b){ io.observe(b); });
  if(window.__p3Test) window.__p3Test.bands=function(){ return document.querySelectorAll(".era-band.p3-inview").length; };
})();

/* ---------- 7. BACK TO TOP (polish pass, 2026-12-01) ----------
   Pages that load enhance.js (work pages, notes, story, study) get a
   .to-top button from it. The pages that don't (home, news, updates,
   businesses, resume) had NO back-to-top at all — one half of the dock
   defect. Inject the same control here, guarded so enhance.js pages
   (and WildClash, which is out of scope) never get a duplicate. */
(function(){
  "use strict";
  if (document.body.classList.contains("t-flash")) return;
  if (document.querySelector(".to-top")) return;
  var btn=document.createElement("button");
  btn.className="to-top"; btn.type="button";
  btn.textContent="↑ TOP"; btn.setAttribute("aria-label","Back to top");
  document.body.appendChild(btn);
  var ticking=false;
  function update(){
    var y=window.pageYOffset||document.documentElement.scrollTop;
    if (y>600) btn.classList.add("visible"); else btn.classList.remove("visible");
    ticking=false;
  }
  window.addEventListener("scroll",function(){
    if(!ticking){ ticking=true; window.requestAnimationFrame(update); }
  },{passive:true});
  btn.addEventListener("click",function(){
    var reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({top:0,behavior:reduce?"auto":"smooth"});
  });
  update();
  if (window.__p3Test) window.__p3Test.toTop=function(){ return !!document.querySelector(".to-top"); };
})();

/* ---------- 8. CORNER CHROME OVERLAP GUARD (home-polish, 2026-12-02) ----------
   The fixed corner chrome (this badge bottom-left; .to-top + .hire-pill
   bottom-right, injected by kit.js / section 7) paints over whatever text
   scrolls beneath it — on the home page alone it covered the gloss kicker,
   work-card pills, a section title, door text and the footer prompt at
   ordinary scroll positions. Instead of per-page clearance hacks, detect
   the collision itself: on scroll/resize (rAF-throttled) and on a slow
   interval (layout shifts as fonts/bands settle), test each chrome rect
   against the rects of text-bearing elements; on a real intersection add
   .p3-chrome-clear (CSS fades the chrome to a ghost; .to-top also drops
   pointer-events so it never eats a click meant for text). The chrome
   stays fully visible everywhere it harms nothing. */
(function(){
  "use strict";
  var SEL = ".p3-orbit, .to-top, .hire-pill";
  /* .ah-menu candidate added by the mobile pass (2026-12-02), <=700px
     only: the hero menu's text lives in <a> rows, invisible to the tag
     list below — the orbit badge sat on the menu's 03 row at phone
     widths without ever fading. */
  /* Mobile-chrome fix (2026-12-06): links and buttons join the candidate
     set. The list named text containers but never the interactive tags
     themselves, so the badge sat at full opacity on the gloss band's CTA
     row — Darek's screenshot has it eating the W of WORK WITH ME (an
     <a class="btn">, invisible to the old list). A rect test still gates
     every fade: the chrome only ghosts when it truly covers something. */
  var TEXT_SEL = "p, h1, h2, h3, h4, h5, li, td, th, a, button, .card, .door, .stat, .sec-title, .kicker, .prompt, .row, .note, .index-card, .job-card";
  /* Mobile pass (2026-12-02): at <=700px the hero menu joins the
     candidate set (see the .ah-menu note at SEL). Desktop keeps the
     original candidate list exactly. */
  var TEXT_SEL_MOBILE = TEXT_SEL + ", .ah-menu";
  var chrome = [], cands = null, ticking = false;
  function collect(){
    chrome = Array.prototype.filter.call(document.querySelectorAll(SEL), function(e){
      return e.parentElement === document.body;
    });
    var mobile = window.matchMedia && window.matchMedia("(max-width: 700px)").matches;
    var sel = mobile ? TEXT_SEL_MOBILE : TEXT_SEL;
    cands = Array.prototype.filter.call(document.querySelectorAll(sel), function(e){
      if (!e.textContent || !e.textContent.trim()) return false;
      if (e.closest(SEL)) return false;
      if (e.closest("[aria-hidden='true']")) return false;
      if (e.closest(".kit-top, .site-nav, .pop-veil")) return false;
      /* The Detroit menu stays exempt at desktop width (the guard's
         standing contract: .ah-menu joins the candidate set only via
         TEXT_SEL_MOBILE at <=700px). Without this, the new a/button
         candidates ghost the badge over the menu links at rest on
         desktop — home-polish D1 caught exactly that. */
      if (!mobile && e.closest(".ah-menu")) return false;
      return true;
    });
  }
  function hits(a, b){
    return a.left < b.right - 2 && a.right > b.left + 2 && a.top < b.bottom - 2 && a.bottom > b.top + 2;
  }
  function check(){
    ticking = false;
    if (!cands) collect();
    for (var i = 0; i < chrome.length; i++){
      var c = chrome[i], cr = c.getBoundingClientRect(), hit = false;
      if (cr.width > 0 && cr.bottom > 0 && cr.top < window.innerHeight){
        for (var j = 0; j < cands.length; j++){
          var r = cands[j].getBoundingClientRect();
          if (r.bottom < cr.top - 4 || r.top > cr.bottom + 4) continue;
          if (hits(r, cr)) { hit = true; break; }
        }
      }
      c.classList.toggle("p3-chrome-clear", hit);
    }
  }
  function schedule(){
    if (ticking) return; ticking = true;
    var ran = false;
    function run(){ if (ran) return; ran = true; check(); }
    window.requestAnimationFrame(run);
    window.setTimeout(run, 150); /* busy pages can starve rAF; never wait on it alone */
  }
  collect();
  check();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", function(){ cands = null; schedule(); });
  window.setInterval(function(){ cands = null; schedule(); }, 1500);
  if (window.__p3Test) window.__p3Test.chromeGuard = function(){
    if (!cands) collect();
    return { chrome: chrome.length, candidates: cands.length,
      cleared: chrome.filter(function(c){ return c.classList.contains("p3-chrome-clear"); }).length };
  };
})();
