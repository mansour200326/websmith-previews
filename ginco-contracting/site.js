/* GCC Contracting (Ginco) concept — kit 07, 16 (map), 18, 19, 25 + project index preview */
(function(){
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,DESK=matchMedia('(min-width:900px) and (pointer:fine)').matches;

  /* kit 18 reveals */
  document.querySelectorAll('[data-reveal-stagger]').forEach(function(p){var s=+p.getAttribute('data-reveal-stagger')||90;[].forEach.call(p.querySelectorAll('[data-reveal]'),function(c,i){if(!c.hasAttribute('data-reveal-delay'))c.setAttribute('data-reveal-delay',i*s)})});
  document.querySelectorAll('[data-reveal-delay]').forEach(function(e){e.style.setProperty('--k-rv-delay',e.getAttribute('data-reveal-delay')+'ms')});
  function split(el){
    if(!el.dataset.kTxt)el.dataset.kTxt=el.innerHTML;
    el.innerHTML=el.dataset.kTxt;var said=el.textContent.trim().replace(/\s+/g,' ');
    var esc=function(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;')},parts=[];
    [].slice.call(el.childNodes).forEach(function(n){if(n.nodeType===3)n.textContent.split(/\s+/).forEach(function(w){if(w)parts.push(esc(w))});else if(n.nodeType===1&&n.tagName!=='BR')parts.push(n.outerHTML)});
    el.innerHTML=parts.map(function(h){return'<span class="k-rv-w">'+h+'</span>'}).join(' ');
    var lines=[],top=null;[].forEach.call(el.children,function(w){var t=w.getBoundingClientRect().top;if(top===null||Math.abs(t-top)>2){lines.push([]);top=t}lines[lines.length-1].push(w.innerHTML)});
    el.innerHTML='<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">'+esc(said)+'</span>'+lines.map(function(l,i){return'<span class="k-rv-line" aria-hidden="true"><span style="--l:'+i+'">'+l.join(' ')+'</span></span>'}).join('');
    el.classList.add('k-rv-ready');
  }
  var lineEls=[].slice.call(document.querySelectorAll('[data-reveal=lines]'));
  if(!RM){
    var ready=function(){lineEls.forEach(split)};
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ready);else ready();
    var rw=innerWidth;addEventListener('resize',function(){if(Math.abs(innerWidth-rw)>40){rw=innerWidth;lineEls.forEach(function(e){var on=e.classList.contains('is-in');split(e);if(on)e.classList.add('is-in')})}});
  }
  var els=document.querySelectorAll('[data-reveal]');
  if(RM||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('is-in')})}
  else{
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){(e.target.__kRv||[e.target]).forEach(function(x){x.classList.add('is-in')});io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:0});
    els.forEach(function(e){var t=e.getAttribute('data-reveal')==='clip'&&e.parentElement?e.parentElement:e;(t.__kRv=t.__kRv||[]).push(e);io.observe(t)});
  }
  var px=[].slice.call(document.querySelectorAll('[data-speed]'));
  if(DESK&&!RM&&px.length){var tk=false;var upd=function(){tk=false;var vh=innerHeight;px.forEach(function(e){var r=e.parentElement.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;var c=(r.top+r.height/2-vh/2);e.style.transform='translate3d(0,'+(c*(+e.getAttribute('data-speed'))).toFixed(1)+'px,0)'})};
    addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});upd();}

  /* wordmark: fit to the container width, rise on entry */
  var fits=[].slice.call(document.querySelectorAll('[data-fit]'));
  function fit(){fits.forEach(function(el){el.style.fontSize='100px';var w=0;[].forEach.call(el.children,function(c){w+=c.getBoundingClientRect().width});var cs=getComputedStyle(el.parentElement),cw=el.parentElement.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);if(w)el.style.fontSize=(100*cw/w).toFixed(2)+'px'})}
  if(fits.length){fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);var fw=innerWidth;addEventListener('resize',function(){if(innerWidth!==fw){fw=innerWidth;fit()}});
    if(RM||!('IntersectionObserver' in window))fits.forEach(function(e){e.classList.add('is-in')});
    else fits.forEach(function(e){var o=new IntersectionObserver(function(x){if(x[0].isIntersecting){e.classList.add('is-in');o.disconnect()}},{threshold:.2});o.observe(e)});}

  /* kit 19 magnetic */
  if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!RM){
    document.querySelectorAll('[data-k-magnetic]').forEach(function(el){
      var k=parseFloat(el.getAttribute('data-k-magnetic'))||.3;
      el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.classList.add('is-mag');el.style.transform='translate3d('+((e.clientX-r.left-r.width/2)*k).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*k).toFixed(1)+'px,0)'});
      el.addEventListener('pointerleave',function(){el.classList.remove('is-mag');el.style.transform=''});
    });
  }

  /* kit 07 marquee */
  document.querySelectorAll('[data-k-marquee]').forEach(function(m){
    var tr=m.querySelector('.k-marquee__track');if(!tr||m.dataset.kReady)return;m.dataset.kReady=1;
    m.style.setProperty('--k-mq-s',(+m.getAttribute('data-k-marquee-speed')||40)+'s');
    if(RM)return;
    var c=tr.cloneNode(true);c.setAttribute('aria-hidden','true');c.setAttribute('inert','');m.appendChild(c);
    new IntersectionObserver(function(e){m.classList.toggle('is-off',!e[0].isIntersecting)}).observe(m);
  });

  /* kit 16 map: tap to load (phones), auto near on desktop */
  document.querySelectorAll('[data-k-map]').forEach(function(m){
    var btn=m.querySelector('button');
    function load(){if(m.querySelector('iframe'))return;var f=document.createElement('iframe');f.src=m.getAttribute('data-src');f.title=m.getAttribute('data-title')||'Map';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';f.onload=function(){f.classList.add('is-on');if(btn)btn.remove()};m.appendChild(f)}
    if(btn)btn.addEventListener('click',load);
    if(matchMedia('(min-width:1000px)').matches)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();load()}},{rootMargin:'200px'}).observe(m);
  });

  /* project index: sticky preview swaps on hover/focus */
  document.querySelectorAll('[data-idx]').forEach(function(root){
    var frame=root.querySelector('.idx__frame'),cap=root.querySelector('.idx__cap');if(!frame)return;
    var imgs={};[].forEach.call(frame.querySelectorAll('img'),function(i){imgs[i.getAttribute('data-key')]=i});
    var rows=root.querySelectorAll('.idx__row[data-img]');
    function on(r){var k=r.getAttribute('data-img');rows.forEach(function(x){x.classList.toggle('is-on',x===r)});
      Object.keys(imgs).forEach(function(n){imgs[n].classList.toggle('is-on',n===k)});if(cap)cap.textContent=r.getAttribute('data-cap')||''}
    rows.forEach(function(r){r.addEventListener('mouseenter',function(){on(r)});r.addEventListener('focus',function(){on(r)})});
    if(rows[0])on(rows[0]);
  });

  /* services side index: mark current */
  var nav=document.querySelectorAll('.svc-nav a');
  if(nav.length&&'IntersectionObserver' in window){
    var map={};nav.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){nav.forEach(function(a){a.classList.remove('is-on')});var a=map[e.target.id];if(a)a.classList.add('is-on')}})},{rootMargin:'-40% 0px -55% 0px'});
    document.querySelectorAll('.svc[id]').forEach(function(s){so.observe(s)});
  }

  /* kit 25 dither (drawn once) */
  var fx=document.querySelectorAll('[data-k-fx]');
  if(fx.length){
    var B=[0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21];
    var rgb=function(h){h=h.replace('#','');var v=parseInt(h,16);return [v>>16&255,v>>8&255,v&255]};
    var lum=function(h){var c=rgb(h);return c[0]*.3+c[1]*.59+c[2]*.11};
    var render=function(fig){
      var img=fig.querySelector('img'),W=fig.clientWidth,H=fig.clientHeight;if(!W||!H||!img.naturalWidth)return;
      var cell=+fig.getAttribute('data-k-fx-cell')||2;cell=Math.max(1.5,cell*Math.min(1,W/700));
      var k=+fig.getAttribute('data-k-fx-contrast')||1.4,ink=fig.getAttribute('data-k-fx-ink'),paper=fig.getAttribute('data-k-fx-paper');
      var cols=Math.ceil(W/cell),rows=Math.ceil(H/cell),s=document.createElement('canvas');s.width=cols;s.height=rows;
      var sx=s.getContext('2d',{willReadFrequently:true});var sc=Math.max(cols/img.naturalWidth,rows/img.naturalHeight),dw=img.naturalWidth*sc,dh=img.naturalHeight*sc;sx.drawImage(img,(cols-dw)/2,(rows-dh)/2,dw,dh);
      var d;try{d=sx.getImageData(0,0,cols,rows).data}catch(e){return}
      var inv=lum(paper)<lum(ink),L=new Float32Array(cols*rows);
      for(var i=0;i<L.length;i++){var l=(.2126*d[i*4]+.7152*d[i*4+1]+.0722*d[i*4+2])/255;l=Math.min(1,Math.max(0,(l-.5)*k+.5));L[i]=inv?1-l:l}
      var cv=fig.querySelector('canvas')||fig.appendChild(document.createElement('canvas'));cv.setAttribute('aria-hidden','true');fig.style.setProperty('--k-fx-paper',paper);
      cv.width=cols;cv.height=rows;var cx=cv.getContext('2d'),o=cx.createImageData(cols,rows),a=rgb(ink),b=rgb(paper);
      for(var y=0;y<rows;y++)for(var x=0;x<cols;x++){var j=y*cols+x,c=L[j]<(B[(y%8)*8+x%8]+.5)/64?a:b;o.data[j*4]=c[0];o.data[j*4+1]=c[1];o.data[j*4+2]=c[2];o.data[j*4+3]=255}
      cx.putImageData(o,0,0);fig.classList.add('is-fx');
    };
    fx.forEach(function(fig){
      var img=fig.querySelector('img');if(!img)return;var go=function(){render(fig)};
      if(img.complete&&img.naturalWidth)go();else img.addEventListener('load',go);
      var lw=fig.clientWidth,rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(fig.clientWidth!==lw){lw=fig.clientWidth;go()}},200)});
      if(fig.hasAttribute('data-k-fx-peek'))fig.addEventListener('click',function(){fig.classList.toggle('is-peek')});
      if(RM){fig.classList.add('is-in');return}
      var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){fig.classList.add('is-in');o.disconnect()}},{threshold:.25});o.observe(fig);
    });
  }
})();
