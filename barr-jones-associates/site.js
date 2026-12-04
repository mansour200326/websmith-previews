/* Barr, Jones & Associates concept: header, menu, city reel */
(function(){
  var hdr=document.querySelector('.hdr');
  if(hdr){var on=function(){hdr.classList.toggle('is-scrolled',window.scrollY>8)};on();window.addEventListener('scroll',on,{passive:true})}

  var btn=document.querySelector('.menu-btn'),drawer=document.getElementById('drawer');
  if(btn&&drawer){
    btn.addEventListener('click',function(){
      var open=btn.getAttribute('aria-expanded')!=='true';
      btn.setAttribute('aria-expanded',open);drawer.classList.toggle('is-open',open);
      drawer.toggleAttribute('inert',!open);
    });
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&btn.getAttribute('aria-expanded')==='true'){btn.click();btn.focus()}});
  }

  var reel=document.querySelector('[data-reel]');
  if(reel){
    var figs=[].slice.call(reel.querySelectorAll('figure')),bars=[].slice.call(reel.querySelectorAll('.reel__bars i')),i=0,t;
    var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show(n){
      figs.forEach(function(f,k){f.classList.toggle('is-on',k===n);f.classList.toggle('is-off',k!==n);f.setAttribute('aria-hidden',k!==n)});
      bars.forEach(function(b,k){b.classList.remove('is-on','is-done');if(k<n)b.classList.add('is-done');if(k===n)b.classList.add('is-on')});
    }
    show(0);
    if(!still&&figs.length>1){
      var run=function(){t=setTimeout(function(){i=(i+1)%figs.length;show(i);run()},6000)};
      var io=new IntersectionObserver(function(es){es.forEach(function(e){clearTimeout(t);if(e.isIntersecting)run()})});
      io.observe(reel);
    }
  }
})();
