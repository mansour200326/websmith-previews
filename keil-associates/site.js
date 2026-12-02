/* Keil & Associates concept: small extras on top of kit.js */
(function(){
  var hd=document.querySelector('.hd');
  if(hd){var on=function(){hd.classList.toggle('is-scrolled',scrollY>8)};on();addEventListener('scroll',on,{passive:true})}
  /* close the phone menu after a tap */
  document.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){a.closest('details').removeAttribute('open')})});
  /* services: highlight the current area in the side index */
  var links=[].slice.call(document.querySelectorAll('.pa__idx a'));
  if(links.length&&'IntersectionObserver' in window){
    var map={};links.forEach(function(l){map[l.getAttribute('href').slice(1)]=l});
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.remove('on')});var l=map[e.target.id];if(l)l.classList.add('on')}})},{rootMargin:'-30% 0px -65% 0px'});
    document.querySelectorAll('.area').forEach(function(s){io.observe(s)});
  }
})();
