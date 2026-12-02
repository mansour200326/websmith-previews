/* Blue Triangle concept: kit 18 (reveals), kit 19 (magnetic), kit 07 (marquee), kit 16 (tap-to-load map)
   + hero triangle opening, sticky trade photo, project register filter + hover peek. */
(function(){
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* hero: photo opens out of the logo triangle */
  var hero=document.querySelector('.hero');
  if(hero){var go=function(){requestAnimationFrame(function(){hero.classList.add('is-on')})};
    var im=hero.querySelector('img');if(RM||!im||im.complete)go();else{im.addEventListener('load',go);im.addEventListener('error',go);setTimeout(go,1200)}}

  /* kit 18 */
  document.querySelectorAll('[data-reveal-stagger]').forEach(function(p){var s=+p.getAttribute('data-reveal-stagger')||90;[].forEach.call(p.querySelectorAll('[data-reveal]'),function(c,i){if(!c.hasAttribute('data-reveal-delay'))c.setAttribute('data-reveal-delay',i*s)})});
  document.querySelectorAll('[data-reveal-delay]').forEach(function(e){e.style.setProperty('--k-rv-delay',e.getAttribute('data-reveal-delay')+'ms')});
  function split(el){
    if(!el.dataset.kTxt)el.dataset.kTxt=el.innerHTML;
    el.innerHTML=el.dataset.kTxt;var said=el.textContent.trim().replace(/\s+/g,' ');
    var esc=function(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;')},parts=[];
    [].slice.call(el.childNodes).forEach(function(n){if(n.nodeType===3)n.textContent.split(/\s+/).forEach(function(w){if(w)parts.push(esc(w))});else if(n.nodeType===1&&n.tagName!=='BR')parts.push(n.outerHTML)});
    el.innerHTML=parts.map(function(h){return'<span class="k-rv-w">'+h+'</span>'}).join(' ');
    var lines=[],top=null;[].forEach.call(el.children,function(w){var t=w.getBoundingClientRect().top;if(top===null||Math.abs(t-top)>2){lines.push([]);top=t}lines[lines.length-1].push(w.innerHTML)});
    el.innerHTML='<span class="sr">'+esc(said)+'</span>'+lines.map(function(l,i){return'<span class="k-rv-line" aria-hidden="true"><span style="--l:'+i+'">'+l.join(' ')+'</span></span>'}).join('');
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

  /* kit 19 magnetic */
  if(FINE&&!RM)document.querySelectorAll('[data-k-magnetic]').forEach(function(el){
    var k=parseFloat(el.getAttribute('data-k-magnetic'))||.3;
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.classList.add('is-mag');el.style.transform='translate3d('+((e.clientX-r.left-r.width/2)*k).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*k).toFixed(1)+'px,0)'});
    el.addEventListener('pointerleave',function(){el.classList.remove('is-mag');el.style.transform=''});
  });

  /* kit 07 marquee */
  document.querySelectorAll('[data-k-marquee]').forEach(function(m){
    var tr=m.querySelector('.k-marquee__track');if(!tr)return;
    m.style.setProperty('--k-mq-s',(+m.getAttribute('data-k-marquee-speed')||40)+'s');
    if(RM)return;
    var c=tr.cloneNode(true);c.setAttribute('aria-hidden','true');c.setAttribute('inert','');m.appendChild(c);
    new IntersectionObserver(function(e){m.classList.toggle('is-off',!e[0].isIntersecting)}).observe(m);
  });

  /* kit 16 map: loads on tap */
  document.querySelectorAll('[data-k-map]').forEach(function(m){
    var btn=m.querySelector('button');
    if(btn)btn.addEventListener('click',function(){if(m.querySelector('iframe'))return;var f=document.createElement('iframe');f.src=m.getAttribute('data-src');f.title='Map: Blue Triangle office, Al Manhal, Abu Dhabi';f.loading='lazy';f.onload=function(){f.classList.add('is-on');btn.remove()};m.appendChild(f)});
  });

  /* trades: sticky photo follows the row in view / hovered */
  var tp=document.querySelector('.trades__ph');
  if(tp){
    var imgs=tp.querySelectorAll('img'),cap=tp.querySelector('figcaption'),rows=document.querySelectorAll('.trade');
    var show=function(i){imgs.forEach(function(im,j){im.classList.toggle('is-on',j===i)});rows.forEach(function(r,j){r.classList.toggle('is-on',j===i)});if(cap)cap.textContent=imgs[i].getAttribute('data-cap')||''};
    rows.forEach(function(r,i){r.addEventListener('mouseenter',function(){show(i)})});
    if('IntersectionObserver' in window){var tio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)show([].indexOf.call(rows,e.target))})},{rootMargin:'-45% 0px -45% 0px'});rows.forEach(function(r){tio.observe(r)})}
  }

  /* project register: filter + hover peek */
  var reg=document.querySelector('.reg');
  if(reg){
    var bs=document.querySelectorAll('.flt button'),trs=reg.querySelectorAll('tbody tr');
    bs.forEach(function(b){b.addEventListener('click',function(){var f=b.getAttribute('data-f');bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
      trs.forEach(function(t){t.hidden=!(f==='all'||t.getAttribute('data-c')===f)});
      var out=document.querySelector('[data-reg-count]');if(out){var n=[].filter.call(trs,function(t){return!t.hidden}).length;out.textContent=out.getAttribute('data-tpl').replace('{n}',n)}})});
    var pk=document.querySelector('.peek');
    if(pk&&FINE&&!RM){
      var pi=pk.querySelector('img'),x=0,y=0,tx=0,ty=0,raf=0;
      var loop=function(){x+=(tx-x)*.18;y+=(ty-y)*.18;pk.style.left=x+'px';pk.style.top=y+'px';raf=Math.abs(tx-x)+Math.abs(ty-y)>.5?requestAnimationFrame(loop):0};
      trs.forEach(function(t){var src=t.getAttribute('data-img');if(!src)return;
        t.addEventListener('mouseenter',function(e){pi.src=src;pi.alt='';pk.classList.add('is-on')});
        t.addEventListener('mouseleave',function(){pk.classList.remove('is-on')});
        t.addEventListener('mousemove',function(e){var rtl=document.dir==='rtl';tx=rtl?e.clientX-330:e.clientX+30;ty=Math.min(e.clientY-110,innerHeight-240);if(!raf)raf=requestAnimationFrame(loop)});
      });
    }
  }
})();
/* round 1: mobile menu, register collapse, desktop map autoload */
(function(){
  var h=document.querySelector('.hdr'),b=h&&h.querySelector('.hdr__menu');
  if(b){b.addEventListener('click',function(){var o=h.classList.toggle('is-open');b.setAttribute('aria-expanded',o)});
    h.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){h.classList.remove('is-open');b.setAttribute('aria-expanded','false')})});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('is-open')){h.classList.remove('is-open');b.setAttribute('aria-expanded','false');b.focus()}});}
  var reg=document.querySelector('.reg'),more=document.querySelector('[data-reg-more]');
  if(reg&&more){reg.classList.add('is-short');more.hidden=false;
    more.addEventListener('click',function(){reg.classList.remove('is-short');more.hidden=true});
    document.querySelectorAll('.flt button').forEach(function(x){x.addEventListener('click',function(){if(x.getAttribute('data-f')!=='all'){reg.classList.remove('is-short');more.hidden=true}})});}
  if(matchMedia('(min-width:1000px)').matches&&'IntersectionObserver' in window)document.querySelectorAll('[data-k-map-auto]').forEach(function(m){
    new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();var bt=m.querySelector('button');if(bt)bt.click()}},{rootMargin:'300px'}).observe(m)});
})();
