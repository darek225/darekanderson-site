/* Command palette (cmd-k pass). Keyboard-first site launcher:
   Cmd+K / Ctrl+K (or the ⌘K trigger in the shared nav) opens one palette
   that searches the SAME index the search page uses
   (assets/search-index.json, built by scripts/build-nav-search.js) plus
   the CD album entries that builder emits, and jumps: pages, sections,
   Field Notes, albums (to the CD room), and two real actions.
   Enhancement layer only: no-JS = the site exactly as before.
   WildClash: NO overlay ever opens there (the standing no-popups rule
   for that page) — Cmd+K is a plain navigation to search.html instead,
   same as the SEARCH link kit.js puts in its nav. */
(function () {
  "use strict";

  var base = window.__cmdkBase || "";
  if (!base) {
    var s = document.currentScript;
    if (s && s.src) base = s.src.replace(/assets\/cmd-k\.js.*$/, "");
  }
  var path = window.location.pathname;
  var page = path.split("/").pop() || "index.html";
  if (path.indexOf("/work/") !== -1) page = "work/" + page;
  var isWildClash = page === "work/wildclash.html";
  var isHome = page === "index.html";

  /* ---------- era skin from the page's existing body class ---------- */
  var SKINS = { "t-forum": "win95", "t-xbox": "xbox", "t-imperial": "pipboy", "t-textbook": "psych" };
  var skin = "glass";
  var bodyClasses = (document.body && document.body.className || "").split(/\s+/);
  for (var i = 0; i < bodyClasses.length; i++) if (SKINS[bodyClasses[i]]) skin = SKINS[bodyClasses[i]];

  /* ---------- data ---------- */
  var ACTIONS = [
    { group: "Actions", label: "Search the site", sub: "Search: Darek Anderson", u: "search.html" },
    { group: "Actions", label: "Contact / hire me", sub: "Contact: Darek Anderson", u: "contact.html" }
  ];
  var items = null;      // built palette items
  var loading = null;    // in-flight fetch promise
  function loadIndex() {
    if (items) return Promise.resolve(items);
    if (loading) return loading;
    loading = fetch(base + "assets/search-index.json")
      .then(function (r) { return r.json(); })
      .then(function (data) {
        items = buildItems(data.entries || []);
        return items;
      })
      .catch(function () { items = ACTIONS.slice(); return items; });
    return loading;
  }
  function buildItems(entries) {
    var out = ACTIONS.slice();
    entries.forEach(function (e) {
      if (e.k === "Page") {
        out.push({ group: "Pages", kind: "Page", label: e.t, sub: e.x || "", u: e.u, b: e.b || "", labelText: e.t });
      } else if (e.k === "Section") {
        out.push({ group: "Pages", kind: "Section", label: e.h, sub: e.t, u: e.u, b: e.b || "", labelText: e.h });
      } else if (e.k === "Field Note") {
        out.push({ group: "Notes", kind: "Field Note", label: e.t, sub: e.h + (e.p && e.p.length ? " · " + e.p.join(", ") : ""), u: e.u, b: e.b || "", labelText: e.t });
      } else if (e.k === "Album") {
        out.push({ group: "Albums", kind: "Album", label: e.t, sub: (e.h || "") + (e.x ? " · " + e.x : ""), u: e.u, b: e.b || "", labelText: e.t });
      }
    });
    return out;
  }

  /* ---------- matching: token AND (like search.js) + label subsequence ---------- */
  function tokenize(q) {
    return String(q).toLowerCase().split(/[^a-z0-9]+/).filter(function (t) { return t.length > 0; });
  }
  function isSubseq(label, q) {
    var s = label.toLowerCase(), i = 0;
    for (var j = 0; j < s.length && i < q.length; j++) if (s.charAt(j) === q.charAt(i)) i++;
    return i === q.length;
  }
  function scoreItem(it, tokens, phrase, raw) {
    var label = (it.labelText || it.label || "").toLowerCase();
    var sub = (it.sub || "").toLowerCase();
    var body = (it.b || "").toLowerCase();
    var score = 0;
    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      var inL = label.indexOf(tok) !== -1, inS = sub.indexOf(tok) !== -1, inB = body.indexOf(tok) !== -1;
      if (!inL && !inS && !inB) {
        if (!(tokens.length === 1 && isSubseq(label, tok))) return -1;
        score += 6;
        continue;
      }
      if (inL) score += label.indexOf(tok) === 0 ? 34 : 24;
      if (inS) score += 10;
      if (inB) score += 3;
    }
    if (phrase && label.indexOf(phrase) !== -1) score += 30;
    if (raw && label.indexOf(raw) === 0) score += 8;
    return score;
  }
  var GROUP_ORDER = ["Pages", "Notes", "Albums", "Actions"];
  var GROUP_CAP = 8;
  function query(q) {
    var tokens = tokenize(q);
    if (!tokens.length) {
      // Launcher default: every page + the actions, index order, no ranking claims.
      var def = [];
      items.forEach(function (it) { if (it.kind === "Page") def.push(it); });
      return [{ group: "Pages", items: def }].concat([{ group: "Actions", items: ACTIONS.slice() }]);
    }
    var phrase = tokens.join(" ");
    var raw = q.trim().toLowerCase();
    var byGroup = {};
    items.forEach(function (it) {
      var s = scoreItem(it, tokens, phrase, raw);
      if (s >= 0) (byGroup[it.group] = byGroup[it.group] || []).push({ it: it, s: s });
    });
    var out = [];
    GROUP_ORDER.forEach(function (g) {
      var rows = byGroup[g];
      if (!rows || !rows.length) return;
      rows.sort(function (a, b) { return b.s - a.s; });
      out.push({ group: g, items: rows.slice(0, GROUP_CAP).map(function (r) { return r.it; }) });
    });
    return out;
  }

  /* ---------- DOM ---------- */
  var veil = null, input = null, list = null, closeBtn = null;
  var flat = [];          // visible items in render order
  var activeIdx = -1;
  var lastFocus = null;

  function buildDom() {
    veil = document.createElement("div");
    veil.className = "cmdk-veil cmdk-skin-" + skin;
    veil.hidden = true;
    var box = document.createElement("div");
    box.className = "cmdk";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Command palette");
    var head = document.createElement("div");
    head.className = "cmdk-head";
    input = document.createElement("input");
    input.className = "cmdk-input";
    input.type = "text";
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-expanded", "true");
    input.setAttribute("aria-controls", "cmdk-list");
    input.setAttribute("aria-label", "Jump to a page, section, field note, album, or action");
    input.setAttribute("placeholder", "Jump to a page, note, album…");
    input.setAttribute("autocomplete", "off");
    input.setAttribute("spellcheck", "false");
    closeBtn = document.createElement("button");
    closeBtn.className = "cmdk-x";
    closeBtn.type = "button";
    closeBtn.textContent = "✕";
    closeBtn.setAttribute("aria-label", "Close command palette");
    head.appendChild(input);
    head.appendChild(closeBtn);
    list = document.createElement("div");
    list.className = "cmdk-list";
    list.id = "cmdk-list";
    list.setAttribute("role", "listbox");
    list.setAttribute("aria-label", "Results");
    var foot = document.createElement("div");
    foot.className = "cmdk-foot";
    foot.setAttribute("aria-hidden", "true");
    foot.innerHTML = "<span><b>↑↓</b> navigate</span><span><b>↵</b> open</span><span><b>esc</b> close</span>";
    box.appendChild(head);
    box.appendChild(list);
    box.appendChild(foot);
    veil.appendChild(box);
    document.body.appendChild(veil);

    input.addEventListener("input", function () { render(input.value); });
    input.addEventListener("keydown", onInputKey);
    closeBtn.addEventListener("click", close);
    veil.addEventListener("click", function (e) { if (e.target === veil) close(); });
    veil.addEventListener("keydown", onVeilKey);
  }

  function render(q) {
    list.textContent = "";
    flat = [];
    if (!items) {
      var wait = document.createElement("div");
      wait.className = "cmdk-empty";
      wait.textContent = "Loading the index…";
      list.appendChild(wait);
      activeIdx = -1;
      return;
    }
    var groups = query(q);
    if (!groups.length) {
      var none = document.createElement("div");
      none.className = "cmdk-empty";
      none.textContent = "Nothing on the site matches that.";
      list.appendChild(none);
      activeIdx = -1;
      input.removeAttribute("aria-activedescendant");
      return;
    }
    groups.forEach(function (g) {
      var h = document.createElement("div");
      h.className = "cmdk-group";
      h.textContent = g.group;
      h.setAttribute("role", "presentation");
      list.appendChild(h);
      g.items.forEach(function (it) {
        var idx = flat.length;
        flat.push(it);
        var opt = document.createElement("button");
        opt.type = "button";
        opt.className = "cmdk-opt";
        opt.id = "cmdk-opt-" + idx;
        opt.setAttribute("role", "option");
        opt.setAttribute("aria-selected", "false");
        var lab = document.createElement("span");
        lab.className = "cmdk-label";
        lab.textContent = it.label;
        opt.appendChild(lab);
        if (it.sub) {
          var sub = document.createElement("span");
          sub.className = "cmdk-sub";
          sub.textContent = it.sub;
          opt.appendChild(sub);
        }
        opt.addEventListener("click", function () { go(it); });
        opt.addEventListener("mousemove", function () { setActive(idx, false); });
        list.appendChild(opt);
      });
    });
    setActive(flat.length ? 0 : -1, false);
  }

  function setActive(idx, scroll) {
    activeIdx = idx;
    var opts = list.querySelectorAll(".cmdk-opt");
    opts.forEach(function (o, i) {
      var on = i === idx;
      o.classList.toggle("is-active", on);
      o.setAttribute("aria-selected", on ? "true" : "false");
      if (on) {
        input.setAttribute("aria-activedescendant", o.id);
        if (scroll !== false) o.scrollIntoView({ block: "nearest" });
      }
    });
    if (idx < 0) input.removeAttribute("aria-activedescendant");
  }

  function go(it) {
    if (!it) return;
    close();
    window.location.href = base + it.u;
  }

  function onInputKey(e) {
    if (e.key === "ArrowDown") { e.preventDefault(); if (flat.length) setActive((activeIdx + 1) % flat.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (flat.length) setActive((activeIdx - 1 + flat.length) % flat.length); }
    else if (e.key === "Enter") { e.preventDefault(); if (activeIdx >= 0) go(flat[activeIdx]); }
    else if (e.key === "Home") { e.preventDefault(); setActive(0); }
    else if (e.key === "End") { e.preventDefault(); setActive(flat.length - 1); }
  }
  function onVeilKey(e) {
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key === "Tab") {
      // Focus trap: the only focusables are the input and the close button.
      var target = e.shiftKey ? (document.activeElement === closeBtn ? input : closeBtn)
                              : (document.activeElement === input ? closeBtn : input);
      e.preventDefault();
      target.focus();
    }
  }

  var savedOverflow = "";
  function open() {
    if (isWildClash) { window.location.href = base + "search.html"; return; }
    if (!veil) buildDom();
    lastFocus = document.activeElement;
    savedOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    veil.hidden = false;
    input.value = "";
    render("");
    loadIndex().then(function () { if (!veil.hidden) render(input.value); });
    try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
  }
  function close() {
    if (!veil || veil.hidden) return;
    veil.hidden = true;
    document.body.style.overflow = savedOverflow;
    if (lastFocus && document.contains(lastFocus)) {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* gone is fine */ }
    }
    lastFocus = null;
  }
  function isOpen() { return veil && !veil.hidden; }

  /* ---------- trigger in the shared nav (same spots kit.js uses) ---------- */
  function addTrigger() {
    if (isWildClash) return; // link-only affordances there, by rule
    var listEl = document.querySelector(".site-nav .nav-links, .kit-top nav");
    if (listEl) {
      if (listEl.querySelector(".cmdk-trigger")) return;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "cmdk-trigger" + (listEl.classList.contains("nav-links") ? " nav-link" : "");
      b.textContent = "⌘K";
      b.title = "Jump anywhere (Ctrl+K)";
      b.setAttribute("aria-label", "Open command palette");
      b.addEventListener("click", open);
      listEl.appendChild(b);
      return;
    }
    if (isHome) {
      var foot = document.querySelector("footer .term ul");
      if (foot && !foot.querySelector(".cmdk-trigger")) {
        var li = document.createElement("li");
        var bold = document.createElement("b");
        bold.textContent = "⌘K";
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cmdk-trigger cmdk-foot-btn";
        btn.textContent = "Jump anywhere";
        btn.setAttribute("aria-label", "Open command palette");
        btn.addEventListener("click", open);
        li.appendChild(bold);
        li.appendChild(btn);
        foot.appendChild(li);
      }
    }
  }

  /* ---------- global shortcut ---------- */
  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && !e.altKey && (e.key === "k" || e.key === "K")) {
      e.preventDefault();
      if (isWildClash) { window.location.href = base + "search.html"; return; }
      if (isOpen()) close(); else open();
    }
  });

  function init() {
    addTrigger();
    if (!isWildClash) {
      // Warm the index in the background so the first open is instant.
      if (window.requestIdleCallback) requestIdleCallback(function () { loadIndex(); }, { timeout: 2500 });
      else setTimeout(loadIndex, 1500);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  // For the smoke test and other tooling.
  window.__cmdk = { open: open, close: close, isOpen: isOpen, _query: function (q) { return items ? query(q) : null; }, _load: loadIndex };
})();
