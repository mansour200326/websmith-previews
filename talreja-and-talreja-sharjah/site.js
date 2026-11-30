(function(){
  var h=document.querySelector('.hdr');
  if(h){var f=function(){h.classList.toggle('is-scrolled',scrollY>8)};f();addEventListener('scroll',f,{passive:true})}
})();
(function(){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  document.querySelectorAll('.btn--mag').forEach(function(el){
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',((e.clientX-r.left-r.width/2)*.18).toFixed(1)+'px');el.style.setProperty('--my',((e.clientY-r.top-r.height/2)*.18).toFixed(1)+'px')});
    el.addEventListener('pointerleave',function(){el.style.removeProperty('--mx');el.style.removeProperty('--my')});
  });
})();
