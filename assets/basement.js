/* Basement page mount (2026-12-03). The Bubble Tank's builder survived its
   removal from the Arcade intact in assets/toys.js (window.__toys), so the
   stored toy is mounted here with the same call the Arcade used. Nothing
   else on this page needs JS: the gallery, plates, and room are plain
   HTML/CSS and read complete with scripts off. */
(function(){
"use strict";
if(window.__toys){
  var slot=document.querySelector('[data-toy="bubble-tank"]');
  if(slot) slot.appendChild(window.__toys.bubbleTank());
}
window.__basementTest={
  toyMounted:function(){return !!document.querySelector('[data-toy="bubble-tank"] .toy');},
  bubbles:function(){return document.querySelectorAll('[data-toy="bubble-tank"] .dom-bubble').length;},
  videos:function(){return document.querySelectorAll(".bm-item video").length;}
};
})();
