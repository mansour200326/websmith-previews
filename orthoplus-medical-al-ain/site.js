/* Orthoplus concept: header shadow once the page scrolls. Everything else is kit.js. */
(function(){
  var h=document.querySelector('[data-hdr]');if(!h)return;
  var on=false;
  function f(){var s=window.scrollY>8;if(s!==on){on=s;h.classList.toggle('is-scrolled',s)}}
  window.addEventListener('scroll',f,{passive:true});f();
})();
