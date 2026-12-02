/* ECEC concept: project register hover preview (desktop, fine pointer only). Kit motion lives in kit.js. */
(function(){
  var reg=document.querySelector('[data-reg]');
  if(!reg||!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var rtl=document.documentElement.dir==='rtl';
  var fl=document.createElement('div');fl.className='reg__float';fl.setAttribute('aria-hidden','true');document.body.appendChild(fl);
  var imgs={},x=0,y=0,tx=0,ty=0,run=false;
  function loop(){x+=(tx-x)*.15;y+=(ty-y)*.15;fl.style.setProperty('--fx',x+'px');fl.style.setProperty('--fy',y+'px');if(run)requestAnimationFrame(loop)}
  reg.addEventListener('pointermove',function(e){var w=fl.offsetWidth,h=fl.offsetHeight;tx=rtl?e.clientX+48:e.clientX-w-48;ty=e.clientY-h/2;if(tx<8)tx=e.clientX+48});
  reg.querySelectorAll('[data-img]').forEach(function(r){
    var u=r.getAttribute('data-img');
    r.addEventListener('pointerenter',function(){
      if(!imgs[u]){var i=new Image();i.src=u;i.alt='';i.decoding='async';fl.appendChild(i);imgs[u]=i}
      for(var k in imgs)imgs[k].classList.toggle('is-on',k===u);
      fl.classList.add('is-on');if(!run){run=true;x=tx;y=ty;loop()}
    });
    r.addEventListener('pointerleave',function(){fl.classList.remove('is-on');run=false});
  });
})();
