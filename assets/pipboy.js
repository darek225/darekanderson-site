/* =====================================================================
   PIP-BOY UI (Dec 2): behavior for the Fallout band's device interface.
   Tabs (STAT / ITEMS / DATA) switch panes; the two list menus share one
   selection cursor across the three doors; selecting a door updates the
   STAT readout, the ITEMS record (the band's original door cards) and
   the bottom status bar. All displayed text is read from the DOM — this
   file copies no page copy into strings.

   Degradation: the .pip-on class (which arms every hiding rule in
   pipboy.css) is added here, only when this script actually runs.
   Without JS the band stays fully stacked and usable.
   ===================================================================== */
(function () {
  "use strict";
  var device = document.getElementById("pip-device");
  if (!device) return;

  var tabs = Array.prototype.slice.call(device.querySelectorAll(".pip-tab"));
  var panes = tabs.map(function (t) {
    return document.getElementById(t.getAttribute("aria-controls"));
  });
  var lists = Array.prototype.slice.call(device.querySelectorAll("[data-pip-list]"));
  var doors = Array.prototype.slice.call(device.querySelectorAll(".pip-detail .door"));
  var readoutHead = device.querySelectorAll(".pip-readout-head span");
  var readoutTexts = Array.prototype.slice.call(device.querySelectorAll(".pip-readout-text"));
  var sbSel = device.querySelectorAll(".pip-sb-sel span");
  var clockEl = document.getElementById("pip-sb-clock");
  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  var activeTab = 0;
  var selected = 0;

  device.classList.add("pip-on");

  function activateTab(i, focus) {
    activeTab = i;
    tabs.forEach(function (t, j) {
      t.setAttribute("aria-selected", j === i ? "true" : "false");
      t.tabIndex = j === i ? 0 : -1;
      if (panes[j]) panes[j].hidden = j !== i;
    });
    if (i === 2) renderSession(); /* hero-memory: the log is fresh when opened */
    if (focus) tabs[i].focus();
  }

  function rowOf(list, i) {
    return list.querySelector('[data-door="' + i + '"]');
  }

  function selectDoor(i, focusRowIn) {
    selected = i;
    lists.forEach(function (list) {
      Array.prototype.forEach.call(list.querySelectorAll(".pip-row"), function (row) {
        var mine = +row.getAttribute("data-door") === i;
        row.setAttribute("aria-selected", mine ? "true" : "false");
        row.tabIndex = mine ? 0 : -1;
      });
    });
    doors.forEach(function (d, j) { d.hidden = j !== i; });
    readoutTexts.forEach(function (p, j) { p.hidden = j !== i; });
    var src = rowOf(lists[0], i);
    if (src && readoutHead.length === 2 && sbSel.length === 2) {
      var no = src.querySelector(".pip-row-no").textContent;
      var name = src.querySelector(".pip-row-name").textContent;
      readoutHead[0].textContent = no; readoutHead[1].textContent = name;
      sbSel[0].textContent = no; sbSel[1].textContent = name;
    }
    if (focusRowIn) {
      var row = rowOf(focusRowIn, i);
      if (row) row.focus();
    }
  }

  /* tabs: click + ARIA tabs keyboard pattern (automatic activation) */
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { activateTab(i, false); });
    tab.addEventListener("keydown", function (e) {
      var j = null;
      if (e.key === "ArrowRight") j = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = tabs.length - 1;
      if (j !== null) { e.preventDefault(); activateTab(j, true); }
    });
  });

  /* list menus: one shared cursor; arrows move it, Enter opens the record */
  lists.forEach(function (list) {
    var isStat = !!list.closest("#pip-pane-stat");
    list.addEventListener("click", function (e) {
      var row = e.target.closest(".pip-row");
      if (row) selectDoor(+row.getAttribute("data-door"), null);
    });
    list.addEventListener("keydown", function (e) {
      var row = e.target.closest(".pip-row");
      if (!row) return;
      var cur = +row.getAttribute("data-door");
      var n = doors.length;
      var j = null;
      if (e.key === "ArrowDown") j = (cur + 1) % n;
      else if (e.key === "ArrowUp") j = (cur - 1 + n) % n;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = n - 1;
      if (j !== null) { e.preventDefault(); selectDoor(j, list); return; }
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectDoor(cur, null);
        if (isStat) {
          activateTab(1, false);
          var r = rowOf(lists[1], cur);
          if (r) r.focus();
        } else {
          var link = doors[cur] && doors[cur].querySelector("a");
          if (link) link.focus();
        }
      }
    });
  });

  /* status bar clock: the visitor's real date/time, device format */
  function tickClock() {
    if (!clockEl) return;
    var d = new Date();
    function p2(v) { return (v < 10 ? "0" : "") + v; }
    clockEl.textContent = p2(d.getMonth() + 1) + "." + p2(d.getDate()) + "." + d.getFullYear() +
      " " + p2(d.getHours()) + ":" + p2(d.getMinutes());
  }
  tickClock();
  if (!reduce) setInterval(tickClock, 20000);

  /* ---------- SESSION LOG (hero-memory pass) ----------
     The DATA pane's session section renders the trail the kit's
     writer keeps in sessionStorage: the pages this visitor has
     actually opened this session, in order, with the real time
     each was opened. Titles are the pages' own <title> heads (the
     shared ": Darek Anderson" suffix dropped); a path with no
     title on record shows as itself. Consecutive duplicates
     collapse at render as well as at write. Everything is read
     locally and rendered locally — nothing leaves the browser. */
  var PAGE_TITLES = {
    "index.html": "Home",
    "notes.html": "Field Notes",
    "study.html": "From The Study",
    "story.html": "The Researcher",
    "resume.html": "Resume",
    "contact.html": "Contact",
    "search.html": "Search",
    "cds.html": "The CD Rack",
    "arcade.html": "The Arcade",
    "news.html": "News",
    "updates.html": "Project Updates",
    "businesses.html": "Businesses",
    "editor.html": "Site Editor",
    "work/andola.html": "Andola",
    "work/backseat.html": "Backseat",
    "work/bookvera.html": "Bookvera",
    "work/dowser.html": "Dowser",
    "work/carolina-trade-sites.html": "Carolina Trade Sites",
    "work/deal-snipers.html": "Deal Snipers",
    "work/neverreteach.html": "NeverReteach",
    "work/continuous-ai.html": "Continuous AI",
    "work/muse-pc.html": "Muse PC",
    "work/frontier.html": "Frontier",
    "work/wildclash.html": "WildClash Arena"
  };
  function renderSession() {
    var list = document.getElementById("pip-session-list");
    var empty = document.getElementById("pip-session-empty");
    if (!list) return 0;
    var trail = [];
    try { trail = JSON.parse(sessionStorage.getItem("pip-trail") || "[]") || []; } catch (e) { trail = []; }
    if (!Array.isArray(trail)) trail = [];
    var rows = [];
    trail.forEach(function (en) {
      if (!en || typeof en.p !== "string" || typeof en.t !== "number") return;
      if (rows.length && rows[rows.length - 1].p === en.p) return;
      rows.push(en);
    });
    list.innerHTML = "";
    rows.forEach(function (en) {
      var d = new Date(en.t);
      function p2(v) { return (v < 10 ? "0" : "") + v; }
      var li = document.createElement("li");
      li.className = "pip-session-row";
      li.textContent = p2(d.getHours()) + ":" + p2(d.getMinutes()) + " — " + (PAGE_TITLES[en.p] || en.p);
      list.appendChild(li);
    });
    if (empty) empty.hidden = rows.length > 0;
    return rows.length;
  }
  renderSession();

  activateTab(0, false);
  selectDoor(0, null);

  window.__pipTest = {
    state: function () {
      return {
        on: device.classList.contains("pip-on"),
        tab: activeTab,
        tabName: tabs[activeTab].textContent,
        door: selected,
        visiblePane: panes[activeTab] && panes[activeTab].id,
        visibleDoor: doors.findIndex(function (d) { return !d.hidden; }),
        status: sbSel.length === 2 ? sbSel[0].textContent + " — " + sbSel[1].textContent : "",
        clock: clockEl ? clockEl.textContent : ""
      };
    },
    tab: function (i) { activateTab(i, false); },
    select: function (i) { selectDoor(i, null); },
    session: function () {
      var list = document.getElementById("pip-session-list");
      if (!list) return [];
      return Array.prototype.map.call(list.children, function (li) { return li.textContent; });
    }
  };
})();
