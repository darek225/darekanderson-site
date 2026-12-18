#!/usr/bin/env node
/* NAV + SEARCH BUILDER (2026-12-01, nav-search pass).
   One source of truth, re-runnable:
   1. Parses the Field Notes (article.note in notes.html) — the site's posts.
   2. Associates notes to projects by REAL mentions: the project's name
      (or its established alias) appearing in the note's title or body.
      No name, no association. Nothing is invented.
   3. Injects a "Posts about <Project>" section into each project page
      (and a combined section into businesses.html), between markers so
      re-runs replace rather than duplicate. Zero posts = no section.
   4. Injects project back-links into the matched notes in notes.html.
   5. Builds assets/search-index.json (pages split by heading + notes)
      for the client-side search on search.html.
   Run: node scripts/build-nav-search.js   (from the repo root) */
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const read = p => fs.readFileSync(path.join(ROOT, p), "utf8");
const write = (p, s) => fs.writeFileSync(path.join(ROOT, p), s);

function decodeEntities(s) {
  return s
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&rsquo;/g, "’").replace(/&lsquo;/g, "‘")
    .replace(/&ldquo;/g, "“").replace(/&rdquo;/g, "”")
    .replace(/&mdash;/g, "—").replace(/&ndash;/g, "–")
    .replace(/&hellip;/g, "…").replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"').replace(/&amp;/g, "&");
}
function stripTags(s) {
  return decodeEntities(String(s).replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}
function excerpt(text, n) {
  if (text.length <= n) return text;
  const cut = text.slice(0, n);
  const sp = cut.lastIndexOf(" ");
  return (sp > 40 ? cut.slice(0, sp) : cut) + "…";
}
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/* ---------------- projects ---------------- */
const PROJECTS = [
  { slug: "dowser",              name: "Dowser",              page: "work/dowser.html",              pats: [/\bDowser\b/i] },
  { slug: "andola",              name: "Andola",              page: "work/andola.html",              pats: [/\bAndola\b/i] },
  { slug: "backseat",            name: "Backseat",            page: "work/backseat.html",            pats: [/\bBackseat\b/i] },
  { slug: "bookvera",            name: "Bookvera",            page: "work/bookvera.html",            pats: [/\bBookvera\b/i] },
  { slug: "carolina-trade-sites",name: "Carolina Trade Sites",page: "work/carolina-trade-sites.html",pats: [/\bCarolina Trade Sites\b/i, /\bCTS\b/] },
  { slug: "deal-snipers",        name: "Deal Snipers",        page: "work/deal-snipers.html",        pats: [/\bDeal Snipers\b/i] },
  { slug: "frontier",            name: "Frontier",            page: "work/frontier.html",            pats: [/\bFrontier\b/] },
  { slug: "muse-pc",             name: "Muse PC",             page: "work/muse-pc.html",             pats: [/\bMuse PC\b/i] },
  { slug: "continuous-ai",       name: "Continuous AI",       page: "work/continuous-ai.html",       pats: [/\bContinuous AI\b/i] },
  { slug: "neverreteach",        name: "NeverReteach",        page: "work/neverreteach.html",        pats: [/\bNeverReteach\b/i] },
  { slug: "wildclash",           name: "WildClash",           page: "work/wildclash.html",           pats: [/\bWildClash\b/i] },
  { slug: "subboard",            name: "SubBoard",            page: "work/subboard.html",            pats: [/\bSubBoard\b/i] },
  { slug: "longrun-bench",       name: "LongRun Bench",       page: "work/longrun-bench.html",       pats: [/\bLongRun Bench\b/i] },
  { slug: "switchyard",          name: "Switchyard",          page: "work/switchyard.html",          pats: [/\bSwitchyard\b/i] },
  { slug: "excision",            name: "Excision",            page: "work/excision.html",            pats: [/\bExcision\b/i] },
];
const bySlug = Object.fromEntries(PROJECTS.map(p => [p.slug, p]));

/* ---------------- parse notes ---------------- */
const notesHtml = read("notes.html");
const notes = [];
{
  const re = /<article class="note" id="([^"]+)" data-tags="([^"]*)">([\s\S]*?)<\/article>/g;
  let m;
  while ((m = re.exec(notesHtml))) {
    const [, id, tags, body] = m;
    const date = stripTags((body.match(/<p class="note-date">([\s\S]*?)<\/p>/) || [])[1] || "");
    const title = stripTags((body.match(/<h3 class="note-title">([\s\S]*?)<\/h3>/) || [])[1] || "");
    const paras = [...body.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(x => stripTags(x[1])).filter(Boolean);
    notes.push({ id, date, title, tags: tags.split(/\s+/).filter(Boolean), text: paras.join(" "), projects: [] });
  }
}
for (const n of notes) {
  const hay = n.title + " " + n.text;
  for (const p of PROJECTS) if (p.pats.some(rx => rx.test(hay))) n.projects.push(p.slug);
}
const postsFor = slug => notes.filter(n => n.projects.includes(slug));

/* ---------------- assets/project-posts.json ---------------- */
write("assets/project-posts.json", JSON.stringify({
  generated: "scripts/build-nav-search.js",
  rule: "A note belongs to a project when the project name (or established alias) appears in the note title or body.",
  projects: Object.fromEntries(PROJECTS.map(p => [p.slug, {
    name: p.name, page: p.page,
    posts: postsFor(p.slug).map(n => ({ id: n.id, date: n.date, title: n.title, tags: n.tags, url: "notes.html#" + n.id })),
  }])),
  notes: Object.fromEntries(notes.map(n => [n.id, n.projects])),
}, null, 1) + "\n");

/* ---------------- inject sections into project pages ---------------- */
const START = "<!-- project-posts:start (generated by scripts/build-nav-search.js) -->";
const END = "<!-- project-posts:end -->";
function replaceMarked(html, block) {
  const i = html.indexOf(START), j = html.indexOf(END);
  if (i !== -1 && j !== -1) return html.slice(0, i) + block + html.slice(j + END.length);
  return html;
}
function ensureCss(html, href) {
  if (html.includes("project-posts.css")) return html;
  return html.replace(/(<link rel="stylesheet" href="[^"]*pass3\.css">)/, '$1<link rel="stylesheet" href="' + href + '">');
}
function postItem(n, prefix, projectName) {
  const tags = n.tags.map(t => "#" + t).join(" ");
  return '      <li class="pp-item">\n' +
    '        <p class="pp-meta"><time>' + esc(n.date) + "</time>" +
    (projectName ? ' · <a class="pp-proj" href="' + prefix + bySlug[n.projects.find(s => bySlug[s].name === projectName) || n.projects[0]].page + '">' + esc(projectName) + "</a>" : "") +
    (tags ? ' · <span class="pp-tags">' + esc(tags) + "</span>" : "") + "</p>\n" +
    '        <h3 class="pp-head"><a href="' + prefix + "notes.html#" + n.id + '">' + esc(n.title) + "</a></h3>\n" +
    '        <p class="pp-excerpt">' + esc(excerpt(n.text, 180)) + "</p>\n" +
    "      </li>";
}
let sectionLog = [];
/* The span regex eats the whitespace run before START as well: clearing
   with a plain slice left that whitespace behind and the re-insert added
   another line, so every re-run grew the file by one blank line. */
const SPAN_RE = /\s*<!-- project-posts:start[\s\S]*?<!-- project-posts:end -->/;
for (const p of PROJECTS) {
  if (p.noSection) { sectionLog.push(p.slug + ": SKIPPED (page excluded from edits) — " + postsFor(p.slug).length + " posts exist"); continue; }
  const list = postsFor(p.slug);
  let html = read(p.page);
  if (SPAN_RE.test(html)) html = html.replace(SPAN_RE, ""); // clear any previous block first
  if (list.length) {
    const block = START + "\n" +
      '  <section class="project-posts" aria-labelledby="pp-title-' + p.slug + '">\n' +
      '    <h2 class="pp-title" id="pp-title-' + p.slug + '">Posts about ' + esc(p.name) + "</h2>\n" +
      '    <p class="pp-sub">' + list.length + (list.length === 1 ? " post" : " posts") + ' from <a href="../notes.html">Field Notes</a> mention' + (list.length === 1 ? "s" : "") + " " + esc(p.name) + " by name.</p>\n" +
      '    <ul class="pp-list">\n' +
      list.map(n => postItem(n, "../", null)).join("\n") + "\n" +
      "    </ul>\n  </section>\n  " + END;
    if (!html.includes("</main>")) throw new Error("no </main> in " + p.page);
    html = html.replace("</main>", "\n  " + block + "\n  </main>");
    html = ensureCss(html, "../assets/project-posts.css");
    sectionLog.push(p.slug + ": " + list.length + " posts");
  } else {
    sectionLog.push(p.slug + ": 0 posts — no section");
  }
  write(p.page, html);
}
/* businesses.html: combined Andola + Carolina Trade Sites */
{
  const bizSlugs = ["andola", "carolina-trade-sites"];
  const list = notes.filter(n => n.projects.some(s => bizSlugs.includes(s)));
  let html = read("businesses.html");
  html = replaceMarked(html, "");
  if (list.length) {
    const items = list.map(n => {
      const slug = n.projects.find(s => bizSlugs.includes(s));
      return postItem(n, "", bySlug[slug].name);
    }).join("\n");
    const block = START + "\n" +
      '<section class="project-posts" aria-labelledby="pp-title-businesses">\n' +
      '<h2 class="pp-title" id="pp-title-businesses">Posts about the businesses</h2>\n' +
      '<p class="pp-sub">' + list.length + ' posts from <a href="notes.html">Field Notes</a> mention Andola or Carolina Trade Sites by name.</p>\n' +
      '<ul class="pp-list">\n' + items + "\n</ul>\n</section>\n" + END;
    html = html.replace("</main>", block + "</main>");
    html = ensureCss(html, "assets/project-posts.css");
    sectionLog.push("businesses: " + list.length + " posts");
  }
  write("businesses.html", html);
}

/* ---------------- notes.html back-links ---------------- */
{
  let html = read("notes.html");
  const NSTART = "<!-- note-projects:start -->";
  const NEND = "<!-- note-projects:end -->";
  html = html.replace(new RegExp("\\s*" + NSTART.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[\\s\\S]*?" + NEND.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"), "");
  for (const n of notes) {
    if (!n.projects.length) continue;
    const links = n.projects.map(s => '<a class="np-chip" href="' + bySlug[s].page + '">' + esc(bySlug[s].name) + "</a>").join(" ");
    const label = n.projects.length === 1 ? "Project:" : "Projects:";
    const block = "\n          " + NSTART + '<p class="note-projects"><span class="np-label">' + label + "</span> " + links + "</p>" + NEND;
    const artRe = new RegExp('(<article class="note" id="' + n.id + '"[\\s\\S]*?)(\\s*</article>)');
    if (!artRe.test(html)) throw new Error("note article not found: " + n.id);
    html = html.replace(artRe, "$1" + block + "$2");
  }
  html = ensureCss(html, "assets/project-posts.css");
  write("notes.html", html);
}

/* ---------------- search index ---------------- */
/* Unlisted pages stay out of the index by construction: PAGES is an
   allowlist, and EXCLUDED_PAGES is a hard guard on top of it. basement.html
   is a hidden page (reached only through the developer console toy); it must
   never be indexed, listed, or swept in by a future edit to PAGES. */
const EXCLUDED_PAGES = new Set(["basement.html"]);
const PAGES = [
  "index.html", "news.html", "updates.html", "businesses.html", "notes.html",
  "story.html", "study.html", "resume.html", "contact.html",
  /* cmd-k pass: the CD rack, arcade, and search pages are real pages too;
     the command palette (and search) should be able to jump to them. */
  "cds.html", "arcade.html", "search.html",
  ...PROJECTS.map(p => p.page),
].filter(p => !EXCLUDED_PAGES.has(p));
function pageTitle(html) {
  const t = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
  return stripTags(t);
}
function cleanForIndex(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(new RegExp(START.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[\\s\\S]*?" + END.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"), " ")
    .replace(/<!--[\s\S]*?-->/g, " ");
}
const entries = [];
for (const page of PAGES) {
  const html = cleanForIndex(read(page));
  const title = pageTitle(html);
  const desc = stripTags((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
  const body = (html.match(/<body[^>]*>([\s\S]*?)<\/body>/) || [])[1] || html;
  entries.push({ k: "Page", t: title, h: "", u: page, x: excerpt(desc || stripTags(body), 180), b: (desc + " " + stripTags(body)).slice(0, 1500) });
  // sections by heading (notes.html skipped: its notes are indexed individually below)
  if (page === "notes.html") continue;
  const parts = body.split(/(<h[123][^>]*>[\s\S]*?<\/h[123]>)/g);
  let curHead = "", curAnchor = "";
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    const hm = part.match(/<h([123])([^>]*)>([\s\S]*?)<\/h\1>/);
    if (hm) {
      curHead = stripTags(hm[3]);
      const idm = hm[2].match(/id="([^"]+)"/);
      curAnchor = idm ? idm[1] : "";
      continue;
    }
    const text = stripTags(part);
    if (!text || text.length < 40 || !curHead) continue;
    let anchor = curAnchor;
    if (!anchor) { const anyId = part.match(/id="([^"]+)"/); if (anyId) anchor = anyId[1]; }
    entries.push({ k: "Section", t: title, h: curHead, u: page + (anchor ? "#" + anchor : ""), x: excerpt(text, 180), b: text.slice(0, 1200) });
  }
}
for (const n of notes) {
  entries.push({
    k: "Field Note", t: n.title, h: "Field Notes · " + n.date,
    u: "notes.html#" + n.id, x: excerpt(n.text, 180), b: n.text.slice(0, 1500),
    p: n.projects.map(s => bySlug[s].name),
  });
}
/* CD albums (cmd-k pass): one entry per album from the same data file the
   CD room itself renders (assets/cds-data.json, built by build-cds.js).
   The palette jumps to the CD room; there is no per-album deep link. */
{
  const cdsFile = path.join(ROOT, "assets/cds-data.json");
  if (fs.existsSync(cdsFile)) {
    const cds = JSON.parse(read("assets/cds-data.json"));
    for (const a of cds.albums || []) {
      const tracks = (a.tracks || []).length;
      entries.push({
        k: "Album", t: a.album, h: a.artist + (a.year ? " · " + a.year : ""),
        u: "cds.html",
        x: (a.genre || "") + (tracks ? " · " + tracks + " tracks · 30-second previews" : ""),
        b: (a.artist + " " + a.album + " " + (a.genre || "") + " " + (a.genreRaw || "") + " " + (a.note || "")).slice(0, 1200),
      });
    }
  }
}
write("assets/search-index.json", JSON.stringify({ generated: "scripts/build-nav-search.js", entries }, null, 0) + "\n");

/* ---------------- summary ---------------- */
console.log("notes parsed:", notes.length);
console.log(sectionLog.join("\n"));
console.log("search entries:", entries.length, "| index bytes:", fs.statSync(path.join(ROOT, "assets/search-index.json")).size);
console.log("notes with >=1 project:", notes.filter(n => n.projects.length).length);
