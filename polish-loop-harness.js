/* POLISH LOOP harness — verifies batches 1-17 (passes 1-340):
   - index.html loads polish-loop.css (after alive.css) + polish-loop.js
   - CSS is well-formed (balanced braces) and carries all 340 pass blocks
   - the reduced-motion block kills every polish-loop animation
   - polish-loop.js runs clean in a stub DOM: taskbar clock appears in
     XP format, reroll click wires the feedback classes, shadow vars
     are set/cleared by pointer events on a work card, the palette
     feed publishes --plx-* vars from the bg hook, the filter-tab
     hook pulses the grid, the count-up helper preserves suffixes,
     the skip link is built as the body's first child, the scroll-
     depth helper clamps its fractions, the batch-4 entry hooks
     (task type-on, headline settle) stay unwired gracefully, and
     the batch-6 task pressed-inset hook stays unwired without the
     taskbar
   - guard rails: polish-loop.js never references the hero player or
     the fishtank (other lanes own those), writes no innerHTML, and
     hardcodes no page copy (reveals transform existing text only)
   Run: node polish-loop-harness.js */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log("PASS  " + name); }
  else { fail++; console.log("FAIL  " + name + (extra ? "  [" + extra + "]" : "")); }
}

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const css = fs.readFileSync(path.join(__dirname, "assets", "polish-loop.css"), "utf8");
const js = fs.readFileSync(path.join(__dirname, "assets", "polish-loop.js"), "utf8");

/* ---------- wiring ---------- */
ok("index.html loads polish-loop.css", html.includes('href="assets/polish-loop.css"'));
ok("polish-loop.css loads after alive.css",
  html.indexOf("assets/polish-loop.css") > html.indexOf("assets/alive.css"));
ok("index.html loads polish-loop.js", html.includes('src="assets/polish-loop.js"'));

/* ---------- CSS structure ---------- */
let depth = 0, minDepth = 0;
for (const ch of css) { if (ch === "{") depth++; if (ch === "}") depth--; if (depth < minDepth) minDepth = depth; }
ok("CSS braces balanced", depth === 0 && minDepth === 0, "depth=" + depth);
for (let n = 1; n <= 340; n++) {
  ok("CSS carries PASS " + n + " block", new RegExp("PASS " + n + " \\u2014").test(css));
}
const rm = css.slice(css.lastIndexOf("prefers-reduced-motion:reduce"));
ok("reduced-motion block present", rm.length > 100);
for (const sel of ["pl-sheen", "pl-spin", "pl-crt", "pl-blink", "pl-rise", "pl-glow", "pl-diamond", "pl-cardpulse",
                   "pl-open", "pl-rivet", "pl-marquee", "pl-ripple", "pl-sweep", "pl-tick", "pl-vig",
                   "pl-burstpool", "pl-tagpulse", "pl-doorbar", "pl-typeon", "pl-caustic-a", "pl-caustic-b",
                   "pl-settle", "pl-neon", "pl-hdd",
                   "pl-sonar", "pl-hsettle", "pl-nopulse", "pl-menupulse", "pl-tickflash", "pl-traybreathe",
                   "pl-cuepulse", "pl-ruledraw", "pl-machlift", "pl-colopal", "pl-slugdraw", "pl-targetflash",
                   "pl-pagelight", "pl-hintshimmer"]) {
  ok("keyframe " + sel + " defined", css.includes("@keyframes " + sel));
}
ok("reduced-motion block disables animations", rm.includes("animation:none!important"));
ok("cardpulse disabled under reduced motion", rm.includes("#grid.pl-shuffle .card"));
ok("refilter open disabled under reduced motion", rm.includes("#grid.pl-refilter .card"));
ok("marquee disabled under reduced motion", rm.includes(".pl-mtrack"));
ok("smooth scroll reverts under reduced motion", rm.includes("scroll-behavior:auto"));
ok("burst pool disabled under reduced motion", rm.includes("body.t-gloss .burst"));
ok("tagline pulse disabled under reduced motion", rm.includes(".ah-dialog::after"));
ok("door glint disabled under reduced motion", rm.includes(".era-doors .door .no::before"));
ok("caustic drift disabled under reduced motion", rm.includes(".era-aero::before"));
ok("entry settle disabled under reduced motion", rm.includes(".scrap.pl-settle .entry-no"));
ok("report type-on disabled under reduced motion", rm.includes(".readout.pl-typed::after"));
ok("neon nav disabled under reduced motion", rm.includes('a[href$="arcade.html"]'));
ok("tray light disabled under reduced motion", rm.includes(".xp-tdot:first-child"));
ok("sonar ring disabled under reduced motion", rm.includes(".tank-wrap:hover .tank-hint::after"));
ok("headline settle disabled under reduced motion", rm.includes(".big.pl-hsettle"));
ok("door tick pulse disabled under reduced motion", rm.includes(".era-fallout .door .no"));
ok("menu plate pulse disabled under reduced motion", rm.includes(".ah-menu::before"));
ok("label tick-flash disabled under reduced motion", rm.includes(".cell.pl-ticked span"));
ok("tray breathe disabled under reduced motion", rm.includes(".xp-tdot:last-of-type"));
ok("kicker cursor disabled under reduced motion", rm.includes(".hero .kicker::after"));
ok("clock colon disabled under reduced motion", rm.includes(".pl-clock .pl-colon"));
ok("masthead ruledraw disabled under reduced motion", rm.includes(".sec-head.pl-ruledraw::before"));
ok("machines target sweep disabled under reduced motion", rm.includes(".era-source:target .readout"));
ok("colophon palette cycle disabled under reduced motion", rm.includes(".term:hover .colophon"));
ok("slug draw disabled under reduced motion", rm.includes(".era-source.p3-inview .sec-title::after"));
ok("target flash disabled under reduced motion", rm.includes(".era-band:target .sec-title"));
ok("page light disabled under reduced motion", rm.includes(".pl-pagelight"));
ok("hint shimmer disabled under reduced motion", rm.includes(".tank-hint.pl-ripple,"));
ok("prompt palette cycle disabled under reduced motion", rm.includes(".term:hover>p:first-of-type,"));
ok("caret blink disabled under reduced motion", rm.includes(".row:hover .name::before"));

/* ---------- batch 7: state-pass spot checks (CSS-only batch) ---------- */
ok("SEARCH nav glow present (pass 129)", css.includes('a[href$="search.html"]:hover'));
ok("caustic hover brighten present (pass 125)", css.includes(".era-aero:has(.tank-wrap:hover)::before"));
ok("reticle amber press present (pass 127)", css.includes(".era-fallout .door:active .no::before"));
ok("drop cap border lands present (pass 124)", css.includes("border-width:3px"));
ok("CTA rim on press present (pass 130)", css.includes(".era-gloss .btn:active"));

/* ---------- guard rails ---------- */
ok("polish-loop.js never touches the hero player", !/ah-vid|ah-window|android-hero/.test(js));
ok("polish-loop.js never touches the fishtank", !/tank-canvas|fishtank|__tank/.test(js));
ok("polish-loop.js writes no innerHTML", !/innerHTML/.test(js));
ok("polish-loop.js hardcodes no page copy",
  !/Publishes two Shorts|click the water|HAND-BUILT|CASE FILES|WILDCLASH ARENA/.test(js));

/* ---------- stub-DOM execution ---------- */
function makeEl(tag) {
  const el = {
    tagName: (tag || "div").toUpperCase(), children: [], style: {
      props: {}, setProperty(k, v) { this.props[k] = v; },
      removeProperty(k) { delete this.props[k]; }
    },
    classList: {
      _s: new Set(),
      add(c) { this._s.add(c); }, remove(c) { this._s.delete(c); },
      contains(c) { return this._s.has(c); }
    },
    listeners: {}, textContent: "", className: "", offsetWidth: 300,
    addEventListener(t, f) { (this.listeners[t] = this.listeners[t] || []).push(f); },
    appendChild(c) { this.children.push(c); return c; },
    getBoundingClientRect() { return { left: 0, top: 0, width: 200, height: 100 }; },
    fire(t, ev) { (this.listeners[t] || []).forEach(f => f(ev || {})); }
  };
  return el;
}
const tray = makeEl("span"), reroll = makeEl("button"), grid = makeEl("div"), card = makeEl("article");
const tab = makeEl("button"), rootEl = makeEl("html");
const tankWrapEl = makeEl("div"), tankHintEl = makeEl("p");
const bodyEl = makeEl("body");
bodyEl.firstChild = null;
bodyEl.insertBefore = function(c) { this.children.unshift(c); return c; };
const intervals = [];
const sandbox = {
  window: null, document: {
    documentElement: rootEl,
    body: bodyEl,
    getElementById: id => id === "reroll" ? reroll : id === "grid" ? grid : null,
    querySelector: sel => sel.includes("xp-tray") ? tray
      : sel === ".tank-wrap" ? tankWrapEl : sel === ".tank-hint" ? tankHintEl : null,
    querySelectorAll: sel => sel.includes(".era-xp .card") ? [card]
      : sel.includes(".era-xp .tab") ? [tab] : [],
    createElement: t => makeEl(t)
  },
  setInterval: (f, ms) => { intervals.push(ms); return 1; },
  clearInterval: () => {},
  setTimeout: (f) => { f(); return 1; },
  performance: { now: () => 360000 },
  console
};
sandbox.window = {
  matchMedia: q => ({ matches: q.includes("pointer:fine") }),
  __bgTest: { paletteXmbAt: () => ({ hW: 200, hG: 210, s: 60, l: 55 }) },
  __plTest: null
};
sandbox.window.window = sandbox.window;
vm.createContext(sandbox);
vm.runInContext(js, sandbox);
const T = sandbox.window.__plTest;

ok("polish-loop.js executes in stub DOM", !!T);
ok("test hook reports 340 passes", T && T.passes === 340);
ok("clock element appended to tray", tray.children.length === 1 && tray.children[0].className === "pl-clock");
ok("clock text is XP format", /^\d{1,2}:\d{2} [AP]M$/.test(T.clockText()), T.clockText());
/* batch 5: the clock is a split-node build (pass 83) */
const clockKids = tray.children[0] ? tray.children[0].children : [];
ok("clock is a split-node build (3 spans)", clockKids.length === 3, "kids=" + clockKids.length);
ok("clock colon is its own span", clockKids.length === 3 && clockKids[1].className === "pl-colon"
  && clockKids[1].textContent === ":");
ok("clock spans compose the clock text", clockKids.length === 3
  && clockKids[0].textContent + ":" + clockKids[2].textContent === T.clockText());
ok("clock formatter: midnight", T.clockFormat(new Date(2026, 0, 1, 0, 5)) === "12:05 AM");
ok("clock formatter: noon", T.clockFormat(new Date(2026, 0, 1, 12, 30)) === "12:30 PM");
ok("clock formatter: afternoon pads minutes", T.clockFormat(new Date(2026, 0, 1, 15, 7)) === "3:07 PM");
ok("clock refresh interval is 20s", intervals.includes(20000));
ok("reroll shuffle wired", T.shuffleWired === true);
reroll.fire("click");
ok("reroll click runs feedback without error", true);
card.fire("pointermove", { clientX: 150, clientY: 25 });
ok("card pointermove sets shadow vars",
  card.style.props["--plshx"] === "0.0px" && card.style.props["--plshy"] === "9.0px",
  JSON.stringify(card.style.props));
card.fire("pointerleave");
ok("card pointerleave clears shadow vars", Object.keys(card.style.props).length === 0);

/* ---------- batch 2: palette feed, tab hook, count helper ---------- */
ok("palette feed applied from the bg hook", T.paletteApplied() === true);
ok("palette var --plx-hW published", rootEl.style.props["--plx-hW"] === "200.0",
  JSON.stringify(rootEl.style.props));
ok("palette var --plx-hG published", rootEl.style.props["--plx-hG"] === "210.0");
ok("palette var --plx-s carries %", rootEl.style.props["--plx-s"] === "60.0%");
ok("palette var --plx-l carries %", rootEl.style.props["--plx-l"] === "55.0%");
ok("palette refresh interval is 4s", intervals.includes(4000));
ok("filter-tab hook wired", T.refilterWired === true);
const realST = sandbox.setTimeout;
sandbox.setTimeout = () => 99; /* hold the cleanup timer so the pulse is observable */
tab.fire("click");
ok("tab click pulses the refilter class", grid.classList.contains("pl-refilter"));
sandbox.setTimeout = realST;
ok("marquee not built below 1600px", T.marqueeBuilt === false);
ok("type-on unwired without IntersectionObserver (graceful)", T.typeWired === false);
ok("countText: zero frame", T.countText("11", 0) === "0");
ok("countText: full frame is the shipped string", T.countText("11", 1) === "11");
ok("countText: suffix rides the count", T.countText("2 / DAY", 0.5) === "1 / DAY");
ok("countText: suffix exact at rest", T.countText("2 / DAY", 1) === "2 / DAY");
ok("countText: non-numeric untouched", T.countText("N/A", 0.5) === "N/A");

/* ---------- batch 3: dip, settle, scroll-depth, skip link ---------- */
ok("start-pill dip unwired without the pill (graceful)", T.dipWired === false);
ok("entry settle unwired without IntersectionObserver (graceful)", T.settleWired === false);
ok("scroll-depth unwired without bands (graceful)", T.progWired === false);
ok("skip link built", T.skipBuilt === true);
ok("skip link is the body's first child",
  bodyEl.children.length >= 1 && bodyEl.children[0].className === "pl-skip");
ok("skip link targets the work", bodyEl.children[0] && bodyEl.children[0].href === "#work");
ok("bandProgress: band below viewport is 0", T.bandProgress(1000, 500, 800) === 0);
ok("bandProgress: band fully traversed is 1", T.bandProgress(-500, 500, 800) === 1);
ok("bandProgress: mid-traversal fraction",
  Math.abs(T.bandProgress(0, 500, 800) - 800 / 1300) < 0.001,
  String(T.bandProgress(0, 500, 800)));

/* ---------- batch 4: task type-on + headline settle hooks ---------- */
ok("task type-on unwired without the taskbar (graceful)", T.taskTypeWired === false);
ok("headline settle unwired without IntersectionObserver (graceful)", T.hsettleWired === false);
sandbox.setTimeout = () => 99; /* hold cleanup timers so the classes stay observable */
reroll.fire("click");
ok("reroll click raises the casting shadow (pass 61)", reroll.classList.contains("pl-casting"));
sandbox.setTimeout = realST;

/* ---------- batch 5: masthead hook, stat count-up, page light ---------- */
ok("masthead ruledraw unwired without IntersectionObserver (graceful)", T.ruledrawWired === false);
ok("stat count-up unwired without IntersectionObserver (graceful)", T.statCountWired === false);
ok("page light built on arrival (pass 100)", T.pagelightBuilt === true);
ok("page light element is in the body",
  bodyEl.children.some(c => c.className === "pl-pagelight"));

/* ---------- batch 6: task pressed-inset hook ---------- */
ok("task pressed-inset unwired without the taskbar (graceful)", T.taskPressedWired === false);

/* ---------- batch 8: spot checks + chosen-tab hook ---------- */
ok("RE-ROLL rim held out while casting (pass 141)", css.includes(".reroll:not(.pl-casting):hover"));
ok("door filing edge present (pass 142)", css.includes("box-shadow:inset 3px 0 0 #000080"));
ok("tank hint inversion present (pass 144)", css.includes("background:rgba(11,95,134,.92);color:#eafffb"));
ok("chosen tab class state present (pass 146)", css.includes(".tab.pl-chosen"));
ok("menu tick brighten present (pass 149)", css.includes(".ah-menu:has(a:hover)::before"));
ok("footer focus yellow present (pass 150)", css.includes("background:#ff0;color:#000"));
ok("hint/stat transitions killed under reduced motion", rm.includes(".tank-hint,"));
ok("chosen-tab hook wired", T.chosenWired === true);
ok("tab click marks the tab chosen (pass 146)", tab.classList.contains("pl-chosen"));

/* ---------- batch 9: state-pass spot checks (CSS-only batch) ---------- */
ok("RE-ROLL rim on press present (pass 161)", css.includes(".reroll:not(.pl-casting):active"));
ok("filing edge bleed present (pass 162)", css.includes("inset 3px 0 12px rgba(0,0,128,.45)"));
ok("ghost press ink present (pass 163)", css.includes(".btn-ghost:active")
  && css.includes("background:rgba(122,31,31,.2)"));
ok("hint inversion glow present (pass 164)", css.includes("box-shadow:0 0 22px rgba(64,200,220,.5)"));
ok("machines value fade present (pass 165)", css.includes(".readout .val{transition:color .2s ease,text-shadow .2s ease}"));
ok("task release snap present (pass 166)", css.includes(".xp-task:not(.pl-pressed)"));
ok("phosphor draw brightens present (pass 167)", css.includes("door:focus-within h3{color:#a5ffb0"));
ok("entry number deepening present (pass 168)", css.includes(".scrap:focus-within .entry-no{color:#5f2413}"));
ok("tagline tick brighten present (pass 169)", css.includes(".ah-dialog:has(a:hover)::after"));
ok("colophon focus cycle present (pass 170)", css.includes(".term:has(a:focus-visible) .colophon"));
ok("drop cap press stamp present (pass 171)", css.includes(".screed:active p:nth-of-type(2)::first-letter"));
ok("chosen tab shadow present (pass 172)", css.includes(".tab.pl-chosen{box-shadow:0 3px 7px rgba(0,25,70,.35)"));
ok("CD RACK focus warmth present (pass 173)", css.includes('a[href$="cds.html"]:focus-visible'));
ok("XP close press present (pass 174)", css.includes(".xp-close:active"));
ok("doors depth rule present (pass 175)", css.includes(".era-doors .sec-head::after{background:#000080}"));
ok("scrap ruling deepens present (pass 176)", css.includes("rgba(122,90,40,.2) 23px 24px"));
ok("tagline link press present (pass 177)", css.includes(".ah-dialog a:active"));
ok("reticle corners close present (pass 178)", css.includes(".door:active .no::before{transform:translate(1px,1px)"));
ok("tab press settle present (pass 179)", css.includes(".era-xp .tab:active"));
ok("SECTION letters glow present (pass 180)", css.includes("text-shadow:0 0 6px rgba(255,255,255,.55)"));
ok("colophon focus cycle killed under reduced motion", rm.includes(".term:has(a:focus-visible) .colophon"));
ok("batch-9 transitions killed under reduced motion", rm.includes(".readout .val,.ah-dialog::after,.ah-dialog a"));

/* ---------- batch 10: state-pass spot checks (CSS-only batch) ---------- */
ok("SEARCH focus glow present (pass 181)", css.includes('a[href$="search.html"]:focus-visible'));
ok("stat hint press azure present (pass 182)", css.includes(".stat:active .src{color:#0b76c4"));
ok("filing edge slow release present (pass 183)", css.includes("box-shadow .45s ease"));
ok("hint glow palette-fed present (pass 184)", css.includes("box-shadow:0 0 22px hsl(var(--plx-hW)"));
ok("machines target blink present (pass 185)", css.includes(".era-source:target .readout .row .name::before"));
ok("chosen tab filter snap present (pass 186)", css.includes(".tab:not(.pl-chosen)"));
ok("reticle release tempo present (pass 187)", css.includes("border-color .25s ease"));
ok("reticle press tempo present (pass 187)", css.includes("border-color .18s ease"));
ok("stamp grain second step present (pass 188)", css.includes("rgba(122,31,31,.19) 7px 8px"));
ok("menu tick focus-within present (pass 189)", css.includes(".ah-menu:focus-within::before"));
ok("badge letters keyboard present (pass 190)", css.includes(".term:has(a:focus-visible) .fbadge"));
ok("start pill press present (pass 191)", css.includes(".xp-start:active"));
ok("open link press step present (pass 192)", css.includes(".card:active .open{transform:translateX(6px)"));
ok("door title press present (pass 193)", css.includes(".door h2 a:active{filter:brightness(1.3)"));
ok("machines row wash present (pass 194)", css.includes(".readout .row:hover{background:rgba(255,102,0,.05)"));
ok("study button focus warmth present (pass 195)", css.includes(".era-medieval .btn:focus-visible"));
ok("tank target light present (pass 196)", css.includes(".era-aero:target .tank-wrap::before"));
ok("menu press glow present (pass 197)", css.includes(".ah-menu a:active"));
ok("fallout title amber press present (pass 198)", css.includes(".era-fallout .door:active h3{color:#ffb000}"));
ok("scrap press present (pass 199)", css.includes(".era-medieval .scrap:active"));
ok("skip link palette rim present (pass 200)", css.includes(".pl-skip:focus-visible"));
ok("machines target blink killed under reduced motion", rm.includes(".era-source:target .readout .row .name::before"));
ok("batch-10 transitions killed under reduced motion", rm.includes(".era-doors .door h2 a,.ah-menu a"));

/* ---------- batch 11: state-pass spot checks (CSS-only batch) ---------- */
ok("stat figure press azure present (pass 201)", css.includes(".stat:active b{color:#0b76c4"));
ok("filing edge half bleed present (pass 202)", css.includes(":not(:has(h2 a:focus-visible))")
  && css.includes("inset 3px 0 6px rgba(0,0,128,.22)"));
ok("sonar arrival ping present (pass 203)", css.includes(".era-aero:target .tank-hint::after{animation:pl-sonar 2.6s ease-out 1}"));
ok("sonar arrival ping killed under reduced motion", rm.includes(".era-aero:target .tank-hint::after"));
ok("readout stagger wash present (pass 204)", css.includes(".era-source:target .readout .row{background:rgba(255,102,0,.05)")
  && css.includes("transition-delay:0s,.35s"));
ok("start pill slow return present (pass 205)", css.includes(".xp-start:not(:active)")
  && css.includes("filter .5s ease"));
ok("fallout button title pairing present (pass 206)", css.includes(".door:has(.btn:active) h3{color:#ffb000}"));
ok("pin shadow tighten present (pass 207)", css.includes(".scrap:active::after")
  && css.includes("box-shadow:0 1px 2px rgba(0,0,0,.5)"));
ok("pin transition killed under reduced motion", rm.includes(".era-medieval .scrap::after"));
ok("menu pre-glow present (pass 208)", css.includes(".ah-menu a:focus-visible"));
ok("badge letters resting focus present (pass 209)", css.includes(".term:focus-within .fbadge{letter-spacing:.06em}"));
ok("ARCADE press step present (pass 210)", css.includes('a[href$="arcade.html"]:active'));
ok("marquee touch hold present (pass 211)", css.includes(".foot-badges.pl-marquee-on:active .pl-mtrack"));
ok("hint tap inversion present (pass 212)", css.includes(".tank-wrap:active .tank-hint"));
ok("card art press settle present (pass 213)", css.includes(".card:active a.art img"));
ok("stamp press present (pass 214)", css.includes(".scrap:active .stamp")
  && css.includes("rotate(0) scale(.94)"));
ok("SECTION press glow present (pass 215)", css.includes(".era-doors .door:active .no"));
ok("door tick breath hold present (pass 216)", css.includes(".era-fallout .door:active .no{animation-play-state:paused}"));
ok("scroll cue press flash present (pass 217)", css.includes(".ah-scroll:active{filter:brightness(1.45)}"));
ok("tray middle light present (pass 218)", css.includes(".xp-tray:hover .xp-tdot:nth-child(2)"));
ok("tray middle transition killed under reduced motion", rm.includes("xp-tdot:nth-child(2)"));
ok("ornament press turn present (pass 219)", css.includes("rotate(225deg)"));
ok("skip link press present (pass 220)", css.includes(".pl-skip:active{transform:translateY(1px)}"));

/* ---------- batch 12: state-pass spot checks + ping hook ---------- */
ok("stat figure half-light present (pass 221)", css.includes(".stat:focus-visible b")
  && css.includes("text-shadow:0 0 8px rgba(11,118,196,.45)"));
ok("stat figure transition killed under reduced motion", rm.includes("body.t-gloss .era-gloss .stat b,"));
ok("sonar press ping present (pass 222)", css.includes(".tank-hint.pl-ping::after{animation:pl-sonar 2.6s ease-out 1}"));
ok("sonar press ping killed under reduced motion", rm.includes(".tank-hint.pl-ping::after"));
ok("filing edge press bleed present (pass 223)", css.includes(".era-doors .door:active p:last-of-type"));
ok("readout value stagger present (pass 224)", css.includes(".era-source:target .readout .row .val{color:#fff}")
  && css.includes(".row:nth-child(6) .val{transition-delay:.35s}"));
ok("reticle half amber present (pass 225)", css.includes(".door:focus-within:not(:active) .no::before")
  && css.includes("border-top-color:rgba(255,176,0,.5)"));
ok("task caret arrival present (pass 226)", css.includes(".era-xp:target .xp-task::after"));
ok("task caret killed under reduced motion", rm.includes(".era-xp:target .xp-task::after"));
ok("pin press flat present (pass 227)", css.includes(".scrap:active::after{transform:rotate(0) scale(.95)}"));
ok("tagline focus stair present (pass 228)", css.includes(".ah-dialog a:focus-visible")
  && css.includes("text-shadow:0 0 12px var(--ah-edge,#7fd4ff)"));
ok("colophon press cycle present (pass 229)", css.includes(".term:active .colophon"));
ok("colophon press cycle killed under reduced motion", rm.includes(".term:active .colophon"));
ok("nav trio press steps present (pass 230)", css.includes('a[href$="search.html"]:active')
  && css.includes('a[href$="cds.html"]:active'));
ok("drop cap keyboard fill present (pass 231)", css.includes(".screed:focus-within p:nth-of-type(2)::first-letter"));
ok("marquee footer-tab hold present (pass 232)", css.includes(".term:focus-within .pl-mtrack{animation-play-state:paused}"));
ok("scroll cue ring takes the edge light (pass 233)", css.includes("body.t-gloss .ah-scroll:focus-visible{outline-color:var(--ah-edge,#7fd4ff)}"));
ok("door tick tab hold present (pass 234)", css.includes(".era-fallout .door:focus-within .no{animation-play-state:paused}"));
ok("reticle arrival posts present (pass 235)", css.includes(".era-fallout:target .door:not(:active) .no::before"));
ok("hint arrival glow present (pass 236)", css.includes(".era-aero:target .tank-hint"));
ok("ornament arrival turn present (pass 237)", css.includes(".era-news:target .screed:not(:active) .big::after"));
ok("entry number arrival ink present (pass 238)", css.includes(".era-medieval:target .entry-no{color:#5f2413}"));
ok("CONTACT press step present (pass 239)", css.includes(".kit-top nav a.hot:active"));
ok("CONTACT gold light present (pass 240)", css.includes(".kit-top nav a.hot:focus-visible")
  && css.includes("text-shadow:0 0 9px rgba(255,190,60,.8)"));
ok("ping hook wired", T.pingWired === true);
tankWrapEl.fire("pointerdown");
ok("wrap press lands the ping class (pass 222)", tankHintEl.classList.contains("pl-ping"));
tankHintEl.fire("animationend");
ok("ping class leaves on animationend (pass 222)", !tankHintEl.classList.contains("pl-ping"));

/* ---------- batch 13: repair + arrival-state spot checks ---------- */
ok("hero ring repair present (pass 241)", css.includes("body.t-gloss .ah-menu a:focus-visible")
  && css.includes("body.t-gloss .ah-dialog a:focus-visible"));
ok("readout label warm mix present (pass 242)", css.includes(".era-source:target .readout .row .name")
  && css.includes("color-mix(in srgb,#ff6600 50%,#ffffff)"));
ok("stat row quarter glow present (pass 243)", css.includes(".era-gloss:focus-within .stat:not(:focus-visible) b")
  && css.includes("rgba(11,118,196,.22)"));
ok("start bevel flip present (pass 244)", css.includes(".era-xp .xp-start:active")
  && css.includes("inset 0 2px 5px rgba(0,30,0,.5)"));
ok("chip ground arrival fill present (pass 245)", css.includes(".era-fallout:target .door .no")
  && css.includes("background-color:rgba(255,176,0,.16)"));
ok("entry title half ink present (pass 246)", css.includes(".era-medieval:target .scrap h3")
  && css.includes("color-mix(in srgb,#5f2413 50%,#4a2f16)"));
ok("prompt caret tempo present (pass 247)", css.includes(".term:focus-within>p:first-of-type::after")
  && css.includes("animation-duration:.8s"));
ok("tagline plate rim present (pass 248)", css.includes(".ah-dialog:focus-within")
  && css.includes("drop-shadow(0 0 10px"));
ok("nav shared light present (pass 249)", css.includes(".kit-top nav a:hover,.kit-top nav a:focus-visible")
  && css.includes("text-shadow:0 0 9px rgba(240,248,255,.4)"));
ok("tank wrap arrival rim present (pass 250)", css.includes(".era-aero:target .tank-wrap"));
ok("fallout title arrival draw present (pass 251)", css.includes(".era-fallout:target .door h3")
  && css.includes("color:#a5ffb0!important"));
ok("readout rim arrival present (pass 252)", css.includes(".era-source:target .readout{"));
ok("drop cap arrival edge present (pass 253)", css.includes(".era-news:target .screed p:nth-of-type(2)::first-letter"));
ok("catalogue rule arrival draw present (pass 254)", css.includes(".era-medieval:target .scrap h3{background-size:100% 2px}"));
ok("menu plate rim present (pass 255)", css.includes(".ah-menu:focus-within"));
ok("stat sibling sweep present (pass 256)", css.includes(".era-gloss:focus-within .stat:not(:focus-visible)::after{left:135%}"));
ok("footer link press block present (pass 257)", css.includes(".era-teletext .term li a:active{background:#ff0;color:#000}"));
ok("task caret attended present (pass 258)", css.includes(".era-xp:focus-within:not(:target) .xp-task:not(.pl-typing)::after"));
ok("badge held opening present (pass 259)", css.includes(".era-teletext .term:active .fbadge{letter-spacing:.06em}"));
ok("scroll cue pre-light present (pass 260)", css.includes(".ah-scroll:focus-visible{filter:brightness(1.25)")
  && css.includes("pl-cuepulse 12s ease-in-out -4s infinite}"));
ok("batch-13 transitions killed under reduced motion",
  rm.includes("body.t-gloss .era-source .readout .row .name,") && rm.includes(".ah-dialog,.ah-menu,.ah-scroll,"));

/* ---------- batch 14: repairs + arrival-state spot checks ---------- */
ok("scroll cue press-flare repair present (pass 261)", css.includes(".ah-scroll:active{filter:brightness(1.45);")
  && css.includes("pl-cuepulse 12s ease-in-out -4s infinite}"));
ok("phosphor step repair present (pass 262)", css.includes(".era-fallout .door:hover h3")
  && css.includes("color:#a5ffb0!important")
  && css.includes(".door:active h3{color:#ffb000!important}")
  && css.includes(":has(.btn:active) h3{color:#ffb000!important}"));
ok("chip peak arrival present (pass 263)", css.includes(".era-fallout:target .door .no{animation:none")
  && css.includes("box-shadow:0 0 14px rgba(255,176,0,.6)"));
ok("stat hint row light present (pass 264)", css.includes(".era-gloss:focus-within .stat:not(:focus-visible) .src")
  && css.includes("text-shadow:0 0 6px rgba(11,118,196,.22)"));
ok("start bevel slow release present (pass 265)", css.includes("filter .5s ease,box-shadow .3s ease"));
ok("tagline plate press rim present (pass 266)", css.includes(".ah-dialog:active{"));
ok("nav plain press steps present (pass 267)", css.includes('a[href$="#work"]:active')
  && css.includes('a[href$="notes.html"]:active') && css.includes('a[href$="resume.html"]:active'));
ok("readout label arrival glow present (pass 268)", css.includes("text-shadow:0 0 9px rgba(255,102,0,.38)"));
ok("stamp half-ink pool present (pass 269)", css.includes(".era-medieval:focus-within .stamp{")
  && css.includes("rgba(122,31,31,.15)"));
ok("counter arrival flash present (pass 270)", css.includes(".era-brutal.p3-inview .cell span{animation:pl-tickflash .55s ease 1}")
  && css.includes("animation-delay:.36s"));
ok("counter arrival flash killed under reduced motion", rm.includes(".era-brutal.p3-inview .cell span"));
ok("doors arrival light present (pass 271)", css.includes(".era-doors.p3-inview .door:not(:active) .no"));
ok("footer badge arrival opening present (pass 272)", css.includes(".era-teletext:target .fbadge{letter-spacing:.06em}"));
ok("menu number press step present (pass 273)", css.includes(".ah-menu a:active .ah-mi{transform:translateX(5px)}"));
ok("menu plate hover rim present (pass 274)", css.includes(".ah-menu:hover:not(:focus-within)")
  && css.includes("var(--ah-edge,#7fd4ff) 30%,transparent"));
ok("stat figure hover glow present (pass 275)", css.includes(".stat:hover:not(:focus-visible) b")
  && css.includes("text-shadow:0 0 8px rgba(11,118,196,.22)"));
ok("tray landing light present (pass 276)", css.includes(".era-xp:target .xp-tray .xp-tdot:nth-child(2){filter:brightness(1.6)}"));
ok("readout half rim present (pass 277)", css.includes(".era-source:focus-within:not(:target) .readout")
  && css.includes("rgba(255,102,0,.09)"));
ok("stamp arrival straighten present (pass 278)", css.includes(".era-medieval:target .stamp{animation:none;transform:rotate(0)}"));
ok("drop cap arrival fill present (pass 279)", css.includes(".era-news:target .screed p:nth-of-type(2)::first-letter")
  && css.includes("background-color:rgba(122,31,31,.92)"));
ok("colophon arrival cycle present (pass 280)", css.includes(".era-teletext:target .term .colophon"));
ok("colophon arrival cycle killed under reduced motion", rm.includes(".era-teletext:target .term .colophon"));

/* ---------- batch 15: repairs + state-parity spot checks ---------- */
ok("stamp straighten repair present (pass 281)", css.includes(".scrap:focus-within .stamp,\nbody.t-gloss .era-medieval .scraps .scrap:nth-child(even):hover .stamp")
  && css.includes("animation:none;transform:rotate(0)}"));
ok("stamp press repair present (pass 282)", css.includes(".era-medieval .scrap:active .stamp,\nbody.t-gloss .era-medieval .scraps .scrap:nth-child(even):active .stamp")
  && css.includes("animation:none;transform:rotate(0) scale(.94)}"));
ok("stat press sheen hold present (pass 283)", css.includes(".era-gloss .stat:active::after{left:23%}"));
ok("readout half wash present (pass 284)", css.includes(".era-source:hover:not(:target) .readout .row:not(:hover)")
  && css.includes(".era-source:focus-within:not(:target) .readout .row:not(:hover)")
  && css.includes("background:rgba(255,102,0,.025)"));
ok("door title bar press present (pass 285)", css.includes(".era-doors .door:active h2 a")
  && css.includes("background-color:#000080;color:#fff!important}"));
ok("tray first dot arrival hold present (pass 286)", css.includes(".era-xp:target .xp-tray .xp-tdot:first-child")
  && css.includes("animation:none;opacity:1}"));
ok("dialog plate hover rim present (pass 287)", css.includes(".ah-dialog:hover:not(:focus-within)"));
ok("news solid button states present (pass 288)", css.includes(".era-news .screed .btn:hover:not(:active)")
  && css.includes(".era-news .screed .btn:focus-visible:not(:active)"));
ok("teletext label arrival glow present (pass 289)", css.includes(".era-teletext:target .term li b")
  && css.includes("text-shadow:0 0 7px currentColor"));
ok("brutal figure held red present (pass 290)", css.includes(".era-brutal .cell:hover b{color:#ff3b30}")
  && css.includes(".era-brutal .cell b{transition:color .18s ease}"));
ok("card open step present (pass 291)", css.includes(".era-xp .card .open:hover")
  && css.includes(".era-xp .card .open:focus-visible{transform:translateX(2px)}"));
ok("chip pulse hover hold present (pass 292)", css.includes(".era-fallout .door:hover .no{animation-play-state:paused}"));
ok("tray last dot arrival hold present (pass 293)", css.includes(".era-xp:target .xp-tray .xp-tdot:last-of-type"));
ok("pin hover step present (pass 294)", css.includes(".scrap:hover:not(:active)::after")
  && css.includes("box-shadow:0 2px 4px rgba(0,0,0,.45)"));
ok("teletext row press wash present (pass 295)", css.includes(".era-teletext .term li:active{background:rgba(0,0,255,.4)}"));
ok("start pill band pre-light present (pass 296)", css.includes(".era-xp:hover .xp-start:not(:active)"));
ok("badge hand opening present (pass 297)", css.includes(".era-teletext .term:hover .fbadge{letter-spacing:.06em}"));
ok("plain caption press dip present (pass 298)", css.includes(".xp-b:not(.xp-close):active{filter:brightness(.9)}"));
ok("tank wrap press rim present (pass 299)", css.includes(".era-aero .tank-wrap:active")
  && css.includes("0 0 13px hsl(var(--plx-hW)"));
ok("start pill arrival light present (pass 300)", css.includes(".era-xp:target .xp-start:not(:active)"));
ok("readout half rim band-hover carrier present (pass 301)", css.includes(".era-source:hover:not(:target) .readout:not(:hover)")
  && css.includes("0 0 26px rgba(255,102,0,.09)"));
ok("tank arrival frame light present (pass 302)", css.includes(".era-aero:target .tank-frame")
  && css.includes("inset 0 1px 0 hsl(var(--plx-hW) var(--plx-s) var(--plx-l) / .55)"));
ok("tank press frame light present (pass 303)", css.includes(".tank-wrap:active .tank-frame")
  && css.includes("inset 0 1px 0 hsl(var(--plx-hW) var(--plx-s) var(--plx-l) / .7)"));
ok("stat press hold armed twin present (pass 304)", css.includes(".era-gloss:focus-within .stat:active:not(:focus-visible)::after")
  && css.includes("left:23%"));
ok("scroll cue glow retirement present (pass 305)", css.includes(".ah-scroll:hover{animation:p3-bob 2.2s ease-in-out infinite")
  && css.includes(".ah-scroll:focus-visible{animation:p3-bob 2.2s ease-in-out infinite")
  && css.includes(".ah-scroll:active{animation:p3-bob 2.2s ease-in-out infinite")
  && css.includes("pl-cuepulse 12s ease-in-out -4s infinite"));
ok("task button hover present (pass 306)", css.includes(".xp-taskbar .xp-task:hover")
  && css.includes("filter:brightness(1.18)"));
ok("task button press present (pass 307)", css.includes(".xp-taskbar .xp-task:active")
  && css.includes("filter:brightness(.92)"));
ok("task button arrival press present (pass 308)", css.includes(".era-xp:target .xp-taskbar .xp-task")
  && css.includes("inset 0 2px 5px rgba(0,24,72,.5)"));
ok("tray colon arrival hold present (pass 309)", css.includes(".era-xp:target .pl-clock .pl-colon")
  && css.includes("animation:none; opacity:1"));
ok("tray colon hover steady present (pass 310)", css.includes(".xp-tray:hover .pl-clock .pl-colon"));
ok("entry title hover ink present (pass 311)", css.includes(".scrap:hover h3")
  && css.includes("color:#7c2d12"));
ok("entry title press ink present (pass 312)", css.includes(".scrap:active h3")
  && css.includes("color:#5f2108"));
ok("tank window hover light present (pass 313)", css.includes(".tank-wrap:hover:not(:active) .tank-frame")
  && css.includes("inset 0 1px 0 hsl(var(--plx-hW) var(--plx-s) var(--plx-l) / .3)"));
ok("teletext prompt arrival flip present (pass 314)", css.includes(".era-teletext:target .term>p:first-of-type .prompt")
  && css.includes("color:inherit"));
ok("start pill keyboard pre-light present (pass 315)", css.includes(".era-xp:focus-within:not(:target) .xp-start")
  && css.includes("filter:brightness(1.08) saturate(1.08)"));
ok("entry number press present (pass 316)", css.includes(".scrap:active .entry-no")
  && css.includes("color:#7c2d12"));
ok("fallout selection present (pass 317)", css.includes(".era-fallout ::selection")
  && css.includes("background:#ffb000; color:#0a0f0a"));
ok("teletext selection present (pass 318)", css.includes(".era-teletext ::selection")
  && css.includes("background:#ffff00; color:#000"));
ok("xp selection present (pass 319)", css.includes(".era-xp ::selection")
  && css.includes("background:#316ac5; color:#fff"));
ok("machines selection present (pass 320)", css.includes(".era-source ::selection")
  && css.includes("background:#f60; color:#000"));

/* ---------- batch 17: arrival + parity spot checks ---------- */
ok("footer badge press dip present (pass 321)", css.includes(".era-teletext .fbadge:active")
  && css.includes("inset 0 2px 5px rgba(0,0,0,.45)"));
ok("screed arrival warmth present (pass 322)", css.includes(".era-news:target .screed")
  && css.includes("0 0 0 1px rgba(122,31,31,.35)"));
ok("fallout door arrival rim present (pass 323)", css.includes(".era-fallout:target .door")
  && css.includes("0 0 0 1px rgba(125,255,138,.4)"));
ok("pip-boy device hover glow present (pass 324)", css.includes(".era-fallout .pip-device:hover")
  && css.includes("0 0 14px rgba(125,255,138,.1)"));
ok("pip-boy device arrival glow present (pass 325)", css.includes(".era-fallout:target .pip-device")
  && css.includes("0 0 22px rgba(125,255,138,.16)"));
ok("screed hover lift present (pass 326)", css.includes(".era-news .screed:hover")
  && css.includes("0 10px 26px rgba(18,48,63,.26)"));
ok("screed keyboard lift present (pass 327)", css.includes(".era-news .screed:focus-within")
  && css.includes("0 10px 26px rgba(18,48,63,.26)"));
ok("work card keyboard lift present (pass 328)", css.includes(".era-xp .card:focus-within")
  && css.includes("translateY(-4px) rotate(-.3deg)"));
ok("ticker hover pause present (pass 329)", css.includes(".kit-marquee:hover .kit-marquee-track")
  && css.includes("animation-play-state:paused"));
ok("xp close press dip present (pass 330)", css.includes(".xp-b.xp-close:active")
  && css.includes("filter:brightness(.92)"));
ok("console cursor arrival hold present (pass 331)", css.includes(".era-source:target .readout .blink")
  && css.includes("animation:none; opacity:1"));
ok("gloss selection present (pass 332)", css.includes(".era-gloss ::selection")
  && css.includes("background:#0b76c4; color:#fff"));
ok("door button keyboard pre-light present (pass 333)", css.includes(".era-fallout .door:focus-within .btn")
  && css.includes("0 0 8px rgba(255,176,0,.3)"));
ok("door button arrival warm present (pass 334)", css.includes(".era-fallout:target .door .btn")
  && css.includes("0 0 16px rgba(255,176,0,.38)"));
ok("screed headline hover ink present (pass 335)", css.includes(".era-news .screed:hover .big")
  && css.includes("color:#7a1f1f"));
ok("console cursor row-hover hold present (pass 336)", css.includes(".readout .row:hover .blink")
  && css.includes("animation:none; opacity:1"));
ok("stat keyboard lift present (pass 337)", css.includes(".stat:focus-visible:not(:active)")
  && css.includes("transform:translateY(-3px)"));
ok("screed button pre-light present (pass 338)", css.includes(".screed:hover .btn:not(:hover):not(:active)")
  && css.includes("filter:brightness(1.05)"));
ok("door button hover pre-light present (pass 339)", css.includes(".era-fallout .door:hover .btn:not(:hover):not(:active)")
  && css.includes("0 0 8px rgba(255,176,0,.3)"));
ok("screed headline keyboard ink present (pass 340)", css.includes(".era-news .screed:focus-within .big")
  && css.includes("color:#7a1f1f"));

ok("caption faces warm on door hover (pass 341)", css.includes(".era-doors .door:hover .w95-b")
  && css.includes("background:#d6d6d6"));
ok("caption faces shade on door press (pass 342)", css.includes(".era-doors .door:active .w95-b")
  && css.includes("background:#b4b4b4"));
ok("close face bevel flips on its own press (pass 343)", css.includes(".era-doors .door .w95-close:active")
  && css.includes("inset 1px 1px 0 #404040,inset -1px -1px 0 #dfdfdf"));
ok("solid button lands stamped (pass 344)", css.includes(".era-news:target .screed .btn")
  && css.includes("inset 0 3px 9px rgba(74,42,8,.5)"));
ok("ghost button lands inked (pass 345)", css.includes(".era-news:target .screed .btn-ghost")
  && css.includes("border-color:#7a1f1f;color:#7a1f1f"));
ok("headline lands inked (pass 346)", css.includes(".era-news:target .screed .big{color:#7a1f1f}"));
ok("screed ring deepens on press (pass 347)", css.includes(".era-news .screed:active")
  && css.includes("0 0 0 1px rgba(122,31,31,.5),0 0 32px rgba(122,31,31,.25)"));
ok("study button lands sepia (pass 348)", css.includes(".era-medieval:target .btn")
  && css.includes("filter:sepia(.18) brightness(1.04)"));
ok("scraps land under hover shadow (pass 349)", css.includes(".era-medieval:target .scrap")
  && css.includes("box-shadow:0 18px 30px rgba(74,47,22,.38)"));
ok("scrap tabs turn at the landing (pass 350)", css.includes(".era-medieval:target .scrap::after")
  && css.includes("transform:rotate(12deg) scale(1.1)"));
ok("cards land deeper via the feed var (pass 351)", css.includes(".era-xp:target .card{--plshy:10px}"));
ok("title bars brighten at the landing (pass 352)", css.includes(".era-xp:target .card .xp-bar")
  && css.includes("filter:brightness(1.12)"));
ok("card art lands graded (pass 353)", css.includes(".era-xp:target .card a.art img")
  && css.includes("filter:saturate(1.1) contrast(1.03)"));
ok("title bar sweeps on card press (pass 354)", css.includes(".era-xp .card:active .xp-bar::after{left:125%}"));
ok("console rim answers the press (pass 355)", css.includes(".era-source .readout:active")
  && css.includes("0 0 26px rgba(255,102,0,.18)"));
ok("row labels glow on hover (pass 356)", css.includes(".era-teletext .term li:hover b")
  && css.includes("text-shadow:0 0 7px rgba(0,255,0,.45)"));
ok("feed hint flashes on press (pass 357)", css.includes(".era-aero .tank-wrap:active .tank-hint")
  && css.includes("background:rgba(240,250,255,.95)"));
ok("title icon sinks on door press (pass 358)", css.includes(".era-doors .door:active .w95-ico")
  && css.includes("box-shadow:inset -1px -1px 0 #404040"));
ok("record chip glows on door press (pass 359)", css.includes(".era-fallout .door:active .no")
  && css.includes("box-shadow:0 0 16px rgba(255,176,0,.45)"));
ok("console cursor holds on press (pass 360)", css.includes(".era-source .readout:active .blink")
  && css.includes("animation-play-state:paused"));
ok("source line lights on stat hover (pass 361)", css.includes(".stats .stat:hover .src")
  && css.includes(".stats .stat:hover .src{color:#0b76c4}"));
ok("source line lights for the keyboard (pass 362)", css.includes(".stats .stat:focus-visible .src{color:#0b76c4}"));
ok("card index slug breathes (pass 363)", css.includes(".era-xp .card:hover .idx")
  && css.includes("letter-spacing:1.5px"));
ok("card badge lifts (pass 364)", css.includes(".era-xp .card:hover .badge")
  && css.includes("box-shadow:0 4px 8px rgba(0,16,64,.45)"));
ok("card title lights (pass 365)", css.includes(".era-xp .card:hover .xp-name")
  && css.includes("text-shadow:0 0 7px rgba(255,255,255,.4)"));
ok("pip tab presses lit (pass 366)", css.includes(".era-fallout .pip-tab:active")
  && css.includes("background:rgba(125,255,138,.14)"));
ok("pip row press deepens (pass 367)", css.includes(".era-fallout .pip-row:active{background:rgba(125,255,138,.2)}"));
ok("pane title wakes with its pane (pass 368)", css.includes(".pip-pane:focus-within .pip-pane-title")
  && css.includes("color:#7dff8a;text-shadow:0 0 6px rgba(125,255,138,.45)"));
ok("status selection glows under focus (pass 369)", css.includes(".pip-device:focus-within .pip-sb-sel")
  && css.includes("text-shadow:0 0 6px rgba(255,176,0,.5)"));
ok("status clock wakes under focus (pass 370)", css.includes(".pip-device:focus-within .pip-sb-clock{color:#7dff8a}"));
ok("log entry head goes amber (pass 371)", css.includes(".pip-entry:hover .pip-entry-head{color:#ffb000}"));
ok("session log steps in (pass 372)", css.includes("@keyframes pl-sessionstep")
  && css.includes("#pip-session-list li{animation:pl-sessionstep .32s steps(3,end) both}"));
ok("session step-in dies under reduced motion (pass 372)", rm.includes("#pip-session-list li"));
ok("doors arrival lights the standing selection (pass 373)", css.includes(".era-fallout:target .pip-sb-sel"));
ok("pressed cell figure inks red (pass 374)", css.includes(".era-brutal .cell:active b{color:#ff3b30}"));
ok("pressed cell steps down (pass 375)", css.includes(".era-brutal .cell:active{transform:translateY(1px)}"));
ok("prompt glows on terminal hover (pass 376)", css.includes(".era-teletext .term:hover .prompt")
  && css.includes("text-shadow:0 0 7px rgba(0,255,0,.45)"));
ok("contact arrival holds the prompt glow (pass 377)", css.includes(".era-teletext:target .term .prompt"));
ok("terminal links light with labels (pass 378)", css.includes(".era-teletext .term li:hover a"));
ok("contact arrival holds the link glow (pass 379)", css.includes(".era-teletext:target .term li a"));
ok("mini-deck buttons press (pass 380)", css.includes(".cdf-btn:active")
  && css.includes("filter:brightness(1.18)"));
ok("quick-view button wakes on hover (pass 381)", css.includes(".era-xp .card .qv:hover")
  && css.includes("box-shadow:0 4px 10px rgba(10,50,90,.25)"));
ok("quick-view button presses (pass 382)", css.includes(".era-xp .card .qv:active")
  && css.includes("transform:translateY(1px);filter:brightness(.96)"));
ok("quick-view button rises for the keyboard (pass 383)", css.includes(".era-xp .card .qv:focus-visible"));
ok("card title answers hover (pass 384)", css.includes(".era-xp .card:hover h3 a")
  && css.includes("color:#0b76c4!important;text-decoration:underline"));
ok("card title presses deep (pass 385)", css.includes(".era-xp .card h3 a:active{color:#08306b!important}"));
ok("door button presses in its own face (pass 386)", css.includes(".era-fallout .door .btn:active{filter:brightness(1.16)}"));
ok("door heading blooms with its door (pass 387)", css.includes(".era-fallout .door:hover h3")
  && css.includes("0 0 24px rgba(125,255,138,.6)"));
ok("study button presses into the wax (pass 388)", css.includes(".era-medieval .btn:active{filter:sepia(.38) brightness(.97)}"));
ok("call buttons glow on hover (pass 389)", css.includes(".pip-entry-cta .btn:hover{filter:brightness(1.13)}"));
ok("call buttons press brighter (pass 390)", css.includes(".pip-entry-cta .btn:active{filter:brightness(1.22)}"));
ok("call buttons glow for the keyboard (pass 391)", css.includes(".pip-entry-cta .btn:focus-visible{filter:brightness(1.13)}"));
ok("deck cover wakes with the deck (pass 392)", css.includes(".cdf-deck:hover .cdf-art")
  && css.includes("filter:brightness(1.09)"));
ok("mini-deck itself wakes (pass 393)", css.includes(".cdf-deck:focus-within{filter:brightness(1.05)}"));
ok("deck close lights up (pass 394)", css.includes(".cdf-close:hover{color:rgba(238,241,246,1)}"));
ok("readout names track out (pass 395)", css.includes(".readout .row:hover .name{letter-spacing:1.1px}"));
ok("readout cursor goes solid (pass 396)", css.includes(".readout:hover .blink")
  && css.includes("animation-play-state:paused;opacity:1"));
ok("gloss calls press dim (pass 397)", css.includes(".era-gloss .btn:active{filter:brightness(.9)}"));
ok("door title underline takes the press (pass 398)", css.includes(".era-doors .door h2 a:active{background-size:100% 3px}"));
ok("deck transport glows for the keyboard (pass 399)", css.includes(".cdf-btn:focus-visible{filter:brightness(1.16)}"));
ok("open line deepens for the keyboard (pass 400)", css.includes(".card .open:focus-visible{color:#1c5417}"));
ok("batch-20 transitions die under reduced motion", rm.includes(".era-xp .card .qv")
  && rm.includes(".cdf-deck") && rm.includes(".pip-entry-cta .btn"));

/* ---------- batch 21: STAT pane + device spot checks ---------- */
ok("readout head glows on readout hover (pass 401)", css.includes(".pip-readout:hover .pip-readout-head")
  && css.includes("0 0 8px rgba(255,176,0,.55)"));
ok("readout text brightens on readout hover (pass 402)", css.includes(".pip-readout:hover .pip-readout-text{color:#c9f5cd}"));
ok("readout head glows for the keyboard (pass 403)", css.includes("#pip-pane-stat:focus-within .pip-readout-head"));
ok("readout number pre-lights on row hover (pass 404)", css.includes(".pip-list:has(.pip-row:hover) ~ .pip-readout .pip-readout-no")
  && css.includes("0 0 7px rgba(255,176,0,.6)"));
ok("row number glows on row hover (pass 405)", css.includes(".pip-row:hover .pip-row-no"));
ok("row name tracks out on row hover (pass 406)", css.includes(".pip-row:hover .pip-row-name{letter-spacing:1.1px}"));
ok("readout text brightens for the keyboard (pass 407)", css.includes("#pip-pane-stat:focus-within .pip-readout-text{color:#c9f5cd}"));
ok("status name glows on device hover (pass 408)", css.includes(".pip-device:hover .pip-sb-name"));
ok("status count tracks out on device hover (pass 409)", css.includes(".pip-device:hover .pip-sb-count{letter-spacing:2.1px}"));
ok("session row washes on hover (pass 410)", css.includes(".pip-session-row:hover{background:rgba(125,255,138,.08)}"));
ok("session row deepens at press (pass 411)", css.includes(".pip-session-row:active{background:rgba(125,255,138,.16)}"));
ok("log entry washes on hover (pass 412)", css.includes(".pip-entry:hover{background:rgba(125,255,138,.05)}"));
ok("entry text brightens with its entry (pass 413)", css.includes(".pip-entry:hover p:not(.pip-entry-cta){color:#c9f5cd}"));
ok("entry number glows with its entry (pass 414)", css.includes(".pip-entry:hover .pip-entry-no"));
ok("tab glows on hover (pass 415)", css.includes(".pip-tab:hover{text-shadow:0 0 8px rgba(125,255,138,.5)}"));
ok("tab glows for the keyboard (pass 416)", css.includes(".pip-tab:focus-visible{text-shadow:0 0 8px rgba(125,255,138,.5)}"));
ok("readout rim wakes on hover (pass 417)", css.includes(".pip-readout:hover{box-shadow:inset 0 0 26px rgba(0,0,0,.65),0 0 14px rgba(125,255,138,.14)}"));
ok("tray wakes on hover (pass 418)", css.includes(".xp-tray:hover{filter:brightness(1.07)}"));
ok("status clock glows on device hover (pass 419)", css.includes(".pip-device:hover .pip-sb-clock"));
ok("tab label flashes at press (pass 420)", css.includes(".pip-tab:active{text-shadow:0 0 10px rgba(125,255,138,.7)}"));
ok("batch-21 transitions die under reduced motion", rm.includes(".era-fallout .pip-readout-head,")
  && rm.includes(".era-fallout .pip-session-row,")
  && rm.includes("body.t-gloss .era-xp .xp-tray{transition:none!important}"));

/* ---------- batch 22: ITEMS census + swap flash + press family ---------- */
ok("readout screen flashes on a swap (pass 421)", css.includes("@keyframes pl-swapflash")
  && css.includes(".pip-readout.pl-swap{animation:pl-swapflash .45s ease-out}"));
ok("swap flash dies under reduced motion (pass 421)", rm.includes(".pip-readout.pl-swap,"));
ok("swapped-in text settles (pass 422)", css.includes("@keyframes pl-swapsettle")
  && css.includes(".pip-readout.pl-swap .pip-readout-text:not([hidden])"));
ok("row number deepens at press (pass 423)", css.includes(".pip-row:active .pip-row-no{text-shadow:0 0 10px rgba(255,176,0,.8)}"));
ok("row name tracks out at press (pass 424)", css.includes(".pip-row:active .pip-row-name{letter-spacing:1.5px}"));
ok("door record text brightens on door hover (pass 425)", css.includes(".pip-detail .door:hover p{color:#c9f5cd!important}"));
ok("door record text blooms at press (pass 426)", css.includes(".pip-detail .door:active p")
  && css.includes("0 0 9px rgba(125,255,138,.5)"));
ok("door number wakes with its door (pass 427)", css.includes(".pip-detail .door:hover .no")
  && css.includes("0 0 11px rgba(255,176,0,.9)"));
ok("door number burns at press (pass 428)", css.includes(".pip-detail .door:active .no")
  && css.includes("0 0 14px rgba(255,176,0,.95)"));
ok("door ground takes the press (pass 429)", css.includes(".pip-detail .door:active{")
  && css.includes("0 0 18px rgba(125,255,138,.4)!important"));
ok("log entry takes the press (pass 430)", css.includes(".pip-entry:active{background:rgba(125,255,138,.13)}"));
ok("log entry head blooms at press (pass 431)", css.includes(".pip-entry:active .pip-entry-head{text-shadow:0 0 7px rgba(255,176,0,.55)}"));
ok("status selection glows on device hover (pass 432)", css.includes(".pip-device:hover .pip-sb-sel{text-shadow:0 0 6px rgba(255,176,0,.5)}"));
ok("status selection name tracks on device hover (pass 433)", css.includes(".pip-device:hover .pip-sb-sel-name{letter-spacing:2.1px}"));
ok("readout head burns at press (pass 434)", css.includes(".pip-readout:active .pip-readout-head{text-shadow:0 0 11px rgba(255,176,0,.75)}"));
ok("readout rim takes the press (pass 435)", css.includes(".pip-readout:active{box-shadow:inset 0 0 26px rgba(0,0,0,.65),0 0 18px rgba(125,255,138,.26)}"));
ok("readout text blooms at press (pass 436)", css.includes(".pip-readout:active .pip-readout-text{text-shadow:0 0 6px rgba(125,255,138,.45)}"));
ok("machines value glows on row hover (pass 437)", css.includes(".readout .row:hover .val{text-shadow:0 0 7px rgba(255,255,255,.45)}"));
ok("open line deepens under the hand (pass 438)", css.includes(".card .open:hover{color:#1c5417}"));
ok("door record text brightens for the keyboard (pass 439)", css.includes(".pip-detail .door:focus-within p{color:#c9f5cd!important}"));
ok("door heading burns at press (pass 440)", css.includes(".pip-detail .door:active h3")
  && css.includes("0 0 30px rgba(125,255,138,.75)"));
ok("batch-22 transitions die under reduced motion", rm.includes(".pip-detail .door p,")
  && rm.includes(".pip-sb-sel-name,") && rm.includes(".pip-entry-head,"));
ok("swap observer wired in polish-loop.js (passes 421/422)", js.includes("MutationObserver")
  && js.includes("pl-swap"));
ok("swap flash unwired in stub DOM (graceful)", T.swapWired === false);

/* ---------- batch 23: session ink + press spans + bench ---------- */
ok("session row ink brightens on hover (pass 441)", css.includes(".pip-session-row:hover{color:#c9f5cd}")
  && css.includes(".pip-session-row{transition:background-color .12s steps(2,end),color .15s ease}"));
ok("session row ink glows at press (pass 442)", css.includes(".pip-session-row:active{color:#c9f5cd;text-shadow:0 0 7px rgba(125,255,138,.5)}")
  && css.includes("color .15s ease,text-shadow .15s ease}"));
ok("session title wakes under the hand (pass 443)", css.includes(".pip-session-title:hover{color:#7dff8a;text-shadow:0 0 6px rgba(125,255,138,.45)}"));
ok("session box rim wakes on hover (pass 444)", css.includes(".pip-session:hover{border-color:#4c7a4c;box-shadow:0 0 14px rgba(125,255,138,.12)}"));
ok("entry text blooms at press (pass 445)", css.includes(".pip-entry:active p:not(.pip-entry-cta){text-shadow:0 0 6px rgba(125,255,138,.45)}"));
ok("entry number burns at press (pass 446)", css.includes(".pip-entry:active .pip-entry-no{text-shadow:0 0 11px rgba(255,176,0,.8)}"));
ok("readout number burns at press (pass 447)", css.includes(".pip-readout:active .pip-readout-no{text-shadow:0 0 14px rgba(255,176,0,.95)}"));
ok("readout name tracks at press (pass 448)", css.includes(".pip-readout:active .pip-readout-name{letter-spacing:1.6px}"));
ok("status count glows at device press (pass 449)", css.includes(".pip-device:active .pip-sb-count{text-shadow:0 0 7px rgba(125,255,138,.5)}"));
ok("status selection number deepens at device press (pass 450)", css.includes(".pip-device:active .pip-sb-sel-no{text-shadow:0 0 10px rgba(255,176,0,.8)}"));
ok("status selection name tracks further at device press (pass 451)", css.includes(".pip-device:active .pip-sb-sel-name{letter-spacing:2.5px}"));
ok("scrap body ink deepens on scrap hover (pass 452)", css.includes(".scrap:hover p:last-of-type{color:#081a26}"));
ok("scrap number glows at press (pass 453)", css.includes(".scrap:active .entry-no{text-shadow:0 0 10px rgba(146,64,14,.6)}"));
ok("cell label tracks out on hover (pass 454)", css.includes(".cell:hover span{letter-spacing:2.4px}"));
ok("cell label brightens on hover (pass 455)", css.includes(".cell:hover span{color:#9db8c9}"));
ok("machines note wakes on band hover (pass 456)", css.includes(".era-source:hover .sec-note{color:#e8e8e8}"));
ok("machines readout rim warms at press (pass 457)", css.includes(".readout:active{box-shadow:inset 0 0 0 1px rgba(0,0,0,.6),inset 0 0 42px rgba(0,0,0,.5),0 0 30px rgba(255,102,0,.32)}"));
ok("stat label tracks out on hover (pass 458)", css.includes(".stat:hover span:not(.src){letter-spacing:2.2px}"));
ok("deck secondary line brightens on deck hover (pass 459)", css.includes(".cdf-deck:hover .cdf-sub{color:rgba(238,241,246,.88)}")
  && css.includes(".cdf-deck:hover .cdf-time{color:rgba(238,241,246,.8)}"));
ok("screed body ink deepens on screed hover (pass 460)", css.includes(".screed:hover p:not(.big){color:#081a26}"));
ok("batch-23 transitions die under reduced motion", rm.includes(".era-fallout .pip-session-title,")
  && rm.includes(".era-fallout .pip-readout-name,")
  && rm.includes(".era-fallout .pip-sb-sel-no,")
  && rm.includes(".era-medieval .entry-no,")
  && rm.includes(".era-brutal .cell span,")
  && rm.includes(".era-source .sec-note,")
  && rm.includes(".cdf-sub,body.t-gloss .cdf-time,"));

/* ---------- batch 24: press bench + focus-within family + deck progress ---------- */
ok("pane title burns at its own press (pass 461)", css.includes(".pip-pane .pip-pane-title:active{color:#7dff8a;text-shadow:0 0 11px rgba(125,255,138,.65)}")
  && css.includes(".pip-pane-title{transition:color .15s ease,text-shadow .15s ease}"));
ok("status name takes the device press (pass 462)", css.includes(".pip-device:active .pip-sb-name{text-shadow:0 0 11px rgba(255,176,0,.7)}"));
ok("row name blooms at press (pass 463)", css.includes(".pip-row:active .pip-row-name{text-shadow:0 0 6px rgba(125,255,138,.45)}")
  && css.includes(".pip-row-name{transition:letter-spacing .15s ease,text-shadow .15s ease}"));
ok("session box rim takes the press (pass 464)", css.includes(".pip-session:active{border-color:#5c8a5c;box-shadow:0 0 20px rgba(125,255,138,.2)}"));
ok("entry head goes amber for the keyboard (pass 465)", css.includes(".pip-entry:focus-within .pip-entry-head{color:#ffb000}")
  && css.includes(".pip-entry-head{transition:color .15s ease,text-shadow .15s ease}"));
ok("entry ground washes for the keyboard (pass 466)", css.includes(".pip-entry:focus-within{background:rgba(125,255,138,.08)}"));
ok("deck progress fill glows on deck hover (pass 467)", css.includes(".cdf-deck:hover .cdf-prog-fill{box-shadow:0 0 8px rgba(11,118,196,.65)}")
  && css.includes(".cdf-prog-fill{transition:box-shadow .2s ease}"));
ok("deck progress track brightens on deck hover (pass 468)", css.includes(".cdf-deck:hover .cdf-prog{background:rgba(255,255,255,.24)}")
  && css.includes(".cdf-prog{transition:background-color .2s ease}"));
ok("deck close button takes the press (pass 469)", css.includes(".cdf-btn.cdf-close:active{background:rgba(255,255,255,.2)}")
  && css.includes(".cdf-btn.cdf-close{transition:background-color .15s ease}"));
ok("stat label tracks further at press (pass 470)", css.includes(".stat:active span:not(.src){letter-spacing:2.6px}"));
ok("stat figure burns at press (pass 471)", css.includes(".stat:active b{text-shadow:0 0 13px rgba(11,118,196,.45)}"));
ok("machines row name burns at press (pass 472)", css.includes(".readout .row:active .name{text-shadow:0 0 13px rgba(255,102,0,.9)}"));
ok("scrap heading deepens at press (pass 473)", css.includes(".scrap:active h3{color:#5f2108}"));
ok("scrap stamp presses darker (pass 474)", css.includes(".scrap:active .stamp{box-shadow:inset 0 0 0 1px rgba(122,31,31,.45),inset 0 0 18px rgba(122,31,31,.24)}"));
ok("cell label tracks further at press (pass 475)", css.includes(".cell:active span{letter-spacing:2.8px}"));
ok("cell label glows at press (pass 476)", css.includes(".cell:active span{text-shadow:0 0 9px rgba(157,184,201,.55)}")
  && css.includes(".cell span{transition:letter-spacing .25s ease,color .2s ease,text-shadow .2s ease}"));
ok("machines value burns at press (pass 477)", css.includes(".readout .row:active .val{text-shadow:0 0 11px rgba(255,255,255,.65)}"));
ok("screed headline tracks at press (pass 478)", css.includes(".screed:active .big{letter-spacing:1.6px}")
  && css.includes(".screed .big{transition:color .25s ease,letter-spacing .18s ease}"));
ok("file OPEN line deepens at press (pass 479)", css.includes(".card .open:active{color:#0f380c}"));
ok("entry number glows for the keyboard (pass 480)", css.includes(".pip-entry:focus-within .pip-entry-no{text-shadow:0 0 7px rgba(255,176,0,.55)}"));
ok("batch-24 transitions die under reduced motion", rm.includes(".era-fallout .pip-pane-title,")
  && rm.includes(".cdf-prog,body.t-gloss .cdf-prog-fill,"));

/* ---------- batch 25: deck press family + device hover + stat keyboard restorations ---------- */
ok("deck state word glows on deck hover (pass 481)", css.includes(".cdf-deck:hover .cdf-state{text-shadow:0 0 7px rgba(11,118,196,.5)}")
  && css.includes(".cdf-state{transition:text-shadow .15s ease}"));
ok("deck state word burns at the press (pass 482)", css.includes(".cdf-deck:active .cdf-state{text-shadow:0 0 11px rgba(11,118,196,.8)}"));
ok("deck time line takes the press (pass 483)", css.includes(".cdf-deck:active .cdf-time{color:rgba(238,241,246,.95)}"));
ok("deck artist line takes the press (pass 484)", css.includes(".cdf-deck:active .cdf-sub{color:rgba(238,241,246,1)}"));
ok("deck progress fill burns at the press (pass 485)", css.includes(".cdf-deck:active .cdf-prog-fill{box-shadow:0 0 12px rgba(11,118,196,.85)}"));
ok("readout number wakes on device hover (pass 486)", css.includes(".pip-device:hover .pip-readout:not(:hover) .pip-readout-no{text-shadow:0 0 7px rgba(255,176,0,.6)}"));
ok("readout name tracks on device hover (pass 487)", css.includes(".pip-readout:not(:hover) .pip-readout-name{letter-spacing:1.3px}"));
ok("readout text brightens on device hover (pass 488)", css.includes(".pip-device:hover .pip-readout-text{color:#c9f5cd}"));
ok("status count glows on device hover (pass 489)", css.includes(".pip-device:hover:not(:active) .pip-sb-count{text-shadow:0 0 6px rgba(125,255,138,.45)}"));
ok("stat figure keyboard glow restored (pass 490)", css.includes(".stats .stat:focus-visible:not(:active) b{text-shadow:0 0 8px rgba(11,118,196,.45)}"));
ok("stat label tracks for the keyboard (pass 491)", css.includes(".stats .stat:focus-visible:not(:active) span:not(.src){letter-spacing:2.2px}"));
ok("stat pill keyboard glow restored (pass 492)", css.includes(".stats .stat:focus-visible:not(:active){")
  && css.includes("0 0 18px color-mix(in srgb,hsl(var(--plx-hW) var(--plx-s) 62%) 55%,transparent)"));
ok("session title deepens at the box press (pass 493)", css.includes("#pip-pane-data:active .pip-session-title{text-shadow:0 0 10px rgba(125,255,138,.65)}"));
ok("stamp grain takes the press (pass 494)", css.includes(".scrap:active .stamp::after{")
  && css.includes("rgba(122,31,31,.22) 7px 8px"));
ok("scrap body ink takes the press (pass 495)", css.includes(".scrap:active p:last-of-type{color:#040c13}"));
ok("machines note takes the press (pass 496)", css.includes(".era-source:active .sec-note{color:#fff}"));
ok("counter figure glows under the hand (pass 497)", css.includes(".cell:hover b{text-shadow:0 0 6px rgba(255,59,48,.35)}")
  && css.includes(".cell b{transition:text-shadow .2s ease}"));
ok("counter figure burns at the press (pass 498)", css.includes(".cell:active b{text-shadow:0 0 10px rgba(255,59,48,.55)}"));
ok("screed headline tracks under the hand (pass 499)", css.includes(".screed:hover:not(:active) .big{letter-spacing:1.3px}"));
ok("row name tracks under the hand (pass 500)", css.includes(".pip-row:hover:not(:active) .pip-row-name{letter-spacing:1.3px}"));
ok("batch-25 transitions die under reduced motion", rm.includes(".cdf-state,body.t-gloss .era-brutal .cell b,"));
ok("deck cover burns at the press (pass 501)", css.includes(".cdf-deck:active .cdf-art{")
  && css.includes("filter:brightness(1.17)") && css.includes("box-shadow:0 6px 18px rgba(0,0,0,.55)"));
ok("pane title wakes under its own hand (pass 502)", css.includes(".pip-pane-title:hover{")
  && css.includes("color:#7dff8a;text-shadow:0 0 6px rgba(125,255,138,.45)"));
ok("readout head wakes with the device (pass 503)", css.includes(".pip-device:hover .pip-readout:not(:hover) .pip-readout-head{")
  && css.includes("text-shadow:0 0 6px rgba(255,176,0,.4)"));
ok("session rows answer the box press as a family (pass 504)", css.includes(".pip-session:active .pip-session-row:not(:active){color:#c9f5cd}"));
ok("machines title glows on band hover (pass 505)", css.includes(".era-source .sec-title{transition:text-shadow .18s ease}")
  && css.includes(".era-source:hover .sec-title{text-shadow:0 0 10px rgba(255,255,255,.35)}"));
ok("machines title burns at the band press (pass 506)", css.includes(".era-source:active .sec-title{text-shadow:0 0 15px rgba(255,255,255,.55)}"));
ok("work title tracks out on band hover (pass 507)", css.includes(".era-xp .sec-title{transition:letter-spacing .18s ease}")
  && css.includes(".era-xp:hover .sec-title{letter-spacing:.95px}"));
ok("work title tracks further at the band press (pass 508)", css.includes(".era-xp:active .sec-title{letter-spacing:1.3px}"));
ok("study title halo deepens on band hover (pass 509)", css.includes(".era-medieval .sec-title{transition:text-shadow .18s ease}")
  && css.includes(".era-medieval:hover .sec-title{text-shadow:0 0 18px rgba(255,170,40,.65)}"));
ok("study title halo burns at the band press (pass 510)", css.includes(".era-medieval:active .sec-title{text-shadow:0 0 22px rgba(255,170,40,.85)}"));
ok("news note deepens on band hover (pass 511)", css.includes(".era-news .sec-note{transition:color .15s ease}")
  && css.includes(".era-news:hover .sec-note{color:#3d5569}"));
ok("study note takes the halo on band hover (pass 512)", css.includes(".era-medieval .sec-note{transition:text-shadow .18s ease}")
  && css.includes(".era-medieval:hover .sec-note{text-shadow:0 0 10px rgba(255,170,40,.35)}"));
ok("work note takes a halo on band hover (pass 513)", css.includes(".era-xp .sec-note{transition:text-shadow .18s ease}")
  && css.includes("text-shadow:1px 1px 3px rgba(0,30,80,.85),0 0 12px rgba(255,255,255,.35)"));
ok("card index glows at the card press (pass 514)", css.includes(".era-xp .card .idx{transition:letter-spacing .18s ease,text-shadow .15s ease}")
  && css.includes(".era-xp .card:active .idx{text-shadow:0 0 7px rgba(37,107,30,.5)}"));
ok("card badge settles deeper at the press (pass 515)", css.includes(".era-xp .card:active .badge{box-shadow:0 7px 14px rgba(0,16,64,.55)}"));
ok("counter cell deepens at the press (pass 516)", css.includes(".era-brutal .counter-strip:hover .cell:active{box-shadow:inset 0 0 0 999px rgba(255,255,255,.1)}"));
ok("teletext prompt burns at the press (pass 517)", css.includes(".era-teletext .prompt{transition:text-shadow .15s ease}")
  && css.includes(".era-teletext .term .prompt:active{text-shadow:0 0 11px rgba(0,255,0,.7)}"));
ok("teletext terminal lifts on hover (pass 518)", css.includes(".era-teletext .term{transition:box-shadow .2s ease}")
  && css.includes(".era-teletext .term:hover{box-shadow:0 6px 20px rgba(18,48,63,.32)}"));
ok("teletext terminal settles at the press (pass 519)", css.includes(".era-teletext .term:active{box-shadow:0 8px 26px rgba(18,48,63,.45)}"));
ok("tank hint glow widens at the wrap press (pass 520)", css.includes(".tank-wrap:active .tank-hint{box-shadow:0 0 30px rgba(64,171,216,.65)}"));
ok("batch-26 transitions die under reduced motion", rm.includes("body.t-gloss .era-teletext .prompt,"));

/* ---------- batch 27: gloss kicker + CTA keyboard + blink press + fallout/news heads + note presses + stat/card press family ---------- */
ok("kicker brightens on band hover (pass 521)", css.includes(".era-gloss .kicker{transition:color .18s ease,text-shadow .2s ease,letter-spacing .22s ease}")
  && css.includes(".era-gloss:hover .kicker{color:#fff}"));
ok("kicker burns at the band press (pass 522)", css.includes(".era-gloss:active .kicker{letter-spacing:4.7px;")
  && css.includes("0 0 22px rgba(140,210,255,.45)"));
ok("green call answers the keyboard (pass 523)", css.includes(".cta-row .btn{transition:transform .16s ease,box-shadow .16s ease,text-shadow .2s ease}")
  && css.includes('a.btn[href="#doors"]:focus-visible{transform:translateY(-1px);')
  && css.includes("0 0 22px rgba(255,255,255,.75)"));
ok("yellow call answers the keyboard (pass 524)", css.includes('a.btn[href^="mailto:"]:focus-visible{transform:translateY(-1px);'));
ok("console cursor burns at its row's press (pass 525)", css.includes(".readout .blink{transition:color .15s ease,text-shadow .15s ease}")
  && css.includes(".readout .row:active .blink{color:#ffa040;text-shadow:0 0 9px rgba(255,102,0,.85)}"));
ok("fallout note brightens on band hover (pass 526)", css.includes(".era-fallout .sec-note{transition:color .18s ease,text-shadow .2s ease}")
  && css.includes(".era-fallout:hover .sec-note{color:#7dff8a;"));
ok("fallout note burns at the band press (pass 527)", css.includes(".era-fallout:active .sec-note{color:#a9ffc0;"));
ok("fallout title glow deepens on band hover (pass 528)", css.includes(".era-fallout .sec-title{transition:text-shadow .2s ease}")
  && css.includes("0 0 26px rgba(125,255,138,.6),0 0 56px rgba(125,255,138,.38)"));
ok("fallout title burns at the band press (pass 529)", css.includes("0 0 32px rgba(125,255,138,.7),0 0 64px rgba(125,255,138,.45)"));
ok("door card pushes deeper at the press (pass 530)", css.includes(".era-doors .door:active p:last-of-type{padding-left:1.3em;text-indent:-1.3em}"));
ok("news title inks brick on band hover (pass 531)", css.includes(".era-news .sec-title{transition:color .18s ease,letter-spacing .2s ease}")
  && css.includes(".era-news:hover .sec-title{color:#7a1f1f}"));
ok("news title deepens at the band press (pass 532)", css.includes(".era-news:active .sec-title{color:#5d1616;letter-spacing:.85px}"));
ok("news note deepens at the band press (pass 533)", css.includes(".era-news:active .sec-note{color:#2f4356}"));
ok("study note halo deepens at the band press (pass 534)", css.includes(".era-medieval:active .sec-note{text-shadow:0 0 15px rgba(255,170,40,.55)}"));
ok("work note halo deepens at the band press (pass 535)", css.includes(".era-xp:active .sec-note{")
  && css.includes("0 0 17px rgba(255,255,255,.5)"));
ok("stat figure glows under the hand (pass 536)", css.includes(".stat:hover:not(:active):not(:focus-visible) b{text-shadow:0 0 11px rgba(11,118,196,.38)}"));
ok("stat source line burns at the press (pass 537)", css.includes(".stat:active .src{text-shadow:0 0 10px rgba(11,118,196,.45)}"));
ok("card line inks in on card hover (pass 538)", css.includes(".era-xp .card .line{transition:color .18s ease}")
  && css.includes(".era-xp .card:hover .line{color:#0b2531}"));
ok("card line deepens at the card press (pass 539)", css.includes(".era-xp .card:active .line{color:#061a24}"));
ok("card title burns at the card press (pass 540)", css.includes(".era-xp .card:active h3 a{color:#0a5fa8!important;text-shadow:0 0 6px rgba(11,118,196,.35)}")
  && css.includes(".era-xp .card h3 a{transition:color .15s ease,text-shadow .15s ease}"));
ok("batch-27 transitions die under reduced motion", rm.includes("body.t-gloss .era-news .sec-title,body.t-gloss .era-xp .card .line{transition:none!important}"));

/* ---------- batch 28: entry-no/fallout tracking + machines head + letterpress + hero-sub + idx/badge + prompt + stamp + pip entry + note tracking + news keyboard ---------- */
ok("entry number tracks out at the scrap press (pass 541)", css.includes(".era-medieval .scrap:active .entry-no{letter-spacing:2.3px}")
  && css.includes(".era-medieval .entry-no{transition:color .25s ease,text-shadow .2s ease,letter-spacing .2s ease}"));
ok("fallout title tracks out at the band press (pass 542)", css.includes(".era-fallout:active .sec-title{letter-spacing:1.15px}")
  && css.includes(".era-fallout .sec-title{transition:text-shadow .2s ease,letter-spacing .22s ease}"));
ok("fallout note tracks out at the band press (pass 543)", css.includes(".era-fallout:active .sec-note{letter-spacing:.5px}"));
ok("machines title burns deeper at the band press (pass 544)", css.includes(".era-source:active .sec-title{text-shadow:0 0 16px rgba(255,255,255,.55)}"));
ok("machines title tracks out at the band press (pass 545)", css.includes(".era-source:active .sec-title{letter-spacing:.95px}")
  && css.includes(".era-source .sec-title{transition:text-shadow .18s ease,letter-spacing .18s ease}"));
ok("machines note glows at the band press (pass 546)", css.includes(".era-source:active .sec-note{text-shadow:0 0 9px rgba(255,255,255,.4)}"));
ok("news title letterpresses at the band press (pass 547)", css.includes(".era-news:active .sec-title{text-shadow:0 1px 0 rgba(255,255,255,.55)}")
  && css.includes(".era-news .sec-title{transition:color .18s ease,letter-spacing .2s ease,text-shadow .18s ease}"));
ok("work title drop shadow deepens at the band press (pass 548)", css.includes(".era-xp:active .sec-title{text-shadow:1px 2px 4px rgba(0,20,80,.95)}"));
ok("study title tracks out at the band press (pass 549)", css.includes(".era-medieval:active .sec-title{letter-spacing:1.05px}"));
ok("hero sub-line grounds at the band press (pass 550)", css.includes(".era-gloss:active .hero-sub{text-shadow:0 1px 3px rgba(3,12,26,.5),0 0 16px rgba(140,210,255,.25)}")
  && css.includes(".era-gloss .hero-sub{transition:text-shadow .2s ease}"));
ok("card index tracks out on card hover (pass 551)", css.includes(".era-xp .card:hover .idx{letter-spacing:1.95px}"));
ok("card badge inks deeper at the card press (pass 552)", css.includes(".era-xp .card:active .badge{color:#135c26}"));
ok("teletext prompt tracks out at the terminal press (pass 553)", css.includes(".era-teletext .term:active .prompt{letter-spacing:.04em}")
  && css.includes(".era-teletext .prompt{transition:text-shadow .15s ease,letter-spacing .18s ease}"));
ok("stamp ring deepens at the scrap press (pass 554)", css.includes(".era-medieval .scrap:active .stamp{box-shadow:inset 0 0 0 1px rgba(122,31,31,.5),inset 0 0 18px rgba(122,31,31,.28)}"));
ok("pip entry head glows on entry hover (pass 555)", css.includes(".era-fallout .pip-entry:hover .pip-entry-head{text-shadow:0 0 8px rgba(125,255,138,.55)}"));
ok("pip entry call brightens on entry hover (pass 556)", css.includes(".era-fallout .pip-entry:hover .pip-entry-cta{color:#d0ffd6}"));
ok("study note tracks out at the band press (pass 557)", css.includes(".era-medieval:active .sec-note{letter-spacing:.35px}"));
ok("work note tracks out at the band press (pass 558)", css.includes(".era-xp:active .sec-note{letter-spacing:.3px}"));
ok("news call answers the keyboard (pass 559)", css.includes(".era-news .btn-yellow:focus-visible{transform:translateY(-1px);")
  && css.includes("0 0 14px rgba(255,190,60,.5)"));
ok("news ghost answers the keyboard (pass 560)", css.includes(".era-news .btn-ghost:focus-visible{box-shadow:0 0 0 2px rgba(18,48,63,.35),0 0 14px rgba(18,48,63,.18)"));
ok("batch-28 transitions die under reduced motion", rm.includes("body.t-gloss .era-gloss .hero-sub,body.t-gloss .era-fallout .pip-entry-cta,"));

/* ---------- batch 29: fbadge diag verdict (no pass — 321 re-proven) + head rules + entry-no tracking + stat label + screed letterpress + term row press + readout val + tank hint + hero-sub hover + qv/open ink ---------- */
ok("head rules carry their state clock (pass 561)", css.includes(".era-band .sec-head::after{transition:opacity .2s ease,box-shadow .2s ease}"));
ok("fallout head rule lights on band hover (pass 561)", css.includes(".era-fallout:hover .sec-head::after{opacity:.82;box-shadow:0 0 6px rgba(125,255,138,.45)}"));
ok("fallout head rule burns at the band press (pass 562)", css.includes(".era-fallout:active .sec-head::after{opacity:1;box-shadow:0 0 11px rgba(125,255,138,.7)}"));
ok("machines head rule lights on band hover (pass 563)", css.includes(".era-source:hover .sec-head::after{opacity:.82;box-shadow:0 0 6px rgba(255,102,0,.45)}"));
ok("machines head rule burns at the band press (pass 564)", css.includes(".era-source:active .sec-head::after{opacity:1;box-shadow:0 0 11px rgba(255,102,0,.7)}"));
ok("work head rule lights on band hover (pass 565)", css.includes(".era-xp:hover .sec-head::after{opacity:.82;box-shadow:0 0 6px rgba(29,78,158,.5)}"));
ok("work head rule burns at the band press (pass 566)", css.includes(".era-xp:active .sec-head::after{opacity:1;box-shadow:0 0 11px rgba(29,78,158,.78)}"));
ok("news head rule lights on band hover (pass 567)", css.includes(".era-news:hover .sec-head::after{opacity:.82;box-shadow:0 0 6px rgba(122,31,31,.45)}"));
ok("news head rule burns at the band press (pass 568)", css.includes(".era-news:active .sec-head::after{opacity:1;box-shadow:0 0 11px rgba(122,31,31,.7)}"));
ok("study head rule lights on band hover (pass 569)", css.includes(".era-medieval:hover .sec-head::after{opacity:.82;box-shadow:0 0 6px rgba(143,52,29,.45)}"));
ok("study head rule burns at the band press (pass 570)", css.includes(".era-medieval:active .sec-head::after{opacity:1;box-shadow:0 0 11px rgba(143,52,29,.7)}"));
ok("pip entry number tracks out at the entry press (pass 571)", css.includes(".era-fallout .pip-entry:active .pip-entry-no{letter-spacing:1.7px}")
  && css.includes(".era-fallout .pip-entry-no{transition:text-shadow .15s ease,letter-spacing .18s ease}"));
ok("stat label glows at the press (pass 572)", css.includes(".era-gloss .stats .stat:active span:not(.src){text-shadow:0 1px 3px rgba(3,12,26,.65),0 0 16px rgba(3,12,26,.3),0 0 10px rgba(11,118,196,.4)}")
  && css.includes(".era-gloss .stats .stat span:not(.src){transition:letter-spacing .18s ease,text-shadow .2s ease}"));
ok("screed headline letterpresses at the band press (pass 573)", css.includes(".era-news:active .screed .big{text-shadow:0 1px 0 rgba(255,255,255,.85),0 0 14px rgba(122,31,31,.35)}")
  && css.includes(".era-news .screed .big{transition:color .25s ease,letter-spacing .18s ease,text-shadow .18s ease}"));
ok("terminal label burns at the row press (pass 574)", css.includes(".era-teletext .term li:active b{text-shadow:0 0 12px rgba(0,255,0,.7)}"));
ok("terminal link tracks out at the row press (pass 575)", css.includes(".era-teletext .term li:active a{letter-spacing:.05em}")
  && css.includes(".era-teletext .term li a{transition:background .12s ease,color .12s ease,letter-spacing .15s ease}"));
ok("readout value tracks out at the row press (pass 576)", css.includes(".era-source .readout .row:active .val{letter-spacing:.5px}")
  && css.includes(".era-source .readout .val{transition:color .2s ease,text-shadow .2s ease,letter-spacing .18s ease}"));
ok("tank hint fills in over the water (pass 577)", css.includes(".tank-wrap:hover .tank-hint{opacity:1}")
  && css.includes(".tank-hint{transition:background .3s ease,border-color .45s ease,color .3s ease,opacity .3s ease}"));
ok("hero sub-line grounds on band hover (pass 578)", css.includes(".era-gloss:hover .hero-sub{text-shadow:0 1px 2px rgba(3,12,26,.35),0 0 10px rgba(140,210,255,.18)}"));
ok("quick-view button inks at its press (pass 579)", css.includes(".era-xp .card .qv:active{color:#0a5fa8}"));
ok("open link inks at the card press (pass 580)", css.includes(".era-xp .card:active .open{color:#1c5417}"));
ok("batch-29 transitions die under reduced motion", rm.includes("body.t-gloss .era-band .sec-head::after,")
  && rm.includes("body.t-gloss .era-teletext .term li a{transition:none!important}"));

/* ---------- batch 30: fbadge wiggle lead dies (20/20 multi-sample diag, no pass) + medieval btn press unproven (hover passes only) + pip entry head/cta press + door btn judged + div-stat 572 confirmed + census flat channels ---------- */
ok("pip entry head burns at the entry press (pass 581)", css.includes(".era-fallout .pip-entry:active .pip-entry-head{text-shadow:0 0 12px rgba(125,255,138,.8)}"));
ok("pip entry head tracks out at the press (pass 582)", css.includes(".era-fallout .pip-entry:active .pip-entry-head{letter-spacing:1.7px}")
  && css.includes(".era-fallout .pip-entry-head{transition:text-shadow .15s ease,letter-spacing .18s ease}"));
ok("pip entry call glows at the entry press (pass 583)", css.includes(".era-fallout .pip-entry:active .pip-entry-cta{text-shadow:0 0 8px rgba(125,255,138,.45)}")
  && css.includes(".era-fallout .pip-entry-cta{transition:color .15s ease,text-shadow .15s ease,letter-spacing .18s ease}"));
ok("pip entry call tracks out at the press (pass 584)", css.includes(".era-fallout .pip-entry:active .pip-entry-cta{letter-spacing:.5px}"));
ok("study button ink catches light on hover (pass 585)", css.includes(".era-medieval .btn:hover{text-shadow:0 0 8px rgba(255,176,0,.45)}")
  && css.includes(".era-medieval .btn{transition:transform .16s ease,box-shadow .16s ease,filter .15s ease,text-shadow .18s ease,letter-spacing .18s ease}"));
ok("study button label opens on hover (pass 586)", css.includes(".era-medieval .btn:hover{letter-spacing:.9px}"));
ok("readout blink wakes on band hover (pass 587)", css.includes(".era-source:hover .readout .blink{text-shadow:0 0 9px rgba(255,255,255,.5)}"));
ok("readout blink burns at the band press (pass 588)", css.includes(".era-source:active .readout .blink{text-shadow:0 0 14px rgba(255,255,255,.75)}"));
ok("work tab seat deepens on hover (pass 589)", css.includes(".era-xp .tab:hover{box-shadow:0 4px 9px rgba(0,25,70,.45)}"));
ok("start button glows on hover (pass 590)", css.includes(".era-xp .xp-start:hover{box-shadow:inset 0 1px 1px rgba(255,255,255,.5),inset 0 -8px 12px rgba(0,60,0,.3),2px 0 6px rgba(0,40,0,.35),0 0 16px rgba(110,255,150,.4)}")
  && css.includes(".era-xp .xp-start{transition:transform .18s ease,filter .18s ease,box-shadow .18s ease}"));
ok("gloss kicker grounds on band hover (pass 591)", css.includes(".era-gloss:hover .kicker{text-shadow:0 1px 3px rgba(3,12,26,.65),0 0 16px rgba(3,12,26,.3),0 0 14px rgba(140,210,255,.25)}"));
ok("gloss kicker press burn survives its hover (pass 591 restate)", css.includes(".era-gloss:active .kicker{text-shadow:0 1px 3px rgba(3,12,26,.65),0 0 16px rgba(3,12,26,.3),0 0 22px rgba(140,210,255,.45)}"));
ok("terminal prompt burns at the press (pass 592)", css.includes(".era-teletext .term:active .prompt{text-shadow:0 0 12px rgba(0,255,0,.7)}"));
ok("machines note tracks out at the band press (pass 593)", css.includes(".era-source:active .sec-note{letter-spacing:.3px}")
  && css.includes(".era-source .sec-note{transition:color .15s ease,text-shadow .18s ease,letter-spacing .18s ease}"));
ok("pip tab tracks out at its press (pass 594)", css.includes(".era-fallout .pip-tab:active{letter-spacing:3.6px}")
  && css.includes(".era-fallout .pip-tab{transition:color .12s steps(2,end),text-shadow .15s ease,letter-spacing .15s ease}"));
ok("card index inks at the card press (pass 595)", css.includes(".era-xp .card:active .idx{color:#1c5417}")
  && css.includes(".era-xp .card .idx{transition:letter-spacing .18s ease,text-shadow .15s ease,color .18s ease}"));
ok("card badge seat deepens on card hover (pass 596)", css.includes(".era-xp .card:hover .badge{box-shadow:0 6px 12px rgba(0,16,64,.5)}"));
ok("stat source line tracks out at the press (pass 597)", css.includes(".era-gloss .stats .stat:active .src{letter-spacing:2.35px}")
  && css.includes(".era-gloss .stat .src{transition:color .25s ease,text-shadow .25s ease,letter-spacing .18s ease}"));
ok("scrap heading catches warmth on scrap hover (pass 598)", css.includes(".era-medieval .scrap:hover h3{text-shadow:0 0 9px rgba(146,64,14,.45)}")
  && css.includes(".era-medieval .scrap h3{transition:background-size .3s ease,color .3s ease,text-shadow .2s ease}"));
ok("scrap heading burns at the scrap press (pass 599)", css.includes(".era-medieval .scrap:active h3{text-shadow:0 0 13px rgba(146,64,14,.65)}"));
ok("door button amber deepens on door hover (pass 600)", css.includes(".era-fallout .door:hover .btn{text-shadow:-0.6px 0 0 rgba(255,45,85,.4),0.6px 0 0 rgba(45,255,230,.3),0 0 11px rgba(255,176,0,.7),0 0 24px rgba(255,176,0,.4)}")
  && css.includes(".era-fallout .door .btn{transition:box-shadow .2s ease,filter .15s ease,text-shadow .2s ease}"));
ok("batch-30 transitions die under reduced motion (standing entries)", rm.includes("body.t-gloss .era-fallout .pip-tab,")
  && rm.includes("body.t-gloss .era-medieval .btn,")
  && rm.includes("body.t-gloss .era-fallout .door .btn,")
  && rm.includes("body.t-gloss .era-gloss .kicker,body.t-gloss .era-source .readout .blink,"));

/* ---------- batch 31: medieval btn press closes rig-unprovable (mouse 0/12 + keyboard 0/6, no press pass) + sb-name discovery (bar is .pip-statusbar) + door h3/p ITEMS reads + cell b press tracking + census flat channels + btn focus-visible pair ---------- */
ok("status-bar name tracks out on device hover (pass 601)", css.includes(".era-fallout .pip-device:hover .pip-sb-name{letter-spacing:1.85px}")
  && css.includes(".era-fallout .pip-sb-name{transition:text-shadow .15s ease,letter-spacing .15s ease}"));
ok("status-bar name opens further at the device press (pass 602)", css.includes(".era-fallout .pip-device:active .pip-sb-name{letter-spacing:2.2px}"));
ok("door heading tracks out on door hover (pass 603)", css.includes(".era-fallout .door:hover h3{letter-spacing:.3px}")
  && css.includes(".era-fallout .door h3{transition:background-size .3s ease,color .3s ease,text-shadow .18s ease,letter-spacing .18s ease}"));
ok("door heading opens further at the door press (pass 604)", css.includes(".era-fallout .door:active h3{letter-spacing:.65px}"));
ok("door line bloom wakes on door hover (pass 605)", css.includes(".era-fallout .door:hover p{text-shadow:-0.45px 0 0 rgba(255,45,85,.32),0.45px 0 0 rgba(45,255,230,.26),0 0 6px rgba(125,255,138,.45)}")
  && css.includes(".era-fallout .door p{transition:color .15s ease,text-shadow .18s ease,letter-spacing .18s ease}"));
ok("door line press stack survives its hover (pass 605 restate)", css.includes(".era-fallout .door:active p{text-shadow:-0.45px 0 0 rgba(255,45,85,.32),0.45px 0 0 rgba(45,255,230,.26),0 0 4px rgba(125,255,138,.32),0 0 9px rgba(125,255,138,.5)}"));
ok("door line tracks out on door hover (pass 606)", css.includes(".era-fallout .door:hover p{letter-spacing:.2px}"));
ok("door line opens further at the door press (pass 607)", css.includes(".era-fallout .door:active p{letter-spacing:.45px}"));
ok("counter figure opens at the cell press (pass 608)", css.includes(".era-brutal .cell:active b{letter-spacing:-1.4px}")
  && css.includes(".era-brutal .cell b{transition:color .18s ease,text-shadow .2s ease,letter-spacing .18s ease}"));
ok("readout name opens at the row press (pass 609)", css.includes(".era-source .readout .row:active .name{letter-spacing:1.5px}"));
ok("reroll label opens on hover (pass 610)", css.includes(".era-gloss .cta-row .reroll:hover{letter-spacing:1.05px}")
  && css.includes(".era-gloss .cta-row .reroll{transition:transform .16s ease,box-shadow .16s ease,text-shadow .18s ease,letter-spacing .18s ease}"));
ok("reroll label opens further at its press (pass 611)", css.includes(".era-gloss .cta-row .reroll:active{letter-spacing:1.3px}"));
ok("row name catches light on row hover (pass 612)", css.includes(".era-fallout .pip-row:hover:not(:active) .pip-row-name{text-shadow:0 0 6px rgba(125,255,138,.3)}"));
ok("row number tracks out at the row press (pass 613)", css.includes(".era-fallout .pip-row:active .pip-row-no{letter-spacing:1.4px}")
  && css.includes(".era-fallout .pip-row-no{transition:text-shadow .15s ease,letter-spacing .15s ease}"));
ok("card copy grounds on card hover (pass 614)", css.includes(".era-xp .card:hover p{text-shadow:0 0 8px rgba(37,107,30,.35)}")
  && css.includes(".era-xp .card p{transition:color .18s ease,text-shadow .18s ease,letter-spacing .18s ease}"));
ok("card rule grounds on card hover (pass 615)", css.includes(".era-xp .card:hover .line{text-shadow:0 0 7px rgba(18,48,63,.35)}")
  && css.includes(".era-xp .card .line{transition:color .18s ease,text-shadow .18s ease}"));
ok("scrap copy catches warmth on scrap hover (pass 616)", css.includes(".era-medieval .scrap:hover p{text-shadow:0 0 8px rgba(146,64,14,.4)}")
  && css.includes(".era-medieval .scrap p{transition:color .15s ease,text-shadow .2s ease,letter-spacing .18s ease}"));
ok("scrap copy press burn survives its hover (pass 616 restate)", css.includes(".era-medieval .scrap:active p{text-shadow:0 0 10px rgba(146,64,14,.6)}"));
ok("list well glows on device hover (pass 617)", css.includes(".era-fallout .pip-device:hover .pip-list{box-shadow:inset 0 0 18px rgba(125,255,138,.16)}")
  && css.includes(".era-fallout .pip-list{transition:box-shadow .2s ease}"));
ok("list well deepens at the device press (pass 618)", css.includes(".era-fallout .pip-device:active .pip-list{box-shadow:inset 0 0 26px rgba(125,255,138,.24)}"));
ok("study button catches light on keyboard focus (pass 619)", css.includes(".era-medieval .btn:focus-visible{text-shadow:0 0 8px rgba(255,176,0,.45)}"));
ok("study button label opens on keyboard focus (pass 620)", css.includes(".era-medieval .btn:focus-visible{letter-spacing:.9px}"));
ok("no new medieval button press rule in batch 31 (press unproven; only the two standing :active rules)", (css.match(/era-medieval \.btn:active\{/g) || []).length === 2);
ok("batch-31 new clocks die under reduced motion", rm.includes("body.t-gloss .era-fallout .door p,body.t-gloss .era-xp .card p,")
  && rm.includes("body.t-gloss .era-fallout .pip-list{transition:none!important}"));

/* ---------- batch 32: counter-strip diag (no own text; shadow + cursor channels only) + gloss CTA band judgment + XP card press via idx (own-ground scan: zero points) + census flat channels ---------- */
ok("counter table shadow deepens on band hover (pass 621)", css.includes(".era-brutal:hover .counter-strip{box-shadow:0 7px 22px rgba(18,48,63,.3)}")
  && css.includes(".era-brutal .counter-strip{transition:box-shadow .25s ease}"));
ok("counter table settles at the band press (pass 622)", css.includes(".era-brutal:active .counter-strip{box-shadow:0 3px 10px rgba(18,48,63,.38)}"));
ok("counter cursor glows on band hover (pass 623)", css.includes(".era-brutal:hover .counter-strip::after{box-shadow:0 0 9px rgba(18,48,63,.55)}")
  && css.includes(".era-brutal .counter-strip::after{transition:box-shadow .25s ease}"));
ok("no letter-spacing rule on the counter strip itself (inheritance guard, batch 32)", !/\.counter-strip\{[^}]*letter-spacing/.test(css)
  && !/\.counter-strip::after\{[^}]*letter-spacing/.test(css));
ok("green CTA opens on band hover (pass 624)", css.includes(".era-gloss:hover .cta-row a.btn[href=\"#doors\"]{letter-spacing:1.05px}")
  && css.includes(".era-gloss .cta-row .btn{transition:transform .16s ease,box-shadow .16s ease,text-shadow .2s ease,letter-spacing .18s ease}"));
ok("green CTA opens further at the band press (pass 625)", css.includes(".era-gloss:active .cta-row a.btn[href=\"#doors\"]{letter-spacing:1.3px}"));
ok("yellow CTA opens on band hover (pass 626)", css.includes(".era-gloss:hover .cta-row a.btn[href^=\"mailto:\"]{letter-spacing:1.05px}"));
ok("yellow CTA opens further at the band press (pass 627)", css.includes(".era-gloss:active .cta-row a.btn[href^=\"mailto:\"]{letter-spacing:1.3px}"));
ok("card index opens at the card press (pass 628)", css.includes(".era-xp .card:active .idx{letter-spacing:2.2px}"));
ok("card rule deepens at the card press (pass 629)", css.includes(".era-xp .card:active .line{text-shadow:0 0 8px rgba(18,48,63,.5)}"));
ok("card rule tracks out at the card press (pass 630)", css.includes(".era-xp .card:active .line{letter-spacing:.3px}")
  && css.includes(".era-xp .card .line{transition:color .18s ease,text-shadow .18s ease,letter-spacing .18s ease}"));
ok("title bar tracks out on card hover (pass 631)", css.includes(".era-xp .card:hover .xp-name{letter-spacing:.6px}")
  && css.includes(".era-xp .card .xp-name{transition:text-shadow .18s ease,letter-spacing .18s ease}"));
ok("title bar opens further at the card press (pass 632)", css.includes(".era-xp .card:active .xp-name{letter-spacing:.85px}"));
ok("status count opens at the device press (pass 633)", css.includes(".era-fallout .pip-device:active .pip-sb-count{letter-spacing:2.45px}"));
ok("status clock tracks out on device hover (pass 634)", css.includes(".era-fallout .pip-device:hover .pip-sb-clock{letter-spacing:1.85px}")
  && css.includes(".era-fallout .pip-sb-clock{transition:text-shadow .15s ease,letter-spacing .15s ease}"));
ok("status clock opens further at the device press (pass 635)", css.includes(".era-fallout .pip-device:active .pip-sb-clock{letter-spacing:2.2px}"));
ok("entry well glows on entry hover (pass 636)", css.includes(".era-fallout .pip-entry:hover{box-shadow:inset 0 0 10px rgba(125,255,138,.08)}")
  && css.includes(".era-fallout .pip-entry{transition:background-color .15s ease,box-shadow .2s ease}"));
ok("entry well deepens at the entry press (pass 637)", css.includes(".era-fallout .pip-entry:active{box-shadow:inset 0 0 16px rgba(125,255,138,.14)}"));
ok("terminal label tracks out at the row press (pass 638)", css.includes(".era-teletext .term li:active b{letter-spacing:.85px}")
  && css.includes(".era-teletext .term li b{transition:color .15s ease,text-shadow .15s ease,letter-spacing .15s ease}"));
ok("news button opens on band hover (pass 639)", css.includes(".era-news:hover .btn-yellow{letter-spacing:.75px}")
  && css.includes(".era-news .btn-yellow{transition:transform .16s ease,box-shadow .16s ease,text-shadow .2s ease,letter-spacing .18s ease}"));
ok("news button opens further at the band press (pass 640)", css.includes(".era-news:active .btn-yellow{letter-spacing:1px}"));
ok("batch-32 new clocks die under reduced motion", rm.includes("body.t-gloss .era-brutal .counter-strip,body.t-gloss .era-brutal .counter-strip::after,")
  && rm.includes("body.t-gloss .era-xp .card .xp-name,body.t-gloss .era-teletext .term li b{transition:none!important}"));

/* ---------- batch 33: ghost band pair (symmetry with 639/640) + cell span band pair (guarded) + rubber hover ground (dedicated read) + reroll band pair + scrap band pair (guarded) + device press halo + xp-btns light + open band pair + term link band glow + stats children at band press (guarded; the container itself takes no pass) + entry-no band pair + idx band pair (guarded) ---------- */
ok("news ghost opens on band hover (pass 641)", css.includes(".era-news:hover .btn-ghost{letter-spacing:.75px}")
  && css.includes(".era-news .screed .btn-ghost{transition:transform .16s ease,box-shadow .16s ease,filter .16s ease,background .18s ease,border-color .18s ease,color .18s ease,text-shadow .2s ease,letter-spacing .18s ease}"));
ok("news ghost opens further at the band press (pass 642)", css.includes(".era-news:active .btn-ghost{letter-spacing:1px}"));
ok("counter labels lift on band hover, guarded (pass 643)", css.includes(".era-brutal:hover .cell:not(:hover) span{color:#6d889c}"));
ok("counter labels halo at the band press, guarded (pass 644)", css.includes(".era-brutal:active .cell:not(:hover) span{text-shadow:0 0 9px rgba(157,184,201,.3)}"));
ok("stamp seats at card hover (pass 645)", css.includes(".era-xp .card:hover .rubber{text-shadow:0 1px 0 rgba(90,10,0,.45)}")
  && css.includes(".era-xp .card .rubber{transition:text-shadow .18s ease}"));
ok("reroll opens on band hover (pass 646)", css.includes(".era-gloss:hover .cta-row .reroll{letter-spacing:1.05px}"));
ok("reroll opens further at the band press (pass 647)", css.includes(".era-gloss:active .cta-row .reroll{letter-spacing:1.3px}"));
ok("scraps deepen on band hover, guarded (pass 648)", css.includes(".era-medieval:hover .scrap:not(:hover){box-shadow:0 12px 26px rgba(74,47,22,.38)}"));
ok("scraps settle at the band press, guarded (pass 649)", css.includes(".era-medieval:active .scrap:not(:hover){box-shadow:0 8px 18px rgba(74,47,22,.44)}"));
ok("device halo deepens at the band press (pass 650)", css.includes(".era-fallout:active .pip-device{box-shadow:0 0 46px rgba(0,0,0,.78) inset,0 0 0 2px rgb(6,13,6),0 6px 24px rgba(0,0,0,.45),0 0 22px rgba(125,255,138,.2)}")
  && css.includes(".era-fallout .pip-device{transition:box-shadow .25s ease}"));
ok("window buttons catch light on card hover (pass 651)", css.includes(".era-xp .card:hover .xp-btns i{box-shadow:inset 0 1px 1px rgba(255,255,255,.85),inset 0 -6px 8px rgba(0,30,120,.35)}")
  && css.includes(".era-xp .card .xp-btns i{transition:box-shadow .18s ease}"));
ok("open lines open on band hover (pass 652)", css.includes(".era-xp:hover .card .open{letter-spacing:.5px}")
  && css.includes(".era-xp .card .open{transition:transform .2s ease,color .15s ease,letter-spacing .18s ease}"));
ok("open lines open further at the band press (pass 653)", css.includes(".era-xp:active .card .open{letter-spacing:.8px}"));
ok("terminal links glow at the band press (pass 654)", css.includes(".era-teletext:active .term li a{text-shadow:0 0 8px rgba(0,255,255,.5)}")
  && css.includes(".era-teletext .term li a{transition:background .12s ease,color .12s ease,letter-spacing .15s ease,text-shadow .2s ease}"));
ok("source lines brighten at the band press, guarded (pass 655)", css.includes(".era-gloss:active .stats .stat:not(:hover) .src{color:rgba(255,255,255,.8)}"));
ok("stat figures burn at the band press, guarded (pass 656)", css.includes(".era-gloss:active .stats .stat:not(:active) b{text-shadow:0 1px 3px rgba(3,12,26,.65),0 0 16px rgba(3,12,26,.3),0 0 12px rgba(11,118,196,.4)}"));
ok("no box-shadow rule on the gloss stats container itself (container judgment, batch 33)", !/\.era-gloss \.stats\{[^}]*box-shadow/.test(css));
ok("entry numbers open on band hover (pass 657)", css.includes(".era-medieval:hover .entry-no{letter-spacing:1.7px}")
  && css.includes(".era-medieval .entry-no{transition:color .25s ease,text-shadow .2s ease,letter-spacing .18s ease}"));
ok("entry numbers open further at the band press (pass 658)", css.includes(".era-medieval:active .entry-no{letter-spacing:1.95px}"));
ok("card indices open on band hover, guarded (pass 659)", css.includes(".era-xp:hover .card:not(:hover) .idx{letter-spacing:.75px}"));
ok("card indices open further at the band press, guarded (pass 660)", css.includes(".era-xp:active .card:not(:hover) .idx{letter-spacing:1px}"));
ok("batch-33 new clocks die under reduced motion", rm.includes("body.t-gloss .era-xp .card .rubber,body.t-gloss .era-xp .card .xp-btns i,")
  && rm.includes("body.t-gloss .era-fallout .pip-device{transition:none!important}"));

/* ---------- batch 34: card titles band pair (dedicated read) + reroll focus-visible (proven step) + h1 band-press settle (judgment) + pip-entry device-press closure (no rule) + door titles pair + readout val/name band pairs + stamp seat pair + door text pair + scrap heading halo pair + card art band pair (guarded) + rubber band pair (guarded) ---------- */
ok("card titles open on band hover (pass 661)", css.includes(".era-xp:hover .card h3 a{letter-spacing:.5px}")
  && css.includes(".era-xp .card h3 a{transition:color .15s ease,text-shadow .15s ease,letter-spacing .18s ease}"));
ok("card titles open further at the band press (pass 662)", css.includes(".era-xp:active .card h3 a{letter-spacing:.8px}"));
ok("reroll opens on keyboard focus, press held out (pass 663)", css.includes(".era-gloss .cta-row .reroll:focus-visible:not(:active){letter-spacing:1.05px}"));
ok("headline settles at the band press (pass 664)", css.includes(".hero:active h1{text-shadow:rgba(3,12,26,.7) 0 2px 16px,rgba(3,12,26,.45) 0 0 48px}")
  && css.includes(".hero h1{transition:text-shadow .18s ease}"));
ok("door titles open on band hover (pass 665)", css.includes(".era-doors:hover .door h2 a{letter-spacing:.35px}")
  && css.includes(".era-doors .door h2 a{transition:background-size .25s ease,background-color .2s ease,color .2s ease,filter .15s ease,letter-spacing .18s ease}"));
ok("door titles open further at the band press (pass 666)", css.includes(".era-doors:active .door h2 a{letter-spacing:.6px}"));
ok("readout values open on band hover (pass 667)", css.includes(".era-source:hover .readout .val{letter-spacing:.3px}"));
ok("readout values open further at the band press (pass 668)", css.includes(".era-source:active .readout .val{letter-spacing:.55px}"));
ok("readout names open on band hover (pass 669)", css.includes(".era-source:hover .readout .name{letter-spacing:.55px}")
  && css.includes(".era-source .readout .name{transition:letter-spacing .18s ease}"));
ok("readout names open further at the band press (pass 670)", css.includes(".era-source:active .readout .name{letter-spacing:.7px}"));
ok("stamp seats on band hover (pass 671)", css.includes(".era-medieval:hover .stamp{text-shadow:0 1px 0 rgba(90,10,0,.45)}")
  && css.includes(".era-medieval .stamp{transition:transform .3s ease,box-shadow .3s ease,text-shadow .18s ease}"));
ok("stamp seat deepens at the band press (pass 672)", css.includes(".era-medieval:active .stamp{text-shadow:0 1px 0 rgba(90,10,0,.65)}"));
ok("door text opens on band hover (pass 673)", css.includes(".era-doors:hover .door p:last-of-type{letter-spacing:.3px}")
  && css.includes(".era-doors .door p:last-of-type{transition:padding-left .25s ease,text-indent .25s ease,box-shadow .25s ease,letter-spacing .18s ease}"));
ok("door text opens further at the band press (pass 674)", css.includes(".era-doors:active .door p:last-of-type{letter-spacing:.5px}"));
ok("scrap headings halo on band hover, guarded (pass 675)", css.includes(".era-medieval:hover .scrap:not(:hover) h3{text-shadow:0 0 8px rgba(124,45,18,.28)}"));
ok("scrap headings halo deepens at the band press, guarded (pass 676)", css.includes(".era-medieval:active .scrap:not(:hover) h3{text-shadow:0 0 10px rgba(124,45,18,.42)}"));
ok("card art grades up on band hover, guarded (pass 677)", css.includes(".era-xp:hover .card:not(:hover):not(:focus-within) a.art img{filter:saturate(1.05) contrast(1.015)}"));
ok("card art grades further at the band press, guarded (pass 678)", css.includes(".era-xp:active .card:not(:hover):not(:focus-within) a.art img{filter:saturate(1.08) contrast(1.02)}"));
ok("stamps seat on band hover, guarded (pass 679)", css.includes(".era-xp:hover .card:not(:hover) .rubber{text-shadow:0 1px 0 rgba(90,10,0,.45)}"));
ok("stamps seat deepens at the band press, guarded (pass 680)", css.includes(".era-xp:active .card:not(:hover) .rubber{text-shadow:0 1px 0 rgba(90,10,0,.6)}"));
ok("no device-press rule on the pip entry (closure, batch 34)", !/\.pip-device:active \.pip-entry/.test(css));
ok("batch-34 new clocks die under reduced motion", rm.includes("body.t-gloss .hero h1,body.t-gloss .era-source .readout .name{transition:none!important}"));

/* ---------- batch 35: stat label band pair (queue head, dedicated read) + brutal strip-press wash (dedicated read) + pane title band pair (kill lifted on the off-device re-read) + stat src/figure band-hover steps + card line / fallout door line / title bar band pairs (guarded) + badge / quick-view band pairs (clock restates) + door button glow pair + terminal label band-press burn ---------- */
ok("stat labels open on band hover, guarded (pass 681)", css.includes(".era-gloss:hover .stats .stat:not(:hover):not(:focus-visible) span:not(.src){letter-spacing:1.95px}"));
ok("stat labels open further at the band press, guarded (pass 682)", css.includes(".era-gloss:active .stats .stat:not(:hover):not(:focus-visible) span:not(.src){letter-spacing:2.2px}"));
ok("cells' paper deepens at the strip press, pressed cell held out (pass 683)", css.includes(".era-brutal .counter-strip:active .cell:not(:active){box-shadow:inset 0 0 0 999px rgba(0,0,0,.09)}"));
ok("pane title opens on band hover (pass 684)", css.includes(".era-fallout:hover .pip-pane-title{letter-spacing:4.3px}")
  && css.includes(".era-fallout .pip-pane-title{transition:color .15s ease,text-shadow .15s ease,letter-spacing .18s ease}"));
ok("pane title opens further at the band press (pass 685)", css.includes(".era-fallout:active .pip-pane-title{letter-spacing:4.6px}"));
ok("card rule opens on band hover, guarded (pass 686)", css.includes(".era-xp:hover .card:not(:hover) .line{letter-spacing:.2px}"));
ok("card rule opens further at the band press, guarded (pass 687)", css.includes(".era-xp:active .card:not(:hover) .line{letter-spacing:.25px}"));
ok("door line opens on band hover, guarded (pass 688)", css.includes(".era-fallout:hover .door:not(:hover) p{letter-spacing:.15px}"));
ok("door line opens further at the band press, guarded (pass 689)", css.includes(".era-fallout:active .door:not(:hover) p{letter-spacing:.3px}"));
ok("title bar opens on band hover, guarded (pass 690)", css.includes(".era-xp:hover .card:not(:hover) .xp-name{letter-spacing:.55px}"));
ok("title bar opens further at the band press, guarded (pass 691)", css.includes(".era-xp:active .card:not(:hover) .xp-name{letter-spacing:.7px}"));
ok("source line brightens on band hover, press scoped out (pass 692)", css.includes(".era-gloss:hover:not(:active) .stats .stat:not(:hover):not(:focus-visible) .src{color:rgba(255,255,255,.68)}"));
ok("figure's burn wakes on band hover, press scoped out (pass 693)", css.includes(".era-gloss:hover:not(:active) .stats .stat:not(:hover):not(:focus-visible) b{text-shadow:0 1px 3px rgba(3,12,26,.65),0 0 16px rgba(3,12,26,.3),0 0 8px rgba(11,118,196,.22)}"));
ok("card badge opens on band hover, guarded (pass 694)", css.includes(".era-xp:hover .card:not(:hover) .badge{letter-spacing:.65px}")
  && css.includes(".era-xp .card .badge{transition:transform .18s ease,box-shadow .18s ease,color .18s ease,letter-spacing .18s ease}"));
ok("badge opens further at the band press, guarded (pass 695)", css.includes(".era-xp:active .card:not(:hover) .badge{letter-spacing:.8px}"));
ok("quick-view opens on band hover, guarded (pass 696)", css.includes(".era-xp:hover .card:not(:hover) .qv{letter-spacing:.25px}")
  && css.includes(".era-xp .card .qv{transition:transform .15s ease,filter .15s ease,box-shadow .15s ease,border-color .15s ease,color .15s ease,letter-spacing .18s ease}"));
ok("quick-view opens further at the band press, guarded (pass 697)", css.includes(".era-xp:active .card:not(:hover) .qv{letter-spacing:.45px}"));
ok("door button's glow deepens on band hover, guarded (pass 698)", css.includes(".era-fallout:hover .door:not(:hover) .btn{box-shadow:0 0 16px rgba(255,176,0,.32),inset 0 0 8px rgba(255,176,0,.12)!important}"));
ok("door button's glow deepens at the band press, guarded (pass 699)", css.includes(".era-fallout:active .door:not(:hover) .btn{box-shadow:0 0 20px rgba(255,176,0,.4),inset 0 0 8px rgba(255,176,0,.12)!important}"));
ok("terminal label burns at the band press, rows held out (pass 700)", css.includes(".era-teletext:active .term li:not(:hover):not(:active) b{text-shadow:0 0 9px rgba(0,255,255,.55)}"));
ok("batch-35 standing clocks die under reduced motion (labels, title, cells)", rm.includes("body.t-gloss .era-gloss .stats .stat span,")
  && rm.includes("body.t-gloss .era-fallout .pip-pane-title,")
  && rm.includes("body.t-gloss .era-brutal .cell,body.t-gloss .era-teletext .term,"));
ok("batch-35 standing clocks die under reduced motion (cards, doors, terminal)", rm.includes("body.t-gloss .era-xp .card .line{transition:none!important}")
  && rm.includes("body.t-gloss .era-fallout .door p,")
  && rm.includes("body.t-gloss .era-xp .card .xp-name,body.t-gloss .era-teletext .term li b{transition:none!important}")
  && rm.includes("body.t-gloss .era-xp .card .badge,")
  && rm.includes("body.t-gloss .era-xp .card .qv,")
  && rm.includes("body.t-gloss .era-fallout .door .btn,")
  && rm.includes("body.t-gloss .era-gloss .stat .src,")
  && rm.includes("body.t-gloss .era-gloss .stat b,"));

/* ---------- batch 36: terminal label band-hover step (700's pair partner) + SECTION bar band pair (own-states read; 123's latch named) + tank frame catch-light band pair (the wrap re-read on true ground) + prompt / badge band pairs (term family kept sovereign) + counter figure band pair + fallout door heading / number band pairs + console rim band-press step + screed body band pair (press re-probed) + rivets band pair ---------- */
ok("terminal label wakes on band hover, hovered row held out (pass 701)", css.includes(".era-teletext:hover .term li:not(:hover) b{text-shadow:0 0 6px rgba(0,255,255,.35)}"));
ok("SECTION bar opens on band hover, guarded (pass 702)", css.includes(".era-doors:hover .door:not(:hover) .no{letter-spacing:1.3px}"));
ok("SECTION bar opens further at the band press, guarded (pass 703)", css.includes(".era-doors:active .door:not(:hover) .no{letter-spacing:1.6px}"));
ok("tank frame's catch-light wakes on band hover, wrap held out (pass 704)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-frame{")
  && css.includes("inset 0 1px 0 hsl(var(--plx-hW) var(--plx-s) var(--plx-l) / .22)"));
ok("frame's catch-light deepens at the band press, wrap held out (pass 705)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-frame{")
  && css.includes("inset 0 1px 0 hsl(var(--plx-hW) var(--plx-s) var(--plx-l) / .5)"));
ok("prompt wakes on band hover, under the term's own glow (pass 706)", css.includes(".era-teletext:hover .prompt{text-shadow:0 0 5px rgba(0,255,0,.3)}"));
ok("prompt burns deeper at the band press (pass 707)", css.includes(".era-teletext:active .prompt{text-shadow:0 0 8px rgba(0,255,0,.5)}"));
ok("footer badges seat on band hover, hovered badge held out (pass 708)", css.includes(".era-teletext:hover .fbadge:not(:hover){box-shadow:0 2px 6px rgba(18,48,63,.28)}"));
ok("badges settle at the band press, pressed badge held out (pass 709)", css.includes(".era-teletext:active .fbadge:not(:hover):not(:active){box-shadow:0 1px 3px rgba(18,48,63,.42)}"));
ok("counter figures glow on band hover, hovered cell held out (pass 710)", css.includes(".era-brutal:hover .cell:not(:hover) b{text-shadow:0 0 8px rgba(11,118,196,.25)}"));
ok("counter figures glow deeper at the band press, pressed cell held out (pass 711)", css.includes(".era-brutal:active .cell:not(:hover):not(:active) b{text-shadow:0 0 12px rgba(11,118,196,.4)}"));
ok("door heading opens on band hover, guarded (pass 712)", css.includes(".era-fallout:hover .door:not(:hover) h3{letter-spacing:.15px}"));
ok("door heading opens further at the band press, guarded (pass 713)", css.includes(".era-fallout:active .door:not(:hover) h3{letter-spacing:.25px}"));
ok("door number opens on band hover, guarded, clock union restated (pass 714)", css.includes(".era-fallout:hover .door:not(:hover) .no{letter-spacing:1.2px}")
  && css.includes(".era-fallout .door .no{transition:text-shadow .15s ease,letter-spacing .18s ease}"));
ok("door number opens further at the band press, guarded (pass 715)", css.includes(".era-fallout:active .door:not(:hover) .no{letter-spacing:1.45px}"));
ok("console rim deepens at the band press, landing and own press held out (pass 716)", css.includes(".era-source:active:not(:target) .readout:not(:hover):not(:active){")
  && css.includes("0 0 26px rgba(255,102,0,.14)"));
ok("screed body opens on band hover, clock union restated (pass 717)", css.includes(".era-news:hover .screed p:nth-of-type(2){letter-spacing:.3px}")
  && css.includes(".era-news .screed p:nth-of-type(2){transition:color .15s ease,letter-spacing .18s ease}"));
ok("screed body opens further at the band press (pass 718)", css.includes(".era-news:active .screed p:nth-of-type(2){letter-spacing:.55px}"));
ok("rivets brighten on band hover, wrap held out (pass 719)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-rivets{filter:brightness(1.1);transition:filter .4s ease}"));
ok("rivets brighten further at the band press, wrap held out (pass 720)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-rivets{filter:brightness(1.24);transition:filter .4s ease}"));
ok("batch-36 new clocks die under reduced motion (frame, rivets)", rm.includes("body.t-gloss .era-aero .tank-frame,")
  && rm.includes("body.t-gloss .era-aero .tank-rivets{transition:none!important}"));
ok("batch-36 standing clocks die under reduced motion (label, doors bar, prompt)", rm.includes("body.t-gloss .era-teletext .term li b{transition:none!important}")
  && rm.includes("body.t-gloss .era-doors .door .no{transition:none!important}")
  && rm.includes("body.t-gloss .era-teletext .prompt,"));
ok("term headline opens on band hover, term guarded, clock stated (pass 721)", css.includes(".era-teletext:hover .term:not(:hover)>p:first-of-type{letter-spacing:.45px}")
  && css.includes(".era-teletext .term>p:first-of-type{transition:letter-spacing .18s ease}"));
ok("term headline opens further at the band press, term guarded (pass 722)", css.includes(".era-teletext:active .term:not(:hover)>p:first-of-type{letter-spacing:.75px}"));
ok("device takes a halo whisper on band hover, press/landing/own-hover held out (pass 723)", css.includes(".era-fallout:hover:not(:active):not(:target) .pip-device:not(:hover){")
  && css.includes("0 0 16px rgba(125,255,138,.08)"));
ok("screed button shadow lifts on band hover, button held out (pass 724)", css.includes(".era-news:hover .screed .btn:not(:hover){")
  && css.includes("0 6px 18px rgba(18,48,63,.22)"));
ok("screed button seats at the band press, button held out (pass 725)", css.includes(".era-news:active .screed .btn:not(:hover):not(:active){")
  && css.includes("0 2px 7px rgba(18,48,63,.26)"));
ok("tray inset light wakes on band hover, tray held out, clock union restated (pass 726)", css.includes(".era-xp:hover .xp-tray:not(:hover){")
  && css.includes("1px 0 1px rgba(255,255,255,.55) inset")
  && css.includes(".era-xp .xp-tray{transition:filter .15s ease,box-shadow .25s ease}"));
ok("tray inset deepens at the band press, tray held out (pass 727)", css.includes(".era-xp:active .xp-tray:not(:hover):not(:active){")
  && css.includes("1px 0 1px rgba(255,255,255,.7) inset,0 2px 4px rgba(0,35,95,.6) inset"));
ok("unworked cells take a seat shadow on band hover (pass 728)", css.includes(".era-brutal:hover .cell:not(:hover){box-shadow:0 3px 10px rgba(18,48,63,.14)}"));
ok("cells settle at the band press, pressed cell held out (pass 729)", css.includes(".era-brutal:active .cell:not(:hover):not(:active){box-shadow:0 1px 4px rgba(18,48,63,.22)}"));
ok("unworked doors' rims green up on band hover, !important over pass3's lock, clock union restated (pass 730)", css.includes(".era-fallout:hover .door:not(:hover){border-color:rgb(84,120,84)!important}")
  && css.includes(".era-fallout .door{transition:box-shadow .25s ease,transform .14s ease,border-color .2s ease}"));
ok("rims green further at the band press (pass 731)", css.includes(".era-fallout:active .door:not(:hover){border-color:rgb(104,148,104)!important}"));
ok("screed shadow lifts on band hover, screed held out (pass 732)", css.includes(".era-news:hover .screed:not(:hover){box-shadow:0 6px 18px rgba(18,48,63,.21)}"));
ok("screed seats at the band press, screed held out (pass 733)", css.includes(".era-news:active .screed:not(:hover):not(:active){box-shadow:0 2px 8px rgba(18,48,63,.25)}"));
ok("screed headline opens on band hover (pass 734)", css.includes(".era-news:hover .screed .big{letter-spacing:1.2px}"));
ok("screed headline opens further at the band press (pass 735)", css.includes(".era-news:active .screed .big{letter-spacing:1.45px}"));
ok("tank hint rises on band hover, wrap held out (pass 736)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{opacity:.9}"));
ok("tank hint at full strength at the band press, wrap held out (pass 737)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{opacity:1}"));
ok("door cards lift a step on band hover, hovered card held out, !important over pass3's lock (pass 738)", css.includes(".era-doors:hover .door:not(:hover){box-shadow:8px 8px 0 rgba(0,0,0,.38)!important}"));
ok("door cards seat at the band press, pressed card held out (pass 739)", css.includes(".era-doors:active .door:not(:hover):not(:active){box-shadow:4px 4px 0 rgba(0,0,0,.42)!important}"));
ok("tray clock burns at the band press, tray held out, clock stated (pass 740)", css.includes(".era-xp:active .xp-tray:not(:hover) .pl-clock{text-shadow:0 0 9px rgba(255,255,255,.55)}")
  && css.includes(".era-xp .xp-tray .pl-clock{transition:text-shadow .18s ease}"));
ok("batch-37 new clocks die under reduced motion (headline, screed, big, tray clock)", rm.includes("body.t-gloss .era-teletext .term>p:first-of-type,")
  && rm.includes("body.t-gloss .era-news .screed,body.t-gloss .era-news .screed .big,")
  && rm.includes("body.t-gloss .era-xp .xp-tray .pl-clock{transition:none!important}"));
ok("term rows wash green on band hover, hovered row held out (pass 741)", css.includes(".era-teletext:hover .term li:not(:hover){background:rgba(0,255,0,.08)}"));
ok("term rows deepen at the band press, pressed row held out (pass 742)", css.includes(".era-teletext:active .term li:not(:hover):not(:active){background:rgba(0,255,0,.14)}"));
ok("pip readout opens on band hover, device held out, clock union restated (pass 743)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout{letter-spacing:.3px}")
  && css.includes(".era-fallout .pip-readout{transition:box-shadow .2s ease,letter-spacing .18s ease}"));
ok("pip readout opens further at the band press (pass 744)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout{letter-spacing:.55px}"));
ok("XP cards lift a step on band hover, hovered card held out, !important over pass 7's lock (pass 745)", css.includes(".era-xp:hover .card:not(:hover){box-shadow:6px 9px 22px rgba(0,30,90,.5)!important}"));
ok("XP cards seat at the band press, pressed card held out (pass 746)", css.includes(".era-xp:active .card:not(:hover):not(:active){box-shadow:2px 3px 12px rgba(0,30,90,.56)!important}"));
ok("footer badges' borders step on band hover, hovered badge held out (pass 747)", css.includes(".era-teletext:hover .fbadge:not(:hover){border-color:rgb(190,224,246)}"));
ok("stamp gains a shadow on band hover (pass 748)", css.includes(".era-medieval:hover .stamp{box-shadow:0 5px 12px rgba(74,47,22,.3)}"));
ok("stamp settles at the band press (pass 749)", css.includes(".era-medieval:active .stamp{box-shadow:0 2px 6px rgba(74,47,22,.42)}"));
ok("tank frame border steps on band hover, wrap held out, clock union restated (pass 750)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-frame{border-color:rgb(43,58,88)")
  && css.includes("transition:box-shadow .4s ease,border-color .4s ease"));
ok("readout text wakes a step on band hover, device held out (pass 751)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{color:#baf1c0}"));
ok("readout text stands lit at the band press (pass 752)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{color:#c9f5cd}"));
ok("readout head glows on band hover, device held out (pass 753)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-head{text-shadow:0 0 7px rgba(255,176,0,.35)}"));
ok("readout head burns at the band press (pass 754)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-head{text-shadow:0 0 10px rgba(255,176,0,.5)}"));
ok("cell captions glow on band hover, hovered cell held out, press step restated after it (pass 755)", css.includes(".era-brutal:hover .cell:not(:hover) span{text-shadow:0 0 7px rgba(157,184,201,.18)}")
  && css.lastIndexOf(".era-brutal:active .cell:not(:hover) span{text-shadow:0 0 9px rgba(157,184,201,.3)}") > css.indexOf(".era-brutal:hover .cell:not(:hover) span{text-shadow:0 0 7px rgba(157,184,201,.18)}"));
ok("ghost border inks a step on band hover, hovered ghost held out (pass 756)", css.includes(".era-news:hover .screed .btn-ghost:not(:hover){border-color:rgb(139,115,129)}"));
ok("ghost border inks further at the band press, pressed ghost held out (pass 757)", css.includes(".era-news:active .screed .btn-ghost:not(:hover):not(:active){border-color:rgb(131,73,80)}"));
ok("tray clock opens on band hover, tray held out, clock union restated (pass 758)", css.includes(".era-xp:hover .xp-tray:not(:hover) .pl-clock{letter-spacing:.55px}")
  && css.includes(".era-xp .xp-tray .pl-clock{transition:text-shadow .18s ease,letter-spacing .18s ease}"));
ok("tray clock opens further at the band press (pass 759)", css.includes(".era-xp:active .xp-tray:not(:hover) .pl-clock{letter-spacing:.7px}"));
ok("card bars lift on band hover, hovered card held out, clock stated (pass 760)", css.includes(".era-xp:hover .card:not(:hover) .xp-bar{box-shadow:0 3px 8px rgba(0,30,90,.28)}")
  && css.includes(".era-xp .card .xp-bar{transition:box-shadow .18s ease}"));
ok("batch-38 new clock dies under reduced motion (card bar)", rm.includes("body.t-gloss .era-xp .card .xp-bar{transition:none!important}"));
ok("batch-38 standing clocks die under reduced motion (readout, clock, frame)", rm.includes("body.t-gloss .era-fallout .pip-readout,")
  && rm.includes("body.t-gloss .era-xp .xp-tray .pl-clock{transition:none!important}")
  && rm.includes("body.t-gloss .era-aero .tank-frame,"));
ok("tray middle light wakes on band hover, tray held out, 218's clock standing (pass 761)", css.includes(".era-xp:hover .xp-tray:not(:hover) .xp-tdot:nth-child(2){filter:brightness(1.3)}"));
ok("tray middle light stands lit at the band press, press rule after the hover rung (pass 762)", css.includes(".era-xp:active .xp-tray:not(:hover) .xp-tdot:nth-child(2){filter:brightness(1.6)}")
  && css.indexOf(".era-xp:active .xp-tray:not(:hover) .xp-tdot:nth-child(2){filter:brightness(1.6)}") > css.indexOf(".era-xp:hover .xp-tray:not(:hover) .xp-tdot:nth-child(2){filter:brightness(1.3)}"));
ok("card bars seat at the band press, hovered and pressed cards held out (pass 763)", css.includes(".era-xp:active .card:not(:hover):not(:active) .xp-bar{box-shadow:0 1px 4px rgba(0,30,90,.34)}"));
ok("readout number burns on band hover, device held out (pass 764)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-no{text-shadow:0 0 7px rgba(255,176,0,.6)}"));
ok("readout number burns further at the band press (pass 765)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-no{text-shadow:0 0 12px rgba(255,176,0,.8)}"));
ok("stat label takes the blue on band hover, stat's own press held out, grounding pair verbatim (pass 766)", css.includes(".era-gloss:hover .stats .stat:not(:active) span:not(.src){text-shadow:0 1px 3px rgba(3,12,26,.65),0 0 16px rgba(3,12,26,.3),0 0 8px rgba(11,118,196,.18)}"));
ok("stat label's blue deepens at the band press (pass 767)", css.includes(".era-gloss:active .stats .stat:not(:active) span:not(.src){text-shadow:0 1px 3px rgba(3,12,26,.65),0 0 16px rgba(3,12,26,.3),0 0 10px rgba(11,118,196,.3)}"));
ok("footer badges' borders deepen at the band press, hovered and pressed badges held out (pass 768)", css.includes(".era-teletext:active .fbadge:not(:hover):not(:active){border-color:rgb(214,238,252)}"));
ok("task title glows on band hover, clock unions restated with the asymmetry kept (pass 769)", css.includes(".era-xp:hover .xp-task:not(:hover){text-shadow:1px 1px 1px rgba(0,30,90,.6),0 0 6px rgba(255,255,255,.25)}")
  && css.includes(".era-xp .xp-task{transition:box-shadow .18s ease,filter .18s ease,text-shadow .18s ease}")
  && css.includes(".era-xp .xp-task:not(.pl-pressed){transition:box-shadow .07s ease,filter .07s ease,text-shadow .07s ease}"));
ok("task title's halo deepens at the band press (pass 770)", css.includes(".era-xp:active .xp-task:not(:hover){text-shadow:1px 1px 1px rgba(0,30,90,.6),0 0 9px rgba(255,255,255,.4)}"));
ok("card window buttons wake on band hover, hovered card held out (pass 771)", css.includes(".era-xp:hover .card:not(:hover) .xp-b{filter:brightness(1.15)}"));
ok("window buttons brighten further at the band press (pass 772)", css.includes(".era-xp:active .card:not(:hover):not(:active) .xp-b{filter:brightness(1.28)}"));
ok("status selection number glows on band hover, device held out (pass 773)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel-no{text-shadow:0 0 5px rgba(255,176,0,.35)}"));
ok("selection number burns at the band press (pass 774)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel-no{text-shadow:0 0 7px rgba(255,176,0,.55)}"));
ok("status clock glows on band hover, device held out (pass 775)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-clock{text-shadow:0 0 5px rgba(125,255,138,.3)}"));
ok("status clock burns at the band press (pass 776)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-clock{text-shadow:0 0 7px rgba(125,255,138,.45)}"));
ok("tank glass sheen wakes on band hover, wrap and landing held out (pass 777)", css.includes(".era-aero:hover:not(:target) .tank-wrap:not(:hover) .tank-glass{background:linear-gradient(112deg,rgba(225,240,255,.14) 0%,rgba(225,240,255,.045) 26%,rgba(225,240,255,0) 48%)}"));
ok("glass sheen deepens at the band press (pass 778)", css.includes(".era-aero:active:not(:target) .tank-wrap:not(:hover) .tank-glass{background:linear-gradient(112deg,rgba(225,240,255,.16) 0%,rgba(225,240,255,.055) 26%,rgba(225,240,255,0) 48%)}"));
ok("terminal box lifts on band hover (pass 779)", css.includes(".era-teletext:hover .term{box-shadow:0 6px 18px rgba(18,48,63,.26)}"));
ok("terminal box seats at the band press (pass 780)", css.includes(".era-teletext:active .term{box-shadow:0 2px 8px rgba(18,48,63,.32)}"));
ok("batch-39 new clocks die under reduced motion (task, term)", rm.includes("body.t-gloss .era-xp .xp-task{transition:none!important}")
  && rm.includes("body.t-gloss .era-teletext .term{transition:none!important}"));
ok("batch-39 standing clocks die under reduced motion (dot, buttons, readout-no, sb cells, span)", rm.includes("body.t-gloss .era-xp .xp-tray .xp-tdot:nth-child(2),")
  && rm.includes("body.t-gloss .era-xp .xp-b{transition:none!important}")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-no,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-sel-no,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-clock,")
  && rm.includes("body.t-gloss .era-gloss .stats .stat span,"));
ok("machines values glow on band hover, in the band's pale ink (pass 781)", css.includes(".era-source:hover .readout .val{text-shadow:0 0 5px rgba(255,255,255,.3)}"));
ok("values' glow deepens at the band press, press rule after the hover rung (pass 782)", css.includes(".era-source:active .readout .val{text-shadow:0 0 8px rgba(255,255,255,.48)}")
  && css.indexOf(".era-source:active .readout .val{text-shadow:0 0 8px rgba(255,255,255,.48)}") > css.indexOf(".era-source:hover .readout .val{text-shadow:0 0 5px rgba(255,255,255,.3)}"));
ok("status count opens on band hover, device held out (pass 783)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-count{letter-spacing:1.8px}"));
ok("count opens further at the band press (pass 784)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-count{letter-spacing:2px}"));
ok("status name glows on band hover, device held out (pass 785)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-name{text-shadow:0 0 5px rgba(255,176,0,.3)}"));
ok("status name burns at the band press (pass 786)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-name{text-shadow:0 0 7px rgba(255,176,0,.45)}"));
ok("stat label's ink rises on band hover, clock restated with color, stat's own press held out (pass 787)", css.includes(".era-gloss .stats .stat span:not(.src){transition:letter-spacing .18s ease,text-shadow .2s ease,color .2s ease}")
  && css.includes(".era-gloss:hover .stats .stat:not(:active) span:not(.src){color:rgba(255,255,255,.94)}"));
ok("label stands at full white at the band press (pass 788)", css.includes(".era-gloss:active .stats .stat:not(:active) span:not(.src){color:#fff}"));
ok("selection's name opens on band hover, device held out (pass 789)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel-name{letter-spacing:1.8px}"));
ok("selection's name opens further at the band press (pass 790)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel-name{letter-spacing:2px}"));
ok("session title glows on band hover, its own hover held out (pass 791)", css.includes(".era-fallout:hover .pip-session-title:not(:hover){text-shadow:0 0 5px rgba(125,255,138,.3)}"));
ok("session title burns at the band press (pass 792)", css.includes(".era-fallout:active .pip-session-title:not(:hover){text-shadow:0 0 8px rgba(125,255,138,.5)}"));
ok("card title glows on band hover, worked card held out, clock restated (pass 793)", css.includes(".era-xp .card h3 a{transition:color .15s ease,text-shadow .18s ease}")
  && css.includes(".era-xp:hover .card:not(:hover) h3 a{text-shadow:0 0 6px rgba(11,63,160,.3)}"));
ok("card title's glow deepens at the band press (pass 794)", css.includes(".era-xp:active .card:not(:hover):not(:active) h3 a{text-shadow:0 0 10px rgba(11,63,160,.45)}"));
ok("news note opens on band hover, clock restated (pass 795)", css.includes(".era-news .sec-note{transition:color .15s ease,letter-spacing .18s ease}")
  && css.includes(".era-news:hover .sec-note{letter-spacing:.3px}"));
ok("news note opens further at the band press (pass 796)", css.includes(".era-news:active .sec-note{letter-spacing:.55px}"));
ok("tank hint's ink deepens on band hover, wrap held out (pass 797)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{color:#094f6e}"));
ok("hint's ink deepens further at the band press (pass 798)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{color:#07405a}"));
ok("screed lead paragraph letterpresses on band hover, clock restated (pass 799)", css.includes(".era-news .screed p:nth-of-type(2){transition:color .15s ease,letter-spacing .18s ease,text-shadow .18s ease}")
  && css.includes(".era-news:hover .screed p:nth-of-type(2){text-shadow:0 1px 0 rgba(255,255,255,.5)}"));
ok("lead paragraph's letterpress deepens at the band press (pass 800)", css.includes(".era-news:active .screed p:nth-of-type(2){text-shadow:0 1px 0 rgba(255,255,255,.75)}"));
ok("batch-40 standing clocks die under reduced motion (val, sb cells, span, title, note, screed, hint)", rm.includes("body.t-gloss .era-source .readout .val,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-count,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-name,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-sel-name,")
  && rm.includes("body.t-gloss .era-fallout .pip-session-title,")
  && rm.includes("body.t-gloss .era-gloss .stats .stat span,")
  && rm.includes("body.t-gloss .era-xp .card h3 a,")
  && rm.includes("body.t-gloss .era-news .sec-note,")
  && rm.includes("body.t-gloss .era-news .screed p,")
  && rm.includes(".tank-hint,"));

/* ---------- batch 41: sb-count band shadow pair (queue head; last flat channel) + readout name census pair (orange, row guarded) + tank frame filter pair (compounding over rivets priced) + brutal cell filter pair (saturate; white ground clips brightness) + term link hover rung (press restated after it) + readout-name / row-name band tracking pairs + medieval btn band-hover lift (single; own press stays closed) + statusbar under-glow pair (new clock) + card idx glow pair + task label filter pair (tray filter killed on compounding) ---------- */
ok("status count glows on band hover, in its green, device held out (pass 801)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-count{text-shadow:0 0 5px rgba(125,255,138,.3)}"));
ok("count's glow deepens at the band press, press rule after the hover rung (pass 802)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-count{text-shadow:0 0 6px rgba(125,255,138,.4)}")
  && css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-count{text-shadow:0 0 6px rgba(125,255,138,.4)}") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-count{text-shadow:0 0 5px rgba(125,255,138,.3)}"));
ok("readout names glow orange on band hover, worked row held out (pass 803)", css.includes(".era-source:hover .readout .row:not(:hover) .name{text-shadow:0 0 5px rgba(255,102,0,.3)}"));
ok("names' glow deepens at the band press, pressed row held out (pass 804)", css.includes(".era-source:active .readout .row:not(:hover):not(:active) .name{text-shadow:0 0 8px rgba(255,102,0,.48)}"));
ok("tank frame brightens on band hover, wrap held out, clock union restated with filter (pass 805)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-frame{filter:brightness(1.05);transition:box-shadow .4s ease,border-color .4s ease,filter .4s ease}"));
ok("frame brightens further at the band press, wrap's own states held out (pass 806)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-frame{filter:brightness(1.1);transition:box-shadow .4s ease,border-color .4s ease,filter .4s ease}"));
ok("counter cells saturate on band hover, hovered cell held out, clock union restated with filter (pass 807)", css.includes(".era-brutal:hover .cell:not(:hover){filter:saturate(1.15)}")
  && css.includes(".era-brutal .cell{transition:background-color .18s ease,color .18s ease,box-shadow .3s ease,transform .12s ease,filter .18s ease}"));
ok("cells saturate deeper at the band press, pressed cell held out (pass 808)", css.includes(".era-brutal:active .cell:not(:hover):not(:active){filter:saturate(1.3)}"));
ok("terminal links wake on band hover, worked row held out, clock restated, press rule restated after the rung carrying the rung's guard so the tie breaks to the press (pass 809, recovery repair: verbatim restate lost on specificity)", css.includes(".era-teletext:hover .term li:not(:hover) a{text-shadow:0 0 6px rgba(0,255,255,.3)}")
  && css.includes(".era-teletext .term li a{transition:background .12s ease,color .12s ease,text-shadow .15s ease}")
  && css.includes(".era-teletext:active .term li:not(:hover) a{text-shadow:0 0 8px rgba(0,255,255,.5)}")
  && css.indexOf(".era-teletext:active .term li:not(:hover) a{text-shadow:0 0 8px rgba(0,255,255,.5)}") > css.indexOf(".era-teletext:hover .term li:not(:hover) a{text-shadow:0 0 6px rgba(0,255,255,.3)}")
  && css.includes("body.t-gloss .era-teletext:active .term li a{text-shadow:0 0 8px rgba(0,255,255,.5)}"));
ok("readout name opens on band hover, device held out (pass 810)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-name{letter-spacing:1.15px}"));
ok("readout name opens further at the band press (pass 811)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-name{letter-spacing:1.3px}"));
ok("row names open on band hover, device held out (pass 812)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row-name{letter-spacing:.8px}"));
ok("row names open further at the band press (pass 813)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row-name{letter-spacing:1px}"));
ok("medieval button lifts on band hover only, its own hover held out, no new :active rule (pass 814)", css.includes(".era-medieval:hover .btn:not(:hover){box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 6px 18px rgba(18,48,63,.24)}")
  && (css.match(/era-medieval \.btn:active\{/g) || []).length === 2);
ok("status bar warms on band hover, device held out, clock stated (pass 815)", css.includes(".era-fallout .pip-statusbar{transition:box-shadow .2s ease}")
  && css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-statusbar{box-shadow:inset 0 -10px 18px rgba(125,255,138,.12)}"));
ok("status bar's glow deepens at the band press (pass 816)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-statusbar{box-shadow:inset 0 -10px 18px rgba(125,255,138,.2)}"));
ok("card index glows on band hover, worked card held out (pass 817)", css.includes(".era-xp:hover .card:not(:hover) .idx{text-shadow:0 0 5px rgba(37,107,30,.25)}"));
ok("index glow deepens at the band press, pressed card held out (pass 818)", css.includes(".era-xp:active .card:not(:hover):not(:active) .idx{text-shadow:0 0 8px rgba(37,107,30,.4)}"));
ok("task label brightens on band hover, its own hover held out (pass 819)", css.includes(".era-xp:hover .xp-task:not(:hover){filter:brightness(1.08)}"));
ok("task label brightens further at the band press, worked task held out (pass 820)", css.includes(".era-xp:active .xp-task:not(:hover):not(:active){filter:brightness(1.16)}"));
ok("no filter rule on the XP tray itself (compounding kill, batch 41)", !/\.era-xp (?:hover|active) \.xp-tray\{[^}]*filter/.test(css)
  && !/\.era-xp (?:hover|active) \.xp-tray:not\(:hover\)\{[^}]*filter/.test(css));
ok("batch-41 new clock dies under reduced motion (status bar)", rm.includes("body.t-gloss .era-fallout .pip-statusbar,"));
ok("batch-41 standing clocks die under reduced motion (count, names, frame, cell, link, readout, idx, task)", rm.includes("body.t-gloss .era-fallout .pip-sb-count,")
  && rm.includes("body.t-gloss .era-source .readout .name{transition:none!important}")
  && rm.includes("body.t-gloss .era-aero .tank-frame,")
  && rm.includes("body.t-gloss .era-brutal .cell,")
  && rm.includes("body.t-gloss .era-teletext .term li a{transition:none!important}")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-name,")
  && rm.includes("body.t-gloss .era-fallout .pip-row-name,")
  && rm.includes("body.t-gloss .era-xp .card .idx,")
  && rm.includes("body.t-gloss .era-xp .xp-task{transition:none!important}"));

/* ---------- batch 42: brutal caption tracking pair (queue head census: 2px flat at verified band states) + entry number/head/body/button band pairs (ITEMS census: all flat, device-guarded) + kicker band-hover tracking single (press rung 522 sovereign, guarded off :active) + stat source tracking pair (stat's own press 2.35 guarded) + cell figure tracking pair (608's cell-press sovereign) + badge glow pair (clock restated with text-shadow) + readout head tracking pair (clock restated with letter-spacing) + entry number band-press tracking single. Queue items 2/3/4 closed as verified already-treated: readout text tracking rides 743/744's container rules by inheritance; tank frame border is 750's recorded single step, holding through the press; source name tracking is 669/670, firing at verified hover/press (diag41's flat hover read was the starved frame clock) ---------- */
ok("cell captions open on band hover, worked cell held out (pass 821)", css.includes(".era-brutal:hover .cell:not(:hover) span{letter-spacing:2.3px}"));
ok("captions open further at the band press, press rule after the hover rung (pass 822)", css.includes(".era-brutal:active .cell:not(:hover) span{letter-spacing:2.6px}")
  && css.indexOf(".era-brutal:active .cell:not(:hover) span{letter-spacing:2.6px}") > css.indexOf(".era-brutal:hover .cell:not(:hover) span{letter-spacing:2.3px}"));
ok("entry numbers glow on band hover, device + worked entry held out (pass 823)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-no{text-shadow:0 0 5px rgba(255,176,0,.3)}"));
ok("entry numbers burn at the band press, pressed entry held out (pass 824)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-no{text-shadow:0 0 8px rgba(255,176,0,.48)}"));
ok("entry heads glow on band hover in their green (pass 825)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-head{text-shadow:0 0 6px rgba(125,255,138,.3)}"));
ok("entry heads burn at the band press (pass 826)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-head{text-shadow:0 0 9px rgba(125,255,138,.45)}"));
ok("entry bodies wake at the halfway ink on band hover, CTA paragraph excluded (pass 827)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){color:#baf1c0}"));
ok("entry bodies stand lit at the band press (pass 828)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){color:#c9f5cd}"));
ok("entry buttons brighten a quiet step on band hover (pass 829)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-cta .btn{filter:brightness(1.06)}"));
ok("entry buttons brighten further at the band press, under their own 1.22 (pass 830)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-cta .btn{filter:brightness(1.1)}"));
ok("kicker opens a step on band hover only, guarded off the press so 522 keeps it (pass 831)", css.includes(".era-gloss:hover:not(:active) .kicker{letter-spacing:4.35px}")
  && css.includes(".era-gloss:active .kicker{letter-spacing:4.7px;"));
ok("stat sources open on band hover, stat's own press held out at the (0,6,1) tie with 6855 (pass 832, after42b repair)", css.includes(".era-gloss:hover .stats .stat:not(:active) .src{letter-spacing:2.05px}"));
ok("sources open further at the band press, worked stat held out at the tie (pass 833)", css.includes(".era-gloss:active .stats .stat:not(:active) .src{letter-spacing:2.2px}")
  && css.includes(".era-gloss .stats .stat:active .src{letter-spacing:2.35px}"));
ok("cell figures ease open on band hover, worked cell held out (pass 834)", css.includes(".era-brutal:hover .cell:not(:hover) b{letter-spacing:-1.8px}"));
ok("figures open further at the band press, toward but not reaching 608's -1.4px (pass 835)", css.includes(".era-brutal:active .cell:not(:hover) b{letter-spacing:-1.6px}"));
ok("badge clock restated in full with text-shadow added (pass 836 clock)", css.includes(".era-xp .card .badge{transition:transform .18s ease,box-shadow .18s ease,color .18s ease,letter-spacing .18s ease,text-shadow .18s ease}"));
ok("card badges glow in their green on band hover, worked card held out (pass 836)", css.includes(".era-xp:hover .card:not(:hover) .badge{text-shadow:0 0 5px rgba(29,122,53,.25)}"));
ok("badges burn at the band press, pressed card held out (pass 837)", css.includes(".era-xp:active .card:not(:hover):not(:active) .badge{text-shadow:0 0 8px rgba(29,122,53,.4)}"));
ok("readout head clock restated in full with letter-spacing added (pass 838 clock)", css.includes(".era-fallout .pip-readout-head{transition:text-shadow .15s ease,letter-spacing .18s ease}"));
ok("readout head opens on band hover, device held out (pass 838)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-head{letter-spacing:1.2px}"));
ok("readout head opens further at the band press (pass 839)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-head{letter-spacing:1.4px}"));
ok("entry numbers open at the band press only, a single rung under their own 1.7px (pass 840)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-no{letter-spacing:1.3px}")
  && !css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-no{letter-spacing"));
ok("no band letter-spacing rule on the readout text itself (743/744 container road stands, batch 42 census)", !/\.era-fallout:(?:hover|active) [^{]*\.pip-readout-text\{[^}]*letter-spacing/.test(css));
ok("no band border-color step on the tank frame beyond 750's single recorded step (batch 42 census)", (css.match(/\.tank-frame\{border-color/g) || []).length === 1);
ok("batch-42 touched clocks die under reduced motion (span, b, entry no/head/p/btn, kicker, src via stat span, badge, readout head)", rm.includes("body.t-gloss .era-brutal .cell span,")
  && rm.includes("body.t-gloss .era-brutal .cell b,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry-no,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry-head,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry-cta .btn,")
  && rm.includes("body.t-gloss .era-gloss .kicker,")
  && rm.includes("body.t-gloss .era-gloss .stats .stat span,")
  && rm.includes("body.t-gloss .era-xp .card .badge,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-head,"));

/* ---------- batch 43: session rows colour + glow pairs (queue head census: #a9e8ae/none flat at verified band states from device-free ground, DATA pane witnessed by rects) + session box border pair (halfway/full on the box's own ladder) + pane-title glow pair (session title scoped out, 791/792 sovereign) + selected-number tracking pair (clock restated with letter-spacing) + door-number glow pair (row family sovereign) + card line band ground pair (box-shadow judged NO PASS: a block shadow on the copy paragraph invents a sub-panel; the honest text-shadow ground was flat at band states) + open-link filter pair (clock restated with filter) + terminal border pair (container judgment: the box owns its ground, pass3's double border is its furniture; clock restated with border-color) + stat figure tracking pair (queue's designer's-eye test passed at 26px; clock restated with letter-spacing). Rig findings: kit.js can execute seconds after nav, so the veil protocol witnesses kit's once() key before trusting an absence; a tall DATA pane fills the ground scan's window, so the fallout ground shifts the band down 150px ---------- */
ok("session rows wake at the halfway ink on band hover, device + hovered row held out (pass 841)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){color:#baf1c0}"));
ok("session rows stand lit at the band press, pressed row held out (pass 842)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){color:#c9f5cd}"));
ok("session rows glow at the title's low rung on band hover (pass 843)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){text-shadow:0 0 5px rgba(125,255,138,.3)}"));
ok("session rows burn at the band press, under 792's title measure (pass 844)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){text-shadow:0 0 8px rgba(125,255,138,.48)}"));
ok("session row tracking stayed at the census hold through batch 69 (superseded batch 70: batch 69 priced the pair and queued it as queue item 3, held for slate space only — passes 1381/1382 take it in the batch-70 section; this check now guards only that no OTHER band letter-spacing shape reaches the rows)", !/\.era-fallout:(?:hover|active) \.pip-device:not\(:hover\) \.pip-session-row\{[^}]*letter-spacing/.test(css) && !/\.era-fallout:(?:hover|active) \.pip-session-row:not\(:hover\)\{letter-spacing:(?!1\.15px|1\.3px)/.test(css));
ok("session box border takes the halfway ink on band hover, device + box held out (pass 845)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session:not(:hover){border-color:#436c43}"));
ok("session box border stands at its own hover ink at the band press, pressed box held out (pass 846)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session:not(:hover):not(:active){border-color:#4c7a4c}"));
ok("pane titles glow on band hover, session title scoped out so 791 stands (pass 847)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-pane-title:not(.pip-session-title):not(:hover){text-shadow:0 0 5px rgba(125,255,138,.3)}")
  && css.includes(".era-fallout:hover .pip-session-title:not(:hover){text-shadow:0 0 5px rgba(125,255,138,.3)}"));
ok("pane titles burn at the band press at 792's measure (pass 848)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-pane-title:not(.pip-session-title):not(:hover){text-shadow:0 0 8px rgba(125,255,138,.5)}"));
ok("selected number clock restated in full with letter-spacing added (pass 849 clock)", css.includes(".era-fallout .pip-sb-sel-no{transition:text-shadow .15s ease,letter-spacing .15s ease}"));
ok("selected number opens on band hover, device held out (pass 849)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel-no{letter-spacing:1.7px}"));
ok("selected number opens further at the band press (pass 850)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel-no{letter-spacing:1.9px}"));
ok("door numbers glow on band hover, device + worked row held out (pass 851)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover) .pip-row-no{text-shadow:0 0 5px rgba(255,176,0,.3)}"));
ok("door numbers burn at the band press, pressed row held out, under 4589 (pass 852)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active) .pip-row-no{text-shadow:0 0 8px rgba(255,176,0,.48)}"));
ok("card line grounds on band hover, worked card held out, under 615 (pass 853)", css.includes(".era-xp:hover .card:not(:hover) .line{text-shadow:0 0 6px rgba(18,48,63,.18)}"));
ok("card line ground deepens at the band press, pressed card held out (pass 854)", css.includes(".era-xp:active .card:not(:hover):not(:active) .line{text-shadow:0 0 7px rgba(18,48,63,.28)}"));
ok("no band box-shadow rule on the card line (block shadow on copy = invented sub-panel, batch 43 judgment)", !/\.era-xp:(?:hover|active) [^{]*\.line\{[^}]*box-shadow/.test(css));
ok("open link clock restated in full with filter added (pass 855 clock)", css.includes(".era-xp .card .open{transition:transform .2s ease,color .15s ease,letter-spacing .18s ease,filter .15s ease}"));
ok("open links brighten on band hover, worked card held out (pass 855)", css.includes(".era-xp:hover .card:not(:hover) .open{filter:brightness(1.06)}"));
ok("open links brighten further at the band press, pressed card held out (pass 856)", css.includes(".era-xp:active .card:not(:hover):not(:active) .open{filter:brightness(1.1)}"));
ok("terminal clock restated in full with border-color added (pass 857 clock)", css.includes(".era-teletext .term{transition:box-shadow .2s ease,border-color .2s ease}"));
ok("terminal border brightens on band hover on 779's shape (pass 857)", css.includes(".era-teletext:hover .term{border-color:rgb(64,64,255)}"));
ok("terminal border seats at the band press with 780's shadow (pass 858)", css.includes(".era-teletext:active .term{border-color:rgb(0,0,180)}"));
ok("stat figure clock restated in full with letter-spacing added (pass 859 clock)", css.includes(".era-gloss .stat b{transition:color .16s ease,text-shadow .2s ease,letter-spacing .2s ease}"));
ok("stat figures open on band hover, worked + keyboard-held stats stood down on 7821's guards (pass 859)", css.includes(".era-gloss:hover .stats .stat:not(:hover):not(:focus-visible) b{letter-spacing:.4px}"));
ok("stat figures open further at the band press on 7829's guards (pass 860)", css.includes(".era-gloss:active .stats .stat:not(:hover):not(:focus-visible) b{letter-spacing:.7px}"));
ok("batch-43 touched clocks die under reduced motion (session row/box, pane title, sel-no, row-no, line, open, term, stat b)", rm.includes("body.t-gloss .era-fallout .pip-session-row,")
  && rm.includes("body.t-gloss .era-fallout .pip-session,")
  && rm.includes("body.t-gloss .era-fallout .pip-pane-title,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-sel-no,")
  && rm.includes("body.t-gloss .era-fallout .pip-row-no,")
  && rm.includes("body.t-gloss .era-xp .card .line{transition:none!important}")
  && rm.includes("body.t-gloss .era-xp .card .open,")
  && rm.includes("body.t-gloss .era-teletext .term{transition:none!important}")
  && rm.includes("body.t-gloss .era-gloss .stat b,"));

/* ---------- batch 44: fbadge tracking pair (queue head: flat .5px in diag44 from footer ground outside the term; tie check first — the .06em family (.72px at the proven 12px) stands on own hover, term hover/press, focus-within and the landing, so the band steps guard the term out and sit a rung under .72px; clock restated with letter-spacing) + rubber tracking pair (tie check vs 645 clean: shadow channel only; 7799/7806's guard shape) + tank hint tracking pair (judgment priced in the open: flat .4px at 12.5px, steps at the 859/860 proportion beside its two treated channels) + hero-sub tracking pair (the dedicated read: ground on the band itself, sub unhovered, .015em flat; 6609's plain shape, 6613's restate order) + readout row bar pair (judgment: the row owns one box-shadow idiom, pass 68's inset bar; the band step extends it on 284's guards — no new channel) + start hover single (press rung benched) + medieval stamp tracking pair (the ribbons' ladder on the page's other stamp) + six sec-head hover rungs (545/593/549/557/542/543 built press-only ladders in batch 28; diag44 proves the hover rung missing in all six; clocks already carry letter-spacing) + headline hover single (press rung benched). Kills: frame border press (750's recorded design — the press register is the catch-light's, 805/806 proven), rivets box-shadow, brutal cell border, strip tracking (no text of its own), kicker box-shadow ---------- */
ok("fbadge clock restated in full with letter-spacing added (pass 861 clock)", css.includes(".era-teletext .fbadge{transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease,letter-spacing .16s ease}"));
ok("fbadges track out on band hover, term + landing + hovered badge stood down (pass 861)", css.includes(".era-teletext:not(:target):hover .term:not(:hover):not(:focus-within) .fbadge:not(:hover){letter-spacing:.6px}"));
ok("fbadges open further at the band press, term press stood down (pass 862)", css.includes(".era-teletext:not(:target):active .term:not(:active):not(:focus-within) .fbadge:not(:hover):not(:active){letter-spacing:.68px}"));
ok("no unguarded band letter-spacing rule on the fbadges (the .06em term family stays sovereign)", !/\.era-teletext:(?:hover|active) \.fbadge[^{]*\{[^}]*letter-spacing/.test(css));
ok("rubber clock restated in full with letter-spacing added (pass 863 clock)", css.includes(".era-xp .card .rubber{transition:text-shadow .18s ease,letter-spacing .18s ease}"));
ok("ribbon stamps track out on band hover, worked card held out (pass 863)", css.includes(".era-xp:hover .card:not(:hover) .rubber{letter-spacing:1.15px}"));
ok("ribbon stamps open further at the band press (pass 864)", css.includes(".era-xp:active .card:not(:hover) .rubber{letter-spacing:1.3px}"));
ok("tank hint clock restated in full with letter-spacing added (pass 865 clock)", css.includes(".tank-hint{transition:background .3s ease,border-color .45s ease,color .3s ease,opacity .3s ease,letter-spacing .3s ease}"));
ok("tank hint tracks out on band hover on 797's shape (pass 865)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{letter-spacing:.55px}"));
ok("tank hint opens further at the band press on 798's shape (pass 866)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{letter-spacing:.7px}"));
ok("hero-sub clock restated in full with letter-spacing added (pass 867 clock)", css.includes(".era-gloss .hero-sub{transition:text-shadow .2s ease,letter-spacing .2s ease}"));
ok("hero sub tracks out on band hover on 6609's plain shape (pass 867)", css.includes(".era-gloss:hover .hero-sub{letter-spacing:.4px}"));
ok("hero sub opens further at the band press, stated after the hover rung (pass 868)", css.includes(".era-gloss:active .hero-sub{letter-spacing:.55px}"));
ok("readout rows take the faint bar on band hover on 284's guards (pass 869)", css.includes(".era-source:hover:not(:target) .readout .row:not(:hover){box-shadow:inset 3px 0 0 rgba(255,102,0,.3)}"));
ok("readout rows' bar deepens at the band press (pass 870)", css.includes(".era-source:active:not(:target) .readout .row:not(:hover):not(:active){box-shadow:inset 3px 0 0 rgba(255,102,0,.5)}"));
ok("no non-inset band box-shadow on the readout rows (68's idiom only, no invented block shadow)", !/\.era-source:(?:hover|active)[^{]*\.row[^{]*\{box-shadow:0/.test(css));
ok("start clock restated in full with letter-spacing added (pass 871 clock)", css.includes(".era-xp .xp-start{transition:transform .18s ease,filter .18s ease,box-shadow .18s ease,letter-spacing .18s ease}"));
ok("start word tracks out on band hover, hover rung only (pass 871)", css.includes(".era-xp:hover .xp-start{letter-spacing:.55px}"));
ok("medieval stamp clock restated in full with letter-spacing added (pass 872 clock)", css.includes(".era-medieval .stamp{transition:transform .3s ease,box-shadow .3s ease,text-shadow .18s ease,letter-spacing .18s ease}"));
ok("medieval stamp tracks out on band hover on 748's shape (pass 872)", css.includes(".era-medieval:hover .stamp{letter-spacing:1.15px}"));
ok("medieval stamp opens further at the band press (pass 873)", css.includes(".era-medieval:active .stamp{letter-spacing:1.3px}"));
ok("machines title takes its hover rung under 545's press (pass 874)", css.includes(".era-source:hover:not(:active) .sec-title{letter-spacing:.7px}"));
ok("machines note takes its hover rung under 593's press (pass 875)", css.includes(".era-source:hover:not(:active) .sec-note{letter-spacing:.15px}"));
ok("study title takes its hover rung under 549's press (pass 876)", css.includes(".era-medieval:hover:not(:active) .sec-title{letter-spacing:.75px}"));
ok("study note takes its hover rung under 557's press (pass 877)", css.includes(".era-medieval:hover:not(:active) .sec-note{letter-spacing:.18px}"));
ok("fallout title takes its hover rung under 542's press (pass 878)", css.includes(".era-fallout:hover:not(:active) .sec-title{letter-spacing:.8px}"));
ok("fallout note takes its hover rung under 543's press (pass 879)", css.includes(".era-fallout:hover:not(:active) .sec-note{letter-spacing:.25px}"));
ok("headline widens a step on band hover, hover rung only (pass 880)", css.includes(".era-gloss:hover h1{letter-spacing:1.05px}"));
ok("batch-44 touched clocks die under reduced motion (fbadge, rubber, hint, hero-sub, row, start, stamp, six sec-heads, h1)", rm.includes("body.t-gloss .era-teletext .fbadge,")
  && rm.includes("body.t-gloss .era-xp .card .rubber,")
  && rm.includes(".tank-wrap,.kit-top nav a,.tank-hint,")
  && rm.includes("body.t-gloss .era-gloss .hero-sub,")
  && rm.includes("body.t-gloss .era-source .readout .row,")
  && rm.includes("body.t-gloss .era-xp .xp-start,")
  && rm.includes("body.t-gloss .era-medieval .stamp,")
  && rm.includes("body.t-gloss .era-source .sec-title,")
  && rm.includes("body.t-gloss .era-medieval .sec-title,")
  && rm.includes("body.t-gloss .era-fallout .sec-title,")
  && rm.includes("body.t-gloss .era-source .sec-note,")
  && rm.includes("body.t-gloss .era-medieval .sec-note,")
  && rm.includes("body.t-gloss .era-fallout .sec-note,")
  && rm.includes("body.t-gloss .hero h1,"));

/* ---------- batch 45: terminal label tracking pair (queue head: flat .5px in diag45 from footer ground beside the stepped 701/700 glow ladder; the labels' own family read first — 356 hover phosphor, 574 row-press burn, 638 row-press tracking .85px re-proven — so the band steps sit under 638 on 701's guard shape; the clock at 7348 already carries letter-spacing) + start press rung (871's benched half; the button's own press family censused first — the dip/dim stand in the sheet and own no tracking; the rung stands on the proven band road, stated after 871) + tab tracking pair ('normal' flat in diag45 at every state; 172's clock restated with letter-spacing) + headline press rung (880's benched half; +0.2px priced against the hover rung, stated after 880, the standing .18s clock carries it) + news title hover rung (the one sec-head batch 44's six rungs did not cover; band :not(:active) guard on the batch-42 tie lesson) + scrap h3 tracking pair ('normal' flat in diag45; clock restated) + medieval .btn band tracking pair (under 586's own .9px, button held out) + door .btn band tracking pair (698's guard shape, under the own-hover .14em; clock restated) + source note halo hover rung (546's press-only ladder completed; band :not(:active)) + terminal link tracking pair (under 575's own-press .05em) + xp-task tracking pair (8853/8864's guard shape; clock restated) + scrap copy tracking pair (entry-no excluded, its ladder sovereign; stamps keep theirs by direct rule). Kills: gloss CTA/reroll box-shadow (no honest channel — flat glass text, their family is tracking), fallout door h3 shadow (the chromatic stack is its constant register), brutal slate complete, doors slate complete ---------- */
ok("terminal labels track out on band hover on 701's guard shape, under 638 (pass 881)", css.includes(".era-teletext:hover .term li:not(:hover) b{letter-spacing:.6px}"));
ok("terminal labels open further at the band press, pressed row stood down (pass 882)", css.includes(".era-teletext:active .term li:not(:hover):not(:active) b{letter-spacing:.7px}"));
ok("no band letter-spacing rule on the labels outranks 638's row press (no unguarded :active shape)", !/\.era-teletext:active \.term li b\{letter-spacing/.test(css));
ok("start word opens at the band press (pass 883)", css.includes(".era-xp:active .xp-start{letter-spacing:.7px}"));
ok("pass 883 is stated after 871's hover rung so the press wins the tie", css.indexOf(".era-xp:active .xp-start{letter-spacing:.7px}") > css.indexOf(".era-xp:hover .xp-start{letter-spacing:.55px}"));
ok("tab clock restated in full with letter-spacing added (pass 884 clock)", css.includes(".era-xp .tab{transition:transform .15s ease,filter .15s ease,box-shadow .15s ease,letter-spacing .15s ease}"));
ok("work tabs track out on band hover (pass 884)", css.includes(".era-xp:hover .tab{letter-spacing:.3px}"));
ok("work tabs open further at the band press (pass 885)", css.includes(".era-xp:active .tab{letter-spacing:.45px}"));
ok("pass 885 is stated after 884's hover rung so the press wins the tie", css.indexOf(".era-xp:active .tab{letter-spacing:.45px}") > css.indexOf(".era-xp:hover .tab{letter-spacing:.3px}"));
ok("headline opens further at the band press (pass 886)", css.includes(".era-gloss:active h1{letter-spacing:1.25px}"));
ok("pass 886 is stated after 880's hover rung so the press wins the tie", css.indexOf(".era-gloss:active h1{letter-spacing:1.25px}") > css.indexOf(".era-gloss:hover h1{letter-spacing:1.05px}"));
ok("news title takes its hover rung, band guarded off the press (pass 887)", css.includes(".era-news:hover:not(:active) .sec-title{letter-spacing:.65px}"));
ok("scrap h3 clock restated in full with letter-spacing added (pass 888 clock)", css.includes(".era-medieval .scrap h3{transition:background-size .3s ease,color .3s ease,text-shadow .2s ease,letter-spacing .2s ease}"));
ok("scrap headings track out on band hover (pass 888)", css.includes(".era-medieval:hover .scrap h3{letter-spacing:.3px}"));
ok("scrap headings open further at the band press (pass 889)", css.includes(".era-medieval:active .scrap h3{letter-spacing:.5px}"));
ok("study button tracks out on band hover, button held out for 586 (pass 890)", css.includes(".era-medieval:hover .btn:not(:hover){letter-spacing:.65px}"));
ok("study button opens further at the band press, pressed button stood down (pass 891)", css.includes(".era-medieval:active .btn:not(:hover):not(:active){letter-spacing:.8px}"));
ok("door btn clock restated in full with letter-spacing added (pass 892 clock)", css.includes(".era-fallout .door .btn{transition:box-shadow .2s ease,filter .15s ease,text-shadow .2s ease,letter-spacing .2s ease}"));
ok("door buttons track out on band hover on 698's guard shape (pass 892)", css.includes(".era-fallout:hover .door:not(:hover) .btn{letter-spacing:.4px}"));
ok("door buttons open further at the band press on 699's guard shape (pass 893)", css.includes(".era-fallout:active .door:not(:hover) .btn{letter-spacing:.55px}"));
ok("machines note takes its halo's hover rung, band guarded off 546's press (pass 894)", css.includes(".era-source:hover:not(:active) .sec-note{text-shadow:0 0 5px rgba(255,255,255,.2)}"));
ok("terminal links track out on band hover on 881's guard shape, under 575 (pass 895)", css.includes(".era-teletext:hover .term li:not(:hover) a{letter-spacing:.3px}"));
ok("terminal links open further at the band press, pressed row stood down (pass 896)", css.includes(".era-teletext:active .term li:not(:hover):not(:active) a{letter-spacing:.5px}"));
ok("xp-task clock restated in full with letter-spacing added (pass 897 clock)", css.includes(".era-xp .xp-task{transition:box-shadow .18s ease,filter .18s ease,text-shadow .18s ease,letter-spacing .18s ease}"));
ok("task label tracks out on band hover on 8853's guard shape (pass 897)", css.includes(".era-xp:hover .xp-task:not(:hover){letter-spacing:.25px}"));
ok("task label opens further at the band press on 8864's guard shape (pass 898)", css.includes(".era-xp:active .xp-task:not(:hover){letter-spacing:.4px}"));
ok("scrap copy tracks out on band hover, entry-no excluded (pass 899)", css.includes(".era-medieval:hover .scrap p:not(.entry-no){letter-spacing:.2px}"));
ok("scrap copy opens further at the band press, entry-no excluded (pass 900)", css.includes(".era-medieval:active .scrap p:not(.entry-no){letter-spacing:.35px}"));
ok("no band letter-spacing rule reaches the entry-no through the scrap copy (its ladder stays sovereign)", !/\.era-medieval:(?:hover|active) \.scrap p\{letter-spacing/.test(css));
ok("batch-45 touched clocks die under reduced motion (labels, links, start, tabs, task, h1, news title, scrap h3, medieval btn, door btn, source note, scrap copy)", rm.includes("body.t-gloss .era-teletext .term li b{transition:none!important}")
  && rm.includes("body.t-gloss .era-teletext .term li a{transition:none!important}")
  && rm.includes("body.t-gloss .era-xp .xp-start,")
  && rm.includes("body.t-gloss .era-xp .tab,")
  && rm.includes("body.t-gloss .era-xp .xp-task{transition:none!important}")
  && rm.includes("body.t-gloss .hero h1,")
  && rm.includes("body.t-gloss .era-news .sec-title,")
  && rm.includes("body.t-gloss .era-medieval .scrap h3,")
  && rm.includes("body.t-gloss .era-medieval .btn,")
  && rm.includes("body.t-gloss .era-fallout .door .btn,")
  && rm.includes("body.t-gloss .era-source .sec-note,")
  && rm.includes("body.t-gloss .era-medieval .scrap p,"));

/* ---------- batch 46: screed .big shadow hover rung (queue head; diag46b verified flat at band hover beside 880's stepping tracking, 573's press halo the landing; priced as the halo's midpoint rung, band guarded :not(:active) on the batch-44 tie lesson) + reroll glow pair (the dedicated read: grounding pair flat at every band state, its own hover's white layer at section-header:361's .55 the ceiling; band steps at .28/.42, label guarded out) + btn-green glow pair (same census, href-scoped on 624's idiom) + btn-yellow glow pair (pair symmetry on 626's idiom) + stat src glow pair (pair flat at band states; the sky layer wakes under 6154's own-press burn, stood down by the stat guard) + ghost letterpress pair (cream line flat at every band state in diag46/46b; deepens .65/.8, no clock restate — the computed union already carries text-shadow .2s, diag46d) + fbadge shadow pair (none at every band state in diag46; a slate seat, not a glow; clock restated with text-shadow) + stamp filter pair (none in every state incl. its own, diag46c; clock restated with filter; the rock keeps transform) + tank glass filter pair (the dedicated read: sheen treated 777/778, vignette the window lane's static pane — killed; filter none in every state; clock stated, RM entry added) + news btn-yellow letterpress pair (910's partner in its own warm register) + chosen-tab lift (hover rung only; scoped to .pl-chosen — the unchosen tabs carry no drop to lift, diag46e; the press rung benched to batch 47). Kills: fallout door h3 band text-shadow (the chromatic fringe is constant in every state incl. the door's own — the register; its glow layers are the door family's own ladder, proven diag46), door p band text-shadow (same register), tank glass vignette (owner's static pane), readout row text channels (inheritance into treated name/val), xp art filter (steps — treated) ---------- */
ok("screed headline's halo wakes on band hover, band guarded off 573's press (pass 901)", css.includes(".era-news:hover:not(:active) .screed .big{text-shadow:0 1px 0 rgba(255,255,255,.85),0 0 8px rgba(122,31,31,.2)}"));
ok("reroll glows on band hover under its own .55, label guarded out (pass 902)", css.includes(".era-gloss:hover .cta-row .reroll:not(:hover):not(:focus-visible){text-shadow:0 1px 3px rgba(3,12,26,.65),0 0 16px rgba(3,12,26,.3),0 0 12px rgba(255,255,255,.28)}"));
ok("reroll glows deeper at the band press (pass 903)", css.includes(".era-gloss:active .cta-row .reroll:not(:hover):not(:focus-visible){text-shadow:0 1px 3px rgba(3,12,26,.65),0 0 16px rgba(3,12,26,.3),0 0 16px rgba(255,255,255,.42)}"));
ok("pass 903 is stated after 902's hover rung so the press wins the tie", css.indexOf(".era-gloss:active .cta-row .reroll:not(:hover):not(:focus-visible){text-shadow") > css.indexOf(".era-gloss:hover .cta-row .reroll:not(:hover):not(:focus-visible){text-shadow"));
ok("green call glows on band hover, href-scoped and guarded (pass 904)", css.includes(".era-gloss:hover .cta-row a.btn[href=\"#doors\"]:not(:hover):not(:focus-visible){text-shadow:0 1px 3px rgba(3,12,26,.65),0 0 16px rgba(3,12,26,.3),0 0 12px rgba(255,255,255,.28)}"));
ok("green call glows deeper at the band press (pass 905)", css.includes(".era-gloss:active .cta-row a.btn[href=\"#doors\"]:not(:hover):not(:focus-visible){text-shadow:0 1px 3px rgba(3,12,26,.65),0 0 16px rgba(3,12,26,.3),0 0 16px rgba(255,255,255,.42)}"));
ok("pass 905 is stated after 904's hover rung so the press wins the tie", css.indexOf(".era-gloss:active .cta-row a.btn[href=\"#doors\"]:not(:hover):not(:focus-visible){text-shadow") > css.indexOf(".era-gloss:hover .cta-row a.btn[href=\"#doors\"]:not(:hover):not(:focus-visible){text-shadow"));
ok("yellow call glows on band hover, mailto-scoped and guarded (pass 906)", css.includes(".era-gloss:hover .cta-row a.btn[href^=\"mailto:\"]:not(:hover):not(:focus-visible){text-shadow:0 1px 3px rgba(3,12,26,.65),0 0 16px rgba(3,12,26,.3),0 0 12px rgba(255,255,255,.28)}"));
ok("yellow call glows deeper at the band press (pass 907)", css.includes(".era-gloss:active .cta-row a.btn[href^=\"mailto:\"]:not(:hover):not(:focus-visible){text-shadow:0 1px 3px rgba(3,12,26,.65),0 0 16px rgba(3,12,26,.3),0 0 16px rgba(255,255,255,.42)}"));
ok("pass 907 is stated after 906's hover rung so the press wins the tie", css.indexOf(".era-gloss:active .cta-row a.btn[href^=\"mailto:\"]:not(:hover):not(:focus-visible){text-shadow") > css.indexOf(".era-gloss:hover .cta-row a.btn[href^=\"mailto:\"]:not(:hover):not(:focus-visible){text-shadow"));
ok("no unguarded band text-shadow rule reaches the cta-row buttons (their own .55 stays sovereign)", !/\.era-gloss:(?:hover|active) \.cta-row \.(?:btn|reroll)\{text-shadow/.test(css));
ok("stat source glows in the sky on band hover, stat held out (pass 908)", css.includes(".era-gloss:hover .stats .stat:not(:hover) .src{text-shadow:0 1px 3px rgba(3,12,26,.65),0 0 16px rgba(3,12,26,.3),0 0 8px rgba(140,210,255,.25)}"));
ok("source burns at the band press, pressed stat stood down for 6154 (pass 909)", css.includes(".era-gloss:active .stats .stat:not(:active) .src:not(:hover){text-shadow:0 1px 3px rgba(3,12,26,.65),0 0 16px rgba(3,12,26,.3),0 0 12px rgba(140,210,255,.4)}"));
ok("ghost letterpress deepens on band hover (pass 910)", css.includes(".era-news:hover .screed .btn-ghost:not(:hover){text-shadow:0 1px 0 rgba(255,250,235,.65)}"));
ok("ghost letterpress seats at the band press, worked button stood down (pass 911)", css.includes(".era-news:active .screed .btn-ghost:not(:hover):not(:active){text-shadow:0 1px 0 rgba(255,250,235,.8),0 0 10px rgba(255,250,235,.3)}"));
ok("pass 911 is stated after 910's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed .btn-ghost:not(:hover):not(:active){text-shadow") > css.indexOf(".era-news:hover .screed .btn-ghost:not(:hover){text-shadow"));
ok("fbadge clock restated in full with text-shadow added (pass 912 clock)", css.includes(".era-teletext .fbadge{transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease,letter-spacing .16s ease,text-shadow .16s ease}"));
ok("footer badges ground on band hover (pass 912)", css.includes(".era-teletext:hover .fbadge:not(:hover){text-shadow:0 1px 2px rgba(18,48,63,.35)}"));
ok("badges seat deeper at the band press (pass 913)", css.includes(".era-teletext:active .fbadge:not(:hover):not(:active){text-shadow:0 1px 2px rgba(18,48,63,.5),0 0 8px rgba(140,210,255,.25)}"));
ok("stamp clock restated in full with filter added (pass 914 clock)", css.includes(".era-medieval .stamp{transition:transform .3s ease,box-shadow .3s ease,text-shadow .18s ease,letter-spacing .18s ease,filter .3s ease}"));
ok("stamp ink lifts on band hover, hovered stamp held out (pass 914)", css.includes(".era-medieval:hover .stamp:not(:hover){filter:brightness(1.06)}"));
ok("stamp ink stands lit at the band press, on 914's guard shape (pass 915)", css.includes(".era-medieval:active .stamp:not(:hover){filter:brightness(1.12)}"));
ok("tank glass filter clock stated (pass 916 clock)", css.includes(".era-aero .tank-glass{transition:filter .4s ease}"));
ok("tank glass clears on band hover on 777's guard shape (pass 916)", css.includes(".era-aero:hover:not(:target) .tank-wrap:not(:hover) .tank-glass{filter:brightness(1.05)}"));
ok("tank glass clears further at the band press on 778's guard shape (pass 917)", css.includes(".era-aero:active:not(:target) .tank-wrap:not(:hover) .tank-glass{filter:brightness(1.09)}"));
ok("news yellow letterpress deepens on band hover (pass 918)", css.includes(".era-news:hover .screed .btn-yellow:not(:hover){text-shadow:0 1px 0 rgba(255,250,235,.55),0 0 8px rgba(255,244,214,.3)}"));
ok("news yellow letterpress seats at the band press (pass 919)", css.includes(".era-news:active .screed .btn-yellow:not(:hover):not(:active){text-shadow:0 1px 0 rgba(255,250,235,.65),0 0 12px rgba(255,244,214,.45)}"));
ok("pass 919 is stated after 918's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed .btn-yellow:not(:hover):not(:active){text-shadow") > css.indexOf(".era-news:hover .screed .btn-yellow:not(:hover){text-shadow"));
ok("chosen tab lifts on band hover, scoped to the shadowed tab (pass 920)", css.includes(".era-xp:hover .tab.pl-chosen:not(:hover){box-shadow:0 4px 9px rgba(0,25,70,.42)}"));
ok("no band text-shadow rule reaches the fallout door h3 (the chromatic register stands, batch-46 kill)", !/\.era-fallout:(?:hover|active)[^{]*\.door[^{]*h3\{text-shadow/.test(css));
ok("pass 917 is stated after 916's hover rung so the press wins the tie", css.indexOf(".era-aero:active:not(:target) .tank-wrap:not(:hover) .tank-glass{filter:brightness(1.09)}") > css.indexOf(".era-aero:hover:not(:target) .tank-wrap:not(:hover) .tank-glass{filter:brightness(1.05)}"));
ok("batch-46 touched clocks die under reduced motion (buttons, reroll, src, ghost, yellow, fbadge, stamp, glass, big, tab)", rm.includes("body.t-gloss .btn,body.t-gloss .reroll,")
  && rm.includes("body.t-gloss .era-fallout .door h3,body.t-gloss .era-gloss .stat .src,")
  && rm.includes("body.t-gloss .era-news .screed .btn-ghost,")
  && rm.includes("body.t-gloss .era-teletext .fbadge,")
  && rm.includes("body.t-gloss .era-medieval .stamp,")
  && rm.includes("body.t-gloss .era-aero .tank-glass{transition:none!important}")
  && rm.includes("body.t-gloss .era-news .screed,body.t-gloss .era-news .screed .big,")
  && rm.includes("body.t-gloss .era-news .btn-yellow,body.t-gloss .era-news .btn-ghost,")
  && rm.includes("body.t-gloss .era-xp .tab,"));

/* ---------- batch 47: chosen-tab press seat (queue head, 920's benched half; diag47 held series flat at the press, diag47b's own-press control read the rest drop — the tab's own sink is its background; the rung carries one guard more than 920 so it wins on specificity) + unchosen inset pair (the light is full white — it spreads, not brightens: line verbatim + inner glow, seating at the press; the hovered tab's own drop stood down by guard) + open colour pair (flat #256b1e in diag47; steps toward the own-hover green on 855/856's card guard shape, focus ink guarded out) + open letterpress pair (none at every band state; clock restated with text-shadow) + start spill pair (stack byte-flat in diag47; only the outer layer moves, on 871/883's plain shape) + task inset pair (flat .35; on 8853/8864's guard shape, the family's .07s clock) + xp-name halo pair (navy ground flat; sky halo wakes behind it, card guard shape; 793/794 are the h3 link, a different element) + screed border pair (queue item 5; flat rgb(156,200,228) in diag47, the box owning its ground per batch 43; clock restated with border-color) + stamp border pair (flat #7a1f1f; warms/seats on 748/749's unguarded shape; clock restated) + medieval btn filter pair (none at every band state in diag47b; the glass measures read across, worked button held out, the closed press item untouched) + news note ground hover rung (none at every band state; press rung benched to batch 48 on the 920 discipline; clock restated). Queue item 3 (source .blink band states) closed ALREADY TREATED: 587/588's ladder re-proven on verified engagement by the section-ground method (ground hit the section itself, outside the readout); its colour channel killed — 525 owns the cursor's only colour move. Kills: tank wrap filter/shadow (compounding over 916/917's glass; the frame owns the window's shadow), tank frame border press (batch-44 kill stands), tabs container border (benched to batch 48 with its clock question) ---------- */
ok("chosen tab seats at the band press, one guard more than 920 (pass 921)", css.includes(".era-xp:active .tab.pl-chosen:not(:hover):not(:active){box-shadow:0 2px 5px rgba(0,25,70,.38)}"));
ok("no unguarded band box-shadow rule reaches the chosen tab (its own press keeps the rest drop)", !/\.era-xp:active \.tab\.pl-chosen\{box-shadow/.test(css));
ok("unchosen inset light spreads on band hover, line verbatim (pass 922)", css.includes(".era-xp:hover .tab:not(.pl-chosen):not(:hover){box-shadow:inset 0 1px 0 rgb(255,255,255),inset 0 4px 6px -2px rgba(255,255,255,.55)}"));
ok("unchosen light seats at the band press (pass 923)", css.includes(".era-xp:active .tab:not(.pl-chosen):not(:hover):not(:active){box-shadow:inset 0 1px 0 rgba(255,255,255,.72),inset 0 3px 4px -2px rgba(255,255,255,.35)}"));
ok("pass 923 carries one guard more than 922 so the press wins on specificity", css.indexOf(".era-xp:active .tab:not(.pl-chosen):not(:hover):not(:active){box-shadow") > css.indexOf(".era-xp:hover .tab:not(.pl-chosen):not(:hover){box-shadow"));
ok("open ink deepens on band hover on 855's card guard shape (pass 924)", css.includes(".era-xp:hover .card:not(:hover) .open:not(:focus-visible){color:#20631c}"));
ok("open ink reaches its green at the band press on 856's guard shape (pass 925)", css.includes(".era-xp:active .card:not(:hover):not(:active) .open:not(:focus-visible){color:#1c5417}"));
ok("open clock restated in full with text-shadow added (pass 926 clock)", css.includes(".era-xp .card .open{transition:transform .2s ease,color .15s ease,letter-spacing .18s ease,filter .15s ease,text-shadow .18s ease}"));
ok("open letterpress ground wakes on band hover (pass 926)", css.includes(".era-xp:hover .card:not(:hover) .open:not(:focus-visible){text-shadow:0 1px 0 rgba(255,255,255,.4)}"));
ok("open letterpress firms at the band press (pass 927)", css.includes(".era-xp:active .card:not(:hover):not(:active) .open:not(:focus-visible){text-shadow:0 1px 0 rgba(255,255,255,.6)}"));
ok("start spill widens on band hover, moulding verbatim (pass 928)", css.includes(".era-xp:hover .xp-start{box-shadow:inset 0 1px 1px rgba(255,255,255,.5),inset 0 -8px 12px rgba(0,60,0,.3),3px 0 9px rgba(0,40,0,.45)}"));
ok("start spill tightens at the band press (pass 929)", css.includes(".era-xp:active .xp-start{box-shadow:inset 0 1px 1px rgba(255,255,255,.5),inset 0 -8px 12px rgba(0,60,0,.3),2px 0 5px rgba(0,40,0,.5)}"));
ok("pass 929 is stated after 928's hover rung so the press wins the tie", css.indexOf(".era-xp:active .xp-start{box-shadow") > css.indexOf(".era-xp:hover .xp-start{box-shadow"));
ok("task inset light brightens on band hover on 8853's guard shape (pass 930)", css.includes(".era-xp:hover .xp-task:not(:hover){box-shadow:inset 0 1px 1px rgba(255,255,255,.55)}"));
ok("task light stands at the band press on 8864's guard shape (pass 931)", css.includes(".era-xp:active .xp-task:not(:hover){box-shadow:inset 0 1px 2px rgba(255,255,255,.7)}"));
ok("pass 931 is stated after 930's hover rung so the press wins the tie", css.indexOf(".era-xp:active .xp-task:not(:hover){box-shadow") > css.indexOf(".era-xp:hover .xp-task:not(:hover){box-shadow"));
ok("card name's halo wakes on band hover, navy ground verbatim (pass 932)", css.includes(".era-xp:hover .card:not(:hover) .xp-name{text-shadow:1px 1px 1px rgba(0,16,64,.9),0 0 6px rgba(140,200,255,.35)}"));
ok("name's halo deepens at the band press (pass 933)", css.includes(".era-xp:active .card:not(:hover):not(:active) .xp-name{text-shadow:1px 1px 1px rgba(0,16,64,.9),0 0 9px rgba(140,200,255,.5)}"));
ok("screed clock restated in full with border-color added (pass 934 clock)", css.includes(".era-news .screed{transition:box-shadow .2s ease,transform .2s ease,border-color .2s ease}"));
ok("screed border deepens on band hover (pass 934)", css.includes(".era-news:hover .screed{border-color:#8dbbdb}"));
ok("screed border seats at the band press (pass 935)", css.includes(".era-news:active .screed{border-color:#7aaacf}"));
ok("pass 935 is stated after 934's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed{border-color") > css.indexOf(".era-news:hover .screed{border-color"));
ok("stamp clock restated in full with border-color added (pass 936 clock)", css.includes(".era-medieval .stamp{transition:transform .3s ease,box-shadow .3s ease,text-shadow .18s ease,letter-spacing .18s ease,filter .3s ease,border-color .18s ease}"));
ok("stamp ink ring warms on band hover on 748's shape, !important over pass3:447's lock (pass 936)", css.includes(".era-medieval:hover .stamp{border-color:#922828!important}"));
ok("stamp ring seats at the band press on 749's shape, !important (pass 937)", css.includes(".era-medieval:active .stamp{border-color:#681919!important}"));
ok("pass 937 is stated after 936's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .stamp{border-color") > css.indexOf(".era-medieval:hover .stamp{border-color"));
ok("study button lifts a breath on band hover, worked button held out (pass 938)", css.includes(".era-medieval:hover .btn:not(:hover){filter:brightness(1.05)}"));
ok("button's breath deepens at the band press, pressed button stood down (pass 939)", css.includes(".era-medieval:active .btn:not(:hover):not(:active){filter:brightness(1.09)}"));
ok("news note clock restated in full with text-shadow added (pass 940 clock)", css.includes(".era-news .sec-note{transition:color .15s ease,letter-spacing .18s ease,text-shadow .18s ease}"));
ok("news note takes its letterpress ground on band hover, hover rung only (pass 940)", css.includes(".era-news:hover .sec-note{text-shadow:0 1px 0 rgba(255,255,255,.5)}"));
/* batch 47's negative check ("no band text-shadow press rung on the news note yet") is retired in batch 48: the rung it guarded is pass 941, checked in the batch-48 section below. */
ok("no band filter or shadow rule reaches the tank wrap (916/917 compounding kill)", !/\.era-aero:(?:hover|active)[^{]*\.tank-wrap\{/.test(css));
ok("batch-47 touched clocks die under reduced motion (tabs, open, start, task, name, screed, stamp, medieval btn, news note)", rm.includes("body.t-gloss .era-xp .tab,")
  && rm.includes("body.t-gloss .era-xp .card .open,")
  && rm.includes("body.t-gloss .era-xp .xp-start,")
  && rm.includes("body.t-gloss .era-xp .xp-task{transition:none!important}")
  && rm.includes("body.t-gloss .era-xp .card .xp-name,")
  && rm.includes("body.t-gloss .era-news .screed,body.t-gloss .era-news .screed .big,")
  && rm.includes("body.t-gloss .era-medieval .stamp,")
  && rm.includes("body.t-gloss .era-medieval .btn,")
  && rm.includes("body.t-gloss .era-medieval .sec-title,body.t-gloss .era-news .sec-note,"));

/* ---------- batch 48: news note press rung (queue head, 940's benched half; diag48 held series flat at .5 through the press, ink/tracking stepping as controls; firms to .7 on 940's plain shape) + tabs border pair (flat rgb(143,143,122) in diag48; the box owns its ground per batch 43; the clock question answered — no sheet set a tabs transition, computed all/0s, so the clock is stated carrying border-color + box-shadow) + tabs inset pair (pass3:766's stack flat in every state; the 922/923 idiom read across to the box) + xp-bar filter pair (queue item 3's census: filter none at band states on a non-hovered card, shadow pair stepping as control; the bar's own roads own brightness — card hover 1.09 proven in diag48e, focus-within, :target — so the band road takes saturate on the brutal measures, all three sovereign roads guarded out; clock restated with filter) + card border pair (flat at band states and at the card's own hover/press in diag48e's scanned control; !important over pass3:736's lock on the 323 precedent; clock restated with border-color; no skin owns a card border) + row wash press rung (284's .025 flat through diag48's held press; deepens to .04 on 284's shape plus one guard; 194's own .05 sovereign by the hover guard, diag48e) + pip-device border pair (flat rgb(58,95,58) in diag48; the device owns its ground; clock restated with border-color; :target owns shadow only) + scrap filter pair (none at band states and at its own hover/press in diag48e's corrected-point control; no scrap child owns a filter family; clock restated with filter) + medieval btn ground pair (text-shadow none at band states; the hovered button's own amber glow guarded out, diag48e; the closed .btn press item untouched) + btn-yellow saturate pair (filter none at band states; its own hover owns brightness 1.05, diag48e, so the band road takes saturate, hovered button guarded out; clock restated with filter) + pane-title filter pair (none at band states; a leaf heading, nothing compounds; clock restated with filter). Kills: qv filter (381/382/383 own it — brightness 1.05/.96 proven alive in diag48e; diag48b's none read was the smooth-scroll stale-point artifact, mechanism diagnosed in diag48d), card .line filter/shadow (batch 43's rectangle judgment stands), readout filter (whole-surface lift washes the phosphor register; the console answers through its rows and cursor), pip-device filter (compounding over the device's treated children — the XP-flag doctrine), tank frame border press (re-proven flat by design in diag48: 750's hover value holds through the press while the catch-light steps — batch 44's kill stands), brutal cell background (white in every state; its saturate/wash families are the answer), teletext term filter/opacity (compounding over the terminal's treated children), stamp opacity (a fading stamp is the wrong register). Method note: diag48b/48c's own-state reads were invalidated by the smooth-scroll stale-point mechanism (points read mid-flight at page-depth coordinates, hover never engaged); diag48e's instant-scroll + rect-stability method supersedes them and is standing method from this batch. ---------- */
ok("news note ground firms at the band press (pass 941)", css.includes(".era-news:active .sec-note{text-shadow:0 1px 0 rgba(255,255,255,.7)}"));
ok("pass 941 is stated after 940's hover rung so the press wins the tie", css.indexOf(".era-news:active .sec-note{text-shadow") > css.indexOf(".era-news:hover .sec-note{text-shadow"));
ok("tabs clock stated carrying border-color and box-shadow (pass 942 clock)", css.includes(".era-xp .tabs{transition:border-color .2s ease,box-shadow .2s ease}"));
ok("tabs border brightens on band hover (pass 942)", css.includes(".era-xp:hover .tabs{border-color:#a3a38b}"));
ok("tabs border seats at the band press (pass 943)", css.includes(".era-xp:active .tabs{border-color:#74745e}"));
ok("pass 943 is stated after 942's hover rung so the press wins the tie", css.indexOf(".era-xp:active .tabs{border-color") > css.indexOf(".era-xp:hover .tabs{border-color"));
ok("tabs etched light spreads on band hover, stack in full (pass 944)", css.includes(".era-xp:hover .tabs{box-shadow:inset 0 0 0 1px rgba(255,255,255,.7),inset 0 1px 0 rgba(255,255,255,.55)}"));
ok("tabs etched light seats at the band press (pass 945)", css.includes(".era-xp:active .tabs{box-shadow:inset 0 0 0 1px rgba(255,255,255,.45),inset 0 1px 0 rgba(255,255,255,.3)}"));
ok("xp-bar clock restated in full with filter added (pass 946 clock)", css.includes(".era-xp .card .xp-bar{transition:box-shadow .18s ease,filter .18s ease}"));
ok("title bars saturate on band hover, sovereign roads guarded out (pass 946)", css.includes(".era-xp:not(:target):hover .card:not(:hover):not(:focus-within) .xp-bar{filter:saturate(1.15)}"));
ok("bars' colour deepens at the band press (pass 947)", css.includes(".era-xp:not(:target):active .card:not(:hover):not(:active):not(:focus-within) .xp-bar{filter:saturate(1.3)}"));
ok("pass 947 carries one guard more than 946 (the card's :not(:active))", css.includes(".era-xp:not(:target):active .card:not(:hover):not(:active):not(:focus-within) .xp-bar") && !css.includes(".era-xp:not(:target):hover .card:not(:hover):not(:active)"));
ok("card clock restated in full with border-color added (pass 948 clock)", css.includes(".era-xp .card{transition:box-shadow .18s ease,border-color .18s ease}"));
ok("card frames brighten on band hover, !important over pass3:736's lock (pass 948)", css.includes(".era-xp:hover .card:not(:hover){border-color:#265cff!important}"));
ok("frames seat at the band press, !important (pass 949)", css.includes(".era-xp:active .card:not(:hover):not(:active){border-color:#0626b8!important}"));
ok("row wash deepens at the band press on 284's shape plus one guard (pass 950)", css.includes(".era-source:active:not(:target) .readout .row:not(:hover):not(:active){background:rgba(255,102,0,.04)}"));
ok("no band background rule reaches the hovered row (194's own wash sovereign)", !/\.era-source:(?:hover|active)[^{]*\.row:hover\)\{background/.test(css));
ok("pip-device clock restated in full with border-color added (pass 951 clock)", css.includes(".era-fallout .pip-device{transition:box-shadow .25s ease,border-color .25s ease}"));
ok("device bezel brightens on band hover (pass 951)", css.includes(".era-fallout:hover .pip-device{border-color:#568056}"));
ok("bezel seats at the band press (pass 952)", css.includes(".era-fallout:active .pip-device{border-color:#2b4a2b}"));
ok("pass 952 is stated after 951's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device{border-color") > css.indexOf(".era-fallout:hover .pip-device{border-color"));
ok("scrap clock restated in full with filter added (pass 953 clock)", css.includes(".era-medieval .scrap{transition:transform .3s ease,box-shadow .3s ease,filter .3s ease}"));
ok("scraps lift a breath on band hover, hovered scrap stood down (pass 953)", css.includes(".era-medieval:hover .scrap:not(:hover){filter:brightness(1.05)}"));
ok("scraps' breath deepens at the band press (pass 954)", css.includes(".era-medieval:active .scrap:not(:hover):not(:active){filter:brightness(1.08)}"));
ok("study button takes a cream ground on band hover, its own glow guarded out (pass 955)", css.includes(".era-medieval:hover .btn:not(:hover){text-shadow:0 1px 0 rgba(255,244,214,.4)}"));
ok("button's ground firms at the band press (pass 956)", css.includes(".era-medieval:active .btn:not(:hover):not(:active){text-shadow:0 1px 0 rgba(255,244,214,.6)}"));
ok("btn-yellow clock restated in full with filter added (pass 957 clock)", css.includes(".era-news .btn-yellow{transition:transform .16s ease,box-shadow .16s ease,text-shadow .2s ease,letter-spacing .18s ease,filter .16s ease}"));
ok("yellow button saturates on band hover, hovered button stood down (pass 957)", css.includes(".era-news:hover .btn-yellow:not(:hover){filter:saturate(1.15)}"));
ok("yellow deepens at the band press (pass 958)", css.includes(".era-news:active .btn-yellow:not(:hover):not(:active){filter:saturate(1.3)}"));
ok("pane-title clock restated in full with filter added (pass 959 clock)", css.includes(".era-fallout .pip-pane-title{transition:color .15s ease,text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease}"));
ok("pane title lifts a breath on band hover (pass 959)", css.includes(".era-fallout:hover .pip-pane-title{filter:brightness(1.06)}"));
ok("title's breath deepens at the band press (pass 960)", css.includes(".era-fallout:active .pip-pane-title{filter:brightness(1.1)}"));
ok("pass 960 is stated after 959's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-pane-title{filter") > css.indexOf(".era-fallout:hover .pip-pane-title{filter"));
ok("no band filter rule reaches the qv (381/382 own its filter)", !/\.era-xp:(?:hover|active)[^{]*\.qv\{[^}]*filter/.test(css));
ok("no filter rule reaches the pip-device (compounding kill)", !/\.pip-device\{[^}]*filter/.test(css));
ok("batch-48 touched clocks die under reduced motion (tabs, xp-bar, card, device, scrap, medieval btn, btn-yellow, pane title, news note, readout row)", rm.includes("body.t-gloss .era-xp .tabs{transition:none!important}")
  && rm.includes("body.t-gloss .era-xp .card .xp-bar{transition:none!important}")
  && rm.includes("body.t-gloss .era-xp .card,")
  && rm.includes("body.t-gloss .era-fallout .pip-device{transition:none!important}")
  && rm.includes("body.t-gloss .era-medieval .scrap,")
  && rm.includes("body.t-gloss .era-medieval .btn,")
  && rm.includes("body.t-gloss .era-news .btn-yellow,")
  && rm.includes("body.t-gloss .era-fallout .pip-pane-title,")
  && rm.includes("body.t-gloss .era-medieval .sec-title,body.t-gloss .era-news .sec-note,")
  && rm.includes("body.t-gloss .era-source .readout .row,"));

/* ---------- batch 49: btn-ghost saturate pair (queue head: filter none at band states in diag49; its own states own brightness — hover 1.04 via pass 46's screed .btn road, press brightness(.95) saturate(.9) via the .btn:active road at css:400, both read with the instant-scroll method — so the band road takes saturate on 957/958's shape, guards standing both own roads down; the winning clock at 7389 already carries filter, no restate) + stat filter pair (queue item 2's judgment: the batch-34 no-pass judged the strip; the individual pill owns its ground, no child owns a filter family, diag49b's centre-point read held none at its own hover and press; clock restated with filter) + news sec-title filter pair (queue item 4: leaf heading, the pane title's posture at 959, priced against the h1 hesitation — the hero headline's wash stays killed; clock restated with filter) + medieval sec-title pair (leaf; alive-flick owns its opacity, a separate channel) + fallout sec-note pair + teletext prompt pair + tank hint pair (clock restated on its plain shape) + fbadge pair (diag49b own hover none; its press unlatched, stand-down by construction as at 958) + reroll saturate pair (diag49b: own hover and press both none — channel unowned; clock restated with filter) + source sec-title pair (diag49b, ground found with the readout exclusion lifted). Kills: fallout door filter (dedicated re-read: filter none across the whole alive-glow opacity cycle, opacity swinging .55–.99 as the control; its own hover owns brightness(1.15) at pass3:845 and its .btn child owns a filter family — compounding, the pip-device doctrine), screed filter (compounding over its buttons' filter families), xp tray filter (its start/task children own band filter pairs), doors door filter (its .no child owns filter), pip-entry filter (its cta .btn owns a filter family), entry-no filter (compounds under 953's scrap breath), cell span filter (compounds under the cell's own saturate pair), hero h1 filter (the hesitation stands: a wash over the treated, animated headline), readout blink filter (its blink is its life; a wash is the wrong register). ---------- */
ok("ghost ink saturates on band hover, hovered ghost stood down (pass 961)", css.includes(".era-news:hover .btn-ghost:not(:hover){filter:saturate(1.15)}"));
ok("ghost ink deepens at the band press (pass 962)", css.includes(".era-news:active .btn-ghost:not(:hover):not(:active){filter:saturate(1.3)}"));
ok("pass 962 carries one guard more than 961 (the button's :not(:active))", css.includes(".era-news:active .btn-ghost:not(:hover):not(:active){filter") && !css.includes(".era-news:hover .btn-ghost:not(:hover):not(:active)"));
ok("btn-ghost clock already carries filter, no restate needed (pass 961 clock, standing at 7389)", css.includes(".era-news .screed .btn-ghost{transition:transform .16s ease,box-shadow .16s ease,filter .16s ease,background .18s ease,border-color .18s ease,color .18s ease,text-shadow .2s ease,letter-spacing .18s ease}"));
ok("stat clock restated in full with filter added (pass 963 clock)", css.includes(".era-gloss .stat{transition:transform .16s ease,box-shadow .16s ease,filter .16s ease}"));
ok("stat pills lift a breath on band hover, hovered pill stood down (pass 963)", css.includes(".era-gloss:hover .stat:not(:hover){filter:brightness(1.05)}"));
ok("pills' breath deepens at the band press (pass 964)", css.includes(".era-gloss:active .stat:not(:hover):not(:active){filter:brightness(1.08)}"));
ok("news sec-title clock restated in full with filter added (pass 965 clock)", css.includes(".era-news .sec-title{transition:color .18s ease,letter-spacing .2s ease,text-shadow .18s ease,filter .18s ease}"));
ok("news headline lifts a breath on band hover (pass 965)", css.includes(".era-news:hover .sec-title{filter:brightness(1.06)}"));
ok("headline's breath deepens at the band press (pass 966)", css.includes(".era-news:active .sec-title{filter:brightness(1.1)}"));
ok("pass 966 is stated after 965's hover rung so the press wins the tie", css.indexOf(".era-news:active .sec-title{filter") > css.indexOf(".era-news:hover .sec-title{filter"));
ok("medieval sec-title clock restated in full with filter added (pass 967 clock)", css.includes(".era-medieval .sec-title{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease}"));
ok("study headline lifts a breath on band hover (pass 967)", css.includes(".era-medieval:hover .sec-title{filter:brightness(1.06)}"));
ok("study headline's breath deepens at the band press (pass 968)", css.includes(".era-medieval:active .sec-title{filter:brightness(1.1)}"));
ok("fallout sec-note clock restated in full with filter added (pass 969 clock)", css.includes(".era-fallout .sec-note{transition:color .18s ease,text-shadow .2s ease,letter-spacing .2s ease,filter .2s ease}"));
ok("fallout note lifts a breath on band hover (pass 969)", css.includes(".era-fallout:hover .sec-note{filter:brightness(1.06)}"));
ok("fallout note's breath deepens at the band press (pass 970)", css.includes(".era-fallout:active .sec-note{filter:brightness(1.1)}"));
ok("prompt clock restated in full with filter added (pass 971 clock)", css.includes(".era-teletext .prompt{transition:text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease}"));
ok("teletext prompt lifts a breath on band hover (pass 971)", css.includes(".era-teletext:hover .prompt{filter:brightness(1.06)}"));
ok("prompt's breath deepens at the band press (pass 972)", css.includes(".era-teletext:active .prompt{filter:brightness(1.1)}"));
ok("tank-hint clock restated in full with filter added on its plain shape (pass 973 clock)", css.includes(".tank-hint{transition:background .3s ease,border-color .45s ease,color .3s ease,opacity .3s ease,letter-spacing .3s ease,filter .3s ease}"));
ok("tank hint lifts a breath on band hover (pass 973)", css.includes(".era-aero:hover .tank-hint{filter:brightness(1.06)}"));
ok("hint's breath deepens at the band press (pass 974)", css.includes(".era-aero:active .tank-hint{filter:brightness(1.1)}"));
ok("fbadge clock restated in full with filter added (pass 975 clock)", css.includes(".era-teletext .fbadge{transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease,letter-spacing .16s ease,text-shadow .16s ease,filter .16s ease}"));
ok("foot badges lift a breath on band hover, hovered badge stood down (pass 975)", css.includes(".era-teletext:hover .fbadge:not(:hover){filter:brightness(1.06)}"));
ok("badges' breath deepens at the band press (pass 976)", css.includes(".era-teletext:active .fbadge:not(:hover):not(:active){filter:brightness(1.1)}"));
ok("reroll clock restated in full with filter added (pass 977 clock)", css.includes(".era-gloss .cta-row .reroll{transition:transform .16s ease,box-shadow .16s ease,text-shadow .18s ease,letter-spacing .18s ease,filter .16s ease}"));
ok("RE-ROLL saturates on band hover, hovered button stood down (pass 977)", css.includes(".era-gloss:hover .reroll:not(:hover){filter:saturate(1.15)}"));
ok("RE-ROLL's colour deepens at the band press (pass 978)", css.includes(".era-gloss:active .reroll:not(:hover):not(:active){filter:saturate(1.3)}"));
ok("source sec-title clock restated in full with filter added (pass 979 clock)", css.includes(".era-source .sec-title{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease}"));
ok("console headline lifts a breath on band hover (pass 979)", css.includes(".era-source:hover .sec-title{filter:brightness(1.06)}"));
ok("console headline's breath deepens at the band press (pass 980)", css.includes(".era-source:active .sec-title{filter:brightness(1.1)}"));
ok("pass 980 is stated after 979's hover rung so the press wins the tie", css.indexOf(".era-source:active .sec-title{filter") > css.indexOf(".era-source:hover .sec-title{filter"));
ok("no band filter rule reaches the fallout door (own hover + child compounding kill)", !/\.era-fallout:(?:hover|active)[^{]*\.door\{[^}]*filter/.test(css));
ok("no band filter rule reaches the screed (compounding kill)", !/\.era-news:(?:hover|active)[^{]*\.screed\{[^}]*filter/.test(css));
ok("no band filter rule reaches the xp tray (children own the channel)", !/\.era-xp:(?:hover|active)[^{]*\.xp-tray\{[^}]*filter/.test(css));
ok("no band filter rule reaches the pip-entry (its cta button owns a filter family)", !/\.era-fallout:(?:hover|active)[^{]*\.pip-entry\{[^}]*filter/.test(css));
ok("batch-49 touched clocks die under reduced motion (btn-ghost, stat, news title, medieval title, fallout note, prompt, tank hint, fbadge, reroll, source title)", rm.includes("body.t-gloss .era-news .btn-yellow,body.t-gloss .era-news .btn-ghost,")
  && rm.includes("body.t-gloss .era-gloss .stat,")
  && rm.includes("body.t-gloss .era-news .sec-title,body.t-gloss .era-xp .card .line{transition:none!important}")
  && rm.includes("body.t-gloss .era-medieval .sec-title,body.t-gloss .era-news .sec-note,")
  && rm.includes("body.t-gloss .era-fallout .sec-title,body.t-gloss .era-fallout .sec-note,")
  && rm.includes("body.t-gloss .era-teletext .prompt,")
  && rm.includes(".tank-wrap,.kit-top nav a,.tank-hint,")
  && rm.includes("body.t-gloss .era-teletext .fbadge,")
  && rm.includes("body.t-gloss .btn,body.t-gloss .reroll,")
  && rm.includes("body.t-gloss .era-source .sec-title,body.t-gloss .era-xp .sec-title,"));

/* ---------- batch 50: source sec-note filter pair (queue head: flat in diag49b with the readout exclusion lifted and re-confirmed flat in diag50; priced against the readout wash kill — a leaf line outside the readout is the pane title's posture; clock restated with filter) + gloss kicker filter pair (queue item 2: flat in diag49 + diag50 while colour/tracking/glow stepped; its ::after cursor is its only child surface and owns no filter family; clock restated with filter) + pip-entry box-shadow pair (queue item 4: shadow none at band states in diag49 + diag50 with the ITEMS pane opened by click() and aria-selected witnessed; the filter channel is its cta child's, killed in batch 49, shadow is a separate question and the row owns its ground; the winning clock at 7329 already carries box-shadow, no restate; its own hover/press own background, a different channel, so no guard) + entry-no box-shadow pair (queue item 5: shadow is not the filter channel batch 49 killed; the tab is a physical chip with surface and border, a box that owns its ground; clock restated with box-shadow) + doors door border press rung (queue item 6, doors half: border read in depth — 2px outset, every side white at rest, hover and held press, so no brighten rung exists; the press-only seat steps the bezel colour down to the face silver with an !important step over pass3's !important lock; clock restated with border-color) + taskbar lit-edge press rung (queue item 6, tray half RETARGETED: diag50 read the tray's four sides in depth — border-top style none, width 0, the white colour a phantom channel; its one painted border is the left hairline at rgba(0,30,90,.5), not white-max; the white-max edge lives on the taskbar's inset box-shadow at pass3:781, flat at band states, so the press seat lands there; new clock stated, taskbar joins the RM kill list this batch) + news sec-note pair + medieval sec-note pair + xp sec-title pair + xp sec-note pair (bench, diag50: all flat, leaf lines/headings on the 959 posture, clocks restated with filter) + fallout sec-title pair (bench, diag50b: flat; alive-crt animates its opacity, a separate channel, on the 967 precedent; clock restated with filter). Kills: hero-sub filter (queue item 3, priced out: a multi-line text BLOCK, not a leaf line — text blocks take grounds, and its band gesture is already owned by its stepping text-shadow pair, diag50 controls; a brightness wash over the hero's text stack is the h1 hesitation's shape), xp tray border press rung (no border is painted on the tray's top — style none, width 0; the queue's white read was a phantom channel), tank-glass border pair (bench candidate killed on diag50's depth read: border width 0px, style none on every side — the rgb(18,48,63) colour is the same phantom; the band's border family belongs to the tank-frame, whose border press rung is queued for batch 51). ---------- */
ok("source sec-note clock restated in full with filter added (pass 981 clock)", css.includes(".era-source .sec-note{transition:color .15s ease,text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease}"));
ok("source note lifts a breath on band hover (pass 981)", css.includes(".era-source:hover .sec-note{filter:brightness(1.06)}"));
ok("source note's breath deepens at the band press (pass 982)", css.includes(".era-source:active .sec-note{filter:brightness(1.1)}"));
ok("pass 982 is stated after 981's hover rung so the press wins the tie", css.indexOf(".era-source:active .sec-note{filter") > css.indexOf(".era-source:hover .sec-note{filter"));
ok("kicker clock restated in full with filter added (pass 983 clock)", css.includes(".era-gloss .kicker{transition:color .18s ease,text-shadow .2s ease,letter-spacing .22s ease,filter .2s ease}"));
ok("gloss kicker lifts a breath on band hover (pass 983)", css.includes(".era-gloss:hover .kicker{filter:brightness(1.06)}"));
ok("kicker's breath deepens at the band press (pass 984)", css.includes(".era-gloss:active .kicker{filter:brightness(1.1)}"));
ok("pip-entry clock already carries box-shadow, no restate needed (pass 985 clock, standing at 7329)", css.includes(".era-fallout .pip-entry{transition:background-color .15s ease,box-shadow .2s ease}"));
ok("pip entries gain phosphor depth on band hover (pass 985)", css.includes(".era-fallout:hover .pip-entry{box-shadow:inset 0 0 16px rgba(125,255,138,.08)}"));
ok("entries' bloom deepens at the band press (pass 986)", css.includes(".era-fallout:active .pip-entry{box-shadow:inset 0 0 16px rgba(125,255,138,.14)}"));
ok("entry-no clock restated on the winning scrap-p shape with box-shadow added (pass 987 clock: the tab is a scrap paragraph, and the scrap-p clock at css:7098 outranks every .entry-no clock 0,3,2 over 0,3,1 — CDP matched styles in the batch-50 probe; the first writing on the plain .entry-no shape was a dead writing the static harness passed and the computed read caught)", css.includes(".era-medieval .scrap p.entry-no{transition:color .15s ease,text-shadow .2s ease,letter-spacing .18s ease,box-shadow .2s ease}"));
ok("entry tabs cast a paper shadow on band hover (pass 987)", css.includes(".era-medieval:hover .entry-no{box-shadow:0 2px 6px rgba(59,36,18,.28)}"));
ok("tabs' shadow deepens at the band press (pass 988)", css.includes(".era-medieval:active .entry-no{box-shadow:0 3px 9px rgba(59,36,18,.38)}"));
ok("doors door clock restated in full with border-color added (pass 989 clock)", css.includes(".era-doors .door{transition:box-shadow .2s ease,transform .12s ease,border-color .2s ease}"));
ok("doors' bezels sink at the band press, !important over the pass3 lock (pass 989)", css.includes(".era-doors:active .door{border-color:#c0c0c0!important}"));
ok("no border rung fires on doors hover (white-max: press-only seat, pass 989)", !/\.era-doors:hover[^{]*\.door\{[^}]*border-color/.test(css));
ok("taskbar clock stated for the lit-edge rung (pass 990 clock)", css.includes(".era-xp .xp-taskbar{transition:box-shadow .25s ease}"));
ok("taskbar's lit edge flattens at the band press (pass 990)", css.includes(".era-xp:active .xp-taskbar{box-shadow:inset 0 1px 1px rgba(255,255,255,.1)}"));
ok("no full-border rule reaches the xp tray (phantom-channel kill, queue item 6 tray half, SCOPE SETTLED batch 67: the kill covers the phantom full border — top/right/bottom read 0px none on probe67's per-side construction read, the diag49 white shorthand read; the tray's left divider rule is a real painted channel at pass3.css:800, 1px solid rgba(0,30,90,.5), priced as passes 1333/1334 on the batch-66 per-side lesson; this narrowing preserves the kill's intent — the phantom sides stay untouched)", !/\.xp-tray(?::not\([^)]*\))*(?::[a-z-]+)?\{[^}]*(border:|border-color:|border-top-color|border-right-color|border-bottom-color)/.test(css));
ok("news sec-note clock restated in full with filter added (pass 991 clock)", css.includes(".era-news .sec-note{transition:color .15s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease}"));
ok("news note lifts a breath on band hover (pass 991)", css.includes(".era-news:hover .sec-note{filter:brightness(1.06)}"));
ok("news note's breath deepens at the band press (pass 992)", css.includes(".era-news:active .sec-note{filter:brightness(1.1)}"));
ok("medieval sec-note clock restated in full with filter added (pass 993 clock)", css.includes(".era-medieval .sec-note{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease}"));
ok("study note lifts a breath on band hover (pass 993)", css.includes(".era-medieval:hover .sec-note{filter:brightness(1.06)}"));
ok("study note's breath deepens at the band press (pass 994)", css.includes(".era-medieval:active .sec-note{filter:brightness(1.1)}"));
ok("xp sec-title clock restated in full with filter added (pass 995 clock)", css.includes(".era-xp .sec-title{transition:letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease}"));
ok("work headline lifts a breath on band hover (pass 995)", css.includes(".era-xp:hover .sec-title{filter:brightness(1.06)}"));
ok("work headline's breath deepens at the band press (pass 996)", css.includes(".era-xp:active .sec-title{filter:brightness(1.1)}"));
ok("xp sec-note clock restated in full with filter added (pass 997 clock)", css.includes(".era-xp .sec-note{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease}"));
ok("work note lifts a breath on band hover (pass 997)", css.includes(".era-xp:hover .sec-note{filter:brightness(1.06)}"));
ok("work note's breath deepens at the band press (pass 998)", css.includes(".era-xp:active .sec-note{filter:brightness(1.1)}"));
ok("fallout sec-title clock restated in full with filter added (pass 999 clock)", css.includes(".era-fallout .sec-title{transition:text-shadow .2s ease,letter-spacing .22s ease,filter .2s ease}"));
ok("fallout headline lifts a breath on band hover (pass 999)", css.includes(".era-fallout:hover .sec-title{filter:brightness(1.06)}"));
ok("fallout headline's breath deepens at the band press (pass 1000)", css.includes(".era-fallout:active .sec-title{filter:brightness(1.1)}"));
ok("pass 1000 is stated after 999's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .sec-title{filter") > css.indexOf(".era-fallout:hover .sec-title{filter"));
ok("no band filter rule reaches the hero-sub (text-block kill, queue item 3)", !/\.era-gloss:(?:hover|active)[^{]*\.hero-sub\{[^}]*filter/.test(css));
ok("no border rule reaches the tank-glass (phantom-channel kill)", !/\.tank-glass\{[^}]*border/.test(css));
ok("batch-50 touched clocks die under reduced motion (source note, kicker, pip-entry, entry-no, doors door, news note, medieval note, xp title, xp note, fallout title, taskbar)", rm.includes("body.t-gloss .era-source .sec-note,")
  && rm.includes("body.t-gloss .era-gloss .kicker,body.t-gloss .era-source .readout .blink,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry,")
  && rm.includes("body.t-gloss .era-medieval .entry-no,")
  && rm.includes("body.t-gloss .era-doors .door,body.t-gloss .era-medieval .scrap,")
  && rm.includes("body.t-gloss .era-medieval .sec-title,body.t-gloss .era-news .sec-note,")
  && rm.includes("body.t-gloss .era-medieval .sec-note,body.t-gloss .era-xp .sec-note,")
  && rm.includes("body.t-gloss .era-source .sec-title,body.t-gloss .era-xp .sec-title,")
  && rm.includes("body.t-gloss .era-fallout .sec-title,body.t-gloss .era-fallout .sec-note,")
  && rm.includes("body.t-gloss .era-xp .xp-taskbar,body.t-gloss .era-xp .xp-task{transition:none!important}"));

ok("sb-cell clock restated on the shared cell shape with filter added (pass 1001 clock)", css.includes(".era-fallout .pip-sb-cell{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease}"));
ok("statusbar cells lift a breath on band hover (pass 1001)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-cell{filter:brightness(1.06)}"));
ok("statusbar cells' breath deepens at the band press (pass 1002)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-cell{filter:brightness(1.1)}"));
ok("pass 1002 is stated after 1001's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-cell{filter") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-cell{filter"));
ok("val clock restated in full with filter added (pass 1003 clock)", css.includes(".era-source .readout .val{transition:color .2s ease,text-shadow .2s ease,letter-spacing .18s ease,filter .2s ease}"));
ok("readout values lift a breath on band hover (pass 1003)", css.includes(".era-source:hover .readout .val{filter:brightness(1.06)}"));
ok("readout values' breath deepens at the band press (pass 1004)", css.includes(".era-source:active .readout .val{filter:brightness(1.1)}"));
ok("big clock restated in full with filter added (pass 1005 clock)", css.includes(".era-news .screed .big{transition:color .25s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease}"));
ok("big line lifts a breath on band hover (pass 1005)", css.includes(".era-news:hover .screed .big{filter:brightness(1.06)}"));
ok("big line's breath deepens at the band press (pass 1006)", css.includes(".era-news:active .screed .big{filter:brightness(1.1)}"));
ok("entry-head clock restated in full with filter added (pass 1007 clock)", css.includes(".era-fallout .pip-entry-head{transition:text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease}"));
ok("entry heads lift a breath on band hover (pass 1007)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-head{filter:brightness(1.06)}"));
ok("entry heads' breath deepens at the band press (pass 1008)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-head{filter:brightness(1.1)}"));
ok("readout-no clock restated in full with filter added (pass 1009 clock)", css.includes(".era-fallout .pip-readout-no{transition:text-shadow .15s ease,filter .15s ease}"));
ok("readout number lifts a breath on band hover (pass 1009)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-no{filter:brightness(1.06)}"));
ok("readout number's breath deepens at the band press (pass 1010)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-no{filter:brightness(1.1)}"));
ok("readout-name clock restated in full with filter added (pass 1011 clock)", css.includes(".era-fallout .pip-readout-name{transition:letter-spacing .15s ease,filter .15s ease}"));
ok("readout name lifts a breath on band hover (pass 1011)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-name{filter:brightness(1.06)}"));
ok("readout name's breath deepens at the band press (pass 1012)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-name{filter:brightness(1.1)}"));
ok("badges cast their shadow on band hover, hovered card held out (pass 1013)", css.includes(".era-xp:hover .card:not(:hover) .badge{box-shadow:0 3px 7px rgba(0,16,64,.3)}"));
ok("badges' shadow deepens at the band press (pass 1014)", css.includes(".era-xp:active .card:not(:hover):not(:active) .badge{box-shadow:0 4px 9px rgba(0,16,64,.42)}"));
ok("pass 1014 is stated after 1013's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .badge{box-shadow") > css.indexOf(".era-xp:hover .card:not(:hover) .badge{box-shadow"));
ok("start clock restated on the winning :not(:active) shape with text-shadow added (pass 1015 clock, CDP-named winner)", css.includes(".era-xp .xp-start:not(:active){transition:transform .18s ease,filter .5s ease,box-shadow .3s ease,text-shadow .3s ease}"));
ok("start clock restated on the plain shape with text-shadow added (pass 1015 clock, press-state shape)", css.includes(".era-xp .xp-start{transition:transform .18s ease,filter .18s ease,box-shadow .18s ease,letter-spacing .18s ease,text-shadow .18s ease}"));
ok("start label's shadow deepens on band hover (pass 1015)", css.includes(".era-xp:hover .xp-start{text-shadow:1px 1px 3px rgba(0,40,0,.85)}"));
ok("start label's shadow deepens further at the band press (pass 1016)", css.includes(".era-xp:active .xp-start{text-shadow:1px 1px 4px rgba(0,30,0,.95)}"));
ok("entry-no clock restated in full with filter added (pass 1017 clock)", css.includes(".era-fallout .pip-entry-no{transition:text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease}"));
ok("entry numbers lift a breath on band hover (pass 1017)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-no{filter:brightness(1.06)}"));
ok("entry numbers' breath deepens at the band press (pass 1018)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-no{filter:brightness(1.1)}"));
ok("art clock stated for the artwork link (pass 1019 clock)", css.includes(".era-xp .card .art{transition:filter .18s ease}"));
ok("card artwork lifts a breath on band hover, hovered card held out (pass 1019)", css.includes(".era-xp:hover .card:not(:hover) .art{filter:brightness(1.05)}"));
ok("artwork's breath deepens at the band press (pass 1020)", css.includes(".era-xp:active .card:not(:hover):not(:active) .art{filter:brightness(1.09)}"));
ok("no border press rung reaches the tank-frame (batch-44/48 kill stands, diag51 re-proof)", !/\.era-aero:active[^{]*\.tank-frame\{[^}]*border-color:/.test(css));
ok("batch-51 touched clocks die under reduced motion (sb cells by their named entries, val, big, entry head/no, readout no/name, badge, xp-start, art by its new entry)", rm.includes("body.t-gloss .era-fallout .pip-sb-name,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-count,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-clock,")
  && rm.includes("body.t-gloss .era-source .readout .val,")
  && rm.includes("body.t-gloss .era-news .screed .big,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry-head,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry-no,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-no,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-name,")
  && rm.includes("body.t-gloss .era-xp .card .idx,body.t-gloss .era-xp .card .badge,")
  && rm.includes("body.t-gloss .era-xp .xp-start,")
  && rm.includes("body.t-gloss .era-xp .card .art,"));

ok("row-no clock restated in full with filter added (pass 1021 clock)", css.includes(".era-fallout .pip-row-no{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease}"));
ok("row numbers lift a breath on band hover, hovered row held out (pass 1021)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover) .pip-row-no{filter:brightness(1.06)}"));
ok("row numbers' breath deepens at the band press (pass 1022)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active) .pip-row-no{filter:brightness(1.1)}"));
ok("pass 1022 is stated after 1021's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active) .pip-row-no{filter") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover) .pip-row-no{filter"));
ok("row-name clock restated in full with filter added (pass 1023 clock)", css.includes(".era-fallout .pip-row-name{transition:letter-spacing .15s ease,text-shadow .15s ease,filter .15s ease}"));
ok("row names lift a breath on band hover (pass 1023)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row-name{filter:brightness(1.06)}"));
ok("row names' breath deepens at the band press (pass 1024)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row-name{filter:brightness(1.1)}"));
ok("no filter rule reaches the pip-row container (compounding kill, batch 52)", !/\.pip-row\{[^}]*filter/.test(css) && !/\.pip-row:not\(:hover\) \{[^}]*filter/.test(css));
ok("src-name clock restated on the CDP-named .row winner with filter added (pass 1025 clock)", css.includes(".era-source .readout .row .name{transition:text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease}"));
ok("source row names lift a breath on band hover (pass 1025)", css.includes(".era-source:hover .readout .name{filter:brightness(1.06)}"));
ok("source row names' breath deepens at the band press (pass 1026)", css.includes(".era-source:active .readout .name{filter:brightness(1.1)}"));
ok("idx clock restated in full with filter added (pass 1027 clock)", css.includes(".era-xp .card .idx{transition:letter-spacing .18s ease,text-shadow .15s ease,color .18s ease,filter .18s ease}"));
ok("card indices lift a breath on band hover, hovered card held out (pass 1027)", css.includes(".era-xp:hover .card:not(:hover) .idx{filter:brightness(1.06)}"));
ok("indices' breath deepens at the band press (pass 1028)", css.includes(".era-xp:active .card:not(:hover) .idx{filter:brightness(1.1)}"));
ok("cta clock restated on the CDP-named .cta-row winner with filter added (pass 1029 clock)", css.includes(".era-gloss .cta-row .btn{transition:transform .16s ease,box-shadow .16s ease,text-shadow .2s ease,letter-spacing .18s ease,filter .15s ease}"));
ok("call button warms on band hover, hovered/focused button held out (pass 1029)", css.includes(".era-gloss:hover .cta-row a.btn[href=\"#doors\"]:not(:hover):not(:focus-visible){filter:saturate(1.15)}"));
ok("call button's warmth deepens at the band press (pass 1030)", css.includes(".era-gloss:active .cta-row a.btn[href=\"#doors\"]:not(:hover):not(:focus-visible){filter:saturate(1.3)}"));
ok("mail button warms on band hover (pass 1031)", css.includes(".era-gloss:hover .cta-row a.btn[href^=\"mailto:\"]:not(:hover):not(:focus-visible){filter:saturate(1.15)}"));
ok("mail button's warmth deepens at the band press (pass 1032)", css.includes(".era-gloss:active .cta-row a.btn[href^=\"mailto:\"]:not(:hover):not(:focus-visible){filter:saturate(1.3)}"));
ok("art clock restated with box-shadow added (pass 1033 clock)", css.includes(".era-xp .card .art{transition:filter .18s ease,box-shadow .18s ease}"));
ok("card artwork casts its shadow on band hover, hovered card held out (pass 1033)", css.includes(".era-xp:hover .card:not(:hover) .art{box-shadow:0 4px 10px rgba(0,16,64,.3)}"));
ok("artwork's shadow deepens at the band press (pass 1034)", css.includes(".era-xp:active .card:not(:hover):not(:active) .art{box-shadow:0 5px 12px rgba(0,16,64,.42)}"));
ok("pass 1034 is stated after 1033's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .art{box-shadow") > css.indexOf(".era-xp:hover .card:not(:hover) .art{box-shadow"));
ok("xp-name clock restated in full with filter added (pass 1035 clock)", css.includes(".era-xp .card .xp-name{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease}"));
ok("card window names lift a breath on band hover (pass 1035)", css.includes(".era-xp:hover .card:not(:hover) .xp-name{filter:brightness(1.06)}"));
ok("window names' breath deepens at the band press (pass 1036)", css.includes(".era-xp:active .card:not(:hover):not(:active) .xp-name{filter:brightness(1.1)}"));
ok("title-link clock restated on the 9159 winner with filter added (pass 1037 clock)", css.includes(".era-xp .card h3 a{transition:color .15s ease,text-shadow .18s ease,filter .18s ease}"));
ok("card title links lift a breath on band hover (pass 1037)", css.includes(".era-xp:hover .card:not(:hover) h3 a{filter:brightness(1.06)}"));
ok("title links' breath deepens at the band press (pass 1038)", css.includes(".era-xp:active .card:not(:hover):not(:active) h3 a{filter:brightness(1.1)}"));
ok("rubber clock restated in full with filter added (pass 1039 clock)", css.includes(".era-xp .card .rubber{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease}"));
ok("card stamps lift a breath on band hover (pass 1039)", css.includes(".era-xp:hover .card:not(:hover) .rubber{filter:brightness(1.06)}"));
ok("stamps' breath deepens at the band press (pass 1040)", css.includes(".era-xp:active .card:not(:hover) .rubber{filter:brightness(1.1)}"));
ok("no band filter reaches the fallout door (batch-49 kill stands, diag52 re-proof)", !/\.era-fallout:(hover|active)[^{]*\.pip-detail \.door\{[^}]*filter/.test(css));
ok("readout-text clock restated in full with filter added (pass 1041 clock)", css.includes(".era-fallout .pip-readout-text{transition:color .15s ease,text-shadow .15s ease,filter .15s ease}"));
ok("readout text lifts a breath on band hover, hovered device held out (pass 1041)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{filter:brightness(1.06)}"));
ok("readout text's breath deepens at the band press (pass 1042)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{filter:brightness(1.1)}"));
ok("session-row clock restated in full with filter added (pass 1043 clock)", css.includes(".era-fallout .pip-session-row{transition:background-color .12s steps(2,end),color .15s ease,text-shadow .15s ease,filter .15s ease}"));
ok("session rows lift a breath on band hover (pass 1043)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){filter:brightness(1.06)}"));
ok("session rows' breath deepens at the band press (pass 1044)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){filter:brightness(1.1)}"));
ok("entry-p clock restated in full with filter added (pass 1045 clock)", css.includes(".era-fallout .pip-entry p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease}"));
ok("entry lines lift a breath on band hover (pass 1045)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){filter:brightness(1.06)}"));
ok("entry lines' breath deepens at the band press (pass 1046)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){filter:brightness(1.1)}"));
ok("no filter rule reaches the pip-entry container (compounding kill, batch 53)", !/\.pip-entry\{[^}]*filter/.test(css));
ok("door-line clock restated on the 4617 winner with filter added (pass 1047 clock)", css.includes(".era-fallout .pip-detail .door p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease}"));
ok("door lines lift a breath on band hover, hovered door held out (pass 1047)", css.includes(".era-fallout:hover .door:not(:hover) p{filter:brightness(1.06)}"));
ok("door lines' breath deepens at the band press (pass 1048)", css.includes(".era-fallout:active .door:not(:hover) p{filter:brightness(1.1)}"));
ok("term-label clock restated in full with filter added (pass 1049 clock)", css.includes(".era-teletext .term li b{transition:color .15s ease,text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease}"));
ok("term labels lift a breath on band hover (pass 1049)", css.includes(".era-teletext:hover .term li:not(:hover) b{filter:brightness(1.06)}"));
ok("term labels' breath deepens at the band press (pass 1050)", css.includes(".era-teletext:active .term li:not(:hover):not(:active) b{filter:brightness(1.1)}"));
ok("term-link clock restated on the CDP-named 9386 winner with filter added (pass 1051 clock)", css.includes(".era-teletext .term li a{transition:background .12s ease,color .12s ease,text-shadow .15s ease,filter .15s ease}"));
ok("term links lift a breath on band hover (pass 1051)", css.includes(".era-teletext:hover .term li:not(:hover) a{filter:brightness(1.06)}"));
ok("term links' breath deepens at the band press (pass 1052)", css.includes(".era-teletext:active .term li:not(:hover):not(:active) a{filter:brightness(1.1)}"));
ok("screed-line clock restated in full with filter added (pass 1053 clock)", css.includes(".era-news .screed p:nth-of-type(2){transition:color .15s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease}"));
ok("screed lines lift a breath on band hover (pass 1053)", css.includes(".era-news:hover .screed p:nth-of-type(2){filter:brightness(1.06)}"));
ok("screed lines' breath deepens at the band press (pass 1054)", css.includes(".era-news:active .screed p:nth-of-type(2){filter:brightness(1.1)}"));
ok("door-body clock restated in full with filter added (pass 1055 clock)", css.includes(".era-doors .door p:last-of-type{transition:padding-left .25s ease,text-indent .25s ease,box-shadow .25s ease,letter-spacing .18s ease,filter .18s ease}"));
ok("door body lines lift a breath on band hover (pass 1055)", css.includes(".era-doors:hover .door p:last-of-type{filter:brightness(1.06)}"));
ok("door body lines' breath deepens at the band press (pass 1056)", css.includes(".era-doors:active .door p:last-of-type{filter:brightness(1.1)}"));
ok("door-body clock restated in full with text-shadow added (pass 1057 clock)", css.includes(".era-doors .door p:last-of-type{transition:padding-left .25s ease,text-indent .25s ease,box-shadow .25s ease,letter-spacing .18s ease,filter .18s ease,text-shadow .18s ease}"));
ok("door body lines gain their ground on band hover (pass 1057)", css.includes(".era-doors:hover .door p:last-of-type{text-shadow:0 1px 0 rgba(255,255,255,.5)}"));
ok("door lines' ground firms at the band press (pass 1058)", css.includes(".era-doors:active .door p:last-of-type{text-shadow:0 1px 0 rgba(255,255,255,.7)}"));
ok("no band text-shadow reaches the tank hint (hintshimmer fill kill, batch 53)", !/era-aero:(hover|active)[^{]*\.tank-hint\{[^}]*text-shadow/.test(css));
ok("filter tabs lift a breath on band hover, chosen and hovered tabs held out (pass 1059)", css.includes(".era-xp:hover .tab:not(.pl-chosen):not(:hover){filter:brightness(1.06)}"));
ok("tabs' breath deepens at the band press (pass 1060)", css.includes(".era-xp:active .tab:not(.pl-chosen):not(:hover):not(:active){filter:brightness(1.1)}"));
ok("pass 1060 is stated after 1059's hover rung so the press wins the tie", css.indexOf(".era-xp:active .tab:not(.pl-chosen):not(:hover):not(:active){filter") > css.indexOf(".era-xp:hover .tab:not(.pl-chosen):not(:hover){filter"));
ok("no filter rule reaches the gloss stat children (compounding kill, batch 53)", !/\.era-gloss[^{]*\.stat[^{]* (b|span|\.src)\{[^}]*filter/.test(css));
ok("no filter rule reaches the sb-sel children (compounding kill, batch 53)", !/\.pip-sb-sel-(name|no)\{[^}]*filter/.test(css) && !/\.pip-sb-sel-(name|no)[^{]*\{[^}]*filter/.test(css));
ok("no filter rule reaches the readout blink (batch-49 kill stands)", !/\.readout \.blink\{[^}]*filter/.test(css) && !/era-source:(hover|active)[^{]*\.blink\{[^}]*filter/.test(css));
ok("batch-53 touched clocks die under reduced motion (readout text, session row, entry p, door p, term li b/a, screed p, doors door p, xp tab by their standing entries)", rm.includes("body.t-gloss .era-fallout .pip-readout-text,")
  && rm.includes("body.t-gloss .era-fallout .pip-session-row,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry p,")
  && rm.includes("body.t-gloss .era-fallout .pip-detail .door p,")
  && rm.includes("body.t-gloss .era-teletext .term li b{transition:none!important}")
  && rm.includes("body.t-gloss .era-teletext .term li a{transition:none!important}")
  && rm.includes("body.t-gloss .era-news .screed p,")
  && rm.includes("body.t-gloss .era-doors .door p:last-of-type,")
  && rm.includes("body.t-gloss .era-xp .tab,"));

ok("entry lines gain their phosphor glow on band hover (pass 1061)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){text-shadow:0 0 5px rgba(125,255,138,.3)}"));
ok("entry lines' glow deepens at the band press (pass 1062)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){text-shadow:0 0 8px rgba(125,255,138,.5)}"));
ok("pass 1062 is stated after 1061's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){text-shadow") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){text-shadow"));
ok("fallout-title clock restated in full with box-shadow added (pass 1063 clock)", css.includes(".era-fallout .sec-title{transition:text-shadow .2s ease,letter-spacing .22s ease,filter .2s ease,box-shadow .2s ease}"));
ok("fallout headline's shadow deepens on band hover (pass 1063)", css.includes(".era-fallout:hover .sec-title{box-shadow:inset 0 1px 0 rgb(255,255,255),0 6px 18px rgba(18,48,63,.26)}"));
ok("fallout headline's shadow seats at the band press (pass 1064)", css.includes(".era-fallout:active .sec-title{box-shadow:inset 0 1px 0 rgb(255,255,255),0 2px 8px rgba(18,48,63,.32)}"));
ok("pass 1064 is stated after 1063's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .sec-title{box-shadow") > css.indexOf(".era-fallout:hover .sec-title{box-shadow"));
ok("medieval-title clock restated in full with box-shadow added (pass 1065 clock)", css.includes(".era-medieval .sec-title{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,box-shadow .18s ease}"));
ok("study headline's shadow deepens on band hover (pass 1065)", css.includes(".era-medieval:hover .sec-title{box-shadow:inset 0 1px 0 rgb(255,255,255),0 6px 18px rgba(18,48,63,.26)}"));
ok("study headline's shadow seats at the band press (pass 1066)", css.includes(".era-medieval:active .sec-title{box-shadow:inset 0 1px 0 rgb(255,255,255),0 2px 8px rgba(18,48,63,.32)}"));
ok("pass 1066 is stated after 1065's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .sec-title{box-shadow") > css.indexOf(".era-medieval:hover .sec-title{box-shadow"));
ok("xp-title clock restated in full with box-shadow added (pass 1067 clock)", css.includes(".era-xp .sec-title{transition:letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,box-shadow .18s ease}"));
ok("work headline's shadow deepens on band hover (pass 1067)", css.includes(".era-xp:hover .sec-title{box-shadow:inset 0 1px 1px rgba(255,255,255,.55),2px 5px 12px rgba(0,25,90,.55)}"));
ok("work headline's shadow seats at the band press (pass 1068)", css.includes(".era-xp:active .sec-title{box-shadow:inset 0 1px 1px rgba(255,255,255,.55),2px 2px 6px rgba(0,25,90,.62)}"));
ok("pass 1068 is stated after 1067's hover rung so the press wins the tie", css.indexOf(".era-xp:active .sec-title{box-shadow") > css.indexOf(".era-xp:hover .sec-title{box-shadow"));
ok("news headline gains its ground on band hover (pass 1069)", css.includes(".era-news:hover .sec-title{text-shadow:0 1px 0 rgba(255,255,255,.5)}"));
ok("news headline's ground firms at the band press, superseding 6292's .55 (pass 1070)", css.includes(".era-news:active .sec-title{text-shadow:0 1px 0 rgba(255,255,255,.7)}"));
ok("pass 1070 is stated after the standing .55 press rule so position decides", css.indexOf(".era-news:active .sec-title{text-shadow:0 1px 0 rgba(255,255,255,.7)}") > css.indexOf(".era-news:active .sec-title{text-shadow:0 1px 0 rgba(255,255,255,.55)}"));
ok("entry button's amber glow blooms on band hover, !important over the base lock (pass 1071)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-cta .btn{box-shadow:0 0 18px rgba(255,176,0,.4),inset 0 0 8px rgba(255,176,0,.12)!important}"));
ok("entry button's glow seats at the band press, !important over the base lock (pass 1072)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-cta .btn{box-shadow:0 0 9px rgba(255,176,0,.34),inset 0 0 8px rgba(255,176,0,.18)!important}"));
ok("pass 1072 is stated after 1071's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-cta .btn{box-shadow") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-cta .btn{box-shadow"));
ok("sb-sel clock restated in full with box-shadow added (pass 1073 clock)", css.includes(".era-fallout .pip-sb-sel{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease,box-shadow .15s ease}"));
ok("selected cell gains its seat on band hover (pass 1073)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel{box-shadow:inset 0 0 16px rgba(125,255,138,.12)}"));
ok("selected cell's seat firms at the band press (pass 1074)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel{box-shadow:inset 0 0 16px rgba(125,255,138,.2)}"));
ok("pass 1074 is stated after 1073's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel{box-shadow") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel{box-shadow"));
ok("no box-shadow rule reaches the session rows (no-ground kill, batch 54)", !/\.pip-session-row[^{]*\{[^}]*box-shadow:/.test(css));
ok("no box-shadow rule reaches the term labels or links (text-takes-grounds kill, batch 54)", !/\.term li (b|a)\{[^}]*box-shadow:/.test(css) && !/era-teletext:(hover|active)[^{]*li (b|a)\{[^}]*box-shadow:/.test(css));
ok("no UNGUARDED band box-shadow reaches the tank hint (wrap family owns the channel wherever the wrap is engaged, batch 54; narrowed batch 62 for the wrap-held-out pair 1239/1240, whose guards keep the kill's intent)", (() => { const rules = css.match(/body\.t-gloss \.era-aero:(?:hover|active)[^{]*\.tank-hint\{[^}]*box-shadow:[^}]*\}/g) || []; return rules.every(r => r.includes(".tank-wrap:not(:hover)")); })());
ok("no box-shadow rule reaches the gloss stat (no-ground kill, batch 54)", !/\.era-gloss \.stat\{[^}]*box-shadow:/.test(css) && !/era-gloss:(hover|active)[^{]*\.stat\{[^}]*box-shadow:/.test(css));
ok("no box-shadow rule reaches the source sec-title (no-register kill, batch 54)", !/era-source:(hover|active)[^{]*\.sec-title\{[^}]*box-shadow:/.test(css));
ok("no filter rule reaches the xp tray (batch-49 kill stands)", !/\.xp-tray\{[^}]*filter:/.test(css) && !/era-xp:(hover|active)[^{]*\.xp-tray\{[^}]*filter:/.test(css));
ok("no filter rule reaches the hero h1 (batch-49 hesitation kill stands)", !/\.hero h1\{[^}]*filter:/.test(css) && !/era-gloss:(hover|active)[^{]*\.hero h1\{[^}]*filter:/.test(css));
ok("no filter rule reaches the statusbar (compounding kill, batch 54)", !/\.pip-statusbar\{[^}]*filter:/.test(css));
ok("no filter rule reaches the teletext term box (compounding kill, batch 54)", !/era-teletext:(hover|active)[^{]*\.term\{[^}]*filter:/.test(css));
ok("no filter rule reaches the brutal counter-strip (its shadow family answers, batch 54)", !/era-brutal:(hover|active)[^{]*\.counter-strip\{[^}]*filter:/.test(css));
ok("no band box-shadow reaches the doors body lines (grounds-not-boxes kill, batch 54)", !/era-doors:(hover|active)[^{]*p:last-of-type\{[^}]*box-shadow:/.test(css));
ok("pl-clock clock restated in full with filter added (pass 1075 clock)", css.includes(".era-xp .xp-tray .pl-clock{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease}"));
ok("tray clock lifts a breath on band hover (pass 1075)", css.includes(".era-xp:hover .xp-tray:not(:hover) .pl-clock{filter:brightness(1.06)}"));
ok("tray clock's breath deepens at the band press (pass 1076)", css.includes(".era-xp:active .xp-tray:not(:hover) .pl-clock{filter:brightness(1.1)}"));
ok("pass 1076 is stated after 1075's hover rung so the press wins the tie", css.indexOf(".era-xp:active .xp-tray:not(:hover) .pl-clock{filter") > css.indexOf(".era-xp:hover .xp-tray:not(:hover) .pl-clock{filter"));
ok("call button casts its shadow on band hover (pass 1077)", css.includes(".era-gloss:hover .cta-row a.btn[href=\"#doors\"]:not(:hover):not(:focus-visible){box-shadow:0 4px 14px rgba(3,12,26,.35)}"));
ok("call button's shadow seats at the band press (pass 1078)", css.includes(".era-gloss:active .cta-row a.btn[href=\"#doors\"]:not(:hover):not(:focus-visible){box-shadow:0 2px 7px rgba(3,12,26,.45)}"));
ok("mail button casts its shadow on band hover (pass 1079)", css.includes(".era-gloss:hover .cta-row a.btn[href^=\"mailto:\"]:not(:hover):not(:focus-visible){box-shadow:0 4px 14px rgba(3,12,26,.35)}"));
ok("mail button's shadow seats at the band press (pass 1080)", css.includes(".era-gloss:active .cta-row a.btn[href^=\"mailto:\"]:not(:hover):not(:focus-visible){box-shadow:0 2px 7px rgba(3,12,26,.45)}"));
ok("batch-54 touched clocks die under reduced motion (entry p, sec-titles, news title, cta btn, sb-sel, pl-clock, gloss btn by their standing entries)", rm.includes("body.t-gloss .era-fallout .pip-entry p,")
  && rm.includes("body.t-gloss .era-fallout .sec-title,")
  && rm.includes("body.t-gloss .era-medieval .sec-title,")
  && rm.includes("body.t-gloss .era-xp .sec-title,")
  && rm.includes("body.t-gloss .era-news .sec-title,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry-cta .btn,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-sel,")
  && rm.includes("body.t-gloss .era-xp .xp-tray .pl-clock{transition:none!important}")
  && rm.includes("body.t-gloss .btn,body.t-gloss .reroll,"));

ok("batch-52 touched clocks die under reduced motion (row no/name, src name, idx, cta btn, art, xp-name, title link, rubber by their standing entries)", rm.includes("body.t-gloss .era-fallout .pip-row-no,")
  && rm.includes("body.t-gloss .era-fallout .pip-row-name,")
  && rm.includes("body.t-gloss .era-source .readout .row .name,")
  && rm.includes("body.t-gloss .era-xp .card .idx,body.t-gloss .era-xp .card .badge,")
  && rm.includes("body.t-gloss .btn,body.t-gloss .reroll,")
  && rm.includes("body.t-gloss .era-xp .card .art,")
  && rm.includes("body.t-gloss .era-xp .card .xp-name,")
  && rm.includes("body.t-gloss .era-xp .card h3 a,")
  && rm.includes("body.t-gloss .era-xp .card .rubber,body.t-gloss .era-xp .card .xp-btns i,"));

ok("sel-name clock restated with text-shadow added (pass 1081 clock)", css.includes(".era-fallout .pip-sb-sel-name{transition:letter-spacing .15s ease,text-shadow .15s ease}"));
ok("selected cell's name gains its ground on band hover (pass 1081)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel-name{text-shadow:0 0 5px rgba(125,255,138,.3)}"));
ok("selected cell's name ground deepens at the band press (pass 1082)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel-name{text-shadow:0 0 7px rgba(125,255,138,.45)}"));
ok("pass 1082 is stated after 1081's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel-name{text-shadow") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel-name{text-shadow"));
ok("door number's glow wakes on band hover, fringe untouched (pass 1083)", css.includes(".era-fallout:hover .door:not(:hover) .no{text-shadow:-.5px 0 rgba(255,45,85,.4),.5px 0 rgba(45,255,230,.3),0 0 9px rgba(255,176,0,.75)}"));
ok("door number's glow burns on the band press (pass 1084)", css.includes(".era-fallout:active .door:not(:hover) .no{text-shadow:-.5px 0 rgba(255,45,85,.4),.5px 0 rgba(45,255,230,.3),0 0 11px rgba(255,176,0,.85)}"));
ok("pass 1084 is stated after 1083's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) .no{text-shadow") > css.indexOf(".era-fallout:hover .door:not(:hover) .no{text-shadow"));
ok("door line's bloom wakes on band hover, fringe untouched (pass 1085)", css.includes(".era-fallout:hover .door:not(:hover) p{text-shadow:-.45px 0 rgba(255,45,85,.32),.45px 0 rgba(45,255,230,.26),0 0 5px rgba(125,255,138,.4)}"));
ok("door line's bloom deepens at the band press (pass 1086)", css.includes(".era-fallout:active .door:not(:hover) p{text-shadow:-.45px 0 rgba(255,45,85,.32),.45px 0 rgba(45,255,230,.26),0 0 6px rgba(125,255,138,.48)}"));
ok("pass 1086 is stated after 1085's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) p{text-shadow") > css.indexOf(".era-fallout:hover .door:not(:hover) p{text-shadow"));
ok("door h3 clock restated in full with filter added (pass 1087 clock)", css.includes(".era-fallout .door h3{transition:background-size .3s ease,color .3s ease,text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease}"));
ok("door heading lifts a breath on band hover (pass 1087)", css.includes(".era-fallout:hover .door:not(:hover) h3{filter:brightness(1.06)}"));
ok("door heading's breath deepens at the band press (pass 1088)", css.includes(".era-fallout:active .door:not(:hover) h3{filter:brightness(1.1)}"));
ok("pass 1088 is stated after 1087's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) h3{filter") > css.indexOf(".era-fallout:hover .door:not(:hover) h3{filter"));
ok("readout text gains its ground on band hover (pass 1089)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{text-shadow:0 0 5px rgba(125,255,138,.3)}"));
ok("readout text's ground deepens at the band press (pass 1090)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{text-shadow:0 0 6px rgba(125,255,138,.45)}"));
ok("pass 1090 is stated after 1089's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{text-shadow") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{text-shadow"));
ok("row name gains its ground on band hover (pass 1091)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row-name{text-shadow:0 0 6px rgba(125,255,138,.3)}"));
ok("row name's ground deepens at the band press (pass 1092)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row-name{text-shadow:0 0 6px rgba(125,255,138,.45)}"));
ok("pass 1092 is stated after 1091's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-row-name{text-shadow") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-row-name{text-shadow"));
ok("study number's glow wakes on band hover (pass 1093)", css.includes(".era-medieval:hover .entry-no{text-shadow:0 0 7px rgba(146,64,14,.35)}"));
ok("study number's glow deepens at the band press (pass 1094)", css.includes(".era-medieval:active .entry-no{text-shadow:0 0 10px rgba(146,64,14,.5)}"));
ok("pass 1094 is stated after 1093's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .entry-no{text-shadow") > css.indexOf(".era-medieval:hover .entry-no{text-shadow"));
ok("rubber clock restated in full with box-shadow added (pass 1095 clock)", css.includes(".era-xp .card .rubber{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,box-shadow .18s ease}"));
ok("rubber stamp's cast shadow deepens on band hover (pass 1095)", css.includes(".era-xp:hover .card:not(:hover) .rubber{box-shadow:0 3px 7px rgba(0,0,0,.45)}"));
ok("rubber stamp's cast shadow seats at the band press (pass 1096)", css.includes(".era-xp:active .card:not(:hover) .rubber{box-shadow:0 1px 3px rgba(0,0,0,.55)}"));
ok("pass 1096 is stated after 1095's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover) .rubber{box-shadow") > css.indexOf(".era-xp:hover .card:not(:hover) .rubber{box-shadow"));
ok("session-empty fresh clock carries both new families (pass 1097 clock)", css.includes(".era-fallout .pip-session-empty{transition:text-shadow .15s ease,filter .15s ease}"));
ok("empty log line gains its ground on band hover (pass 1097)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-empty{text-shadow:0 0 5px rgba(125,255,138,.3)}"));
ok("empty log line's ground deepens at the band press (pass 1098)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-empty{text-shadow:0 0 8px rgba(125,255,138,.5)}"));
ok("pass 1098 is stated after 1097's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session-empty{text-shadow") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session-empty{text-shadow"));
ok("empty log line lifts a breath on band hover (pass 1099)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-empty{filter:brightness(1.06)}"));
ok("empty log line's breath deepens at the band press (pass 1100)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-empty{filter:brightness(1.1)}"));
ok("pass 1100 is stated after 1099's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session-empty{filter") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session-empty{filter"));
ok("no box-shadow rule reaches the sb-sel children (text-takes-grounds kill, batch 55)", !/\.pip-sb-sel-(name|no)[^{]*\{[^}]*box-shadow:/.test(css));
ok("no band box-shadow reaches the pip-detail door lines (keyframe-owned / bare-text kill, batch 55)", !/era-fallout:(hover|active)[^{]*\.door:not\(:hover\) (h3|p|\.no)\{[^}]*box-shadow:/.test(css) && !/\.pip-detail \.door (h3|p|\.no)\{[^}]*box-shadow:/.test(css));
ok("no box-shadow step reaches the pip-readout container (fixed-vignette kill, batch 55)", !/era-fallout:(hover|active)[^{]*\.pip-readout\{[^}]*box-shadow:/.test(css));
ok("no box-shadow rule reaches the pip-detail container (container kill, batch 55)", !/\.pip-detail\{[^}]*box-shadow:/.test(css) && !/era-fallout:(hover|active)[^{]*\.pip-detail\{[^}]*box-shadow:/.test(css));
ok("no box-shadow rule reaches the pip-tabs or pip-log containers (container kills, batch 55)", !/\.pip-(tabs|log)\{[^}]*box-shadow:/.test(css) && !/\.pip-(tabs|log)\{[^}]*filter:/.test(css));
ok("no filter rule reaches the pip-readout head (compounding kill, batch 55)", !/\.pip-readout-head\{[^}]*filter:/.test(css) && !/era-fallout:(hover|active)[^{]*\.pip-readout-head\{[^}]*filter:/.test(css));
ok("no filter rule reaches the pip-device container (compounding kill, batch 55)", !/\.pip-device\{[^}]*filter:/.test(css) && !/era-fallout:(hover|active)[^{]*\.pip-device\{[^}]*filter:/.test(css));
ok("no text-shadow band rung reaches the hero h1 (pass-664 mechanism kill stands, batch 55)", !/\.hero:hover h1\{[^}]*text-shadow/.test(css) && !/era-gloss:hover[^{]*h1\{[^}]*text-shadow/.test(css));
ok("no text-shadow rule reaches the medieval scrap container (inherited-ground kill, batch 55)", !/\.era-medieval \.scrap\{[^}]*text-shadow:/.test(css) && !/era-medieval:(hover|active)[^{]*\.scrap\{[^}]*text-shadow:/.test(css));
ok("batch-55 touched clocks die under reduced motion (sel-name, door h3/no/p, readout text, row name, entry-no, rubber by standing entries; session-empty by its new entry)", rm.includes("body.t-gloss .era-fallout .pip-sb-sel-name,")
  && rm.includes("body.t-gloss .era-fallout .door h3,")
  && rm.includes("body.t-gloss .era-fallout .pip-detail .door .no,")
  && rm.includes("body.t-gloss .era-fallout .pip-detail .door p,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-text,")
  && rm.includes("body.t-gloss .era-fallout .pip-row-name,")
  && rm.includes("body.t-gloss .era-medieval .entry-no,")
  && rm.includes("body.t-gloss .era-xp .card .rubber,")
  && rm.includes("body.t-gloss .era-fallout .pip-session-empty,"));


ok("session box clock already carries box-shadow (pass 1101, no restate needed)", css.includes(".era-fallout .pip-session{transition:border-color .15s ease,box-shadow .15s ease}"));
ok("session box halo wakes on band hover (pass 1101)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session:not(:hover){box-shadow:0 0 10px rgba(125,255,138,.07)}"));
ok("session box halo deepens at the band press (pass 1102)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session:not(:hover):not(:active){box-shadow:0 0 13px rgba(125,255,138,.1)}"));
ok("pass 1102 is stated after 1101's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session:not(:hover):not(:active){box-shadow") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session:not(:hover){box-shadow"));
ok("row list's inner glow wakes on band hover (pass 1103)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-list{box-shadow:inset 0 0 14px rgba(125,255,138,.08)}"));
ok("row list's inner glow deepens at the band press (pass 1104)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-list{box-shadow:inset 0 0 18px rgba(125,255,138,.12)}"));
ok("pass 1104 is stated after 1103's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-list{box-shadow") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-list{box-shadow"));
ok("row clock restated with box-shadow added, steps clock preserved (pass 1105 clock)", css.includes(".era-fallout .pip-row{transition:background .12s steps(2,end),color .12s steps(2,end),box-shadow .15s ease}"));
ok("unselected rows seat on band hover (pass 1105)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row:not([aria-selected=\"true\"]):not(:hover){box-shadow:inset 0 0 12px rgba(125,255,138,.1)}"));
ok("unselected rows seat deeper at the band press (pass 1106)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row:not([aria-selected=\"true\"]):not(:hover):not(:active){box-shadow:inset 0 0 12px rgba(125,255,138,.16)}"));
ok("pass 1106 is stated after 1105's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-row:not([aria-selected") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-row:not([aria-selected"));
ok("status clock opens on band hover (pass 1107)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-clock{letter-spacing:1.65px}"));
ok("status clock opens further at the band press (pass 1108)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-clock{letter-spacing:1.8px}"));
ok("pass 1108 is stated after 1107's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-clock{letter-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-clock{letter-spacing"));
ok("status name opens on band hover (pass 1109)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-name{letter-spacing:1.7px}"));
ok("status name opens further at the band press (pass 1110)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-name{letter-spacing:1.9px}"));
ok("pass 1110 is stated after 1109's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-name{letter-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-name{letter-spacing"));
ok("term line clock restated with text-shadow added (pass 1111 clock)", css.includes(".era-teletext .term>p:first-of-type{transition:letter-spacing .18s ease,text-shadow .18s ease}"));
ok("terminal line gains its ground on band hover (pass 1111)", css.includes(".era-teletext:hover .term:not(:hover)>p:first-of-type{text-shadow:0 0 5px rgba(255,255,255,.3)}"));
ok("terminal line's ground deepens at the band press (pass 1112)", css.includes(".era-teletext:active .term:not(:hover)>p:first-of-type{text-shadow:0 0 8px rgba(255,255,255,.45)}"));
ok("pass 1112 is stated after 1111's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .term:not(:hover)>p:first-of-type{text-shadow") > css.indexOf(".era-teletext:hover .term:not(:hover)>p:first-of-type{text-shadow"));
ok("door buttons lift a breath on band hover (pass 1113)", css.includes(".era-fallout:hover .door:not(:hover) .btn{filter:brightness(1.06)}"));
ok("door buttons' breath deepens at the band press (pass 1114)", css.includes(".era-fallout:active .door:not(:hover) .btn{filter:brightness(1.1)}"));
ok("pass 1114 is stated after 1113's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) .btn{filter") > css.indexOf(".era-fallout:hover .door:not(:hover) .btn{filter"));
ok("door number clock restated with filter and background-color added (pass 1115 clock)", css.includes(".era-fallout .door .no{transition:text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,background-color .15s ease}"));
ok("door number lifts a breath on band hover (pass 1115)", css.includes(".era-fallout:hover .door:not(:hover) .no{filter:brightness(1.06)}"));
ok("door number's breath deepens at the band press (pass 1116)", css.includes(".era-fallout:active .door:not(:hover) .no{filter:brightness(1.1)}"));
ok("pass 1116 is stated after 1115's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) .no{filter") > css.indexOf(".era-fallout:hover .door:not(:hover) .no{filter"));
ok("session-empty clock restated with letter-spacing added (pass 1117 clock)", css.includes(".era-fallout .pip-session-empty{transition:text-shadow .15s ease,filter .15s ease,letter-spacing .15s ease}"));
ok("empty log line opens on band hover (pass 1117)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-empty{letter-spacing:2.25px}"));
ok("empty log line opens further at the band press (pass 1118)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-empty{letter-spacing:2.5px}"));
ok("pass 1118 is stated after 1117's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session-empty{letter-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session-empty{letter-spacing"));
ok("study button's shadow seats at the band press (pass 1119, single)", css.includes(".era-medieval:active .btn:not(:hover):not(:active){box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 2px 7px rgba(18,48,63,.3)}"));
ok("pass 1119 is stated after 9454's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .btn:not(:hover):not(:active){box-shadow") > css.indexOf(".era-medieval:hover .btn:not(:hover){box-shadow"));
ok("door number's ground warms at the band press (pass 1120, single)", css.includes(".era-fallout:active .door:not(:hover) .no{background-color:rgba(255,176,0,.13)}"));
ok("no box-shadow rule reaches the tank rivets (furniture kill, batch 56)", !/\.tank-rivets\{[^}]*box-shadow:/.test(css));
ok("no box-shadow rule reaches the pane titles (leaf-heading kill, batch 56)", !/\.pip-pane-title\{[^}]*box-shadow:/.test(css) && !/era-fallout:(hover|active)[^{]*\.pip-pane-title[^{]*\{[^}]*box-shadow:/.test(css));
ok("no text-shadow band rung reaches the door h3 (fixed-register kill, batch 56)", !/era-fallout:(hover|active)[^{]*\.door:not\(:hover\) h3\{[^}]*text-shadow:/.test(css));
ok("no shadow or filter rule reaches the hero h1 .alt span (inheritance kill, batch 56)", !/h1 \.alt\{[^}]*(text-shadow|filter):/.test(css) && !/era-gloss:(hover|active)[^{]*\.alt\{[^}]*(text-shadow|filter):/.test(css));
ok("no filter rule reaches the stat children (parent-filter compounding kill, batch 56)", !/\.stat (b|span|\.src)\{[^}]*filter:/.test(css) && !/\.stat:not\([^)]*\) (b|span|\.src)\{[^}]*filter:/.test(css));
ok("no filter rule reaches the scrap h3 or scrap p (scrap-filter compounding kill, batch 56)", !/\.scrap (h3|p)\{[^}]*filter:/.test(css) && !/era-medieval:(hover|active)[^{]*\.scrap (h3|p)\{[^}]*filter:/.test(css));
ok("no box-shadow or filter rule reaches the pip panes (container kill, batch 56)", !/\.pip-pane\{[^}]*(box-shadow|filter):/.test(css) && !/era-fallout:(hover|active)[^{]*\.pip-pane\{[^}]*(box-shadow|filter):/.test(css));
ok("no filter rule reaches the brutal cell children (cell-filter compounding kill, batch 56)", !/era-brutal[^{]*\.cell (b|span)\{[^}]*filter:/.test(css));
ok("batch-56 touched clocks die under reduced motion (session, list, row by its new entry, sb-clock, sb-name, term p, door btn, door no, session-empty, medieval btn by standing entries)", rm.includes("body.t-gloss .era-fallout .pip-session,")
  && rm.includes("body.t-gloss .era-fallout .pip-list{transition:none!important}")
  && rm.includes("body.t-gloss .era-fallout .pip-row,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-clock,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-name,")
  && rm.includes("body.t-gloss .era-teletext .term>p:first-of-type,")
  && rm.includes("body.t-gloss .era-fallout .door .btn,")
  && rm.includes("body.t-gloss .era-fallout .pip-detail .door .no,")
  && rm.includes("body.t-gloss .era-fallout .pip-session-empty,")
  && rm.includes("body.t-gloss .era-medieval .btn,"));
ok("entry clock already carries background-color (pass 1121, no restate needed)", css.includes(".era-fallout .pip-entry{transition:background-color .15s ease,box-shadow .2s ease}"));
ok("entry ground wakes on band hover (pass 1121)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover):not(:focus-within){background-color:rgba(125,255,138,.04)}"));
ok("entry ground deepens at the band press (pass 1122)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active):not(:focus-within){background-color:rgba(125,255,138,.06)}"));
ok("pass 1122 is stated after 1121's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active):not(:focus-within){background-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover):not(:focus-within){background-color"));
ok("device clock restated with background-color (pass 1123)", css.includes(".era-fallout .pip-device{transition:box-shadow .25s ease,border-color .25s ease,background-color .25s ease}"));
ok("device ground lifts on band hover (pass 1123)", css.includes(".era-fallout:hover .pip-device{background-color:rgb(13,23,13)}"));
ok("device ground lifts further at the band press (pass 1124)", css.includes(".era-fallout:active .pip-device{background-color:rgb(17,29,17)}"));
ok("pass 1124 is stated after 1123's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device{background-color") > css.indexOf(".era-fallout:hover .pip-device{background-color"));
ok("session clock restated with background-color (pass 1125)", css.includes(".era-fallout .pip-session{transition:border-color .15s ease,box-shadow .15s ease,background-color .15s ease}"));
ok("session ground warms on band hover (pass 1125)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session:not(:hover){background-color:rgb(17,30,17)}"));
ok("session ground warms further at the band press (pass 1126)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session:not(:hover):not(:active){background-color:rgb(21,36,21)}"));
ok("pass 1126 is stated after 1125's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session:not(:hover):not(:active){background-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session:not(:hover){background-color"));
ok("statusbar clock restated with background-color (pass 1127)", css.includes(".era-fallout .pip-statusbar{transition:box-shadow .2s ease,background-color .2s ease}"));
ok("statusbar ground wakes on band hover (pass 1127)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-statusbar{background-color:rgba(125,255,138,.05)}"));
ok("statusbar ground deepens at the band press (pass 1128)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-statusbar{background-color:rgba(125,255,138,.09)}"));
ok("pass 1128 is stated after 1127's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-statusbar{background-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-statusbar{background-color"));
ok("row-no clock already carries letter-spacing (pass 1129, no restate needed)", css.includes(".era-fallout .pip-row-no{transition:text-shadow .15s ease,letter-spacing .15s ease}"));
ok("row-no tracking opens on band hover (pass 1129)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover) .pip-row-no{letter-spacing:1.15px}"));
ok("row-no tracking opens further at the band press (pass 1130)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active) .pip-row-no{letter-spacing:1.3px}"));
ok("pass 1130 is stated after 1129's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active) .pip-row-no{letter-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover) .pip-row-no{letter-spacing"));
ok("scrap h3 clock restated with background-color (pass 1131)", css.includes(".era-medieval .scrap h3{transition:background-size .3s ease,color .3s ease,text-shadow .2s ease,letter-spacing .2s ease,background-color .2s ease}"));
ok("scrap h3 ground wakes on band hover (pass 1131)", css.includes(".era-medieval:hover .scrap h3{background-color:rgba(124,45,18,.07)}"));
ok("scrap h3 ground deepens at the band press (pass 1132)", css.includes(".era-medieval:active .scrap h3{background-color:rgba(124,45,18,.12)}"));
ok("pass 1132 is stated after 1131's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap h3{background-color") > css.indexOf(".era-medieval:hover .scrap h3{background-color"));
ok("term li clock restated with box-shadow (pass 1133)", css.includes(".era-teletext .term li{transition:background .15s ease,box-shadow .15s ease}"));
ok("term li glow wakes on band hover (pass 1133)", css.includes(".era-teletext:hover .term li:not(:hover){box-shadow:inset 0 0 12px rgba(0,255,0,.06)}"));
ok("term li glow deepens at the band press (pass 1134)", css.includes(".era-teletext:active .term li:not(:hover):not(:active){box-shadow:inset 0 0 12px rgba(0,255,0,.1)}"));
ok("pass 1134 is stated after 1133's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .term li:not(:hover):not(:active){box-shadow") > css.indexOf(".era-teletext:hover .term li:not(:hover){box-shadow"));
ok("ghost clock already carries background (pass 1135, no restate needed)", css.includes(".era-news .screed .btn-ghost{transition:transform .16s ease,box-shadow .16s ease,filter .16s ease,background .18s ease,border-color .18s ease,color .18s ease,text-shadow .2s ease,letter-spacing .18s ease}"));
ok("ghost ground warms on band hover (pass 1135)", css.includes(".era-news:hover .btn-ghost:not(:hover){background-color:rgb(253,246,235)}"));
ok("ghost ground warms further at the band press (pass 1136)", css.includes(".era-news:active .btn-ghost:not(:hover):not(:active){background-color:rgb(250,238,218)}"));
ok("pass 1136 is stated after 1135's hover rung so the press wins the tie", css.indexOf(".era-news:active .btn-ghost:not(:hover):not(:active){background-color") > css.indexOf(".era-news:hover .btn-ghost:not(:hover){background-color"));
ok("doors door clock restated with background-color (pass 1137)", css.includes(".era-doors .door{transition:box-shadow .2s ease,transform .12s ease,border-color .2s ease,background-color .2s ease}"));
ok("door face lifts on band hover (pass 1137)", css.includes(".era-doors:hover .door:not(:hover){background-color:rgb(200,200,200)!important}"));
ok("door face settles at the band press (pass 1138)", css.includes(".era-doors:active .door:not(:hover):not(:active){background-color:rgb(180,180,180)!important}"));
ok("pass 1138 is stated after 1137's hover rung so the press wins the tie", css.indexOf(".era-doors:active .door:not(:hover):not(:active){background-color") > css.indexOf(".era-doors:hover .door:not(:hover){background-color"));
ok("screed clock restated with background-color (pass 1139)", css.includes(".era-news .screed{transition:box-shadow .2s ease,transform .2s ease,border-color .2s ease,background-color .2s ease}"));
ok("screed paper cools on band hover (pass 1139)", css.includes(".era-news:hover .screed{background-color:rgb(246,250,253)}"));
ok("screed paper cools further at the band press (pass 1140)", css.includes(".era-news:active .screed{background-color:rgb(238,246,251)}"));
ok("pass 1140 is stated after 1139's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed{background-color") > css.indexOf(".era-news:hover .screed{background-color"));
ok("no text-shadow band rung reaches the door buttons (register-strength kill, batch 57)", !/era-fallout:(hover|active)[^{]*\\.btn[^{]*\\{[^}]*text-shadow:/.test(css));
ok("no box-shadow band rung reaches the tank glass (vignette furniture kill, batch 57)", !/era-aero:(hover|active)[^{]*\\.tank-glass[^{]*\\{[^}]*box-shadow:/.test(css));
ok("no filter rule reaches the source readout (child-filter compounding kill, batch 57)", !/era-source[^{]*\\.readout\\{[^}]*filter:/.test(css) && !/\\.readout\\{[^}]*filter:/.test(css));
ok("no filter rule reaches the xp tabs container (compounding kill, batch 57; the tab pair stands at 1059/1060)", !/\\.tabs\\{[^}]*filter:/.test(css) && !/era-xp:(hover|active)[^{]*\\.tabs\\{[^}]*filter:/.test(css));
ok("no filter band rung reaches the era-doors number bar (closed sheen territory, batch 57)", !/era-doors:(hover|active)[^{]*\\.no[^{]*\\{[^}]*filter:/.test(css));
ok("detail door clock restated fresh on .pip-detail .door with background-color (pass 1141)", css.includes(".era-fallout .pip-detail .door{transition:box-shadow .25s ease,transform .14s ease,border-color .2s ease,background-color .2s ease}"));
ok("detail door ground wakes on band hover (pass 1141)", css.includes(".era-fallout:hover .door:not(:hover){background-color:rgb(20,34,20)!important}"));
ok("detail door ground lifts further at the band press (pass 1142)", css.includes(".era-fallout:active .door:not(:hover){background-color:rgb(25,40,25)!important}"));
ok("pass 1142 is stated after 1141's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover){background-color") > css.indexOf(".era-fallout:hover .door:not(:hover){background-color"));
ok("pane-title clock restated with background-color (pass 1143)", css.includes(".era-fallout .pip-pane-title{transition:color .15s ease,text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,background-color .15s ease}"));
ok("pane-title ground wakes on band hover (pass 1143)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-pane-title:not(.pip-session-title):not(:hover){background-color:rgba(125,255,138,.05)}"));
ok("pane-title ground deepens at the band press (pass 1144)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-pane-title:not(.pip-session-title):not(:hover){background-color:rgba(125,255,138,.08)}"));
ok("pass 1144 is stated after 1143's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-pane-title:not(.pip-session-title):not(:hover){background-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-pane-title:not(.pip-session-title):not(:hover){background-color"));
ok("entry-head clock already carries letter-spacing (pass 1145, no restate needed)", css.includes(".era-fallout .pip-entry-head{transition:text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease}"));
ok("entry-head tracking opens on band hover (pass 1145)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-head{letter-spacing:1.15px}"));
ok("entry-head tracking opens further at the band press (pass 1146)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-head{letter-spacing:1.3px}"));
ok("pass 1146 is stated after 1145's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-head{letter-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-head{letter-spacing"));
ok("door btn clock restated with background-color (pass 1147)", css.includes(".era-fallout .door .btn{transition:box-shadow .2s ease,filter .15s ease,text-shadow .2s ease,letter-spacing .2s ease,background-color .2s ease}"));
ok("door btn ground warms on band hover (pass 1147)", css.includes(".era-fallout:hover .door:not(:hover) .btn{background-color:rgb(24,46,18)!important}"));
ok("door btn ground warms further at the band press (pass 1148)", css.includes(".era-fallout:active .door:not(:hover) .btn{background-color:rgb(29,53,21)!important}"));
ok("pass 1148 is stated after 1147's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) .btn{background-color") > css.indexOf(".era-fallout:hover .door:not(:hover) .btn{background-color"));
ok("readout clock restated with background-color (pass 1149)", css.includes(".era-fallout .pip-readout{transition:box-shadow .2s ease,letter-spacing .18s ease,background-color .2s ease}"));
ok("readout ground warms on band hover (pass 1149)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout:not(:hover){background-color:rgb(17,30,17)}"));
ok("readout ground warms further at the band press (pass 1150)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout:not(:hover):not(:active){background-color:rgb(21,36,21)}"));
ok("pass 1150 is stated after 1149's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout:not(:hover):not(:active){background-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout:not(:hover){background-color"));
ok("readout-head clock restated with background-color (pass 1151)", css.includes(".era-fallout .pip-readout-head{transition:text-shadow .15s ease,letter-spacing .18s ease,background-color .15s ease}"));
ok("readout-head ground wakes on band hover (pass 1151)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-head{background-color:rgba(255,176,0,.05)}"));
ok("readout-head ground deepens at the band press (pass 1152)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-head{background-color:rgba(255,176,0,.08)}"));
ok("pass 1152 is stated after 1151's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout-head{background-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout-head{background-color"));
ok("session-empty clock restated with background-color (pass 1153)", css.includes(".era-fallout .pip-session-empty{transition:text-shadow .15s ease,filter .15s ease,letter-spacing .15s ease,background-color .15s ease}"));
ok("session-empty ground wakes on band hover (pass 1153)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-empty{background-color:rgba(125,255,138,.04)}"));
ok("session-empty ground deepens at the band press (pass 1154)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-empty{background-color:rgba(125,255,138,.06)}"));
ok("pass 1154 is stated after 1153's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session-empty{background-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session-empty{background-color"));
ok("term clock restated with background-color (pass 1155)", css.includes(".era-teletext .term{transition:box-shadow .2s ease,border-color .2s ease,background-color .2s ease}"));
ok("term ground wakes on band hover (pass 1155)", css.includes(".era-teletext:hover .term{background-color:rgb(3,12,3)}"));
ok("term ground deepens at the band press (pass 1156)", css.includes(".era-teletext:active .term{background-color:rgb(5,20,5)}"));
ok("pass 1156 is stated after 1155's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .term{background-color") > css.indexOf(".era-teletext:hover .term{background-color"));
ok("medieval sec-title clock restated with background-color (pass 1157)", css.includes(".era-medieval .sec-title{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,box-shadow .18s ease,background-color .18s ease}"));
ok("medieval sec-title ground warms on band hover (pass 1157)", css.includes(".era-medieval:hover .sec-title{background-color:rgb(247,233,197)}"));
ok("medieval sec-title ground warms further at the band press (pass 1158)", css.includes(".era-medieval:active .sec-title{background-color:rgb(250,237,205)}"));
ok("pass 1158 is stated after 1157's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .sec-title{background-color") > css.indexOf(".era-medieval:hover .sec-title{background-color"));
ok("source sec-title clock restated with background-color (pass 1159)", css.includes(".era-source .sec-title{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,background-color .18s ease}"));
ok("source sec-title ground lifts on band hover (pass 1159)", css.includes(".era-source:hover .sec-title{background-color:rgb(30,30,30)}"));
ok("source sec-title ground lifts further at the band press (pass 1160)", css.includes(".era-source:active .sec-title{background-color:rgb(38,38,38)}"));
ok("pass 1160 is stated after 1159's hover rung so the press wins the tie", css.indexOf(".era-source:active .sec-title{background-color") > css.indexOf(".era-source:hover .sec-title{background-color"));
ok("no letter-spacing rule reaches the pip-sb-sel itself (separator-dash kill, batch 58)", !/\.pip-sb-sel\{[^}]*letter-spacing:/.test(css) && !/era-fallout:(hover|active)[^{]*\.pip-sb-sel\{[^}]*letter-spacing:/.test(css));
ok("no letter-spacing or color band rung reaches the source row itself (children-own-both kill, batch 58)", !/era-source:(hover|active)[^{]*\.row\{[^}]*(letter-spacing|color):/.test(css));
ok("no letter-spacing band rung reaches the screed itself (treated-lines container kill, batch 58)", !/era-news:(hover|active)[^{]*\.screed\{[^}]*letter-spacing:/.test(css));
ok("no letter-spacing band rung reaches the doors door card itself (no-own-text kill, batch 58)", !/era-doors:(hover|active)[^{]*\.door\{[^}]*letter-spacing:/.test(css));
ok("no background band rung reaches the xp card itself (per-skin locked grounds kill, batch 58; narrowed batch 59 to the card itself — card children price their own grounds)", !/era-xp:(hover|active)[^{]*\.card(?::[a-z-]+(?:\([^)]*\))?)*\{[^}]*background-color:/.test(css));
ok("batch-58 touched clocks die under reduced motion (nine targets by standing kill-list entries; the detail door by its new entry)", rm.includes("body.t-gloss .era-fallout .pip-detail .door,")
  && rm.includes("body.t-gloss .era-fallout .pip-pane-title,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry-head,")
  && rm.includes("body.t-gloss .era-fallout .door .btn,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-head,")
  && rm.includes("body.t-gloss .era-fallout .pip-session-empty,")
  && rm.includes("body.t-gloss .era-teletext .term")
  && rm.includes("body.t-gloss .era-medieval .sec-title,")
  && rm.includes("body.t-gloss .era-source .sec-title,"));
ok("batch-57 touched clocks die under reduced motion (all ten targets by standing kill-list entries; no new entries needed)", rm.includes("body.t-gloss .era-fallout .pip-entry")
  && rm.includes("body.t-gloss .era-fallout .pip-device")
  && rm.includes("body.t-gloss .era-fallout .pip-session")
  && rm.includes("body.t-gloss .era-fallout .pip-statusbar")
  && rm.includes("body.t-gloss .era-fallout .pip-row-no")
  && rm.includes("body.t-gloss .era-medieval .scrap h3")
  && rm.includes("body.t-gloss .era-teletext .term li")
  && rm.includes("body.t-gloss .era-news .btn-ghost")
  && rm.includes("body.t-gloss .era-doors .door")
  && rm.includes("body.t-gloss .era-news .screed"));

ok("entry-cta btn clock restated with background-color (pass 1161)", css.includes(".era-fallout .pip-entry-cta .btn{transition:transform .16s ease,box-shadow .16s ease,filter .15s ease,background-color .2s ease}"));
ok("entry-cta btn ground warms on band hover (pass 1161)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-cta .btn{background-color:rgb(24,46,18)!important}"));
ok("entry-cta btn ground warms further at the band press (pass 1162)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-cta .btn{background-color:rgb(29,53,21)!important}"));
ok("pass 1162 is stated after 1161's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-cta .btn{background-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-cta .btn{background-color"));
ok("fbadge clock restated with background-color (pass 1163)", css.includes(".era-teletext .fbadge{transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease,letter-spacing .16s ease,text-shadow .16s ease,filter .16s ease,background-color .16s ease}"));
ok("fbadge ground cools on band hover (pass 1163)", css.includes(".era-teletext:hover .fbadge:not(:hover){background-color:rgb(233,244,253)}"));
ok("fbadge ground cools further at the band press (pass 1164)", css.includes(".era-teletext:active .fbadge:not(:hover):not(:active){background-color:rgb(226,239,252)}"));
ok("pass 1164 is stated after 1163's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .fbadge:not(:hover):not(:active){background-color") > css.indexOf(".era-teletext:hover .fbadge:not(:hover){background-color"));
ok("xp badge clock restated with background-color (pass 1165)", css.includes(".era-xp .card .badge{transition:transform .18s ease,box-shadow .18s ease,color .18s ease,letter-spacing .18s ease,text-shadow .18s ease,background-color .18s ease}"));
ok("xp badge ground cools on band hover (pass 1165)", css.includes(".era-xp:hover .card:not(:hover) .badge{background-color:rgb(233,244,253)}"));
ok("xp badge ground cools further at the band press (pass 1166)", css.includes(".era-xp:active .card:not(:hover):not(:active) .badge{background-color:rgb(226,239,252)}"));
ok("pass 1166 is stated after 1165's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .badge{background-color") > css.indexOf(".era-xp:hover .card:not(:hover) .badge{background-color"));
ok("source readout clock restated with background-color (pass 1167)", css.includes(".era-source .readout{transition:box-shadow .3s ease,background-color .3s ease}"));
ok("source readout ground lifts on band hover (pass 1167)", css.includes(".era-source:hover .readout:not(:hover){background-color:rgba(20,20,20,.55)}"));
ok("source readout ground lifts further at the band press (pass 1168)", css.includes(".era-source:active .readout:not(:hover):not(:active){background-color:rgba(28,28,28,.55)}"));
ok("pass 1168 is stated after 1167's hover rung so the press wins the tie", css.indexOf(".era-source:active .readout:not(:hover):not(:active){background-color") > css.indexOf(".era-source:hover .readout:not(:hover){background-color"));
ok("entry-head clock restated with background-color (pass 1169)", css.includes(".era-fallout .pip-entry-head{transition:text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,background-color .15s ease}"));
ok("entry-head ground wakes on band hover (pass 1169)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-head{background-color:rgba(125,255,138,.05)}"));
ok("entry-head ground deepens at the band press (pass 1170)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-head{background-color:rgba(125,255,138,.08)}"));
ok("pass 1170 is stated after 1169's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-head{background-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-head{background-color"));
ok("xp tabs clock restated with background-color (pass 1171)", css.includes(".era-xp .tabs{transition:border-color .2s ease,box-shadow .2s ease,background-color .2s ease}"));
ok("xp tabs ground firms on band hover (pass 1171)", css.includes(".era-xp:hover .tabs{background-color:rgba(236,233,216,.62)}"));
ok("xp tabs ground firms further at the band press (pass 1172)", css.includes(".era-xp:active .tabs{background-color:rgba(236,233,216,.74)}"));
ok("pass 1172 is stated after 1171's hover rung so the press wins the tie", css.indexOf(".era-xp:active .tabs{background-color") > css.indexOf(".era-xp:hover .tabs{background-color"));
ok("news sec-title clock restated with background-color (pass 1173)", css.includes(".era-news .sec-title{transition:color .18s ease,letter-spacing .2s ease,text-shadow .18s ease,filter .18s ease,background-color .18s ease}"));
ok("news sec-title ground wakes on band hover (pass 1173)", css.includes(".era-news:hover .sec-title{background-color:rgba(245,164,0,.08)}"));
ok("news sec-title ground deepens at the band press (pass 1174)", css.includes(".era-news:active .sec-title{background-color:rgba(245,164,0,.12)}"));
ok("pass 1174 is stated after 1173's hover rung so the press wins the tie", css.indexOf(".era-news:active .sec-title{background-color") > css.indexOf(".era-news:hover .sec-title{background-color"));
ok("sb-count clock restated with background-color (pass 1175)", css.includes(".era-fallout .pip-sb-count{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease,background-color .15s ease}"));
ok("sb-count ground wakes on band hover (pass 1175)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-count{background-color:rgba(125,255,138,.05)}"));
ok("sb-count ground deepens at the band press (pass 1176)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-count{background-color:rgba(125,255,138,.08)}"));
ok("pass 1176 is stated after 1175's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-count{background-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-count{background-color"));
ok("sb-clock clock restated with background-color (pass 1177)", css.includes(".era-fallout .pip-sb-clock{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease,background-color .15s ease}"));
ok("sb-clock ground wakes on band hover (pass 1177)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-clock{background-color:rgba(125,255,138,.05)}"));
ok("sb-clock ground deepens at the band press (pass 1178)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-clock{background-color:rgba(125,255,138,.08)}"));
ok("pass 1178 is stated after 1177's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-clock{background-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-clock{background-color"));
ok("tank-hint ground deepens its tint on band hover (pass 1179; clock already carries background, no restate)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{background-color:rgba(213,241,255,.55)}"));
ok("tank-hint ground deepens further at the band press (pass 1180)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{background-color:rgba(190,233,255,.55)}"));
ok("pass 1180 is stated after 1179's hover rung so the press wins the tie", css.indexOf(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{background-color") > css.indexOf(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{background-color"));
ok("no background band rung reaches the pip readout text (parent-ground kill, batch 59)", !/era-fallout:(hover|active)[^{]*\.pip-readout-text\{[^}]*background-color:/.test(css));
ok("the gloss stat .src band tracking pair stands (passes 832/833 own the channel, batch 59 census correction)", css.includes(".era-gloss:hover .stats .stat:not(:active) .src{letter-spacing:2.05px}") && css.includes(".era-gloss:active .stats .stat:not(:active) .src{letter-spacing:2.2px}"));
ok("no background band rung reaches the source readout rows' name or val (row-ground kill, batch 59)", !/era-source:(hover|active)[^{]*\.readout[^{]*\.(name|val)\{[^}]*background-color:/.test(css));
ok("door h3 clock restated with background-color (pass 1181)", css.includes(".era-fallout .door h3{transition:background-size .3s ease,color .3s ease,text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,background-color .18s ease}"));
ok("door h3 ground wakes on band hover (pass 1181)", css.includes(".era-fallout:hover .door:not(:hover) h3{background-color:rgba(125,255,138,.05)}"));
ok("door h3 ground deepens at the band press (pass 1182)", css.includes(".era-fallout:active .door:not(:hover) h3{background-color:rgba(125,255,138,.08)}"));
ok("pass 1182 is stated after 1181's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) h3{background-color") > css.indexOf(".era-fallout:hover .door:not(:hover) h3{background-color"));
ok("sb-name clock restated with background-color (pass 1183)", css.includes(".era-fallout .pip-sb-name{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease,background-color .15s ease}"));
ok("sb-name ground wakes on band hover (pass 1183)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-name{background-color:rgba(255,176,0,.05)}"));
ok("sb-name ground deepens at the band press (pass 1184)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-name{background-color:rgba(255,176,0,.08)}"));
ok("pass 1184 is stated after 1183's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-name{background-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-name{background-color"));
ok("sb-sel clock restated with background-color (pass 1185)", css.includes(".era-fallout .pip-sb-sel{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease,box-shadow .15s ease,background-color .15s ease}"));
ok("sb-sel ground wakes on band hover (pass 1185)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel{background-color:rgba(125,255,138,.05)}"));
ok("sb-sel ground deepens at the band press (pass 1186)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel{background-color:rgba(125,255,138,.08)}"));
ok("pass 1186 is stated after 1185's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel{background-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel{background-color"));
ok("pip-list clock restated with background-color (pass 1187)", css.includes(".era-fallout .pip-list{transition:box-shadow .2s ease,background-color .2s ease}"));
ok("pip-list ground lifts on band hover (pass 1187)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-list{background-color:rgb(17,30,17)}"));
ok("pip-list ground lifts further at the band press (pass 1188)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-list{background-color:rgb(21,36,21)}"));
ok("pass 1188 is stated after 1187's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-list{background-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-list{background-color"));
ok("w95-b ground lifts on band hover (pass 1189; clock already carries background, no restate)", css.includes(".era-doors:hover .door:not(:hover) .w95-b{background-color:rgb(199,199,199)}"));
ok("w95-b ground lifts further at the band press (pass 1190)", css.includes(".era-doors:active .door:not(:hover):not(:active) .w95-b{background-color:rgb(205,205,205)}"));
ok("pass 1190 is stated after 1189's hover rung so the press wins the tie", css.indexOf(".era-doors:active .door:not(:hover):not(:active) .w95-b{background-color") > css.indexOf(".era-doors:hover .door:not(:hover) .w95-b{background-color"));
ok("brutal cell ground warms on band hover (pass 1191; clock already carries background-color, no restate)", css.includes(".era-brutal:hover .cell:not(:hover){background-color:rgb(245,241,230)}"));
ok("brutal cell ground warms further at the band press (pass 1192)", css.includes(".era-brutal:active .cell:not(:hover):not(:active){background-color:rgb(236,229,208)}"));
ok("pass 1192 is stated after 1191's hover rung so the press wins the tie", css.indexOf(".era-brutal:active .cell:not(:hover):not(:active){background-color") > css.indexOf(".era-brutal:hover .cell:not(:hover){background-color"));
ok("stamp clock restated with background-color (pass 1193)", css.includes(".era-medieval .stamp{transition:transform .3s ease,box-shadow .3s ease,text-shadow .18s ease,letter-spacing .18s ease,filter .3s ease,border-color .18s ease,background-color .18s ease}"));
ok("stamp ground wakes on band hover (pass 1193, !important over pass3.css:447's lock)", css.includes(".era-medieval:hover .stamp{background-color:rgba(190,140,60,.1)!important}"));
ok("stamp ground deepens at the band press (pass 1194)", css.includes(".era-medieval:active .stamp{background-color:rgba(190,140,60,.16)!important}"));
ok("pass 1194 is stated after 1193's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .stamp{background-color") > css.indexOf(".era-medieval:hover .stamp{background-color"));
ok("xp idx clock restated with background-color (pass 1195)", css.includes(".era-xp .card .idx{transition:letter-spacing .18s ease,text-shadow .15s ease,color .18s ease,filter .18s ease,background-color .18s ease}"));
ok("xp idx ground wakes on band hover (pass 1195)", css.includes(".era-xp:hover .card:not(:hover) .idx{background-color:rgba(37,107,30,.06)}"));
ok("xp idx ground deepens at the band press (pass 1196)", css.includes(".era-xp:active .card:not(:hover):not(:active) .idx{background-color:rgba(37,107,30,.1)}"));
ok("pass 1196 is stated after 1195's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .idx{background-color") > css.indexOf(".era-xp:hover .card:not(:hover) .idx{background-color"));
ok("news sec-note clock restated with background-color (pass 1197)", css.includes(".era-news .sec-note{transition:color .15s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,background-color .18s ease}"));
ok("news sec-note ground wakes on band hover (pass 1197)", css.includes(".era-news:hover .sec-note{background-color:rgba(245,164,0,.08)}"));
ok("news sec-note ground deepens at the band press (pass 1198)", css.includes(".era-news:active .sec-note{background-color:rgba(245,164,0,.12)}"));
ok("pass 1198 is stated after 1197's hover rung so the press wins the tie", css.indexOf(".era-news:active .sec-note{background-color") > css.indexOf(".era-news:hover .sec-note{background-color"));
ok("counter-strip clock restated with background-color (pass 1199)", css.includes(".era-brutal .counter-strip{transition:box-shadow .25s ease,background-color .25s ease}"));
ok("counter-strip ground warms on band hover (pass 1199)", css.includes(".era-brutal:hover .counter-strip{background-color:rgb(250,248,243)}"));
ok("counter-strip ground warms further at the band press (pass 1200)", css.includes(".era-brutal:active .counter-strip{background-color:rgb(245,241,230)}"));
ok("pass 1200 is stated after 1199's hover rung so the press wins the tie", css.indexOf(".era-brutal:active .counter-strip{background-color") > css.indexOf(".era-brutal:hover .counter-strip{background-color"));
ok("no background band rung reaches the xp-bar or xp-name (gradient-surface kill, batch 60)", !/era-xp:(hover|active)[^{]*\.(xp-bar|xp-name)\{[^}]*background-color:/.test(css));
ok("no background band rung reaches the xp sec-title (gradient phantom kill, batch 60)", !/era-xp:(hover|active)[^{]*\.sec-title\{[^}]*background-color:/.test(css));
ok("no background band rung reaches the body-copy family (parent-ground kill, batch 60)", !/era-fallout:(hover|active)[^{]*\.pip-entry[^{]* p\{[^}]*background-color:/.test(css) && !/era-fallout:(hover|active)[^{]*\.door[^{]* p\{[^}]*background-color:/.test(css) && !/era-teletext:(hover|active)[^{]*\.term[^{]* p\{[^}]*background-color:/.test(css));
ok("no background band rung reaches the teletext prompt (AA kill, batch 60)", !/era-teletext:(hover|active)[^{]*\.prompt\{[^}]*background-color:/.test(css));
ok("no background band rung reaches the sb-sel children (cell-ground kill, batch 60)", !/era-fallout:(hover|active)[^{]*\.pip-sb-sel-(name|no)\{[^}]*background-color:/.test(css));
ok("batch-60 touched clocks die under reduced motion (nine targets by standing kill-list entries; the w95-b by its new entry)", rm.includes("body.t-gloss .era-fallout .door h3,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-name,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-sel,")
  && rm.includes("body.t-gloss .era-fallout .pip-list{")
  && rm.includes("body.t-gloss .era-doors .w95-b{transition:none!important}")
  && rm.includes("body.t-gloss .era-brutal .cell,")
  && rm.includes("body.t-gloss .era-brutal .counter-strip,")
  && rm.includes("body.t-gloss .era-medieval .stamp,")
  && rm.includes("body.t-gloss .era-xp .card .idx,")
  && rm.includes("body.t-gloss .era-news .sec-note,"));
ok("batch-59 touched clocks die under reduced motion (all ten targets by standing kill-list entries; no new entries needed)", rm.includes("body.t-gloss .era-fallout .pip-entry-cta .btn,")
  && rm.includes("body.t-gloss .era-teletext .fbadge,")
  && rm.includes("body.t-gloss .era-xp .card .badge,")
  && rm.includes("body.t-gloss .era-source .readout,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry-head,")
  && rm.includes("body.t-gloss .era-xp .tabs{")
  && rm.includes("body.t-gloss .era-news .sec-title,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-count,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-clock,")
  && rm.includes(".tank-hint,"));


/* ---------- batch 61 (passes 1201-1220) ---------- */
ok("source sec-note clock restated with background-color (pass 1201)", css.includes(".era-source .sec-note{transition:color .15s ease,text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,background-color .18s ease}"));
ok("source sec-note ground wakes on band hover (pass 1201)", css.includes(".era-source:hover .sec-note{background-color:rgb(30,30,30)}"));
ok("source sec-note ground lifts at the band press (pass 1202)", css.includes(".era-source:active .sec-note{background-color:rgb(38,38,38)}"));
ok("pass 1202 is stated after 1201's hover rung so the press wins the tie", css.indexOf(".era-source:active .sec-note{background-color") > css.indexOf(".era-source:hover .sec-note{background-color"));
ok("medieval sec-note clock restated with color and background-color (pass 1203)", css.includes(".era-medieval .sec-note{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,color .18s ease,background-color .18s ease}"));
ok("medieval sec-note ground wakes on band hover (pass 1203)", css.includes(".era-medieval:hover .sec-note{background-color:rgb(247,233,197)}"));
ok("medieval sec-note ground warms at the band press (pass 1204)", css.includes(".era-medieval:active .sec-note{background-color:rgb(250,237,205)}"));
ok("pass 1204 is stated after 1203's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .sec-note{background-color") > css.indexOf(".era-medieval:hover .sec-note{background-color"));
ok("fallout sec-note clock restated with background-color (pass 1205)", css.includes(".era-fallout .sec-note{transition:color .18s ease,text-shadow .2s ease,letter-spacing .2s ease,filter .2s ease,background-color .2s ease}"));
ok("fallout sec-note ground wakes on band hover (pass 1205)", css.includes(".era-fallout:hover .sec-note{background-color:rgba(125,255,138,.05)}"));
ok("fallout sec-note ground deepens at the band press (pass 1206)", css.includes(".era-fallout:active .sec-note{background-color:rgba(125,255,138,.08)}"));
ok("pass 1206 is stated after 1205's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .sec-note{background-color") > css.indexOf(".era-fallout:hover .sec-note{background-color"));
ok("xp sec-note clock restated with background-color (pass 1207)", css.includes(".era-xp .sec-note{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,background-color .18s ease}"));
ok("xp sec-note ground deepens on band hover (pass 1207)", css.includes(".era-xp:hover .sec-note{background-color:rgba(0,51,153,.35)}"));
ok("xp sec-note ground deepens further at the band press (pass 1208)", css.includes(".era-xp:active .sec-note{background-color:rgba(0,51,153,.5)}"));
ok("pass 1208 is stated after 1207's hover rung so the press wins the tie", css.indexOf(".era-xp:active .sec-note{background-color") > css.indexOf(".era-xp:hover .sec-note{background-color"));
ok("screed big clock restated with background-color (pass 1209)", css.includes(".era-news .screed .big{transition:color .25s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,background-color .18s ease}"));
ok("screed big ground wakes on band hover (pass 1209)", css.includes(".era-news:hover .screed .big{background-color:rgba(245,164,0,.08)}"));
ok("screed big ground deepens at the band press (pass 1210)", css.includes(".era-news:active .screed .big{background-color:rgba(245,164,0,.12)}"));
ok("pass 1210 is stated after 1209's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed .big{background-color") > css.indexOf(".era-news:hover .screed .big{background-color"));
ok("pip-sb-sel-name clock restated with color (pass 1211)", css.includes(".era-fallout .pip-sb-sel-name{transition:letter-spacing .15s ease,text-shadow .15s ease,color .15s ease}"));
ok("pip-sb-sel-name ink brightens on band hover (pass 1211)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel-name{color:rgb(186,243,193)}"));
ok("pip-sb-sel-name ink brightens further at the band press (pass 1212)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel-name{color:rgb(205,252,214)}"));
ok("pass 1212 is stated after 1211's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel-name{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel-name{color"));
ok("pip-sb-sel-no clock restated with color (pass 1213)", css.includes(".era-fallout .pip-sb-sel-no{transition:text-shadow .15s ease,letter-spacing .15s ease,color .15s ease}"));
ok("pip-sb-sel-no ink brightens on band hover (pass 1213)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel-no{color:rgb(186,243,193)}"));
ok("pip-sb-sel-no ink brightens further at the band press (pass 1214)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel-no{color:rgb(205,252,214)}"));
ok("pass 1214 is stated after 1213's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel-no{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel-no{color"));
ok("pip-readout-name clock restated with color (pass 1215)", css.includes(".era-fallout .pip-readout-name{transition:letter-spacing .15s ease,filter .15s ease,color .15s ease}"));
ok("pip-readout-name ink brightens on band hover (pass 1215)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-name{color:rgb(255,190,64)}"));
ok("pip-readout-name ink brightens further at the band press (pass 1216)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-name{color:rgb(255,204,102)}"));
ok("pass 1216 is stated after 1215's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout-name{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout-name{color"));
ok("pip-readout-no clock restated with color (pass 1217)", css.includes(".era-fallout .pip-readout-no{transition:text-shadow .15s ease,filter .15s ease,color .15s ease}"));
ok("pip-readout-no ink brightens on band hover (pass 1217)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-no{color:rgb(255,190,64)}"));
ok("pip-readout-no ink brightens further at the band press (pass 1218)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-no{color:rgb(255,204,102)}"));
ok("pass 1218 is stated after 1217's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout-no{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout-no{color"));
ok("medieval sec-note ink deepens on band hover (pass 1219; clock restated at 1203)", css.includes(".era-medieval:hover .sec-note{color:rgb(84,60,26)}"));
ok("medieval sec-note ink deepens further at the band press (pass 1220)", css.includes(".era-medieval:active .sec-note{color:rgb(73,50,20)}"));
ok("pass 1220 is stated after 1219's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .sec-note{color") > css.indexOf(".era-medieval:hover .sec-note{color"));
ok("no background band rung reaches the tank frame, wrap or rivets (separating-read kills, batch 61)", !/era-aero:(hover|active)[^{]*\.tank-(frame|wrap|rivets)\{[^}]*background-color:/.test(css));
ok("no background band rung reaches the source blink (blink-cycle kill, batch 61)", !/era-source:(hover|active)[^{]*\.blink\{[^}]*background-color:/.test(css));
ok("no background band rung reaches the xp taskbar family (gradient phantoms + xp-task AA kill, batch 61)", !/era-xp:(hover|active)[^{]*\.(xp-b|tab|xp-start|xp-tray|xp-taskbar|xp-task)\{[^}]*background-color:/.test(css));
ok("no background band rung reaches the medieval entry-no (AA kill, batch 61)", !/era-medieval:(hover|active)[^{]*\.entry-no\{[^}]*background-color:/.test(css));
ok("no background band rung reaches the doors door p (no-bar phantom + body-copy kills, batch 61)", !/era-doors:(hover|active)[^{]*\.door[^{]* p\{[^}]*background-color:/.test(css));
ok("no background band rung reaches the medieval scrap p (body-copy family, batch 61)", !/era-medieval:(hover|active)[^{]*\.scrap[^{]* p\{[^}]*background-color:/.test(css));
ok("batch-61 touched clocks die under reduced motion (all nine targets by standing kill-list entries; no new entries needed)", rm.includes("body.t-gloss .era-source .sec-note,")
  && rm.includes("body.t-gloss .era-medieval .sec-note,")
  && rm.includes("body.t-gloss .era-xp .sec-note,")
  && rm.includes("body.t-gloss .era-fallout .sec-note,")
  && rm.includes("body.t-gloss .era-news .screed .big,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-sel-name,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-sel-no,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-name,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-no,"));

/* ---------- batch 62 (passes 1221-1240) ---------- */
ok("scrap h3 ink deepens on band hover (pass 1221; clock already carried color)", css.includes(".era-medieval:hover .scrap h3{color:rgb(66,42,19)}"));
ok("scrap h3 ink deepens further at the band press (pass 1222)", css.includes(".era-medieval:active .scrap h3{color:rgb(58,36,15)}"));
ok("pass 1222 is stated after 1221's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap h3{color") > css.indexOf(".era-medieval:hover .scrap h3{color"));
ok("entry-no ink deepens on band hover (pass 1223; clock already carried color)", css.includes(".era-medieval:hover .entry-no{color:rgb(9,104,174)}"));
ok("entry-no ink deepens further at the band press (pass 1224)", css.includes(".era-medieval:active .entry-no{color:rgb(7,90,152)}"));
ok("pass 1224 is stated after 1223's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .entry-no{color") > css.indexOf(".era-medieval:hover .entry-no{color"));
ok("pip-sb-name clock restated with color (pass 1225)", css.includes(".era-fallout .pip-sb-name{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease,background-color .15s ease,color .15s ease}"));
ok("pip-sb-name ink brightens on band hover (pass 1225)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-name{color:rgb(255,190,64)}"));
ok("pip-sb-name ink brightens further at the band press (pass 1226)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-name{color:rgb(255,204,102)}"));
ok("pass 1226 is stated after 1225's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-name{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-name{color"));
ok("pip-sb-count clock restated with color (pass 1227)", css.includes(".era-fallout .pip-sb-count{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease,background-color .15s ease,color .15s ease}"));
ok("pip-sb-count ink brightens on band hover (pass 1227)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-count{color:rgb(160,255,170)}"));
ok("pip-sb-count ink brightens further at the band press (pass 1228)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-count{color:rgb(186,255,196)}"));
ok("pass 1228 is stated after 1227's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-count{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-count{color"));
ok("pip-sb-clock clock restated with color (pass 1229)", css.includes(".era-fallout .pip-sb-clock{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease,background-color .15s ease,color .15s ease}"));
ok("pip-sb-clock ink brightens on band hover (pass 1229)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-clock{color:rgb(125,255,138)}"));
ok("pip-sb-clock ink brightens further at the band press (pass 1230)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-clock{color:rgb(160,255,170)}"));
ok("pass 1230 is stated after 1229's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-clock{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-clock{color"));
ok("pip-pane-title ink brightens on band hover (pass 1231; clock already carried color)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-pane-title{color:rgb(125,255,138)}"));
ok("pip-pane-title ink brightens further at the band press (pass 1232)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-pane-title{color:rgb(160,255,170)}"));
ok("pass 1232 is stated after 1231's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-pane-title{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-pane-title{color"));
ok("pip-session-empty clock restated with color (pass 1233)", css.includes(".era-fallout .pip-session-empty{transition:text-shadow .15s ease,filter .15s ease,letter-spacing .15s ease,background-color .15s ease,color .15s ease}"));
ok("pip-session-empty ink brightens on band hover (pass 1233)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-empty{color:rgb(125,255,138)}"));
ok("pip-session-empty ink brightens further at the band press (pass 1234)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-empty{color:rgb(160,255,170)}"));
ok("pass 1234 is stated after 1233's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session-empty{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session-empty{color"));
ok("pip-sb-sel glow wakes on band hover (pass 1235; clock already carried text-shadow)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel{text-shadow:0 0 6px rgba(125,255,138,.45)}"));
ok("pip-sb-sel glow deepens at the band press (pass 1236)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel{text-shadow:0 0 9px rgba(125,255,138,.65)}"));
ok("pass 1236 is stated after 1235's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel{text-shadow") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel{text-shadow"));
ok("pip-sb-sel clock restated with border-color (pass 1237)", css.includes(".era-fallout .pip-sb-sel{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease,box-shadow .15s ease,background-color .15s ease,border-color .15s ease}"));
ok("pip-sb-sel divider brightens on band hover (pass 1237)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel{border-color:rgb(88,138,88)}"));
ok("pip-sb-sel divider brightens further at the band press (pass 1238)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel{border-color:rgb(118,168,118)}"));
ok("pass 1238 is stated after 1237's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel{border-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel{border-color"));
ok("tank-hint clock restated with box-shadow (pass 1239)", css.includes(".tank-hint{transition:background .3s ease,border-color .45s ease,color .3s ease,opacity .3s ease,letter-spacing .3s ease,filter .3s ease,box-shadow .3s ease}"));
ok("tank-hint halo wakes on band hover (pass 1239)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{box-shadow:0 0 18px rgba(64,200,220,.45)}"));
ok("tank-hint halo deepens at the band press (pass 1240)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{box-shadow:0 0 26px rgba(64,200,220,.6)}"));
ok("pass 1240 is stated after 1239's hover rung so the press wins the tie", css.indexOf(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{box-shadow") > css.indexOf(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{box-shadow"));
ok("no background band rung reaches the hero kicker or the gloss stat (unpriceable-AA kills, batch 62)", !/era-gloss:(hover|active)[^{]*\.(kicker|stat)\{[^}]*background-color:/.test(css));
ok("no text-shadow band rung reaches the fallout door .btn (batch-57 closure, scope settled batch 62)", !/era-fallout:(hover|active)[^{]*\.door[^{]*\.btn\{[^}]*text-shadow:/.test(css));
ok("no box-shadow band rung reaches the source sec-title (leaf-heading judgment, batch 62)", !/era-source:(hover|active)[^{]*\.sec-title\{[^}]*box-shadow:/.test(css));
ok("batch-62 touched clocks die under reduced motion (all nine targets by standing kill-list entries; no new entries needed)", rm.includes("body.t-gloss .era-medieval .scrap h3,")
  && rm.includes("body.t-gloss .era-medieval .entry-no,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-name,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-count,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-clock,")
  && rm.includes("body.t-gloss .era-fallout .pip-pane-title,")
  && rm.includes("body.t-gloss .era-fallout .pip-session-empty,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-sel,")
  && rm.includes(".tank-hint,"));

/* ---------- batch 63 (passes 1241-1260) ---------- */
ok("stamp clock restated with color (pass 1241)", css.includes(".era-medieval .stamp{transition:transform .3s ease,box-shadow .3s ease,text-shadow .18s ease,letter-spacing .18s ease,filter .3s ease,border-color .18s ease,background-color .18s ease,color .18s ease}"));
ok("stamp ink deepens on band hover (pass 1241; !important over pass3.css:447's lock, the border pair's precedent)", css.includes(".era-medieval:hover .stamp{color:rgb(110,26,26)!important}"));
ok("stamp ink deepens further at the band press (pass 1242)", css.includes(".era-medieval:active .stamp{color:rgb(94,20,20)!important}"));
ok("pass 1242 is stated after 1241's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .stamp{color") > css.indexOf(".era-medieval:hover .stamp{color"));
ok("tank-hint border brightens on band hover, wrap held out (pass 1243; clock already carried border-color)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{border-color:rgba(255,255,255,.8)}"));
ok("tank-hint border brightens further at the band press, wrap held out (pass 1244)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{border-color:rgba(255,255,255,.92)}"));
ok("pass 1244 is stated after 1243's hover rung so the press wins the tie", css.indexOf(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{border-color") > css.indexOf(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{border-color"));
ok("fbadge clock restated with color (pass 1245)", css.includes(".era-teletext .fbadge{transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease,letter-spacing .16s ease,text-shadow .16s ease,filter .16s ease,background-color .16s ease,color .16s ease}"));
ok("fbadge ink deepens on band hover (pass 1245)", css.includes(".era-teletext:hover .fbadge:not(:hover){color:rgb(64,86,100)}"));
ok("fbadge ink deepens further at the band press (pass 1246)", css.includes(".era-teletext:active .fbadge:not(:hover):not(:active){color:rgb(48,66,78)}"));
ok("pass 1246 is stated after 1245's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .fbadge:not(:hover):not(:active){color") > css.indexOf(".era-teletext:hover .fbadge:not(:hover){color"));
ok("medieval sec-title clock restated with color (pass 1247)", css.includes(".era-medieval .sec-title{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,box-shadow .18s ease,background-color .18s ease,color .18s ease}"));
ok("medieval sec-title ink deepens on band hover (pass 1247)", css.includes(".era-medieval:hover .sec-title{color:rgb(66,42,19)}"));
ok("medieval sec-title ink deepens further at the band press (pass 1248)", css.includes(".era-medieval:active .sec-title{color:rgb(58,36,15)}"));
ok("pass 1248 is stated after 1247's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .sec-title{color") > css.indexOf(".era-medieval:hover .sec-title{color"));
ok("brutal cell b ink deepens on band hover (pass 1249; clock already carried color)", css.includes(".era-brutal:hover .cell:not(:hover) b{color:rgb(9,104,174)}"));
ok("brutal cell b ink deepens further at the band press (pass 1250)", css.includes(".era-brutal:active .cell:not(:hover):not(:active) b{color:rgb(7,90,152)}"));
ok("pass 1250 is stated after 1249's hover rung so the press wins the tie", css.indexOf(".era-brutal:active .cell:not(:hover):not(:active) b{color") > css.indexOf(".era-brutal:hover .cell:not(:hover) b{color"));
ok("pip-readout-head clock restated with color (pass 1251)", css.includes(".era-fallout .pip-readout-head{transition:text-shadow .15s ease,letter-spacing .18s ease,background-color .15s ease,color .15s ease}"));
ok("pip-readout-head ink brightens on band hover (pass 1251)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-head{color:rgb(255,190,64)}"));
ok("pip-readout-head ink brightens further at the band press (pass 1252)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-head{color:rgb(255,204,102)}"));
ok("pass 1252 is stated after 1251's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout-head{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout-head{color"));
ok("pip-entry-no clock restated with color (pass 1253)", css.includes(".era-fallout .pip-entry-no{transition:text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,color .15s ease}"));
ok("pip-entry-no ink brightens on band hover (pass 1253)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-no{color:rgb(255,190,64)}"));
ok("pip-entry-no ink brightens further at the band press (pass 1254)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-no{color:rgb(255,204,102)}"));
ok("pass 1254 is stated after 1253's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-no{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-no{color"));
ok("xp idx ink deepens on band hover (pass 1255; clock already carried color)", css.includes(".era-xp:hover .card:not(:hover) .idx{color:rgb(31,92,25)}"));
ok("xp idx ink deepens further at the band press (pass 1256)", css.includes(".era-xp:active .card:not(:hover):not(:active) .idx{color:rgb(26,78,21)}"));
ok("pass 1256 is stated after 1255's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .idx{color") > css.indexOf(".era-xp:hover .card:not(:hover) .idx{color"));
ok("xp card p ink deepens on band hover (pass 1257; clock already carried color; ground kill is a different channel)", css.includes(".era-xp:hover .card:not(:hover) p{color:rgb(31,92,25)}"));
ok("xp card p ink deepens further at the band press (pass 1258)", css.includes(".era-xp:active .card:not(:hover):not(:active) p{color:rgb(26,78,21)}"));
ok("pass 1258 is stated after 1257's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) p{color") > css.indexOf(".era-xp:hover .card:not(:hover) p{color"));
ok("teletext term li b ink brightens on band hover (pass 1259; clock already carried color; ground kill is a different channel)", css.includes(".era-teletext:hover .term li:not(:hover) b{color:rgb(110,255,255)}"));
ok("teletext term li b ink brightens further at the band press (pass 1260)", css.includes(".era-teletext:active .term li:not(:hover):not(:active) b{color:rgb(170,255,255)}"));
ok("pass 1260 is stated after 1259's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .term li:not(:hover):not(:active) b{color") > css.indexOf(".era-teletext:hover .term li:not(:hover) b{color"));
ok("no text-shadow band rung reaches the w95-b (pseudo-glyph phantom kill, batch 63)", !/era-doors:(hover|active)[^{]*\.w95-b\{[^}]*text-shadow:/.test(css));
ok("batch-63 touched clocks die under reduced motion (all ten targets by standing kill-list entries; no new entries needed)", rm.includes("body.t-gloss .era-medieval .stamp,")
  && rm.includes(".tank-hint,")
  && rm.includes("body.t-gloss .era-teletext .fbadge,")
  && rm.includes("body.t-gloss .era-medieval .sec-title,")
  && rm.includes("body.t-gloss .era-brutal .cell b,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-head,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry-no,")
  && rm.includes("body.t-gloss .era-xp .card .idx,")
  && rm.includes("body.t-gloss .era-xp .card p,")
  && rm.includes("body.t-gloss .era-teletext .term li b{transition:none!important}"));

/* ---------- batch 64 (passes 1261-1280) ---------- */
ok("sb-sel clock restated with color (pass 1261)", css.includes(".era-fallout .pip-sb-sel{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease,box-shadow .15s ease,background-color .15s ease,border-color .15s ease,color .15s ease}"));
ok("sb-sel separator ink brightens on band hover (pass 1261; the cell's only own text node is the separator, separating read probe64)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel{color:rgb(186,243,193)}"));
ok("sb-sel separator ink brightens further at the band press (pass 1262)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel{color:rgb(205,252,214)}"));
ok("pass 1262 is stated after 1261's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel{color"));
ok("plain scrap copy ink deepens on band hover (pass 1263; entry-no excluded by name, its 1223/1224 seat kept; clock already carried color)", css.includes(".era-medieval:hover .scrap:not(:hover) p:not(.entry-no){color:rgb(13,37,49)}"));
ok("plain scrap copy ink deepens further at the band press (pass 1264)", css.includes(".era-medieval:active .scrap:not(:hover):not(:active) p:not(.entry-no){color:rgb(9,28,38)}"));
ok("pass 1264 is stated after 1263's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap:not(:hover):not(:active) p:not(.entry-no){color") > css.indexOf(".era-medieval:hover .scrap:not(:hover) p:not(.entry-no){color"));
ok("xp badge ink deepens on band hover (pass 1265; clock already carried color)", css.includes(".era-xp:hover .card:not(:hover) .badge{color:rgb(24,107,45)}"));
ok("xp badge ink deepens further at the band press (pass 1266; endpoint is pass 552's card-press ink)", css.includes(".era-xp:active .card:not(:hover):not(:active) .badge{color:rgb(19,92,38)}"));
ok("pass 1266 is stated after 1265's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .badge{color") > css.indexOf(".era-xp:hover .card:not(:hover) .badge{color"));
ok("door no clock restated with color (pass 1267)", css.includes(".era-fallout .pip-detail .door .no{transition:text-shadow .15s ease,color .15s ease}"));
ok("fallout door no ink brightens on band hover (pass 1267; fresh stack read doorno64; the .no filter/sheen closure is a different channel)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-detail .door:not(:hover) .no{color:rgb(255,190,64)}"));
ok("fallout door no ink brightens further at the band press (pass 1268)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-detail .door:not(:hover):not(:active) .no{color:rgb(255,204,102)}"));
ok("pass 1268 is stated after 1267's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-detail .door:not(:hover):not(:active) .no{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-detail .door:not(:hover) .no{color"));
ok("teletext term li a ink brightens on band hover (pass 1269; clock already carried color; the li children's ground kill is a different channel)", css.includes(".era-teletext:hover .term li:not(:hover) a{color:rgb(110,255,255)}"));
ok("teletext term li a ink brightens further at the band press (pass 1270)", css.includes(".era-teletext:active .term li:not(:hover):not(:active) a{color:rgb(170,255,255)}"));
ok("pass 1270 is stated after 1269's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .term li:not(:hover):not(:active) a{color") > css.indexOf(".era-teletext:hover .term li:not(:hover) a{color"));
ok("fallout door p ink brightens on band hover (pass 1271; !important over the base .door p lock, probe64c; clock already carried color)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-detail .door:not(:hover) p{color:rgb(186,241,192)!important}"));
ok("fallout door p ink brightens further at the band press (pass 1272)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-detail .door:not(:hover):not(:active) p{color:rgb(201,245,205)!important}"));
ok("pass 1272 is stated after 1271's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-detail .door:not(:hover):not(:active) p{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-detail .door:not(:hover) p{color"));
ok("pip-entry-head clock restated with color (pass 1273)", css.includes(".era-fallout .pip-entry-head{transition:text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,background-color .15s ease,color .15s ease}"));
ok("pip-entry-head ink brightens on band hover (pass 1273)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-head{color:rgb(142,255,156)}"));
ok("pip-entry-head ink brightens further at the band press (pass 1274)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-head{color:rgb(157,255,169)}"));
ok("pass 1274 is stated after 1273's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-head{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-head{color"));
ok("pip-entry-cta clock restated with color (pass 1275)", css.includes(".era-fallout .pip-entry-cta .btn{transition:transform .16s ease,box-shadow .16s ease,filter .15s ease,background-color .2s ease,color .15s ease}"));
ok("pip-entry-cta ink brightens on band hover (pass 1275; !important over the base .era-fallout .btn lock, probe64c)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-cta .btn{color:rgb(255,190,64)!important}"));
ok("pip-entry-cta ink brightens further at the band press (pass 1276)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-cta .btn{color:rgb(255,204,102)!important}"));
ok("pass 1276 is stated after 1275's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-cta .btn{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-cta .btn{color"));
ok("news screed p ink deepens on band hover (pass 1277; clock already carried color; ground kill is a different channel)", css.includes(".era-news:hover .screed p{color:rgb(13,37,49)}"));
ok("news screed p ink deepens further at the band press (pass 1278)", css.includes(".era-news:active .screed p{color:rgb(9,28,38)}"));
ok("pass 1278 is stated after 1277's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed p{color") > css.indexOf(".era-news:hover .screed p{color"));
ok("news btn-ghost ink deepens on band hover (pass 1279; clock already carried color)", css.includes(".era-news:hover .screed .btn-ghost:not(:hover){color:rgb(13,37,49)}"));
ok("news btn-ghost ink deepens further at the band press (pass 1280)", css.includes(".era-news:active .screed .btn-ghost:not(:hover):not(:active){color:rgb(9,28,38)}"));
ok("pass 1280 is stated after 1279's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed .btn-ghost:not(:hover):not(:active){color") > css.indexOf(".era-news:hover .screed .btn-ghost:not(:hover){color"));
ok("no color band rung reaches the btn-yellow inks (floor-ink judgment kill, batch 64)", !/era-(news|medieval):(hover|active)[^{]*\.btn-yellow\{[^}]*color:/.test(css));
ok("no color band rung reaches the pip-row name/no inks (floor-ink judgment kill, batch 64)", !/era-fallout:(hover|active)[^{]*\.pip-row-(name|no)\{[^}]*color:/.test(css));
ok("batch-64 touched clocks die under reduced motion (all ten targets by standing kill-list entries; no new entries needed)", rm.includes("body.t-gloss .era-fallout .pip-sb-sel,")
  && rm.includes("body.t-gloss .era-medieval .scrap p,")
  && rm.includes("body.t-gloss .era-xp .card .badge,")
  && rm.includes("body.t-gloss .era-fallout .door .no,")
  && rm.includes("body.t-gloss .era-teletext .term li a{transition:none!important}")
  && rm.includes("body.t-gloss .era-fallout .pip-detail .door p,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry-head,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry-cta .btn,")
  && rm.includes("body.t-gloss .era-news .screed p,")
  && rm.includes("body.t-gloss .era-news .screed .btn-ghost,"));

/* ---------- batch 65 (passes 1281-1300) ---------- */
ok("door btn clock restated with color + border-color (pass 1281)", css.includes(".era-fallout .pip-detail .door .btn{transition:box-shadow .2s ease,filter .15s ease,text-shadow .2s ease,letter-spacing .2s ease,background-color .2s ease,color .15s ease,border-color .15s ease}"));
ok("fallout door btn ink brightens on band hover (pass 1281; queue item 2, fresh stack read probe65; !important over the base .btn lock; the text-shadow closure is a different channel)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-detail .door:not(:hover) .btn{color:rgb(255,190,64)!important}"));
ok("fallout door btn ink brightens further at the band press (pass 1282)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-detail .door:not(:hover):not(:active) .btn{color:rgb(255,204,102)!important}"));
ok("pass 1282 is stated after 1281's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-detail .door:not(:hover):not(:active) .btn{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-detail .door:not(:hover) .btn{color"));
ok("fallout door btn border brightens on band hover (pass 1283; explicit 2px channel, pass3.css:460 lock; not a currentColor derivative)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-detail .door:not(:hover) .btn{border-color:rgb(255,190,64)!important}"));
ok("fallout door btn border brightens further at the band press (pass 1284)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-detail .door:not(:hover):not(:active) .btn{border-color:rgb(255,204,102)!important}"));
ok("pass 1284 is stated after 1283's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-detail .door:not(:hover):not(:active) .btn{border-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-detail .door:not(:hover) .btn{border-color"));
ok("fallout door h3 ink brightens on band hover (pass 1285; queue item 4; !important over the base h3 lock pass3.css:458; the batch-56 text-shadow kill is a different channel; clock already carried color)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-detail .door:not(:hover) h3{color:rgb(142,255,156)!important}"));
ok("fallout door h3 ink brightens further at the band press (pass 1286)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-detail .door:not(:hover):not(:active) h3{color:rgb(157,255,169)!important}"));
ok("pass 1286 is stated after 1285's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-detail .door:not(:hover):not(:active) h3{color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-detail .door:not(:hover) h3{color"));
ok("door no clock restated with border-color (pass 1287)", css.includes(".era-fallout .pip-detail .door .no{transition:text-shadow .15s ease,color .15s ease,border-color .15s ease}"));
ok("fallout door no border brightens on band hover (pass 1287; explicit 1px channel, pass3.css:837, no lock)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-detail .door:not(:hover) .no{border-color:rgb(255,190,64)}"));
ok("fallout door no border brightens further at the band press (pass 1288)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-detail .door:not(:hover):not(:active) .no{border-color:rgb(255,204,102)}"));
ok("pass 1288 is stated after 1287's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-detail .door:not(:hover):not(:active) .no{border-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-detail .door:not(:hover) .no{border-color"));
ok("entry-cta clock restated with border-color (pass 1289)", css.includes(".era-fallout .pip-entry-cta .btn{transition:transform .16s ease,box-shadow .16s ease,filter .15s ease,background-color .2s ease,color .15s ease,border-color .15s ease}"));
ok("entry-cta border brightens on band hover (pass 1289; explicit 2px channel left flat by 1275/1276)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-cta .btn{border-color:rgb(255,190,64)!important}"));
ok("entry-cta border brightens further at the band press (pass 1290)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-cta .btn{border-color:rgb(255,204,102)!important}"));
ok("pass 1290 is stated after 1289's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-cta .btn{border-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-cta .btn{border-color"));
ok("source blink ink brightens on band hover (pass 1291; queue item 6, cycle-as-control series probe65: colour constant while opacity cycled; the batch-61 ground kill is a different channel; clock already carried color)", css.includes(".era-source:hover .readout .blink{color:rgb(242,242,242)}"));
ok("source blink ink brightens further at the band press (pass 1292; row guard keeps the row:active orange seat)", css.includes(".era-source:active .readout .row:not(:active) .blink{color:rgb(250,250,250)}"));
ok("pass 1292 is stated after 1291's hover rung so the press wins the tie", css.indexOf(".era-source:active .readout .row:not(:active) .blink{color") > css.indexOf(".era-source:hover .readout .blink{color"));
ok("source val ink brightens on band hover (pass 1293; row guards keep pass 58's own-state lift; clock already carried color)", css.includes(".era-source:hover .readout .row:not(:hover) .val{color:rgb(242,242,242)}"));
ok("source val ink brightens further at the band press (pass 1294)", css.includes(".era-source:active .readout .row:not(:hover):not(:active) .val{color:rgb(250,250,250)}"));
ok("pass 1294 is stated after 1293's hover rung so the press wins the tie", css.indexOf(".era-source:active .readout .row:not(:hover):not(:active) .val{color") > css.indexOf(".era-source:hover .readout .row:not(:hover) .val{color"));
ok("teletext prompt clock restated with color (pass 1295)", css.includes(".era-teletext .prompt{transition:text-shadow .15s ease,letter-spacing .18s ease,color .15s ease}"));
ok("teletext prompt ink brightens on band hover (pass 1295; term guards keep the term:hover inherit-flip family; the batch-60 ground kill is a different channel)", css.includes(".era-teletext:hover .term:not(:hover) .prompt{color:rgb(41,148,220)}"));
ok("teletext prompt ink brightens further at the band press (pass 1296)", css.includes(".era-teletext:active .term:not(:hover):not(:active) .prompt{color:rgb(75,176,238)}"));
ok("pass 1296 is stated after 1295's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .term:not(:hover):not(:active) .prompt{color") > css.indexOf(".era-teletext:hover .term:not(:hover) .prompt{color"));
ok("unselected pip-row colour steps on band hover (pass 1297; the seat is the row's colour, inherited by its name, probe65b; selected rows excluded in the selector; clock already carried color)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row[aria-selected=\"false\"]:not(:hover){color:rgb(142,255,156)}"));
ok("unselected pip-row colour steps further at the band press (pass 1298)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row[aria-selected=\"false\"]:not(:hover):not(:active){color:rgb(157,255,169)}"));
ok("pass 1298 is stated after 1297's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-row[aria-selected=\"false\"]:not(:hover):not(:active){color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-row[aria-selected=\"false\"]:not(:hover){color"));
ok("xp tab clock restated with border-color (pass 1299)", css.includes(".era-xp .tabs .tab{transition:transform .15s ease,filter .15s ease,box-shadow .15s ease,letter-spacing .15s ease,border-color .15s ease}"));
ok("pressed xp tab border deepens on band hover (pass 1299; queue item 7's channel split: the ink dies as a floor ink, the border takes the pair; pressed tab scoped in the selector; tab guard keeps pass3's own-hover border seat)", css.includes(".era-xp:hover .tabs .tab[aria-pressed=\"true\"]:not(:hover){border-color:rgb(24,62,16)}"));
ok("pressed xp tab border deepens further at the band press (pass 1300)", css.includes(".era-xp:active .tabs .tab[aria-pressed=\"true\"]:not(:hover):not(:active){border-color:rgb(19,50,13)}"));
ok("pass 1300 is stated after 1299's hover rung so the press wins the tie", css.indexOf(".era-xp:active .tabs .tab[aria-pressed=\"true\"]:not(:hover):not(:active){border-color") > css.indexOf(".era-xp:hover .tabs .tab[aria-pressed=\"true\"]:not(:hover){border-color"));
ok("no color band rung reaches the doors h2 a ink (floor-ink judgment kill, batch 65: two-rung register-true travel 0.0102 < the stamp's 0.0141; brightening drops AA 8.80 to 7.66 and breaks the canonical #000080)", !/era-doors:(hover|active)[^{]*h2 a\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the doors .no ink (white floor-ink kill, batch 65: travel 0; worst-case composite on the bar's light stop already 4.01:1)", !/era-doors:(hover|active)[^{]*\.door \.no\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the doors body p ink (floor-ink kill, batch 65: travel 0.0056 < 0.0141)", !/era-doors:(hover|active)[^{]*\.door p:not\(\.no\)\{[^}]*[{;]color:/.test(css) && !/era-doors:(hover|active)[^{]*\.door p\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the xp tab ink (white floor-ink kill, batch 65: worst-case composite 4.45:1 on the brightened light stop)", !/era-xp:(hover|active)[^{]*\.tab[^{]*\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the xp name ink (white floor-ink kill, batch 65: worst-case composite 3.05:1 on the Luna light stop)", !/era-xp:(hover|active)[^{]*\.xp-name\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the xp start ink (white floor-ink kill, batch 65: worst-case composite 3.21:1)", !/era-xp:(hover|active)[^{]*\.xp-start\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the source row name ink (white floor-ink kill, batch 65: deepening erases the name/value hierarchy)", !/era-source:(hover|active)[^{]*\.name\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the source sec-title ink (white floor-ink kill, batch 65)", !/era-source:(hover|active)[^{]*\.sec-title\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the teletext term p ink (white floor-ink kill, batch 65)", !/era-teletext:(hover|active)[^{]*\.term p\{[^}]*[{;]color:/.test(css));
ok("batch-65 RM additions are standalone rules (blink + prompt were not on the kill list)", css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-source .readout .blink{transition:none!important}}") && css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-teletext .prompt{transition:none!important}}"));
ok("batch-65 touched clocks die under reduced motion (eight targets by standing kill-list entries)", rm.includes("body.t-gloss .era-fallout .door .btn,")
  && rm.includes("body.t-gloss .era-fallout .door h3,")
  && rm.includes("body.t-gloss .era-fallout .door .no,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry-cta .btn,")
  && rm.includes("body.t-gloss .era-source .readout .val,")
  && rm.includes("body.t-gloss .era-fallout .pip-row,")
  && rm.includes("body.t-gloss .era-xp .tab,"));

/* ---------- batch 66 (passes 1301-1320) ---------- */
ok("unpressed xp tab border deepens on band hover (pass 1301; queue item 3; unpressed tabs scoped in the selector; clock already carried border-color; the ink dies as a floor ink below)", css.includes(".era-xp:hover .tabs .tab[aria-pressed=\"false\"]:not(:hover){border-color:rgb(0,48,94)}"));
ok("unpressed xp tab border deepens further at the band press (pass 1302)", css.includes(".era-xp:active .tabs .tab[aria-pressed=\"false\"]:not(:hover):not(:active){border-color:rgb(0,38,76)}"));
ok("pass 1302 is stated after 1301's hover rung so the press wins the tie", css.indexOf(".era-xp:active .tabs .tab[aria-pressed=\"false\"]:not(:hover):not(:active){border-color") > css.indexOf(".era-xp:hover .tabs .tab[aria-pressed=\"false\"]:not(:hover){border-color"));
ok("task clock restated with border-color (pass 1303, plain .18s clock)", css.includes(".era-xp .xp-task{transition:box-shadow .18s ease,filter .18s ease,text-shadow .18s ease,letter-spacing .18s ease,border-color .18s ease}"));
ok("task leave-state clock restated with border-color (pass 1303, :not(.pl-pressed) .07s winner)", css.includes(".era-xp .xp-task:not(.pl-pressed){transition:box-shadow .07s ease,filter .07s ease,text-shadow .07s ease,border-color .07s ease}"));
ok("task border deepens on band hover (pass 1303; queue item 4's channel split: the ink dies as a white floor ink below)", css.includes(".era-xp:hover .xp-task:not(:hover){border-color:rgba(0,20,80,.6)}"));
ok("task border deepens further at the band press (pass 1304)", css.includes(".era-xp:active .xp-task:not(:hover):not(:active){border-color:rgba(0,20,80,.72)}"));
ok("pass 1304 is stated after 1303's hover rung so the press wins the tie", css.indexOf(".era-xp:active .xp-task:not(:hover):not(:active){border-color") > css.indexOf(".era-xp:hover .xp-task:not(:hover){border-color"));
ok("badge clock restated with border-color (pass 1305)", css.includes(".era-xp .card .badge{transition:transform .18s ease,box-shadow .18s ease,color .18s ease,letter-spacing .18s ease,text-shadow .18s ease,background-color .18s ease,border-color .18s ease}"));
ok("badge border deepens on band hover (pass 1305; explicit channel: it did not follow the 1265/1266 ink steps)", css.includes(".era-xp:hover .card:not(:hover) .badge{border-color:rgb(24,107,45)}"));
ok("badge border deepens further at the band press (pass 1306)", css.includes(".era-xp:active .card:not(:hover):not(:active) .badge{border-color:rgb(19,92,38)}"));
ok("pass 1306 is stated after 1305's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .badge{border-color") > css.indexOf(".era-xp:hover .card:not(:hover) .badge{border-color"));
ok("readout clock restated with border-color (pass 1307)", css.includes(".era-source .readout{transition:box-shadow .3s ease,background-color .3s ease,border-color .3s ease}"));
ok("readout border brightens on band hover (pass 1307; its filter kill batch 57 and box-shadow closure are different channels)", css.includes(".era-source:hover .readout:not(:hover){border-color:rgb(110,110,110)}"));
ok("readout border brightens further at the band press (pass 1308)", css.includes(".era-source:active .readout:not(:hover):not(:active){border-color:rgb(128,128,128)}"));
ok("pass 1308 is stated after 1307's hover rung so the press wins the tie", css.indexOf(".era-source:active .readout:not(:hover):not(:active){border-color") > css.indexOf(".era-source:hover .readout:not(:hover){border-color"));
ok("source sec-title clock restated with border-color (pass 1309)", css.includes(".era-source .sec-title{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,background-color .18s ease,border-color .18s ease}"));
ok("source title plate border brightens on band hover (pass 1309; a plate that owns its ground, not a bare leaf heading; its box-shadow kill batch 62 and ink kill batch 65 are different channels)", css.includes(".era-source:hover .sec-title{border-color:rgb(110,110,110)}"));
ok("source title plate border brightens further at the band press (pass 1310)", css.includes(".era-source:active .sec-title{border-color:rgb(128,128,128)}"));
ok("pass 1310 is stated after 1309's hover rung so the press wins the tie", css.indexOf(".era-source:active .sec-title{border-color") > css.indexOf(".era-source:hover .sec-title{border-color"));
ok("xp sec-title clock restated with border-color (pass 1311)", css.includes(".era-xp .sec-title{transition:letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,box-shadow .18s ease,border-color .18s ease}"));
ok("xp title plate border deepens on band hover (pass 1311; travel 0.0150, the batch's thinnest margin over the 0.0141 floor; its ground phantom kill batch 60 is a different channel)", css.includes(".era-xp:hover .sec-title{border-color:rgb(0,14,110)}"));
ok("xp title plate border deepens further at the band press (pass 1312)", css.includes(".era-xp:active .sec-title{border-color:rgb(0,10,84)}"));
ok("pass 1312 is stated after 1311's hover rung so the press wins the tie", css.indexOf(".era-xp:active .sec-title{border-color") > css.indexOf(".era-xp:hover .sec-title{border-color"));
ok("medieval sec-title clock restated with border-color (pass 1313)", css.includes(".era-medieval .sec-title{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,box-shadow .18s ease,background-color .18s ease,color .18s ease,border-color .18s ease}"));
ok("medieval title brass border deepens on band hover (pass 1313; 3px double frame, construction read probe66)", css.includes(".era-medieval:hover .sec-title{border-color:rgb(104,75,32)}"));
ok("medieval title brass border deepens further at the band press (pass 1314)", css.includes(".era-medieval:active .sec-title{border-color:rgb(88,62,26)}"));
ok("pass 1314 is stated after 1313's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .sec-title{border-color") > css.indexOf(".era-medieval:hover .sec-title{border-color"));
ok("scrap clock restated with border-color (pass 1315)", css.includes(".era-medieval .scrap{transition:transform .3s ease,box-shadow .3s ease,filter .3s ease,border-color .3s ease}"));
ok("scrap brass border deepens on band hover (pass 1315; !important over the pass3.css:439 base border lock, standing base-lock rule)", css.includes(".era-medieval:hover .scrap:not(:hover){border-color:rgb(104,75,32)!important}"));
ok("scrap brass border deepens further at the band press (pass 1316)", css.includes(".era-medieval:active .scrap:not(:hover):not(:active){border-color:rgb(88,62,26)!important}"));
ok("pass 1316 is stated after 1315's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap:not(:hover):not(:active){border-color") > css.indexOf(".era-medieval:hover .scrap:not(:hover){border-color"));
ok("pip-list clock restated with border-color (pass 1317)", css.includes(".era-fallout .pip-list{transition:box-shadow .2s ease,background-color .2s ease,border-color .2s ease}"));
ok("pip-list frame brightens on band hover (pass 1317; queue item 8's channel split: its colour closes as no-seat below)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-list{border-color:rgb(74,120,74)}"));
ok("pip-list frame brightens further at the band press (pass 1318)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-list{border-color:rgb(88,140,88)}"));
ok("pass 1318 is stated after 1317's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-list{border-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-list{border-color"));
ok("pip-row clock restated with border-bottom-color (pass 1319; steps(2,end) entries verbatim)", css.includes(".era-fallout .pip-row{transition:background .12s steps(2,end),color .12s steps(2,end),box-shadow .15s ease,border-bottom-color .15s ease}"));
ok("row separator deepens on band hover (pass 1319; the shorthand's other sides mirror the row colour, a derivative, not this channel)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover){border-bottom-color:rgba(58,95,58,.6)}"));
ok("row separator deepens further at the band press (pass 1320)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active){border-bottom-color:rgba(58,95,58,.72)}"));
ok("pass 1320 is stated after 1319's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active){border-bottom-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover){border-bottom-color"));
ok("no color band rung reaches the unpressed xp tab ink (floor-ink kill, batch 66: rgb(17,17,17), travel 0.0056 < 0.0141; brightening drops AA from 14.38:1 and breaks the near-black register)", !/era-xp:(hover|active)[^{]*\.tab\[aria-pressed="false"\][^{]*\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the xp task ink (white floor-ink kill, batch 66: worst-case composite 2.53:1 under its own wash over the taskbar's lightest stop)", !/era-xp:(hover|active)[^{]*\.xp-task[^{]*\{[^}]*[{;]color:/.test(css));
ok("no color press rung reaches the hero kicker ink (press-rung floor kill, batch 66: pass 521's hover rung already stands at full white; zero travel above it)", !/era-gloss:active[^{]*\.kicker\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the gloss stat b ink (white floor-ink kill, batch 66: flat white on the true-rest re-read; its burn is the text-shadow pair 693/656)", !/era-gloss:(hover|active)[^{]*\.stat:not\(:hover\):not\(:focus-visible\) b\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the xp-b ink (no-seat closure, batch 66: no own text node, pseudo content empty — the glyph is the button's own gradient face, batch 63's phantom posture)", !/era-xp:(hover|active)[^{]*\.xp-b[^{]*\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the w95-b ink (no-seat closure, batch 66: no own text node, ::after empty)", !/era-doors:(hover|active)[^{]*\.w95-b[^{]*\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the pip container colours (no-seat closures, batch 66: session/entry/list/readout/statusbar own text is whitespace only; children carry the text)", !/era-fallout:(hover|active)[^{]*\.pip-(session|entry|list|readout|statusbar)\{[^}]*[{;]color:/.test(css) && !/era-fallout:(hover|active)[^{]*\.pip-(session|entry|list|readout|statusbar):not\([^)]*\)\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the teletext li colour (no-seat closure, batch 66: no own text nodes at all; its b and a children are taken, 1269/1270)", !/era-teletext:(hover|active)[^{]*\.term li\{[^}]*[{;]color:/.test(css) && !/era-teletext:(hover|active)[^{]*\.term li:not\([^)]*\)\{[^}]*[{;]color:/.test(css));
ok("batch-66 touched clocks die under reduced motion (all ten targets by standing kill-list entries; no new entries needed)", rm.includes("body.t-gloss .era-xp .tab,")
  && rm.includes("body.t-gloss .era-xp .xp-task{transition:none!important}")
  && rm.includes("body.t-gloss .era-xp .card .badge,")
  && rm.includes("body.t-gloss .era-source .readout,")
  && rm.includes("body.t-gloss .era-source .sec-title,")
  && rm.includes("body.t-gloss .era-xp .sec-title,")
  && rm.includes("body.t-gloss .era-medieval .sec-title,")
  && rm.includes("body.t-gloss .era-medieval .scrap,")
  && rm.includes("body.t-gloss .era-fallout .pip-list{transition:none!important}")
  && rm.includes("body.t-gloss .era-fallout .pip-row,"));

/* ---------- batch 67 (passes 1321-1340) ---------- */
ok("tray dot 2 clock restated with border-color (pass 1321; dots 1 and 3 compute 'all')", css.includes(".era-xp .xp-tray .xp-tdot:nth-child(2){transition:filter .2s ease,border-color .2s ease}"));
ok("tray dots' rims deepen on band hover (pass 1321; queue item 2: cycle-as-control series probe67 — border constant while both opacity cycles ran full range; keyframes animate opacity only)", css.includes(".era-xp:hover .xp-tray:not(:hover) .xp-tdot{border-color:rgba(0,40,100,.7)}"));
ok("tray dots' rims deepen further at the band press (pass 1322)", css.includes(".era-xp:active .xp-tray:not(:hover) .xp-tdot{border-color:rgba(0,40,100,.82)}"));
ok("pass 1322 is stated after 1321's hover rung so the press wins the tie", css.indexOf(".era-xp:active .xp-tray:not(:hover) .xp-tdot{border-color") > css.indexOf(".era-xp:hover .xp-tray:not(:hover) .xp-tdot{border-color"));
ok("pip readout clock restated with border-color (pass 1323)", css.includes(".era-fallout .pip-readout{transition:box-shadow .2s ease,letter-spacing .18s ease,background-color .2s ease,border-color .2s ease}"));
ok("pip readout frame brightens on band hover (pass 1323; 2px solid frame, construction read probe67; its colour closes as no-seat below)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout{border-color:rgb(74,120,74)}"));
ok("pip readout frame brightens further at the band press (pass 1324)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout{border-color:rgb(88,140,88)}"));
ok("pass 1324 is stated after 1323's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout{border-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout{border-color"));
ok("source row clock restated with border-bottom-color (pass 1325)", css.includes(".era-source .readout .row{transition:box-shadow 1.1s ease,background-color .25s ease,border-bottom-color .25s ease}"));
ok("source rows' dashed rule brightens on band hover (pass 1325; construction read probe67: bottom 1px dashed is the channel, sides none/transparent)", css.includes(".era-source:hover .readout .row:not(:hover){border-bottom-color:rgb(178,214,238)}"));
ok("source rows' dashed rule brightens further at the band press (pass 1326)", css.includes(".era-source:active .readout .row:not(:hover):not(:active){border-bottom-color:rgb(198,226,245)}"));
ok("pass 1326 is stated after 1325's hover rung so the press wins the tie", css.indexOf(".era-source:active .readout .row:not(:hover):not(:active){border-bottom-color") > css.indexOf(".era-source:hover .readout .row:not(:hover){border-bottom-color"));
ok("news btn-yellow clock restated with border-color (pass 1327; on the screed .btn-yellow shape — pass 46's .screed .btn clock owns the union)", css.includes(".era-news .screed .btn-yellow{transition:transform .16s ease,box-shadow .16s ease,filter .16s ease,border-color .16s ease}"));
ok("news btn-yellow frame deepens on band hover (pass 1327; 2px solid explicit frame; its ink died batch 64 as a floor ink, a different channel)", css.includes(".era-news:hover .btn-yellow:not(:hover){border-color:rgba(0,0,0,.34)}"));
ok("news btn-yellow frame deepens further at the band press (pass 1328)", css.includes(".era-news:active .btn-yellow:not(:hover):not(:active){border-color:rgba(0,0,0,.45)}"));
ok("pass 1328 is stated after 1327's hover rung so the press wins the tie", css.indexOf(".era-news:active .btn-yellow:not(:hover):not(:active){border-color") > css.indexOf(".era-news:hover .btn-yellow:not(:hover){border-color"));
ok("medieval btn-yellow clock restated with border-color (pass 1329)", css.includes(".era-medieval .btn-yellow{transition:transform .16s ease,box-shadow .16s ease,filter .15s ease,text-shadow .18s ease,letter-spacing .18s ease,border-color .18s ease}"));
ok("medieval btn-yellow frame deepens on band hover (pass 1329; the news button's twin)", css.includes(".era-medieval:hover .btn-yellow:not(:hover){border-color:rgba(0,0,0,.34)}"));
ok("medieval btn-yellow frame deepens further at the band press (pass 1330)", css.includes(".era-medieval:active .btn-yellow:not(:hover):not(:active){border-color:rgba(0,0,0,.45)}"));
ok("pass 1330 is stated after 1329's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .btn-yellow:not(:hover):not(:active){border-color") > css.indexOf(".era-medieval:hover .btn-yellow:not(:hover){border-color"));
ok("pip entry clock restated with border-bottom-color (pass 1331)", css.includes(".era-fallout .pip-entry{transition:background-color .15s ease,box-shadow .2s ease,border-bottom-color .2s ease}"));
ok("pip entry's dashed rule brightens on band hover (pass 1331; construction read probe67: bottom 1px dashed is the channel, other sides mirror the colour)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover){border-bottom-color:rgb(74,120,74)}"));
ok("pip entry's dashed rule brightens further at the band press (pass 1332)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active){border-bottom-color:rgb(88,140,88)}"));
ok("pass 1332 is stated after 1331's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active){border-bottom-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover){border-bottom-color"));
ok("xp tray clock restated with border-left-color (pass 1333)", css.includes(".era-xp .xp-tray{transition:filter .15s ease,box-shadow .25s ease,border-left-color .25s ease}"));
ok("xp tray's left rule deepens on band hover (pass 1333; queue item 3's channel split: its colour closes as no-seat below)", css.includes(".era-xp:hover .xp-tray:not(:hover){border-left-color:rgba(0,30,90,.65)}"));
ok("xp tray's left rule deepens further at the band press (pass 1334)", css.includes(".era-xp:active .xp-tray:not(:hover):not(:active){border-left-color:rgba(0,30,90,.78)}"));
ok("pass 1334 is stated after 1333's hover rung so the press wins the tie", css.indexOf(".era-xp:active .xp-tray:not(:hover):not(:active){border-left-color") > css.indexOf(".era-xp:hover .xp-tray:not(:hover){border-left-color"));
ok("xp-b clock restated with border-color (pass 1335; on the .xp-btns i shape — the buttons are <i> elements and that clock owns the union)", css.includes(".era-xp .card .xp-btns i{transition:box-shadow .18s ease,border-color .18s ease}"));
ok("xp-b caption rims brighten on band hover (pass 1335; 1px solid explicit frame; their ink closed batch 66 as no-seat, a different channel)", css.includes(".era-xp:hover .card:not(:hover) .xp-b{border-color:rgba(255,255,255,.88)}"));
ok("xp-b caption rims brighten further at the band press (pass 1336)", css.includes(".era-xp:active .card:not(:hover):not(:active) .xp-b{border-color:rgb(255,255,255)}"));
ok("pass 1336 is stated after 1335's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .xp-b{border-color") > css.indexOf(".era-xp:hover .card:not(:hover) .xp-b{border-color"));
ok("entry-no clock restated with filter on the p.entry-no shape (pass 1337; batch-50 settlement: the scrap-p clock outranks plain .entry-no clocks)", css.includes(".era-medieval .scrap p.entry-no{transition:color .15s ease,text-shadow .2s ease,letter-spacing .18s ease,box-shadow .2s ease,filter .2s ease}"));
ok("entry numbers catch light on band hover (pass 1337; the pip entry-no filter pair is the precedent shape)", css.includes(".era-medieval:hover .entry-no{filter:brightness(1.06)}"));
ok("entry numbers catch more light at the band press (pass 1338)", css.includes(".era-medieval:active .entry-no{filter:brightness(1.1)}"));
ok("pass 1338 is stated after 1337's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .entry-no{filter") > css.indexOf(".era-medieval:hover .entry-no{filter"));
ok("window icons' frames deepen on band hover (pass 1339; uniform 1px frame pass3.css:950 — not the .no bar's bevel/sheen family; clock computes 'all', no restate)", css.includes(".era-doors:hover .w95-ico{border-color:rgb(40,40,40)}"));
ok("window icons' frames deepen further at the band press (pass 1340)", css.includes(".era-doors:active .w95-ico{border-color:rgb(20,20,20)}"));
ok("pass 1340 is stated after 1339's hover rung so the press wins the tie", css.indexOf(".era-doors:active .w95-ico{border-color") > css.indexOf(".era-doors:hover .w95-ico{border-color"));
ok("no color band rung reaches the xp sec-note ink (white floor-ink kill, batch 67: own text proven, white flat over the band's solid rgb(91,143,214) at 3.31:1, brightening travel zero; its filter/shadow/tracking pairs are different channels)", !/era-xp:(hover|active)[^{]*\.sec-note\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the xp container colours (no-seat closures, batch 67: taskbar/tray/grid/card/tabs/bar/btns own text is whitespace only on probe67's separating reads; children carry the text)", !/era-xp:(hover|active)[^{]*\.(xp-taskbar|xp-tray|grid|card|tabs|xp-bar|xp-btns)\{[^}]*[{;]color:/.test(css) && !/era-xp:(hover|active)[^{]*\.(xp-taskbar|xp-tray|grid|card|tabs|xp-bar|xp-btns):not\([^)]*\)\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the doors container colours (no-seat closures, batch 67: doors box, door card, door h2 and w95 strip own text is whitespace only; children carry the text)", !/era-doors:(hover|active)[^{]*\.(doors|door|w95-btns)\{[^}]*[{;]color:/.test(css) && !/era-doors:(hover|active)[^{]*\.door h2\{[^}]*[{;]color:/.test(css) && !/era-doors:(hover|active)[^{]*\.(doors|door|w95-btns):not\([^)]*\)\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the source container colours (no-seat closures, batch 67: readout and row own text is whitespace only; the readout ::after carries its own #8a8a8a at pass3.css:402)", !/era-source:(hover|active)[^{]*\.(readout|row)\{[^}]*[{;]color:/.test(css) && !/era-source:(hover|active)[^{]*\.(readout|row):not\([^)]*\)\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the news screed colour (no-seat closure, batch 67: whitespace own text only; its big/p/btn children are taken)", !/era-news:(hover|active)[^{]*\.screed\{[^}]*[{;]color:/.test(css) && !/era-news:(hover|active)[^{]*\.screed:not\([^)]*\)\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the tank family colours (no-seat closures, batch 67: wrap/frame/glass/rivets own text is whitespace only and the canvas is a live surface, not a text seat; the hint is the family's only text seat and is treated)", !/era-aero:(hover|active)[^{]*\.(tank-wrap|tank-frame|tank-glass|tank-rivets)\{[^}]*[{;]color:/.test(css) && !/era-aero:(hover|active)[^{]*\.(tank-wrap|tank-frame|tank-glass|tank-rivets):not\([^)]*\)\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the teletext container colours (no-seat closures, batch 67: term and foot-badges own text is whitespace only; children carry the text)", !/era-teletext:(hover|active)[^{]*\.(term|foot-badges)\{[^}]*[{;]color:/.test(css) && !/era-teletext:(hover|active)[^{]*\.(term|foot-badges):not\([^)]*\)\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the medieval container colours (no-seat closures, batch 67: scraps and scrap own text is whitespace only; the scrap ::after carries its own #f3d9a0 at pass3.css:441)", !/era-medieval:(hover|active)[^{]*\.(scraps|scrap)\{[^}]*[{;]color:/.test(css) && !/era-medieval:(hover|active)[^{]*\.(scraps|scrap):not\([^)]*\)\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the brutal container colours (no-seat closures, batch 67: strip and cell own text is whitespace only, the strip proven textless at batch 32; their b/span children are taken)", !/era-brutal:(hover|active)[^{]*\.(counter-strip|cell)\{[^}]*[{;]color:/.test(css) && !/era-brutal:(hover|active)[^{]*\.(counter-strip|cell):not\([^)]*\)\{[^}]*[{;]color:/.test(css));
ok("no color band rung reaches the fallout door and session-list colours (no-seat closures, batch 67: whitespace own text only; the door ::before carries its own #ffb000 at pass3.css:457)", !/era-fallout:(hover|active)[^{]*\.pip-session-list\{[^}]*[{;]color:/.test(css) && !/era-fallout:(hover|active)[^{]*\.pip-detail \.door\{[^}]*[{;]color:/.test(css) && !/era-fallout:(hover|active)[^{]*\.pip-detail \.door:not\([^)]*\)\{[^}]*[{;]color:/.test(css));
ok("batch-67 RM addition is a standalone rule placed before the kill block (w95-ico was not on the kill list)", css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-doors .w95-ico{transition:none!important}}") && css.indexOf(".era-doors .w95-ico{transition:none!important}") < css.lastIndexOf("@media (prefers-reduced-motion:reduce){"));
/* ---------- batch 68 (passes 1341-1360) ---------- */
ok("tray dot 2 clock restated with box-shadow (pass 1343; dots 1 and 3 compute 'all')", css.includes(".era-xp .xp-tray .xp-tdot:nth-child(2){transition:filter .2s ease,border-color .2s ease,box-shadow .2s ease}"));
ok("cycling dot 1 catches light on band hover (pass 1341; dot 2's band steps 8743/8754 extended to its cycling siblings — keyframes animate opacity only, the batch-67 cycle-as-control separation)", css.includes(".era-xp:hover .xp-tray:not(:hover) .xp-tdot:nth-child(1){filter:brightness(1.3)}"));
ok("cycling dot 3 catches light on band hover (pass 1341)", css.includes(".era-xp:hover .xp-tray:not(:hover) .xp-tdot:nth-child(3){filter:brightness(1.3)}"));
ok("cycling dot 1 catches more light at the band press (pass 1342)", css.includes(".era-xp:active .xp-tray:not(:hover) .xp-tdot:nth-child(1){filter:brightness(1.6)}"));
ok("cycling dot 3 catches more light at the band press (pass 1342)", css.includes(".era-xp:active .xp-tray:not(:hover) .xp-tdot:nth-child(3){filter:brightness(1.6)}"));
ok("pass 1342 is stated after 1341's hover rung so the press wins the tie", css.indexOf(".era-xp:active .xp-tray:not(:hover) .xp-tdot:nth-child(1){filter") > css.indexOf(".era-xp:hover .xp-tray:not(:hover) .xp-tdot:nth-child(1){filter"));
ok("tray dots' inset shade deepens on band hover (pass 1343; probe68 cycle-as-control series: shadow constant across 20 samples while dot 1's opacity ran 0.39 to 1)", css.includes(".era-xp:hover .xp-tray:not(:hover) .xp-tdot{box-shadow:inset 0 -2px 3px rgba(0,50,110,.5)}"));
ok("tray dots' inset shade deepens further at the band press (pass 1344)", css.includes(".era-xp:active .xp-tray:not(:hover) .xp-tdot{box-shadow:inset 0 -2px 3px rgba(0,50,110,.62)}"));
ok("pass 1344 is stated after 1343's hover rung so the press wins the tie", css.indexOf(".era-xp:active .xp-tray:not(:hover) .xp-tdot{box-shadow") > css.indexOf(".era-xp:hover .xp-tray:not(:hover) .xp-tdot{box-shadow"));
ok("caption buttons' sheen lifts on band hover (pass 1345; both layers step together; the 1335 clock already carries box-shadow)", css.includes(".era-xp:hover .card:not(:hover) .xp-b{box-shadow:inset 0 1px 1px rgba(255,255,255,.8),inset 0 -6px 8px rgba(0,30,120,.45)}"));
ok("caption buttons' sheen lifts further at the band press (pass 1346)", css.includes(".era-xp:active .card:not(:hover):not(:active) .xp-b{box-shadow:inset 0 1px 1px rgba(255,255,255,.95),inset 0 -6px 8px rgba(0,30,120,.55)}"));
ok("pass 1346 is stated after 1345's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .xp-b{box-shadow") > css.indexOf(".era-xp:hover .card:not(:hover) .xp-b{box-shadow"));
ok("chosen row's ring lifts on band hover (pass 1347; the unselected rows' glow pair is scoped away from this seat in its own selector)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row[aria-selected=\"true\"]:not(:hover){box-shadow:inset 0 0 0 1px rgb(34,64,34)}"));
ok("chosen row's ring lifts further at the band press (pass 1348)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row[aria-selected=\"true\"]:not(:hover):not(:active){box-shadow:inset 0 0 0 1px rgb(56,102,56)}"));
ok("pass 1348 is stated after 1347's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-row[aria-selected=\"true\"]:not(:hover):not(:active){box-shadow") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-row[aria-selected=\"true\"]:not(:hover){box-shadow"));
ok("statusbar clock restated with border-top-color (pass 1349; on 13544's shape)", css.includes(".era-fallout .pip-statusbar{transition:box-shadow .2s ease,background-color .2s ease,border-top-color .2s ease}"));
ok("statusbar's top rule brightens on band hover (pass 1349; probe68b per-side read: top is a real 2px solid rule, the other sides 0px none colour mirrors — the tray settlement in a second instance)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-statusbar{border-top-color:rgb(74,120,74)}"));
ok("statusbar's top rule brightens further at the band press (pass 1350)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-statusbar{border-top-color:rgb(88,140,88)}"));
ok("pass 1350 is stated after 1349's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-statusbar{border-top-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-statusbar{border-top-color"));
ok("tab clock restated with text-shadow (pass 1351; on 16147's tabs shape; the unchosen tabs carry no shadow at rest, so the shared clock changes nothing for them until 1359/1360)", css.includes(".era-xp .tabs .tab{transition:transform .15s ease,filter .15s ease,box-shadow .15s ease,letter-spacing .15s ease,border-color .15s ease,text-shadow .15s ease}"));
ok("chosen tab's shade deepens on band hover (pass 1351; probe68b enumeration: only the chosen tab carries a text-shadow)", css.includes(".era-xp:hover .tab.pl-chosen:not(:hover){text-shadow:1px 1px 1px rgba(0,50,0,.8)}"));
ok("chosen tab's shade deepens further at the band press (pass 1352)", css.includes(".era-xp:active .tab.pl-chosen:not(:hover):not(:active){text-shadow:1px 1px 1px rgba(0,50,0,.95)}"));
ok("pass 1352 is stated after 1351's hover rung so the press wins the tie", css.indexOf(".era-xp:active .tab.pl-chosen:not(:hover):not(:active){text-shadow") > css.indexOf(".era-xp:hover .tab.pl-chosen:not(:hover){text-shadow"));
ok("scrap clock restated with background-color (pass 1353; on 16384's shape)", css.includes(".era-medieval .scrap{transition:transform .3s ease,box-shadow .3s ease,filter .3s ease,border-color .3s ease,background-color .3s ease}"));
ok("parchment warms on band hover (pass 1353; probe68c: the ruled-lines gradient is transparent but for 1px lines, the colour paints the sheet; !important over pass3.css:439's face lock at higher specificity, the pass-989 pattern)", css.includes(".era-medieval:hover .scrap:not(:hover){background-color:rgb(248,235,200)!important}"));
ok("parchment warms further at the band press (pass 1354)", css.includes(".era-medieval:active .scrap:not(:hover):not(:active){background-color:rgb(252,241,211)!important}"));
ok("pass 1354 is stated after 1353's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap:not(:hover):not(:active){background-color") > css.indexOf(".era-medieval:hover .scrap:not(:hover){background-color"));
ok("entry lines clock restated with letter-spacing (pass 1355; on 12484's shape)", css.includes(".era-fallout .pip-entry p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease}"));
ok("entry lines open on band hover (pass 1355; probe68e proves their own text seat; 1045's shapes, the cta line excluded in the selector)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){letter-spacing:.2px}"));
ok("entry lines open further at the band press (pass 1356)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){letter-spacing:.35px}"));
ok("pass 1356 is stated after 1355's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){letter-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){letter-spacing"));
ok("reroll lifts on band hover (pass 1357; probe68f: its own hover/press own rich shadows, so the band rungs carry both guards — the yellow buttons' idiom; 7020's clock already carries box-shadow)", css.includes(".era-gloss:hover .cta-row .reroll:not(:hover){box-shadow:0 10px 20px rgba(10,50,90,.28)}"));
ok("reroll settles at the band press (pass 1358)", css.includes(".era-gloss:active .cta-row .reroll:not(:hover):not(:active){box-shadow:0 4px 10px rgba(10,50,90,.34)}"));
ok("pass 1358 is stated after 1357's hover rung so the press wins the tie", css.indexOf(".era-gloss:active .cta-row .reroll:not(:hover):not(:active){box-shadow") > css.indexOf(".era-gloss:hover .cta-row .reroll:not(:hover){box-shadow"));
ok("unchosen tabs' labels catch the light on band hover (pass 1359; probe68b: no shadow at rest or own states; the glyph takes the Luna light their inset pair 10781 puts on the box)", css.includes(".era-xp:hover .tab:not(.pl-chosen):not(:hover){text-shadow:0 1px 0 rgba(255,255,255,.55)}"));
ok("unchosen tabs' labels catch more light at the band press (pass 1360)", css.includes(".era-xp:active .tab:not(.pl-chosen):not(:hover):not(:active){text-shadow:0 1px 0 rgba(255,255,255,.75)}"));
ok("pass 1360 is stated after 1359's hover rung so the press wins the tie", css.indexOf(".era-xp:active .tab:not(.pl-chosen):not(:hover):not(:active){text-shadow") > css.indexOf(".era-xp:hover .tab:not(.pl-chosen):not(:hover){text-shadow"));
ok("no filter band rung reaches the scrap heading or lines (judgment kills, batch 68: the heading's brightness would cancel its taken ink darkening 74,47,22 to 58,36,15 — steps at 1.06/1.1 travel 0.0037 at most and any larger step merely offsets the ink pair; the lines' filter would compound over their stamp children, the parent-over-child doctrine)", !/era-medieval:(hover|active)[^{]*\.scrap h3\{[^}]*[{;]filter:/.test(css) && !/era-medieval:(hover|active)[^{]*\.scrap p\{[^}]*[{;]filter:/.test(css) && !/era-medieval:(hover|active)[^{]*\.scrap p:not\([^)]*\)\{[^}]*[{;]filter:/.test(css));
ok("no filter band rung reaches the brutal figures (compounding kills, batch 68: the cell's own saturate pair owns the family; batch 49's span kill re-proven — the queue's black-figure premise corrected on probe68: the figures are blue and grey, the mechanism is compounding)", !/era-brutal:(hover|active)[^{]*\.cell (b|span)\{[^}]*[{;]filter:/.test(css));
ok("no filter band rung reaches the sb-sel children (compounding kill, batch 68: the sel's own filter pair 1.06/1.1 owns the family)", !/era-fallout:(hover|active)[^{]*\.pip-sb-sel-(name|no)\{[^}]*[{;]filter:/.test(css));
ok("no filter band rung reaches the source blink (batch 49's kill re-proven batch 68: filter none across a 12-sample series while its w2-blink opacity ran both stops)", !/era-source:(hover|active)[^{]*\.blink\{[^}]*[{;]filter:/.test(css));
ok("no box-shadow band rung reaches the leaf text lines (discipline closures, batch 68: statusbar children, teletext line children, pane titles, readout/entry heads, section notes — text lines take grounds, not box shadows)", !/era-fallout:(hover|active)[^{]*\.(pip-sb-name|pip-sb-count|pip-sb-clock|pip-pane-title|pip-readout-head|pip-entry-head)\{[^}]*[{;]box-shadow:/.test(css) && !/era-teletext:(hover|active)[^{]*li (b|a)\{[^}]*[{;]box-shadow:/.test(css) && !/era-(news|source|xp|medieval|fallout):(hover|active)[^{]*\.sec-note\{[^}]*[{;]box-shadow:/.test(css));
ok("batch-68 RM addition is a standalone rule placed before the kill block (the tray dots' blanket entry: dots 1 and 3 compute 'all' and their standing first-child entry does not reach them)", css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-xp .xp-tray .xp-tdot{transition:none!important}}") && css.indexOf(".era-xp .xp-tray .xp-tdot{transition:none!important}") < css.lastIndexOf("@media (prefers-reduced-motion:reduce){"));
/* ---------- batch 69 (passes 1361-1380) ---------- */
ok("session log ground warms on band hover (pass 1361; probe69c: the log's ground held flat while its sibling list's identical ground steps 14398/14404; probe69d: the log owns its ground)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-log{background-color:rgb(17,30,17)}"));
ok("session log ground warms further at the band press (pass 1362)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-log{background-color:rgb(21,36,21)}"));
ok("pass 1362 is stated after 1361's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-log{background-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-log{background-color"));
ok("session log frame brightens on band hover (pass 1363; probe69d per-side read: a real 2px solid frame on all four sides, the list frame's steps 1317/1318)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-log{border-color:rgb(74,120,74)}"));
ok("session log frame brightens further at the band press (pass 1364)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-log{border-color:rgb(88,140,88)}"));
ok("pass 1364 is stated after 1363's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-log{border-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-log{border-color"));
ok("fallout title plate clock restated with border-color (pass 1365; on 12737's shape, its computed union rewritten in full)", css.includes(".era-fallout .sec-title{transition:text-shadow .2s ease,letter-spacing .22s ease,filter .2s ease,box-shadow .2s ease,border-color .2s ease}"));
ok("fallout title plate's frame brightens on band hover (pass 1365; probe69b/d: every other channel on the plate steps; the plate is band furniture in the sec-head, outside the device — the device frame itself stays the owner's, census-only)", css.includes(".era-fallout:hover .sec-title{border-color:rgb(74,120,74)}"));
ok("fallout title plate's frame brightens further at the band press (pass 1366)", css.includes(".era-fallout:active .sec-title{border-color:rgb(88,140,88)}"));
ok("pass 1366 is stated after 1365's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .sec-title{border-color") > css.indexOf(".era-fallout:hover .sec-title{border-color"));
ok("session title clock restated with border-bottom-color (pass 1367; its computed union rewritten in full)", css.includes(".era-fallout .pip-session-title{transition:color .15s ease,text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,background-color .15s ease,border-bottom-color .18s ease}"));
ok("session title's dashed rule brightens on band hover (pass 1367; probe69e per-side read: a real 1px dashed bottom rule, the entry's dashed-rule settlement in its second instance)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-title{border-bottom-color:rgb(74,120,74)}"));
ok("session title's dashed rule brightens further at the band press (pass 1368)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-title{border-bottom-color:rgb(88,140,88)}"));
ok("pass 1368 is stated after 1367's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session-title{border-bottom-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session-title{border-bottom-color"));
ok("statusbar cell clock restated with border-left-color (pass 1369; the family union incl. the sel cell's box-shadow and border-color entries rewritten in full)", css.includes(".era-fallout .pip-sb-cell{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease,box-shadow .15s ease,background-color .15s ease,border-color .15s ease,color .15s ease,border-left-color .15s ease}"));
ok("statusbar cell dividers brighten on band hover (pass 1369; pipboy.css:153: every cell after the first carries a real 1px solid left divider; the first carries none, so the step paints only where a rule exists)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-cell{border-left-color:rgb(74,120,74)}"));
ok("statusbar cell dividers brighten further at the band press (pass 1370)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-cell{border-left-color:rgb(88,140,88)}"));
ok("pass 1370 is stated after 1369's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-cell{border-left-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-cell{border-left-color"));
ok("scrap heading's underline wakes on band hover (pass 1371; probe69c own-state range proof: 0% at rest, 100% at the scrap's own hover — the band rungs take the gesture at band scale, the reroll idiom, both scrap guards counted)", css.includes(".era-medieval:hover .scrap:not(:hover):not(:focus-within) h3{background-size:35% 2px}"));
ok("scrap heading's underline wakes further at the band press (pass 1372)", css.includes(".era-medieval:active .scrap:not(:hover):not(:active):not(:focus-within) h3{background-size:60% 2px}"));
ok("pass 1372 is stated after 1371's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap:not(:hover):not(:active):not(:focus-within) h3{background-size") > css.indexOf(".era-medieval:hover .scrap:not(:hover):not(:focus-within) h3{background-size"));
ok("hero stats lift on band hover (pass 1373; probe69: shadow none at rest, both band states and both own states — only the :focus-visible arrival at 955 carries the channel, guarded out on both rungs)", css.includes(".era-gloss:hover .stat:not(:hover):not(:focus-visible){box-shadow:0 6px 14px rgba(10,50,90,.25)}"));
ok("hero stats settle at the band press (pass 1374)", css.includes(".era-gloss:active .stat:not(:hover):not(:active):not(:focus-visible){box-shadow:0 3px 8px rgba(10,50,90,.32)}"));
ok("pass 1374 is stated after 1373's hover rung so the press wins the tie", css.indexOf(".era-gloss:active .stat:not(:hover):not(:active):not(:focus-visible){box-shadow") > css.indexOf(".era-gloss:hover .stat:not(:hover):not(:focus-visible){box-shadow"));
ok("brutal strip clock restated with border-color (pass 1375; its computed union rewritten in full)", css.includes(".era-brutal .counter-strip{transition:box-shadow .25s ease,background-color .25s ease,border-color .25s ease}"));
ok("brutal strip's frame lifts on band hover (pass 1375; probe69 per-side read: a real 3px solid frame on all four sides; rung travel 0.0194, above the thinnest taken margin 0.0143)", css.includes(".era-brutal:hover .counter-strip{border-color:rgb(38,38,38)}"));
ok("brutal strip's frame lifts further at the band press (pass 1376)", css.includes(".era-brutal:active .counter-strip{border-color:rgb(64,64,64)}"));
ok("pass 1376 is stated after 1375's hover rung so the press wins the tie", css.indexOf(".era-brutal:active .counter-strip{border-color") > css.indexOf(".era-brutal:hover .counter-strip{border-color"));
ok("brutal cell clock restated with border-right-color (pass 1377; on 9352's shape, its computed union rewritten in full)", css.includes(".era-brutal .cell{transition:background-color .18s ease,color .18s ease,box-shadow .3s ease,transform .12s ease,filter .18s ease,border-right-color .18s ease}"));
ok("brutal cells' dividers lift on band hover (pass 1377; probe69b enumeration: cells 0-2 carry a real 3px solid right divider, the last cell none — the step paints only where a divider exists)", css.includes(".era-brutal:hover .cell{border-right-color:rgb(38,38,38)}"));
ok("brutal cells' dividers lift further at the band press (pass 1378)", css.includes(".era-brutal:active .cell{border-right-color:rgb(64,64,64)}"));
ok("pass 1378 is stated after 1377's hover rung so the press wins the tie", css.indexOf(".era-brutal:active .cell{border-right-color") > css.indexOf(".era-brutal:hover .cell{border-right-color"));
ok("quick-view clock restated with background-color (pass 1379; on 7982's shape, its computed union rewritten in full)", css.includes(".era-xp .card .qv{transition:transform .15s ease,filter .15s ease,box-shadow .15s ease,border-color .15s ease,color .15s ease,letter-spacing .18s ease,background-color .18s ease}"));
ok("quick-view face cools on band hover (pass 1379; probe69c: its ground held flat while the sibling pills' identical face steps — the family pair never reached this button; pass 381: its own hover never touches the ground)", css.includes(".era-xp:hover .card:not(:hover) .qv{background-color:rgb(233,244,253)}"));
ok("quick-view face cools further at the band press (pass 1380)", css.includes(".era-xp:active .card:not(:hover):not(:active) .qv{background-color:rgb(226,239,252)}"));
ok("pass 1380 is stated after 1379's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .qv{background-color") > css.indexOf(".era-xp:hover .card:not(:hover) .qv{background-color"));
ok("no box-shadow or ground band rung reaches the section heads (discipline closure, batch 69: all five heads are transparent flex bars whose title plates and notes own their furniture — probe69's shared construction read; the fallout head was queue item 4)", !/era-(source|xp|news|medieval|fallout):(hover|active)[^{]*\.sec-head\{[^}]*[{;](box-shadow|background-color|background):/.test(css));
ok("no box-shadow band rung reaches the statusbar cells, the session title or the session rows (discipline closures, batch 69: text lines and their wrappers take grounds, not box shadows — the batch-68 leaf closure extended to the shapes probe69 identified; the sel cell's own taken glow pair lives on the narrower .pip-sb-sel seat and is untouched by this check)", !/era-fallout:(hover|active)[^{]*\.(pip-sb-cell|pip-session-title|pip-session-row)\{[^}]*[{;]box-shadow:/.test(css) && !/era-fallout:(hover|active)[^{]*\.(pip-sb-cell|pip-session-title|pip-session-row):not\([^)]*\)\{[^}]*[{;]box-shadow:/.test(css));
ok("no box-shadow band rung reaches the news section title (discipline closure, batch 69: a leaf heading — batch 62's source sec-title judgment extended on probe69b's read)", !/era-news:(hover|active)[^{]*\.sec-title\{[^}]*[{;]box-shadow:/.test(css));
ok("no filter band rung reaches the card body (judgment kill, batch 69: probe69d — each skin's spine is its own colour, so no uniform colour step exists; a filter would compound over the body's children, whose own filter pairs step inside it)", !/era-xp:(hover|active)[^{]*\.card \.body\{[^}]*[{;]filter:/.test(css) && !/era-xp:(hover|active)[^{]*\.body\{[^}]*[{;]filter:/.test(css));
ok("no ground band rung reaches the start flag's quadrants (judgment kill, batch 69: the quadrants are brand constants under the start button's own taken filter pair — the parent's wake already reaches them; a ground step would double-count it)", !/era-xp:(hover|active)[^{]*\.xp-f[1-4]\{[^}]*[{;]background-color:/.test(css));
ok("batch-69 RM addition is a standalone rule placed before the kill block (the session log was not on the kill list and computes 'all')", css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-fallout .pip-log{transition:none!important}}") && css.indexOf(".era-fallout .pip-log{transition:none!important}") < css.lastIndexOf("@media (prefers-reduced-motion:reduce){"));
ok("batch-67 touched clocks die under reduced motion (nine targets by standing kill-list entries)", rm.includes("body.t-gloss .era-xp .xp-tray{transition:none!important}")
  && rm.includes("body.t-gloss .era-xp .xp-tray .xp-tdot")
  && rm.includes("body.t-gloss .era-fallout .pip-readout")
  && rm.includes("body.t-gloss .era-source .readout .row")
  && rm.includes("body.t-gloss .era-news .btn-yellow")
  && rm.includes("body.t-gloss .era-medieval .btn-yellow")
  && rm.includes("body.t-gloss .era-fallout .pip-entry{")
  && rm.includes("body.t-gloss .era-xp .card .xp-b")
  && rm.includes("body.t-gloss .era-medieval .entry-no"));

/* ---------- batch 70 (passes 1381-1400) ---------- */
ok("session row clock restated with letter-spacing (pass 1381; on 12460's shape, its computed union rewritten in full)", css.includes(".era-fallout .pip-session-row{transition:background-color .12s steps(2,end),color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease}"));
ok("session rows open on band hover (pass 1381; priced batch 69, held for slate space: 1px flat through both band states on a proven own text seat while their ink, glow and breath pairs step)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){letter-spacing:1.15px}"));
ok("session rows open further at the band press (pass 1382)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){letter-spacing:1.3px}"));
ok("pass 1382 is stated after 1381's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){letter-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){letter-spacing"));
ok("entry cta clock restated with letter-spacing (pass 1383; on 16007's shape, its computed union rewritten in full)", css.includes(".era-fallout .pip-entry-cta .btn{transition:transform .16s ease,box-shadow .16s ease,filter .15s ease,background-color .2s ease,color .15s ease,border-color .15s ease,letter-spacing .18s ease}"));
ok("entry call opens on band hover (pass 1383; priced batch 69, held for slate space: 0.5px flat through both band states and both own states, probe69e own reads asserted in-sample; the btn family's tracking register)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-cta .btn{letter-spacing:.65px}"));
ok("entry call opens further at the band press (pass 1384)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-cta .btn{letter-spacing:.8px}"));
ok("pass 1384 is stated after 1383's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-cta .btn{letter-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-cta .btn{letter-spacing"));
ok("artwork clock restated with border-bottom-color (pass 1385; on 12314's shape, its computed union rewritten in full)", css.includes(".era-xp .card .art{transition:filter .18s ease,box-shadow .18s ease,border-bottom-color .18s ease}"));
ok("artwork's rule deepens on band hover (pass 1385; probe70 per-side read: only the 2px bottom side paints, flat through band and own states — probe70b — while its filter and shadow pairs step; the channel split)", css.includes(".era-xp:hover .card:not(:hover) .art{border-bottom-color:rgb(133,183,219)}"));
ok("artwork's rule deepens further at the band press (pass 1386)", css.includes(".era-xp:active .card:not(:hover):not(:active) .art{border-bottom-color:rgb(110,165,207)}"));
ok("pass 1386 is stated after 1385's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .art{border-bottom-color") > css.indexOf(".era-xp:hover .card:not(:hover) .art{border-bottom-color"));
ok("big line clock restated with border-bottom-color (pass 1387; on 14756's shape, its computed union rewritten in full)", css.includes(".era-news .screed .big{transition:color .25s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,background-color .18s ease,border-bottom-color .18s ease}"));
ok("big line's rule lifts on band hover (pass 1387; probe70 per-side read: a real 1px bottom rule, the other sides 0px; rung travel 0.0292, above the thinnest taken margin 0.0143)", css.includes(".era-news:hover .screed .big{border-bottom-color:rgb(60,60,60)}"));
ok("big line's rule lifts further at the band press (pass 1388)", css.includes(".era-news:active .screed .big{border-bottom-color:rgb(86,86,86)}"));
ok("pass 1388 is stated after 1387's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed .big{border-bottom-color") > css.indexOf(".era-news:hover .screed .big{border-bottom-color"));
ok("session rows take the wash on band hover (pass 1389; the log pair's register at band scale: the .04 composite over the log ground is the log's own first step; the rows' own hover ground .08 is guarded out; AA 11.87:1; no clock restate — 1381's clock already carries background-color)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){background-color:rgba(125,255,138,.04)}"));
ok("session rows take more wash at the band press (pass 1390)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){background-color:rgba(125,255,138,.07)}"));
ok("pass 1390 is stated after 1389's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){background-color") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){background-color"));
ok("badge clock restated with filter (pass 1391; on 16253's shape, its computed union rewritten in full)", css.includes(".era-xp .card .badge{transition:transform .18s ease,box-shadow .18s ease,color .18s ease,letter-spacing .18s ease,text-shadow .18s ease,background-color .18s ease,border-color .18s ease,filter .18s ease}"));
ok("card badge brightens on band hover (pass 1391; probe70 band flat + probe70b own-state flat — the channel is unowned at every state; a leaf chip, no compounding)", css.includes(".era-xp:hover .card:not(:hover) .badge{filter:brightness(1.06)}"));
ok("card badge brightens further at the band press (pass 1392)", css.includes(".era-xp:active .card:not(:hover):not(:active) .badge{filter:brightness(1.1)}"));
ok("pass 1392 is stated after 1391's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .badge{filter") > css.indexOf(".era-xp:hover .card:not(:hover) .badge{filter"));
ok("ghost button lifts on band hover (pass 1393; probe70: transform none through both band states while every other channel steps; its own lift and press are guarded out — the reroll idiom; no clock restate, 7389's union already carries transform)", css.includes(".era-news:hover .btn-ghost:not(:hover){transform:translateY(-1px)}"));
ok("ghost button settles at the band press (pass 1394)", css.includes(".era-news:active .btn-ghost:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1394 is stated after 1393's hover rung so the press wins the tie", css.indexOf(".era-news:active .btn-ghost:not(:hover):not(:active){transform") > css.indexOf(".era-news:hover .btn-ghost:not(:hover){transform"));
ok("detail doors' phosphor shade wakes on band hover (pass 1395; probe70 series: the rest shade is constant across 20 samples — alive-glow animates opacity only; pass 15's own-hover stack carries the same glow layer at .4, the band rung wakes it at .25; the black shade's own alpha step died on the floor at 0.0005)", css.includes(".era-fallout:hover .door:not(:hover){box-shadow:inset 0 0 30px rgba(0,0,0,.7),inset 0 0 44px rgba(46,120,46,.25)!important}"));
ok("detail doors' phosphor shade wakes further at the band press (pass 1396)", css.includes(".era-fallout:active .door:not(:hover){box-shadow:inset 0 0 30px rgba(0,0,0,.7),inset 0 0 44px rgba(46,120,46,.35)!important}"));
ok("pass 1396 is stated after 1395's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover){box-shadow:inset 0 0 30px rgba(0,0,0,.7),inset 0 0 44px rgba(46,120,46,.35)!important") > css.indexOf(".era-fallout:hover .door:not(:hover){box-shadow:inset 0 0 30px rgba(0,0,0,.7),inset 0 0 44px rgba(46,120,46,.25)!important"));
ok("yellow button lifts on band hover (pass 1397; probe70: transform none through both band states; pass 5's own lift/press and 6453's focus lift guarded out; no clock restate, 16571's union already carries transform; its medieval twin is queued for batch 71 on the same read)", css.includes(".era-news:hover .btn-yellow:not(:hover){transform:translateY(-1px)}"));
ok("yellow button settles at the band press (pass 1398)", css.includes(".era-news:active .btn-yellow:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1398 is stated after 1397's hover rung so the press wins the tie", css.indexOf(".era-news:active .btn-yellow:not(:hover):not(:active){transform") > css.indexOf(".era-news:hover .btn-yellow:not(:hover){transform"));
ok("readout clock restated with background-size (pass 1399; on 16279's shape, its computed union rewritten in full)", css.includes(".era-source .readout{transition:box-shadow .3s ease,background-color .3s ease,border-color .3s ease,background-size .3s ease}"));
ok("readout's scanlines tighten on band hover (pass 1399; probe70 extended read: background-size 100% 15px flat through both band states — the scanline pitch, a channel with no other owner; its filter stays killed batch 57 and its box-shadow stays closed)", css.includes(".era-source:hover .readout:not(:hover){background-size:100% 13px}"));
ok("readout's scanlines tighten further at the band press (pass 1400)", css.includes(".era-source:active .readout:not(:hover):not(:active){background-size:100% 11px}"));
ok("pass 1400 is stated after 1399's hover rung so the press wins the tie", css.indexOf(".era-source:active .readout:not(:hover):not(:active){background-size") > css.indexOf(".era-source:hover .readout:not(:hover){background-size"));
ok("no ground band rung reaches the rubber stamp (judgment kill, batch 70: its filter pair 12398/12422 already wakes the stamp at 1.06/1.1 — a ground step would be multiplied by the stepping filter and partially cancelled, the scrap-heading mechanism in reverse)", !/era-xp:(hover|active)[^{]*\.rubber\{[^}]*[{;]background-color:/.test(css));
ok("no background band rung reaches the counter strip's ::after (kill, batch 70: the block cursor's visibility is blink-owned — pass 623's comment records its opacity at 0 in the press sample, so a press rung cannot be proven visible; its shadow pair at 7190 stands)", !/era-brutal:(hover|active)[^{]*\.counter-strip::after\{[^}]*[{;](background-color|background):/.test(css));
ok("no box-shadow band rung reaches the leaf text children priced this batch (discipline closures, batch 70: the row name/no, the readout no/name/text, the entry number, the screed and card paragraphs — text lines take grounds and tracking, not box shadows; the batch-68/69 leaf closures extended)", !/era-fallout:(hover|active)[^{]*\.(pip-row-name|pip-row-no|pip-readout-no|pip-readout-name|pip-readout-text|pip-entry-no)\{[^}]*[{;]box-shadow:/.test(css) && !/era-fallout:(hover|active)[^{]*\.(pip-row-name|pip-row-no|pip-readout-no|pip-readout-name|pip-readout-text|pip-entry-no):not\([^)]*\)\{[^}]*[{;]box-shadow:/.test(css) && !/era-news:(hover|active)[^{]*\.screed p\{[^}]*[{;]box-shadow:/.test(css) && !/era-xp:(hover|active)[^{]*\.card p\{[^}]*[{;]box-shadow:/.test(css));
ok("batch-70 touched clocks die under reduced motion (ten targets by standing kill-list entries; no new RM entry was needed)", rm.includes("body.t-gloss .era-fallout .pip-session-row,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry-cta .btn,")
  && rm.includes("body.t-gloss .era-xp .card .art,")
  && rm.includes("body.t-gloss .era-news .screed .big,")
  && rm.includes("body.t-gloss .era-xp .card .idx,body.t-gloss .era-xp .card .badge,")
  && rm.includes("body.t-gloss .era-news .screed .btn-ghost,")
  && rm.includes("body.t-gloss .era-fallout .door,")
  && rm.includes("body.t-gloss .era-news .btn-yellow,body.t-gloss .era-news .btn-ghost,")
  && rm.includes("body.t-gloss .era-source .readout"));

/* ---------- batch 71 (passes 1401-1420) ---------- */
ok("study button lifts on band hover (pass 1401; batch-71 queue item 3, priced batch 70 on the news twin's read and confirmed probe71: transform none through both band states; no clock restate, 16593's union already carries transform)", css.includes(".era-medieval:hover .btn-yellow:not(:hover){transform:translateY(-1px)}"));
ok("study button settles at the band press (pass 1402)", css.includes(".era-medieval:active .btn-yellow:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1402 is stated after 1401's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .btn-yellow:not(:hover):not(:active){transform") > css.indexOf(".era-medieval:hover .btn-yellow:not(:hover){transform"));
ok("glyph clock restated with transform (pass 1403; on 16686's shape, its computed union rewritten in full)", css.includes(".era-xp .card .xp-btns i{transition:box-shadow .18s ease,border-color .18s ease,transform .18s ease}"));
ok("window glyphs lift on band hover (pass 1403; probe71: transform none through both band states while their shadow and frame pairs step; the close glyph's own press at 1485 is excluded by the card guard)", css.includes(".era-xp:hover .card:not(:hover) .xp-btns i{transform:translateY(-1px)}"));
ok("window glyphs settle at the band press (pass 1404)", css.includes(".era-xp:active .card:not(:hover):not(:active) .xp-btns i{transform:translateY(1px)}"));
ok("pass 1404 is stated after 1403's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .xp-btns i{transform") > css.indexOf(".era-xp:hover .card:not(:hover) .xp-btns i{transform"));
ok("open link lifts on band hover (pass 1405; probe71: transform none through both band states; its own states own the X axis — pass 291's hover slide, 1672's card:active slide — the band rung takes Y under both own guards; no clock restate, its union already carries transform)", css.includes(".era-xp:hover .card:not(:hover) .open:not(:hover){transform:translateY(-1px)}"));
ok("open link settles at the band press (pass 1406)", css.includes(".era-xp:active .card:not(:hover):not(:active) .open:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1406 is stated after 1405's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .open:not(:hover):not(:active){transform") > css.indexOf(".era-xp:hover .card:not(:hover) .open:not(:hover){transform"));
ok("counter number clock restated with filter (pass 1407; on 6989's shape, its computed union rewritten in full)", css.includes(".era-brutal .cell b{transition:color .18s ease,text-shadow .2s ease,letter-spacing .18s ease,filter .18s ease}"));
ok("counter number brightens on band hover (pass 1407; diag71 + probe71: filter none through both band states; priced on its rest ink rgb(11,118,196) over the white cell ground — luminance travel 0.025, the badge's taken register at 1391)", css.includes(".era-brutal:hover .cell:not(:hover) b{filter:brightness(1.06)}"));
ok("counter number brightens further at the band press (pass 1408)", css.includes(".era-brutal:active .cell:not(:hover):not(:active) b{filter:brightness(1.1)}"));
ok("pass 1408 is stated after 1407's hover rung so the press wins the tie", css.indexOf(".era-brutal:active .cell:not(:hover):not(:active) b{filter") > css.indexOf(".era-brutal:hover .cell:not(:hover) b{filter"));
ok("readout clock restated with transform (pass 1409; on 1399's shape, its computed union rewritten in full)", css.includes(".era-source .readout{transition:box-shadow .3s ease,background-color .3s ease,border-color .3s ease,background-size .3s ease,transform .3s ease}"));
ok("readout lifts on band hover (pass 1409; probe71b: transform none through both band states; alive-crawly owns background-position only, never transform — the channel is unowned; this pair stands where a drafted .xp-b text-shadow pair was pulled in proof as a phantom, no .xp-b carrying any text)", css.includes(".era-source:hover .readout:not(:hover){transform:translateY(-1px)}"));
ok("readout settles at the band press (pass 1410)", css.includes(".era-source:active .readout:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1410 is stated after 1409's hover rung so the press wins the tie", css.indexOf(".era-source:active .readout:not(:hover):not(:active){transform") > css.indexOf(".era-source:hover .readout:not(:hover){transform"));
ok("footer badge lifts on band hover (pass 1411; probe71: transform none through both band states while six other pairs step on the chip; no clock restate, 15407's union already carries transform)", css.includes(".era-teletext:hover .fbadge:not(:hover){transform:translateY(-1px)}"));
ok("footer badge settles at the band press (pass 1412)", css.includes(".era-teletext:active .fbadge:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1412 is stated after 1411's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .fbadge:not(:hover):not(:active){transform") > css.indexOf(".era-teletext:hover .fbadge:not(:hover){transform"));
ok("live badge lifts on band hover (pass 1413; probe71: the .badge.live chip held transform none through both band states; its ::before pulse owns the dot's scale, not the chip; no clock restate, 1391's badge union carries transform and the chip matches it)", css.includes(".era-xp:hover .card:not(:hover) .live{transform:translateY(-1px)}"));
ok("live badge settles at the band press (pass 1414)", css.includes(".era-xp:active .card:not(:hover):not(:active) .live{transform:translateY(1px)}"));
ok("pass 1414 is stated after 1413's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .live{transform") > css.indexOf(".era-xp:hover .card:not(:hover) .live{transform"));
ok("artwork clock restated with transform (pass 1415; on 1385's shape, its computed union rewritten in full)", css.includes(".era-xp .card .art{transition:filter .18s ease,box-shadow .18s ease,border-bottom-color .18s ease,transform .18s ease}"));
ok("artwork lifts on band hover (pass 1415; probe70 extended read re-verified diag71: transform none through both band states while its light, shadow and rule pairs step)", css.includes(".era-xp:hover .card:not(:hover) .art{transform:translateY(-1px)}"));
ok("artwork settles at the band press (pass 1416)", css.includes(".era-xp:active .card:not(:hover):not(:active) .art{transform:translateY(1px)}"));
ok("pass 1416 is stated after 1415's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .art{transform") > css.indexOf(".era-xp:hover .card:not(:hover) .art{transform"));
ok("title bar clock restated with box-shadow (pass 1417; on 12345's shape, its computed union rewritten in full)", css.includes(".era-xp .card .xp-name{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,box-shadow .18s ease}"));
ok("title bar takes its shade on band hover (pass 1417; diag71: box-shadow none through both band states while the parent's outer shadow steps at 8727 — the shade lands inset on the bar's own face, the door pair's idiom at 1395; its ground stays a killed gradient phantom and its ink a killed floor ink, other channels)", css.includes(".era-xp:hover .card:not(:hover) .xp-name{box-shadow:inset 0 -7px 9px rgba(0,25,80,.28)}"));
ok("title bar's shade deepens at the band press (pass 1418)", css.includes(".era-xp:active .card:not(:hover):not(:active) .xp-name{box-shadow:inset 0 -7px 9px rgba(0,25,80,.42)}"));
ok("pass 1418 is stated after 1417's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .xp-name{box-shadow") > css.indexOf(".era-xp:hover .card:not(:hover) .xp-name{box-shadow"));
ok("counter cells lift on band hover (pass 1419; probe71b: transform none through both band states while their ground, ink, shadow and light pairs step; no clock restate, the computed union already carries transform)", css.includes(".era-brutal:hover .cell:not(:hover){transform:translateY(-1px)}"));
ok("counter cells settle at the band press (pass 1420)", css.includes(".era-brutal:active .cell:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1420 is stated after 1419's hover rung so the press wins the tie", css.indexOf(".era-brutal:active .cell:not(:hover):not(:active){transform") > css.indexOf(".era-brutal:hover .cell:not(:hover){transform"));
ok("no border-left band rung reaches the source rows (settlement, batch 71: queue item 4 closes on mechanism evidence both ways — the 4px slot's seat is the row's OWN hover, pass3.css:399 painting border-left-color #f60, proven by probe71's polled own-hover read at rgb(255,102,0); at band scale passes 869/870 already paint the same edge in the same hue as the inset phosphor bar, so a border-left band pair would double-paint one edge; the batch-70 open census note is closed, not left open)", !/era-source:(hover|active)[^{]*\.row[^{]*\{[^}]*border-left/.test(css));
ok("no text-shadow band rung reaches the xp glyph buttons (phantom kill, batch 71: no .xp-b carries any text — min/max/close are drawn ::before/::after bars at pass3.css:752-760 — so a shade pair paints nothing; the drafted pair was pulled in proof and the readout's lift took its slate slot)", !/era-xp:(hover|active)[^{]*\.xp-b[^{]*\{[^}]*text-shadow:/.test(css));
ok("no filter band rung reaches the counter label (floor kill, batch 71: priced on its own ink rgb(82,109,125) over the white cell ground, the 1.06 rung travels ~0.014 against the 0.0141 floor; pl-tickflash owns its color, not its filter — the channel is unowned but sub-floor at the register step)", !/era-brutal:(hover|active)[^{]*\.cell[^{]*span[^{]*\{[^}]*[{;]filter:/.test(css));
ok("no transform band rung reaches the medieval scraps (kill, batch 71: the scraps' rest transforms are idx-variant rotation matrices, ±0.5° in probe71b — the channel is owned by the tilt; a band transform would flatten it)", !/era-medieval:(hover|active)[^{]*\.scrap[^{]*\{[^}]*[{;]transform:/.test(css));
ok("no box-shadow band rung reaches the batch-71 leaf text shapes (discipline closures extended, batch 71: the five sec-notes, the two pane titles, the sb-sel name/no, the session-empty line, the fallout door h3/p, the source row name/val, the xp idx, the screed big — text lines take grounds, tracking and glow, not box shadows; the batch-68/69/70 leaf closures extended)", !/era-(source|xp|medieval|fallout|news):(hover|active)[^{]*\.sec-note[^{]*\{[^}]*[{;]box-shadow:/.test(css) && !/era-fallout:(hover|active)[^{]*\.(pip-pane-title|pip-sb-sel-name|pip-sb-sel-no|pip-session-empty)[^{]*\{[^}]*[{;]box-shadow:/.test(css) && !/era-fallout:(hover|active)[^{]*\.door (h3|p)[^{]*\{[^}]*[{;]box-shadow:/.test(css) && !/era-source:(hover|active)[^{]*\.row \.(name|val)[^{]*\{[^}]*[{;]box-shadow:/.test(css) && !/era-xp:(hover|active)[^{]*\.idx[^{]*\{[^}]*[{;]box-shadow:/.test(css) && !/era-news:(hover|active)[^{]*\.screed \.big[^{]*\{[^}]*[{;]box-shadow:/.test(css));
ok("batch-71 touched clocks die under reduced motion (ten targets by standing kill-list entries; no new RM entry was needed)", rm.includes("body.t-gloss .era-medieval .btn-yellow")
  && rm.includes("body.t-gloss .era-xp .card .xp-btns i")
  && rm.includes("body.t-gloss .era-xp .card .open")
  && rm.includes("body.t-gloss .era-brutal .cell b")
  && rm.includes("body.t-gloss .era-teletext .fbadge")
  && rm.includes("body.t-gloss .era-xp .card .idx,body.t-gloss .era-xp .card .badge,")
  && rm.includes("body.t-gloss .era-xp .card .art,")
  && rm.includes("body.t-gloss .era-xp .card .xp-name")
  && rm.includes("body.t-gloss .era-brutal .cell")
  && rm.includes("body.t-gloss .era-source .readout"));

/* ---------- batch 72 (passes 1421-1440) ---------- */
ok("stat lifts on band hover (pass 1421; batch-72 queue item 3, priced batch 71 on probe71b, owed reads landed probe72b/72c: transform none through the hero band states; its own hover lifts -3px at web2.css:393 and its own press settles +1px at line 1328, both guarded out; no clock restate, the union already carries transform)", css.includes(".era-gloss:hover .stat:not(:hover){transform:translateY(-1px)}"));
ok("stat settles at the band press (pass 1422)", css.includes(".era-gloss:active .stat:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1422 is stated after 1421's hover rung so the press wins the tie", css.indexOf(".era-gloss:active .stat:not(:hover):not(:active){transform") > css.indexOf(".era-gloss:hover .stat:not(:hover){transform"));
ok("screed lifts on band hover (pass 1423; probe72d: transform none through both band states while its shadow, frame and ground pairs step; the screed is the box that owns the paper; no clock restate, 13678's union already carries transform)", css.includes(".era-news:hover .screed:not(:hover){transform:translateY(-1px)}"));
ok("screed settles at the band press (pass 1424)", css.includes(".era-news:active .screed:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1424 is stated after 1423's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed:not(:hover):not(:active){transform") > css.indexOf(".era-news:hover .screed:not(:hover){transform"));
ok("term clock restated with transform (pass 1425; on 13906's shape, its computed union rewritten in full)", css.includes(".era-teletext .term{transition:box-shadow .2s ease,border-color .2s ease,background-color .2s ease,transform .2s ease}"));
ok("terminal lifts on band hover (pass 1425; probe72d: transform none through both band states while its shadow, frame and ground pairs step)", css.includes(".era-teletext:hover .term:not(:hover){transform:translateY(-1px)}"));
ok("terminal settles at the band press (pass 1426)", css.includes(".era-teletext:active .term:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1426 is stated after 1425's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .term:not(:hover):not(:active){transform") > css.indexOf(".era-teletext:hover .term:not(:hover){transform"));
ok("card clock restated with transform (pass 1427; on 11131's shape, its computed union rewritten in full)", css.includes(".era-xp .card{transition:box-shadow .18s ease,border-color .18s ease,transform .18s ease}"));
ok("card lifts on band hover (pass 1427; probe72d: transform none through both band states; the band ground sits outside the card, so the plain shape cannot meet the card's own hover)", css.includes(".era-xp:hover .card{transform:translateY(-1px)}"));
ok("card settles at the band press (pass 1428)", css.includes(".era-xp:active .card{transform:translateY(1px)}"));
ok("pass 1428 is stated after 1427's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card{transform") > css.indexOf(".era-xp:hover .card{transform"));
ok("strip clock restated with transform (pass 1429; on 17269's shape, its computed union rewritten in full)", css.includes(".era-brutal .counter-strip{transition:box-shadow .25s ease,background-color .25s ease,border-color .25s ease,transform .25s ease}"));
ok("counter strip lifts on band hover (pass 1429; probe72d: transform none through both band states while its shadow, ground and frame pairs step; the cells' own lift at 1419/1420 is a different shape at a different scale)", css.includes(".era-brutal:hover .counter-strip{transform:translateY(-1px)}"));
ok("counter strip settles at the band press (pass 1430)", css.includes(".era-brutal:active .counter-strip{transform:translateY(1px)}"));
ok("pass 1430 is stated after 1429's hover rung so the press wins the tie", css.indexOf(".era-brutal:active .counter-strip{transform") > css.indexOf(".era-brutal:hover .counter-strip{transform"));
ok("session clock restated with transform (pass 1431; on 13525's shape, its computed union rewritten in full)", css.includes(".era-fallout .pip-session{transition:border-color .15s ease,box-shadow .15s ease,background-color .15s ease,transform .15s ease}"));
ok("session block lifts on band hover (pass 1431; probe72d on the sec-head ground, device unhovered: transform none through both band states; proven on the visible DATA-pane instance in after72 — the hidden-pane read returns none for a matching rule)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session{transform:translateY(-1px)}"));
ok("session block settles at the band press (pass 1432)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session{transform:translateY(1px)}"));
ok("pass 1432 is stated after 1431's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session{transform") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session{transform"));
ok("list clock restated with transform (pass 1433; on 16412's shape, its computed union rewritten in full)", css.includes(".era-fallout .pip-list{transition:box-shadow .2s ease,background-color .2s ease,border-color .2s ease,transform .2s ease}"));
ok("record list lifts on band hover (pass 1433; probe72d on the sec-head ground: transform none through both band states while its shadow, ground and frame pairs step)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-list{transform:translateY(-1px)}"));
ok("record list settles at the band press (pass 1434)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-list{transform:translateY(1px)}"));
ok("pass 1434 is stated after 1433's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-list{transform") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-list{transform"));
ok("sb-sel clock restated with transform (pass 1435; on 15611's shape, its computed union rewritten in full)", css.includes(".era-fallout .pip-sb-sel{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease,box-shadow .15s ease,background-color .15s ease,border-color .15s ease,color .15s ease,transform .15s ease}"));
ok("selection cell lifts on band hover (pass 1435; probe72d on the sec-head ground: transform none through both band states while seven other channels step on the cell)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel{transform:translateY(-1px)}"));
ok("selection cell settles at the band press (pass 1436)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel{transform:translateY(1px)}"));
ok("pass 1436 is stated after 1435's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel{transform") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel{transform"));
ok("taskbar clock restated with transform (pass 1437; on 11753's shape, its computed union rewritten in full)", css.includes(".era-xp .xp-taskbar{transition:box-shadow .25s ease,transform .25s ease}"));
ok("taskbar lifts on band hover (pass 1437; probe72d: transform none through both band states while its shadow pair steps; the bar owns its face)", css.includes(".era-xp:hover .xp-taskbar{transform:translateY(-1px)}"));
ok("taskbar settles at the band press (pass 1438)", css.includes(".era-xp:active .xp-taskbar{transform:translateY(1px)}"));
ok("pass 1438 is stated after 1437's hover rung so the press wins the tie", css.indexOf(".era-xp:active .xp-taskbar{transform") > css.indexOf(".era-xp:hover .xp-taskbar{transform"));
ok("door cards lift on band hover (pass 1439; probe72d: transform none through both band states while their shadow, frame and ground pairs step; the own press owns translate(2px,2px) at line 816, guarded out on the press rung; a geometry pair, not the sheen/glow family — the doors closure stands untouched; no clock restate, 13655's union already carries transform)", css.includes(".era-doors:hover .door:not(:hover){transform:translateY(-1px)}"));
ok("door cards settle at the band press (pass 1440)", css.includes(".era-doors:active .door:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1440 is stated after 1439's hover rung so the press wins the tie", css.indexOf(".era-doors:active .door:not(:hover):not(:active){transform") > css.indexOf(".era-doors:hover .door:not(:hover){transform"));
ok("no filter band rung reaches the teletext term paragraph (kill, batch 72: queue item 4 closes — the paragraph's blue ink is the prompt, which already owns the filter pair at passes 971/972, so a parent filter would compound over a stepping child filter, the entry mechanism of batch 71; the paragraph's white remainder clips at 1.0, the xp-tab mechanism of batch 71; priced on probe72c's termPrice read: prompt rgb(11,118,196), paragraph rgb(255,255,255), term ground black)", !/era-teletext:(hover|active)[^{]*\\.term p[^{]*\\{[^}]*[{;]filter:/.test(css) && !/era-teletext:(hover|active)[^{]*\\.term>p[^{]*\\{[^}]*[{;]filter:/.test(css));
ok("no transform band rung reaches the screed big line or the xp idx (kills, batch 72: queue items 5 and 6 close — both are leaf text lines; their geometry belongs to the boxes that own them, the screed taken at 1423/1424 and the card at 1427/1428; the big line's own band transform read is an unexplained identity matrix, ownership unproven, and its box-shadow already closed batch 71 under the leaf discipline; the idx's box-shadow closed the same batch)", !/era-news:(hover|active)[^{]*\\.screed \\.big[^{]*\\{[^}]*[{;]transform:/.test(css) && !/era-xp:(hover|active)[^{]*\\.idx[^{]*\\{[^}]*[{;]transform:/.test(css));
ok("no transform band rung reaches the card body, the tray, the groundless containers or the section heads (kills, batch 72: the body and the tray would double-move under their parents' lifts at 1427 and 1437; doorsBox, the medieval scraps box and the xp grid are the groundless containers of batch 61 — a block transform would move their scattered children as one slab; the sec-heads are the transparent flex bars of batch 69's closure)", !/era-xp:(hover|active)[^{]*\\.card \\.body[^{]*\\{[^}]*[{;]transform:/.test(css) && !/era-xp:(hover|active)[^{]*\\.xp-tray[^{]*\\{[^}]*[{;]transform:/.test(css) && !/era-(doors|medieval|xp):(hover|active)[^{]*\\.(doors|scraps|xp-grid)[^{]*\\{[^}]*[{;]transform:/.test(css) && !/era-[a-z]+:(hover|active)[^{]*\\.sec-head[^{]*\\{[^}]*[{;]transform:/.test(css));
ok("batch-72 touched clocks die under reduced motion (ten targets by standing kill-list entries; no new RM entry was needed)", rm.includes("body.t-gloss .era-gloss .stat,")
  && rm.includes("body.t-gloss .era-news .screed,body.t-gloss .era-news .screed .big,")
  && rm.includes("body.t-gloss .era-teletext .term{transition:none!important}")
  && rm.includes("body.t-gloss .era-xp .card,body.t-gloss .era-xp .card a.art img,")
  && rm.includes("body.t-gloss .era-brutal .counter-strip")
  && rm.includes("body.t-gloss .era-fallout .pip-session,")
  && rm.includes("body.t-gloss .era-fallout .pip-list{transition:none!important}")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-sel,")
  && rm.includes("body.t-gloss .era-xp .xp-taskbar,body.t-gloss .era-xp .xp-task{transition:none!important}")
  && rm.includes("body.t-gloss .era-doors .door,body.t-gloss .era-medieval .scrap,"));

/* ---------- batch 73 (passes 1441-1460) ---------- */
ok("entry lifts on band hover (pass 1441; batch-73 queue item 3, diag73: transform none through both band states on the sec-head ground, device unhovered; probe73b flat at its own states; clock restated with transform on 16618's shape; proven on the visible DATA-pane instance in after73)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover){transform:translateY(-1px)}"));
ok("entry clock restated with transform (pass 1441)", css.includes(".era-fallout .pip-entry{transition:background-color .15s ease,box-shadow .2s ease,border-bottom-color .2s ease,transform .2s ease}"));
ok("entry settles at the band press (pass 1442)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1442 is stated after 1441's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active){transform") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover){transform"));
ok("statusbar lifts on band hover (pass 1443; diag73: transform none through both band states; probe73b flat at its own states; clock restated with transform on 16892's shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-statusbar{transform:translateY(-1px)}"));
ok("statusbar clock restated with transform (pass 1443)", css.includes(".era-fallout .pip-statusbar{transition:box-shadow .2s ease,background-color .2s ease,border-top-color .2s ease,transform .2s ease}"));
ok("statusbar settles at the band press (pass 1444)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-statusbar{transform:translateY(1px)}"));
ok("pass 1444 is stated after 1443's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-statusbar{transform") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-statusbar{transform"));
ok("readout lifts on band hover (pass 1445; diag73: transform none through both band states; probe73b flat at its own states; clock restated with transform on 13838's shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout{transform:translateY(-1px)}"));
ok("readout clock restated with transform (pass 1445)", css.includes(".era-fallout .pip-readout{transition:box-shadow .2s ease,letter-spacing .18s ease,background-color .2s ease,transform .2s ease}"));
ok("readout settles at the band press (pass 1446)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout{transform:translateY(1px)}"));
ok("pass 1446 is stated after 1445's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout{transform") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout{transform"));
ok("detail doors lift on band hover (pass 1447; diag73: transform none through both band states; no clock restate, 13720's union already carries transform)", css.includes(".era-fallout:hover .door:not(:hover){transform:translateY(-1px)}"));
ok("detail doors settle at the band press (pass 1448)", css.includes(".era-fallout:active .door:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1448 is stated after 1447's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover):not(:active){transform") > css.indexOf(".era-fallout:hover .door:not(:hover){transform"));
ok("detail door number lifts on band hover (pass 1449; diag73 + probe73c: transform none in all states; the chip is a leaf box, the badge precedent; clock restated with transform on 15986's winning shape)", css.includes(".era-fallout:hover .door:not(:hover) .no{transform:translateY(-1px)}"));
ok("door number clock restated with transform (pass 1449; on 15986's pip-detail-scoped shape — the winning clock, which outranks 13419's fallout-wide shape on specificity, the after73 first-run diagnosis)", css.includes(".era-fallout .pip-detail .door .no{transition:text-shadow .15s ease,color .15s ease,border-color .15s ease,transform .15s ease}"));
ok("detail door number settles at the band press (pass 1450)", css.includes(".era-fallout:active .door:not(:hover) .no{transform:translateY(1px)}"));
ok("pass 1450 is stated after 1449's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) .no{transform") > css.indexOf(".era-fallout:hover .door:not(:hover) .no{transform"));
ok("xp tabs box lifts on band hover (pass 1451; batch-73 queue item 4, diag73 separated the box on the transform channel for the first time: none through both band states; probe73b flat at its own states; clock restated with transform on 14151's shape)", css.includes(".era-xp:hover .tabs:not(:hover){transform:translateY(-1px)}"));
ok("tabs box clock restated with transform (pass 1451)", css.includes(".era-xp .tabs{transition:border-color .2s ease,box-shadow .2s ease,background-color .2s ease,transform .2s ease}"));
ok("xp tabs box settles at the band press (pass 1452)", css.includes(".era-xp:active .tabs:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1452 is stated after 1451's hover rung so the press wins the tie", css.indexOf(".era-xp:active .tabs:not(:hover):not(:active){transform") > css.indexOf(".era-xp:hover .tabs:not(:hover){transform"));
ok("start chip lifts on band hover (pass 1453; diag73: transform none through both band states; probe73c: its own press owns translateY(3px) at line 1660, guarded out; no clock restate, its union already carries transform)", css.includes(".era-xp:hover .xp-taskbar:not(:hover) .xp-start:not(:hover){transform:translateY(-1px)}"));
ok("start chip settles at the band press (pass 1454)", css.includes(".era-xp:active .xp-taskbar:not(:hover) .xp-start:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1454 is stated after 1453's hover rung so the press wins the tie", css.indexOf(".era-xp:active .xp-taskbar:not(:hover) .xp-start:not(:hover):not(:active){transform") > css.indexOf(".era-xp:hover .xp-taskbar:not(:hover) .xp-start:not(:hover){transform"));
ok("tank wrap lifts on band hover (pass 1455; diag73: transform none through both band states; probe73b flat at its own states; clock restated with transform on line 651's shape; its box-shadow stays killed batch 70 on the documented suppression, a paint channel)", css.includes(".era-aero:hover .tank-wrap:not(:hover){transform:translateY(-1px)}"));
ok("tank wrap clock restated with transform (pass 1455)", css.includes(".tank-wrap{transition:box-shadow .45s ease,transform .45s ease}"));
ok("tank wrap settles at the band press (pass 1456)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1456 is stated after 1455's hover rung so the press wins the tie", css.indexOf(".era-aero:active .tank-wrap:not(:hover):not(:active){transform") > css.indexOf(".era-aero:hover .tank-wrap:not(:hover){transform"));
ok("tank frame lifts on band hover (pass 1457; diag73: transform none through both band states; probe73b flat at its own states; no clock restate, its rest transition computes to all; its border press rung stays closed, batches 44 and 48)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-frame{transform:translateY(-1px)}"));
ok("tank frame settles at the band press (pass 1458)", css.includes(".era-aero:active .tank-wrap:not(:hover) .tank-frame{transform:translateY(1px)}"));
ok("pass 1458 is stated after 1457's hover rung so the press wins the tie", css.indexOf(".era-aero:active .tank-wrap:not(:hover) .tank-frame{transform") > css.indexOf(".era-aero:hover .tank-wrap:not(:hover) .tank-frame{transform"));
ok("w95 bevel button lifts on band hover (pass 1459; diag73: transform none through both band states; probe73c flat at its own states; clock restated with transform on 3621's shape; a geometry pair, not the sheen/glow family, the doors closure stands untouched)", css.includes(".era-doors:hover .door:not(:hover) .w95-b{transform:translateY(-1px)}"));
ok("w95-b clock restated with transform (pass 1459)", css.includes(".era-doors .w95-b{transition:background .15s ease,transform .15s ease}"));
ok("w95 bevel button settles at the band press (pass 1460)", css.includes(".era-doors:active .door:not(:hover):not(:active) .w95-b{transform:translateY(1px)}"));
ok("pass 1460 is stated after 1459's hover rung so the press wins the tie", css.indexOf(".era-doors:active .door:not(:hover):not(:active) .w95-b{transform") > css.indexOf(".era-doors:hover .door:not(:hover) .w95-b{transform"));
ok("no transform band rung reaches the teletext term li rows (kill, batch 73: queue item 5 closes — the rows precedent took tracking, not lifts, for session and source rows; the li is a leaf row whose owning box is the term, taken at 1425/1426; diag73 + probe73c held the li flat in all states, priced and closed)", !/era-teletext:(hover|active)[^{]*\.term li[^{]*\{[^}]*[{;]transform:/.test(css));
ok("no transform reaches the counter strip's ::after (kill, batch 73: queue item 6 closes — the pseudo is the strip's own cursor glyph; the strip's lift at 1429/1430 already moves it, so a pseudo transform double-moves the glyph against its own strip; its ground closed batch 70 as blink-owned; diag73 held its transform at none in all band states)", !/counter-strip::after[^{]*\{[^}]*[{;]transform:/.test(css));
ok("no transform band rung reaches the double-move children (kills, batch 73: the session list under the session block's lift, the xp bar and btns under the card's lift, the xp task and tray dots under the taskbar's lift, the entry head under the entry's lift, the statusbar text cells under the statusbar's lift, the tank glass, rivets and hint under the wrap/frame lifts, the doors .no under the door cards' lift)", !/era-fallout:(hover|active)[^{]*\.pip-session-list[^{]*\{[^}]*[{;]transform:/.test(css) && !/era-xp:(hover|active)[^{]*\.card \.xp-(bar|btns)[^{]*\{[^}]*[{;]transform:/.test(css) && !/era-fallout:(hover|active)[^{]*\.pip-entry-head[^{]*\{[^}]*[{;]transform:/.test(css) && !/era-fallout:(hover|active)[^{]*\.pip-sb-(name|count|clock)[^{]*\{[^}]*[{;]transform:/.test(css) && !/era-aero:(hover|active)[^{]*\.tank-(glass|rivets|hint)[^{]*\{[^}]*[{;]transform:/.test(css) && !/era-doors:(hover|active)[^{]*\.door \.no[^{]*\{[^}]*[{;]transform:/.test(css));
ok("batch-73 touched clocks die under reduced motion (ten targets by standing kill-list entries; no new RM entry was needed)", rm.includes("body.t-gloss .era-fallout .pip-entry,")
  && rm.includes("body.t-gloss .era-fallout .pip-statusbar,")
  && rm.includes("body.t-gloss .era-fallout .pip-detail .door,")
  && rm.includes("body.t-gloss .era-fallout .pip-detail .door .no,")
  && rm.includes("body.t-gloss .era-xp .tabs{transition:none!important}")
  && rm.includes("body.t-gloss .era-xp .xp-start,.pl-skip,")
  && rm.includes(".tank-wrap,.kit-top nav a,.tank-hint,")
  && rm.includes("body.t-gloss .era-aero .tank-frame,")
  && rm.includes("body.t-gloss .era-doors .w95-b{transition:none!important}"));

/* ---------- batch 74 (passes 1461-1480) ---------- */
ok("device lifts on band hover (pass 1461; diag74: transform none through both band states on the sec-head ground, device unhovered; probe74 flat at its own states; clock restated with transform on 13504's shape; its frame colour stays census item 2, a paint channel)", css.includes(".era-fallout:hover .pip-device:not(:hover){transform:translateY(-1px)}"));
ok("device clock restated with transform (pass 1461)", css.includes(".era-fallout .pip-device{transition:box-shadow .25s ease,border-color .25s ease,background-color .25s ease,transform .25s ease}"));
ok("device settles at the band press (pass 1462)", css.includes(".era-fallout:active .pip-device:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1462 is stated after 1461's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover):not(:active){transform") > css.indexOf(".era-fallout:hover .pip-device:not(:hover){transform"));
ok("tab row lifts on band hover (pass 1463; diag74 separated the box on the transform channel for the first time: none through both band states; probe74 flat at its own states; the row owns its 2px bottom rule face, the xp tabs box precedent at 1451; the rule's colour stays census item 2; a clock is stated, none existed)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-tabs{transform:translateY(-1px)}"));
ok("tab row clock stated with transform (pass 1463)", css.includes(".era-fallout .pip-tabs{transition:transform .2s ease}"));
ok("tab row settles at the band press (pass 1464)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-tabs{transform:translateY(1px)}"));
ok("pass 1464 is stated after 1463's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-tabs{transform") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-tabs{transform"));
ok("qv lifts on band hover (pass 1465; diag74 card-body enumeration held it flat at rest; band pairs existed for spacing and ground but no band transform; the card guard excludes its own hover seat; no clock restate, its union already carries transform)", css.includes(".era-xp:hover .card:not(:hover) .qv{transform:translateY(-1px)}"));
ok("qv settles at the band press (pass 1466)", css.includes(".era-xp:active .card:not(:hover):not(:active) .qv{transform:translateY(1px)}"));
ok("pass 1466 is stated after 1465's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .qv{transform") > css.indexOf(".era-xp:hover .card:not(:hover) .qv{transform"));
ok("reroll lifts on band hover (pass 1467; diag74: transform none through both gloss band states; probe74 flat at its own hover and press — its own seats are shadow, glow and spacing, no transform seat; no clock restate, 11527's union carries transform)", css.includes(".era-gloss:hover .reroll:not(:hover){transform:translateY(-1px)}"));
ok("reroll settles at the band press (pass 1468)", css.includes(".era-gloss:active .reroll:not(:hover):not(:active){transform:translateY(1px)}"));
ok("pass 1468 is stated after 1467's hover rung so the press wins the tie", css.indexOf(".era-gloss:active .reroll:not(:hover):not(:active){transform") > css.indexOf(".era-gloss:hover .reroll:not(:hover){transform"));
ok("doors CTA lifts on band hover (pass 1469; band pairs existed for spacing, glow, filter and shadow but no band transform; probe74: rest flat, own hover -1px and own press +2px guarded out; no clock restate, the shared 12274 union carries transform)", css.includes(".era-gloss:hover .cta-row a.btn[href=\"#doors\"]:not(:hover):not(:focus-visible){transform:translateY(-1px)}"));
ok("doors CTA settles at the band press (pass 1470)", css.includes(".era-gloss:active .cta-row a.btn[href=\"#doors\"]:not(:hover):not(:focus-visible){transform:translateY(1px)}"));
ok("pass 1470 is stated after 1469's hover rung so the press wins the tie", css.indexOf(".era-gloss:active .cta-row a.btn[href=\"#doors\"]:not(:hover):not(:focus-visible){transform") > css.indexOf(".era-gloss:hover .cta-row a.btn[href=\"#doors\"]:not(:hover):not(:focus-visible){transform"));
ok("mailto CTA lifts on band hover (pass 1471; the #doors button's twin — same four band channels, no band transform; diag74 flat through both band states)", css.includes(".era-gloss:hover .cta-row a.btn[href^=\"mailto:\"]:not(:hover):not(:focus-visible){transform:translateY(-1px)}"));
ok("mailto CTA settles at the band press (pass 1472)", css.includes(".era-gloss:active .cta-row a.btn[href^=\"mailto:\"]:not(:hover):not(:focus-visible){transform:translateY(1px)}"));
ok("pass 1472 is stated after 1471's hover rung so the press wins the tie", css.indexOf(".era-gloss:active .cta-row a.btn[href^=\"mailto:\"]:not(:hover):not(:focus-visible){transform") > css.indexOf(".era-gloss:hover .cta-row a.btn[href^=\"mailto:\"]:not(:hover):not(:focus-visible){transform"));
ok("detail door button lifts on band hover (pass 1473; diag74 + probe74: transform none in every read, rect 0 at rest in the hidden ITEMS pane, proven on the visible instance in after74; clock restated with transform on 15915's winning pip-detail-scoped shape)", css.includes(".era-fallout:hover .door:not(:hover) .btn{transform:translateY(-1px)}"));
ok("detail button clock restated with transform (pass 1473)", css.includes(".era-fallout .pip-detail .door .btn{transition:box-shadow .2s ease,filter .15s ease,text-shadow .2s ease,letter-spacing .2s ease,background-color .2s ease,color .15s ease,border-color .15s ease,transform .2s ease}"));
ok("detail door button settles at the band press (pass 1474)", css.includes(".era-fallout:active .door:not(:hover) .btn{transform:translateY(1px)}"));
ok("pass 1474 is stated after 1473's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) .btn{transform") > css.indexOf(".era-fallout:hover .door:not(:hover) .btn{transform"));
ok("entry CTA button lifts on band hover (pass 1475; probe74: transform none in every read, rect 0 at rest in the hidden DATA pane, proven on the visible instance in after74; band pairs existed for filter and shadow only; no clock restate, 17388's union carries transform)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-cta .btn{transform:translateY(-1px)}"));
ok("entry CTA button settles at the band press (pass 1476)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-cta .btn{transform:translateY(1px)}"));
ok("pass 1476 is stated after 1475's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-cta .btn{transform") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-cta .btn{transform"));
ok("flag shifts on band hover (pass 1477; independent translate channel — diag74 held the flag's transform at a constant skew matrix, owned by pass3's geometry, and its translate at none; the w95-b glyph precedent; a clock is stated, none existed; quadrant grounds stay closed batch 69)", css.includes(".era-xp:hover .xp-taskbar:not(:hover) .xp-start:not(:hover) .xp-flag{translate:0 -1px}"));
ok("flag clock stated with translate (pass 1477)", css.includes(".era-xp .xp-start .xp-flag{transition:translate .18s ease}"));
ok("flag settles at the band press (pass 1478)", css.includes(".era-xp:active .xp-taskbar:not(:hover) .xp-start:not(:hover):not(:active) .xp-flag{translate:0 1px}"));
ok("pass 1478 is stated after 1477's hover rung so the press wins the tie", css.indexOf(".era-xp:active .xp-taskbar:not(:hover) .xp-start:not(:hover):not(:active) .xp-flag{translate") > css.indexOf(".era-xp:hover .xp-taskbar:not(:hover) .xp-start:not(:hover) .xp-flag{translate"));
ok("rubber ribbon shifts on band hover (pass 1479; independent translate channel — diag74's series held the ribbon's transform in motion under rotate(24deg) + the w2-bob animation, which owns the transform channel outright, and its translate at none; clock restated with translate on 13206's shape)", css.includes(".era-xp:hover .card:not(:hover) .rubber{translate:0 -1px}"));
ok("rubber clock restated with translate (pass 1479)", css.includes(".era-xp .card .rubber{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,box-shadow .18s ease,translate .18s ease}"));
ok("rubber ribbon settles at the band press (pass 1480)", css.includes(".era-xp:active .card:not(:hover) .rubber{translate:0 1px}"));
ok("pass 1480 is stated after 1479's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover) .rubber{translate") > css.indexOf(".era-xp:hover .card:not(:hover) .rubber{translate"));
ok("no band transform rung reaches the burst (kill, batch 74: queue item 3 closes on mechanism evidence — diag74's 28-sample series held the burst at display:none with a 0 rect under xmb-ui.css:136; no box exists, so no transform channel prices; the badge is dead while that rule stands)", !/era-gloss:(hover|active)[^{]*\.burst[^{]*\{/.test(css));
ok("no transform declaration lands on the hero plates themselves (kill, batch 74: queue item 4 closes on diag74's DOM enumeration — ah-scroll's transform is animation-owned by p3-bob, #ah-screen's is the player's constant scale, ah-dialog is display:none, ah-menu's flat identity is unpriceable because hero hover stands deleted and a container :active would shift its links mid-click)", !/\.ah-menu\{[^}]*[{;]transform:/.test(css) && !/\.ah-dialog\{[^}]*[{;]transform:/.test(css) && !/\.ah-vig\{[^}]*[{;]transform:/.test(css));
ok("no band transform rung reaches the hero-grid or the kicker (kills, batch 74: the grid is a groundless container with no face of its own; the kicker is a leaf text line whose geometry belongs to the band)", !/era-gloss:(hover|active)[^{]*\.hero-grid[^{]*\{[^}]*[{;]transform:/.test(css) && !/era-gloss:(hover|active)[^{]*\.kicker[^{]*\{[^}]*[{;]transform:/.test(css));
ok("no band transform rung reaches the pane title or the items layout (kills, batch 74: the title is a leaf heading under the leaf-geometry discipline, its box-shadow closed batch 71 on the same discipline; the layout is a groundless container)", !/era-fallout:(hover|active)[^{]*\.pip-pane-title[^{]*\{[^}]*[{;]transform:/.test(css) && !/era-fallout:(hover|active)[^{]*\.pip-items-layout[^{]*\{[^}]*[{;]transform:/.test(css));
ok("no band transform rung reaches the xp tab or the tray dots (kills: the tab's own pressed rise owns its geometry seat and a band lift would fight the pressed-seat discipline, batch 74; the tray dots are batch 73's double-move children under the taskbar's lift)", !/era-xp:(hover|active)[^{]*\.tab(?![\w-])[^{]*\{[^}]*[{;]transform:/.test(css) && !/era-xp:(hover|active)[^{]*\.xp-tdot[^{]*\{[^}]*[{;]transform:/.test(css));
ok("no band transform rung reaches the brutal cell's text lines (kills, batch 74: leaf text lines inside the taken cell — leaf-geometry discipline; diag74 held both flat in all states)", !/era-brutal:(hover|active)[^{]*\.cell (b|span)[^{]*\{[^}]*[{;]transform:/.test(css));
ok("the flag's and ribbon's transform channels stay owned (kills, batch 74: no transform declaration lands on either — the flag's skew is pass3's geometry and the ribbon's transform is the w2-bob animation's; batch 74 moved only their independent translate)", !/xp-flag[^{]*\{[^}]*[{;]transform:/.test(css) && !/\.rubber[^{]*\{[^}]*[{;]transform:/.test(css));
ok("batch-74 RM additions are standalone rules placed before the kill block (the tab row, the shared cta button shape and the flag were not on the kill list)", css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-fallout .pip-tabs{transition:none!important}}") && css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-gloss .cta-row .btn{transition:none!important}}") && css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-xp .xp-flag{transition:none!important}}") && css.indexOf(".era-fallout .pip-tabs{transition:none!important}") < css.lastIndexOf("@media (prefers-reduced-motion:reduce){"));
ok("batch-74 touched clocks die under reduced motion (seven targets by standing kill-list entries, three by this batch's standalone additions; after74's RM section asserts all ten)", rm.includes("body.t-gloss .era-fallout .pip-device{transition:none!important}")
  && rm.includes("body.t-gloss .era-xp .card .qv,")
  && rm.includes("body.t-gloss .era-fallout .door .btn,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry-cta .btn,")
  && rm.includes("body.t-gloss .era-xp .card .rubber,"));

/* ---------- batch 75 (passes 1481-1500) ---------- */
ok("stamp shifts on band hover (pass 1481; independent translate channel — diag75's series held the stamp's transform in motion under alive-rock in every state, the ribbon precedent at 1479; probe75 held its translate at none through rest, band states and its own states, whose transform seats (281's straighten, 282's .94 press) translate composes with; clock restated with translate on 15359's shape; the scraps' transform kill stands untouched)", css.includes(".era-medieval:hover .stamp{translate:0 -1px}"));
ok("stamp clock restated with translate (pass 1481)", css.includes(".era-medieval .stamp{transition:transform .3s ease,box-shadow .3s ease,text-shadow .18s ease,letter-spacing .18s ease,filter .3s ease,border-color .18s ease,background-color .18s ease,color .18s ease,translate .3s ease}"));
ok("stamp settles at the band press (pass 1482)", css.includes(".era-medieval:active .stamp{translate:0 1px}"));
ok("pass 1482 is stated after 1481's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .stamp{translate") > css.indexOf(".era-medieval:hover .stamp{translate"));
ok("building badge lifts on band hover (pass 1483; probe75 held the .badge.building chip at none through both band states while its live twin took 1413/1414; its own card-hover seat at pass 364 is held out by the card guard, as the live pair guards it; no clock restate, the badge union carries transform)", css.includes(".era-xp:hover .card:not(:hover) .badge.building{transform:translateY(-1px)}"));
ok("building badge settles at the band press (pass 1484)", css.includes(".era-xp:active .card:not(:hover):not(:active) .badge.building{transform:translateY(1px)}"));
ok("pass 1484 is stated after 1483's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:active) .badge.building{transform") > css.indexOf(".era-xp:hover .card:not(:hover) .badge.building{transform"));
ok("work note's words open on band hover (pass 1485; word-spacing — a channel the program has never priced; probe75b held it at 0px in every state beside the note's stepping letter-spacing pair; clock restated with word-spacing on 14723's shape)", css.includes(".era-xp:hover .sec-note{word-spacing:.3px}"));
ok("work note clock restated with word-spacing (pass 1485)", css.includes(".era-xp .sec-note{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,background-color .18s ease,word-spacing .18s ease}"));
ok("work note's words open further at the band press (pass 1486)", css.includes(".era-xp:active .sec-note{word-spacing:.6px}"));
ok("pass 1486 is stated after 1485's hover rung so the press wins the tie", css.indexOf(".era-xp:active .sec-note{word-spacing") > css.indexOf(".era-xp:hover .sec-note{word-spacing"));
ok("notes note's words open on band hover (pass 1487; probe75b flat 0px in every state; clock restated with word-spacing on 14548's shape)", css.includes(".era-news:hover .sec-note{word-spacing:.3px}"));
ok("notes note clock restated with word-spacing (pass 1487)", css.includes(".era-news .sec-note{transition:color .15s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,background-color .18s ease,word-spacing .18s ease}"));
ok("notes note's words open further at the band press (pass 1488)", css.includes(".era-news:active .sec-note{word-spacing:.6px}"));
ok("pass 1488 is stated after 1487's hover rung so the press wins the tie", css.indexOf(".era-news:active .sec-note{word-spacing") > css.indexOf(".era-news:hover .sec-note{word-spacing"));
ok("study note's words open on band hover (pass 1489; probe75b flat 0px in every state; clock restated with word-spacing on 14648's shape)", css.includes(".era-medieval:hover:not(:active) .sec-note{word-spacing:.3px}"));
ok("study note clock restated with word-spacing (pass 1489)", css.includes(".era-medieval .sec-note{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,color .18s ease,background-color .18s ease,word-spacing .18s ease}"));
ok("study note's words open further at the band press (pass 1490)", css.includes(".era-medieval:active .sec-note{word-spacing:.6px}"));
ok("pass 1490 is stated after 1489's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .sec-note{word-spacing") > css.indexOf(".era-medieval:hover:not(:active) .sec-note{word-spacing"));
ok("doors note's words open on band hover (pass 1491; probe75b flat 0px in every state; clock restated with word-spacing on 14686's shape)", css.includes(".era-fallout:hover:not(:active) .sec-note{word-spacing:.3px}"));
ok("doors note clock restated with word-spacing (pass 1491)", css.includes(".era-fallout .sec-note{transition:color .18s ease,text-shadow .2s ease,letter-spacing .2s ease,filter .2s ease,background-color .2s ease,word-spacing .2s ease}"));
ok("doors note's words open further at the band press (pass 1492)", css.includes(".era-fallout:active .sec-note{word-spacing:.6px}"));
ok("pass 1492 is stated after 1491's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .sec-note{word-spacing") > css.indexOf(".era-fallout:hover:not(:active) .sec-note{word-spacing"));
ok("machines note's words open on band hover (pass 1493; probe75b flat 0px in every state; clock restated with word-spacing on 14618's shape)", css.includes(".era-source:hover:not(:active) .sec-note{word-spacing:.3px}"));
ok("machines note clock restated with word-spacing (pass 1493)", css.includes(".era-source .sec-note{transition:color .15s ease,text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,background-color .18s ease,word-spacing .18s ease}"));
ok("machines note's words open further at the band press (pass 1494)", css.includes(".era-source:active .sec-note{word-spacing:.6px}"));
ok("pass 1494 is stated after 1493's hover rung so the press wins the tie", css.indexOf(".era-source:active .sec-note{word-spacing") > css.indexOf(".era-source:hover:not(:active) .sec-note{word-spacing"));
ok("headline's words open on band hover (pass 1495; probe75b flat 0px in every state beside its stepping letter-spacing pair at 8449/8455; its transform closed batch 72 and its box-shadow sits under the batch-71 leaf discipline — word-spacing is a text channel; clock restated with word-spacing on 17446's shape)", css.includes(".era-news:hover .screed .big{word-spacing:.6px}"));
ok("headline clock restated with word-spacing (pass 1495)", css.includes(".era-news .screed .big{transition:color .25s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,background-color .18s ease,border-bottom-color .18s ease,word-spacing .18s ease}"));
ok("headline's words open further at the band press (pass 1496)", css.includes(".era-news:active .screed .big{word-spacing:1.2px}"));
ok("pass 1496 is stated after 1495's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed .big{word-spacing") > css.indexOf(".era-news:hover .screed .big{word-spacing"));
ok("task button's words open on band hover (pass 1497; probe75b flat 0px in every state; its transform is a batch-73 double-move kill and its ink a batch-66 floor kill — word-spacing reopens neither; both winning clocks restated with word-spacing, the plain .18s at 16229 and the :not(.pl-pressed) .07s leave-state at 16230, on the pass-1303 precedent)", css.includes(".era-xp:hover .xp-task:not(:hover){word-spacing:.3px}"));
ok("task clocks restated with word-spacing (pass 1497)", css.includes(".era-xp .xp-task{transition:box-shadow .18s ease,filter .18s ease,text-shadow .18s ease,letter-spacing .18s ease,border-color .18s ease,word-spacing .18s ease}") && css.includes(".era-xp .xp-task:not(.pl-pressed){transition:box-shadow .07s ease,filter .07s ease,text-shadow .07s ease,border-color .07s ease,word-spacing .07s ease}"));
ok("task button's words open further at the band press (pass 1498)", css.includes(".era-xp:active .xp-task:not(:hover):not(:active){word-spacing:.6px}"));
ok("pass 1498 is stated after 1497's hover rung so the press wins the tie", css.indexOf(".era-xp:active .xp-task:not(:hover):not(:active){word-spacing") > css.indexOf(".era-xp:hover .xp-task:not(:hover){word-spacing"));
ok("pane title's words open on band hover (pass 1499; probe75b flat 0px in every state beside its stepping letter-spacing pair at 7862/7869; its transform closed batch 74 and its box-shadow batch 71 on the leaf-geometry discipline — word-spacing is a text channel; clock restated with word-spacing on 13751's shape)", css.includes(".era-fallout:hover .pip-pane-title{word-spacing:.3px}"));
ok("pane title clock restated with word-spacing (pass 1499)", css.includes(".era-fallout .pip-pane-title{transition:color .15s ease,text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,background-color .15s ease,word-spacing .18s ease}"));
ok("pane title's words open further at the band press (pass 1500)", css.includes(".era-fallout:active .pip-pane-title{word-spacing:.6px}"));
ok("pass 1500 is stated after 1499's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-pane-title{word-spacing") > css.indexOf(".era-fallout:hover .pip-pane-title{word-spacing"));
ok("no band translate rung reaches the entry-no or the scraps (kills, batch 75: the entry-no is a leaf text line whose transform is the pl-settle animation's end state — probe75 held its transform at the identity matrix and its translate at none in all states; the scraps' transform was judgment-killed batch 71 and batch 74's method bars translate from reopening a judgment kill)", !/era-medieval:(hover|active)[^{]*\.entry-no[^{]*\{[^}]*[{;]translate:/.test(css) && !/era-medieval:(hover|active)[^{]*\.scrap(?![\w-])[^{]*\{[^}]*[{;]translate:/.test(css));
ok("no band geometry rung reaches the pip-tab or the pip pane (kills, batch 75: the tab's pressed seat is the device owner's pass-366 territory, the xp tab precedent at batch 74 — probe75 held it flat in all states including its own, its clock carries no transform; the pane is a groundless layout container, the pip-detail/pip-log precedent at batch 73)", !/era-fallout:(hover|active)[^{]*\.pip-tab[^{]*\{[^}]*[{;](transform|translate):/.test(css) && !/era-fallout:(hover|active)[^{]*\.pip-pane(?![\w-])[^{]*\{[^}]*[{;](transform|translate):/.test(css));
ok("no band geometry rung reaches the xp tray, the readout row, the w95-ico or the tank canvas (kills, batch 75: the tray is a groundless container of dots inside the taken taskbar; the row falls under batch 73's rows precedent — session and source rows took tracking, not lifts; the ico sits inside the doors .no bar, a batch-73 double-move child, its paint census-only under the doors closure; the canvas is fishtank's drawing surface inside the taken frame)", !/era-xp:(hover|active)[^{]*\.xp-tray[^{]*\{[^}]*[{;](transform|translate):/.test(css) && !/era-source:(hover|active)[^{]*\.row(?![\w-])[^{]*\{[^}]*[{;](transform|translate):/.test(css) && !/era-doors:(hover|active)[^{]*\.w95-ico[^{]*\{[^}]*[{;](transform|translate):/.test(css) && !/era-aero:(hover|active)[^{]*canvas[^{]*\{[^}]*[{;](transform|translate):/.test(css));
ok("no band word-spacing rung reaches the sec-titles (kills, batch 75: the titles are leaf headings whose text channels are their own letter-spacing/shadow families — the word-spacing pairs land on the notes, the headline, the task line and the pane titles only, where the census priced them)", !/era-(xp|news|medieval|fallout|source):(hover|active)[^{]*\.sec-title[^{]*\{[^}]*word-spacing/.test(css));
ok("batch-75 touched clocks die under reduced motion (all ten targets by standing kill-list entries; no new RM entry was needed; after75's RM section asserts all ten)", rm.includes("body.t-gloss .era-medieval .stamp,")
  && rm.includes("body.t-gloss .era-xp .card .badge,")
  && rm.includes("body.t-gloss .era-medieval .sec-note,body.t-gloss .era-xp .sec-note,")
  && rm.includes("body.t-gloss .era-news .screed,body.t-gloss .era-news .screed .big,")
  && rm.includes("body.t-gloss .era-xp .xp-task{transition:none!important}")
  && rm.includes("body.t-gloss .era-fallout .pip-pane-title,"));

ok("screed copy's words open on band hover (pass 1501; probe76 flat 0px in every state beside its stepping letter-spacing pair at 8255/8261 — the tie check is the batch-75 precedent, both text channels on the same shapes with the clock restated; clock restated with word-spacing on 12579's shape)", css.includes(".era-news:hover .screed p:nth-of-type(2){word-spacing:.3px}"));
ok("screed copy clock restated with word-spacing (pass 1501)", css.includes(".era-news .screed p:nth-of-type(2){transition:color .15s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,word-spacing .18s ease}"));
ok("screed copy's words open further at the band press (pass 1502)", css.includes(".era-news:active .screed p:nth-of-type(2){word-spacing:.6px}"));
ok("pass 1502 is stated after 1501's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed p:nth-of-type(2){word-spacing") > css.indexOf(".era-news:hover .screed p:nth-of-type(2){word-spacing"));
ok("scrap copy's words open on band hover (pass 1503; probe76 flat 0px in every state beside the letter-spacing pair at 899/900 on the same :not(.entry-no) shapes; two winning clocks restated with word-spacing on the pass-1497 precedent — 7098's plain scrap clock and 4962's color-only last-of-type clock, whose letter-spacing step stays instant there, unchanged)", css.includes(".era-medieval:hover .scrap p:not(.entry-no){word-spacing:.3px}"));
ok("scrap clocks restated with word-spacing (pass 1503)", css.includes(".era-medieval .scrap p{transition:color .15s ease,text-shadow .2s ease,letter-spacing .18s ease,word-spacing .18s ease}") && css.includes(".era-medieval .scrap p:last-of-type{transition:color .15s ease,word-spacing .18s ease}"));
ok("scrap copy's words open further at the band press (pass 1504)", css.includes(".era-medieval:active .scrap p:not(.entry-no){word-spacing:.6px}"));
ok("pass 1504 is stated after 1503's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap p:not(.entry-no){word-spacing") > css.indexOf(".era-medieval:hover .scrap p:not(.entry-no){word-spacing"));
ok("card line's words open on band hover (pass 1505; probe76 flat 0px in every state beside its stepping letter-spacing pair at 7881/7887; clock restated with word-spacing on 7264's shape)", css.includes(".era-xp:hover .card:not(:hover) .line{word-spacing:.3px}"));
ok("card line clock restated with word-spacing (pass 1505)", css.includes(".era-xp .card .line{transition:color .18s ease,text-shadow .18s ease,letter-spacing .18s ease,word-spacing .18s ease}"));
ok("card line's words open further at the band press (pass 1506)", css.includes(".era-xp:active .card:not(:hover) .line{word-spacing:.6px}"));
ok("pass 1506 is stated after 1505's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover) .line{word-spacing") > css.indexOf(".era-xp:hover .card:not(:hover) .line{word-spacing"));
ok("readout text's words open on band hover (pass 1507; probe76 flat 0px in every state on the device-unhovered reads; its letter-spacing steps by inheritance from the readout box's band pair at 8548/8554 — the pair lands on the text itself on its own colour/filter/shadow band shape at 8638; its ground was killed batch 59 and a text channel reopens no ground; clock restated with word-spacing on 12438's shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{word-spacing:.3px}"));
ok("readout text clock restated with word-spacing (pass 1507)", css.includes(".era-fallout .pip-readout-text{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease}"));
ok("readout text's words open further at the band press (pass 1508)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{word-spacing:.6px}"));
ok("pass 1508 is stated after 1507's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{word-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{word-spacing"));
ok("tank hint's words open on band hover (pass 1509; probe76 flat 0px in every state on the wrap-unhovered reads beside its stepping letter-spacing pair at 10057/10063; its text-shadow ground stays closed batch 53, its box-shadow kill stays scoped to wrap-engaged states and its transform a batch-73 double-move kill; clock restated with word-spacing on 15130's shape)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{word-spacing:.3px}"));
ok("tank hint clock restated with word-spacing (pass 1509)", css.includes(".tank-hint{transition:background .3s ease,border-color .45s ease,color .3s ease,opacity .3s ease,letter-spacing .3s ease,filter .3s ease,box-shadow .3s ease,word-spacing .3s ease}"));
ok("tank hint's words open further at the band press (pass 1510)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{word-spacing:.6px}"));
ok("pass 1510 is stated after 1509's hover rung so the press wins the tie", css.indexOf(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{word-spacing") > css.indexOf(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{word-spacing"));
ok("row name's words open on band hover (pass 1511; probe76 flat 0px in every state beside its stepping letter-spacing pair at 9426/9434; its ink is a batch-64 floor kill and its ground a batch-59 kill; clock restated with word-spacing on 12196's shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row-name{word-spacing:.3px}"));
ok("row name clock restated with word-spacing (pass 1511)", css.includes(".era-fallout .pip-row-name{transition:letter-spacing .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease}"));
ok("row name's words open further at the band press (pass 1512)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row-name{word-spacing:.6px}"));
ok("pass 1512 is stated after 1511's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-row-name{word-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-row-name{word-spacing"));
ok("row number's words open on band hover (pass 1513; probe76 flat 0px in every state beside its stepping letter-spacing pair at 13564/13571 — two words, one gap, the pane-title precedent at 1499/1500; its ink is a batch-64 floor kill; clock restated with word-spacing on 12171's shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover) .pip-row-no{word-spacing:.3px}"));
ok("row number clock restated with word-spacing (pass 1513)", css.includes(".era-fallout .pip-row-no{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease,word-spacing .15s ease}"));
ok("row number's words open further at the band press (pass 1514)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active) .pip-row-no{word-spacing:.6px}"));
ok("pass 1514 is stated after 1513's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active) .pip-row-no{word-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover) .pip-row-no{word-spacing"));
ok("session row's words open on band hover (pass 1515; probe76 flat 0px in every state on the visible DATA-pane instance beside its stepping letter-spacing pair at 17367/17373; its box-shadow sits under batch 69's discipline closure and its transform under batch 74's; clock restated with word-spacing on 17366's shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){word-spacing:.3px}"));
ok("session row clock restated with word-spacing (pass 1515)", css.includes(".era-fallout .pip-session-row{transition:background-color .12s steps(2,end),color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease}"));
ok("session row's words open further at the band press (pass 1516)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){word-spacing:.6px}"));
ok("pass 1516 is stated after 1515's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){word-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){word-spacing"));
ok("entry head's words open on band hover (pass 1517; probe76 flat 0px in every state beside its stepping letter-spacing pair at 13782/13790; probe76b placed the heads in the DATA pane's door log and the after-proof reads the visible instance there; clock restated with word-spacing on 15793's shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-head{word-spacing:.3px}"));
ok("entry head clock restated with word-spacing (pass 1517)", css.includes(".era-fallout .pip-entry-head{transition:text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,background-color .15s ease,color .15s ease,word-spacing .18s ease}"));
ok("entry head's words open further at the band press (pass 1518)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-head{word-spacing:.6px}"));
ok("pass 1518 is stated after 1517's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-head{word-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-head{word-spacing"));
ok("card name's words open on band hover (pass 1519; probe76 flat 0px in every state beside its stepping letter-spacing pair at 7917/7923; its ground was killed batch 60 and its ink is a batch-65 floor kill; clock restated with word-spacing on 17851's shape)", css.includes(".era-xp:hover .card:not(:hover) .xp-name{word-spacing:.3px}"));
ok("card name clock restated with word-spacing (pass 1519)", css.includes(".era-xp .card .xp-name{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,box-shadow .18s ease,word-spacing .18s ease}"));
ok("card name's words open further at the band press (pass 1520)", css.includes(".era-xp:active .card:not(:hover) .xp-name{word-spacing:.6px}"));
ok("pass 1520 is stated after 1519's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover) .xp-name{word-spacing") > css.indexOf(".era-xp:hover .card:not(:hover) .xp-name{word-spacing"));
ok("no word-spacing rung reaches the teletext prompt or a colophon (kills, batch 76: the prompt's text is a single token with zero spaces — probe76 counted 0 — so word-spacing can never show on it, a designer-eye kill; the colophon enumerates to zero instances on the home page in probe76 and after76, a NO-BOX verdict, and its rules stand for the dead-selector cleanup's owner)", !/\.prompt[^{]*\{[^}]*word-spacing/.test(css) && !/\.colophon[^{]*\{[^}]*word-spacing/.test(css));
ok("batch-76 touched clocks die under reduced motion (all ten targets by standing kill-list entries; no new RM entry was needed; after76's RM section asserts all ten)", rm.includes("body.t-gloss .era-news .screed p,")
  && rm.includes("body.t-gloss .era-medieval .scrap p,")
  && rm.includes("body.t-gloss .era-news .sec-title,body.t-gloss .era-xp .card .line{transition:none!important}")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-text,")
  && rm.includes(".tank-wrap,.kit-top nav a,.tank-hint,")
  && rm.includes("body.t-gloss .era-fallout .pip-row-name,")
  && rm.includes("body.t-gloss .era-fallout .pip-row-no,")
  && rm.includes("body.t-gloss .era-fallout .pip-session-row,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry-head,")
  && rm.includes("body.t-gloss .era-xp .card .xp-name,body.t-gloss .era-teletext .term li b{transition:none!important}"));

ok("door heading's words open on band hover (pass 1521; probe77 flat 0px in every state — rest, band hover, band press, door hover, door press — beside its band letter-spacing pair at 8193/8199, proven on the visible ITEMS-pane detail instance with three, three and two spaces in-sample; clock restated with word-spacing on 14311's shape)", css.includes(".era-fallout:hover .door:not(:hover) h3{word-spacing:.3px}"));
ok("door heading clock restated with word-spacing (pass 1521)", css.includes(".era-fallout .door h3{transition:background-size .3s ease,color .3s ease,text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,background-color .18s ease,word-spacing .18s ease}"));
ok("door heading's words open further at the band press (pass 1522)", css.includes(".era-fallout:active .door:not(:hover) h3{word-spacing:.6px}"));
ok("pass 1522 is stated after 1521's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) h3{word-spacing") > css.indexOf(".era-fallout:hover .door:not(:hover) h3{word-spacing"));
ok("scrap heading's words open on band hover (pass 1523; probe77 flat 0px in every state beside its band letter-spacing pair at 10343/10348, one and two spaces in-sample; its box-shadow sits under the batch-71 leaf discipline — word-spacing is a text channel; clock restated with word-spacing on 13586's shape)", css.includes(".era-medieval:hover .scrap h3{word-spacing:.3px}"));
ok("scrap heading clock restated with word-spacing (pass 1523)", css.includes(".era-medieval .scrap h3{transition:background-size .3s ease,color .3s ease,text-shadow .2s ease,letter-spacing .2s ease,background-color .2s ease,word-spacing .2s ease}"));
ok("scrap heading's words open further at the band press (pass 1524)", css.includes(".era-medieval:active .scrap h3{word-spacing:.6px}"));
ok("pass 1524 is stated after 1523's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap h3{word-spacing") > css.indexOf(".era-medieval:hover .scrap h3{word-spacing"));
ok("readout name's words open at the device seat (pass 1525; seat named per the queue — its letter-spacing family lives on the readout/device states at 5425 and 4912, not the band; probe77 flat 0px in every state, three spaces in-sample; clock restated with word-spacing on 14836's shape)", css.includes(".pip-device:hover .pip-readout:not(:hover) .pip-readout-name{word-spacing:.3px}"));
ok("readout name clock restated with word-spacing (pass 1525)", css.includes(".era-fallout .pip-readout-name{transition:letter-spacing .15s ease,filter .15s ease,color .15s ease,word-spacing .15s ease}"));
ok("readout name's words open further at the readout press (pass 1526)", css.includes(".era-fallout .pip-readout:active .pip-readout-name{word-spacing:.6px}"));
ok("pass 1526 is stated after 1525's device rung so the press wins the tie", css.indexOf(".era-fallout .pip-readout:active .pip-readout-name{word-spacing") > css.indexOf(".pip-device:hover .pip-readout:not(:hover) .pip-readout-name{word-spacing"));
ok("readout number's words open at the device seat (pass 1527; it owns no letter-spacing rule — its band steps arrive by inheritance from the readout head's pair at 9732/9739, the batch-76 mechanism; its own seats are the glow rungs at 5413 and 4900; probe77 flat 0px in every state, two words one gap; clock restated with word-spacing on 14859's shape)", css.includes(".pip-device:hover .pip-readout:not(:hover) .pip-readout-no{word-spacing:.3px}"));
ok("readout number clock restated with word-spacing (pass 1527)", css.includes(".era-fallout .pip-readout-no{transition:text-shadow .15s ease,filter .15s ease,color .15s ease,word-spacing .15s ease}"));
ok("readout number's words open further at the readout press (pass 1528)", css.includes(".era-fallout .pip-readout:active .pip-readout-no{word-spacing:.6px}"));
ok("pass 1528 is stated after 1527's device rung so the press wins the tie", css.indexOf(".era-fallout .pip-readout:active .pip-readout-no{word-spacing") > css.indexOf(".pip-device:hover .pip-readout:not(:hover) .pip-readout-no{word-spacing"));
ok("selection name's words open on band hover (pass 1529; batch 58's kill covers the parent cell's letter-spacing only — the name child is sovereign with its own pairs and three spaces of its own text, so the dash mechanism does not transfer; probe77 flat 0px in every state beside its band letter-spacing pair at 9109/9116; clock restated with word-spacing on 14785's shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel-name{word-spacing:.3px}"));
ok("selection name clock restated with word-spacing (pass 1529)", css.includes(".era-fallout .pip-sb-sel-name{transition:letter-spacing .15s ease,text-shadow .15s ease,color .15s ease,word-spacing .15s ease}"));
ok("selection name's words open further at the band press (pass 1530)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel-name{word-spacing:.6px}"));
ok("pass 1530 is stated after 1529's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel-name{word-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel-name{word-spacing"));
ok("selection number's words open on band hover (pass 1531; the sibling child under the same batch-58 scope read; probe77 flat 0px in every state beside its band letter-spacing pair at 9857/9864, two words one gap; clock restated with word-spacing on 14810's shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel-no{word-spacing:.3px}"));
ok("selection number clock restated with word-spacing (pass 1531)", css.includes(".era-fallout .pip-sb-sel-no{transition:text-shadow .15s ease,letter-spacing .15s ease,color .15s ease,word-spacing .15s ease}"));
ok("selection number's words open further at the band press (pass 1532)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel-no{word-spacing:.6px}"));
ok("pass 1532 is stated after 1531's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-sel-no{word-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-sel-no{word-spacing"));
ok("statusbar name's words open on band hover (pass 1533; probe77 flat 0px in every state beside its band letter-spacing pair at 13366/13372, one space in-sample; its winning clock is the shared .pip-sb-cell clock and the restate lands on that owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-name{word-spacing:.3px}"));
ok("statusbar shared cell clock restated with word-spacing (pass 1533; serves the name at 1533 and the count at 1535)", css.includes(".era-fallout .pip-sb-cell{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease,box-shadow .15s ease,background-color .15s ease,border-color .15s ease,color .15s ease,border-left-color .15s ease,word-spacing .15s ease}"));
ok("statusbar name's words open further at the band press (pass 1534)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-name{word-spacing:.6px}"));
ok("pass 1534 is stated after 1533's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-name{word-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-name{word-spacing"));
ok("statusbar count's words open on band hover (pass 1535; probe77 flat 0px in every state beside its band letter-spacing pair at 9026/9035, one space in-sample; clock is the shared cell restate at pass 1533, no second restate stated)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-count{word-spacing:.3px}"));
ok("statusbar count's words open further at the band press (pass 1536)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-count{word-spacing:.6px}"));
ok("pass 1536 is stated after 1535's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-count{word-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-count{word-spacing"));
ok("machines name's words open on band hover (pass 1537; batch 58's kill covers the source ROW's letter-spacing and color — the row owns no direct text; the name child is sovereign with its own band pair at 7705/7709 and the inheritance mechanism does not transfer to a pair stated on the child; probe77 flat 0px in every state including the row-hover read; clock restated with word-spacing on 12220's shape)", css.includes(".era-source:hover .readout .name{word-spacing:.3px}"));
ok("machines name clock restated with word-spacing (pass 1537)", css.includes(".era-source .readout .row .name{transition:text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,word-spacing .18s ease}"));
ok("machines name's words open further at the band press (pass 1538)", css.includes(".era-source:active .readout .name{word-spacing:.6px}"));
ok("pass 1538 is stated after 1537's hover rung so the press wins the tie", css.indexOf(".era-source:active .readout .name{word-spacing") > css.indexOf(".era-source:hover .readout .name{word-spacing"));
ok("machines value's words open on band hover (pass 1539; the row's second sovereign child under the same batch-58 scope read; probe77 flat 0px in every state beside its band letter-spacing pair at 7690/7694, four to nine spaces in-sample on every value; clock restated with word-spacing on 11931's shape)", css.includes(".era-source:hover .readout .val{word-spacing:.3px}"));
ok("machines value clock restated with word-spacing (pass 1539)", css.includes(".era-source .readout .val{transition:color .2s ease,text-shadow .2s ease,letter-spacing .18s ease,filter .2s ease,word-spacing .18s ease}"));
ok("machines value's words open further at the band press (pass 1540)", css.includes(".era-source:active .readout .val{word-spacing:.6px}"));
ok("pass 1540 is stated after 1539's hover rung so the press wins the tie", css.indexOf(".era-source:active .readout .val{word-spacing") > css.indexOf(".era-source:hover .readout .val{word-spacing"));
ok("no word-spacing rung reaches the term link or label lines, and none reaches the pip-sb-sel cell itself (kills, batch 77: every term li a text and every term li b text is a single token with zero spaces — probe77 counted 0 on all ten instances — so the channel can never show on either line, the batch-76 mechanism; the sb-sel parent's own text is the separator dash under batch 58's scope, and the pairs at 1529-1532 land on its sovereign children only)", !/\.term li a[^{]*\{[^}]*word-spacing/.test(css) && !/\.term li b[^{]*\{[^}]*word-spacing/.test(css) && !/\.pip-sb-sel\{[^}]*word-spacing:/.test(css));
ok("batch-77 touched clocks die under reduced motion (all ten targets by standing kill-list entries; no new RM entry was needed; after77's RM section asserts all ten)", rm.includes("body.t-gloss .era-fallout .door h3,")
  && rm.includes("body.t-gloss .era-medieval .scrap h3,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-name,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-no,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-sel-name,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-sel-no,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-name,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-count,")
  && rm.includes("body.t-gloss .era-source .readout .row .name,")
  && rm.includes("body.t-gloss .era-source .readout .val,.ah-dialog::after"));

ok("door number's words open on band hover (pass 1541; the batch-77 reserve, its clock mechanism settled before drafting — CDP matched styles in probe78 prove its letter-spacing steps at 8213/8219 ride the fallout-wide shapes while the winning clock is the pip-detail-scoped shape at 18284 with no letter-spacing entry, so the steps seat on 8213/8219's shapes and the clock restates on the owning shape with word-spacing added only, the scrap p:last-of-type precedent; probe78 flat 0px in every state, one space per instance)", css.includes(".era-fallout:hover .door:not(:hover) .no{word-spacing:.3px}"));
ok("door number clock restated with word-spacing on the owning pip-detail shape (pass 1541)", css.includes(".era-fallout .pip-detail .door .no{transition:text-shadow .15s ease,color .15s ease,border-color .15s ease,transform .15s ease,word-spacing .15s ease}"));
ok("door number's words open further at the band press (pass 1542)", css.includes(".era-fallout:active .door:not(:hover) .no{word-spacing:.6px}"));
ok("pass 1542 is stated after 1541's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) .no{word-spacing") > css.indexOf(".era-fallout:hover .door:not(:hover) .no{word-spacing"));
ok("door lines' words open on band hover (pass 1543; the same clock split as the number, settled the same way — band letter-spacing steps at 7899/7905 on the fallout-wide shapes, winning clock 12508's pip-detail shape restated with word-spacing added only; probe78 flat 0px in every state with 52, 33, 46 and 25 spaces in-sample; their ground was killed batch 61, a different channel)", css.includes(".era-fallout:hover .door:not(:hover) p{word-spacing:.3px}"));
ok("door lines clock restated with word-spacing on the owning pip-detail shape (pass 1543)", css.includes(".era-fallout .pip-detail .door p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease}"));
ok("door lines' words open further at the band press (pass 1544)", css.includes(".era-fallout:active .door:not(:hover) p{word-spacing:.6px}"));
ok("pass 1544 is stated after 1543's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) p{word-spacing") > css.indexOf(".era-fallout:hover .door:not(:hover) p{word-spacing"));
ok("log entry lines' words open on band hover (pass 1545; beside their band letter-spacing pair at 1355/1356, witnessed on the visible DATA-pane entries in probe78, flat 0px in every state including entry hover and entry press, 52, 33, 46 and 25 spaces in-sample; clock restated with word-spacing on 16988's shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){word-spacing:.3px}"));
ok("log entry lines clock restated with word-spacing (pass 1545)", css.includes(".era-fallout .pip-entry p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease}"));
ok("log entry lines' words open further at the band press (pass 1546)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){word-spacing:.6px}"));
ok("pass 1546 is stated after 1545's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){word-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){word-spacing"));
ok("statusbar clock's words open on band hover (pass 1547; the statusbar's third cell — probe78 flat 0px in every state including the device seat, one space in-sample; the pair seats on the band shapes with its siblings at 1533-1536, and NO clock restate is stated for the cell: the shared .pip-sb-cell clock restated at 1533 already carries word-spacing and probe78's computed read shows that union winning on the clock cell)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-clock{word-spacing:.3px}") && css.includes(".era-fallout .pip-sb-cell{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease,box-shadow .15s ease,background-color .15s ease,border-color .15s ease,color .15s ease,border-left-color .15s ease,word-spacing .15s ease}"));
ok("statusbar clock's words open further at the band press (pass 1548)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-clock{word-spacing:.6px}"));
ok("pass 1548 is stated after 1547's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-clock{word-spacing") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-clock{word-spacing"));
ok("no clock rule is restated on the statusbar clock's own shape (pass 1547 states steps only; its own 15010 clock stands as written, the shared cell clock carries the channel)", !/\.pip-sb-clock\{transition:[^}]*word-spacing/.test(css));
ok("foot badges' words open on band hover (pass 1549; on their tracking pair's guard shapes at 861/862 — the term held out, the badge held out, :target stood down; probe78 flat 0px in every state including their own hover, four, four, one and one spaces in-sample; their ground kill batch 59 was the foot-badges box, not the badge leaf's text channel; clock restated with word-spacing on 15410's shape)", css.includes(".era-teletext:not(:target):hover .term:not(:hover):not(:focus-within) .fbadge:not(:hover){word-spacing:.3px}"));
ok("foot badge clock restated with word-spacing (pass 1549)", css.includes(".era-teletext .fbadge{transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease,letter-spacing .16s ease,text-shadow .16s ease,filter .16s ease,background-color .16s ease,color .16s ease,word-spacing .16s ease}"));
ok("foot badges' words open further at the band press (pass 1550)", css.includes(".era-teletext:not(:target):active .term:not(:active):not(:focus-within) .fbadge:not(:hover):not(:active){word-spacing:.6px}"));
ok("pass 1550 is stated after 1549's hover rung so the press wins the tie", css.indexOf(".era-teletext:not(:target):active .term:not(:active):not(:focus-within) .fbadge:not(:hover):not(:active){word-spacing") > css.indexOf(".era-teletext:not(:target):hover .term:not(:hover):not(:focus-within) .fbadge:not(:hover){word-spacing"));
ok("card index lines' words open at the card hover (pass 1551; the sec-title pairs drafted first for this rung were struck by the standing batch-75 sec-title kill above and the slate refilled from the same census — the idx pair seats on its tracking pair's card shapes at 6345/7244; probe78 flat 0px in every state, two to four spaces on all eleven instances; its transform kill batch 72 and box-shadow discipline batch 71 stand untouched)", css.includes(".era-xp .card:hover .idx{word-spacing:.3px}"));
ok("card index clock restated with word-spacing (pass 1551)", css.includes(".era-xp .card .idx{transition:letter-spacing .18s ease,text-shadow .15s ease,color .18s ease,filter .18s ease,background-color .18s ease,word-spacing .18s ease}"));
ok("card index lines' words open further at the card press (pass 1552)", css.includes(".era-xp .card:active .idx{word-spacing:.6px}"));
ok("pass 1552 is stated after 1551's hover rung so the press wins the tie", css.indexOf(".era-xp .card:active .idx{word-spacing") > css.indexOf(".era-xp .card:hover .idx{word-spacing"));
ok("card badges' words open on band hover (pass 1553; beside their band letter-spacing pair at 7963/7967 on the card-held-out shapes; probe78 flat 0px in every state, one to three spaces on ten of eleven instances — the LIVE badge is a single token and never shows the channel, the pair prices the family line; clock restated with word-spacing on 17507's shape)", css.includes(".era-xp:hover .card:not(:hover) .badge{word-spacing:.3px}"));
ok("card badge clock restated with word-spacing (pass 1553)", css.includes(".era-xp .card .badge{transition:transform .18s ease,box-shadow .18s ease,color .18s ease,letter-spacing .18s ease,text-shadow .18s ease,background-color .18s ease,border-color .18s ease,filter .18s ease,word-spacing .18s ease}"));
ok("card badges' words open further at the band press (pass 1554)", css.includes(".era-xp:active .card:not(:hover) .badge{word-spacing:.6px}"));
ok("pass 1554 is stated after 1553's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover) .badge{word-spacing") > css.indexOf(".era-xp:hover .card:not(:hover) .badge{word-spacing"));
ok("counter labels' words open on band hover (pass 1555; beside their band letter-spacing pair at 9550/9557 on the cell-held-out shapes; probe78 flat 0px through rest, band hover and band press, one space on all four labels; the label's filter kill batch 71 is a floor judgment on a different channel; clock restated with word-spacing on 5287's shape at the tracking duration)", css.includes(".era-brutal:hover .cell:not(:hover) span{word-spacing:.3px}"));
ok("counter label clock restated with word-spacing (pass 1555)", css.includes(".era-brutal .cell span{transition:letter-spacing .25s ease,color .2s ease,text-shadow .2s ease,word-spacing .25s ease}"));
ok("counter labels' words open further at the band press (pass 1556)", css.includes(".era-brutal:active .cell:not(:hover) span{word-spacing:.6px}"));
ok("pass 1556 is stated after 1555's hover rung so the press wins the tie", css.indexOf(".era-brutal:active .cell:not(:hover) span{word-spacing") > css.indexOf(".era-brutal:hover .cell:not(:hover) span{word-spacing"));
ok("study entry numbers' words open on band hover (pass 1557; beside their band letter-spacing pair at 7575/7582; probe78 flat 0px through rest, band hover and band press — the book instance carries one space and shows the channel, the essays instance is a single token; its translate kill batch 75 is a geometry mechanism and stands untouched; clock restated with word-spacing on 16713's scrap-scoped shape, the computed winner)", css.includes(".era-medieval:hover .entry-no{word-spacing:.3px}"));
ok("study entry number clock restated with word-spacing (pass 1557)", css.includes(".era-medieval .scrap p.entry-no{transition:color .15s ease,text-shadow .2s ease,letter-spacing .18s ease,box-shadow .2s ease,filter .2s ease,word-spacing .18s ease}"));
ok("study entry numbers' words open further at the band press (pass 1558)", css.includes(".era-medieval:active .entry-no{word-spacing:.6px}"));
ok("pass 1558 is stated after 1557's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .entry-no{word-spacing") > css.indexOf(".era-medieval:hover .entry-no{word-spacing"));
ok("doors body lines' words open on band hover (pass 1559; beside their band letter-spacing pair at 7743/7747, whose shapes carry no door guard — probe78's own-state read confirmed the steps fire at door hover too; the doors closure names the sheen/glow family on the .no bar and the cards' headings, and this is body copy whose text channel is already in the pair system; their ground kill batch 61 and floor-ink kill batch 65 stand untouched; clock restated with word-spacing on 12632's shape)", css.includes(".era-doors:hover .door p:last-of-type{word-spacing:.3px}"));
ok("doors body line clock restated with word-spacing (pass 1559)", css.includes(".era-doors .door p:last-of-type{transition:padding-left .25s ease,text-indent .25s ease,box-shadow .25s ease,letter-spacing .18s ease,filter .18s ease,text-shadow .18s ease,word-spacing .18s ease}"));
ok("doors body lines' words open further at the band press (pass 1560)", css.includes(".era-doors:active .door p:last-of-type{word-spacing:.6px}"));
ok("pass 1560 is stated after 1559's hover rung so the press wins the tie", css.indexOf(".era-doors:active .door p:last-of-type{word-spacing") > css.indexOf(".era-doors:hover .door p:last-of-type{word-spacing"));
ok("no word-spacing rung is stated on the pip entry number or the medieval stamp (inheritance coverage, batch 78: probe78 read the entry number's steps arriving at .3px/.6px from the entry head's pair at 1517/1518 and probe78b read the stamp's at .3px/.6px from the scrap paragraph's pair at 1501-1504 — both channels already step by inheritance, so no second pair is stated on either child)", !/\.pip-entry-no[^{]*\{[^}]*word-spacing/.test(css) && !/\.stamp[^{]*\{[^}]*word-spacing/.test(css));
ok("no word-spacing rung reaches the kit chrome lines (census closure, batch 78: the kit word, its small and the p3 clock held flat at rest and at their own hover in probe78, no band and no own-state seat names itself, and the p3 clock's text changed between samples — a live per-second line, read by the cycle-as-control method)", !/\.kit-word[^{]*\{[^}]*word-spacing/.test(css) && !/\.p3-clock[^{]*\{[^}]*word-spacing/.test(css));
ok("batch-78 touched clocks die under reduced motion (all ten targets by standing kill-list entries; no new RM entry was needed; after78's RM section asserts all ten)", rm.includes("body.t-gloss .era-fallout .pip-detail .door .no,")
  && rm.includes("body.t-gloss .era-fallout .pip-detail .door p,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry p,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-clock,")
  && rm.includes("body.t-gloss .era-teletext .fbadge,")
  && rm.includes("body.t-gloss .era-xp .card .idx,body.t-gloss .era-xp .card .badge,")
  && rm.includes("body.t-gloss .era-brutal .cell span,")
  && rm.includes("body.t-gloss .era-medieval .entry-no,")
  && rm.includes("body.t-gloss .era-doors .door p:last-of-type,"));

ok("counter figures' words open on band hover (pass 1561; queue item 3's last word-spacing read — probe79 flat 0px in every state ON THE SPACED INSTANCE idx 3 '2 / DAY' with two spaces, beside the band letter pair at 9689/9697; the numeral instances are live counters with no spaces and never show the channel, the family-line pricing of the card badges at 1553; the brutal b filter kill batch 68 is a different channel; clock restated with word-spacing on 17729's shape, the computed winner)", css.includes(".era-brutal:hover .cell:not(:hover) b{word-spacing:.3px}"));
ok("counter figure clock restated with word-spacing (pass 1561)", css.includes(".era-brutal .cell b{transition:color .18s ease,text-shadow .2s ease,letter-spacing .18s ease,filter .18s ease,word-spacing .18s ease}"));
ok("counter figures' words open further at the band press (pass 1562)", css.includes(".era-brutal:active .cell:not(:hover) b{word-spacing:.6px}"));
ok("pass 1562 is stated after 1561's hover rung so the press wins the tie", css.indexOf(".era-brutal:active .cell:not(:hover) b{word-spacing") > css.indexOf(".era-brutal:hover .cell:not(:hover) b{word-spacing"));
ok("door headings' words open on band hover (pass 1563; priced only after the doors closure's named scope was re-read in full — the closure reaches the sheen/glow family on the .no bar and the headings plus the h2a filter, and word-spacing is a text channel outside it, the door h3 precedent at 1521/1522; probe79 flat 0px on the spaced instance idx 1 'Project Updates', one space, beside the band letter pair at 7672/7678 with no door guard; the single-token instances never show the channel, the entry-no family precedent at 1557; its batch-65 floor-ink kill stands untouched; clock restated with word-spacing on 7671's shape)", css.includes(".era-doors:hover .door h2 a{word-spacing:.3px}"));
ok("door heading clock restated with word-spacing (pass 1563)", css.includes(".era-doors .door h2 a{transition:background-size .25s ease,background-color .2s ease,color .2s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease}"));
ok("door headings' words open further at the band press (pass 1564)", css.includes(".era-doors:active .door h2 a{word-spacing:.6px}"));
ok("pass 1564 is stated after 1563's hover rung so the press wins the tie", css.indexOf(".era-doors:active .door h2 a{word-spacing") > css.indexOf(".era-doors:hover .door h2 a{word-spacing"));
ok("no word-spacing rung reaches the doors .no bar (doors closure, re-asserted batch 79: the bar is named in the closure itself; probe79 re-read it flat at 0px through every state beside its letter pair — census only while the closure stands)", !/\.era-doors[^{]*\.no[^{]*\{[^}]*word-spacing/.test(css));
ok("readout text's leading opens on band hover (pass 1565; batch 79 opens the line-height channel, which has no entry anywhere in the sheet or ledger before this batch — probe79b flat 23.25px on three lines witnessed on the visible STAT pane, beside the word pair at 1507/1508 on the same shapes; the device-overflow question settled before drafting by simulation: at the press step the device grew with the text, scrollHeight equal to clientHeight, nothing clipped; clock restated with line-height on 19068's shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{line-height:23.95px}"));
ok("readout text clock restated with line-height (pass 1565)", css.includes(".era-fallout .pip-readout-text{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease,line-height .15s ease}"));
ok("readout text's leading opens further at the band press (pass 1566)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{line-height:24.65px}"));
ok("pass 1566 is stated after 1565's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{line-height") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{line-height"));
ok("detail door lines' leading opens on band hover (pass 1567; probe79b flat 20.925px on four lines witnessed on the visible ITEMS pane, beside the word pair at 1543/1544 on the same fallout-wide shapes; overflow simulation at the press step grew pane and device together with no clipping; clock restated with line-height on the owning pip-detail shape, 1543's restate)", css.includes(".era-fallout:hover .door:not(:hover) p{line-height:21.625px}"));
ok("detail door lines clock restated with line-height on the pip-detail shape (pass 1567)", css.includes(".era-fallout .pip-detail .door p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease,line-height .15s ease}"));
ok("detail door lines' leading opens further at the band press (pass 1568)", css.includes(".era-fallout:active .door:not(:hover) p{line-height:22.325px}"));
ok("pass 1568 is stated after 1567's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) p{line-height") > css.indexOf(".era-fallout:hover .door:not(:hover) p{line-height"));
ok("log entry lines' leading opens on band hover (pass 1569; probe79b flat 23.25px on three lines witnessed on the visible DATA pane, beside the word pair at 1545/1546 on the same shapes; the overflow simulation at the press step left the device scrollHeight unchanged — headroom inside the pane; clock restated with line-height on 16988's shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){line-height:23.95px}"));
ok("log entry lines clock restated with line-height (pass 1569)", css.includes(".era-fallout .pip-entry p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease}"));
ok("log entry lines' leading opens further at the band press (pass 1570)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){line-height:24.65px}"));
ok("pass 1570 is stated after 1569's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){line-height") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){line-height"));
ok("screed copy's leading opens on band hover (pass 1571; probe79 flat 23.25px on three lines of broadsheet body copy in open flow, beside the word pair at 1501/1502 on the same shapes; clock restated with line-height on 18990's shape)", css.includes(".era-news:hover .screed p:nth-of-type(2){line-height:23.95px}"));
ok("screed copy clock restated with line-height (pass 1571)", css.includes(".era-news .screed p:nth-of-type(2){transition:color .15s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,word-spacing .18s ease,line-height .18s ease}"));
ok("screed copy's leading opens further at the band press (pass 1572)", css.includes(".era-news:active .screed p:nth-of-type(2){line-height:24.65px}"));
ok("pass 1572 is stated after 1571's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed p:nth-of-type(2){line-height") > css.indexOf(".era-news:hover .screed p:nth-of-type(2){line-height"));
ok("scrap copy's leading opens on band hover (pass 1573; probe79 flat 23.25px on the body line's two lines; the pair seats on p:last-of-type only — the stamp line's height is set by its inline stamp, not by leading, so the channel cannot price there; clock restated with line-height on the p:last-of-type shape, 1503's restate and the body line's computed winner)", css.includes(".era-medieval:hover .scrap p:last-of-type{line-height:23.95px}"));
ok("scrap body clock restated with line-height (pass 1573)", css.includes(".era-medieval .scrap p:last-of-type{transition:color .15s ease,word-spacing .18s ease,line-height .18s ease}"));
ok("scrap copy's leading opens further at the band press (pass 1574)", css.includes(".era-medieval:active .scrap p:last-of-type{line-height:24.65px}"));
ok("pass 1574 is stated after 1573's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap p:last-of-type{line-height") > css.indexOf(".era-medieval:hover .scrap p:last-of-type{line-height"));
ok("card lines' leading opens on band hover (pass 1575; probe79 flat 20.15px on one to twelve lines across the eleven cards, beside the word pair at 1505/1506 on the same card-held-out shapes; clock restated with line-height on 19043's shape)", css.includes(".era-xp:hover .card:not(:hover) .line{line-height:20.85px}"));
ok("card line clock restated with line-height (pass 1575)", css.includes(".era-xp .card .line{transition:color .18s ease,text-shadow .18s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease}"));
ok("card lines' leading opens further at the band press (pass 1576)", css.includes(".era-xp:active .card:not(:hover) .line{line-height:21.55px}"));
ok("pass 1576 is stated after 1575's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover) .line{line-height") > css.indexOf(".era-xp:hover .card:not(:hover) .line{line-height"));
ok("doors body lines' leading opens on band hover (pass 1577; probe79 flat 21.7px through every state, beside the word pair at 1559/1560 on the same shapes; at the proof width each line is a single line of type so the step reads as the block's growth, and at narrower widths the lines wrap and the leading itself shows; clock restated with line-height on 12632's shape)", css.includes(".era-doors:hover .door p:last-of-type{line-height:22.4px}"));
ok("doors body line clock restated with line-height (pass 1577)", css.includes(".era-doors .door p:last-of-type{transition:padding-left .25s ease,text-indent .25s ease,box-shadow .25s ease,letter-spacing .18s ease,filter .18s ease,text-shadow .18s ease,word-spacing .18s ease,line-height .18s ease}"));
ok("doors body lines' leading opens further at the band press (pass 1578)", css.includes(".era-doors:active .door p:last-of-type{line-height:23.1px}"));
ok("pass 1578 is stated after 1577's hover rung so the press wins the tie", css.indexOf(".era-doors:active .door p:last-of-type{line-height") > css.indexOf(".era-doors:hover .door p:last-of-type{line-height"));
ok("term headline's leading opens on band hover (pass 1579; probe79 flat 21.7px through every state, beside the letter pair at 721/722 on the same term-held-out shapes; a single line of type at the proof width, so the step reads as the block's growth, the 1577 precedent; the prompt span inside it stays under batch 76's single-token word-spacing kill — a different channel on a different element; clock restated with line-height on 13384's shape)", css.includes(".era-teletext:hover .term:not(:hover)>p:first-of-type{line-height:22.4px}"));
ok("term headline clock restated with line-height (pass 1579)", css.includes(".era-teletext .term>p:first-of-type{transition:letter-spacing .18s ease,text-shadow .18s ease,line-height .18s ease}"));
ok("term headline's leading opens further at the band press (pass 1580)", css.includes(".era-teletext:active .term:not(:hover)>p:first-of-type{line-height:23.1px}"));
ok("pass 1580 is stated after 1579's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .term:not(:hover)>p:first-of-type{line-height") > css.indexOf(".era-teletext:hover .term:not(:hover)>p:first-of-type{line-height"));
ok("no line-height rung reaches the readout value, the doors .no bar, the sec-notes or the hero lines (batch 79 closures: probe79b read the value at one line at the proof width with its row height set by the row, not by leading — the single-line mechanism; the .no bar stays under the doors closure; the sec-notes are one line at the proof width inside treated heads; the hero lines stay under the hero settlement)", !/\.readout \.val[^{]*\{[^}]*line-height/.test(css) && !/\.door \.no[^{]*\{[^}]*line-height/.test(css) && !/\.sec-note[^{]*\{[^}]*line-height/.test(css) && !/\.hero-sub[^{]*\{[^}]*line-height/.test(css) && !/\.ah-dialog[^{]*\{[^}]*line-height/.test(css));
ok("batch-79 touched clocks die under reduced motion (all ten targets by standing kill-list entries; no new RM entry was needed; after79's RM section asserts all ten)", rm.includes("body.t-gloss .era-brutal .cell b,")
  && rm.includes("body.t-gloss .era-doors .door h2 a,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-text,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry p,")
  && rm.includes("body.t-gloss .era-fallout .pip-detail .door p,")
  && rm.includes("body.t-gloss .era-news .screed p,")
  && rm.includes("body.t-gloss .era-medieval .scrap p,")
  && rm.includes("body.t-gloss .era-xp .card .line")
  && rm.includes("body.t-gloss .era-doors .door p:last-of-type,")
  && rm.includes("body.t-gloss .era-teletext .term>p:first-of-type,"));

ok("pane titles' leading opens on band hover (pass 1581; batch 80 queue item 3, the line-height remainder — probe80 flat 20.15px on the single-line blocks whose height is their own leading plus 7px bottom padding, beside the band letter pair at 7862/7869 on the same unguarded shapes; the overflow simulation at the press step grew pane and device together with nothing clipped; clock restated with line-height on 18953's shape)", css.includes(".era-fallout:hover .pip-pane-title{line-height:20.85px}"));
ok("pane title clock restated with line-height (pass 1581)", css.includes(".era-fallout .pip-pane-title{transition:color .15s ease,text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,background-color .15s ease,word-spacing .18s ease,line-height .18s ease}"));
ok("pane titles' leading opens further at the band press (pass 1582)", css.includes(".era-fallout:active .pip-pane-title{line-height:21.55px}"));
ok("pass 1582 is stated after 1581's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-pane-title{line-height") > css.indexOf(".era-fallout:hover .pip-pane-title{line-height"));
ok("readout head's leading opens on band hover (pass 1583; probe80 flat 23.25px on the single-line block witnessed on the visible STAT pane, beside the band letter pair at 9732/9739 on the same device-held-out shapes; overflow simulation grew pane and device together; the .pip-readout-no and .pip-readout-name spans inherit the leading, recorded not restated; clock restated with line-height on 15481's shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-head{line-height:23.95px}"));
ok("readout head clock restated with line-height (pass 1583)", css.includes(".era-fallout .pip-readout-head{transition:text-shadow .15s ease,letter-spacing .18s ease,background-color .15s ease,color .15s ease,line-height .15s ease}"));
ok("readout head's leading opens further at the band press (pass 1584)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-head{line-height:24.65px}"));
ok("pass 1584 is stated after 1583's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout-head{line-height") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout-head{line-height"));
ok("detail door headings' leading opens on band hover (pass 1585; probe80 flat 37.2px proven on the VISIBLE instance idx 0 — the detail pane shows one door at a time and the hidden doors' headings read 0-height; beside the band colour pair at 15967/15974 on the same door-held-out shapes; overflow simulation grew pane and device together; clock restated with line-height on 19257's shape, the .era-fallout .door h3 union)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-detail .door:not(:hover) h3{line-height:37.9px}"));
ok("detail door heading clock restated with line-height (pass 1585)", css.includes(".era-fallout .door h3{transition:background-size .3s ease,color .3s ease,text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,background-color .18s ease,word-spacing .18s ease,line-height .18s ease}"));
ok("detail door headings' leading opens further at the band press (pass 1586)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-detail .door:not(:hover):not(:active) h3{line-height:38.6px}"));
ok("pass 1586 is stated after 1585's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-detail .door:not(:hover):not(:active) h3{line-height") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-detail .door:not(:hover) h3{line-height"));
ok("log entry headings' leading opens on band hover (pass 1587; probe80 flat 23.25px on all three heads witnessed on the visible DATA pane, beside the band text-shadow pair at 9592/9598 on the same entry-held-out shapes; the overflow simulation grew the head inside the pane with the device scrollHeight unmoved; the .pip-entry-no span inherits the leading, recorded not restated; clock restated with line-height on 19193's shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-head{line-height:23.95px}"));
ok("entry head clock restated with line-height (pass 1587)", css.includes(".era-fallout .pip-entry-head{transition:text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,background-color .15s ease,color .15s ease,word-spacing .18s ease,line-height .18s ease}"));
ok("log entry headings' leading opens further at the band press (pass 1588)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-head{line-height:24.65px}"));
ok("pass 1588 is stated after 1587's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-head{line-height") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-head{line-height"));
ok("session rows' leading opens on band hover (pass 1589; probe80 flat 23.25px on the visible generated row in the DATA pane — the family is JS-written into #pip-session-list and proven on the instance the session itself logged; each row's height is its own leading plus 14px of padding; beside the band colour pair at 9771/9781 on the same row-held-out shapes; overflow simulation grew pane and device together; clock restated with line-height on 19168's shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){line-height:23.95px}"));
ok("session row clock restated with line-height (pass 1589)", css.includes(".era-fallout .pip-session-row{transition:background-color .12s steps(2,end),color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease}"));
ok("session rows' leading opens further at the band press (pass 1590)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){line-height:24.65px}"));
ok("pass 1590 is stated after 1589's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){line-height") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){line-height"));
ok("readout names' leading opens on band hover (pass 1591; queue item 3 expected this line to CLOSE on the batch-79 row mechanism — the census overturned the expectation on mechanism evidence: probe80 flat 18.6px on all six rows (one line each, Range-rect proven) beside the band letter pair at 7705/7709, and the growth simulation grew the name's own box by exactly the step with its row growing after it, on a short row and the tallest row alike — the doors-body block-growth read at 1577, not the value's mechanism; the batch-79 value closure names the value only and stands untouched; clock restated with line-height on 19491's shape)", css.includes(".era-source:hover .readout .name{line-height:19.3px}"));
ok("readout name clock restated with line-height (pass 1591)", css.includes(".era-source .readout .row .name{transition:text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,word-spacing .18s ease,line-height .18s ease}"));
ok("readout names' leading opens further at the band press (pass 1592)", css.includes(".era-source:active .readout .name{line-height:20px}"));
ok("pass 1592 is stated after 1591's hover rung so the press wins the tie", css.indexOf(".era-source:active .readout .name{line-height") > css.indexOf(".era-source:hover .readout .name{line-height"));
ok("study entry headings' leading opens on band hover (pass 1593; queue item 3's last named line — probe80 flat 35.65px through every band state beside the band word pair at 19283/19289, and probe80c's Range rects prove two lines of text on each heading at the proof width, so the leading itself shows; open flow, nothing clipped; clock restated with line-height on 19282's shape)", css.includes(".era-medieval:hover .scrap h3{line-height:36.35px}"));
ok("scrap h3 clock restated with line-height (pass 1593)", css.includes(".era-medieval .scrap h3{transition:background-size .3s ease,color .3s ease,text-shadow .2s ease,letter-spacing .2s ease,background-color .2s ease,word-spacing .2s ease,line-height .2s ease}"));
ok("study entry headings' leading opens further at the band press (pass 1594)", css.includes(".era-medieval:active .scrap h3{line-height:37.05px}"));
ok("pass 1594 is stated after 1593's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap h3{line-height") > css.indexOf(".era-medieval:hover .scrap h3{line-height"));
ok("card headings' leading opens on band hover (pass 1595; slate refill on the batch-78 precedent — probe79 censused the xp card h3s and no batch took the channel; probe80b flat 32.55px on all eleven single-line blocks in open flow, the doors-body block-growth read; the link child inherits the leading, recorded not restated; the h3 carried no clock of its own (computed 'all 0s'), so the pass states a fresh line-height clock at the card family's .18s)", css.includes(".era-xp:hover .card h3{line-height:33.25px}"));
ok("card heading clock stated with line-height (pass 1595)", css.includes(".era-xp .card h3{transition:line-height .18s ease}"));
ok("card headings' leading opens further at the band press (pass 1596)", css.includes(".era-xp:active .card h3{line-height:33.95px}"));
ok("pass 1596 is stated after 1595's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card h3{line-height") > css.indexOf(".era-xp:hover .card h3{line-height"));
ok("term lines' leading opens on band hover (pass 1597; slate refill — probe79 censused the teletext term li lines and no batch took the channel; the term li transform closure is a different channel and stands; probe80b flat 21.7px on all five rows beside the band ground pair at 8528/8534 on the same li-held-out shapes; each row's height is the leading itself, the term-headline read at 1579 one element up; the b and a children inherit, recorded not restated; clock restated with line-height on 13607's shape)", css.includes(".era-teletext:hover .term li:not(:hover){line-height:22.4px}"));
ok("term li clock restated with line-height (pass 1597)", css.includes(".era-teletext .term li{transition:background .15s ease,box-shadow .15s ease,line-height .15s ease}"));
ok("term lines' leading opens further at the band press (pass 1598)", css.includes(".era-teletext:active .term li:not(:hover):not(:active){line-height:23.1px}"));
ok("pass 1598 is stated after 1597's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .term li:not(:hover):not(:active){line-height") > css.indexOf(".era-teletext:hover .term li:not(:hover){line-height"));
ok("pip rows' leading opens on band hover (pass 1599; slate refill — probe80b flat 23.25px on all three rows witnessed on the visible STAT pane, each row's height its own leading plus 20px of padding; the overflow simulation grew all three rows with pane and device together, nothing clipped; the seat is the row family's own band pattern from the row-no pair at 9877/9884, one element up; the row-name and row-no spans inherit, recorded not restated; clock restated with line-height on 16443's shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover){line-height:23.95px}"));
ok("pip row clock restated with line-height (pass 1599)", css.includes(".era-fallout .pip-row{transition:background .12s steps(2,end),color .12s steps(2,end),box-shadow .15s ease,border-bottom-color .15s ease,line-height .15s ease}"));
ok("pip rows' leading opens further at the band press (pass 1600)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active){line-height:24.65px}"));
ok("pass 1600 is stated after 1599's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active){line-height") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover){line-height"));
ok("no line-height rung reaches the gloss stat lines, the kicker or the burst (batch 80 census closures: the stat label spans rest at 'normal' on the three button stats and 19.375px only on the div stat — a mixed rest across one family, so no uniform step exists and the channel closes for the gloss stats lines, .src lines included on the same 'normal' rest; the kicker and the hero lines stay under the hero settlement, fence named in the log; the burst span reads 0-height inside its rotating badge, a NO-BOX read)", !/\.stat span[^{]*\{[^}]*line-height/.test(css) && !/\.stat \.src[^{]*\{[^}]*line-height/.test(css) && !/\.kicker[^{]*\{[^}]*line-height/.test(css) && !/\.burst[^{]*\{[^}]*line-height/.test(css));
ok("batch-80 touched clocks die under reduced motion (nine targets by standing kill-list entries; the card heading itself was NOT on the list — only its link was — so batch 80 adds it as a standalone entry beside the other standalone rules above the kill block, placed so the rm slice still opens on the kill block; after80's RM section asserts all ten)", rm.includes("body.t-gloss .era-fallout .pip-pane-title,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-head,")
  && rm.includes("body.t-gloss .era-fallout .door h3,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry-head,")
  && rm.includes("body.t-gloss #pip-session-list li,")
  && rm.includes("body.t-gloss .era-source .readout .name{transition:none!important}")
  && rm.includes("body.t-gloss .era-medieval .scrap h3,")
  && css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-xp .card h3{transition:none!important}}")
  && rm.includes("body.t-gloss .era-teletext .term li,")
  && rm.includes("body.t-gloss .era-fallout .pip-row,"));

ok("pane titles' first lines step in on band hover (pass 1601; batch 81 fresh channel census — the letter, word and leading censuses are exhausted, so probe81 enumerated the leaf lines against the text-indent channel, which had no systematic band pairing; flat 0px through every band state beside the band letter pair at 7862/7869 on the same unguarded shapes; probe81b's injection at the press step moved the first-line Range rect by exactly the step with the device scrollHeight equal to its clientHeight; clock restated with text-indent on the owning shape)", css.includes(".era-fallout:hover .pip-pane-title{text-indent:2px}"));
ok("pane title clock restated with text-indent (pass 1601)", css.includes(".era-fallout .pip-pane-title{transition:color .15s ease,text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,background-color .15s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease}"));
ok("pane titles' first lines step further at the band press (pass 1602)", css.includes(".era-fallout:active .pip-pane-title{text-indent:4px}"));
ok("pass 1602 is stated after 1601's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-pane-title{text-indent") > css.indexOf(".era-fallout:hover .pip-pane-title{text-indent"));
ok("readout head's first line steps in on band hover (pass 1603; probe81 flat 0px on the visible STAT pane beside its band letter pair on the same device-held-out shapes; the simulation moved the first-line rect by exactly the press step with no device overflow; the head's inline spans take no text-indent directly — probe81b's direct injection on the number span moved nothing — so the pair lands on the head block and the spans ride its first line)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-head{text-indent:2px}"));
ok("readout head clock restated with text-indent (pass 1603)", css.includes(".era-fallout .pip-readout-head{transition:text-shadow .15s ease,letter-spacing .18s ease,background-color .15s ease,color .15s ease,line-height .15s ease,text-indent .15s ease}"));
ok("readout head's first line steps further at the band press (pass 1604)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-head{text-indent:4px}"));
ok("pass 1604 is stated after 1603's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout-head{text-indent") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout-head{text-indent"));
ok("detail door headings' first lines step in on band hover (pass 1605; probe81 flat 0px proven on the VISIBLE instance — the detail pane shows one door at a time and hidden instances read 0-height; beside the band colour pair on the same door-held-out shapes; simulation moved the first-line rect by exactly the press step, no device overflow; clock restated with text-indent on the door heading union)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-detail .door:not(:hover) h3{text-indent:2px}"));
ok("detail door heading clock restated with text-indent (pass 1605)", css.includes(".era-fallout .door h3{transition:background-size .3s ease,color .3s ease,text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,background-color .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease}"));
ok("detail door headings' first lines step further at the band press (pass 1606)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-detail .door:not(:hover):not(:active) h3{text-indent:4px}"));
ok("pass 1606 is stated after 1605's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-detail .door:not(:hover):not(:active) h3{text-indent") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-detail .door:not(:hover) h3{text-indent"));
ok("log entry headings' first lines step in on band hover (pass 1607; probe81 flat 0px on all three heads witnessed on the visible DATA pane, beside the band text-shadow pair on the same entry-held-out shapes; simulation moved the first-line rect by exactly the press step, no device overflow; the entry-number span is inline and rides the head's first line, recorded not restated; clock restated with text-indent on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-head{text-indent:2px}"));
ok("entry head clock restated with text-indent (pass 1607)", css.includes(".era-fallout .pip-entry-head{transition:text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,background-color .15s ease,color .15s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease}"));
ok("log entry headings' first lines step further at the band press (pass 1608)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-head{text-indent:4px}"));
ok("pass 1608 is stated after 1607's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) .pip-entry-head{text-indent") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) .pip-entry-head{text-indent"));
ok("session rows' first lines step in on band hover (pass 1609; probe81 flat 0px on the visible generated row in the DATA pane, beside the band colour pair on the same row-held-out shapes; simulation moved the first-line rect by exactly the press step, no device overflow; clock restated with text-indent on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){text-indent:2px}"));
ok("session row clock restated with text-indent (pass 1609)", css.includes(".era-fallout .pip-session-row{transition:background-color .12s steps(2,end),color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease}"));
ok("session rows' first lines step further at the band press (pass 1610)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){text-indent:4px}"));
ok("pass 1610 is stated after 1609's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){text-indent") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){text-indent"));
ok("study entry headings' first lines step in on band hover (pass 1611; probe81 flat 0px through every band state beside the band word pair on the same unguarded shapes; the headings carry two lines each (Range-rect proven batch 80) so the first line steps against the second; open flow, nothing clipped; clock restated with text-indent on the owning shape)", css.includes(".era-medieval:hover .scrap h3{text-indent:2px}"));
ok("scrap h3 clock restated with text-indent (pass 1611)", css.includes(".era-medieval .scrap h3{transition:background-size .3s ease,color .3s ease,text-shadow .2s ease,letter-spacing .2s ease,background-color .2s ease,word-spacing .2s ease,line-height .2s ease,text-indent .2s ease}"));
ok("study entry headings' first lines step further at the band press (pass 1612)", css.includes(".era-medieval:active .scrap h3{text-indent:4px}"));
ok("pass 1612 is stated after 1611's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap h3{text-indent") > css.indexOf(".era-medieval:hover .scrap h3{text-indent"));
ok("card headings' first lines step in on band hover (pass 1613; probe81 flat 0px on all eleven single-line blocks in open flow; simulation moved the first-line rect by exactly the press step; the link child is inline and rides the heading's first line, recorded not restated; clock restated with text-indent on the shape stated batch 80)", css.includes(".era-xp:hover .card h3{text-indent:2px}"));
ok("card heading clock restated with text-indent (pass 1613)", css.includes(".era-xp .card h3{transition:line-height .18s ease,text-indent .18s ease}"));
ok("card headings' first lines step further at the band press (pass 1614)", css.includes(".era-xp:active .card h3{text-indent:4px}"));
ok("pass 1614 is stated after 1613's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card h3{text-indent") > css.indexOf(".era-xp:hover .card h3{text-indent"));
ok("term lines' first lines step in on band hover (pass 1615; probe81 flat 0px on all five rows beside the band ground pair at 8528/8534 on the same li-held-out shapes; simulation moved the first-line rect by exactly the press step; the b and a children are inline and ride the row's first line, recorded not restated; the term li transform closure is a different channel and stands; clock restated with text-indent on the owning shape)", css.includes(".era-teletext:hover .term li:not(:hover){text-indent:2px}"));
ok("term li clock restated with text-indent (pass 1615)", css.includes(".era-teletext .term li{transition:background .15s ease,box-shadow .15s ease,line-height .15s ease,text-indent .15s ease}"));
ok("term lines' first lines step further at the band press (pass 1616)", css.includes(".era-teletext:active .term li:not(:hover):not(:active){text-indent:4px}"));
ok("pass 1616 is stated after 1615's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .term li:not(:hover):not(:active){text-indent") > css.indexOf(".era-teletext:hover .term li:not(:hover){text-indent"));
ok("tank hint's line steps in on band hover (pass 1617; queue item 3's named tank leftover settled as a take — the hint is the tank band's only text line; probe81 flat 0px on the wrap-unhovered reads beside its word pair at 1509/1510 on the same shapes; the simulation moved the line by exactly the press step and its shrink-to-fit box grew with it, nothing clipped; its text-shadow ground (batch 53), geometry (batch 73) and wrap-scoped box-shadow kill stand untouched; clock restated with text-indent on the owning shape)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{text-indent:2px}"));
ok("tank hint clock restated with text-indent (pass 1617)", css.includes(".tank-hint{transition:background .3s ease,border-color .45s ease,color .3s ease,opacity .3s ease,letter-spacing .3s ease,filter .3s ease,box-shadow .3s ease,word-spacing .3s ease,text-indent .3s ease}"));
ok("tank hint's line steps further at the band press (pass 1618)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{text-indent:4px}"));
ok("pass 1618 is stated after 1617's hover rung so the press wins the tie", css.indexOf(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{text-indent") > css.indexOf(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{text-indent"));
ok("screed copy's first line steps in on band hover (pass 1619; probe81 flat 0px through every band state beside its word pair at 1501/1502 on the same shapes; three lines of broadsheet body copy in open flow, so the first line steps against the following lines; simulation moved the first-line rect by exactly the press step; clock restated with text-indent on the owning shape)", css.includes(".era-news:hover .screed p:nth-of-type(2){text-indent:2px}"));
ok("screed copy clock restated with text-indent (pass 1619)", css.includes(".era-news .screed p:nth-of-type(2){transition:color .15s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease}"));
ok("screed copy's first line steps further at the band press (pass 1620)", css.includes(".era-news:active .screed p:nth-of-type(2){text-indent:4px}"));
ok("pass 1620 is stated after 1619's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed p:nth-of-type(2){text-indent") > css.indexOf(".era-news:hover .screed p:nth-of-type(2){text-indent"));
ok("no text-indent rung reaches the readout head's spans, the statusbar cells, the readout name, the pip rows or the doors body lines (batch 81 census settlements: the readout number and name spans are inline — direct injection moved nothing, so the channel closes for them and the head block carries the pair; the statusbar cells are a mixed family — the name, count and selected cells shift under injection but the clock cell's line is end-anchored (computed indent 4px, scrollWidth +4, first-rect x unmoved), so no uniform family step exists and the channel closes for the cells, settling queue item 3's leftover; the readout name applies the step twice (2px stated moved its line 4px, 4px stated moved it 8px), so a stated step would misprice the glyph step and the channel closes for the name; the pip rows are a census HOLD, not a kill — injection shifts only the first flex item's line, priced for batch 82 in the log; the doors body lines already own this channel on their own-state hanging-indent shapes and the band injection moved nothing)", !/\.pip-readout-no[^{]*\{[^}]*text-indent/.test(css) && !/\.pip-readout-name[^{]*\{[^}]*text-indent/.test(css) && !/\.pip-sb-cell[^{]*\{[^}]*text-indent/.test(css) && !/\.pip-sb-name[^{]*\{[^}]*text-indent/.test(css) && !/\.pip-sb-count[^{]*\{[^}]*text-indent/.test(css) && !/\.pip-sb-clock[^{]*\{[^}]*text-indent/.test(css) && !css.includes(".readout .name{text-indent") && !css.includes(".readout .row .name{text-indent") && !css.includes(".pip-row:not(:hover){text-indent") && !css.includes(".era-doors:hover .door p:last-of-type{text-indent") && !css.includes(".era-doors:active .door p:last-of-type{text-indent"));
ok("batch-81 touched clocks die under reduced motion (all ten targets by standing kill-list entries; no new RM entry was needed; after81's RM section asserts all ten)", rm.includes("body.t-gloss .era-fallout .pip-pane-title,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-head,")
  && rm.includes("body.t-gloss .era-fallout .door h3,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry-head,")
  && rm.includes("body.t-gloss #pip-session-list li,")
  && rm.includes("body.t-gloss .era-medieval .scrap h3,")
  && css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-xp .card h3{transition:none!important}}")
  && rm.includes("body.t-gloss .era-teletext .term li,")
  && rm.includes(".tank-hint")
  && rm.includes("body.t-gloss .era-news .screed p,"));

ok("pip rows' content steps in on band hover (pass 1621; batch 81's census HOLD decided first in batch 82's queue — probe82b's per-child injection read showed the row number's glyph moving exactly the 4px step while the row name's glyph moved 8px (its box shifted 4px and its inherited indent added 4px more), so text-indent closes for the pip rows on the double-application mechanism and the padding channel carries the step: probe82 flat 12px left padding through every band state beside the leading pair at 1599/1600 on the same row-held-out shapes; the padding simulation shifted both flex items' boxes by exactly the step with the device scrollHeight equal to its clientHeight; clock restated with padding-left on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover){padding-left:14px}"));
ok("pip row clock restated with padding-left (pass 1621)", css.includes(".era-fallout .pip-row{transition:background .12s steps(2,end),color .12s steps(2,end),box-shadow .15s ease,border-bottom-color .15s ease,line-height .15s ease,padding-left .15s ease}"));
ok("pip rows' content steps further at the band press (pass 1622)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active){padding-left:16px}"));
ok("pass 1622 is stated after 1621's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active){padding-left") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover){padding-left"));
ok("readout text's first line steps in on band hover (pass 1623; probe82 flat 0px on the visible STAT pane instance — the readout shows one text at a time and its hidden siblings read 0-height — beside its band leading pair on the same device-held-out shapes; probe82b's simulation moved the first-line rect by exactly the press step with no device overflow; clock restated with text-indent on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{text-indent:2px}"));
ok("readout text clock restated with text-indent (pass 1623)", css.includes(".era-fallout .pip-readout-text{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease,line-height .15s ease,text-indent .15s ease}"));
ok("readout text's first line steps further at the band press (pass 1624)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{text-indent:4px}"));
ok("pass 1624 is stated after 1623's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{text-indent") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{text-indent"));
ok("detail door lines' first lines step in on band hover (pass 1625; probe82 flat 0px proven on the VISIBLE instance beside their band leading pair on the same shapes; simulation moved the first-line rect by exactly the press step, no device overflow; clock restated with text-indent on the owning shape)", css.includes(".era-fallout:hover .door:not(:hover) p{text-indent:2px}"));
ok("detail door line clock restated with text-indent (pass 1625)", css.includes(".era-fallout .pip-detail .door p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease,line-height .15s ease,text-indent .15s ease}"));
ok("detail door lines' first lines step further at the band press (pass 1626)", css.includes(".era-fallout:active .door:not(:hover) p{text-indent:4px}"));
ok("pass 1626 is stated after 1625's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) p{text-indent") > css.indexOf(".era-fallout:hover .door:not(:hover) p{text-indent"));
ok("log entry lines' first lines step in on band hover (pass 1627; probe82 flat 0px on the visible DATA pane beside their band leading pair on the same entry-held-out shapes; simulation moved the first-line rect by exactly the press step, no device overflow; clock restated with text-indent on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){text-indent:2px}"));
ok("entry line clock restated with text-indent (pass 1627)", css.includes(".era-fallout .pip-entry p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease}"));
ok("log entry lines' first lines step further at the band press (pass 1628)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){text-indent:4px}"));
ok("pass 1628 is stated after 1627's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){text-indent") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){text-indent"));
ok("scrap copy's first line steps in on band hover (pass 1629; probe82 flat 0px beside its band leading pair at 1573/1574 on the same last-of-type shapes; simulation moved the body's first-line rect by exactly the press step; the body is the scrap's closing paragraph in open flow; clock restated with text-indent on the last-of-type shape)", css.includes(".era-medieval:hover .scrap p:last-of-type{text-indent:2px}"));
ok("scrap copy clock restated with text-indent (pass 1629)", css.includes(".era-medieval .scrap p:last-of-type{transition:color .15s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease}"));
ok("scrap copy's first line steps further at the band press (pass 1630)", css.includes(".era-medieval:active .scrap p:last-of-type{text-indent:4px}"));
ok("pass 1630 is stated after 1629's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap p:last-of-type{text-indent") > css.indexOf(".era-medieval:hover .scrap p:last-of-type{text-indent"));
ok("card lines' first lines step in on band hover (pass 1631; probe82 flat 0px on the visible instances beside their band leading pair at 1575/1576 on the same card-held-out shapes; simulation moved the first-line rect by exactly the press step, nothing clipped in the grid's open flow; clock restated with text-indent on the owning shape)", css.includes(".era-xp:hover .card:not(:hover) .line{text-indent:2px}"));
ok("card line clock restated with text-indent (pass 1631)", css.includes(".era-xp .card .line{transition:color .18s ease,text-shadow .18s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease}"));
ok("card lines' first lines step further at the band press (pass 1632)", css.includes(".era-xp:active .card:not(:hover) .line{text-indent:4px}"));
ok("pass 1632 is stated after 1631's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover) .line{text-indent") > css.indexOf(".era-xp:hover .card:not(:hover) .line{text-indent"));
ok("pane titles' boxes deepen on band hover (pass 1633; the padding channel opened by enumeration — probe82 flat 7px bottom padding through every band state beside the leading and indent pairs on the same unguarded shapes; probe82b's simulation grew the title's own box by exactly the press step and the device grew with it, scrollHeight equal to clientHeight; clock restated with padding-bottom on the owning shape)", css.includes(".era-fallout:hover .pip-pane-title{padding-bottom:9px}"));
ok("pane title clock restated with padding-bottom (pass 1633)", css.includes(".era-fallout .pip-pane-title{transition:color .15s ease,text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,background-color .15s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-bottom .18s ease}"));
ok("pane titles' boxes deepen further at the band press (pass 1634)", css.includes(".era-fallout:active .pip-pane-title{padding-bottom:11px}"));
ok("pass 1634 is stated after 1633's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-pane-title{padding-bottom") > css.indexOf(".era-fallout:hover .pip-pane-title{padding-bottom"));
ok("session rows' boxes deepen on band hover (pass 1635; probe82 flat 7px bottom padding on the visible generated row in the DATA pane beside their leading and indent pairs on the same row-held-out shapes; probe82c's simulation grew the row's own box by exactly the press step and the device grew with it; clock restated with padding-bottom on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){padding-bottom:9px}"));
ok("session row clock restated with padding-bottom (pass 1635)", css.includes(".era-fallout .pip-session-row{transition:background-color .12s steps(2,end),color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-bottom .18s ease}"));
ok("session rows' boxes deepen further at the band press (pass 1636)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){padding-bottom:11px}"));
ok("pass 1636 is stated after 1635's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){padding-bottom") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){padding-bottom"));
ok("tank hint's box widens on band hover (pass 1637; probe82 flat 11px left padding on the wrap-unhovered reads beside its word and indent pairs on the same shapes; probe82b's simulation moved the line by exactly the press step and its shrink-to-fit box grew with it, nothing clipped; clock restated with padding-left on the owning shape)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{padding-left:13px}"));
ok("tank hint clock restated with padding-left (pass 1637)", css.includes(".tank-hint{transition:background .3s ease,border-color .45s ease,color .3s ease,opacity .3s ease,letter-spacing .3s ease,filter .3s ease,box-shadow .3s ease,word-spacing .3s ease,text-indent .3s ease,padding-left .3s ease}"));
ok("tank hint's box widens further at the band press (pass 1638)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{padding-left:15px}"));
ok("pass 1638 is stated after 1637's hover rung so the press wins the tie", css.indexOf(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{padding-left") > css.indexOf(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{padding-left"));
ok("screed headline's box deepens on band hover (pass 1639; probe82 flat 8px bottom padding through every band state beside its band word pair on the same plain band shapes; probe82b's simulation grew the headline's own box by exactly the press step in open flow; clock restated with padding-bottom on the owning shape)", css.includes(".era-news:hover .screed .big{padding-bottom:10px}"));
ok("screed big clock restated with padding-bottom (pass 1639)", css.includes(".era-news .screed .big{transition:color .25s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,background-color .18s ease,border-bottom-color .18s ease,word-spacing .18s ease,padding-bottom .18s ease}"));
ok("screed headline's box deepens further at the band press (pass 1640)", css.includes(".era-news:active .screed .big{padding-bottom:12px}"));
ok("pass 1640 is stated after 1639's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed .big{padding-bottom") > css.indexOf(".era-news:hover .screed .big{padding-bottom"));
ok("no text-indent rung reaches the pip rows (batch 82 HOLD decision: probe82b's per-child read showed the row name's glyph moving twice the stated step — its box shifts with the row's indent and its own inherited indent adds the step again — so the channel closes for the rows on the double-application mechanism, and the family's step is taken on padding-left at 1621/1622 instead; the batch-81 negative check's pip-row clause stands as written, its HOLD wording superseded by this settlement in the log)", !css.includes(".pip-row:not(:hover){text-indent") && !css.includes(".pip-row{text-indent") && !/\.pip-row-no[^{]*\{[^}]*text-indent/.test(css) && !/\.pip-row-name[^{]*\{[^}]*text-indent/.test(css));
ok("batch-82 touched clocks die under reduced motion (all ten targets by standing kill-list entries; no new RM entry was needed; after82's RM section asserts all ten)", rm.includes("body.t-gloss .era-fallout .pip-row,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-text,")
  && rm.includes("body.t-gloss .era-fallout .pip-detail .door p,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry p,")
  && rm.includes("body.t-gloss .era-medieval .scrap p,")
  && rm.includes("body.t-gloss .era-xp .card .line")
  && rm.includes("body.t-gloss .era-fallout .pip-pane-title,")
  && rm.includes("body.t-gloss #pip-session-list li,")
  && rm.includes(".tank-hint")
  && rm.includes("body.t-gloss .era-news .screed .big,"));

ok("pip rows' boxes deepen from the top on band hover (pass 1641; batch 83 queue item 3, the padding channel's remainder side by side per family — probe83 flat 10px top padding through every band state beside the left pair at 1621/1622 on the same row-held-out shapes; probe83b's simulation grew the row's own box by exactly the press step and the device grew with it, scrollHeight equal to clientHeight; clock restated with padding-top on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover){padding-top:12px}"));
ok("pip row clock restated with padding-top (pass 1641)", css.includes(".era-fallout .pip-row{transition:background .12s steps(2,end),color .12s steps(2,end),box-shadow .15s ease,border-bottom-color .15s ease,line-height .15s ease,padding-left .15s ease,padding-top .15s ease}"));
ok("pip rows' boxes deepen further from the top at the band press (pass 1642)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active){padding-top:14px}"));
ok("pass 1642 is stated after 1641's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active){padding-top") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover){padding-top"));
ok("pip rows' boxes deepen from the bottom on band hover (pass 1643; probe83 flat 10px bottom padding on the same shapes; simulation grew the row's own box by exactly the press step, the device growing with it; the rows' right padding closes batch 83 on the no-effect mechanism — the 16px simulation moved no glyph and grew no box, the row's width being container-fixed and its flex content left-anchored; clock restated with padding-bottom on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover){padding-bottom:12px}"));
ok("pip row clock restated with padding-bottom (pass 1643)", css.includes(".era-fallout .pip-row{transition:background .12s steps(2,end),color .12s steps(2,end),box-shadow .15s ease,border-bottom-color .15s ease,line-height .15s ease,padding-left .15s ease,padding-top .15s ease,padding-bottom .15s ease}"));
ok("pip rows' boxes deepen further from the bottom at the band press (pass 1644)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active){padding-bottom:14px}"));
ok("pass 1644 is stated after 1643's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active){padding-bottom") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover){padding-bottom"));
ok("session rows' boxes deepen from the top on band hover (pass 1645; probe83 flat 7px top padding on the visible generated row in the DATA pane beside the bottom pair at 1635/1636 on the same row-held-out shapes; simulation grew the row's own box by exactly the press step, the device growing with it; the rows' right padding closes on the same no-effect mechanism; clock restated with padding-top on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){padding-top:9px}"));
ok("session row clock restated with padding-top (pass 1645)", css.includes(".era-fallout .pip-session-row{transition:background-color .12s steps(2,end),color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-bottom .18s ease,padding-top .18s ease}"));
ok("session rows' boxes deepen further from the top at the band press (pass 1646)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){padding-top:11px}"));
ok("pass 1646 is stated after 1645's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){padding-top") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){padding-top"));
ok("tank hint's box deepens from the top on band hover (pass 1647; probe83 flat 3px top padding on the wrap-unhovered reads beside the left pair at 1637/1638 on the same shapes; simulation grew the hint's own box by exactly the press step, nothing clipped; clock restated with padding-top on the owning shape)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{padding-top:5px}"));
ok("tank hint clock restated with padding-top (pass 1647)", css.includes(".tank-hint{transition:background .3s ease,border-color .45s ease,color .3s ease,opacity .3s ease,letter-spacing .3s ease,filter .3s ease,box-shadow .3s ease,word-spacing .3s ease,text-indent .3s ease,padding-left .3s ease,padding-top .3s ease}"));
ok("tank hint's box deepens further from the top at the band press (pass 1648)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{padding-top:7px}"));
ok("pass 1648 is stated after 1647's hover rung so the press wins the tie", css.indexOf(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{padding-top") > css.indexOf(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{padding-top"));
ok("tank hint's box deepens from the bottom on band hover (pass 1649; probe83 flat 4px bottom padding on the same shapes; simulation grew the hint's own box by exactly the press step; clock restated with padding-bottom on the owning shape)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{padding-bottom:6px}"));
ok("tank hint clock restated with padding-bottom (pass 1649)", css.includes(".tank-hint{transition:background .3s ease,border-color .45s ease,color .3s ease,opacity .3s ease,letter-spacing .3s ease,filter .3s ease,box-shadow .3s ease,word-spacing .3s ease,text-indent .3s ease,padding-left .3s ease,padding-top .3s ease,padding-bottom .3s ease}"));
ok("tank hint's box deepens further from the bottom at the band press (pass 1650)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{padding-bottom:8px}"));
ok("pass 1650 is stated after 1649's hover rung so the press wins the tie", css.indexOf(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{padding-bottom") > css.indexOf(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{padding-bottom"));
ok("tank hint's box widens to the right on band hover (pass 1651; probe83 flat 11px right padding on the same shapes; simulation grew the hint's shrink-to-fit box by exactly the press step in width — the remainder's one right-padding take, priced on the box-growth read; clock restated with padding-right on the owning shape)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{padding-right:13px}"));
ok("tank hint clock restated with padding-right (pass 1651)", css.includes(".tank-hint{transition:background .3s ease,border-color .45s ease,color .3s ease,opacity .3s ease,letter-spacing .3s ease,filter .3s ease,box-shadow .3s ease,word-spacing .3s ease,text-indent .3s ease,padding-left .3s ease,padding-top .3s ease,padding-bottom .3s ease,padding-right .3s ease}"));
ok("tank hint's box widens further to the right at the band press (pass 1652)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{padding-right:15px}"));
ok("pass 1652 is stated after 1651's hover rung so the press wins the tie", css.indexOf(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{padding-right") > css.indexOf(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{padding-right"));
ok("pane titles' boxes deepen from the top on band hover (pass 1653; probe83 flat 0px top padding beside the bottom pair at 1633/1634 on the same unguarded shapes; simulation grew the title's own box by exactly the press step, the device growing with it; the titles' right padding closes on the no-effect mechanism; clock restated with padding-top on the owning shape)", css.includes(".era-fallout:hover .pip-pane-title{padding-top:2px}"));
ok("pane title clock restated with padding-top (pass 1653)", css.includes(".era-fallout .pip-pane-title{transition:color .15s ease,text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,background-color .15s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-bottom .18s ease,padding-top .18s ease}"));
ok("pane titles' boxes deepen further from the top at the band press (pass 1654)", css.includes(".era-fallout:active .pip-pane-title{padding-top:4px}"));
ok("pass 1654 is stated after 1653's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-pane-title{padding-top") > css.indexOf(".era-fallout:hover .pip-pane-title{padding-top"));
ok("pane titles' content steps in on band hover (pass 1655; the titles' left padding rests at 0px and the line already carries its text-indent pair at 1601/1602, so the pair is priced on the compound first-line shift: probe83b's compound simulation (indent 4px plus padding 4px at the press values, transitions disabled in the injection so the indent's clock could not hide it mid-flight) moved the title's only line by exactly 8px with no device overflow — the stated padding step is +2px, the priced compound 4px at hover; clock restated with padding-left on the owning shape)", css.includes(".era-fallout:hover .pip-pane-title{padding-left:2px}"));
ok("pane title clock restated with padding-left (pass 1655)", css.includes(".era-fallout .pip-pane-title{transition:color .15s ease,text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,background-color .15s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-bottom .18s ease,padding-top .18s ease,padding-left .18s ease}"));
ok("pane titles' content steps further at the band press (pass 1656; compound first-line shift 8px, priced at 1655)", css.includes(".era-fallout:active .pip-pane-title{padding-left:4px}"));
ok("pass 1656 is stated after 1655's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-pane-title{padding-left") > css.indexOf(".era-fallout:hover .pip-pane-title{padding-left"));
ok("readout text's content steps in on band hover (pass 1657; the text's left padding rests at 0px on the visible STAT instance and the line already carries its indent pair at 1623/1624 — compound priced first: the simulation moved the first line exactly 8px at the press values while the following lines moved exactly 4px, no device overflow, no rewrap; clock restated with padding-left on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{padding-left:2px}"));
ok("readout text clock restated with padding-left (pass 1657)", css.includes(".era-fallout .pip-readout-text{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease,line-height .15s ease,text-indent .15s ease,padding-left .15s ease}"));
ok("readout text's content steps further at the band press (pass 1658; compound first-line shift 8px, priced at 1657)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{padding-left:4px}"));
ok("pass 1658 is stated after 1657's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{padding-left") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{padding-left"));
ok("detail door lines' content steps in on band hover (pass 1659; the lines' left padding rests at 0px on the visible instance and the lines already carry their indent pair at 1625/1626 — compound priced first: the simulation moved the first line exactly 8px at the press values while the following lines moved exactly 4px, no device overflow, no rewrap; clock restated with padding-left on the owning shape)", css.includes(".era-fallout:hover .door:not(:hover) p{padding-left:2px}"));
ok("detail door line clock restated with padding-left (pass 1659)", css.includes(".era-fallout .pip-detail .door p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease,line-height .15s ease,text-indent .15s ease,padding-left .15s ease}"));
ok("detail door lines' content steps further at the band press (pass 1660; compound first-line shift 8px, priced at 1659)", css.includes(".era-fallout:active .door:not(:hover) p{padding-left:4px}"));
ok("pass 1660 is stated after 1659's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) p{padding-left") > css.indexOf(".era-fallout:hover .door:not(:hover) p{padding-left"));
ok("no padding-right rung reaches the pip rows, the pane titles, the session rows or the screed headline (batch 83 no-effect closures: probe83b's simulations at the press step moved no glyph and grew no box on those container-fixed, left-anchored families — the right side has no visible step to price; the tank hint's shrink-to-fit right side is the exception, taken at 1651/1652 on the box-growth read)", !css.includes(".pip-row:not(:hover){padding-right") && !css.includes(".pip-pane-title{padding-right") && !/\.pip-session-row[^{]*\{[^}]*padding-right/.test(css) && !/\.screed \.big[^{]*\{[^}]*padding-right/.test(css) && !css.includes(".era-fallout:hover .pip-pane-title{padding-right") && !css.includes(".era-news:hover .screed .big{padding-right"));
ok("batch-83 touched clocks die under reduced motion (all six targets by standing kill-list entries; no new RM entry was needed; after83's RM section asserts all six)", rm.includes("body.t-gloss .era-fallout .pip-row,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-text,")
  && rm.includes("body.t-gloss .era-fallout .pip-detail .door p,")
  && rm.includes("body.t-gloss .era-fallout .pip-pane-title,")
  && rm.includes("body.t-gloss #pip-session-list li,")
  && rm.includes(".tank-hint"));

ok("log entry lines' content steps in on band hover (pass 1661; batch 84 queue item 3 head, the priced remainder in probe83b's order — the entry lines' left padding rests at 0px and the lines already carry their text-indent pair at 1627/1628, so the pair is priced on the compound first-line shift: probe83b's compound simulation (indent 4px plus padding 4px, transitions disabled) moved the first line exactly 8px while the following lines moved exactly 4px, no device overflow, no rewrap; probe84's census holds the side flat; clock restated with padding-left on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){padding-left:2px}"));
ok("entry line clock restated with padding-left (pass 1661)", css.includes(".era-fallout .pip-entry p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease}"));
ok("log entry lines' content steps further at the band press (pass 1662; compound first-line shift 8px, priced at 1661)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){padding-left:4px}"));
ok("pass 1662 is stated after 1661's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){padding-left") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){padding-left"));
ok("scrap copy's content steps in on band hover (pass 1663; the copy's left padding rests at 0px in open flow and the copy already carries its indent pair at 1629/1630 — compound priced first: probe83b's simulation moved the first line exactly 8px at the press values while the following line moved exactly 4px; clock restated with padding-left on the last-of-type shape)", css.includes(".era-medieval:hover .scrap p:last-of-type{padding-left:2px}"));
ok("scrap copy clock restated with padding-left (pass 1663)", css.includes(".era-medieval .scrap p:last-of-type{transition:color .15s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease}"));
ok("scrap copy's content steps further at the band press (pass 1664; compound first-line shift 8px, priced at 1663)", css.includes(".era-medieval:active .scrap p:last-of-type{padding-left:4px}"));
ok("pass 1664 is stated after 1663's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap p:last-of-type{padding-left") > css.indexOf(".era-medieval:hover .scrap p:last-of-type{padding-left"));
ok("card lines' content steps in on band hover (pass 1665; the lines' left padding rests at 0px and the lines already carry their indent pair at 1631/1632 — compound priced first: probe83b's simulation moved the first line exactly 8px at the press values while the following lines moved exactly 4px, nothing clipped; clock restated with padding-left on the owning shape)", css.includes(".era-xp:hover .card:not(:hover) .line{padding-left:2px}"));
ok("card line clock restated with padding-left (pass 1665)", css.includes(".era-xp .card .line{transition:color .18s ease,text-shadow .18s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease}"));
ok("card lines' content steps further at the band press (pass 1666; compound first-line shift 8px, priced at 1665)", css.includes(".era-xp:active .card:not(:hover) .line{padding-left:4px}"));
ok("pass 1666 is stated after 1665's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover) .line{padding-left") > css.indexOf(".era-xp:hover .card:not(:hover) .line{padding-left"));
ok("session rows' content steps in on band hover (pass 1667; the rows' left padding rests at 0px on the visible DATA row and the row already carries its indent pair at 1609/1610 — compound priced first: probe83b's simulation moved the row's single line exactly 8px at the press values, the device fit held; clock restated with padding-left on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){padding-left:2px}"));
ok("session row clock restated with padding-left (pass 1667)", css.includes(".era-fallout .pip-session-row{transition:background-color .12s steps(2,end),color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-bottom .18s ease,padding-top .18s ease,padding-left .18s ease}"));
ok("session rows' content steps further at the band press (pass 1668; compound shift 8px on the single line, priced at 1667)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){padding-left:4px}"));
ok("pass 1668 is stated after 1667's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){padding-left") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){padding-left"));
ok("screed headline's box deepens from the top on band hover (pass 1669; the headline's top padding rests at 0px, plain-priced by probe83b — the headline carries no text-indent pair, so no compound arises — the simulation grew the headline's own box by exactly the press step in open flow; probe84's census holds the side flat beside the bottom pair at 1639/1640; clock restated with padding-top on the owning shape)", css.includes(".era-news:hover .screed .big{padding-top:2px}"));
ok("screed big clock restated with padding-top (pass 1669)", css.includes(".era-news .screed .big{transition:color .25s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,background-color .18s ease,border-bottom-color .18s ease,word-spacing .18s ease,padding-bottom .18s ease,padding-top .18s ease}"));
ok("screed headline's box deepens further from the top at the band press (pass 1670)", css.includes(".era-news:active .screed .big{padding-top:4px}"));
ok("pass 1670 is stated after 1669's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed .big{padding-top") > css.indexOf(".era-news:hover .screed .big{padding-top"));
ok("screed headline's content steps in on band hover (pass 1671; the headline's left padding rests at 0px, plain-priced by probe83b: the simulation shifted the line by exactly the press step, no compound; clock restated with padding-left on the owning shape)", css.includes(".era-news:hover .screed .big{padding-left:2px}"));
ok("screed big clock restated with padding-left (pass 1671)", css.includes(".era-news .screed .big{transition:color .25s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,background-color .18s ease,border-bottom-color .18s ease,word-spacing .18s ease,padding-bottom .18s ease,padding-top .18s ease,padding-left .18s ease}"));
ok("screed headline's content steps further at the band press (pass 1672)", css.includes(".era-news:active .screed .big{padding-left:4px}"));
ok("pass 1672 is stated after 1671's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed .big{padding-left") > css.indexOf(".era-news:hover .screed .big{padding-left"));
ok("detail door lines' boxes deepen from the top on band hover (pass 1673; the zero-rest enumeration behind the priced head, simulation first: probe84's census holds the detail lines' top padding flat at 0px and its simulation grew the visible line's own box by exactly the press step, the device growing with it, scrollHeight equal to clientHeight; the lines' right padding closes batch 84 on the no-effect mechanism on its own simulation; clock restated with padding-top on the owning shape)", css.includes(".era-fallout:hover .door:not(:hover) p{padding-top:2px}"));
ok("detail door line clock restated with padding-top (pass 1673)", css.includes(".era-fallout .pip-detail .door p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease,line-height .15s ease,text-indent .15s ease,padding-left .15s ease,padding-top .15s ease}"));
ok("detail door lines' boxes deepen further from the top at the band press (pass 1674)", css.includes(".era-fallout:active .door:not(:hover) p{padding-top:4px}"));
ok("pass 1674 is stated after 1673's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) p{padding-top") > css.indexOf(".era-fallout:hover .door:not(:hover) p{padding-top"));
ok("detail door lines' boxes deepen from the bottom on band hover (pass 1675; probe84's census holds the bottom side flat at 0px and its simulation grew the visible line's own box by exactly the press step, the device growing with it; clock restated with padding-bottom on the owning shape)", css.includes(".era-fallout:hover .door:not(:hover) p{padding-bottom:2px}"));
ok("detail door line clock restated with padding-bottom (pass 1675)", css.includes(".era-fallout .pip-detail .door p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease,line-height .15s ease,text-indent .15s ease,padding-left .15s ease,padding-top .15s ease,padding-bottom .15s ease}"));
ok("detail door lines' boxes deepen further from the bottom at the band press (pass 1676)", css.includes(".era-fallout:active .door:not(:hover) p{padding-bottom:4px}"));
ok("pass 1676 is stated after 1675's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) p{padding-bottom") > css.indexOf(".era-fallout:hover .door:not(:hover) p{padding-bottom"));
ok("log entry lines' boxes deepen from the top on band hover (pass 1677; probe84's census holds the entry lines' top padding flat at 0px on the visible DATA pane and its simulation grew the line's own box by exactly the press step; the lines' right padding closes batch 84 on the no-effect mechanism on its own simulation; clock restated with padding-top on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){padding-top:2px}"));
ok("entry line clock restated with padding-top (pass 1677)", css.includes(".era-fallout .pip-entry p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease,padding-top .18s ease}"));
ok("log entry lines' boxes deepen further from the top at the band press (pass 1678)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){padding-top:4px}"));
ok("pass 1678 is stated after 1677's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){padding-top") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){padding-top"));
ok("log entry lines' boxes deepen from the bottom on band hover (pass 1679; probe84's census holds the bottom side flat at 0px and its simulation grew the line's own box by exactly the press step; clock restated with padding-bottom on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){padding-bottom:2px}"));
ok("entry line clock restated with padding-bottom (pass 1679)", css.includes(".era-fallout .pip-entry p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease,padding-top .18s ease,padding-bottom .18s ease}"));
ok("log entry lines' boxes deepen further from the bottom at the band press (pass 1680)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){padding-bottom:4px}"));
ok("pass 1680 is stated after 1679's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){padding-bottom") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){padding-bottom"));
ok("no padding-right rung reaches the detail door lines, the entry lines, the readout text, the scrap copy or the card lines (batch 84 no-effect closures: probe84's simulations at the press step moved no glyph and grew no box on any of the five zero-rest families, each closed on its own simulation, never on the batch-83 expectation)", !/\.pip-detail \.door p[^{]*\{[^}]*padding-right/.test(css) && !/\.pip-entry p[^{]*\{[^}]*padding-right/.test(css) && !/\.pip-readout-text[^{]*\{[^}]*padding-right/.test(css) && !/\.scrap p:last-of-type[^{]*\{[^}]*padding-right/.test(css) && !/\.card \.line[^{]*\{[^}]*padding-right/.test(css));
ok("batch-84 touched clocks die under reduced motion (all seven targets by standing kill-list entries; no new RM entry was needed; after84's RM section asserts all seven)", rm.includes("body.t-gloss .era-fallout .pip-entry p,")
  && rm.includes("body.t-gloss .era-medieval .scrap p,")
  && rm.includes("body.t-gloss .era-xp .card .line")
  && rm.includes("body.t-gloss #pip-session-list li,")
  && rm.includes("body.t-gloss .era-news .screed .big,")
  && rm.includes("body.t-gloss .era-fallout .pip-detail .door p,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-text,"));

ok("readout text's box deepens from the top on band hover (pass 1681; batch 85 queue item 3 head, the last priced padding pairs — probe84 held the readout text's top padding flat at 0px and its simulation grew the text's own box by exactly the press step, the device growing with it; probe85 re-verifies the side flat on the band series; clock restated with padding-top on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{padding-top:2px}"));
ok("readout text clock restated with padding-top (pass 1681)", css.includes(".era-fallout .pip-readout-text{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease,line-height .15s ease,text-indent .15s ease,padding-left .15s ease,padding-top .15s ease}"));
ok("readout text's box deepens further from the top at the band press (pass 1682)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{padding-top:4px}"));
ok("pass 1682 is stated after 1681's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{padding-top") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{padding-top"));
ok("readout text's box deepens from the bottom on band hover (pass 1683; probe84's simulation grew the own box by exactly the press step on the bottom side, the device growing with it; clock restated with padding-bottom on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{padding-bottom:2px}"));
ok("readout text clock restated with padding-bottom (pass 1683)", css.includes(".era-fallout .pip-readout-text{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease,line-height .15s ease,text-indent .15s ease,padding-left .15s ease,padding-top .15s ease,padding-bottom .15s ease}"));
ok("readout text's box deepens further from the bottom at the band press (pass 1684)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{padding-bottom:4px}"));
ok("pass 1684 is stated after 1683's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{padding-bottom") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{padding-bottom"));
ok("scrap copy's box deepens from the top on band hover (pass 1685; probe84 held the top side flat at 0px and its simulation grew the copy's own box by exactly the press step in open flow; probe85 re-verifies flat; clock restated with padding-top on the last-of-type shape)", css.includes(".era-medieval:hover .scrap p:last-of-type{padding-top:2px}"));
ok("scrap copy clock restated with padding-top (pass 1685)", css.includes(".era-medieval .scrap p:last-of-type{transition:color .15s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease,padding-top .18s ease}"));
ok("scrap copy's box deepens further from the top at the band press (pass 1686)", css.includes(".era-medieval:active .scrap p:last-of-type{padding-top:4px}"));
ok("pass 1686 is stated after 1685's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap p:last-of-type{padding-top") > css.indexOf(".era-medieval:hover .scrap p:last-of-type{padding-top"));
ok("scrap copy's box deepens from the bottom on band hover (pass 1687; probe84's simulation grew the own box by exactly the press step on the bottom side in open flow; clock restated with padding-bottom on the owning shape)", css.includes(".era-medieval:hover .scrap p:last-of-type{padding-bottom:2px}"));
ok("scrap copy clock restated with padding-bottom (pass 1687)", css.includes(".era-medieval .scrap p:last-of-type{transition:color .15s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease,padding-top .18s ease,padding-bottom .18s ease}"));
ok("scrap copy's box deepens further from the bottom at the band press (pass 1688)", css.includes(".era-medieval:active .scrap p:last-of-type{padding-bottom:4px}"));
ok("pass 1688 is stated after 1687's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap p:last-of-type{padding-bottom") > css.indexOf(".era-medieval:hover .scrap p:last-of-type{padding-bottom"));
ok("card lines' boxes deepen from the top on band hover (pass 1689; probe84 held the top side flat at 0px and its simulation grew the line's own box by exactly the press step in open flow; probe85 re-verifies flat; clock restated with padding-top on the owning shape)", css.includes(".era-xp:hover .card:not(:hover) .line{padding-top:2px}"));
ok("card line clock restated with padding-top (pass 1689)", css.includes(".era-xp .card .line{transition:color .18s ease,text-shadow .18s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease,padding-top .18s ease}"));
ok("card lines' boxes deepen further from the top at the band press (pass 1690)", css.includes(".era-xp:active .card:not(:hover) .line{padding-top:4px}"));
ok("pass 1690 is stated after 1689's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover) .line{padding-top") > css.indexOf(".era-xp:hover .card:not(:hover) .line{padding-top"));
ok("card lines' boxes deepen from the bottom on band hover (pass 1691; probe84's simulation grew the own box by exactly the press step on the bottom side in open flow; clock restated with padding-bottom on the owning shape)", css.includes(".era-xp:hover .card:not(:hover) .line{padding-bottom:2px}"));
ok("card line clock restated with padding-bottom (pass 1691)", css.includes(".era-xp .card .line{transition:color .18s ease,text-shadow .18s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease,padding-top .18s ease,padding-bottom .18s ease}"));
ok("card lines' boxes deepen further from the bottom at the band press (pass 1692)", css.includes(".era-xp:active .card:not(:hover) .line{padding-bottom:4px}"));
ok("pass 1692 is stated after 1691's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover) .line{padding-bottom") > css.indexOf(".era-xp:hover .card:not(:hover) .line{padding-bottom"));
ok("pane titles step down from the device top on band hover (pass 1693; the margin channel opens, census and simulation first — probe85 held the pane titles' top margin at 0px at rest and its transition-disabled simulation at +4px moved the title's glyph and box down by exactly the press step, the content below riding +4px, the device growing with scrollHeight equal to clientHeight, no collapse eating the step; clock restated with margin-top on the owning shape)", css.includes(".era-fallout:hover .pip-pane-title{margin-top:2px}"));
ok("pane title clock restated with margin-top (pass 1693)", css.includes(".era-fallout .pip-pane-title{transition:color .15s ease,text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,background-color .15s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-bottom .18s ease,padding-top .18s ease,padding-left .18s ease,margin-top .18s ease}"));
ok("pane titles step further down at the band press (pass 1694; measured movement 4px, priced at 1693)", css.includes(".era-fallout:active .pip-pane-title{margin-top:4px}"));
ok("pass 1694 is stated after 1693's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-pane-title{margin-top") > css.indexOf(".era-fallout:hover .pip-pane-title{margin-top"));
ok("screed headline steps down on band hover (pass 1695; probe85 held the headline's top margin at 0px at rest and its simulation moved glyph and box down by exactly the press step, the following content riding +4px, in open flow, no collapse; clock restated with margin-top on the owning shape)", css.includes(".era-news:hover .screed .big{margin-top:2px}"));
ok("screed big clock restated with margin-top (pass 1695)", css.includes(".era-news .screed .big{transition:color .25s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,background-color .18s ease,border-bottom-color .18s ease,word-spacing .18s ease,padding-bottom .18s ease,padding-top .18s ease,padding-left .18s ease,margin-top .18s ease}"));
ok("screed headline steps further down at the band press (pass 1696)", css.includes(".era-news:active .screed .big{margin-top:4px}"));
ok("pass 1696 is stated after 1695's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed .big{margin-top") > css.indexOf(".era-news:hover .screed .big{margin-top"));
ok("tank hint steps in from the left on band hover (pass 1697; probe85 held the hint's left margin at 0px at rest and its simulation moved glyph and shrink-to-fit box right by exactly the press step, the box width unchanged — the whole pill travels; clock restated with margin-left on the hint's owning shape)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{margin-left:2px}"));
ok("tank hint clock restated with margin-left (pass 1697)", css.includes(".tank-hint{transition:background .3s ease,border-color .45s ease,color .3s ease,opacity .3s ease,letter-spacing .3s ease,filter .3s ease,box-shadow .3s ease,word-spacing .3s ease,text-indent .3s ease,padding-left .3s ease,padding-top .3s ease,padding-bottom .3s ease,padding-right .3s ease,margin-left .3s ease}"));
ok("tank hint steps further in at the band press (pass 1698)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{margin-left:4px}"));
ok("pass 1698 is stated after 1697's hover rung so the press wins the tie", css.indexOf(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{margin-left") > css.indexOf(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{margin-left"));
ok("scrap copy steps in from the left on band hover (pass 1699; probe85 held the copy's left margin at 0px at rest and its simulation moved glyph and box right by exactly the press step, the box width unchanged in the scrap's fixed measure; clock restated with margin-left on the last-of-type shape)", css.includes(".era-medieval:hover .scrap p:last-of-type{margin-left:2px}"));
ok("scrap copy clock restated with margin-left (pass 1699)", css.includes(".era-medieval .scrap p:last-of-type{transition:color .15s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease,padding-top .18s ease,padding-bottom .18s ease,margin-left .18s ease}"));
ok("scrap copy steps further in at the band press (pass 1700)", css.includes(".era-medieval:active .scrap p:last-of-type{margin-left:4px}"));
ok("pass 1700 is stated after 1699's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap p:last-of-type{margin-left") > css.indexOf(".era-medieval:hover .scrap p:last-of-type{margin-left"));
ok("no margin-right rung reaches any enumerated margin family (batch 85 no-effect closures: probe85's margin-right simulations moved no glyph and displaced no sibling on any of the ten enumerated families — the auto width absorbed the step — each closed on its own simulation)", !/\.pip-row[^{]*\{[^}]*margin-right/.test(css) && !/\.pip-pane-title[^{]*\{[^}]*margin-right/.test(css) && !/#pip-session-list li[^{]*\{[^}]*margin-right/.test(css) && !/\.pip-entry p[^{]*\{[^}]*margin-right/.test(css) && !/\.pip-detail \.door p[^{]*\{[^}]*margin-right/.test(css) && !/\.pip-readout-text[^{]*\{[^}]*margin-right/.test(css) && !/\.scrap p:last-of-type[^{]*\{[^}]*margin-right/.test(css) && !/\.card \.line[^{]*\{[^}]*margin-right/.test(css) && !/\.screed \.big[^{]*\{[^}]*margin-right/.test(css) && !/\.tank-hint[^{]*\{[^}]*margin-right/.test(css));
ok("no margin-top rung reaches the readout text, the entry lines or the tank hint (batch 85 collapse closures: probe85's margin-top simulations moved no glyph and no box on the three families — the step was fully eaten, the readout's and entry's by sibling/parent collapse, the hint's on its positioned seat — each closed on its own simulation's arithmetic)", !/\.pip-readout-text[^{]*\{[^}]*margin-top/.test(css) && !/\.pip-entry p[^{]*\{[^}]*margin-top/.test(css) && !/\.tank-hint[^{]*\{[^}]*margin-top/.test(css));
ok("batch-85 touched clocks die under reduced motion (all six targets by standing kill-list entries; no new RM entry was needed; after85's RM section asserts all six)", rm.includes("body.t-gloss .era-fallout .pip-readout-text,")
  && rm.includes("body.t-gloss .era-medieval .scrap p,")
  && rm.includes("body.t-gloss .era-xp .card .line")
  && rm.includes("body.t-gloss .era-fallout .pip-pane-title,")
  && rm.includes("body.t-gloss .era-news .screed .big,")
  && rm.includes(".tank-hint,"));

ok("pip rows step in from the left on band hover (pass 1701; batch 86 queue item 3, the margin channel's priced remainder in probe85's enumeration order — the left margins first; probe85 held the rows' left margin at 0px at rest and its transition-disabled simulation moved glyph and box right by exactly the press step, the box width narrowing by the step on the auto width, the next row riding +4px; probe86 re-verifies the side flat on the band series and the sim at +4px with the device scrollHeight equal to its clientHeight; clock restated with margin-left on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover){margin-left:2px}"));
ok("pip row clock restated with margin-left (pass 1701)", css.includes(".era-fallout .pip-row{transition:background .12s steps(2,end),color .12s steps(2,end),box-shadow .15s ease,border-bottom-color .15s ease,line-height .15s ease,padding-left .15s ease,padding-top .15s ease,padding-bottom .15s ease,margin-left .15s ease}"));
ok("pip rows step further in at the band press (pass 1702; measured movement 4px, priced at 1701)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active){margin-left:4px}"));
ok("pass 1702 is stated after 1701's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active){margin-left") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover){margin-left"));
ok("pane titles step in from the left on band hover (pass 1703; probe85 held the titles' left margin at 0px and its simulation moved glyph and box right by exactly the press step, the box width narrowing by the step; probe86 re-verifies flat and the sim at +4px, no device overflow; clock restated with margin-left on the owning shape)", css.includes(".era-fallout:hover .pip-pane-title{margin-left:2px}"));
ok("pane title clock restated with margin-left (pass 1703)", css.includes(".era-fallout .pip-pane-title{transition:color .15s ease,text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,background-color .15s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-bottom .18s ease,padding-top .18s ease,padding-left .18s ease,margin-top .18s ease,margin-left .18s ease}"));
ok("pane titles step further in at the band press (pass 1704)", css.includes(".era-fallout:active .pip-pane-title{margin-left:4px}"));
ok("pass 1704 is stated after 1703's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-pane-title{margin-left") > css.indexOf(".era-fallout:hover .pip-pane-title{margin-left"));
ok("session rows step in from the left on band hover (pass 1705; probe85 held the rows' left margin at 0px on the visible DATA instance and its simulation moved glyph and box right by exactly the press step, the box width narrowing by the step; probe86 re-verifies flat and the sim at +4px; clock restated with margin-left on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){margin-left:2px}"));
ok("session row clock restated with margin-left (pass 1705)", css.includes(".era-fallout .pip-session-row{transition:background-color .12s steps(2,end),color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-bottom .18s ease,padding-top .18s ease,padding-left .18s ease,margin-left .18s ease}"));
ok("session rows step further in at the band press (pass 1706)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){margin-left:4px}"));
ok("pass 1706 is stated after 1705's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){margin-left") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){margin-left"));
ok("log entry lines step in from the left on band hover (pass 1707; probe85 held the lines' left margin at 0px and its simulation moved glyph and box right by exactly the press step, the box width narrowing by the step, the following line riding +4px; probe86 re-verifies flat and the sim at +4px; clock restated with margin-left on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){margin-left:2px}"));
ok("entry line clock restated with margin-left (pass 1707)", css.includes(".era-fallout .pip-entry p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease,padding-top .18s ease,padding-bottom .18s ease,margin-left .18s ease}"));
ok("log entry lines step further in at the band press (pass 1708)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){margin-left:4px}"));
ok("pass 1708 is stated after 1707's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){margin-left") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){margin-left"));
ok("detail door lines step in from the left on band hover (pass 1709; probe85 held the lines' left margin at 0px on the visible ITEMS instance and its simulation moved glyph and box right by exactly the press step, the box width narrowing by the step, the following line riding +4px; probe86 re-verifies flat and the sim at +4px; clock restated with margin-left on the owning shape)", css.includes(".era-fallout:hover .door:not(:hover) p{margin-left:2px}"));
ok("detail line clock restated with margin-left (pass 1709)", css.includes(".era-fallout .pip-detail .door p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease,line-height .15s ease,text-indent .15s ease,padding-left .15s ease,padding-top .15s ease,padding-bottom .15s ease,margin-left .15s ease}"));
ok("detail door lines step further in at the band press (pass 1710)", css.includes(".era-fallout:active .door:not(:hover) p{margin-left:4px}"));
ok("pass 1710 is stated after 1709's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) p{margin-left") > css.indexOf(".era-fallout:hover .door:not(:hover) p{margin-left"));
ok("readout text steps in from the left on band hover (pass 1711; probe85 held the text's left margin at 0px and its simulation moved glyph and box right by exactly the press step, the box width narrowing by the step; probe86 re-verifies flat and the sim at +4px, no device overflow; clock restated with margin-left on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{margin-left:2px}"));
ok("readout text clock restated with margin-left (pass 1711)", css.includes(".era-fallout .pip-readout-text{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease,line-height .15s ease,text-indent .15s ease,padding-left .15s ease,padding-top .15s ease,padding-bottom .15s ease,margin-left .15s ease}"));
ok("readout text steps further in at the band press (pass 1712)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{margin-left:4px}"));
ok("pass 1712 is stated after 1711's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{margin-left") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{margin-left"));
ok("card lines step in from the left on band hover (pass 1713; probe85 held the lines' left margin at 0px and its simulation moved glyph and box right by exactly the press step, the box width narrowing by the step in the grid's open flow; probe86 re-verifies flat and the sim at +4px; clock restated with margin-left on the owning shape)", css.includes(".era-xp:hover .card:not(:hover) .line{margin-left:2px}"));
ok("card line clock restated with margin-left (pass 1713)", css.includes(".era-xp .card .line{transition:color .18s ease,text-shadow .18s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease,padding-top .18s ease,padding-bottom .18s ease,margin-left .18s ease}"));
ok("card lines step further in at the band press (pass 1714)", css.includes(".era-xp:active .card:not(:hover) .line{margin-left:4px}"));
ok("pass 1714 is stated after 1713's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover) .line{margin-left") > css.indexOf(".era-xp:hover .card:not(:hover) .line{margin-left"));
ok("screed headline steps in from the left on band hover (pass 1715; probe85 held the headline's left margin at 0px and its simulation moved glyph and box right by exactly the press step, the box width narrowing by the step in open flow; probe86 re-verifies flat and the sim at +4px; clock restated with margin-left on the owning shape; the left margins are exhausted here)", css.includes(".era-news:hover .screed .big{margin-left:2px}"));
ok("screed big clock restated with margin-left (pass 1715)", css.includes(".era-news .screed .big{transition:color .25s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,background-color .18s ease,border-bottom-color .18s ease,word-spacing .18s ease,padding-bottom .18s ease,padding-top .18s ease,padding-left .18s ease,margin-top .18s ease,margin-left .18s ease}"));
ok("screed headline steps further in at the band press (pass 1716)", css.includes(".era-news:active .screed .big{margin-left:4px}"));
ok("pass 1716 is stated after 1715's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed .big{margin-left") > css.indexOf(".era-news:hover .screed .big{margin-left"));
ok("pip rows step down from the top on band hover (pass 1717; behind the left margins, the top margins in enumeration order; probe85 held the rows' top margin at 0px and its simulation moved glyph and box down by exactly the press step, the device growing with scrollHeight equal to clientHeight, no collapse eating the step; probe86 re-verifies flat and the sim at +4px; clock restated with margin-top on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover){margin-top:2px}"));
ok("pip row clock restated with margin-top (pass 1717)", css.includes(".era-fallout .pip-row{transition:background .12s steps(2,end),color .12s steps(2,end),box-shadow .15s ease,border-bottom-color .15s ease,line-height .15s ease,padding-left .15s ease,padding-top .15s ease,padding-bottom .15s ease,margin-left .15s ease,margin-top .15s ease}"));
ok("pip rows step further down at the band press (pass 1718)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active){margin-top:4px}"));
ok("pass 1718 is stated after 1717's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active){margin-top") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover){margin-top"));
ok("detail door lines step down from the top on band hover (pass 1719; the lines' top margin rests at 13.5px and the pair prices relative to the rest value; probe85's simulation at 17.5px moved glyph and box down by exactly the press step, the following content riding, the device growing, no collapse; probe86 re-verifies the side flat at 13.5px on the band series and the sim at +4px; clock restated with margin-top on the owning shape)", css.includes(".era-fallout:hover .door:not(:hover) p{margin-top:15.5px}"));
ok("detail line clock restated with margin-top (pass 1719)", css.includes(".era-fallout .pip-detail .door p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease,line-height .15s ease,text-indent .15s ease,padding-left .15s ease,padding-top .15s ease,padding-bottom .15s ease,margin-left .15s ease,margin-top .15s ease}"));
ok("detail door lines step further down at the band press (pass 1720)", css.includes(".era-fallout:active .door:not(:hover) p{margin-top:17.5px}"));
ok("pass 1720 is stated after 1719's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) p{margin-top") > css.indexOf(".era-fallout:hover .door:not(:hover) p{margin-top"));
ok("batch-86 touched clocks die under reduced motion (all eight targets by standing kill-list entries; no new RM entry was needed; after86's RM section asserts all eight)", rm.includes("body.t-gloss .era-fallout .pip-row,")
  && rm.includes("body.t-gloss .era-fallout .pip-pane-title,")
  && rm.includes("body.t-gloss .era-fallout .pip-session-row,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry p,")
  && rm.includes("body.t-gloss .era-fallout .pip-detail .door p,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-text,")
  && rm.includes("body.t-gloss .era-xp .card .line")
  && rm.includes("body.t-gloss .era-news .screed .big,"));

ok("session rows step down from the top on band hover (pass 1721; batch 87 queue item 3, the margin channel's priced remainder — the remaining top margins first in probe85's enumeration order; probe87 holds the rows' top margin at 0px flat on the band series and its instance-scoped simulation moved glyph and box down by exactly the press step on the visible DATA instance, the device growing with scrollHeight equal to clientHeight, no collapse; clock restated with margin-top on the owning shape at full specificity)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){margin-top:2px}"));
ok("session row clock restated with margin-top (pass 1721)", css.includes(".era-fallout .pip-session-row{transition:background-color .12s steps(2,end),color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-bottom .18s ease,padding-top .18s ease,padding-left .18s ease,margin-left .18s ease,margin-top .18s ease}"));
ok("session rows step further down at the band press (pass 1722)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){margin-top:4px}"));
ok("pass 1722 is stated after 1721's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){margin-top") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){margin-top"));
ok("scrap copy steps down from the top on band hover (pass 1723; the copy's top margin rests at 15px and the pair prices relative to the rest value; probe87's instance-scoped simulation at 19px moved glyph and box down by exactly the press step; the side flat at 15px on the band series; clock restated with margin-top on the owning shape)", css.includes(".era-medieval:hover .scrap p:last-of-type{margin-top:17px}"));
ok("scrap copy clock restated with margin-top (pass 1723)", css.includes(".era-medieval .scrap p:last-of-type{transition:color .15s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease,padding-top .18s ease,padding-bottom .18s ease,margin-left .18s ease,margin-top .18s ease}"));
ok("scrap copy steps further down at the band press (pass 1724)", css.includes(".era-medieval:active .scrap p:last-of-type{margin-top:19px}"));
ok("pass 1724 is stated after 1723's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap p:last-of-type{margin-top") > css.indexOf(".era-medieval:hover .scrap p:last-of-type{margin-top"));
ok("card lines step down from the top on band hover (pass 1725; the lines' top margin rests at 0px; probe87's instance-scoped simulation moved glyph and box down by exactly the press step — the all-instances scope read is polluted by the stack's own additions, the single-instance read is the priced proof; the side flat on the band series; the top margins are exhausted here; clock restated with margin-top on the owning shape)", css.includes(".era-xp:hover .card:not(:hover) .line{margin-top:2px}"));
ok("card line clock restated with margin-top (pass 1725)", css.includes(".era-xp .card .line{transition:color .18s ease,text-shadow .18s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease,padding-top .18s ease,padding-bottom .18s ease,margin-left .18s ease,margin-top .18s ease}"));
ok("card lines step further down at the band press (pass 1726)", css.includes(".era-xp:active .card:not(:hover) .line{margin-top:4px}"));
ok("pass 1726 is stated after 1725's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover) .line{margin-top") > css.indexOf(".era-xp:hover .card:not(:hover) .line{margin-top"));
ok("pip rows open space below on band hover (pass 1727; behind the top margins, the bottom margins priced on sibling displacement — the target's own glyph unmoved, the following content riding by the measured step; probe87 holds the rows' bottom margin at 0px flat on the band series and its simulation displaced the next row by exactly the press step, the device growing with scrollHeight equal to clientHeight; clock restated with margin-bottom on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover){margin-bottom:2px}"));
ok("pip row clock restated with margin-bottom (pass 1727)", css.includes(".era-fallout .pip-row{transition:background .12s steps(2,end),color .12s steps(2,end),box-shadow .15s ease,border-bottom-color .15s ease,line-height .15s ease,padding-left .15s ease,padding-top .15s ease,padding-bottom .15s ease,margin-left .15s ease,margin-top .15s ease,margin-bottom .15s ease}"));
ok("pip rows open more space below at the band press (pass 1728)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active){margin-bottom:4px}"));
ok("pass 1728 is stated after 1727's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-row:not(:hover):not(:active){margin-bottom") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-row:not(:hover){margin-bottom"));
ok("pane titles open space below on band hover (pass 1729; the titles' bottom margin rests at 13px and the pair prices relative to the rest value; probe87's simulation at 17px held the title's own glyph and displaced the following list by exactly the press step, the device growing; the side flat at 13px on the band series; clock restated with margin-bottom on the owning shape)", css.includes(".era-fallout:hover .pip-pane-title{margin-bottom:15px}"));
ok("pane title clock restated with margin-bottom (pass 1729)", css.includes(".era-fallout .pip-pane-title{transition:color .15s ease,text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,background-color .15s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-bottom .18s ease,padding-top .18s ease,padding-left .18s ease,margin-top .18s ease,margin-left .18s ease,margin-bottom .18s ease}"));
ok("pane titles open more space below at the band press (pass 1730)", css.includes(".era-fallout:active .pip-pane-title{margin-bottom:17px}"));
ok("pass 1730 is stated after 1729's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-pane-title{margin-bottom") > css.indexOf(".era-fallout:hover .pip-pane-title{margin-bottom"));
ok("session rows open space below on band hover (pass 1731; the rows' bottom margin rests at 0px; the visible DATA list holds a sole row, so probe87's block-level simulation is the priced proof — the row's own glyph held, the following statusbar displaced by exactly the press step, the device scrollHeight growing by the step; the side flat on the band series; clock restated with margin-bottom on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){margin-bottom:2px}"));
ok("session row clock restated with margin-bottom (pass 1731)", css.includes(".era-fallout .pip-session-row{transition:background-color .12s steps(2,end),color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-bottom .18s ease,padding-top .18s ease,padding-left .18s ease,margin-left .18s ease,margin-top .18s ease,margin-bottom .18s ease}"));
ok("session rows open more space below at the band press (pass 1732)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){margin-bottom:4px}"));
ok("pass 1732 is stated after 1731's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-session-row:not(:hover):not(:active){margin-bottom") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-session-row:not(:hover){margin-bottom"));
ok("log entry lines open space below on band hover (pass 1733; the lines' bottom margin rests at 9px and the pair prices relative to the rest value; probe87's simulation at 13px held the line's own glyph and displaced the following line by exactly the press step; the side flat at 9px on the band series; clock restated with margin-bottom on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){margin-bottom:11px}"));
ok("entry line clock restated with margin-bottom (pass 1733)", css.includes(".era-fallout .pip-entry p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease,padding-top .18s ease,padding-bottom .18s ease,margin-left .18s ease,margin-bottom .18s ease}"));
ok("log entry lines open more space below at the band press (pass 1734)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){margin-bottom:13px}"));
ok("pass 1734 is stated after 1733's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){margin-bottom") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){margin-bottom"));
ok("detail door lines open space below on band hover (pass 1735; the lines' bottom margin rests at 13.5px and the pair prices relative to the rest value; probe87's simulation at 17.5px held the line's own glyph and displaced the following line by exactly the press step, the device growing; the side flat at 13.5px on the band series; clock restated with margin-bottom on the owning shape)", css.includes(".era-fallout:hover .door:not(:hover) p{margin-bottom:15.5px}"));
ok("detail line clock restated with margin-bottom (pass 1735)", css.includes(".era-fallout .pip-detail .door p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease,line-height .15s ease,text-indent .15s ease,padding-left .15s ease,padding-top .15s ease,padding-bottom .15s ease,margin-left .15s ease,margin-top .15s ease,margin-bottom .15s ease}"));
ok("detail door lines open more space below at the band press (pass 1736)", css.includes(".era-fallout:active .door:not(:hover) p{margin-bottom:17.5px}"));
ok("pass 1736 is stated after 1735's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .door:not(:hover) p{margin-bottom") > css.indexOf(".era-fallout:hover .door:not(:hover) p{margin-bottom"));
ok("readout text opens space below on band hover (pass 1737; the text's bottom margin rests at 0px; on the visible STAT instance the displacement carries at block level — probe87's block-level simulation held the text's own glyph, grew the readout block by the step and displaced the following statusbar by exactly the press step, the device scrollHeight growing by the step; the side flat on the band series; clock restated with margin-bottom on the owning shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{margin-bottom:2px}"));
ok("readout text clock restated with margin-bottom (pass 1737)", css.includes(".era-fallout .pip-readout-text{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,word-spacing .15s ease,line-height .15s ease,text-indent .15s ease,padding-left .15s ease,padding-top .15s ease,padding-bottom .15s ease,margin-left .15s ease,margin-bottom .15s ease}"));
ok("readout text opens more space below at the band press (pass 1738)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{margin-bottom:4px}"));
ok("pass 1738 is stated after 1737's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-readout-text{margin-bottom") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-readout-text{margin-bottom"));
ok("scrap copy opens space below on band hover (pass 1739; the copy's bottom margin rests at 15px and the pair prices relative to the rest value; the scraps sit in a grid row, so probe87's block-level simulation is the priced proof — the copy's own glyph held, the grid growing by the step and the following content displaced by exactly the press step; the side flat at 15px on the band series; clock restated with margin-bottom on the owning shape; batch 87 closes here — the margin channel's top side is exhausted and its bottom side is seven pairs in, the card lines' and screed headline's bottom margins and the tank hint's inverse bottom margin carried to batch 88)", css.includes(".era-medieval:hover .scrap p:last-of-type{margin-bottom:17px}"));
ok("scrap copy clock restated with margin-bottom (pass 1739)", css.includes(".era-medieval .scrap p:last-of-type{transition:color .15s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease,padding-top .18s ease,padding-bottom .18s ease,margin-left .18s ease,margin-top .18s ease,margin-bottom .18s ease}"));
ok("scrap copy opens more space below at the band press (pass 1740)", css.includes(".era-medieval:active .scrap p:last-of-type{margin-bottom:19px}"));
ok("pass 1740 is stated after 1739's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap p:last-of-type{margin-bottom") > css.indexOf(".era-medieval:hover .scrap p:last-of-type{margin-bottom"));
ok("batch-87 touched clocks die under reduced motion (all eight targets by standing kill-list entries; no new RM entry was needed; after87's RM section asserts all eight)", rm.includes("body.t-gloss .era-fallout .pip-row,")
  && rm.includes("body.t-gloss .era-fallout .pip-pane-title,")
  && rm.includes("body.t-gloss .era-fallout .pip-session-row,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry p,")
  && rm.includes("body.t-gloss .era-fallout .pip-detail .door p,")
  && rm.includes("body.t-gloss .era-fallout .pip-readout-text,")
  && rm.includes("body.t-gloss .era-medieval .scrap p,")
  && rm.includes("body.t-gloss .era-xp .card .line"));

ok("card lines open space below on band hover (pass 1741; batch 88 queue item 3, the margin channel's last priced sides in probe85's enumeration order; probe88 holds the lines' bottom margin at 0px flat on the band series, its all-instances simulation displaced the following line by exactly the press step and probe88b's instance-scoped read on the content-sized wide card's line displaced its following line +4px with the card growing +4px, the grid-stretched instances absorbing the step into the open link's auto margin; clock restated with margin-bottom on the owning shape at full specificity)", css.includes(".era-xp:hover .card:not(:hover) .line{margin-bottom:2px}"));
ok("card line clock restated with margin-bottom (pass 1741)", css.includes(".era-xp .card .line{transition:color .18s ease,text-shadow .18s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease,padding-top .18s ease,padding-bottom .18s ease,margin-left .18s ease,margin-top .18s ease,margin-bottom .18s ease}"));
ok("card lines open more space below at the band press (pass 1742)", css.includes(".era-xp:active .card:not(:hover) .line{margin-bottom:4px}"));
ok("pass 1742 is stated after 1741's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover) .line{margin-bottom") > css.indexOf(".era-xp:hover .card:not(:hover) .line{margin-bottom"));
ok("screed headline opens space below on band hover (pass 1743; the headline's bottom margin rests at 8px and the pair prices relative to the rest value; probe88's simulation at 12px held the headline's own glyph and displaced the following line by exactly the press step; the side flat at 8px on the band series; clock restated with margin-bottom on the owning shape)", css.includes(".era-news:hover .screed .big{margin-bottom:10px}"));
ok("screed headline clock restated with margin-bottom (pass 1743)", css.includes(".era-news .screed .big{transition:color .25s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,background-color .18s ease,border-bottom-color .18s ease,word-spacing .18s ease,padding-bottom .18s ease,padding-top .18s ease,padding-left .18s ease,margin-top .18s ease,margin-left .18s ease,margin-bottom .18s ease}"));
ok("screed headline opens more space below at the band press (pass 1744)", css.includes(".era-news:active .screed .big{margin-bottom:12px}"));
ok("pass 1744 is stated after 1743's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed .big{margin-bottom") > css.indexOf(".era-news:hover .screed .big{margin-bottom"));
ok("tank hint rises from its seat on band hover (pass 1745; the hint's bottom margin rests at 0px and prices INVERSE on its own simulation — bottom-anchored in the wrap, probe88's simulation at 4px moved glyph and box up by exactly the press step, box height unchanged; the side flat at 0px on the band series with the wrap unhovered; clock restated with margin-bottom on the hint's owning shape; the margin channel is exhausted here)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{margin-bottom:2px}"));
ok("tank hint clock restated with margin-bottom (pass 1745)", css.includes(".tank-hint{transition:background .3s ease,border-color .45s ease,color .3s ease,opacity .3s ease,letter-spacing .3s ease,filter .3s ease,box-shadow .3s ease,word-spacing .3s ease,text-indent .3s ease,padding-left .3s ease,padding-top .3s ease,padding-bottom .3s ease,padding-right .3s ease,margin-left .3s ease,margin-bottom .3s ease}"));
ok("tank hint rises further at the band press (pass 1746)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{margin-bottom:4px}"));
ok("pass 1746 is stated after 1745's hover rung so the press wins the tie", css.indexOf(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{margin-bottom") > css.indexOf(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{margin-bottom"));
ok("machines head note steps away on band hover (pass 1747; the GAP CHANNEL opens — probe88's enumeration of 86 flex/grid containers names the channel and its pricing rule in the batch-88 log before drafting: a pair prices per container family on the axis that carries displacement at +2/+4px relative steps, only when the injection simulation displaces the first following item by exactly the press step; the source sec-head's column-gap rests at 12px, probe88d's simulation displaced the sec-note by exactly +4px, the side flat at 12px on probe88e's band series; new clock stated with column-gap; the head's batch-69 box-shadow and ground closures stand untouched)", css.includes(".era-source:hover .sec-head{column-gap:14px}"));
ok("source sec-head clock stated with column-gap (pass 1747)", css.includes(".era-source .sec-head{transition:column-gap .18s ease}"));
ok("machines head note steps further at the band press (pass 1748)", css.includes(".era-source:active .sec-head{column-gap:16px}"));
ok("pass 1748 is stated after 1747's hover rung so the press wins the tie", css.indexOf(".era-source:active .sec-head{column-gap") > css.indexOf(".era-source:hover .sec-head{column-gap"));
ok("work grid rows breathe apart on band hover (pass 1749; the grid's row-gap rests at 12px; probe88c's simulation at 16px displaced the first second-row card by exactly +4px, its column axis closing in the same census on the absorption mechanism; the side flat at 12px on probe88e's band series; new clock stated with row-gap)", css.includes(".era-xp:hover #grid{row-gap:14px}"));
ok("xp grid clock stated with row-gap (pass 1749)", css.includes(".era-xp #grid{transition:row-gap .18s ease}"));
ok("work grid rows breathe further at the band press (pass 1750)", css.includes(".era-xp:active #grid{row-gap:16px}"));
ok("pass 1750 is stated after 1749's hover rung so the press wins the tie", css.indexOf(".era-xp:active #grid{row-gap") > css.indexOf(".era-xp:hover #grid{row-gap"));
ok("filter tabs spread on band hover (pass 1751; the tabs' column-gap rests at 6px; probe88c's simulation at 10px displaced the second tab by exactly +4px; the side flat at 6px on probe88e's band series; clock restated with column-gap on the owning shape)", css.includes(".era-xp:hover .tabs{column-gap:8px}"));
ok("xp tabs clock restated with column-gap (pass 1751)", css.includes(".era-xp .tabs{transition:border-color .2s ease,box-shadow .2s ease,background-color .2s ease,transform .2s ease,column-gap .2s ease}"));
ok("filter tabs spread further at the band press (pass 1752)", css.includes(".era-xp:active .tabs{column-gap:10px}"));
ok("pass 1752 is stated after 1751's hover rung so the press wins the tie", css.indexOf(".era-xp:active .tabs{column-gap") > css.indexOf(".era-xp:hover .tabs{column-gap"));
ok("card body lines breathe apart on band hover (pass 1753; the bodies' row-gap rests at 6px; probe88d's simulation at 10px displaced the first following child by exactly +4px, displacement accumulating down the stack on the margin-stack precedent; the side flat at 6px on probe88e's band series; new clock stated with row-gap; the card body's transform and spine/filter closures stand untouched)", css.includes(".era-xp:hover .card:not(:hover) .body{row-gap:8px}"));
ok("card body clock stated with row-gap (pass 1753)", css.includes(".era-xp .card .body{transition:row-gap .18s ease}"));
ok("card body lines breathe further at the band press (pass 1754)", css.includes(".era-xp:active .card:not(:hover) .body{row-gap:10px}"));
ok("pass 1754 is stated after 1753's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover) .body{row-gap") > css.indexOf(".era-xp:hover .card:not(:hover) .body{row-gap"));
ok("statusbar cells spread on band hover (pass 1755; the bar's column-gap rests at 0px; probe88c's simulation at 4px displaced the second cell by exactly +4px; the side flat at 0px on probe88e's band series; clock restated with column-gap on the owning shape; the cells' batch-81 text-indent closure stands untouched)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-statusbar{column-gap:2px}"));
ok("statusbar clock restated with column-gap (pass 1755)", css.includes(".era-fallout .pip-statusbar{transition:box-shadow .2s ease,background-color .2s ease,border-top-color .2s ease,transform .2s ease,column-gap .2s ease}"));
ok("statusbar cells spread further at the band press (pass 1756)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-statusbar{column-gap:4px}"));
ok("pass 1756 is stated after 1755's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-statusbar{column-gap") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-statusbar{column-gap"));
ok("teletext index rows breathe apart on band hover (pass 1757; the term list's row-gap rests at 6px; probe88c's simulation at 10px displaced the second row by exactly +4px; the side flat at 6px on probe88e's band series; new clock stated with row-gap)", css.includes(".era-teletext:hover .term ul{row-gap:8px}"));
ok("term list clock stated with row-gap (pass 1757)", css.includes(".era-teletext .term ul{transition:row-gap .18s ease}"));
ok("teletext index rows breathe further at the band press (pass 1758)", css.includes(".era-teletext:active .term ul{row-gap:10px}"));
ok("pass 1758 is stated after 1757's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .term ul{row-gap") > css.indexOf(".era-teletext:hover .term ul{row-gap"));
ok("foot badges spread on band hover (pass 1759; the badges' column-gap rests at 8px; probe88c's simulation at 12px displaced the second badge by exactly +4px; the side flat at 8px on probe88e's band series; new clock stated with column-gap; batch 88 closes here — the margin channel is exhausted and the gap channel is seven pairs in)", css.includes(".era-teletext:hover .foot-badges{column-gap:10px}"));
ok("foot-badges clock stated with column-gap (pass 1759)", css.includes(".era-teletext .foot-badges{transition:column-gap .18s ease}"));
ok("foot badges spread further at the band press (pass 1760)", css.includes(".era-teletext:active .foot-badges{column-gap:12px}"));
ok("pass 1760 is stated after 1759's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .foot-badges{column-gap") > css.indexOf(".era-teletext:hover .foot-badges{column-gap"));
ok("batch-88 new clocks die under reduced motion (the five new clocks by standalone kill-list rules added this batch, checked on the full sheet since the harness rm slice opens on the main kill block; the card line, screed headline, tank hint, tabs and statusbar clocks by standing entries; after88's RM section asserts all ten)", css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-source .sec-head{transition:none!important}}")
  && css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-xp #grid{transition:none!important}}")
  && css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-xp .card .body{transition:none!important}}")
  && css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-teletext .term ul{transition:none!important}}")
  && css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-teletext .foot-badges{transition:none!important}}")
  && rm.includes("body.t-gloss .era-xp .card .line")
  && rm.includes("body.t-gloss .era-news .screed .big,")
  && rm.includes(".tank-hint,")
  && rm.includes("body.t-gloss .era-xp .tabs{transition:none!important}")
  && rm.includes("body.t-gloss .era-fallout .pip-statusbar,"));

ok("work head note steps away on band hover (pass 1761; batch 89 queue item 3, the gap channel's priced remainder in census order; the xp sec-head's column-gap rests at 12px, probe89's simulation at 16px displaced the sec-note by exactly +4px and its row axis moved nothing in the same sim and closes no-effect; the side flat at 12px on probe89g's band series; new clock stated with column-gap; the head's batch-69 box-shadow and ground closures stand untouched)", css.includes(".era-xp:hover .sec-head{column-gap:14px}"));
ok("xp sec-head clock stated with column-gap (pass 1761)", css.includes(".era-xp .sec-head{transition:column-gap .18s ease}"));
ok("work head note steps further at the band press (pass 1762)", css.includes(".era-xp:active .sec-head{column-gap:16px}"));
ok("pass 1762 is stated after 1761's hover rung so the press wins the tie", css.indexOf(".era-xp:active .sec-head{column-gap") > css.indexOf(".era-xp:hover .sec-head{column-gap"));
ok("news head note steps away on band hover (pass 1763; the news sec-head's column-gap rests at 12px, probe89's simulation displaced the sec-note by exactly +4px, its row axis closing no-effect; the side flat at 12px on probe89g's band series; new clock stated with column-gap)", css.includes(".era-news:hover .sec-head{column-gap:14px}"));
ok("news sec-head clock stated with column-gap (pass 1763)", css.includes(".era-news .sec-head{transition:column-gap .18s ease}"));
ok("news head note steps further at the band press (pass 1764)", css.includes(".era-news:active .sec-head{column-gap:16px}"));
ok("pass 1764 is stated after 1763's hover rung so the press wins the tie", css.indexOf(".era-news:active .sec-head{column-gap") > css.indexOf(".era-news:hover .sec-head{column-gap"));
ok("study head note steps away on band hover (pass 1765; the medieval sec-head's column-gap rests at 12px, probe89's simulation displaced the sec-note by exactly +4px, its row axis closing no-effect; the side flat at 12px on probe89g's band series; new clock stated with column-gap)", css.includes(".era-medieval:hover .sec-head{column-gap:14px}"));
ok("medieval sec-head clock stated with column-gap (pass 1765)", css.includes(".era-medieval .sec-head{transition:column-gap .18s ease}"));
ok("study head note steps further at the band press (pass 1766)", css.includes(".era-medieval:active .sec-head{column-gap:16px}"));
ok("pass 1766 is stated after 1765's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .sec-head{column-gap") > css.indexOf(".era-medieval:hover .sec-head{column-gap"));
ok("fallout head note steps away on band hover (pass 1767; the fallout sec-head's column-gap rests at 12px, probe89's simulation displaced the sec-note by exactly +4px, its row axis closing no-effect; the side flat at 12px on probe89g's band series with the head outside the device; new clock stated with column-gap)", css.includes(".era-fallout:hover .sec-head{column-gap:14px}"));
ok("fallout sec-head clock stated with column-gap (pass 1767)", css.includes(".era-fallout .sec-head{transition:column-gap .18s ease}"));
ok("fallout head note steps further at the band press (pass 1768)", css.includes(".era-fallout:active .sec-head{column-gap:16px}"));
ok("pass 1768 is stated after 1767's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .sec-head{column-gap") > css.indexOf(".era-fallout:hover .sec-head{column-gap"));
ok("card frames' parts breathe apart on band hover (pass 1769; the card container's own row-gap rests at normal, probe89c's simulation at 4px displaced the first following in-flow item (the art link; the rubber stamp is absolutely positioned and not a flex item) by exactly +4px with the card growing +8px over its two in-flow gaps; the side flat at normal on probe89g's band series; clock restated with row-gap on the owning shape)", css.includes(".era-xp:hover .card:not(:hover){row-gap:2px}"));
ok("card clock restated with row-gap (pass 1769)", css.includes(".era-xp .card{transition:box-shadow .18s ease,border-color .18s ease,transform .18s ease,row-gap .18s ease}"));
ok("card frames' parts breathe further at the band press (pass 1770)", css.includes(".era-xp:active .card:not(:hover){row-gap:4px}"));
ok("pass 1770 is stated after 1769's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover){row-gap") > css.indexOf(".era-xp:hover .card:not(:hover){row-gap"));
ok("taskbar parts spread on band hover (pass 1771; the taskbar's column-gap rests at normal, probe89's simulation at 4px displaced the first following item (the task button) by exactly +4px while the end-anchored tray beyond it did not move; the side flat at normal on probe89g's band series; clock restated with column-gap on the owning shape)", css.includes(".era-xp:hover .xp-taskbar{column-gap:2px}"));
ok("taskbar clock restated with column-gap (pass 1771)", css.includes(".era-xp .xp-taskbar{transition:box-shadow .25s ease,transform .25s ease,column-gap .25s ease}"));
ok("taskbar parts spread further at the band press (pass 1772)", css.includes(".era-xp:active .xp-taskbar{column-gap:4px}"));
ok("pass 1772 is stated after 1771's hover rung so the press wins the tie", css.indexOf(".era-xp:active .xp-taskbar{column-gap") > css.indexOf(".era-xp:hover .xp-taskbar{column-gap"));
ok("Start flag panes spread on band hover (pass 1773; the flag's column-gap rests at 1.5px, probe89's simulation at 5.5px displaced the second pane by exactly +4px with the flag's box growing +4px inside the unmoved Start chip and its row axis absorbing the step at +2px and closing; the side flat at 1.5px on probe89g's band series; clock restated with column-gap on the owning shape)", css.includes(".era-xp:hover .xp-taskbar:not(:hover) .xp-start:not(:hover) .xp-flag{column-gap:3.5px}"));
ok("flag clock restated with column-gap (pass 1773)", css.includes(".era-xp .xp-start .xp-flag{transition:translate .18s ease,column-gap .18s ease}"));
ok("Start flag panes spread further at the band press (pass 1774)", css.includes(".era-xp:active .xp-taskbar:not(:hover) .xp-start:not(:hover):not(:active) .xp-flag{column-gap:5.5px}"));
ok("pass 1774 is stated after 1773's hover rung so the press wins the tie", css.indexOf(".era-xp:active .xp-taskbar:not(:hover) .xp-start:not(:hover):not(:active) .xp-flag{column-gap") > css.indexOf(".era-xp:hover .xp-taskbar:not(:hover) .xp-start:not(:hover) .xp-flag{column-gap"));
ok("machines values grow a point on band hover (pass 1775; the FONT-SIZE CHANNEL opens on probe89e/89f's enumerated census under the standing rule that a new channel opens only on an enumerated census, priced per leaf family at +1/+2px relative steps only when the rest+2 simulation grows the first-line glyph height by exactly the press step with line count unchanged and no container growth; the readout values' font-size rests at 15px, probe89f's simulation grew the glyph by exactly +2px with the readout's height unchanged, the side flat at 15px on probe89g's band series; clock restated with font-size on the owning shape; the value's batch-79 line-height closure names line-height only and stands untouched)", css.includes(".era-source:hover .readout .val{font-size:16px}"));
ok("readout value clock restated with font-size (pass 1775)", css.includes(".era-source .readout .val{transition:color .2s ease,text-shadow .2s ease,letter-spacing .18s ease,filter .2s ease,word-spacing .18s ease,font-size .18s ease}"));
ok("machines values grow further at the band press (pass 1776)", css.includes(".era-source:active .readout .val{font-size:17px}"));
ok("pass 1776 is stated after 1775's hover rung so the press wins the tie", css.indexOf(".era-source:active .readout .val{font-size") > css.indexOf(".era-source:hover .readout .val{font-size"));
ok("task button type grows a point on band hover (pass 1777; the xp task's font-size rests at 12px, probe89f's simulation grew the glyph by exactly +2px with line count unchanged and the taskbar's height unchanged; the side flat at 12px on probe89g's band series; clock restated with font-size on the winning :not(.pl-pressed) shape, pass 166's shape owning the computed clock in the unpressed state)", css.includes(".era-xp:hover .xp-task:not(:hover){font-size:13px}"));
ok("xp task clock restated with font-size (pass 1777)", css.includes(".era-xp .xp-task:not(.pl-pressed){transition:box-shadow .07s ease,filter .07s ease,text-shadow .07s ease,border-color .07s ease,word-spacing .07s ease,font-size .07s ease}"));
ok("task button type grows further at the band press (pass 1778)", css.includes(".era-xp:active .xp-task:not(:hover):not(:active){font-size:14px}"));
ok("pass 1778 is stated after 1777's hover rung so the press wins the tie", css.indexOf(".era-xp:active .xp-task:not(:hover):not(:active){font-size") > css.indexOf(".era-xp:hover .xp-task:not(:hover){font-size"));
ok("tank hint type grows a point on band hover (pass 1779; the hint's font-size rests at 12.5px, probe89f's simulation grew the glyph by exactly +2px with line count unchanged and the wrap's height unchanged, its shrink-to-fit box growing 2.5px on its bottom-anchored seat; the side flat at 12.5px on probe89g's band series with the wrap unhovered; clock restated with font-size on the hint's owning shape; batch 89 closes here — the gap channel's priced remainder is taken and the font-size channel opens three pairs in)", css.includes(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{font-size:13.5px}"));
ok("tank hint clock restated with font-size (pass 1779)", css.includes(".tank-hint{transition:background .3s ease,border-color .45s ease,color .3s ease,opacity .3s ease,letter-spacing .3s ease,filter .3s ease,box-shadow .3s ease,word-spacing .3s ease,text-indent .3s ease,padding-left .3s ease,padding-top .3s ease,padding-bottom .3s ease,padding-right .3s ease,margin-left .3s ease,margin-bottom .3s ease,font-size .3s ease}"));
ok("tank hint type grows further at the band press (pass 1780)", css.includes(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{font-size:14.5px}"));
ok("pass 1780 is stated after 1779's hover rung so the press wins the tie", css.indexOf(".era-aero:active .tank-wrap:not(:hover):not(:active) .tank-hint{font-size") > css.indexOf(".era-aero:hover .tank-wrap:not(:hover) .tank-hint{font-size"));
ok("batch-89 new clocks die under reduced motion (the four new sec-head clocks by standalone kill-list rules added this batch, checked on the full sheet since the harness rm slice opens on the main kill block; the card, taskbar, flag, readout value, xp task and tank hint clocks by standing entries; after89's RM section asserts all ten)", css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-xp .sec-head{transition:none!important}}")
  && css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-news .sec-head{transition:none!important}}")
  && css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-medieval .sec-head{transition:none!important}}")
  && css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-fallout .sec-head{transition:none!important}}")
  && css.includes("@media (prefers-reduced-motion:reduce){body.t-gloss .era-xp .xp-flag{transition:none!important}}")
  && rm.includes("body.t-gloss .era-xp .card,")
  && rm.includes("body.t-gloss .era-xp .xp-taskbar,")
  && rm.includes("body.t-gloss .era-source .readout .val,")
  && rm.includes(".tank-hint,"));

ok("machines note type grows a point on band hover (pass 1781; batch 90 queue item 3, the font-size channel's priced remainder in census order, the source sec-note carried first from batch 89's probe89f pricing; its font-size rests at 13px, the simulation grew the glyph by exactly +2px with line count unchanged and the sec-head's height unchanged; the side flat at 13px on probe90d's band series; clock restated with font-size on 18883's shape)", css.includes(".era-source:hover:not(:active) .sec-note{font-size:14px}"));
ok("source sec-note clock restated with font-size (pass 1781)", css.includes(".era-source .sec-note{transition:color .15s ease,text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,background-color .18s ease,word-spacing .18s ease,font-size .18s ease}"));
ok("machines note type grows further at the band press (pass 1782)", css.includes(".era-source:active .sec-note{font-size:15px}"));
ok("pass 1782 is stated after 1781's hover rung so the press wins the tie", css.indexOf(".era-source:active .sec-note{font-size") > css.indexOf(".era-source:hover:not(:active) .sec-note{font-size"));
ok("work note type grows a point on band hover (pass 1783; the xp sec-note's font-size rests at 13px, probe90's simulation grew the glyph by exactly +2px with line count unchanged and the sec-head's height unchanged, probe90c's family-wide read confirming head height +0 and wraps 1 to 1; the side flat at 13px on probe90d's band series; clock restated with font-size on 18808's shape)", css.includes(".era-xp:hover .sec-note{font-size:14px}"));
ok("xp sec-note clock restated with font-size (pass 1783)", css.includes(".era-xp .sec-note{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,background-color .18s ease,word-spacing .18s ease,font-size .18s ease}"));
ok("work note type grows further at the band press (pass 1784)", css.includes(".era-xp:active .sec-note{font-size:15px}"));
ok("pass 1784 is stated after 1783's hover rung so the press wins the tie", css.indexOf(".era-xp:active .sec-note{font-size") > css.indexOf(".era-xp:hover .sec-note{font-size"));
ok("notes note type grows a point on band hover (pass 1785; the news sec-note's font-size rests at 13px, probe90's simulation grew the glyph by exactly +2px, line count unchanged, sec-head height unchanged on probe90c's family-wide read; the side flat at 13px on probe90d's band series; clock restated with font-size on 18826's shape)", css.includes(".era-news:hover .sec-note{font-size:14px}"));
ok("news sec-note clock restated with font-size (pass 1785)", css.includes(".era-news .sec-note{transition:color .15s ease,letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,background-color .18s ease,word-spacing .18s ease,font-size .18s ease}"));
ok("notes note type grows further at the band press (pass 1786)", css.includes(".era-news:active .sec-note{font-size:15px}"));
ok("pass 1786 is stated after 1785's hover rung so the press wins the tie", css.indexOf(".era-news:active .sec-note{font-size") > css.indexOf(".era-news:hover .sec-note{font-size"));
ok("study note type grows a point on band hover (pass 1787; the medieval sec-note's font-size rests at 13px, probe90's simulation grew the glyph by exactly +2px, line count unchanged, sec-head height unchanged on probe90c's family-wide read; the side flat at 13px on probe90d's band series; clock restated with font-size on 18845's shape)", css.includes(".era-medieval:hover:not(:active) .sec-note{font-size:14px}"));
ok("medieval sec-note clock restated with font-size (pass 1787)", css.includes(".era-medieval .sec-note{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,color .18s ease,background-color .18s ease,word-spacing .18s ease,font-size .18s ease}"));
ok("study note type grows further at the band press (pass 1788)", css.includes(".era-medieval:active .sec-note{font-size:15px}"));
ok("pass 1788 is stated after 1787's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .sec-note{font-size") > css.indexOf(".era-medieval:hover:not(:active) .sec-note{font-size"));
ok("doors note type grows a point on band hover (pass 1789; the fallout sec-note's font-size rests at 13px, probe90's simulation grew the glyph by exactly +2px, line count unchanged, sec-head height unchanged on probe90c's family-wide read with the head outside the device; the side flat at 13px on probe90d's band series; clock restated with font-size on 18864's shape)", css.includes(".era-fallout:hover:not(:active) .sec-note{font-size:14px}"));
ok("fallout sec-note clock restated with font-size (pass 1789)", css.includes(".era-fallout .sec-note{transition:color .18s ease,text-shadow .2s ease,letter-spacing .2s ease,filter .2s ease,background-color .2s ease,word-spacing .2s ease,font-size .2s ease}"));
ok("doors note type grows further at the band press (pass 1790)", css.includes(".era-fallout:active .sec-note{font-size:15px}"));
ok("pass 1790 is stated after 1789's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .sec-note{font-size") > css.indexOf(".era-fallout:hover:not(:active) .sec-note{font-size"));
ok("machines names' type grows a point on band hover (pass 1791; the readout names' font-size rests at 12px, probe90's simulation grew the glyph by exactly +2px with line count unchanged and the readout's height unchanged on the instance read, the instance-scoped proof shape that priced the values at 1775/1776; the side flat at 12px on probe90d's band series; clock restated with font-size on 20441's shape; the name's batch-79 line-height pair stands untouched)", css.includes(".era-source:hover .readout .name{font-size:13px}"));
ok("readout name clock restated with font-size (pass 1791)", css.includes(".era-source .readout .row .name{transition:text-shadow .15s ease,letter-spacing .18s ease,filter .15s ease,word-spacing .18s ease,line-height .18s ease,font-size .18s ease}"));
ok("machines names' type grows further at the band press (pass 1792)", css.includes(".era-source:active .readout .name{font-size:14px}"));
ok("pass 1792 is stated after 1791's hover rung so the press wins the tie", css.indexOf(".era-source:active .readout .name{font-size") > css.indexOf(".era-source:hover .readout .name{font-size"));
ok("statusbar cells' type grows a point on band hover (pass 1793; the cells' font-size rests at 13px, probe90's simulation grew every cell's glyph by exactly +2px with line counts unchanged and probe90d re-proved fit at the press step on the batch-79 device proof shape, family-wide +2px with device scrollHeight equal to clientHeight and scroll width equal to client width, nothing clipped; the side flat at 13px on probe90d's band series; clock restated with font-size on the shared cell shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-sb-cell{font-size:14px}"));
ok("statusbar cell clock restated with font-size (pass 1793)", css.includes(".era-fallout .pip-sb-cell{transition:text-shadow .15s ease,letter-spacing .15s ease,filter .15s ease,box-shadow .15s ease,background-color .15s ease,border-color .15s ease,color .15s ease,border-left-color .15s ease,word-spacing .15s ease,font-size .15s ease}"));
ok("statusbar cells' type grows further at the band press (pass 1794)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-sb-cell{font-size:15px}"));
ok("pass 1794 is stated after 1793's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-sb-cell{font-size") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-sb-cell{font-size"));
ok("foot badges' type grows a point on band hover (pass 1795; the badges' font-size rests at 12px, probe90's simulation grew the glyph by exactly +2px with line count unchanged and no sibling displaced, the badges being the term's terminal row, the growth the badge's own line box at +3.1px through its auto-height seat on the tank hint's 1779 box-growth precedent read at its seat; the side flat at 12px on probe90d's band series; clock restated with font-size on 19706's shape)", css.includes(".era-teletext:hover .fbadge:not(:hover){font-size:13px}"));
ok("foot badge clock restated with font-size (pass 1795)", css.includes(".era-teletext .fbadge{transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease,letter-spacing .16s ease,text-shadow .16s ease,filter .16s ease,background-color .16s ease,color .16s ease,word-spacing .16s ease,font-size .16s ease}"));
ok("foot badges' type grows further at the band press (pass 1796)", css.includes(".era-teletext:active .fbadge:not(:hover):not(:active){font-size:14px}"));
ok("pass 1796 is stated after 1795's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .fbadge:not(:hover):not(:active){font-size") > css.indexOf(".era-teletext:hover .fbadge:not(:hover){font-size"));
ok("counter labels' type grows a point on band hover (pass 1797; the labels' font-size rests at 12px, probe90's simulation grew the glyph by exactly +2px with line count unchanged and no sibling displaced, the label its cell's terminal line, the growth the label's own line box at +1.1px through the strip's auto-height seat on probe90b's family-wide read; the side flat at 12px on probe90d's band series; clock restated with font-size on 19813's shape; the label's batch-71 filter kill names filter only and stands untouched)", css.includes(".era-brutal:hover .cell:not(:hover) span{font-size:13px}"));
ok("counter label clock restated with font-size (pass 1797)", css.includes(".era-brutal .cell span{transition:letter-spacing .25s ease,color .2s ease,text-shadow .2s ease,word-spacing .25s ease,font-size .25s ease}"));
ok("counter labels' type grows further at the band press (pass 1798)", css.includes(".era-brutal:active .cell:not(:hover) span{font-size:14px}"));
ok("pass 1798 is stated after 1797's hover rung so the press wins the tie", css.indexOf(".era-brutal:active .cell:not(:hover) span{font-size") > css.indexOf(".era-brutal:hover .cell:not(:hover) span{font-size"));
ok("log entry lines' type grows a point on band hover (pass 1799; the entry lines' font-size rests at 15px, probe90's simulation grew the glyph by exactly +2px with line count unchanged and the pip-log's height unchanged, probe90d re-proving fit at the press step on the batch-79 device proof shape that priced this family's leading at 1569/1570; the side flat at 15px on probe90d's band series, witnessed on the visible DATA pane; clock restated with font-size on 22331's shape)", css.includes(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){font-size:16px}"));
ok("log entry line clock restated with font-size (pass 1799)", css.includes(".era-fallout .pip-entry p{transition:color .15s ease,text-shadow .15s ease,filter .15s ease,letter-spacing .18s ease,word-spacing .18s ease,line-height .18s ease,text-indent .18s ease,padding-left .18s ease,padding-top .18s ease,padding-bottom .18s ease,margin-left .18s ease,margin-bottom .18s ease,font-size .18s ease}"));
ok("log entry lines' type grows further at the band press (pass 1800)", css.includes(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){font-size:17px}"));
ok("pass 1800 is stated after 1799's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .pip-device:not(:hover) .pip-entry:not(:hover):not(:active) p:not(.pip-entry-cta){font-size") > css.indexOf(".era-fallout:hover .pip-device:not(:hover) .pip-entry:not(:hover) p:not(.pip-entry-cta){font-size"));
ok("batch-90 touched clocks die under reduced motion (all ten targets already on the kill list: the five sec-notes, the readout name, the foot badge, the counter label and the log entry lines by main-block entries, the statusbar cells by their subclass entries; no new standalone rules needed this batch; after90's RM section asserts all ten on the exact elements)", rm.includes("body.t-gloss .era-source .sec-note,")
  && rm.includes("body.t-gloss .era-xp .sec-note")
  && rm.includes("body.t-gloss .era-news .sec-note,")
  && rm.includes("body.t-gloss .era-medieval .sec-note,")
  && rm.includes("body.t-gloss .era-fallout .sec-note")
  && rm.includes("body.t-gloss .era-source .readout .name")
  && rm.includes("body.t-gloss .era-teletext .fbadge,")
  && rm.includes("body.t-gloss .era-brutal .cell span,")
  && rm.includes("body.t-gloss .era-fallout .pip-entry p,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-name,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-count,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-clock,")
  && rm.includes("body.t-gloss .era-fallout .pip-sb-sel,"));

ok("card badges' corners round a point on band hover (pass 1801; batch 91 queue item 3, the enumeration itself first: probe91 names six never-priced channels with pricing rules stated before drafting, and the border-radius channel opens in census order; the badges' radius rests at 10px, probe91b's simulation stepped the computed radius by exactly +2px with rect, first-line glyph and scroll dims unchanged, the badge painting to its corners, the side flat at 10px on probe91f's band series; clock restated with border-radius)", css.includes(".era-xp:hover .card:not(:hover) .badge{border-radius:11px}"));
ok("card badge clock restated with border-radius (pass 1801)", css.includes(".era-xp .card .badge{transition:transform .18s ease,box-shadow .18s ease,color .18s ease,letter-spacing .18s ease,text-shadow .18s ease,background-color .18s ease,border-color .18s ease,filter .18s ease,word-spacing .18s ease,border-radius .18s ease}"));
ok("card badges' corners round further at the band press (pass 1802)", css.includes(".era-xp:active .card:not(:hover) .badge{border-radius:12px}"));
ok("pass 1802 is stated after 1801's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover) .badge{border-radius") > css.indexOf(".era-xp:hover .card:not(:hover) .badge{border-radius"));
ok("foot badges' corners round a point on band hover (pass 1803; the foot badges' radius rests at 6px, probe91b's simulation stepped it by exactly +2px with rect, glyph and scroll dims unchanged; the side flat at 6px on probe91f's band series; clock restated with border-radius)", css.includes(".era-teletext:hover .fbadge:not(:hover){border-radius:7px}"));
ok("foot badge clock restated with border-radius (pass 1803)", css.includes(".era-teletext .fbadge{transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease,letter-spacing .16s ease,text-shadow .16s ease,filter .16s ease,background-color .16s ease,color .16s ease,word-spacing .16s ease,font-size .16s ease,border-radius .16s ease}"));
ok("foot badges' corners round further at the band press (pass 1804)", css.includes(".era-teletext:active .fbadge:not(:hover):not(:active){border-radius:8px}"));
ok("pass 1804 is stated after 1803's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .fbadge:not(:hover):not(:active){border-radius") > css.indexOf(".era-teletext:hover .fbadge:not(:hover){border-radius"));
ok("task button's corners round a point on band hover (pass 1805; the xp task's radius rests at 3px, probe91b's simulation stepped it by exactly +2px with rect, glyph and scroll dims unchanged on its overflow-hidden seat; the side flat at 3px on probe91f's band series; clock restated with border-radius on the winning :not(.pl-pressed) shape, pass 166's shape owning the computed clock in the unpressed state)", css.includes(".era-xp:hover .xp-task:not(:hover){border-radius:4px}"));
ok("xp task clock restated with border-radius on the winning shape (pass 1805)", css.includes(".era-xp .xp-task:not(.pl-pressed){transition:box-shadow .07s ease,filter .07s ease,text-shadow .07s ease,border-color .07s ease,word-spacing .07s ease,font-size .07s ease,border-radius .07s ease}"));
ok("task button's corners round further at the band press (pass 1806)", css.includes(".era-xp:active .xp-task:not(:hover):not(:active){border-radius:5px}"));
ok("pass 1806 is stated after 1805's hover rung so the press wins the tie", css.indexOf(".era-xp:active .xp-task:not(:hover):not(:active){border-radius") > css.indexOf(".era-xp:hover .xp-task:not(:hover){border-radius"));
ok("machines title's corners round a point on band hover (pass 1807; the source sec-title's radius rests at 4px, probe91b's simulation stepped it by exactly +2px with rect, glyph and scroll dims unchanged, the title painting to its corners; the side flat at 4px on probe91f's band series; clock restated with border-radius)", css.includes(".era-source:hover .sec-title{border-radius:5px}"));
ok("source sec-title clock restated with border-radius (pass 1807)", css.includes(".era-source .sec-title{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,background-color .18s ease,border-color .18s ease,border-radius .18s ease}"));
ok("machines title's corners round further at the band press (pass 1808)", css.includes(".era-source:active .sec-title{border-radius:6px}"));
ok("pass 1808 is stated after 1807's hover rung so the press wins the tie", css.indexOf(".era-source:active .sec-title{border-radius") > css.indexOf(".era-source:hover .sec-title{border-radius"));
ok("readout's corners round a point on band hover (pass 1809; the readout's radius rests at 12px, probe91b's simulation stepped it by exactly +2px with rect, glyph and scroll dims unchanged; the side flat at 12px on probe91f's band series; clock restated with border-radius)", css.includes(".era-source:hover .readout{border-radius:13px}"));
ok("readout clock restated with border-radius (pass 1809)", css.includes(".era-source .readout{transition:box-shadow .3s ease,background-color .3s ease,border-color .3s ease,background-size .3s ease,transform .3s ease,border-radius .3s ease}"));
ok("readout's corners round further at the band press (pass 1810)", css.includes(".era-source:active .readout{border-radius:14px}"));
ok("pass 1810 is stated after 1809's hover rung so the press wins the tie", css.indexOf(".era-source:active .readout{border-radius") > css.indexOf(".era-source:hover .readout{border-radius"));
ok("work title's corners round a point on band hover (pass 1811; the xp sec-title's radius rests at 8px 8px 6px 6px, probe91b's simulation stepped every corner by exactly +2px with rect, glyph and scroll dims unchanged; the side flat at rest on probe91f's band series; clock restated with border-radius)", css.includes(".era-xp:hover .sec-title{border-radius:9px 9px 7px 7px}"));
ok("xp sec-title clock restated with border-radius (pass 1811)", css.includes(".era-xp .sec-title{transition:letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,box-shadow .18s ease,border-color .18s ease,border-radius .18s ease}"));
ok("work title's corners round further at the band press (pass 1812)", css.includes(".era-xp:active .sec-title{border-radius:10px 10px 8px 8px}"));
ok("pass 1812 is stated after 1811's hover rung so the press wins the tie", css.indexOf(".era-xp:active .sec-title{border-radius") > css.indexOf(".era-xp:hover .sec-title{border-radius"));
ok("study title's corners round a point on band hover (pass 1813; the medieval sec-title's radius rests at 2px, probe91b's simulation stepped it by exactly +2px with rect, glyph and scroll dims unchanged; the side flat at 2px on probe91f's band series; clock restated with border-radius)", css.includes(".era-medieval:hover .sec-title{border-radius:3px}"));
ok("medieval sec-title clock restated with border-radius (pass 1813)", css.includes(".era-medieval .sec-title{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,box-shadow .18s ease,background-color .18s ease,color .18s ease,border-color .18s ease,border-radius .18s ease}"));
ok("study title's corners round further at the band press (pass 1814)", css.includes(".era-medieval:active .sec-title{border-radius:4px}"));
ok("pass 1814 is stated after 1813's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .sec-title{border-radius") > css.indexOf(".era-medieval:hover .sec-title{border-radius"));
ok("doors title's corners round a point on band hover (pass 1815; the fallout sec-title's radius rests at 16px, probe91b's simulation stepped it by exactly +2px with rect, glyph and scroll dims unchanged, the head read outside the device; the side flat at 16px on probe91f's band series; clock restated with border-radius, the .22s letter-spacing carried as stated)", css.includes(".era-fallout:hover .sec-title{border-radius:17px}"));
ok("fallout sec-title clock restated with border-radius (pass 1815)", css.includes(".era-fallout .sec-title{transition:text-shadow .2s ease,letter-spacing .22s ease,filter .2s ease,box-shadow .2s ease,border-color .2s ease,border-radius .2s ease}"));
ok("doors title's corners round further at the band press (pass 1816)", css.includes(".era-fallout:active .sec-title{border-radius:18px}"));
ok("pass 1816 is stated after 1815's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .sec-title{border-radius") > css.indexOf(".era-fallout:hover .sec-title{border-radius"));
ok("screed's corners round a point on band hover (pass 1817; the screed's radius rests at 12px, probe91c's pinned-rect simulation stepped it by exactly +2px with the rect identical across both reads and glyph and scroll dims unchanged; the side flat at 12px on probe91f's band series; clock restated with border-radius)", css.includes(".era-news:hover .screed{border-radius:13px}"));
ok("screed clock restated with border-radius (pass 1817)", css.includes(".era-news .screed{transition:box-shadow .2s ease,transform .2s ease,border-color .2s ease,background-color .2s ease,border-radius .2s ease}"));
ok("screed's corners round further at the band press (pass 1818)", css.includes(".era-news:active .screed{border-radius:14px}"));
ok("pass 1818 is stated after 1817's hover rung so the press wins the tie", css.indexOf(".era-news:active .screed{border-radius") > css.indexOf(".era-news:hover .screed{border-radius"));
ok("counter strip's corners round a point on band hover (pass 1819; the strip's radius rests at 12px, probe91b's simulation stepped it by exactly +2px with rect, glyph and scroll dims unchanged on its overflow-hidden seat; the side flat at 12px on probe91f's band series; clock restated with border-radius; batch 91 closes here — the border-radius channel opened on the batch's enumeration, ten pairs taken and three priced and carried, the text-decoration, background-position, outline-offset and font-style channels closed at census or on their sims, vertical-align pricing one carried pair)", css.includes(".era-brutal:hover .counter-strip{border-radius:13px}"));
ok("counter strip clock restated with border-radius (pass 1819)", css.includes(".era-brutal .counter-strip{transition:box-shadow .25s ease,background-color .25s ease,border-color .25s ease,transform .25s ease,border-radius .25s ease}"));
ok("counter strip's corners round further at the band press (pass 1820)", css.includes(".era-brutal:active .counter-strip{border-radius:14px}"));
ok("pass 1820 is stated after 1819's hover rung so the press wins the tie", css.indexOf(".era-brutal:active .counter-strip{border-radius") > css.indexOf(".era-brutal:hover .counter-strip{border-radius"));
ok("batch-91 enumeration kills stand as negative checks (no radius pair on the capped or closed seats: the qv button's cap, the medieval btn-yellow's cap, the tank hint's pill cap, the xp start flag's flush edge, the doors .no bar's closed territory)", !css.includes(".qv{border-radius") && !css.includes(".btn-yellow{border-radius") && !css.includes(".tank-hint{border-radius") && !css.includes(".xp-start{border-radius") && !css.includes(".door .no{border-radius"));
ok("batch-91 touched clocks die under reduced motion (all ten targets already on the kill list by main-block entries; no new standalone rules needed this batch; after91's RM section asserts all ten on the exact elements)", rm.includes("body.t-gloss .era-xp .card .badge")
  && rm.includes("body.t-gloss .era-teletext .fbadge,")
  && rm.includes("body.t-gloss .era-xp .xp-task{transition:none!important}")
  && rm.includes("body.t-gloss .era-source .sec-title,")
  && rm.includes("body.t-gloss .era-xp .sec-title,")
  && rm.includes("body.t-gloss .era-medieval .sec-title,")
  && rm.includes("body.t-gloss .era-fallout .sec-title,")
  && rm.includes("body.t-gloss .era-source .readout,")
  && rm.includes("body.t-gloss .era-news .screed,")
  && rm.includes("body.t-gloss .era-brutal .counter-strip,"));

ok("terminal's corners round a point on band hover (pass 1821; batch 92 queue item 3, the border-radius channel's priced remainder in census order; the term's radius rests at 12px, probe91b's simulation stepped it by exactly +2px with rect, glyph and scroll dims unchanged, the side flat at 12px through rest, band hover and band press on probe92's series (the probe91f series owed for the carried three); clock restated with border-radius)", css.includes(".era-teletext:hover .term{border-radius:13px}"));
ok("term clock restated with border-radius (pass 1821)", css.includes(".era-teletext .term{transition:box-shadow .2s ease,border-color .2s ease,background-color .2s ease,transform .2s ease,border-radius .2s ease}"));
ok("terminal's corners round further at the band press (pass 1822)", css.includes(".era-teletext:active .term{border-radius:14px}"));
ok("pass 1822 is stated after 1821's hover rung so the press wins the tie", css.indexOf(".era-teletext:active .term{border-radius") > css.indexOf(".era-teletext:hover .term{border-radius"));
ok("window's corners round a point on band hover (pass 1823; the xp card's radius rests at 8px 8px 4px 4px under a base !important lock, so the steps carry !important at higher specificity per the standing base-lock rule; probe91b's simulation stepped every corner by exactly +2px with rect, glyph and scroll dims unchanged, the side flat at rest on probe92's series; clock restated with border-radius)", css.includes(".era-xp:hover .card{border-radius:9px 9px 5px 5px!important}"));
ok("xp card clock restated with border-radius (pass 1823)", css.includes(".era-xp .card{transition:box-shadow .18s ease,border-color .18s ease,transform .18s ease,row-gap .18s ease,border-radius .18s ease}"));
ok("window's corners round further at the band press (pass 1824)", css.includes(".era-xp:active .card{border-radius:10px 10px 6px 6px!important}"));
ok("pass 1824 is stated after 1823's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card{border-radius") > css.indexOf(".era-xp:hover .card{border-radius"));
ok("scrap's corners round a point on band hover (pass 1825; the medieval scrap's radius rests at 2px under a base !important lock, steps carry !important at higher specificity; probe91b's simulation stepped it by exactly +2px with rect, glyph and scroll dims unchanged, the side flat at 2px on probe92's series; clock restated with border-radius)", css.includes(".era-medieval:hover .scrap:not(:hover){border-radius:3px!important}"));
ok("scrap clock restated with border-radius (pass 1825)", css.includes(".era-medieval .scrap{transition:transform .3s ease,box-shadow .3s ease,filter .3s ease,border-color .3s ease,background-color .3s ease,border-radius .3s ease}"));
ok("scrap's corners round further at the band press (pass 1826)", css.includes(".era-medieval:active .scrap:not(:hover):not(:active){border-radius:4px!important}"));
ok("pass 1826 is stated after 1825's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .scrap:not(:hover):not(:active){border-radius") > css.indexOf(".era-medieval:hover .scrap:not(:hover){border-radius"));
ok("filter tabs' corners round a point on band hover (pass 1827; the batch-91 HOLD settles on probe92's mechanism evidence: chosen and unchosen tabs carry the identical computed clock union and identical 3px radius at rest and after a state flip, so ownership is the single shared shape, not state-split; probe91b's simulation stepped the computed radius by exactly +2px, the side flat at 3px on probe92b's series, cap headroom wide; clock restated with border-radius on the winning .tabs .tab shape)", css.includes(".era-xp:hover .tab{border-radius:4px}"));
ok("xp tab clock restated with border-radius on the winning shape (pass 1827)", css.includes(".era-xp .tabs .tab{transition:transform .15s ease,filter .15s ease,box-shadow .15s ease,letter-spacing .15s ease,border-color .15s ease,text-shadow .15s ease,border-radius .15s ease}"));
ok("filter tabs' corners round further at the band press (pass 1828)", css.includes(".era-xp:active .tab{border-radius:5px}"));
ok("pass 1828 is stated after 1827's hover rung so the press wins the tie", css.indexOf(".era-xp:active .tab{border-radius") > css.indexOf(".era-xp:hover .tab{border-radius"));
ok("card art pans up a step on band hover (pass 1829; batch 92's enumeration opens the object-position channel on probe92's census, pricing rule stated in the log before drafting; the xp card art imgs are its only unfenced seat, cover at 50% 50%, the 50% 30% imgs being the hero's behind the fence; probe92c's sim stepped to 50% 30% with img, frame and card boxes unchanged in size and 96.7% of the pinned art-frame clip repainting; clock restated with object-position on pass 8's owning shape)", css.includes(".era-xp:hover .card:not(:hover):not(:focus-within) a.art img{object-position:50% 40%}"));
ok("card art img clock restated with object-position (pass 1829)", css.includes(".era-xp .card a.art img{transition:transform .6s cubic-bezier(.2,.7,.3,1),filter .6s ease,object-position .6s ease}"));
ok("card art pans further at the band press (pass 1830)", css.includes(".era-xp:active .card:not(:hover):not(:focus-within) a.art img{object-position:50% 30%}"));
ok("pass 1830 is stated after 1829's hover rung so the press wins the tie", css.indexOf(".era-xp:active .card:not(:hover):not(:focus-within) a.art img{object-position") > css.indexOf(".era-xp:hover .card:not(:hover):not(:focus-within) a.art img{object-position"));
ok("batch-92 vertical-align closure stands as a negative check (no vertical-align pair on the counter labels: probe92's parent-displacement read moved their cells and strip, failing the carried pair's own pricing precondition)", !/\.cell[^{]*span\{[^}]*vertical-align/.test(css) && !css.includes(".era-brutal:hover .cell span{vertical-align") && !css.includes(".era-brutal:active .cell span{vertical-align"));
ok("batch-92 text-decoration HOLD stands unforced (no underline offset/thickness pair drafted on the teletext term links; the auto rest re-verified in probe92, the HOLD carries; the check is scoped to the term links because pass 384's card-title underline legitimately carries both properties on its own-state shape)", !/\.era-teletext[^{]*\{[^}]*text-underline-offset/.test(css) && !/\.era-teletext[^{]*\{[^}]*text-decoration-thickness/.test(css));
ok("batch-92 enumeration closures stand as negative checks, re-scoped batch 93 (no text-transform or font-stretch pair drafted; the independent rotate channel was CARRIED unpriced, not killed, so batch 93's taking it at 1831-1840 on probe93's audit narrows this absence assertion intent-preservingly: rotate declarations exist ONLY as the five sec-title pairs, and scale stays absent from the pair system)", !css.includes("text-transform:") && !css.includes("font-stretch:") && (css.match(/\{rotate:/g) || []).length === 10 && !css.includes(":hover{scale:") && !css.includes(":active{scale:"));
ok("batch-92 touched clocks die under reduced motion (all five targets already on the kill list: the term by its standalone rule, the card, scrap, tab and art img by main-block entries; no new standalone rules needed this batch; after92's RM section asserts all five on the exact elements)", rm.includes("body.t-gloss .era-teletext .term{transition:none!important}")
  && rm.includes("body.t-gloss .era-xp .card,body.t-gloss .era-xp .card a.art img,")
  && rm.includes("body.t-gloss .era-medieval .scrap,")
  && rm.includes("body.t-gloss .era-xp .tab,"));

ok("machines title tilts a degree on band hover (pass 1831; batch 93 queue item 3, the independent rotate channel opened on probe93's double-move audit: every band's descendants snapshotted at rest, hover and press, and the five sec-titles are the audit's only non-mover leaf family; probe93b's sim stepped the rotate to exactly -2deg with layout box, sec-note and sec-head neighbours pixel-unchanged and the visual bbox travelling; the independent property composes without touching the owned transform/translate channels; clock restated with rotate)", css.includes(".era-source:hover .sec-title{rotate:-1deg}"));
ok("source title clock restated with rotate (pass 1831)", css.includes(".era-source .sec-title{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,background-color .18s ease,border-color .18s ease,border-radius .18s ease,rotate .18s ease}"));
ok("machines title tilts further at the band press (pass 1832)", css.includes(".era-source:active .sec-title{rotate:-2deg}"));
ok("pass 1832 is stated after 1831's hover rung so the press wins the tie", css.indexOf(".era-source:active .sec-title{rotate") > css.indexOf(".era-source:hover .sec-title{rotate"));
ok("work title tilts a degree on band hover (pass 1833; probe93b's sim on the xp title: computed exactly -2deg, layout box, neighbours and scroll dims unchanged, visual bbox travelling; clock restated with rotate)", css.includes(".era-xp:hover .sec-title{rotate:-1deg}"));
ok("xp title clock restated with rotate (pass 1833)", css.includes(".era-xp .sec-title{transition:letter-spacing .18s ease,text-shadow .18s ease,filter .18s ease,box-shadow .18s ease,border-color .18s ease,border-radius .18s ease,rotate .18s ease}"));
ok("work title tilts further at the band press (pass 1834)", css.includes(".era-xp:active .sec-title{rotate:-2deg}"));
ok("pass 1834 is stated after 1833's hover rung so the press wins the tie", css.indexOf(".era-xp:active .sec-title{rotate") > css.indexOf(".era-xp:hover .sec-title{rotate"));
ok("field-notes title tilts a degree on band hover (pass 1835; probe93b's sim on the news title priced as the xp title's; clock restated with rotate on the 14178 union)", css.includes(".era-news:hover .sec-title{rotate:-1deg}"));
ok("news title clock restated with rotate (pass 1835)", css.includes(".era-news .sec-title{transition:color .18s ease,letter-spacing .2s ease,text-shadow .18s ease,filter .18s ease,background-color .18s ease,rotate .18s ease}"));
ok("field-notes title tilts further at the band press (pass 1836)", css.includes(".era-news:active .sec-title{rotate:-2deg}"));
ok("pass 1836 is stated after 1835's hover rung so the press wins the tie", css.indexOf(".era-news:active .sec-title{rotate") > css.indexOf(".era-news:hover .sec-title{rotate"));
ok("study title tilts a degree on band hover (pass 1837; probe93b's sim on the medieval title priced as the xp title's; its alive-flick animation owns opacity only, so the independent rotate composes clear of it; clock restated with rotate)", css.includes(".era-medieval:hover .sec-title{rotate:-1deg}"));
ok("medieval title clock restated with rotate (pass 1837)", css.includes(".era-medieval .sec-title{transition:text-shadow .18s ease,letter-spacing .18s ease,filter .18s ease,box-shadow .18s ease,background-color .18s ease,color .18s ease,border-color .18s ease,border-radius .18s ease,rotate .18s ease}"));
ok("study title tilts further at the band press (pass 1838)", css.includes(".era-medieval:active .sec-title{rotate:-2deg}"));
ok("pass 1838 is stated after 1837's hover rung so the press wins the tie", css.indexOf(".era-medieval:active .sec-title{rotate") > css.indexOf(".era-medieval:hover .sec-title{rotate"));
ok("doors title tilts a degree on band hover (pass 1839; probe93b's sim on the fallout title priced as the xp title's; its alive-crt animation owns opacity only; clock restated with rotate at the title clock's own .2s; with this pair the independent rotate channel is EXHAUSTED, every audited leaf taken or closed)", css.includes(".era-fallout:hover .sec-title{rotate:-1deg}"));
ok("fallout title clock restated with rotate (pass 1839)", css.includes(".era-fallout .sec-title{transition:text-shadow .2s ease,letter-spacing .22s ease,filter .2s ease,box-shadow .2s ease,border-color .2s ease,border-radius .2s ease,rotate .2s ease}"));
ok("doors title tilts further at the band press (pass 1840)", css.includes(".era-fallout:active .sec-title{rotate:-2deg}"));
ok("pass 1840 is stated after 1839's hover rung so the press wins the tie", css.indexOf(".era-fallout:active .sec-title{rotate") > css.indexOf(".era-fallout:hover .sec-title{rotate"));
ok("batch-93 scale channel closes on the double-move audit as a negative check (no independent scale pair drafted on any band shape: its only census seat, the xp card (batch-92 census read scale 1; probe93c refined it to the pl-open refilter animation's transient fill, the static rest being none), is owned by the card's transform pair and that animation family, and the audit's only non-mover leaves take rotate on the same band shapes, so a scale pair would compose into a double-move; the check is scoped to band pair shapes because the pl-cardpulse and pl-open entry keyframes legitimately carry scale inside their animations)", !css.includes(":hover{scale:") && !css.includes(":active{scale:") && !css.includes(".sec-title{scale:") && !css.includes(".card{scale:"));
ok("batch-93 teletext text-decoration HOLD stands unforced (no underline offset/thickness pair on the teletext term links; probe93 re-verified the auto/auto rest, the HOLD carries to batch 94 with its owed mechanism named)", !/\.era-teletext[^{]*\{[^}]*text-underline-offset/.test(css) && !/\.era-teletext[^{]*\{[^}]*text-decoration-thickness/.test(css));
ok("batch-93 touched clocks die under reduced motion (all five sec-titles already on the kill list by main-block entries; no new standalone rules needed this batch; after93's RM section asserts all five on the exact elements)", rm.includes("body.t-gloss .era-source .sec-title,")
  && rm.includes("body.t-gloss .era-xp .sec-title,")
  && rm.includes("body.t-gloss .era-medieval .sec-title,")
  && rm.includes("body.t-gloss .era-fallout .sec-title,")
  && rm.includes("body.t-gloss .era-news .sec-title,"));

ok("batch-94 fresh census: the position-offsets channel closes at census (probe94 enumerated all 32 visible absolute/fixed seats: hero-fenced android-hero layers and hero imgs, animation-owned seats (ah-vig pl-vig, ah-scroll p3-bob family, rubber stamps w2-bob), tank device geometry (tank-frame/rivets/glass/hint full-bleed layers), the doors .no bars under the sheen closure, kit progress chrome, and the item-4 fixed chrome (census-only, no band seat); the majority are stretch-anchored on both opposing offsets, so an offset step resizes rather than moves; no band pair shape in polish-loop.css sets an offset property)", !/:hover\{[^}]*\b(top|right|bottom|left):/.test(css) && !/:active\{[^}]*\b(top|right|bottom|left):/.test(css));
ok("batch-94 fresh census: the backdrop-filter channel closes at census (exactly three non-none rests page-wide, probe94/after94: the kit-top header blur(8px) (shared chrome, no band seat), the tank-hint blur(3px) (tank family, animation-owned pl-hintshimmer), the p3-orbit blur(3px) (item-4 fixed chrome, census-only); the only backdrop-filter declarations in polish-loop.css remain the tank-hint's structural pair on its own rule)", (css.match(/backdrop-filter/g) || []).length === 2 && !/:hover\{[^}]*backdrop-filter/.test(css) && !/:active\{[^}]*backdrop-filter/.test(css));
ok("batch-94 fresh census: the transform-origin channel closes on the interference mechanism (probe94 enumerated 67 origin-carrying elements; every one carries an owned transform or animation (entry pl-rise/p3-bandin, w2-bob stamps, cards, the marquee track); origin has no visual effect except through a transform, so a step re-shapes an owned channel's path (double-move family); the only transform-origin declarations remain the two structural ones)", (css.match(/transform-origin/g) || []).length === 2 && css.includes("transform-origin:0 50%"));
ok("batch-94 fresh census: the form-tint channel closes at census (zero input/select/textarea elements on the home page, probe94/after94 zero-instance read; no accent-color or caret-color declaration exists or is drafted)", !css.includes("accent-color") && !css.includes("caret-color"));
ok("batch-94 fresh census: the text-align channel closes at census as categorical (visible-leaf rests are keywords only: start 273, center 31, left 11 in probe94's count; no numeric step exists, the font-style mechanism; no text-align declaration is drafted)", !css.includes("text-align"));
ok("batch-94 fresh census: the svg-paint channel closes at census (exactly one visible svg on the page: the p3-orbit spinner, animation-owned by p3-spin and item-4 chrome census-only; its fills are its identity paint; no fill/stroke pair is drafted in polish-loop.css)", !css.includes("fill:") && !css.includes("stroke:"));
ok("batch-94 fresh census: the outline channel closes at census (zero visible elements carry a non-none outline at rest, probe94/after94; the family's only seats are focus-state outlines, which fail visible-by-default on the outline-offset closure's mechanism; no outline-width declaration exists in polish-loop.css or is drafted)", !css.includes("outline-width"));
ok("batch-94 fresh census: the box-size (width/height) channel closes on probe94b's sims (six injection sims at +2px on the three seat classes: the first-line Range rect is identical in all six (no glyph moves and no paint changes on groundless leaves, the no-effect read); the sec-title width step displaces the sec-note +2px in its flex row and the xp tab width step displaces its sibling +2px while shrinking it 37.33px (flex redistribution), both displacement kills; the remaining seats (img/canvas/video/svg leaves, device geometry) are geometry-closed or hero-fenced; no band pair shape sets width or height)", !/:hover\{[^}]*(width|height):/.test(css) && !/:active\{[^}]*(width|height):/.test(css));
ok("batch-94 teletext text-decoration HOLD carries unforced, deepened (probe94 section E: all five teletext links rest offset/thickness auto; an injected absolute 3px/2px step moves NO geometry witness the program owns (link rect, li rect, sibling rect and first-line Range rect all byte-identical), so a relative step against an auto rest is both undefined and unverifiable by the program's proof methods; the HOLD is not a kill and no pair is drafted on the teletext links; the pre-existing xp card h3 underline rule at pass ~384 is a different family and stands untouched)", !/\.era-teletext[^{]*\{[^}]*text-underline-offset/.test(css) && !/\.era-teletext[^{]*\{[^}]*text-decoration-thickness/.test(css) && css.includes("body.t-gloss .era-xp .card:focus-within h3 a"));
ok("batch-95 enumeration: the ::marker / list-style channel closes at census (probe95/after95: five visible list-items page-wide, all in the teletext term, and every one rests list-style-type none, so no marker glyph paints anywhere on the page; a marker step has no seat; zero ::marker rules exist in any loaded sheet and none is drafted)", !css.includes("::marker") && !css.includes("list-style"));
ok("batch-95 enumeration: the ::selection channel is TAKEN, not new (passes 1 and 40 own it: sixteen ::selection rules stand across the loaded sheets, the per-band pairs included; batch 95 re-verifies and drafts nothing on it)", (css.match(/::selection/g) || []).length >= 9);
ok("batch-95 enumeration: the scrollbar channel is TAKEN, not new (pass 2 owns it: the webkit scrollbar pair and the root scrollbar-color stand in polish-loop.css; five scrollbar rules across the loaded sheets; batch 95 drafts nothing on it)", css.includes("scrollbar-color") && css.includes("::-webkit-scrollbar"));
ok("batch-95 enumeration: the ::placeholder channel closes at census, zero-instance (two ::placeholder rules exist in shared sheets but the home page carries zero input/textarea elements at rest, probe95/after95, the batch-94 form-tint zero-instance read; the command-palette input is not in the rest DOM; no seat exists and no placeholder rule is drafted in polish-loop.css)", !css.includes("::placeholder"));
ok("batch-95 enumeration: the ::first-line channel closes at census (zero ::first-line rules in any loaded sheet, probe95; the first line's geometry is the first-line Range witness the per-seat text channels already exhausted seat by seat, and its one styled pseudo neighbour, ::first-letter, is taken by the pass-13 drop cap and the fourteen first-letter rules standing in the sheets; no first-line rule is drafted)", !css.includes("::first-line"));
ok("batch-95 enumeration: the mix-blend-mode channel closes at census as categorical with its only seat taken (probe95: exactly one non-normal rest page-wide, screen, on the pass-owned caustic/light pool family; the property's rests are keywords only, the font-style mechanism; the only mix-blend declarations in polish-loop.css remain the three structural screen ones of passes 18/47/100)", (css.match(/mix-blend-mode/g) || []).length === 3);
ok("batch-95 enumeration: the text-overflow channel closes on the no-paint read (probe95/after95: twelve ellipsis seats exist, the xp-name spans and the xp-task, and zero of them actually clip (scrollWidth never exceeds clientWidth), so the ellipsis glyph the channel would step never renders; no text-overflow declaration exists or is drafted)", !css.includes("text-overflow"));
ok("batch-95 enumeration: the wrap channels (overflow-wrap / word-break / hyphens) close at census as categorical (probe95: every visible element rests overflow-wrap normal, word-break normal, hyphens manual; the values are keywords, and any step that changed wrapping would re-wrap text, the box-size displacement mechanism; none is drafted)", !css.includes("overflow-wrap") && !css.includes("word-break") && !css.includes("hyphens"));
ok("batch-95 enumeration: the font-feature channel (font-feature-settings / font-kerning) closes at census as categorical (probe95: every visible element rests font-feature-settings normal and font-kerning auto; feature toggles are per-feature on/off states with no graded rung, and a glyph-shape change is readable by no geometry witness the program owns, the Range-width probe being retired; none is drafted)", !css.includes("font-feature") && !css.includes("font-kerning"));
ok("batch-95 enumeration: the columns channel (column-count / column-gap) closes at census (probe95/after95: exactly two column-count seats page-wide, the screed's two-column body and the readout's report line, the second pass-45-owned; column-count is categorical and a column-gap step on the screed resizes and re-wraps both columns, the box-size mechanism; no column-count declaration exists or is drafted, and the column-gap declarations standing in polish-loop.css are the gap channel's exhausted pairs, a different channel)", !css.includes("column-count"));
ok("batch-95 enumeration: the object-fit channel closes at census as categorical (probe95: rests are fill on 495 visible elements and cover on nine, the cover seats being the xp card art frames whose art channel is taken by pass 8 and the hero-fenced imgs; keywords only, no graded rung; no object-fit declaration exists or is drafted)", !css.includes("object-fit"));
ok("batch-95 enumeration: the aspect-ratio channel closes as the box-size mechanism restated (probe95: the non-auto rests are the bg/tank canvases (device geometry), the xp art frames at 4/3 (card geometry) and intrinsic img ratios (hero-fenced and card art); a ratio step is a width/height step, closed batch 94 on the sims; no aspect-ratio declaration exists or is drafted)", !css.includes("aspect-ratio"));
ok("batch-95 enumeration: the will-change channel closes on the no-effect mechanism (probe95: six non-auto rests page-wide, the kit marquee track (animation-owned, w2-marquee) and five transform-carrying seats whose transform channels are owned or exhausted; will-change is a browser hint with no paint or geometry effect of its own, so there is nothing for a designer's eye to catch; no will-change declaration exists in polish-loop.css or is drafted)", !css.includes("will-change"));
ok("batch-95 enumeration: the tab-size channel closes at census, zero-instance (probe95: zero pre elements on the page and every visible element rests tab-size 8 under white-space normal, where tab characters collapse; no seat renders a tab; no tab-size declaration exists or is drafted)", !css.includes("tab-size"));
ok("batch-95 enumeration: the cursor property channel closes at census as categorical (probe95: visible rests are pointer on 120 elements, auto on 381, default on 3; keywords only, no graded rung, the font-style mechanism; the log's earlier cursor mentions are the text-caret idiom, a different surface; no cursor declaration exists in polish-loop.css or is drafted)", !css.includes("cursor:"));
ok("batch-95 enumeration: the text-decoration colour/style sub-channels open nothing new (probe95/after95 re-run batch 91's seat census exactly: twelve rest underline seats in the same three families, the doors links x3 in doors territory (batch-91 channel closure), the a.art links x4 a phantom (no text, no underline paints), the teletext links x5 under the HOLD; no fourth family exists and no text-decoration-color declaration is drafted)", !css.includes("text-decoration-color"));
ok("batch-95 second-order enumeration closes (the combinations the single-channel censuses structurally missed were named in the log before drafting and each constituent closure's mechanism composes unchanged: offset+box-size on stretch-anchored seats is the box-size mechanism itself (batch-94 stretch-anchor read); origin+rotate/scale was simmed at batch 95 (an origin step on a rest card, transform none, steps the computed origin to 0px 0px and moves no rect, probe95 section G) and otherwise re-shapes owned transforms; backdrop+filter pairs a census-closed channel with per-seat closed filter seats; the decoration offset+thickness combination was the batch-94/95 HOLD sim shape itself, both absolutes injected together, and still moved no witness; selection colour+ground is the taken pass-1/40 pair shape itself)", !css.includes("text-decoration-color") && !css.includes("::marker"));
ok("batch-95 teletext text-decoration HOLD re-verified once and carried unforced (probe95 section E repeats the batch-94 witness read: all five links rest offset/thickness auto, the combined absolute injection steps the computed values exactly and moves no geometry witness; the rig's proof methods are rect/Range/computed only, it exports no pixel or screenshot witness for underline geometry, and no owner ruling was supplied; the HOLD is not a kill and no negative check beyond the scoped absence-of-draft record is written)", !/\\.era-teletext[^{]*\\{[^}]*text-underline-offset/.test(css) && !/\\.era-teletext[^{]*\\{[^}]*text-decoration-thickness/.test(css));
console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
