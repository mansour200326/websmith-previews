/* Granite concept: hero reveal, panorama pan, project filters. Runs after kit.js. */
(function(){
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hero=document.querySelector('.hero,.open');
  requestAnimationFrame(function(){requestAnimationFrame(function(){if(hero)hero.classList.add('is-in')})});
  var pano=document.querySelector('.pano');
  if(pano){
    var img=pano.querySelector('.pano__img'),rtl=document.documentElement.dir==='rtl';
    function start(){
      var iw=img.getBoundingClientRect().width,pw=pano.getBoundingClientRect().width,d=iw-pw;
      /* phones: open on the worker and the tanks (about 48% across), then pan on to the right */
      if(d>0&&pw<=760){var s=Math.min(d,Math.max(0,iw*.47-pw*.5));img.style.setProperty('--pan0',(rtl?(iw-pw-s):-s)+'px');}
      pano.classList.add('is-open');
      if(RM)return;
      if(d<=0)return;
      img.style.setProperty('--pan',(rtl?d:-d)+'px');
      setTimeout(function(){pano.classList.add('is-pan')},300);
    }
    if(rtl){img.style.insetInlineStart='auto';img.style.left='auto';img.style.right='0';}
    if(img.complete)start();else{img.addEventListener('load',start);img.addEventListener('error',function(){pano.classList.add('is-open')})}
  }
  document.querySelectorAll('[data-filters]').forEach(function(f){
    var list=document.getElementById(f.getAttribute('data-filters'));if(!list)return;
    f.classList.add('is-on');
    var btns=[].slice.call(f.querySelectorAll('button')),rows=[].slice.call(list.children),live=document.getElementById(f.getAttribute('data-live'));
    btns.forEach(function(b){b.addEventListener('click',function(){
      var k=b.getAttribute('data-loc'),n=0;
      btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
      rows.forEach(function(r){var on=k==='all'||r.getAttribute('data-loc')===k;r.hidden=!on;if(on)n++});
      if(live)live.textContent=live.getAttribute(n===1?'data-one':'data-many').replace('#',n);
    })});
  });
})();
