/* Perfect Sign concept.
   1) Hero sequence: 4 own photos, 3.5s each, 0.9s crossfade, Ken Burns per frame, caption + 01/04 counter in the tag.
      Without JS or with reduced motion only the first frame (fan wall) shows. Pauses when the tab is hidden.
   2) Friday hours aren't confirmed: on Fridays (Dubai time) the live badge says "Friday: call first" with a grey dot. */
(function(){
  var seq=document.querySelector('[data-seq]');
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(seq&&!still){
    var fs=[].slice.call(seq.querySelectorAll('.seq__f')),cap=document.querySelector('[data-seq-cap]'),num=document.querySelector('[data-seq-n]'),i=0,t;
    fs[0].classList.add('is-kb');
    var go=function(){
      var prev=fs[i];i=(i+1)%fs.length;var f=fs[i];
      f.classList.remove('is-kb');void f.offsetWidth;f.classList.add('is-kb','is-on');prev.classList.remove('is-on');f.removeAttribute('aria-hidden');prev.setAttribute('aria-hidden','true');
      setTimeout(function(){prev.classList.remove('is-kb')},950);
      if(cap)cap.textContent=f.getAttribute('data-cap');if(num)num.textContent='0'+(i+1)+'/0'+fs.length;
    };
    var run=function(){clearInterval(t);if(!document.hidden)t=setInterval(go,3500)};
    document.addEventListener('visibilitychange',run);run();
  }
  var fri=function(){
    var d=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dubai',weekday:'short'}).format(new Date());
    if(d!=='Fri')return;
    var ar=document.documentElement.lang==='ar';
    document.querySelectorAll('[data-k-badge]').forEach(function(b){
      b.classList.remove('is-open','is-shut');b.classList.add('is-fri');b.hidden=false;
      b.querySelector('span').textContent=ar?'الجمعة: اتصل قبل ما تجي':'Friday: call first';
    });
  };
  fri();window.addEventListener('load',fri);
})();
