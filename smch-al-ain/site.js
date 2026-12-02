/* SMCH concept: kit 18 (reveals), kit 19 (magnetic, roll), kit 16 (tap-to-load map) + page bits. */
(function(){
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
  var AR=document.documentElement.lang==='ar';

  /* --- live Al Ain clock (the hospital is open 24/7, so the badge is always true) --- */
  var ck=document.querySelectorAll('[data-clock]');
  function tick(){var t=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Dubai',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date());ck.forEach(function(e){e.textContent=t})}
  if(ck.length){tick();setInterval(tick,15000)}

  /* --- kit 18: stagger, line split, observer --- */
  document.querySelectorAll('[data-reveal-stagger]').forEach(function(p){var s=+p.getAttribute('data-reveal-stagger')||90;[].forEach.call(p.querySelectorAll('[data-reveal]'),function(c,i){if(!c.hasAttribute('data-reveal-delay'))c.setAttribute('data-reveal-delay',Math.min(i,8)*s)})});
  document.querySelectorAll('[data-reveal-delay]').forEach(function(e){e.style.setProperty('--k-rv-delay',e.getAttribute('data-reveal-delay')+'ms')});
  function split(el){
    if(!el.dataset.kTxt)el.dataset.kTxt=el.innerHTML;
    el.innerHTML=el.dataset.kTxt;var said=el.textContent.trim().replace(/\s+/g,' ');
    var esc=function(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;')},parts=[];
    [].slice.call(el.childNodes).forEach(function(n){if(n.nodeType===3)n.textContent.split(/\s+/).forEach(function(w){if(w)parts.push(esc(w))});else if(n.nodeType===1&&n.tagName!=='BR')parts.push(n.outerHTML)});
    el.innerHTML=parts.map(function(h){return'<span class="k-rv-w">'+h+'</span>'}).join(' ');
    var lines=[],top=null;[].forEach.call(el.children,function(w){var t=w.getBoundingClientRect().top;if(top===null||Math.abs(t-top)>2){lines.push([]);top=t}lines[lines.length-1].push(w.innerHTML)});
    el.innerHTML='<span class="vh">'+esc(said)+'</span>'+lines.map(function(l,i){return'<span class="k-rv-line" aria-hidden="true"><span style="--l:'+i+'">'+l.join(' ')+'</span></span>'}).join('');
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

  /* --- kit 19: magnetic buttons --- */
  if(FINE&&!RM)document.querySelectorAll('[data-k-magnetic]').forEach(function(el){
    var k=parseFloat(el.getAttribute('data-k-magnetic'))||.3;
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.classList.add('is-mag');el.style.transform='translate3d('+((e.clientX-r.left-r.width/2)*k).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*k).toFixed(1)+'px,0)'});
    el.addEventListener('pointerleave',function(){el.classList.remove('is-mag');el.style.transform=''});
  });

  /* --- kit 16: map loads on tap (phones) or when near (desktop) --- */
  document.querySelectorAll('[data-k-map]').forEach(function(m){
    var btn=m.querySelector('button');
    function load(){if(m.querySelector('iframe'))return;var f=document.createElement('iframe');f.src=m.getAttribute('data-src');f.title=AR?'الخريطة':'Map to the hospital';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';f.onload=function(){f.classList.add('is-on');if(btn)btn.remove()};m.appendChild(f)}
    if(btn)btn.addEventListener('click',load);
    if(matchMedia('(min-width:900px)').matches&&'IntersectionObserver' in window)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();load()}},{rootMargin:'200px'}).observe(m);
  });

  /* --- directory: the doctor's photo follows the pointer --- */
  var peek=document.querySelector('.dir__peek');
  if(peek&&FINE&&!RM){
    var pimg=peek.querySelector('img'),x=0,y=0,tx=0,ty=0,raf=0;
    function mv(){x+=(tx-x)*.18;y+=(ty-y)*.18;peek.style.left=x+'px';peek.style.top=y+'px';if(Math.abs(tx-x)>.5||Math.abs(ty-y)>.5)raf=requestAnimationFrame(mv);else raf=0}
    document.querySelectorAll('.dir__row[data-img]').forEach(function(r){
      r.addEventListener('pointerenter',function(e){pimg.src=r.getAttribute('data-img');pimg.alt='';x=tx=e.clientX+28;y=ty=e.clientY-120;peek.classList.add('is-on')});
      r.addEventListener('pointermove',function(e){tx=e.clientX+28;ty=e.clientY-120;if(!raf)raf=requestAnimationFrame(mv)});
      r.addEventListener('pointerleave',function(){peek.classList.remove('is-on')});
    });
  }

  /* --- doctors: filter by language spoken --- */
  var lb=document.querySelectorAll('[data-lang-f]'),docs=document.querySelectorAll('.doc[data-langs]'),dc=document.querySelector('[data-doc-count]');
  lb.forEach(function(b){b.addEventListener('click',function(){
    var l=b.getAttribute('data-lang-f');lb.forEach(function(o){o.setAttribute('aria-pressed',o===b?'true':'false')});
    var n=0;docs.forEach(function(d){var ok=l==='all'||d.getAttribute('data-langs').split(' ').indexOf(l)>-1;d.hidden=!ok;if(ok)n++});
    if(dc)dc.textContent=AR?(n+' طبيب'):(n+(n===1?' doctor':' doctors'));
  })});

  /* --- insurance: type your card's name --- */
  var q=document.querySelector('[data-ins-q]');
  if(q){var li=document.querySelectorAll('.ins__list li'),cnt=document.querySelector('[data-ins-count]');
    q.addEventListener('input',function(){var v=q.value.trim().toLowerCase(),n=0;
      li.forEach(function(l){var ok=!v||l.textContent.toLowerCase().indexOf(v)>-1;l.hidden=!ok;if(ok)n++});
      cnt.textContent=!v?'':(n?(AR?('نعم، '+n+' نتيجة. اتصل بنا لتأكيد فئة بطاقتك.'):('Yes, '+n+(n===1?' match':' matches')+'. Call us to confirm your plan.')):(AR?'لم نجدها في القائمة. اتصل بنا وسنتأكد لك.':'Not on our list. Call us and we will check for you.'));
    });
  }

  /* --- departments page: index follows the scroll --- */
  var idx=document.querySelectorAll('.idx a');
  if(idx.length&&'IntersectionObserver' in window){
    var map={};idx.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){idx.forEach(function(a){a.classList.remove('is-on')});var a=map[e.target.id];if(a){a.classList.add('is-on');var bar=a.parentElement;if(bar.scrollWidth>bar.clientWidth+4){var x=a.offsetLeft-(bar.clientWidth-a.offsetWidth)/2;bar.scrollTo({left:document.documentElement.dir==='rtl'?x-(bar.scrollWidth-bar.clientWidth):x,behavior:RM?'auto':'smooth'})}}}})},{rootMargin:'-30% 0px -65% 0px'});
    document.querySelectorAll('.dept[id]').forEach(function(s){so.observe(s)});
  }
})();
