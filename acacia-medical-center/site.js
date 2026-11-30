/* Acacia Medical Center concept: kit 18 (reveals), kit 19 (magnetic), kit 16 (hours), menu */
(function(){
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // ---- menu (phones)
  var hd=document.querySelector('.hd'),mb=document.querySelector('.hd__menu');
  if(hd&&mb){mb.addEventListener('click',function(){var o=hd.classList.toggle('is-open');mb.setAttribute('aria-expanded',o)});
    hd.querySelectorAll('.hd__nav a').forEach(function(a){a.addEventListener('click',function(){hd.classList.remove('is-open');mb.setAttribute('aria-expanded','false')})});}
  // ---- kit 18: reveals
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
  // ---- mission line: words light up as it scrolls through the screen
  var wl=[].slice.call(document.querySelectorAll('[data-words]'));
  if(wl.length&&!RM){
    wl.forEach(function(el){var t=el.textContent.trim(),esc=function(x){return x.replace(/&/g,'&amp;').replace(/</g,'&lt;')};
      el.innerHTML='<span class="sr">'+esc(t)+'</span>'+t.split(/\s+/).map(function(w){return'<span class="w" aria-hidden="true">'+esc(w)+'</span>'}).join(' ');el.__w=el.querySelectorAll('.w')});
    var tick=false,paint=function(){tick=false;var vh=innerHeight;wl.forEach(function(el){var r=el.getBoundingClientRect(),p=(vh*.88-r.top)/(vh*.5),n=el.__w.length;
      for(var i=0;i<n;i++)el.__w[i].classList.toggle('on',p*n>i+.2)})};
    addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(paint)}},{passive:true});paint();
  }
  // ---- kit 19: magnetic
  if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!RM){
    document.querySelectorAll('[data-k-magnetic]').forEach(function(el){
      var k=parseFloat(el.getAttribute('data-k-magnetic'))||.3;
      el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.classList.add('is-mag');el.style.transform='translate3d('+((e.clientX-r.left-r.width/2)*k).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*k).toFixed(1)+'px,0)'});
      el.addEventListener('pointerleave',function(){el.classList.remove('is-mag');el.style.transform=''});
    });
  }
  // ---- kit 16: hours + open badge (Abu Dhabi = Asia/Dubai)
  var H={0:[8.5,17],1:[8.5,20],2:[8.5,20],3:[8.5,20],4:[8.5,20],5:[8.5,17]};
  var parts=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dubai',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
  var g=function(t){return(parts.find(function(p){return p.type===t})||{}).value};
  var day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),now=(+g('hour')%24)+(+g('minute'))/60;
  var span=H[day]||[],open=span.length===2&&now>=span[0]&&now<span[1];
  document.querySelectorAll('tr[data-day="'+day+'"]').forEach(function(r){r.classList.add('is-today')});
  var ar=document.documentElement.lang==='ar';
  document.querySelectorAll('[data-k-badge]').forEach(function(b){b.hidden=false;b.classList.add(open?'is-open':'is-shut');
    b.querySelector('span').textContent=open?(ar?'مفتوح الآن':'Open now'):(ar?'مغلق الآن':'Closed now')});
  // ---- services: highlight current department in the sticky index
  var toc=[].slice.call(document.querySelectorAll('.sv-toc a'));
  if(toc.length&&'IntersectionObserver' in window){
    var to=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){toc.forEach(function(a){a.classList.toggle('is-on',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
    toc.forEach(function(a){var s=document.querySelector(a.getAttribute('href'));if(s)to.observe(s)});
  }
})();
