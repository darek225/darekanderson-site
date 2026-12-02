/* Arcade page mounts (2026-12-02). The tank is fishtank.js running on this
   page's own #tank-canvas (its only DOM dependency — a true second instance,
   with its built-in IntersectionObserver pause and DPR sizing). The toys are
   the shared builders from toys.js (window.__toys), the same code that
   auto-mounts them on home / CTS / Muse PC / Frontier. */
(function(){
"use strict";
function mount(name,node){
  var slot=document.querySelector('[data-toy="'+name+'"]');
  if(slot&&node) slot.appendChild(node);
}
if(window.__toys){
  mount("bubble-tank",window.__toys.bubbleTank());
  mount("minesweeper",window.__toys.minesweeper());
  mount("dev-console",window.__toys.devConsole(["THE TANK","TOY SHELF","THE BIG MACHINES"]));
  mount("pipboy",window.__toys.pipboy());
}
window.__arcadeTest={
  toysMounted:function(){return document.querySelectorAll(".arcade-toy-mount .toy").length;},
  tankRunning:function(){return !!(window.__tankTest&&window.__tankTest.log().indexOf("swim")!==-1);},
  tankFish:function(){return window.__tankTest?window.__tankTest.fish():0;}
};
})();
