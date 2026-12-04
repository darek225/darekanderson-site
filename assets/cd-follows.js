/* THE CD PLAYER FOLLOWS YOU (cd-follows pass, 2026-12-03).
   Start a preview in the CD Room and the music follows you
   around the site: a small deck in the corner of every page
   with the current track, pause/resume, next, and close.

   MECHANISM — state handoff, because the honest limit of a
   static multi-page site is that an <audio> element cannot
   survive a navigation. What follows the visitor is the
   SESSION, not the sound: while the deck plays anywhere, this
   script keeps {albumIndex, trackIndex, position, playing,
   volume, queue} in sessionStorage (key cdf-state-v1), saved
   on transport events, once a second during playback, and on
   pagehide. Each new page that finds a live session rebuilds
   the player around it: same track, same position, playing if
   it was playing. The gap is one page load of silence, and if
   the browser refuses the programmatic resume (autoplay
   policy: no gesture in the new document yet), the deck shows
   a TAP TO RESUME state instead of failing silently — one tap
   and the session continues.

   THREE MODES, one per page family:
   - The CD Room (cds.html) runs OBSERVER mode: it never shows
     the mini-deck (the room IS the deck). It watches the shared
     #cdr-audio element, maps its src back to album/track via
     cds-data.json, and keeps the session saved. If a session
     already exists when the room loads, the room TAKES OVER:
     the saved album/track is loaded at the saved position via
     the room's own paths (window.__cdrFollow in the 3D module;
     the rack DOM in the 2D fallback), so returning to the room
     never double-plays — the mini-deck died with its page, and
     the room resumes the session itself.
   - Every other page runs MINI-DECK mode when (and only when)
     a session exists: no session, no DOM, no audio, no cost.
     Music can only ever start from the visitor's own action in
     the CD Room — there is no autoplay on a first page load.
   - No JS, no deck: the site is exactly as it was.

   The mini-deck's transport is the room's own state machine,
   window.CDRackCore (assets/cd-rack.js, loaded on demand only
   when a session exists), so next/end-of-album behaviour is the
   deck's by construction, not a copy of it. Volume is inherited
   from the room's knob via the saved state. */
(function () {
  "use strict";

  var KEY = "cdf-state-v1";
  var script = document.currentScript;
  if (!script || !script.src) {
    var all = document.getElementsByTagName("script");
    for (var i = all.length - 1; i >= 0; i--) {
      if (/cd-follows\.js/.test(all[i].src || "")) { script = all[i]; break; }
    }
  }
  var base = "";
  if (script && script.src) base = script.src.replace(/assets\/cd-follows\.js.*$/, "");
  var page = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  var isRoom = page === "cds.html";

  /* ---------------- session state ---------------- */
  function readState() {
    try {
      var raw = sessionStorage.getItem(KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || s.v !== 1 || typeof s.albumIndex !== "number" || !s.queue || !s.queue.length) return null;
      return s;
    } catch (e) { return null; }
  }
  function writeState(s) {
    try { s.updatedAt = Date.now(); sessionStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  }
  function clearState() {
    try { sessionStorage.removeItem(KEY); } catch (e) {}
  }

  function waitFor(pred, timeoutMs, stepMs) {
    return new Promise(function (resolve) {
      var t0 = Date.now();
      (function tick() {
        var hit = false;
        try { hit = !!pred(); } catch (e) {}
        if (hit) return resolve(true);
        if (Date.now() - t0 > timeoutMs) return resolve(false);
        setTimeout(tick, stepMs || 200);
      })();
    });
  }
  function seekWhenReady(audio, pos) {
    if (!(pos > 0)) return;
    function apply() {
      try {
        var d = audio.duration;
        var target = (d && isFinite(d)) ? Math.min(pos, Math.max(0, d - 0.25)) : pos;
        audio.currentTime = target;
      } catch (e) {}
    }
    if (audio.readyState >= 1) apply();
    else {
      var done = false;
      var onMeta = function () { if (!done) { done = true; apply(); } };
      audio.addEventListener("loadedmetadata", onMeta);
      setTimeout(onMeta, 3000); /* never wait forever on a stub */
    }
  }

  /* ---------------- data ---------------- */
  function loadAlbums() {
    return fetch(base + "assets/cds-data.json", { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; })
      .then(function (data) { return (data && data.albums) || null; });
  }
  function urlMap(albums) {
    var map = {};
    albums.forEach(function (album, ai) {
      album.tracks.forEach(function (t, ti) { map[t.previewUrl] = { albumIndex: ai, trackIndex: ti }; });
    });
    return map;
  }
  /* Validate a saved session against the current data. The
     queue (the album's preview URLs in deck order) is the
     identity check: if the saved track's URL no longer sits
     where the session says it does, re-resolve by URL across
     the whole catalogue; if it is gone entirely, the session
     is dead and gets dropped rather than mis-restored. */
  function resolveSession(s, albums) {
    var album = albums[s.albumIndex];
    if (album && album.tracks[s.trackIndex] &&
        album.tracks[s.trackIndex].previewUrl === s.queue[s.trackIndex]) return s;
    var wanted = s.queue[s.trackIndex];
    if (!wanted) return null;
    for (var ai = 0; ai < albums.length; ai++) {
      for (var ti = 0; ti < albums[ai].tracks.length; ti++) {
        if (albums[ai].tracks[ti].previewUrl === wanted) {
          s.albumIndex = ai; s.trackIndex = ti;
          s.queue = albums[ai].tracks.map(function (t) { return t.previewUrl; });
          return s;
        }
      }
    }
    return null;
  }

  /* ================= THE ROOM: observer + takeover ================= */
  function roomMode(albums) {
    var audio = document.getElementById("cdr-audio");
    if (!audio) return;
    var map = urlMap(albums);
    var pending = readState();
    /* While a takeover is in flight the observer stays muted:
       the room's own load path ejects before it inserts, and
       the eject's emptied/src-less moment must not be read as
       "the visitor stopped the music". */
    var muted = !!pending;

    function derive() {
      var src = audio.currentSrc || audio.src || "";
      var hit = src && map[src];
      if (!hit) return null;
      return {
        v: 1,
        albumIndex: hit.albumIndex,
        trackIndex: hit.trackIndex,
        position: audio.currentTime || 0,
        playing: !audio.paused && !audio.ended,
        volume: typeof audio.volume === "number" ? audio.volume : 0.8,
        queue: albums[hit.albumIndex].tracks.map(function (t) { return t.previewUrl; }),
        updatedAt: Date.now()
      };
    }
    function save() { if (muted) return; var s = derive(); if (s) writeState(s); }
    var lastSave = 0;
    audio.addEventListener("timeupdate", function () {
      var n = Date.now();
      if (n - lastSave >= 1000) { lastSave = n; save(); }
    });
    ["play", "pause", "seeked", "volumechange", "ended"].forEach(function (ev) {
      audio.addEventListener(ev, save);
    });
    audio.addEventListener("emptied", function () {
      /* the deck ejected: the session is over. Confirmed after
         a beat, because a bare src swap must not clear it. */
      setTimeout(function () {
        if (!muted && !(audio.currentSrc || audio.src)) clearState();
      }, 700);
    });
    window.addEventListener("pagehide", save);

    if (!pending) return;
    runRoomTakeover(pending, albums, audio).then(function () { muted = false; });
  }

  function runRoomTakeover(state, albums, audio) {
    state = resolveSession(state, albums);
    if (!state) { clearState(); return Promise.resolve(false); }
    /* Whichever room the visitor got — the 3D stage or the 2D
       fallback — the first one ready takes the session. The
       deck must still be empty when it fires: anything the
       visitor loaded themselves in the meantime wins. */
    /* The wait is long on purpose: the takeover is guarded by
       "the deck is still empty" and the session's own freshness,
       so arriving late is always safe, while giving up early on
       a slow device (or a busy one) would silently drop the
       visitor's music. On any healthy machine the room is
       running within seconds and this returns at once. */
    return waitFor(function () {
      return (window.__cdrFollow && window.__cdrBoot && window.__cdrBoot.stage === "running") ||
             twoDReady(state);
    }, 300000, 250).then(function () {
      return new Promise(function (resolve) {
        setTimeout(function () { resolve(); }, 900); /* let the room settle */
      });
    }).then(function () {
      if (window.__cdrFollow && window.__cdrBoot && window.__cdrBoot.stage === "running") {
        return takeover3D(state, audio);
      }
      if (twoDReady(state)) return takeover2D(state, albums, audio);
      return false;
    }).catch(function () { return false; });
  }
  function twoDReady(state) {
    var fb = document.getElementById("cdr-fallback-stage");
    return !!(fb && !fb.hidden &&
      document.querySelector('.cdr-slot[data-idx="' + state.albumIndex + '"]'));
  }
  function takeover3D(state, audio) {
    var hook = window.__cdrFollow;
    function attempt(n) {
      var snap = hook.snapshot();
      if (snap.albumIndex >= 0) return Promise.resolve(false); /* visitor's own load wins */
      return hook.takeover({
        albumIndex: state.albumIndex, trackIndex: state.trackIndex,
        position: state.position, playing: !!state.playing, volume: state.volume
      }).then(function (done) {
        if (done || n >= 3) return done;
        /* the room's load did not land (slow stage, busy main
           thread): retry while the deck is still empty. */
        return new Promise(function (res) { setTimeout(res, 1200); }).then(function () { return attempt(n + 1); });
      });
    }
    return attempt(1);
  }
  function takeover2D(state, albums, audio) {
    var album = albums[state.albumIndex];
    var slot = document.querySelector('.cdr-slot[data-idx="' + state.albumIndex + '"]');
    if (!slot || (audio.currentSrc || audio.src)) return Promise.resolve(false);
    slot.click(); /* selectAndLoad: dresses the disc, inserts track 0 */
    return waitFor(function () {
      return (audio.currentSrc || "") === album.tracks[0].previewUrl;
    }, 8000, 200).then(function (inTray) {
      if (!inTray) return false;
      var chain = Promise.resolve();
      if (state.trackIndex > 0) {
        chain = chain.then(function () {
          var li = document.querySelector('#cdr-tracks li[data-track="' + state.trackIndex + '"]');
          if (li) li.click(); /* inserts that track and plays it */
          return waitFor(function () {
            return (audio.currentSrc || "") === album.tracks[state.trackIndex].previewUrl;
          }, 6000, 200);
        }).then(function () {
          if (!state.playing) {
            var btn = document.getElementById("cdr-btn-play");
            if (btn) btn.click(); /* the li click autoplays; toggle back to pause */
          }
        });
      } else if (state.playing) {
        var btn = document.getElementById("cdr-btn-play");
        if (btn) btn.click();
      }
      return chain.then(function () {
        if (typeof state.volume === "number") {
          try { audio.volume = Math.min(1, Math.max(0, state.volume)); } catch (e) {}
        }
        seekWhenReady(audio, state.position || 0);
        /* honesty sync, same as the 3D path: if the browser
           refused the play (no gesture in this document yet),
           the LCD says PLAY while the element sits paused —
           toggle the core back to a truthful PAUSE. */
        return new Promise(function (resolve) {
          setTimeout(function () {
            var lcd = document.getElementById("cdr-lcd-state");
            if (state.playing && audio.paused && lcd && lcd.textContent === "PLAY") {
              var b = document.getElementById("cdr-btn-play");
              if (b) b.click();
            }
            resolve(true);
          }, 600);
        });
      });
    });
  }

  /* ================= EVERYWHERE ELSE: the mini-deck ================= */
  function loadCore() {
    if (window.CDRackCore) return Promise.resolve(true);
    return new Promise(function (resolve) {
      var s = document.createElement("script");
      s.src = base + "assets/cd-rack.js";
      s.onload = function () { resolve(!!window.CDRackCore); };
      s.onerror = function () { resolve(false); };
      document.head.appendChild(s);
    });
  }
  function loadCss() {
    if (document.querySelector('link[href$="assets/cd-follows.css"]')) return;
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = base + "assets/cd-follows.css";
    document.head.appendChild(l);
  }
  function fmt(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    return Math.floor(sec / 60) + ":" + ("0" + (sec % 60)).slice(-2);
  }

  function miniMode(state, albums) {
    state = resolveSession(state, albums);
    if (!state) { clearState(); return; }
    loadCore().then(function (ok) { if (ok) buildDeck(state, albums); });
  }

  function buildDeck(state, albums) {
    loadCss();
    var album = albums[state.albumIndex];
    var audio = document.createElement("audio");
    audio.preload = "auto";
    var closed = false;
    var pendingSeek = state.position || 0;
    var wantPlaying = !!state.playing;

    var adapter = {
      load: function (url) { audio.src = url; audio.load(); },
      play: function () { var p = audio.play(); if (p && p.catch) p.catch(function () {}); },
      pause: function () { audio.pause(); },
      seek: function (t) { try { audio.currentTime = t; } catch (e) {} },
      unload: function () { audio.removeAttribute("src"); audio.load(); }
    };

    var deck = document.createElement("div");
    deck.className = "cdf-deck";
    deck.id = "cdf-deck";
    deck.setAttribute("role", "region");
    deck.setAttribute("aria-label", "CD player, following you from the CD Room");
    deck.innerHTML =
      '<img class="cdf-art" alt="">' +
      '<div class="cdf-meta">' +
        '<div class="cdf-title"></div>' +
        '<div class="cdf-sub"></div>' +
        '<div class="cdf-time"><span class="cdf-clock"></span> <span class="cdf-state"></span></div>' +
        '<div class="cdf-prog"><div class="cdf-prog-fill"></div></div>' +
      '</div>' +
      '<div class="cdf-btns">' +
        '<button class="cdf-btn cdf-play" type="button" aria-label="Play or pause"></button>' +
        '<button class="cdf-btn cdf-next" type="button" aria-label="Next track">&#9197;</button>' +
        '<button class="cdf-btn cdf-close" type="button" aria-label="Close the mini player">&#10005;</button>' +
      '</div>' +
      '<button class="cdf-resume" type="button">&#9654; TAP TO RESUME</button>';
    var artEl = deck.querySelector(".cdf-art");
    var titleEl = deck.querySelector(".cdf-title");
    var subEl = deck.querySelector(".cdf-sub");
    var clockEl = deck.querySelector(".cdf-clock");
    var stateEl = deck.querySelector(".cdf-state");
    var fillEl = deck.querySelector(".cdf-prog-fill");
    var playBtn = deck.querySelector(".cdf-play");
    var nextBtn = deck.querySelector(".cdf-next");
    var closeBtn = deck.querySelector(".cdf-close");
    var resumeBtn = deck.querySelector(".cdf-resume");
    /* era accent where the page offers one */
    try {
      var acc = window.getComputedStyle(document.body).getPropertyValue("--accent").trim();
      if (acc) deck.style.setProperty("--cdf-accent", acc);
    } catch (e) {}
    document.body.appendChild(deck);
    document.body.appendChild(audio);

    var core = window.CDRackCore.createPlayerCore(adapter, render);

    function persist() {
      if (closed) return;
      var snap = core.snapshot();
      if (!snap.album) return;
      writeState({
        v: 1,
        albumIndex: albums.indexOf(snap.album),
        trackIndex: snap.trackIndex,
        position: audio.currentTime || 0,
        playing: snap.status === "PLAYING",
        volume: typeof audio.volume === "number" ? audio.volume : 0.8,
        queue: snap.album.tracks.map(function (t) { return t.previewUrl; }),
        updatedAt: Date.now()
      });
    }
    function render(snap) {
      if (!snap.album) return;
      artEl.src = snap.album.artwork || "";
      artEl.alt = "Album art for " + snap.album.album + " by " + snap.album.artist;
      titleEl.textContent = snap.track ? snap.track.title : snap.album.album;
      subEl.textContent = snap.album.artist + " — " + snap.album.album;
      stateEl.textContent =
        (snap.status === "PLAYING" ? "PLAYING" : snap.status === "PAUSED" ? "PAUSED" : "LOADED") +
        " · TRK " + (snap.trackIndex + 1) + "/" + snap.album.tracks.length;
      playBtn.innerHTML = snap.status === "PLAYING" ? "&#10074;&#10074;" : "&#9654;";
      tick();
      persist();
    }
    function tick() {
      var d = (audio.duration && isFinite(audio.duration)) ? audio.duration : 30;
      var t = audio.currentTime || 0;
      clockEl.textContent = fmt(t) + " / " + fmt(d);
      fillEl.style.width = (d ? Math.min(100, (t / d) * 100) : 0) + "%";
    }
    function setBlocked(on) {
      deck.classList.toggle("is-blocked", on);
    }
    function attemptPlay() {
      core.play();
      /* If the browser refuses (no gesture in this document
         yet), the element stays paused while the core says
         PLAYING. Give playback a fair window to actually start,
         then land the core truthfully on PAUSED and show the
         TAP TO RESUME state. A still-loading element gets one
         extension: a slow network is not a refusal, and the
         overlay must not cry wolf over a track that is about
         to start on its own. */
      var settled = false;
      var onPlaying = function () { settled = true; setBlocked(false); };
      audio.addEventListener("playing", onPlaying);
      var checks = 0;
      var check = function () {
        if (settled) { audio.removeEventListener("playing", onPlaying); return; }
        if (core.snapshot().status === "PLAYING" && audio.paused) {
          if (audio.readyState < 3 && checks < 2) { checks++; setTimeout(check, 2000); return; }
          audio.removeEventListener("playing", onPlaying);
          core.pause();
          setBlocked(true);
        }
      };
      setTimeout(check, 1400);
    }

    audio.addEventListener("loadedmetadata", function () {
      if (pendingSeek > 0) {
        var pos = pendingSeek;
        pendingSeek = 0;
        /* A position at/past the end means the preview finished
           during the navigation: advance the way the deck does.
           wantPlaying is consumed here so the advanced track's
           own loadedmetadata doesn't fire a second attempt; if
           the advance wrapped the album to a stop (last track),
           the session simply sits loaded, like the deck left it. */
        if (audio.duration && isFinite(audio.duration) && pos >= audio.duration - 0.3) {
          var wasPlaying = wantPlaying;
          wantPlaying = false;
          core.trackEnded();
          if (wasPlaying && core.snapshot().status === "PLAYING") attemptPlay();
          return;
        }
        seekWhenReady(audio, pos);
      }
      if (wantPlaying) { wantPlaying = false; attemptPlay(); }
      tick();
    });
    var lastTickSave = 0;
    audio.addEventListener("timeupdate", function () {
      tick();
      var n = Date.now();
      if (n - lastTickSave >= 1000) { lastTickSave = n; persist(); }
    });
    audio.addEventListener("ended", function () { core.trackEnded(); });
    audio.addEventListener("volumechange", persist);
    window.addEventListener("pagehide", persist);

    playBtn.addEventListener("click", function () {
      if (core.snapshot().status === "PLAYING") core.pause();
      else { setBlocked(false); core.play(); }
    });
    resumeBtn.addEventListener("click", function () {
      setBlocked(false);
      core.play(); /* inside the tap: the gesture the browser wanted */
    });
    nextBtn.addEventListener("click", function () {
      /* After a blocked resume the core sits on PAUSED, so next
         simply loads the next track the way the deck does; from
         PLAYING it keeps playing. Either way the core decides. */
      core.next();
    });
    closeBtn.addEventListener("click", function () {
      closed = true;
      try { audio.pause(); } catch (e) {}
      clearState();
      deck.remove();
      audio.remove();
    });

    if (typeof state.volume === "number") {
      try { audio.volume = Math.min(1, Math.max(0, state.volume)); } catch (e) {}
    }
    core.insert(album, state.trackIndex);
    render(core.snapshot());
    /* If metadata never arrives (stub network, dead URL), still
       honour a playing session with an attempt + blocked state. */
    setTimeout(function () {
      if (wantPlaying && audio.readyState === 0) { wantPlaying = false; attemptPlay(); }
    }, 3500);
  }

  /* ================= boot ================= */
  var initial = readState();
  if (isRoom) {
    loadAlbums().then(function (albums) { if (albums) roomMode(albums); });
  } else if (initial) {
    /* A session exists: the visitor started music in the room.
       Freshness guard: sessionStorage already dies with the
       tab; this just refuses to resurrect day-old state if a
       browser restored the storage. */
    if (Date.now() - (initial.updatedAt || 0) < 30 * 60 * 1000) {
      loadAlbums().then(function (albums) { if (albums) miniMode(initial, albums); });
    } else {
      clearState();
    }
  }
})();
