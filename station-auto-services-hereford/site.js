/* Station Auto Services concept: header turns solid once the hero is passed. */
(function(){
  var h=document.querySelector('[data-hdr]');
  if(!h||h.classList.contains('hdr--solid'))return;
  var on=false;
  function f(){var s=window.scrollY>60;if(s!==on){on=s;h.classList.toggle('is-solid',s)}}
  window.addEventListener('scroll',f,{passive:true});f();
})();
