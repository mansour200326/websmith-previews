/* Alumaco concept — Websmith. Kit 03, 06, 11, 16, 18, 19 + header, hero, project index. */
(function(){
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
  var rtl=document.documentElement.dir==='rtl';

  /* header: scrolled shadow + phone menu */
  var hd=document.querySelector('.hd');
  if(hd){var sc=function(){hd.classList.toggle('is-scrolled',scrollY>8)};addEventListener('scroll',sc,{passive:true});sc();}
  var mb=document.querySelector('.hd__menu'),menu=document.getElementById('menu');
  if(mb&&menu){
    mb.addEventListener('click',function(){var o=menu.classList.toggle('is-open');mb.setAttribute('aria-expanded',o);menu.inert=!o});
    menu.inert=true;
    addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('is-open')){menu.classList.remove('is-open');mb.setAttribute('aria-expanded','false');menu.inert=true;mb.focus()}});
    menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('is-open');mb.setAttribute('aria-expanded','false');menu.inert=true})});
  }

  /* hero: pause the tower columns off-screen or when the tab is hidden */
  var hero=document.querySelector('.hero');
  if(hero&&'IntersectionObserver' in window){new IntersectionObserver(function(e){hero.classList.toggle('is-off',!e[0].isIntersecting)}).observe(hero)}

  /* kit 03: featured projects reel with a docked card */
  document.querySelectorAll('[data-k-seq]').forEach(function(root){
    var frames=[].slice.call(root.querySelectorAll('[data-k-seq-frame]'));
    var bars=root.querySelector('[data-k-seq-bars]'),name=root.querySelector('[data-k-seq-name]'),meta=root.querySelector('[data-k-seq-meta]'),cnt=root.querySelector('[data-k-seq-count]');
    var ms=+root.getAttribute('data-k-seq-ms')||4600,i=0,t=null,visible=false,hover=false;
    root.style.setProperty('--k-seq-ms',ms+'ms');
    var pad=function(n){return(n<10?'0':'')+n};
    var lbl=root.getAttribute('data-k-seq-label')||'Show project ';
    var btns=frames.map(function(f,n){var b=document.createElement('button');b.className='k-seq__bar';b.type='button';b.setAttribute('aria-label',lbl+(n+1)+': '+f.getAttribute('data-name'));b.onclick=function(){go(n)};bars.appendChild(b);return b});
    function go(n){
      frames[i].classList.remove('is-on');i=(n+frames.length)%frames.length;
      var img=frames[i].querySelector('img');if(img&&img.loading==='lazy')img.loading='eager';
      frames[i].classList.add('is-on');
      btns.forEach(function(b,k){b.classList.toggle('is-done',k<i);b.classList.remove('is-on')});
      void btns[i].offsetWidth;btns[i].classList.add('is-on');
      if(name)name.textContent=frames[i].getAttribute('data-name');
      if(meta)meta.textContent=frames[i].getAttribute('data-meta');
      if(cnt)cnt.textContent=pad(i+1)+' / '+pad(frames.length);
      schedule();
    }
    function schedule(){clearTimeout(t);if(RM||!visible||hover||document.hidden){root.classList.add('is-paused');return}root.classList.remove('is-paused');t=setTimeout(function(){go(i+1)},ms)}
    new IntersectionObserver(function(e){visible=e[0].isIntersecting;schedule()},{threshold:.25}).observe(root);
    root.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){hover=true;schedule()}});
    root.addEventListener('pointerleave',function(){hover=false;schedule()});
    document.addEventListener('visibilitychange',schedule);
    addEventListener('load',function(){frames.forEach(function(f){var im=f.querySelector('img');if(im)im.loading='eager'})});
    go(0);
  });

  /* project index: country filter + floating photo on hover */
  var list=document.querySelector('[data-plist]');
  if(list){
    var rows=[].slice.call(list.querySelectorAll('.prow'));
    document.querySelectorAll('[data-filter]').forEach(function(b,_,all){
      b.addEventListener('click',function(){var f=b.getAttribute('data-filter');
        [].forEach.call(document.querySelectorAll('[data-filter]'),function(x){x.setAttribute('aria-pressed',x===b)});
        rows.forEach(function(r){r.hidden=!(f==='all'||r.getAttribute('data-c')===f)});
        var st=document.querySelector('[data-pcount]');if(st)st.textContent=rows.filter(function(r){return!r.hidden}).length;
      });
    });
    if(FINE&&!RM){
      var fl=document.createElement('div');fl.className='pfloat';fl.setAttribute('aria-hidden','true');var im=new Image();im.alt='';fl.appendChild(im);document.body.appendChild(fl);
      var tx=0,ty=0,x=0,y=0,run=false;
      function loop(){x+=(tx-x)*.16;y+=(ty-y)*.16;fl.style.setProperty('--fx',x+'px');fl.style.setProperty('--fy',y+'px');if(run)requestAnimationFrame(loop)}
      list.addEventListener('pointermove',function(e){var w=fl.offsetWidth,h=fl.offsetHeight;tx=e.clientX+(rtl?-w-36:36);ty=e.clientY-h/2;if(tx+w>innerWidth)tx=e.clientX-w-36;if(tx<0)tx=e.clientX+36});
      rows.forEach(function(r){var u=r.getAttribute('data-img');if(!u)return;r.classList.add('has-img');
        r.addEventListener('pointerenter',function(){im.src=u;fl.classList.add('is-on');if(!run){run=true;x=tx;y=ty;loop()}});
        r.addEventListener('pointerleave',function(){fl.classList.remove('is-on');run=false})});
    }
  }

  /* kit 11: accordion height animation */
  document.querySelectorAll('[data-k-acc] .k-acc__row').forEach(function(d){var s=d.querySelector('summary'),b=d.querySelector('.k-acc__body');
    s.addEventListener('click',function(e){if(RM||!b.animate)return;e.preventDefault();
      if(d.open){var h=b.offsetHeight;b.animate({height:[h+'px','0px'],opacity:[1,0]},{duration:380,easing:'cubic-bezier(.16,1,.3,1)'}).onfinish=function(){d.open=false}}
      else{d.open=true;var h2=b.offsetHeight;b.animate({height:['0px',h2+'px'],opacity:[0,1]},{duration:520,easing:'cubic-bezier(.16,1,.3,1)'})}})});

  /* kit 16: tap-to-load map */
  document.querySelectorAll('[data-k-map]').forEach(function(m){var btn=m.querySelector('button');
    if(btn)btn.addEventListener('click',function(){if(m.querySelector('iframe'))return;var f=document.createElement('iframe');f.src=m.getAttribute('data-src');f.title=m.getAttribute('data-title')||'Map';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';f.onload=function(){f.classList.add('is-on');btn.remove()};m.appendChild(f)})});

  /* kit 06: counters */
  var cs=document.querySelectorAll('[data-k-count]');
  if(cs.length&&!RM&&'IntersectionObserver' in window){
    var fmt=function(el,v){return el.hasAttribute('data-k-count-raw')?String(Math.round(v)):Math.round(v).toLocaleString('en-US')};
    var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);var el=e.target,to=+el.getAttribute('data-k-count'),from=+(el.getAttribute('data-k-count-from')||0),t0=performance.now();
      (function f(t){var k=Math.min(1,(t-t0)/1600),q=1-Math.pow(1-k,4);el.textContent=fmt(el,from+(to-from)*q);if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.5});
    cs.forEach(function(el){el.style.minWidth=el.offsetWidth+'px';el.style.display='inline-block';el.textContent=fmt(el,+(el.getAttribute('data-k-count-from')||0));cio.observe(el)});
  }

  /* kit 19: magnetic buttons */
  if(FINE&&!RM)document.querySelectorAll('[data-k-magnetic]').forEach(function(el){var k=parseFloat(el.getAttribute('data-k-magnetic'))||.3;
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.classList.add('is-mag');el.style.transform='translate3d('+((e.clientX-r.left-r.width/2)*k).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*k).toFixed(1)+'px,0)'});
    el.addEventListener('pointerleave',function(){el.classList.remove('is-mag');el.style.transform=''})});

  /* kit 18: reveals */
  document.querySelectorAll('[data-reveal-stagger]').forEach(function(p){var s=+p.getAttribute('data-reveal-stagger')||90;[].forEach.call(p.querySelectorAll('[data-reveal]'),function(c,i){if(!c.hasAttribute('data-reveal-delay'))c.setAttribute('data-reveal-delay',i*s)})});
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
  if(RM||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('is-in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){(e.target.__kRv||[e.target]).forEach(function(x){x.classList.add('is-in')});io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:0});
  els.forEach(function(e){var t=e.getAttribute('data-reveal')==='clip'&&e.parentElement?e.parentElement:e;(t.__kRv=t.__kRv||[]).push(e);io.observe(t)});
  var px=[].slice.call(document.querySelectorAll('[data-speed]'));
  if(matchMedia('(min-width:900px) and (pointer:fine)').matches&&px.length){var tk=false;var upd=function(){tk=false;var vh=innerHeight;px.forEach(function(e){var r=e.parentElement.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;e.style.transform='translate3d(0,'+((r.top+r.height/2-vh/2)*(+e.getAttribute('data-speed'))).toFixed(1)+'px,0)'})};
    addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});upd()}
})();
