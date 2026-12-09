/* Balqis Throne Garage concept · kit 18 reveals + kit 19 magnetic + hours/map + hover photo + name drift */
(function(){
  var d=document.documentElement,RM=matchMedia('(prefers-reduced-motion: reduce)').matches,DESK=matchMedia('(min-width:900px) and (pointer:fine)').matches;
  // stagger
  document.querySelectorAll('[data-reveal-stagger]').forEach(function(p){var s=+p.getAttribute('data-reveal-stagger')||90;[].forEach.call(p.querySelectorAll('[data-reveal]'),function(c,i){if(!c.hasAttribute('data-reveal-delay'))c.setAttribute('data-reveal-delay',i*s)})});
  document.querySelectorAll('[data-reveal-delay]').forEach(function(e){e.style.setProperty('--k-rv-delay',e.getAttribute('data-reveal-delay')+'ms')});
  // split lines (by measuring word tops)
  function split(el){
    // keeps inline child elements (e.g. <span class="ar" lang="ar">, <em>) whole, with their class/lang/style
    if(!el.dataset.kTxt)el.dataset.kTxt=el.innerHTML;
    el.innerHTML=el.dataset.kTxt;var said=el.textContent.trim().replace(/\s+/g,' ');
    var esc=function(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;')},parts=[];
    [].slice.call(el.childNodes).forEach(function(n){if(n.nodeType===3)n.textContent.split(/\s+/).forEach(function(w){if(w)parts.push(esc(w))});else if(n.nodeType===1&&n.tagName!=='BR')parts.push(n.outerHTML)});
    el.innerHTML=parts.map(function(h){return'<span class="k-rv-w">'+h+'</span>'}).join(' ');
    var lines=[],top=null;[].forEach.call(el.children,function(w){var t=w.getBoundingClientRect().top;if(top===null||Math.abs(t-top)>2){lines.push([]);top=t}lines[lines.length-1].push(w.innerHTML)});
    // screen readers get the text once from a visually hidden copy (aria-label isn't allowed on spans)
    el.innerHTML='<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">'+esc(said)+'</span>'+lines.map(function(l,i){return'<span class="k-rv-line" aria-hidden="true"><span style="--l:'+i+'">'+l.join(' ')+'</span></span>'}).join('');
    el.classList.add('k-rv-ready');
  }
  var lineEls=[].slice.call(document.querySelectorAll('[data-reveal=lines]'));
  if(!RM){
    var ready=function(){lineEls.forEach(split)};
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ready);else ready();
    var rw=innerWidth;addEventListener('resize',function(){if(Math.abs(innerWidth-rw)>40){rw=innerWidth;lineEls.forEach(function(e){var on=e.classList.contains('is-in');split(e);if(on)e.classList.add('is-in')})}});
  }
  // observe
  var els=document.querySelectorAll('[data-reveal]');
  if(RM||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('is-in')});return}
  // clip reveals are fully clipped (zero visible area), which IntersectionObserver never reports, so watch their parent
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){(e.target.__kRv||[e.target]).forEach(function(x){x.classList.add('is-in')});io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px',threshold:0});
  els.forEach(function(e){var t=e.getAttribute('data-reveal')==='clip'&&e.parentElement?e.parentElement:e;(t.__kRv=t.__kRv||[]).push(e);io.observe(t)});
  // parallax
  var px=[].slice.call(document.querySelectorAll('[data-speed]'));
  if(DESK&&px.length){var tk=false;function upd(){tk=false;var vh=innerHeight;px.forEach(function(e){var r=e.parentElement.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;var c=(r.top+r.height/2-vh/2);e.style.transform='translate3d(0,'+(c*(+e.getAttribute('data-speed'))).toFixed(1)+'px,0)'})}
    addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});upd();}
  // Lenis (opt-in)
  if(DESK&&d.hasAttribute('data-lenis')){var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/lenis@1.3.4/dist/lenis.min.js';s.async=true;
    s.onload=function(){if(!window.Lenis)return;var l=new Lenis({lerp:.11,smoothWheel:true});window.kLenis=l;(function raf(t){l.raf(t);requestAnimationFrame(raf)})(performance.now());
      document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href').length<2)return;var t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();l.scrollTo(t,{offset:-70})}})};
    document.head.appendChild(s);}
})();
(function(){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  document.querySelectorAll('[data-k-magnetic]').forEach(function(el){
    var k=parseFloat(el.getAttribute('data-k-magnetic'))||.35;
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();var x=(e.clientX-r.left-r.width/2)*k,y=(e.clientY-r.top-r.height/2)*k;el.classList.add('is-mag');el.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0)'});
    el.addEventListener('pointerleave',function(){el.classList.remove('is-mag');el.style.transform=''});
  });
})();
(function(){
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Opening hours in Dubai time: Mon–Sat 8:00–13:00 and 14:00–19:00, Sunday closed (Google listing)
  var H={1:[[8,13],[14,19]],2:[[8,13],[14,19]],3:[[8,13],[14,19]],4:[[8,13],[14,19]],5:[[8,13],[14,19]],6:[[8,13],[14,19]]};
  var parts=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dubai',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
  var g=function(t){return(parts.find(function(p){return p.type===t})||{}).value};
  var day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),now=(+g('hour')%24)+(+g('minute'))/60;
  var open=(H[day]||[]).some(function(s){return now>=s[0]&&now<s[1]});
  var lunch=day>0&&now>=13&&now<14;
  var AR=document.documentElement.lang==='ar';
  document.querySelectorAll('[data-badge]').forEach(function(b){b.hidden=false;b.classList.add(open?'is-open':'is-shut');
    b.querySelector('span').textContent=open?(AR?'مفتوح الآن':'Open now'):lunch?(AR?'استراحة الغداء، نفتح 2 ظهراً':'Lunch break, back at 2pm'):(AR?'مغلق الآن':'Closed now')});
  document.querySelectorAll('tr[data-day="'+day+'"]').forEach(function(r){r.classList.add('is-today')});
  // tap-to-load map
  document.querySelectorAll('[data-map]').forEach(function(m){var btn=m.querySelector('button');
    function load(){if(m.querySelector('iframe'))return;var f=document.createElement('iframe');f.src=m.getAttribute('data-src');f.title=AR?'خريطة الموقع':'Map to Balqis Throne Garage';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';f.onload=function(){f.classList.add('is-on');if(btn)btn.remove()};m.appendChild(f)}
    if(btn)btn.addEventListener('click',load)});
  // floating photo over the jobs list (desktop pointer only)
  var fine=matchMedia('(hover:hover) and (pointer:fine) and (min-width:900px)').matches;
  var list=document.querySelector('[data-float]');
  if(list&&fine&&!RM){var box=document.createElement('div');box.className='float-ph';box.setAttribute('aria-hidden','true');var im=document.createElement('img');im.alt='';box.appendChild(im);document.body.appendChild(box);
    var x=0,y=0,tx=0,ty=0,run=false;
    function tick(){x+=(tx-x)*.16;y+=(ty-y)*.16;box.style.left=(x+28)+'px';box.style.top=(y-120)+'px';if(run)requestAnimationFrame(tick)}
    list.querySelectorAll('[data-img]').forEach(function(a){
      a.addEventListener('pointerenter',function(e){im.src=a.getAttribute('data-img');box.classList.add('on');tx=e.clientX;ty=e.clientY;if(!run){x=tx;y=ty;run=true;tick()}});
      a.addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY});
      a.addEventListener('pointerleave',function(){box.classList.remove('on');setTimeout(function(){if(!box.classList.contains('on'))run=false},500)});
    });}
  // giant name drifts sideways with scroll (desktop)
  var big=document.querySelector('.name__big');
  if(big&&!RM){var dir=document.documentElement.dir==='rtl'?0:-1,tk=false;if(!dir)return;
    function upd(){tk=false;var r=big.getBoundingClientRect(),vh=innerHeight;if(r.bottom<0||r.top>vh)return;var p=(vh-r.top)/(vh+r.height);big.style.transform='translate3d('+(dir*p*12).toFixed(2)+'vw,0,0)'}
    addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});upd();}
})();
