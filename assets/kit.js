/* Web 2.0 Mixtape shell + popups (branch redesign-web2).
   Injects: a slim top nav where the page has none, a status marquee,
   and a hire-me pill that opens the contact popup. Popup system:
   welcome (home, once per session), per-page notices (once per
   session, never on WildClash), source popups for the home stats,
   and project quick-view modals on the home grid.
   All popup copy is real: schedules, statuses, sources. Nothing invented. */
(function () {
  "use strict";
  var script = document.currentScript;
  var base = "";
  if (script && script.src) {
    base = script.src.replace(/assets\/kit\.js.*$/, "");
  }
  var path = window.location.pathname;
  var page = path.split("/").pop() || "index.html";
  if (path.indexOf("/work/") !== -1) page = "work/" + page;
  var isHome = page === "index.html";

  /* ---------- session trail (hero-memory pass) ----------
     The home page's Pip-Boy DATA tab renders a SESSION LOG from
     this trail: the pages visited this session, in order. It
     records the page path + a timestamp ONLY, into sessionStorage,
     in this browser only — nothing is transmitted anywhere, and it
     dies with the tab session. Consecutive duplicates collapse (a
     reload is not a new visit). Fully guarded: storage failing
     must never break a page, so everything sits in try/catch. */
  try {
    var trail = [];
    try { trail = JSON.parse(sessionStorage.getItem("pip-trail") || "[]") || []; } catch (e) { trail = []; }
    if (!Array.isArray(trail)) trail = [];
    if (!trail.length || trail[trail.length - 1].p !== page) {
      trail.push({ p: page, t: Date.now() });
      if (trail.length > 80) trail = trail.slice(trail.length - 80);
      try { sessionStorage.setItem("pip-trail", JSON.stringify(trail)); } catch (e) {}
    }
  } catch (e) {}

  /* ---------- slim top nav, only where the page has none ---------- */
  if (!document.querySelector(".kit-top, .site-nav")) {
    var top = document.createElement("header");
    top.className = "kit-top";
    top.innerHTML =
      '<a class="kit-mark" href="' + base + 'index.html">DA</a>' +
      '<span class="kit-word">DAREK ANDERSON <small>// EST. 2026</small></span>' +
      "<nav>" +
      '<a href="' + base + 'index.html#work">WORK</a>' +
      '<a href="' + base + 'notes.html">NOTES</a>' +
      '<a href="' + base + 'study.html">STUDY</a>' +
      '<a href="' + base + 'story.html">STORY</a>' +
      '<a href="' + base + 'resume.html">RESUME</a>' +
      '<a class="hot" href="' + base + 'contact.html">CONTACT</a>' +
      "</nav>";
    /* The skip link must stay the first Tab stop: when it is body's first
       element (the standard placement), the shell goes AFTER it instead
       of before it. (Skip-link fix, 2026-12-05.) */
    var skipEl = document.body.querySelector(":scope > .skip-link");
    if (skipEl) document.body.insertBefore(top, skipEl.nextSibling);
    else document.body.insertBefore(top, document.body.firstChild);
  }

  /* ---------- search entry in the shared nav (nav-search pass) ----------
     A plain link to search.html, appended to whatever nav the page has.
     On WildClash this is the ONLY search affordance: a link, never an
     overlay or popup, per the no-popups rule for that page. On the home
     page (whose nav is the hero menu, owned by the hero player) the link
     lands in the footer contact list instead. */
  (function addSearchLink() {
    var list = document.querySelector(".site-nav .nav-links, .kit-top nav");
    if (list) {
      if (list.querySelector('a[href$="search.html"]')) return;
      var a = document.createElement("a");
      a.href = base + "search.html";
      a.textContent = "SEARCH";
      if (list.classList.contains("nav-links")) a.className = "nav-link nav-search";
      list.appendChild(a);
      return;
    }
    if (isHome) {
      var foot = document.querySelector("footer .term ul");
      if (foot && !foot.querySelector('a[href$="search.html"]')) {
        var li = document.createElement("li");
        li.innerHTML = '<b>SEARCH</b><a href="' + base + 'search.html">Search the site</a>';
        foot.appendChild(li);
      }
    }
  })();

  /* ---------- CD rack entry in the shared nav (cd-rack pass) ----------
     Same pattern as the search entry: one plain link to cds.html,
     appended to whatever nav the page has. On WildClash it is only a
     link, never an overlay or popup. On the home page it lands in the
     footer contact list next to the search entry. */
  (function addCdRackLink() {
    var list = document.querySelector(".site-nav .nav-links, .kit-top nav");
    if (list) {
      if (list.querySelector('a[href$="cds.html"]')) return;
      var a = document.createElement("a");
      a.href = base + "cds.html";
      a.textContent = "CD RACK";
      if (list.classList.contains("nav-links")) a.className = "nav-link nav-cds";
      list.appendChild(a);
      return;
    }
    if (isHome) {
      var foot = document.querySelector("footer .term ul");
      if (foot && !foot.querySelector('a[href$="cds.html"]')) {
        var li = document.createElement("li");
        li.innerHTML = '<b>CD RACK</b><a href="' + base + 'cds.html">The CD rack</a>';
        foot.appendChild(li);
      }
    }
  })();

  /* ---------- arcade entry in the shared nav (arcade pass) ----------
     Same pattern as the CD rack entry: one plain link to arcade.html,
     appended to whatever nav the page has. On WildClash it is only a
     link, never an overlay or popup. On the home page it lands in the
     footer contact list next to the CD rack entry. */
  (function addArcadeLink() {
    var list = document.querySelector(".site-nav .nav-links, .kit-top nav");
    if (list) {
      if (list.querySelector('a[href$="arcade.html"]')) return;
      var a = document.createElement("a");
      a.href = base + "arcade.html";
      a.textContent = "ARCADE";
      if (list.classList.contains("nav-links")) a.className = "nav-link nav-arcade";
      list.appendChild(a);
      return;
    }
    if (isHome) {
      var foot = document.querySelector("footer .term ul");
      if (foot && !foot.querySelector('a[href$="arcade.html"]')) {
        var li = document.createElement("li");
        li.innerHTML = '<b>ARCADE</b><a href="' + base + 'arcade.html">The arcade</a>';
        foot.appendChild(li);
      }
    }
  })();

  /* ---------- contact page entry in the shared nav (contact-xbox pass) ----------
     CONTACT is a real page now (contact.html), not the popup. Same
     append pattern as the search entry, for navs that carry no Contact
     link of their own (News / Project Updates / Businesses). Navs that
     already link the page (static .site-nav pages, the injected
     .kit-top above) are detected and skipped. The popup itself stays:
     the hire-me pill and the home hero's CONTACT item still open it. */
  (function addContactLink() {
    var list = document.querySelector(".site-nav .nav-links, .kit-top nav");
    if (!list) return;
    if (list.querySelector('a[href$="contact.html"]')) return;
    var a = document.createElement("a");
    a.href = base + "contact.html";
    a.textContent = "CONTACT";
    if (list.classList.contains("nav-links")) a.className = "nav-link nav-contact";
    list.appendChild(a);
  })();

  /* ---------- status marquee: external AI / crypto news (Dec 5, Darek) ----------
     No site self-promo in this slot. Items live in assets/ticker-news.json:
     an array of {"text", "url"} objects, rewritten daily by cron. Text is
     "LABEL // HEADLINE" (the label renders bold, the old bar's style);
     url is the story's source link. The bar is built immediately from
     TICKER_FALLBACK (the seed items) so it never renders empty, then the
     track is swapped when the JSON lands. A failed fetch, a bad file, or
     an empty array leaves the fallback in place. */
  var TICKER_FALLBACK = [
    { "text": "CRYPTO // BITCOIN CRASHED BELOW $42,000 ON POST-QUANTUM FEARS, REBOUNDED TO $44,600 AS OPENAI + ANTHROPIC DOWNPLAYED THE THREAT", "url": "https://www.coindesk.com/markets/2026/12/05/bitcoin-rebounds-to-usd44-600-as-openai-anthropic-downplay-encryption-threat" },
    { "text": "CRYPTOGRAPHY // NSA + EIGHT TECH GIANTS ACCELERATE POST-QUANTUM MIGRATION; CHROME DROPS P-256 CA KEYS MAR 15, 2027", "url": "https://thecontext.dev/en/briefing/2026-12-05/" },
    { "text": "ON X // MUSK: NO IMMEDIATE RISK TO CRYPTO FROM AI; SAYLOR CALLS THE SCARE GUERRILLA MARKETING", "url": "https://newisty.com/blog/elon-musk-says-ai-poses-no-immediate-risk-to-bitcoin-as-developers-plan-quantum-proof-upgrades" },
    { "text": "AI RESEARCH // OPENAI POSTS A CLAIMED DISPROOF OF THE SMOOTH 4D POINCARÉ CONJECTURE", "url": "https://aiweekly.co/ai-news-today/edition/2026-12-05" },
    { "text": "AI MODELS // ALIBABA RELEASES QWEN4-35B-A3B: 3B ACTIVE, 1M-TOKEN CONTEXT, APACHE 2.0", "url": "https://dev.to/magnus_ferm/dev-news-digest-5-dec-2026-0600-4ood" },
    { "text": "AI LABS // ANTHROPIC PUBLISHES ITS PRETRAINING LOSS CURVES, PUSHES BACK ON OPENAI'S PACING METRIC", "url": "https://aiweekly.co/ai-news-today/edition/2026-12-05" }
  ];
  function tickerEsc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function tickerSpan(item) {
    var text = String((item && item.text) || "");
    var url = String((item && item.url) || "");
    var cut = text.indexOf(" // ");
    var inner = cut === -1 ? tickerEsc(text)
      : "<b>" + tickerEsc(text.slice(0, cut)) + "</b> // " + tickerEsc(text.slice(cut + 4));
    if (/^https?:\/\//.test(url)) {
      inner = '<a href="' + url.replace(/"/g, "%22") + '" target="_blank" rel="noopener" tabindex="-1">' + inner + "</a>";
    }
    return "<span>" + inner + "</span>";
  }
  function tickerTrack(items) {
    var half = items.map(tickerSpan).join('<span class="mq-sep">★</span>');
    return half + '<span class="mq-sep">★</span>' + half + '<span class="mq-sep">★</span>';
  }
  var mq = document.createElement("div");
  mq.className = "kit-marquee";
  mq.setAttribute("aria-hidden", "true");
  var mqTrack = document.createElement("div");
  mqTrack.className = "kit-marquee-track";
  mqTrack.innerHTML = tickerTrack(TICKER_FALLBACK);
  mq.appendChild(mqTrack);
  var anchor = document.querySelector(".kit-top, .site-nav");
  if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(mq, anchor.nextSibling);
  else document.body.insertBefore(mq, document.body.firstChild);
  if (window.fetch) {
    fetch(base + "assets/ticker-news.json", { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (items) {
        if (Array.isArray(items) && items.length) mqTrack.innerHTML = tickerTrack(items);
      })
      .catch(function () { /* the fallback stays */ });
  }

  /* ---------- popup system ---------- */
  var popScrollY = null;
  function openPop(kind, head, big, bodyHtml, actions) {
    closePop();
    /* Defect fix (2026-12-01): never let opening/focusing the modal move the
       page. Capture scroll, focus with preventScroll, restore if it moved. */
    var savedY = window.pageYOffset || 0;
    popScrollY = savedY;
    var veil = document.createElement("div");
    veil.className = "pop-veil";
    var pop = document.createElement("div");
    pop.className = "pop pop--" + kind;
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-modal", "true");
    var h = document.createElement("div");
    h.className = "pop-head";
    h.innerHTML = "<span>" + head + "</span>";
    var x = document.createElement("button");
    x.className = "pop-x";
    x.type = "button";
    x.textContent = "✕";
    x.setAttribute("aria-label", "Close");
    x.addEventListener("click", closePop);
    h.appendChild(x);
    pop.appendChild(h);
    var b = document.createElement("div");
    b.className = "pop-body";
    b.innerHTML = (big ? '<p class="pop-big">' + big + "</p>" : "") + bodyHtml;
    pop.appendChild(b);
    if (actions && actions.length) {
      var row = document.createElement("div");
      row.className = "pop-actions";
      actions.forEach(function (a) {
        var el = document.createElement(a.href ? "a" : "button");
        el.className = "btn " + (a.cls || "btn-yellow");
        el.textContent = a.label;
        if (a.href) { el.href = a.href; el.addEventListener("click", closePop); }
        else { el.type = "button"; el.addEventListener("click", function () { if (a.fn) a.fn(); closePop(); }); }
        row.appendChild(el);
      });
      pop.appendChild(row);
    }
    veil.appendChild(pop);
    veil.addEventListener("click", function (e) { if (e.target === veil) closePop(); });
    document.addEventListener("keydown", escClose);
    document.body.appendChild(veil);
    try { x.focus({ preventScroll: true }); } catch (e) { x.focus(); }
    if (Math.abs((window.pageYOffset || 0) - savedY) > 2) window.scrollTo(0, savedY);
  }
  function escClose(e) { if (e.key === "Escape") closePop(); }
  function closePop() {
    var v = document.querySelector(".pop-veil");
    if (v) v.remove();
    document.removeEventListener("keydown", escClose);
    /* Dismissing must not scroll either: if focus removal moved the page,
       put it back where the reader was. */
    if (popScrollY !== null && Math.abs((window.pageYOffset || 0) - popScrollY) > 2) {
      window.scrollTo(0, popScrollY);
    }
    popScrollY = null;
  }

  /* ---------- contact / hire-me popup (site-wide) ---------- */
  function openContact() {
    openPop("notice", "CONTACT // HIRE ME", "Work with me.",
      "<p>Open to founder partnerships, business development, and AI automation work. The fastest route is email.</p>" +
      "<ul>" +
      '<li><b>Email:</b> <a href="mailto:darek.m.anderson@gmail.com">darek.m.anderson@gmail.com</a></li>' +
      '<li><b>LinkedIn:</b> <a href="https://www.linkedin.com/in/darek-anderson-012110329">linkedin.com/in/darek-anderson-012110329</a></li>' +
      '<li><b>GitHub:</b> <a href="https://github.com/darek225">github.com/darek225</a></li>' +
      '<li><b>X:</b> <a href="https://x.com/Darek_225">@Darek_225</a></li>' +
      "</ul>",
      [{ label: "EMAIL ME", href: "mailto:darek.m.anderson@gmail.com", cls: "btn-green" },
       { label: "READ THE RESUME", href: base + "resume.html", cls: "btn-ghost" }]);
  }
  document.querySelectorAll("[data-contact]").forEach(function (el) {
    el.addEventListener("click", function (e) { e.preventDefault(); openContact(); });
  });
  var pill = document.createElement("button");
  pill.className = "hire-pill";
  pill.type = "button";
  pill.textContent = "✉ HIRE ME";
  pill.addEventListener("click", openContact);
  document.body.appendChild(pill);

  /* ---------- source popups (tap a number, get its source) ---------- */
  var SOURCES = {
    files: ["SOURCE // CASE FILES", "Thirteen case files.",
      "<p>Every project on this page has its own case file: Built, What broke, How I judge it, Results.</p>"],
    business: ["SOURCE // THE WORK", "One operating business.",
      "<p>Andola Landscape Services: a commercial and residential landscaping company in the Charlotte area. The case file has the details.</p>"],
    systems: ["SOURCE // THE WORK", "Twelve software systems.",
      "<p>Backseat, Bookvera, Dowser, Carolina Trade Sites, Deal Snipers, WildClash Arena, NeverReteach, Continuous AI, Muse PC, Frontier, SubBoard, and LongRun Bench. Each one has its own case file below.</p>"]
  };
  document.querySelectorAll("[data-pop]").forEach(function (el) {
    el.addEventListener("click", function () {
      var s = SOURCES[el.getAttribute("data-pop")];
      if (s) openPop("source", s[0], s[1], s[2], [{ label: "FILE IT", cls: "btn-green" }]);
    });
  });

  /* ---------- project quick-view modals (home grid; never WildClash) ---------- */
  var QUICK = {
    "andola": ["ANDOLA", "OPERATING BUSINESS", "A commercial and residential landscaping company in the Charlotte area.", "work/andola.html"],
    "backseat": ["BACKSEAT", "LIVE, OPEN SOURCE", "A bridge that lets an AI architect on my phone drive Cline in VS Code on my PC, through GitHub. V0.9.14 shipped.", "work/backseat.html"],
    "bookvera": ["Bookvera", "IN DEVELOPMENT", "An AI bookkeeping plugin for QuickBooks Online that keeps small-business books clean in the background.", "work/bookvera.html"],
    "dowser": ["DOWSER", "IN DEVELOPMENT", "An AI outbound engine that finds prospects and turns cold outreach into booked meetings.", "work/dowser.html"],
    "carolina-trade-sites": ["Carolina Trade Sites", "IN DEVELOPMENT", "Productized website design for Charlotte home-service companies, built by AI and audited by humans.", "work/carolina-trade-sites.html"],
    "deal-snipers": ["DEAL SNIPERS", "RETIRED", "A multi-agent system that hunted deep discounts, verified them against price history, and posted the real ones. Retired in December 2026: it never produced an Amazon order.", "work/deal-snipers.html"],
    "neverreteach": ["NeverReteach", "LIVE, OPEN SOURCE", "A self-building memory wiki for AI coding agents. Teach each lesson once; it files itself and loads on every future project.", "work/neverreteach.html"],
    "continuous-ai": ["CONTINUOUS AI", "IN DEVELOPMENT", "A new kind of AI that runs continuously instead of in turns, with persistent state. First job: drive a PC screen.", "work/continuous-ai.html"],
    "muse-pc": ["Muse PC", "LIVE, ON HIS PC", "A desktop app that gives Muse hands on Darek's PC: command line, scripting, and GUI control over a relay that works from any network.", "work/muse-pc.html"],
    "frontier": ["FRONTIER", "IN DEVELOPMENT", "A browser strategy game rebuilt from an OpenFront fork into a different game, one gated phase at a time.", "work/frontier.html"]
  };
  if (isHome) {
    Object.keys(QUICK).forEach(function (slug) {
      var card = document.querySelector(".skin-" + (slug === "carolina-trade-sites" ? "cts" : slug === "deal-snipers" ? "snipers" : slug === "continuous-ai" ? "continuous" : slug === "muse-pc" ? "musepc" : slug));
      if (!card) return;
      var body = card.querySelector(".body");
      if (!body) return;
      var btn = document.createElement("button");
      btn.className = "qv";
      btn.type = "button";
      btn.textContent = "QUICK VIEW";
      btn.addEventListener("click", function () {
        var q = QUICK[slug];
        openPop("source", "QUICK VIEW // " + q[1], q[0], "<p>" + q[2] + "</p>",
          [{ label: "OPEN THE FILE >>", href: base + q[3], cls: "btn-green" },
           { label: "CLOSE", cls: "btn-ghost" }]);
      });
      body.appendChild(btn);
    });
  }

  /* ---------- welcome popup (home only, once per session) ---------- */
  function once(key) {
    try {
      if (sessionStorage.getItem(key)) return false;
      sessionStorage.setItem(key, "1");
      return true;
    } catch (e) { return false; }
  }
  if (isHome) {
    if (once("w2-welcome")) {
      setTimeout(function () {
        openPop("notice", "WELCOME // FIRST TIME HERE?", "Darek Anderson, Matthews, NC.",
          "<p>I run a landscaping business and ship software with AI as the builder. This site is the record: 13 case files, field notes, and a resume. Every page is designed differently, on purpose.</p>",
          [{ label: "SEE THE WORK", href: "#work", cls: "btn-green", fn: null },
           { label: "WORK WITH ME", cls: "btn-yellow", fn: function () { setTimeout(openContact, 60); } },
           { label: "JUST LOOKING", cls: "btn-ghost" }]);
      }, 1100);
    }
  } else {
    /* ---------- per-page notices (once per session; no WildClash entry, by rule) ---------- */
    var NOTICES = {
      "work/andola.html": ["FIELD NOTICE // EXP-01", "$43.6K revenue. $20.6K net.",
        "<p>$43.6K revenue and $20.6K net in the first eight months on the books. If a number is not in QuickBooks, it is not on this page.</p>",
        [{ label: "ANDOLALANDSCAPING.COM", href: "https://andolalandscaping.com", cls: "btn-red" }, { label: "FILE IT", cls: "btn-ghost" }]],
      "work/backseat.html": ["FIELD NOTICE // EXP-02", "V0.9.14 is the current build.",
        "<p>v0.9.14 shipped with the timeout fix and checkpointing. It is agent-agnostic: any agentic AI that can use shell and git can sit in the architect seat, not just Muse.</p>",
        [{ label: "OPEN THE REPO", href: "https://github.com/darek225/backseat", cls: "btn-red" }, { label: "FILE IT", cls: "btn-ghost" }]],
      "work/bookvera.html": ["FIELD NOTICE // EXP-03", "Bookvera is in development.",
        "<p>An AI bookkeeping plugin for QuickBooks Online that keeps small-business books clean in the background.</p>",
        [{ label: "OPEN THE APP", href: "https://acuity-lovat.vercel.app", cls: "btn-red" }, { label: "FILE IT", cls: "btn-ghost" }]],
      "work/dowser.html": ["FIELD NOTICE // EXP-04", "Dowser is in development.",
        "<p>An AI outbound engine that finds prospects and turns cold outreach into booked meetings.</p>",
        [{ label: "OPEN THE DEMO", href: "https://dowser-peach.vercel.app", cls: "btn-red" }, { label: "FILE IT", cls: "btn-ghost" }]],
      "work/carolina-trade-sites.html": ["FIELD NOTICE // EXP-05", "The demo hub is live.",
        "<p>Productized website design for Charlotte home-service companies, built by AI and audited by humans.</p>",
        [{ label: "OPEN THE HUB", href: "https://carolina-trade-sites.vercel.app", cls: "btn-red" }, { label: "FILE IT", cls: "btn-ghost" }]],
      "work/deal-snipers.html": ["FIELD NOTICE // EXP-06", "Only verified deals get posted.",
        "<p>A multi-agent system that hunts deep discounts, verifies them, and posts the real ones automatically. Posts only deals verified against price history.</p>",
        [{ label: "OPEN THE HUB", href: "https://dealsnipers.github.io/deal-snipers-links/", cls: "btn-red" }, { label: "FILE IT", cls: "btn-ghost" }]],
      "work/neverreteach.html": ["FIELD NOTICE // EXP-08", "Teach each lesson once.",
        "<p>A self-building memory wiki for AI coding agents. Teach each lesson once; it files itself and loads on every future project.</p>",
        [{ label: "OPEN THE REPO", href: "https://github.com/darek225/neverreteach", cls: "btn-red" }, { label: "FILE IT", cls: "btn-ghost" }]],
      "study.html": ["FIELD NOTICE // THE STUDY", "What I'm thinking.",
        "<p>Longer writing on the ideas in The Hypothesis: what AI is actually good for. Published here as field notes grow into essays.</p>",
        [{ label: "READ THE STORY", href: base + "story.html", cls: "btn-red" }, { label: "FILE IT", cls: "btn-ghost" }]],
      "notes.html": ["FIELD NOTICE // NOTES", "Build logs, three times a week.",
        "<p>Build logs, three times a week. What is actually working with AI, no hype.</p>",
        [{ label: "RSS FEED", href: base + "notes.xml", cls: "btn-red" }, { label: "FILE IT", cls: "btn-ghost" }]],
      "resume.html": ["FIELD NOTICE // RESUME", "Print / save as PDF.",
        "<p>Use the button below to print this page or save it as a PDF. The site machinery does not print.</p>",
        [{ label: "PRINT / SAVE PDF", cls: "btn-red", fn: function () { window.print(); } }, { label: "FILE IT", cls: "btn-ghost" }]]
    };
    var n = NOTICES[page];
    if (n && once("kit-notice")) {
      setTimeout(function () { openPop("notice", n[0], n[1], n[2], n[3]); }, 1100);
    }
  }

  /* ---------- CD follows-you mini-deck (cd-follows pass) ----------
     Loads assets/cd-follows.js on every page the shell runs on.
     The script is inert unless a CD Room listening session is
     live in sessionStorage: no session, no deck, no audio. On
     cds.html itself it runs the observer/takeover side instead.
     Same base-path pattern as everything else in this file. */
  (function loadCdFollows() {
    var s = document.createElement("script");
    s.src = base + "assets/cd-follows.js";
    document.head.appendChild(s);
  })();

  /* ---------- command palette loader (cmd-k pass) ----------
     Loads assets/cmd-k.css + assets/cmd-k.js on every page kit.js
     serves. The palette is an enhancement layer (no-JS = site as
     before). On WildClash cmd-k.js installs no overlay, per the
     no-popups rule for that page; Cmd+K there navigates to search. */
  (function loadCmdK() {
    window.__cmdkBase = base;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = base + "assets/cmd-k.css";
    document.head.appendChild(link);
    var s = document.createElement("script");
    s.src = base + "assets/cmd-k.js";
    document.head.appendChild(s);
  })();
})();
