#!/usr/bin/env node
/* CD PLAYER STATE-MACHINE HARNESS (cd-rack pass).
   Exercises createPlayerCore from assets/cd-rack.js against a stub
   audio adapter: insert -> play -> pause -> next -> prev -> stop ->
   trackEnded -> eject, asserting status + adapter calls at each step.
   Run: node scripts/test-cd-player.js */
"use strict";
const { createPlayerCore } = require("../assets/cd-rack.js");

let pass = 0, fail = 0;
function eq(name, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok) { pass++; console.log("  PASS " + name); }
  else { fail++; console.log("  FAIL " + name + ": got " + JSON.stringify(got) + ", want " + JSON.stringify(want)); }
}

function stubAdapter() {
  const calls = [];
  return {
    calls,
    load(url) { calls.push(["load", url]); },
    play() { calls.push(["play"]); },
    pause() { calls.push(["pause"]); },
    seek(t) { calls.push(["seek", t]); },
    unload() { calls.push(["unload"]); },
    last() { return calls[calls.length - 1]; }
  };
}

const album = {
  artist: "Test Artist", album: "Test Album", year: 2000,
  tracks: [1, 2, 3].map(n => ({ n, title: "Track " + n, ms: 200000, previewUrl: "https://example.com/p" + n + ".m4a" }))
};

const a = stubAdapter();
const p = createPlayerCore(a, null);

eq("starts EMPTY", p.snapshot().status, "EMPTY");
eq("play with no disc refused", p.play(), false);
eq("eject with no disc refused", p.eject(), false);
eq("insert empty album refused", p.insert({ artist: "X", album: "Y", tracks: [] }), false);
eq("still EMPTY", p.snapshot().status, "EMPTY");

eq("insert ok", p.insert(album), true);
eq("after insert LOADED", p.snapshot().status, "LOADED");
eq("insert loaded track 1 preview", a.last(), ["load", "https://example.com/p1.m4a"]);
eq("trackIndex 0", p.snapshot().trackIndex, 0);

eq("play ok", p.play(), true);
eq("PLAYING", p.snapshot().status, "PLAYING");
eq("adapter play called", a.last(), ["play"]);

eq("pause ok", p.pause(), true);
eq("PAUSED", p.snapshot().status, "PAUSED");
eq("toggle resumes", p.toggle(), true);
eq("PLAYING again", p.snapshot().status, "PLAYING");

p.next();
eq("next while playing: track 2", p.snapshot().trackIndex, 1);
eq("next while playing: still PLAYING", p.snapshot().status, "PLAYING");
eq("next loaded track 2 preview", a.calls[a.calls.length - 2], ["load", "https://example.com/p2.m4a"]);

p.pause();
p.next();
eq("next while paused: track 3", p.snapshot().trackIndex, 2);
eq("next while paused: not playing", p.snapshot().status, "LOADED");

p.prev(1);
eq("prev (elapsed 1s): back to track 2", p.snapshot().trackIndex, 1);
p.play();
p.prev(10);
eq("prev (elapsed 10s): restarts same track", p.snapshot().trackIndex, 1);
eq("prev restart seeks 0", a.calls[a.calls.length - 2], ["seek", 0]);
eq("prev restart keeps PLAYING", p.snapshot().status, "PLAYING");

p.stopPlayback();
eq("stop: LOADED", p.snapshot().status, "LOADED");
eq("stop: same track", p.snapshot().trackIndex, 1);

p.play();
p.trackEnded();
eq("trackEnded mid-album: advances", p.snapshot().trackIndex, 2);
eq("trackEnded mid-album: keeps playing", p.snapshot().status, "PLAYING");
p.trackEnded();
eq("trackEnded on last track: back to track 1", p.snapshot().trackIndex, 0);
eq("trackEnded on last track: LOADED (stopped)", p.snapshot().status, "LOADED");

p.next(); p.next();
eq("walked to last track", p.snapshot().trackIndex, 2);
p.next();
eq("next on last track: wraps to track 1 stopped", [p.snapshot().trackIndex, p.snapshot().status], [0, "LOADED"]);

p.play();
eq("eject ok", p.eject(), true);
eq("after eject EMPTY", p.snapshot().status, "EMPTY");
eq("eject unloaded adapter", a.last(), ["unload"]);
eq("snapshot track null after eject", p.snapshot().track, null);

console.log(`\n${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
