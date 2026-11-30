(function(){
  var h=document.querySelector('.hdr');
  function s(){if(h)h.classList.toggle('is-scrolled',scrollY>8)}
  addEventListener('scroll',s,{passive:true});s();
  var hero=document.querySelector('.hero');
  if(hero)requestAnimationFrame(function(){requestAnimationFrame(function(){hero.classList.add('is-on')})});
  document.querySelectorAll('.menu nav a').forEach(function(a){a.addEventListener('click',function(){a.closest('details').open=false})});
})();
/* services: scope lists collapse on phones (open by default without JS) */
(function(){
  if(!matchMedia('(max-width:899px)').matches)return;
  document.querySelectorAll('.svc__scope').forEach(function(d){d.open=false});
})();
