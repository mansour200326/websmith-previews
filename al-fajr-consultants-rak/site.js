/* Al Fajr concept: wordmark fit + method words. Kit motion lives in kit.js. */
(function(){
  var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;

  // Fit the AL FAJR wordmark edge to edge (CSS fallback is 18.2vw).
  var wm=document.querySelector('.wm'),row=wm&&wm.querySelector('.wm__row');
  function fit(){
    if(!wm||!row)return;
    var cs=getComputedStyle(wm),avail=wm.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
    row.style.display='inline-block';wm.style.fontSize='100px';
    var w=row.getBoundingClientRect().width;row.style.display='';
    if(w>0){
      var fs=avail/w*100*0.995;
      // Desktop: keep the wordmark short enough that the render gets about half of the first screen.
      if(innerWidth>=900)fs=Math.min(fs,innerHeight*0.38);
      wm.style.fontSize=Math.floor(fs*10)/10+'px';
    }
  }
  if(wm){
    (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(fit);
    fit();var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(fit,120)});
  }

  // Method words: the word nearest the middle of the screen lights up.
  var words=[].slice.call(document.querySelectorAll('.mw'));
  if(words.length){
    if(rm||!('IntersectionObserver' in window)){document.querySelector('.method').classList.add('no-step')}
    else{
      var io=new IntersectionObserver(function(es){es.forEach(function(e){
        if(e.isIntersecting){words.forEach(function(w){w.classList.toggle('is-on',w===e.target)})}
      })},{rootMargin:'-45% 0px -45% 0px'});
      words.forEach(function(w){io.observe(w)});
    }
  }
})();
