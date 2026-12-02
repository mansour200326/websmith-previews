/* Royal Vision Glass — concept by Websmith. Kit 06, 08, 16, 18, 19 (restyled) + rail, header, menu. */
(function(){
  var d=document.documentElement,RM=matchMedia('(prefers-reduced-motion: reduce)').matches,DESK=matchMedia('(min-width:900px) and (pointer:fine)').matches;
  var AR=d.lang==='ar';

  /* ---- header: border when scrolled, mobile menu ---- */
  var head=document.querySelector('.head');
  if(head){var st=function(){head.classList.toggle('is-stuck',scrollY>8)};addEventListener('scroll',st,{passive:true});st()}
  var mb=document.querySelector('.menu-btn'),mn=document.getElementById('mnav');
  if(mb&&mn)mb.addEventListener('click',function(){var o=mn.classList.toggle('is-open');mb.setAttribute('aria-expanded',o)});

  /* ---- open now (Dubai time), used by hero meta and the visit block ---- */
  var H={"1":[8,17],"2":[8,17],"3":[8,17],"4":[8,17],"5":[8,17],"6":[8,17]};
  var parts=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dubai',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
  var g=function(t){return(parts.find(function(p){return p.type===t})||{}).value};
  var day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),now=(+g('hour')%24)+(+g('minute'))/60;
  var span=H[day]||[],isOpen=span.length===2&&now>=span[0]&&now<span[1];
  document.querySelectorAll('[data-open]').forEach(function(b){b.hidden=false;b.classList.add(isOpen?'is-open':'is-shut');var s=b.querySelector('span');if(s)s.textContent=isOpen?b.getAttribute('data-open'):b.getAttribute('data-shut')});
  document.querySelectorAll('[data-k-hours]').forEach(function(root){var row=root.querySelector('tr[data-day="'+day+'"]');if(row)row.classList.add('is-today')});
  document.querySelectorAll('[data-k-map]').forEach(function(m){
    var btn=m.querySelector('button');
    function load(){if(m.querySelector('iframe'))return;var f=document.createElement('iframe');f.src=m.getAttribute('data-src');f.title=AR?'الخريطة':'Map of the workshop';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';f.onload=function(){f.classList.add('is-on');if(btn)btn.remove()};m.appendChild(f)}
    if(btn)btn.addEventListener('click',load);
    if(matchMedia('(min-width:1000px)').matches)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();load()}},{rootMargin:'200px'}).observe(m);
  });

  /* ---- kit 18: reveals ---- */
  document.querySelectorAll('[data-reveal-stagger]').forEach(function(p){var s=+p.getAttribute('data-reveal-stagger')||90;[].forEach.call(p.querySelectorAll('[data-reveal]'),function(c,i){if(!c.hasAttribute('data-reveal-delay'))c.setAttribute('data-reveal-delay',i*s)})});
  document.querySelectorAll('[data-reveal-delay]').forEach(function(e){e.style.setProperty('--k-rv-delay',e.getAttribute('data-reveal-delay')+'ms')});
  function split(el){
    if(!el.dataset.kTxt)el.dataset.kTxt=el.innerHTML;
    el.innerHTML=el.dataset.kTxt;var said=el.textContent.trim().replace(/\s+/g,' ');
    var esc=function(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;')},ps=[];
    [].slice.call(el.childNodes).forEach(function(n){if(n.nodeType===3)n.textContent.split(/\s+/).forEach(function(w){if(w)ps.push(esc(w))});else if(n.nodeType===1&&n.tagName!=='BR')ps.push(n.outerHTML)});
    el.innerHTML=ps.map(function(h){return'<span class="k-rv-w">'+h+'</span>'}).join(' ');
    var lines=[],top=null;[].forEach.call(el.children,function(w){var t=w.getBoundingClientRect().top;if(top===null||Math.abs(t-top)>2){lines.push([]);top=t}lines[lines.length-1].push(w.innerHTML)});
    el.innerHTML='<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">'+esc(said)+'</span>'+lines.map(function(l,i){return'<span class="k-rv-line" aria-hidden="true"><span style="--l:'+i+'">'+l.join(' ')+'</span></span>'}).join('');
    el.classList.add('k-rv-ready');
  }
  var lineEls=[].slice.call(document.querySelectorAll('[data-reveal=lines]'));
  var els=document.querySelectorAll('[data-reveal]');
  if(RM||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('is-in')})}
  else{
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){(e.target.__kRv||[e.target]).forEach(function(x){x.classList.add('is-in')});io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:0});
    var started=false,start=function(){
      if(started)return;started=true;
      lineEls.forEach(split);
      els.forEach(function(e){var k=e.getAttribute('data-reveal');var t=(k==='clip'||k==='wipe')&&e.parentElement?e.parentElement:e;(t.__kRv=t.__kRv||[]).push(e);io.observe(t)});
    };
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(start);else start();
    setTimeout(start,1500);
    var rw=innerWidth;addEventListener('resize',function(){if(Math.abs(innerWidth-rw)>40){rw=innerWidth;lineEls.forEach(function(e){var on=e.classList.contains('is-in');split(e);if(on)e.classList.add('is-in')})}});
  }

  /* ---- kit 19: magnetic ---- */
  if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!RM){
    document.querySelectorAll('[data-k-magnetic]').forEach(function(el){
      var k=parseFloat(el.getAttribute('data-k-magnetic'))||.3;
      el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.classList.add('is-mag');el.style.transform='translate3d('+((e.clientX-r.left-r.width/2)*k).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*k).toFixed(1)+'px,0)'});
      el.addEventListener('pointerleave',function(){el.classList.remove('is-mag');el.style.transform=''});
    });
  }

  /* ---- kit 06: counter ---- */
  var cs=document.querySelectorAll('[data-k-count]');
  if(cs.length&&!RM&&'IntersectionObserver' in window){
    var fmt=function(v){return Math.round(v).toLocaleString('en-US')};
    var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);var el=e.target,to=+el.getAttribute('data-k-count'),t0=performance.now();
      (function f(t){var k=Math.min(1,(t-t0)/1600),ee=1-Math.pow(1-k,4);el.textContent=fmt(to*ee);if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.5});
    cs.forEach(function(el){el.style.minWidth=el.offsetWidth+'px';el.style.display='inline-block';el.textContent='0';cio.observe(el)});
  }

  /* ---- kit 08: work wall + lightbox ---- */
  document.querySelectorAll('[data-k-gal]').forEach(function(root){
    var items=[].slice.call(root.querySelectorAll('.k-gal__item'));
    if(RM){items.forEach(function(i){i.classList.add('is-in')})}
    else{
      var gio=new IntersectionObserver(function(es){es.forEach(function(e,k){if(e.isIntersecting){var el=e.target;setTimeout(function(){el.classList.add('is-in')},(k%4)*90);gio.unobserve(el)}})},{rootMargin:'0px 0px -8% 0px'});
      var sweep=function(){var left=0;items.forEach(function(i){if(i.classList.contains('is-in'))return;left++;if(i.getBoundingClientRect().top<innerHeight*.92)i.classList.add('is-in')});if(!left)removeEventListener('scroll',onS)},tk=0;
      var onS=function(){clearTimeout(tk);tk=setTimeout(sweep,150)};addEventListener('scroll',onS,{passive:true});
      items.forEach(function(i){gio.observe(i)});
    }
    var fb=root.querySelector('[data-k-gal-filter]');
    if(fb)fb.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var c=b.dataset.cat;
      fb.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
      items.forEach(function(i){i.hidden=!(c==='all'||(' '+i.dataset.cat+' ').indexOf(' '+c+' ')>-1);if(!i.hidden)i.classList.add('is-in')})});
    var lb=document.querySelector('.k-lb');
    if(!lb){lb=document.createElement('dialog');lb.className='k-lb';lb.setAttribute('aria-label',AR?'عارض الصور':'Photo viewer');
      lb.innerHTML='<div class="k-lb__top"><span class="k-lb__count"></span><button class="k-lb__close" aria-label="'+(AR?'إغلاق':'Close')+'">×</button></div><div class="k-lb__stage"><button class="k-lb__nav k-lb__prev" aria-label="'+(AR?'السابق':'Previous')+'">←</button><img alt=""><button class="k-lb__nav k-lb__next" aria-label="'+(AR?'التالي':'Next')+'">→</button></div><p class="k-lb__cap"></p>';
      document.body.appendChild(lb);}
    var img=lb.querySelector('img'),cap=lb.querySelector('.k-lb__cap'),cnt=lb.querySelector('.k-lb__count'),cur=0,list=items,RTL=d.dir==='rtl';
    function show(n){list=items.filter(function(i){return!i.hidden});cur=(n+list.length)%list.length;var a=list[cur];
      img.src=a.href;img.alt=(a.querySelector('img')||{}).alt||'';cap.textContent=a.dataset.cap||'';cnt.textContent=(cur+1)+' / '+list.length;
      img.style.animation='none';void img.offsetWidth;img.style.animation='';}
    items.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();list=items.filter(function(i){return!i.hidden});show(list.indexOf(a));lb.showModal()})});
    lb.querySelector('.k-lb__prev').onclick=function(){show(cur-1)};
    lb.querySelector('.k-lb__next').onclick=function(){show(cur+1)};
    lb.querySelector('.k-lb__close').onclick=function(){lb.close()};
    lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('k-lb__stage'))lb.close()});
    lb.addEventListener('keydown',function(e){if(e.key==='ArrowRight')show(cur+(RTL?-1:1));if(e.key==='ArrowLeft')show(cur+(RTL?1:-1))});
    var x0=null;lb.addEventListener('pointerdown',function(e){x0=e.clientX});
    lb.addEventListener('pointerup',function(e){if(x0===null)return;var dx=e.clientX-x0;x0=null;if(Math.abs(dx)>50)show(cur+((dx<0)!==RTL?1:-1))});
  });

  /* ---- index rail: current section + page progress ---- */
  var rail=document.querySelector('.rail');
  if(rail){
    var secs=[].slice.call(document.querySelectorAll('[data-rail]')),nEl=rail.querySelector('.rail__n'),lab=rail.querySelector('.rail__now'),bar=rail.querySelector('.rail__bar i');
    var of=rail.querySelector('.rail__of');if(of)of.textContent='/ '+(secs.length<10?'0':'')+secs.length;
    var tick=false;function upd(){tick=false;var h=document.documentElement.scrollHeight-innerHeight;if(bar)bar.parentElement.style.setProperty('--p',h>0?Math.min(1,scrollY/h).toFixed(3):0);
      var cur=0;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<innerHeight*.45)cur=i});
      if(secs[cur]){var n=cur+1;nEl.textContent=(n<10?'0':'')+n;if(lab.textContent!==secs[cur].getAttribute('data-rail'))lab.textContent=secs[cur].getAttribute('data-rail')}}
    addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
  }
})();
