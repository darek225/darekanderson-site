/* RANDOMIZED POST TEMPLATE SYSTEM (Pass 2).
   Registry of named templates; each defines layout, font pairing, palette,
   texture, ornament, alignment, interactive-bg type — as data.
   ASSIGNMENT (static-site mechanism):
   - A post may carry data-template="<id>" (set at publish time) or
     data-seed="<string>" (hashed -> template). Explicit template wins.
   - Otherwise the template is derived from a hash of the post's own id,
     so a NEW post never defaults to one fixed look, and the choice is
     stable across reloads (no flicker, shareable).
   - Adjacency rule: walking posts in DOM order, if a post would repeat
     its predecessor's template, it is bumped to the next registry entry.
   - RE-ROLL: the "RE-ROLL TEMPLATES" button on notes.html re-rolls every
     post at random (adjacency rule still enforced) for this session only
     (sessionStorage), never rewriting the published HTML.
   All palettes were picked as readable pairs (dark-on-light or
   light-on-dark, >= ~7:1 for body text at these sizes). */
(function(){
"use strict";
var T=[
{id:"gloss-aero",name:"Glossy Aero",layout:"card",fd:"Nunito",fb:"Verdana",bg:"#eaf7ff",ink:"#12303f",acc:"#0b76c4",tex:"noise.svg",orn:"starburst",align:"left",ibg:"bubbles"},
{id:"paper-typewriter",name:"Typewriter Paper",layout:"sheet",fd:"Special Elite",fb:"Courier Prime",bg:"#fbf7ea",ink:"#2b2620",acc:"#a33327",tex:"paper-grain.svg",orn:"margin-rule",align:"left",ibg:"none"},
{id:"mainframe-fanfold",name:"Mainframe Fanfold",layout:"printout",fd:"IBM Plex Mono",fb:"IBM Plex Mono",bg:"#f4fff0",ink:"#14300f",acc:"#2e7d32",tex:"fanfold.svg",orn:"tractor-holes",align:"left",ibg:"none"},
{id:"scrapbook",name:"Scrapbook",layout:"taped-card",fd:"Caveat",fb:"Patrick Hand",bg:"#fffdf6",ink:"#4a3826",acc:"#c2571b",tex:"kraft.svg",orn:"washi-tape",align:"tilt-left",ibg:"none"},
{id:"geocities",name:"GeoCities Page",layout:"tiled-card",fd:"Archivo Black",fb:"Verdana",bg:"#000080",ink:"#ffffff",acc:"#ffff00",tex:"noise.svg",orn:"counter",align:"center",ibg:"teletext"},
{id:"textbook",name:"Textbook",layout:"chapter",fd:"PT Serif",fb:"PT Serif",bg:"#ffffff",ink:"#1f2937",acc:"#1d4ed8",tex:"none",orn:"highlighter",align:"left",ibg:"none"},
{id:"teletext",name:"Teletext",layout:"screen",fd:"VT323",fb:"VT323",bg:"#000000",ink:"#ffffff",acc:"#ffff00",tex:"none",orn:"mosaic",align:"left",ibg:"teletext"},
{id:"forum-subsilver",name:"Forum Subsilver",layout:"table-row",fd:"Tahoma",fb:"Verdana",bg:"#eef3f8",ink:"#22282e",acc:"#006699",tex:"none",orn:"post-icon",align:"left",ibg:"none"},
{id:"leather-metal",name:"Leather + Metal",layout:"stitched",fd:"Oswald",fb:"Tahoma",bg:"#efe2c4",ink:"#2e2418",acc:"#8a5a12",tex:"brushed-metal.svg",orn:"hazard",align:"left",ibg:"none"},
{id:"macos9-platinum",name:"Mac OS 9 Platinum",layout:"window",fd:"Work Sans",fb:"Tahoma",bg:"#eeeeee",ink:"#000000",acc:"#333399",tex:"noise.svg",orn:"titlebar",align:"left",ibg:"none"},
{id:"win95-desktop",name:"Windows 95 Desktop",layout:"window95",fd:"Silkscreen",fb:"Tahoma",bg:"#c0c0c0",ink:"#000000",acc:"#000080",tex:"noise.svg",orn:"titlebar95",align:"left",ibg:"none"},
{id:"xp-luna",name:"XP Luna",layout:"window",fd:"Tahoma",fb:"Tahoma",bg:"#ece9d8",ink:"#1c1c1c",acc:"#0058e6",tex:"none",orn:"titlebar",align:"left",ibg:"none"},
{id:"nextstep",name:"NeXTSTEP",layout:"bevel",fd:"Space Grotesk",fb:"Helvetica",bg:"#aaaaaa",ink:"#000000",acc:"#000000",tex:"concrete.svg",orn:"dock",align:"right-offset",ibg:"none"},
{id:"amiga-workbench",name:"Amiga Workbench",layout:"drawer",fd:"Work Sans",fb:"Verdana",bg:"#aabbcc",ink:"#000000",acc:"#ff8800",tex:"noise.svg",orn:"drawer-icon",align:"left",ibg:"none"},
{id:"dos-cga",name:"DOS / CGA",layout:"terminal",fd:"VT323",fb:"IBM Plex Mono",bg:"#000000",ink:"#00ff00",acc:"#ff00ff",tex:"none",orn:"prompt",align:"left",ibg:"none"},
{id:"brutalist-swiss",name:"Brutalist Swiss",layout:"raw-grid",fd:"Arial",fb:"Arial",bg:"#ffffff",ink:"#000000",acc:"#ff0000",tex:"none",orn:"none",align:"flush",ibg:"none"},
{id:"brutalist-concrete",name:"Brutalist Concrete",layout:"raw-block",fd:"Archivo Black",fb:"Verdana",bg:"#d8d8d8",ink:"#111111",acc:"#111111",tex:"concrete.svg",orn:"exposed-grid",align:"flush",ibg:"none"},
{id:"newspaper",name:"Newspaper",layout:"columns",fd:"Playfair Display",fb:"Old Standard TT",bg:"#fbf9f3",ink:"#191713",acc:"#8c1d18",tex:"paper-grain.svg",orn:"drop-cap",align:"justify",ibg:"none"},
{id:"medieval-parchment",name:"Medieval Parchment",layout:"scroll",fd:"IM Fell English",fb:"IM Fell English",bg:"#f3e5bd",ink:"#2e1f0e",acc:"#7a1f1f",tex:"paper-grain.svg",orn:"wax-seal",align:"center-narrow",ibg:"embers"},
{id:"imperial-seal",name:"Imperial Red/Gold",layout:"sealed",fd:"Noto Serif SC",fb:"Noto Serif SC",bg:"#7a1410",ink:"#ffe9b0",acc:"#ffd94d",tex:"noise.svg",orn:"seal",align:"center",ibg:"none"},
{id:"fallout-pipboy",name:"Fallout Pip-Boy",layout:"pipboy",fd:"IBM Plex Mono",fb:"IBM Plex Mono",bg:"#101c10",ink:"#7dff8a",acc:"#ffb000",tex:"noise.svg",orn:"rivets",align:"left",ibg:"ash"},
{id:"fallout-vault",name:"Fallout Vault Panel",layout:"vault-panel",fd:"IBM Plex Mono",fb:"Verdana",bg:"#1a2b1a",ink:"#c8ffd0",acc:"#ffb000",tex:"brushed-metal.svg",orn:"vault-badge",align:"left",ibg:"ash"},
{id:"source-console",name:"Source Console",layout:"console",fd:"IBM Plex Mono",fb:"IBM Plex Mono",bg:"#1f1f1f",ink:"#e8e8e8",acc:"#ff6600",tex:"none",orn:"tilde",align:"left",ibg:"dust"},
{id:"source-chapter",name:"Source Chapter Card",layout:"chapter-card",fd:"Work Sans",fb:"Verdana",bg:"#3d3d3d",ink:"#ffffff",acc:"#ff6600",tex:"noise.svg",orn:"loading-bar",align:"left",ibg:"dust"},
{id:"wiki-plain",name:"Wiki Plain",layout:"article",fd:"Georgia",fb:"Arial",bg:"#ffffff",ink:"#202122",acc:"#3366cc",tex:"none",orn:"edit-tag",align:"left",ibg:"none"},
{id:"card-catalog",name:"Card Catalog",layout:"catalog-card",fd:"Special Elite",fb:"Courier Prime",bg:"#fdf6dd",ink:"#3a3222",acc:"#a33327",tex:"paper-grain.svg",orn:"brass-label",align:"left",ibg:"none"},
{id:"grunge-xerox",name:"Grunge Zine",layout:"zine",fd:"Rubik Burned",fb:"Courier Prime",bg:"#e9e5d9",ink:"#171410",acc:"#a52a12",tex:"noise.svg",orn:"staples",align:"left",ibg:"none"},
{id:"psychedelia-poster",name:"Psychedelia Poster",layout:"poster",fd:"Fascinate Inline",fb:"PT Serif",bg:"#fdeed3",ink:"#33055c",acc:"#b3126e",tex:"swirl.svg",orn:"swirl",align:"left",ibg:"none"},
{id:"memphis-confetti",name:"Memphis Confetti",layout:"confetti",fd:"Bungee",fb:"Work Sans",bg:"#fff3e2",ink:"#141414",acc:"#c4006b",tex:"memphis.svg",orn:"confetti",align:"left",ibg:"none"},
{id:"frutiger-metro",name:"Frutiger Metro",layout:"tiles",fd:"Work Sans",fb:"Work Sans",bg:"#ffffff",ink:"#1b1b1b",acc:"#d80073",tex:"metro-swoosh.svg",orn:"swoosh",align:"left",ibg:"none"},
{id:"dreamcore-haze",name:"Dreamcore Haze",layout:"liminal",fd:"Georgia",fb:"Georgia",bg:"#e8e4f0",ink:"#262036",acc:"#7a4a63",tex:"haze.svg",orn:"soft-halo",align:"left",ibg:"none"}
];
window.POST_TEMPLATES=T;
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return Math.abs(h);}
function apply(reroll){
  var posts=[].slice.call(document.querySelectorAll("article.note, .highlight-entry"));
  var prev=-1;
  posts.forEach(function(el,i){
    var idx;
    var forced=el.getAttribute("data-template");
    if(forced && !reroll){ idx=T.findIndex(function(t){return t.id===forced;}); if(idx<0) idx=hash(el.id||String(i))%T.length; }
    else if(reroll){ idx=Math.floor(Math.random()*T.length); }
    else { idx=hash((el.getAttribute("data-seed")||el.id||("post-"+i)))%T.length; }
    if(idx===prev) idx=(idx+1)%T.length;
    prev=idx;
    var t=T[idx];
    el.setAttribute("data-applied-template",t.id);
    el.style.setProperty("--pt-bg",t.bg); el.style.setProperty("--pt-ink",t.ink); el.style.setProperty("--pt-acc",t.acc);
    el.style.background=t.tex==="none"?t.bg:"url(assets/textures/"+t.tex+") , "+t.bg;
    el.style.backgroundColor=t.bg; el.style.color=t.ink; el.style.borderColor=t.acc;
    el.style.fontFamily="'"+t.fb+"',sans-serif";
    var title=el.querySelector(".note-title"); if(title) title.style.fontFamily="'"+t.fd+"',serif";
    var tag=el.querySelector(".pt-tag");
    if(!tag){tag=document.createElement("p");tag.className="pt-tag";tag.style.cssText="font-size:10px;letter-spacing:1px;margin:0 0 6px;color:"+t.acc;el.insertBefore(tag,el.firstChild);}
    tag.textContent="TEMPLATE: "+t.name.toUpperCase()+" // "+t.orn.toUpperCase();
  });
  return posts.length;
}
document.addEventListener("DOMContentLoaded",function(){
  var n=apply(sessionStorage.getItem("pt-reroll")==="1");
  var btn=document.getElementById("pt-reroll");
  if(btn) btn.addEventListener("click",function(){sessionStorage.setItem("pt-reroll","1");apply(true);});
  window.__ptTest={count:T.length,names:T.map(function(t){return t.id;}),applied:function(){return [].map.call(document.querySelectorAll("[data-applied-template]"),function(e){return e.getAttribute("data-applied-template");});}};
});
})();
