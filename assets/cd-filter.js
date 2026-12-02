/* CD RACK GENRE FILTER + SORT (cd-spotify pass, 2026-12-02).
   Shared by the 3D scene and the 2D fallback on cds.html. Renders genre
   chips (All + one per genre bucket present in assets/cds-data.json,
   with counts) into both stages' filter bars, owns the filter state,
   and broadcasts it as a "cdr:filter" window event; each stage applies
   it in its own way (2D re-renders its rack, 3D shelves its discs).
   Sort cycles RACK (built order) -> ARTIST A-Z -> YEAR. The featured
   TOP SONG THIS WEEK disc stays pinned first under every sort. */
(function () {
  "use strict";
  var state = { genre: "All", sort: "rack" };
  window.__cdrFilter = state;

  var SORTS = [
    { id: "rack", label: "SORT: RACK" },
    { id: "artist", label: "SORT: ARTIST A-Z" },
    { id: "year", label: "SORT: YEAR" }
  ];

  function broadcast() {
    window.dispatchEvent(new CustomEvent("cdr:filter", {
      detail: { genre: state.genre, sort: state.sort }
    }));
  }

  /* Pure ordering helper, shared semantics for both stages. Featured
     first, then the active sort; genre filtering is the caller's job. */
  function orderAlbums(albums, sort) {
    var list = albums.map(function (album, index) { return { album: album, index: index }; });
    function featuredFirst(a, b) {
      return (b.album.featured ? 1 : 0) - (a.album.featured ? 1 : 0);
    }
    if (sort === "artist") {
      list.sort(function (a, b) {
        return featuredFirst(a, b) ||
          String(a.album.artist).localeCompare(String(b.album.artist)) ||
          String(a.album.album).localeCompare(String(b.album.album));
      });
    } else if (sort === "year") {
      list.sort(function (a, b) {
        var ya = a.album.year || 9999, yb = b.album.year || 9999;
        return featuredFirst(a, b) || (ya - yb) ||
          String(a.album.artist).localeCompare(String(b.album.artist));
      });
    }
    return list;
  }
  window.__cdrOrderAlbums = orderAlbums;

  function genreCounts(albums) {
    var counts = new Map();
    albums.forEach(function (a) {
      var g = a.genre || "Other";
      counts.set(g, (counts.get(g) || 0) + 1);
    });
    return Array.from(counts.entries()).sort(function (x, y) {
      return y[1] - x[1] || x[0].localeCompare(y[0]);
    });
  }

  function renderChips(container, albums) {
    if (!container) return;
    container.innerHTML = "";
    var mk = function (label, genre, count) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "cdr-chip";
      b.textContent = label + " (" + count + ")";
      b.setAttribute("aria-pressed", state.genre === genre ? "true" : "false");
      b.addEventListener("click", function () {
        state.genre = genre;
        syncPressed();
        broadcast();
      });
      container.appendChild(b);
    };
    mk("ALL", "All", albums.length);
    genreCounts(albums).forEach(function (e) { mk(e[0].toUpperCase(), e[0], e[1]); });
  }

  var chipHosts = [];
  function syncPressed() {
    chipHosts.forEach(function (host) {
      Array.prototype.forEach.call(host.querySelectorAll(".cdr-chip"), function (b) {
        var on = (state.genre === "All" && b.textContent.indexOf("ALL (") === 0) ||
          b.textContent.indexOf(state.genre.toUpperCase() + " (") === 0;
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    });
  }

  function wireSort(btn) {
    if (!btn) return;
    btn.addEventListener("click", function () {
      var i = SORTS.findIndex(function (s) { return s.id === state.sort; });
      var next = SORTS[(i + 1) % SORTS.length];
      state.sort = next.id;
      document.querySelectorAll(".cdr-sort-btn").forEach(function (b) { b.textContent = next.label; });
      broadcast();
    });
  }

  function init(albums) {
    var hosts = [document.getElementById("cdr3d-genre-chips"), document.getElementById("cdr-genre-chips")]
      .filter(Boolean);
    chipHosts = hosts;
    hosts.forEach(function (h) { renderChips(h, albums); });
    wireSort(document.getElementById("cdr3d-sort-btn"));
    wireSort(document.getElementById("cdr-sort-btn"));
  }

  fetch("assets/cds-data.json", { cache: "no-cache" })
    .then(function (r) { return r.ok ? r.json() : { albums: [] }; })
    .catch(function () { return { albums: [] }; })
    .then(function (data) { init((data && data.albums) || []); });
})();
