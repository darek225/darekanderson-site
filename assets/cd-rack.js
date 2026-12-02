/* THE CD RACK (cd-rack pass, 2026-12-01).
   Rack of CSS-3D discs + a retro CD player. Audio is 30-second preview
   streams resolved at build time into assets/cds-data.json by
   scripts/build-cds.js. Playback only ever starts from a user action
   (insert + play, or a transport click). No autoplay.

   The transport logic lives in createPlayerCore(), a pure state
   machine over an audio adapter, so scripts/test-cd-player.js can
   exercise insert -> play -> next -> eject headlessly in Node. */
(function () {
  "use strict";

  /* ================= player core (DOM-free, testable) ================= */
  function createPlayerCore(adapter, onChange) {
    var state = { status: "EMPTY", album: null, trackIndex: 0 };
    function track() { return state.album ? state.album.tracks[state.trackIndex] : null; }
    function snapshot() {
      return { status: state.status, album: state.album, trackIndex: state.trackIndex, track: track() };
    }
    function emit() { if (onChange) onChange(snapshot()); }
    function loadCurrent(autoplay) {
      var t = track();
      if (!t) return;
      adapter.load(t.previewUrl);
      if (autoplay) { adapter.play(); state.status = "PLAYING"; }
    }
    return {
      snapshot: snapshot,
      insert: function (album, startTrack) {
        if (!album || !album.tracks || !album.tracks.length) return false;
        state.album = album;
        state.trackIndex = Math.min(Math.max(startTrack || 0, 0), album.tracks.length - 1);
        state.status = "LOADED";
        loadCurrent(false);
        emit();
        return true;
      },
      play: function () {
        if (!state.album) return false;
        adapter.play();
        state.status = "PLAYING";
        emit();
        return true;
      },
      pause: function () {
        if (state.status !== "PLAYING") return false;
        adapter.pause();
        state.status = "PAUSED";
        emit();
        return true;
      },
      toggle: function () {
        return state.status === "PLAYING" ? this.pause() : this.play();
      },
      stopPlayback: function () {
        if (!state.album) return false;
        adapter.pause();
        adapter.seek(0);
        if (state.status !== "LOADED") { state.status = "LOADED"; }
        emit();
        return true;
      },
      next: function () {
        if (!state.album) return false;
        var wasPlaying = state.status === "PLAYING";
        if (state.trackIndex < state.album.tracks.length - 1) {
          state.trackIndex++;
          loadCurrent(wasPlaying);
          if (!wasPlaying) state.status = "LOADED";
        } else {
          state.trackIndex = 0;
          adapter.pause(); adapter.seek(0);
          loadCurrent(false);
          state.status = "LOADED";
        }
        emit();
        return true;
      },
      prev: function (elapsedSec) {
        if (!state.album) return false;
        var wasPlaying = state.status === "PLAYING";
        if (elapsedSec > 3 || state.trackIndex === 0) {
          adapter.seek(0);
          if (wasPlaying) adapter.play();
        } else {
          state.trackIndex--;
          loadCurrent(wasPlaying);
          if (!wasPlaying) state.status = "LOADED";
        }
        emit();
        return true;
      },
      trackEnded: function () {
        if (!state.album) return false;
        if (state.trackIndex < state.album.tracks.length - 1) return this.next();
        state.trackIndex = 0;
        loadCurrent(false);
        state.status = "LOADED";
        emit();
        return true;
      },
      eject: function () {
        if (!state.album) return false;
        adapter.pause();
        adapter.unload();
        state = { status: "EMPTY", album: null, trackIndex: 0 };
        emit();
        return true;
      }
    };
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { createPlayerCore: createPlayerCore };
  }
  if (typeof window !== "undefined") {
    window.CDRackCore = { createPlayerCore: createPlayerCore };
  }
  if (typeof document === "undefined") return;

  /* ================= browser layer (2D fallback) =================
     Started on demand by the boot script in cds.html when WebGL is
     unavailable, the visitor prefers reduced motion, or the 3D
     module fails to load. The 3D layer (assets/cd-rack-3d.js) uses
     the same createPlayerCore via window.CDRackCore. */
  function startFallback2D() {
    if (startFallback2D._started) return;
    startFallback2D._started = true;
    var stageEl = document.getElementById("cdr-fallback-stage");
    if (stageEl) stageEl.hidden = false;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById(id); };
  var rackEl = $("cdr-rack"), emptyEl = $("cdr-rack-empty");
  var playerEl = $("cdr-player"), pDisc = $("cdr-player-disc"), pFace = $("cdr-player-face"),
      pArt = $("cdr-player-art"), pRing = $("cdr-player-ring"), trayEmpty = $("cdr-tray-empty");
  var lcdMain = $("cdr-lcd-main"), lcdSub = $("cdr-lcd-sub"), lcdTrack = $("cdr-lcd-track"),
      lcdTime = $("cdr-lcd-time"), lcdState = $("cdr-lcd-state"), progFill = $("cdr-progress-fill");
  var infoEl = $("cdr-info"), infoImg = $("cdr-info-img"), infoAlbum = $("cdr-info-album"),
      infoArtist = $("cdr-info-artist"), infoYear = $("cdr-info-year"), infoGenre = $("cdr-info-genre"),
      infoCount = $("cdr-info-count"), infoNote = $("cdr-info-note"), tracksEl = $("cdr-tracks"),
      infoSpotify = $("cdr-info-spotify");
  var audio = $("cdr-audio");
  var albums = [], selected = -1, animating = false;
  var filterState = { genre: "All", sort: "rack" };

  /* Genre filter + sort, driven by assets/cd-filter.js via cdr:filter. */
  function visibleList() {
    var list = window.__cdrOrderAlbums
      ? window.__cdrOrderAlbums(albums, filterState.sort)
      : albums.map(function (album, index) { return { album: album, index: index }; });
    if (filterState.genre !== "All") {
      list = list.filter(function (e) { return (e.album.genre || "Other") === filterState.genre; });
    }
    return list;
  }
  window.addEventListener("cdr:filter", function (e) {
    filterState = e.detail || filterState;
    buildRack();
  });

  var adapter = {
    load: function (url) { audio.src = url; audio.load(); },
    play: function () { var p = audio.play(); if (p && p.catch) p.catch(function () {}); },
    pause: function () { audio.pause(); },
    seek: function (t) { try { audio.currentTime = t; } catch (e) {} },
    unload: function () { audio.removeAttribute("src"); audio.load(); }
  };
  var player = createPlayerCore(adapter, render);

  function fmt(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    return Math.floor(sec / 60) + ":" + ("0" + (sec % 60)).slice(-2);
  }
  function ringSVG(album, uid) {
    var label = (album.artist + " • " + album.album + " • " + album.year + " • ").toUpperCase();
    return '<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">' +
      '<defs><path id="rp' + uid + '" d="M 50,50 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"/></defs>' +
      '<text><textPath href="#rp' + uid + '">' + label.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</textPath></text></svg>";
  }
  function discFaceHTML(album, uid) {
    return '<div class="cdr-disc-art" style="background-image:url(&quot;' + album.artwork + '&quot;)"></div>' +
      '<div class="cdr-disc-sheen"></div><div class="cdr-disc-ring">' + ringSVG(album, uid) + "</div>" +
      '<div class="cdr-disc-title">' + album.album.replace(/</g, "&lt;") + "</div>" +
      '<div class="cdr-disc-hole"></div>';
  }

  function buildRack() {
    rackEl.innerHTML = "";
    var list = visibleList();
    list.forEach(function (entry) {
      var album = entry.album, i = entry.index;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cdr-slot" + (album.featured ? " is-featured" : "");
      btn.dataset.idx = i;
      btn.setAttribute("role", "listitem");
      btn.setAttribute("aria-pressed", selected === i ? "true" : "false");
      btn.setAttribute("aria-label", "Load " + album.album + " by " + album.artist + " (" + album.year + ") into the CD player");
      btn.innerHTML = '<div class="cdr-disc"><div class="cdr-disc-face">' + discFaceHTML(album, "r" + i) + "</div></div>" +
        (album.featured ? '<span class="cdr-badge">' + (album.badge || "FEATURED") + "</span>" : "");
      btn.addEventListener("click", function () { selectAndLoad(i); });
      if (!reduce) {
        btn.addEventListener("pointermove", function (e) {
          var r = btn.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          var disc = btn.querySelector(".cdr-disc");
          disc.style.setProperty("--ry", ((px - 0.5) * 44) + "deg");
          disc.style.setProperty("--rx", ((0.5 - py) * 36 + 4) + "deg");
          disc.style.setProperty("--ang", Math.atan2(py - 0.5, px - 0.5) * 180 / Math.PI + 90 + "deg");
          disc.style.setProperty("--mx", px * 100 + "%");
          disc.style.setProperty("--my", py * 100 + "%");
        });
        btn.addEventListener("pointerleave", function () {
          var disc = btn.querySelector(".cdr-disc");
          disc.style.removeProperty("--rx"); disc.style.removeProperty("--ry");
          disc.style.removeProperty("--ang"); disc.style.removeProperty("--mx"); disc.style.removeProperty("--my");
        });
      }
      rackEl.appendChild(btn);
    });
    emptyEl.hidden = list.length > 0;
    rackEl.hidden = list.length === 0;
  }

  function showInfo(i) {
    var album = albums[i];
    if (!album) { infoEl.hidden = true; return; }
    infoImg.src = album.artwork;
    infoImg.alt = "Album art for " + album.album + " by " + album.artist;
    infoAlbum.textContent = album.album;
    infoArtist.textContent = album.artist;
    infoYear.textContent = album.year;
    infoGenre.textContent = album.genre || "";
    infoCount.textContent = album.tracks.length + (album.tracks.length === 1 ? " track" : " tracks");
    if (infoSpotify) {
      if (album.spotifyUrl) { infoSpotify.href = album.spotifyUrl; infoSpotify.hidden = false; }
      else infoSpotify.hidden = true;
    }
    if (album.note) { infoNote.textContent = album.note; infoNote.hidden = false; }
    else infoNote.hidden = true;
    tracksEl.innerHTML = "";
    album.tracks.forEach(function (t, ti) {
      var li = document.createElement("li");
      li.textContent = t.title;
      var d = document.createElement("span");
      d.className = "cdr-track-dur";
      d.textContent = fmt(t.ms / 1000);
      li.appendChild(d);
      li.setAttribute("data-track", ti);
      li.addEventListener("click", function () {
        if (selected !== i) selectAndLoad(i, ti, true);
        else { player.insert(album, ti); player.play(); }
      });
      tracksEl.appendChild(li);
    });
    infoEl.hidden = false;
    markPlayingTrack();
  }

  function markPlayingTrack() {
    var snap = player.snapshot();
    Array.prototype.forEach.call(tracksEl.children, function (li) {
      var on = snap.album && selected >= 0 && albums[selected] === snap.album &&
        Number(li.getAttribute("data-track")) === snap.trackIndex && snap.status !== "EMPTY";
      li.classList.toggle("is-playing", !!on);
    });
  }

  function selectAndLoad(i, startTrack, autoplay) {
    if (animating) return;
    selected = i;
    Array.prototype.forEach.call(rackEl.children, function (el) {
      el.setAttribute("aria-pressed", Number(el.dataset.idx) === i ? "true" : "false");
    });
    showInfo(i);
    var album = albums[i];
    var snap = player.snapshot();
    if (snap.album === album && !autoplay) return; /* already loaded: info only */
    /* dress the player disc */
    pFace.querySelectorAll(".cdr-disc-art").forEach(function (n) { n.remove(); });
    var art = document.createElement("div");
    art.className = "cdr-disc-art";
    art.style.backgroundImage = "url(\"" + album.artwork + "\")";
    pFace.insertBefore(art, pFace.firstChild);
    pRing.innerHTML = ringSVG(album, "p");
    pDisc.hidden = false;
    trayEmpty.hidden = true;
    playerEl.classList.remove("is-ejecting");
    playerEl.classList.add("is-inserting");
    animating = true;
    setTimeout(function () {
      playerEl.classList.remove("is-inserting");
      animating = false;
      player.insert(album, startTrack || 0);
      if (autoplay) player.play();
    }, reduce ? 0 : 560);
  }

  function render(snap) {
    playerEl.classList.toggle("is-playing", snap.status === "PLAYING");
    if (!snap.album) {
      lcdMain.textContent = "READY";
      lcdSub.textContent = "NO DISC LOADED";
      lcdTrack.textContent = "TRK --/--";
      lcdTime.textContent = "0:00 / 0:30";
      lcdState.textContent = "STOP";
      progFill.style.width = "0%";
      pDisc.hidden = true;
      trayEmpty.hidden = false;
      return;
    }
    lcdMain.textContent = snap.album.artist.toUpperCase();
    lcdSub.textContent = (snap.track ? snap.track.title : snap.album.album).toUpperCase();
    lcdTrack.textContent = "TRK " + (snap.trackIndex + 1) + "/" + snap.album.tracks.length;
    lcdState.textContent = snap.status === "PLAYING" ? "PLAY" : snap.status === "PAUSED" ? "PAUSE" : "STOP";
    markPlayingTrack();
  }

  /* transport wiring */
  $("cdr-btn-play").addEventListener("click", function () { player.toggle(); });
  $("cdr-btn-stop").addEventListener("click", function () { player.stopPlayback(); });
  $("cdr-btn-next").addEventListener("click", function () { player.next(); });
  $("cdr-btn-prev").addEventListener("click", function () { player.prev(audio.currentTime || 0); });
  $("cdr-btn-eject").addEventListener("click", function () {
    if (animating || !player.snapshot().album) return;
    playerEl.classList.add("is-ejecting");
    animating = true;
    setTimeout(function () {
      player.eject();
      playerEl.classList.remove("is-ejecting");
      animating = false;
      selected = -1;
      Array.prototype.forEach.call(rackEl.children, function (el) { el.setAttribute("aria-pressed", "false"); });
    }, reduce ? 0 : 460);
  });

  audio.addEventListener("timeupdate", function () {
    var dur = audio.duration && isFinite(audio.duration) ? audio.duration : 30;
    lcdTime.textContent = fmt(audio.currentTime) + " / " + fmt(dur);
    progFill.style.width = (dur ? (audio.currentTime / dur) * 100 : 0) + "%";
  });
  audio.addEventListener("ended", function () { player.trackEnded(); });
  /* No play/pause event sync: the core is the source of truth, and
     load() fires pause-like events mid-transition that would corrupt it. */

  fetch("assets/cds-data.json", { cache: "no-cache" })
    .then(function (r) { return r.ok ? r.json() : { albums: [] }; })
    .catch(function () { return { albums: [] }; })
    .then(function (data) {
      albums = (data && data.albums) || [];
      buildRack();
      render(player.snapshot());
    });
  }
  window.__CDStartFallback = startFallback2D;
})();
