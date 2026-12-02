/* City Building Contracting concept: page behaviour (kit parts are in kit.js). */
(function(){
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // header shadow once scrolled
  var hd=document.querySelector('.hd');
  if(hd){var on=false;addEventListener('scroll',function(){var s=scrollY>8;if(s!==on){on=s;hd.classList.toggle('is-scrolled',s)}},{passive:true})}

  // line drawings draw themselves when they come into view (hero: straight away)
  // phones: crop the hero elevation to a 150px band instead of shrinking it
  var he=document.querySelector('.hero__elev svg');
  if(he){var mq=matchMedia('(max-width:999px)');var fit=function(){he.setAttribute('preserveAspectRatio',mq.matches?'xMidYMax slice':'xMidYMax meet')};fit();mq.addEventListener&&mq.addEventListener('change',fit)}
  var draws=[].slice.call(document.querySelectorAll('.draw'));
  // non-scaling strokes measure dashes in screen space, so drop the dash once the line has drawn
  draws.forEach(function(d){new MutationObserver(function(m,o){if(d.classList.contains('is-in')){o.disconnect();setTimeout(function(){d.classList.add('done')},2400)}}).observe(d,{attributes:true,attributeFilter:['class']})});
  if(RM||!('IntersectionObserver' in window)){draws.forEach(function(d){d.classList.add('is-in')})}
  else{
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    draws.forEach(function(d){if(d.hasAttribute('data-now'))requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('is-in')})});else io.observe(d)});
  }

  // project register: filters + the drawing panel follows the row you point at
  var reg=document.querySelector('[data-reg]');
  if(reg){
    var rows=[].slice.call(reg.querySelectorAll('tbody tr')),btns=[].slice.call(document.querySelectorAll('[data-filter]'));
    var panel=document.querySelector('.reg__panel'),cap=panel&&panel.querySelector('figcaption');
    function show(tr){
      if(!panel||!tr)return;var t=tr.getAttribute('data-type');
      [].forEach.call(panel.querySelectorAll('svg'),function(s){s.classList.toggle('is-on',s.getAttribute('data-type')===t)});
      rows.forEach(function(r){r.classList.toggle('is-hot',r===tr)});
      if(cap)cap.innerHTML='<b>'+tr.querySelector('.c').textContent+'</b>'+tr.querySelector('.w').textContent;
    }
    rows.forEach(function(r){r.addEventListener('pointerenter',function(){show(r)})});
    btns.forEach(function(b){b.addEventListener('click',function(){
      var f=b.getAttribute('data-filter');btns.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
      var first=null;rows.forEach(function(r){var ok=f==='all'||r.getAttribute('data-group')===f;r.hidden=!ok;if(ok&&!first)first=r});
      show(first);
    })});
    var all=document.querySelector('[data-showall]');
    if(all)all.addEventListener('click',function(){reg.classList.add('is-all');all.setAttribute('aria-expanded','true');all.parentNode.hidden=true});
    btns.forEach(function(b){b.addEventListener('click',function(){if(b.getAttribute('data-filter')!=='all'&&all){reg.classList.add('is-all');all.parentNode.hidden=true}})});
    show(rows[0]);
  }
})();
