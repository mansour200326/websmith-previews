/* Mannix & Co. concept: small extras on top of kit.js */
(function(){
  var fine=matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* Situation list: a small photo follows the pointer (desktop only) */
  var list=document.querySelector('[data-peek]');
  if(list&&fine){
    var box=document.createElement('div');box.className='peek';box.setAttribute('aria-hidden','true');
    var im=document.createElement('img');im.alt='';box.appendChild(im);document.body.appendChild(box);
    var x=0,y=0,tx=0,ty=0,raf=0;
    function loop(){x+=(tx-x)*.16;y+=(ty-y)*.16;box.style.left=x+'px';box.style.top=y+'px';raf=(Math.abs(tx-x)+Math.abs(ty-y)>.5)?requestAnimationFrame(loop):0}
    list.querySelectorAll('a[data-img]').forEach(function(a){
      a.addEventListener('mouseenter',function(e){im.src=a.getAttribute('data-img');x=tx=e.clientX+190;y=ty=e.clientY;box.classList.add('on')});
      a.addEventListener('mousemove',function(e){tx=e.clientX+190;ty=e.clientY;if(!raf)raf=requestAnimationFrame(loop)});
      a.addEventListener('mouseleave',function(){box.classList.remove('on')});
    });
  }

  /* Practice areas: highlight the current area in the side index */
  var links=[].slice.call(document.querySelectorAll('.pa__idx a'));
  if(links.length&&'IntersectionObserver' in window){
    var map={};links.forEach(function(l){map[l.getAttribute('href').slice(1)]=l});
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.remove('on')});var l=map[e.target.id];if(l)l.classList.add('on')}})},{rootMargin:'-35% 0px -60% 0px'});
    document.querySelectorAll('.area').forEach(function(s){io.observe(s)});
  }
})();
