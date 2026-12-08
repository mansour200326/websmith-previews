/* Northern Physiotherapy concept - small site behaviours (kit behaviours live in kit.js) */
(function(){
  var h=document.querySelector('.hdr');if(!h)return;
  var on=function(){h.classList.toggle('is-scrolled',scrollY>10)};on();addEventListener('scroll',on,{passive:true});
  var b=h.querySelector('.menu-btn');
  if(b)b.addEventListener('click',function(){var o=h.classList.toggle('is-open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('is-open')){h.classList.remove('is-open');b.setAttribute('aria-expanded','false');b.focus()}});
})();
