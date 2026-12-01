/* Modern Ajman Steel concept: stock index hover photo (desktop pointer only). Kit motion lives in kit.js. */
(function(){
  var idx=document.querySelector('[data-idx]');
  if(!idx||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var box=document.createElement('div');box.className='idx__float';box.setAttribute('aria-hidden','true');
  var img=document.createElement('img');img.alt='';box.appendChild(img);document.body.appendChild(box);
  var x=0,y=0,tx=0,ty=0,raf=0;
  function loop(){x+=(tx-x)*(reduce?1:.16);y+=(ty-y)*(reduce?1:.16);box.style.left=x+'px';box.style.top=y+'px';
    if(Math.abs(tx-x)>.5||Math.abs(ty-y)>.5)raf=requestAnimationFrame(loop);else raf=0}
  idx.querySelectorAll('[data-img]').forEach(function(a){
    a.addEventListener('mouseenter',function(e){img.src=a.getAttribute('data-img');tx=x=e.clientX+170;ty=y=e.clientY;box.classList.add('on')});
    a.addEventListener('mousemove',function(e){tx=e.clientX+170;ty=e.clientY;if(!raf)raf=requestAnimationFrame(loop)});
    a.addEventListener('mouseleave',function(){box.classList.remove('on')});
  });
})();
