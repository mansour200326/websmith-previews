(function(){
  var h=document.querySelector('.hdr');
  if(h){var f=function(){h.classList.toggle('is-scrolled',scrollY>8)};f();addEventListener('scroll',f,{passive:true})}
})();
