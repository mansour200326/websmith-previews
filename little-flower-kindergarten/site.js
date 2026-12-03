/* Little Flower Kindergarten concept: header state + phone menu. Kit motion lives in kit.js. */
(function(){
  var hd=document.querySelector('.hd');
  if(hd){var on=function(){hd.classList.toggle('is-scrolled',scrollY>8)};on();addEventListener('scroll',on,{passive:true})}
  var b=document.querySelector('.menu-btn'),m=document.getElementById('mnav');
  if(b&&m)b.addEventListener('click',function(){var o=m.classList.toggle('is-open');b.setAttribute('aria-expanded',o)});
})();
