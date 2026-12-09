/* Cloud Nine Associates concept: header state + the logo swirl turning with the scroll (no loop). */
(function(){
  var hd=document.querySelector('.hd'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var turn=[].slice.call(document.querySelectorAll('[data-turn]')),tick=false;
  function upd(){
    tick=false;var y=window.scrollY||0;
    if(hd)hd.classList.toggle('is-scrolled',y>8);
    if(!RM)turn.forEach(function(el){var k=+el.getAttribute('data-turn')||.12;el.style.transform='rotate('+(y*k).toFixed(1)+'deg)'});
  }
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});
  upd();
})();
