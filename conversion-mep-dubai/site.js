/* Conversion Electromechanical concept, Websmith. Kit 11/18/19 (trimmed) + header, filters, counters. */
(function(){
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* header goes solid after the hero */
  var hd=document.querySelector('.hd');
  if(hd){var on=function(){hd.classList.toggle('is-solid',scrollY>60)};on();addEventListener('scroll',on,{passive:true})}
  /* close mobile menu on link tap */
  document.querySelectorAll('.hd__menu a').forEach(function(a){a.addEventListener('click',function(){a.closest('details').open=false})});

  /* project filters */
  var fb=document.querySelectorAll('[data-filter]');
  fb.forEach(function(b){b.addEventListener('click',function(){
    var f=b.getAttribute('data-filter');
    fb.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
    document.querySelectorAll('.pj tr.row').forEach(function(r){r.hidden=!(f==='all'||r.getAttribute('data-type')===f)});
    var c=document.querySelector('[data-pj-count]');if(c)c.textContent=document.querySelectorAll('.pj tr.row:not([hidden])').length;
  })});

  var pa=document.querySelector('[data-pj-all]'),pt=document.querySelector('.pj');
  if(pa)pa.addEventListener('click',function(){pt.classList.add('is-all');var r=pt.querySelectorAll('tr.more')[0];if(r)r.querySelector('a,td').scrollIntoView({block:'nearest'})});
  fb.forEach(function(b){b.addEventListener('click',function(){if(pt)pt.classList.add('is-all')})});

  /* counters for real numbers */
  var cs=document.querySelectorAll('[data-count]');
  if(cs.length&&!RM&&'IntersectionObserver' in window){
    var fmt=function(n,loc){return n.toLocaleString(loc||'en-US')};
    var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);
      var el=e.target,to=+el.getAttribute('data-count'),loc=el.getAttribute('data-loc'),t0=performance.now(),d=1400;
      (function step(t){var p=Math.min(1,(t-t0)/d),v=Math.round(to*(1-Math.pow(1-p,4)));el.textContent=fmt(v,loc);if(p<1)requestAnimationFrame(step)})(t0);
    })},{threshold:.4});
    cs.forEach(function(el){co.observe(el)});
  }

  /* floating photo preview on hover (kit 11), for the project index and the services list */
  if(FINE&&!RM){
    document.querySelectorAll('[data-float]').forEach(function(root){
      var rows=[].slice.call(root.querySelectorAll('[data-img]'));if(!rows.length)return;
      var fl=document.createElement('div');fl.className='k-acc__float';fl.setAttribute('aria-hidden','true');document.body.appendChild(fl);
      var imgs={};rows.forEach(function(d){var u=d.getAttribute('data-img');if(imgs[u])return;var i=new Image();i.dataset.src=u;i.alt='';i.decoding='async';fl.appendChild(i);imgs[u]=i});
      var tx=0,ty=0,x=0,y=0,run=false,rtl=getComputedStyle(root).direction==='rtl';
      root.addEventListener('pointerenter',function(){for(var k in imgs)if(!imgs[k].src)imgs[k].src=imgs[k].dataset.src},{once:true});
      function loop(){x+=(tx-x)*.14;y+=(ty-y)*.14;fl.style.setProperty('--fx',x+'px');fl.style.setProperty('--fy',y+'px');if(run)requestAnimationFrame(loop)}
      root.addEventListener('pointermove',function(e){var w=fl.offsetWidth,h=fl.offsetHeight;tx=rtl?e.clientX-w-40:e.clientX+40;ty=e.clientY-h/2;
        if(tx+w>innerWidth)tx=e.clientX-w-40;if(tx<0)tx=e.clientX+40;});
      rows.forEach(function(d){var u=d.getAttribute('data-img');
        d.addEventListener('pointerenter',function(){for(var k in imgs)imgs[k].classList.toggle('is-on',k===u);fl.classList.add('is-on');if(!run){run=true;x=tx;y=ty;loop()}});
        d.addEventListener('pointerleave',function(){fl.classList.remove('is-on');run=false});});
    });
  }

  /* services accordion: smooth open/close (kit 11) */
  document.querySelectorAll('[data-k-acc] .k-acc__row').forEach(function(d){var s=d.querySelector('summary'),b=d.querySelector('.k-acc__body');
    s.addEventListener('click',function(e){if(RM||!b.animate)return;e.preventDefault();
      if(d.open){var h=b.offsetHeight;b.animate({height:[h+'px','0px'],opacity:[1,0]},{duration:380,easing:'cubic-bezier(.16,1,.3,1)'}).onfinish=function(){d.open=false};}
      else{d.open=true;var h2=b.offsetHeight;b.animate({height:['0px',h2+'px'],opacity:[0,1]},{duration:520,easing:'cubic-bezier(.16,1,.3,1)'});}});});

  /* magnetic buttons (kit 19) */
  if(FINE&&!RM)document.querySelectorAll('[data-k-magnetic]').forEach(function(el){
    var k=parseFloat(el.getAttribute('data-k-magnetic'))||.3;
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.classList.add('is-mag');el.style.transform='translate3d('+((e.clientX-r.left-r.width/2)*k).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*k).toFixed(1)+'px,0)'});
    el.addEventListener('pointerleave',function(){el.classList.remove('is-mag');el.style.transform=''});
  });
})();

/* reveal utilities (kit 18) */
(function(){
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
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
  if(RM||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('is-in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){(e.target.__kRv||[e.target]).forEach(function(x){x.classList.add('is-in')});io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:0});
  els.forEach(function(e){var t=e.getAttribute('data-reveal')==='clip'&&e.parentElement?e.parentElement:e;(t.__kRv=t.__kRv||[]).push(e);io.observe(t)});
})();
