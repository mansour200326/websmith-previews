/* Echo Art Interiors concept: page-specific motion (the kit layer is in kit.js) */
(function(){
  // Fit the hero name exactly to the column width once the font is in
  var nm=document.querySelector('.hero__name');
  function fit(){if(!nm)return;var inner=nm.querySelector('[aria-hidden]');nm.style.fontSize='';var cs=getComputedStyle(nm),avail=nm.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),w=inner.getBoundingClientRect().width;if(w>0)nm.style.fontSize=(parseFloat(cs.fontSize)*avail/w*.995).toFixed(2)+'px';top()}
  // Desktop: the hero photo runs from under the name down to the fold
  function top(){var g=document.querySelector('.hero__grid');if(g)document.documentElement.style.setProperty('--hero-top',Math.round(g.getBoundingClientRect().top+scrollY)+'px')}
  if(nm){top();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);else fit();var fw=innerWidth;addEventListener('resize',function(){if(innerWidth!==fw){fw=innerWidth;fit()}})}

  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE=matchMedia('(hover:hover) and (pointer:fine) and (min-width:900px)').matches;

  // Project index: a photo follows the pointer over the rows (desktop only)
  var list=document.querySelector('[data-pidx]');
  if(list&&FINE&&!RM){
    var f=document.createElement('div');f.className='pfloat';f.setAttribute('aria-hidden','true');
    var im=document.createElement('img');im.alt='';f.appendChild(im);document.body.appendChild(f);
    var x=0,y=0,cx=0,cy=0,on=false,raf=0;
    function tick(){cx+=(x-cx)*.16;cy+=(y-cy)*.16;f.style.transform='translate3d('+(cx+28).toFixed(1)+'px,'+(cy-190).toFixed(1)+'px,0)';if(on||Math.abs(x-cx)>.5)raf=requestAnimationFrame(tick);else raf=0}
    list.querySelectorAll('a[data-img]').forEach(function(a){
      a.addEventListener('pointerenter',function(e){im.src=a.getAttribute('data-img');if(!on){cx=x=e.clientX;cy=y=e.clientY}on=true;f.classList.add('is-on');if(!raf)raf=requestAnimationFrame(tick)});
    });
    list.addEventListener('pointermove',function(e){x=e.clientX;y=e.clientY;if(!raf)raf=requestAnimationFrame(tick)});
    list.addEventListener('pointerleave',function(){on=false;f.classList.remove('is-on')});
  }

  // Hours: mark today's row (rows cover several days)
  try{var wd=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dubai',weekday:'short'}).format(new Date());var di=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(wd);
    document.querySelectorAll('tr[data-days]').forEach(function(r){if(r.getAttribute('data-days').split(',').indexOf(String(di))>-1)r.classList.add('is-today')})}catch(e){}
})();
