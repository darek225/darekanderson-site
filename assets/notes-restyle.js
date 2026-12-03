/* NOTES RESTYLE (Dec 3) — per-note template re-roll for the Field Notes
   index, an overnight edit Darek approved. Consumes the post-templates
   registry (window.POST_TEMPLATES) exactly as published;
   post-templates.js itself is NOT modified.

   Each article.note gets a silver Win95 chrome bar injected at the
   bottom of the card: a template-name readout and a RESTYLE button.
   A roll picks a random OTHER template from the 31-entry registry and
   applies it to that card only, using the same inline-style recipe
   post-templates.js apply() uses (CSS vars, texture background, font
   pairing, pt-tag line). The choice persists per note in localStorage
   ("notes-restyle-v1": {noteId: templateId}), so a returning visitor
   finds their arrangement as they left it.

   RESET TEMPLATES (injected into the FILTER BY TAG group box) clears
   the saved choices AND the session re-roll flag, then reloads, so
   post-templates.js re-derives the published default assignment for
   every note.

   Interplay with the global RE-ROLL TEMPLATES button: that button is
   session-only chaos and still wins while it is on screen (readouts
   re-sync to whatever is actually displayed); saved per-note choices
   re-assert on the next load.

   Progressive enhancement only: this file injects every element it
   owns, so with no JS the control is absent and the notes render in
   their published default templates. */
(function () {
  "use strict";
  var KEY = "notes-restyle-v1";

  function load() {
    try {
      var m = JSON.parse(localStorage.getItem(KEY) || "{}");
      return m && typeof m === "object" ? m : {};
    } catch (e) { return {}; }
  }
  function save(map) {
    try { localStorage.setItem(KEY, JSON.stringify(map)); } catch (e) {}
  }
  function byId(T, id) {
    for (var i = 0; i < T.length; i++) if (T[i].id === id) return T[i];
    return null;
  }

  /* The per-card half of post-templates.js apply(), verbatim recipe.
     One deliberate difference: the .pt-tag accent colour is refreshed
     too (apply() only sets it at creation, so after a re-roll the tag
     kept the first template's colour). */
  function applyOne(el, t) {
    el.setAttribute("data-applied-template", t.id);
    el.style.setProperty("--pt-bg", t.bg);
    el.style.setProperty("--pt-ink", t.ink);
    el.style.setProperty("--pt-acc", t.acc);
    el.style.background = t.tex === "none" ? t.bg : "url(assets/textures/" + t.tex + ") , " + t.bg;
    el.style.backgroundColor = t.bg;
    el.style.color = t.ink;
    el.style.borderColor = t.acc;
    el.style.fontFamily = "'" + t.fb + "',sans-serif";
    var title = el.querySelector(".note-title");
    if (title) title.style.fontFamily = "'" + t.fd + "',serif";
    var tag = el.querySelector(".pt-tag");
    if (tag) {
      tag.style.color = t.acc;
      tag.textContent = "TEMPLATE: " + t.name.toUpperCase() + " // " + t.orn.toUpperCase();
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var T = window.POST_TEMPLATES;
    if (!T || !T.length) return;
    var saved = load();
    var readouts = [];

    [].slice.call(document.querySelectorAll("article.note")).forEach(function (el) {
      /* saved choice wins over the default/session assignment */
      var want = el.id && saved[el.id] ? byId(T, saved[el.id]) : null;
      if (want && el.getAttribute("data-applied-template") !== want.id) applyOne(el, want);

      var bar = document.createElement("div");
      bar.className = "nr-bar";
      var label = document.createElement("span");
      label.className = "nr-label";
      label.textContent = "TEMPLATE:";
      var name = document.createElement("span");
      name.className = "nr-name";
      var cur = byId(T, el.getAttribute("data-applied-template"));
      name.textContent = cur ? cur.name : (el.getAttribute("data-applied-template") || "");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nr-btn";
      btn.textContent = "RESTYLE";
      var titleEl = el.querySelector(".note-title");
      btn.setAttribute("aria-label",
        "Restyle this note with a random template" +
        (titleEl ? ": " + titleEl.textContent.replace(/\s+/g, " ").trim() : ""));
      btn.addEventListener("click", function () {
        var curId = el.getAttribute("data-applied-template");
        var pool = T.filter(function (t) { return t.id !== curId; });
        var t = pool[Math.floor(Math.random() * pool.length)];
        applyOne(el, t);
        name.textContent = t.name;
        if (el.id) {
          var map = load();
          map[el.id] = t.id;
          save(map);
        }
      });
      bar.appendChild(label);
      bar.appendChild(name);
      bar.appendChild(btn);
      el.appendChild(bar);
      readouts.push({ el: el, name: name });
    });

    /* the global re-roll re-styles everything for the session; keep the
       readouts honest about what is actually on screen. post-templates'
       own click listener was registered before this one, so it has
       already run by the time this fires. */
    var rr = document.getElementById("pt-reroll");
    if (rr) rr.addEventListener("click", function () {
      readouts.forEach(function (r) {
        var t = byId(T, r.el.getAttribute("data-applied-template"));
        if (t) r.name.textContent = t.name;
      });
    });

    /* reset: back to the published default assignment for all notes */
    var group = document.querySelector(".n95-group");
    if (group) {
      var rb = document.createElement("button");
      rb.type = "button";
      rb.className = "nr-reset";
      rb.textContent = "RESET TEMPLATES";
      rb.setAttribute("aria-label", "Reset all notes to their default templates");
      rb.addEventListener("click", function () {
        try { localStorage.removeItem(KEY); } catch (e) {}
        try { sessionStorage.removeItem("pt-reroll"); } catch (e) {}
        location.reload();
      });
      group.appendChild(rb);
    }

    window.__nrTest = {
      saved: load,
      applied: function () {
        return [].map.call(document.querySelectorAll("article.note"), function (e) {
          return e.id + "=" + e.getAttribute("data-applied-template");
        });
      }
    };
  });
})();
