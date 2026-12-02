/* Al Rehab concept: header state + product index hover preview */
(function(){
  var hd=document.querySelector('.hd');
  if(hd&&!hd.classList.contains('hd--solid')){
    var last=0,tick=false;
    function upd(){tick=false;var y=scrollY;hd.classList.toggle('is-solid',y>40);
      var menuOpen=hd.querySelector('.menu[open]');
      hd.classList.toggle('is-hidden',!menuOpen&&y>700&&y>last+4);if(y<last-4||y<700)hd.classList.remove('is-hidden');last=y}
    addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
  }
  // close the phone menu after a jump link
  document.querySelectorAll('.menu__panel a').forEach(function(a){a.addEventListener('click',function(){var m=a.closest('details');if(m)m.removeAttribute('open')})});

  // floating photo beside the cursor on the product index (desktop, fine pointer, motion allowed)
  var list=document.querySelector('[data-idx]');
  if(!list||!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var box=document.createElement('div');box.className='float';box.setAttribute('aria-hidden','true');document.body.appendChild(box);
  var imgs={};
  list.querySelectorAll('[data-img]').forEach(function(r){var s=r.getAttribute('data-img');if(!imgs[s]){var i=new Image();i.src=s;i.alt='';i.decoding='async';box.appendChild(i);imgs[s]=i}});
  var tx=0,ty=0,x=0,y=0,raf=null,on=false;
  function loop(){x+=(tx-x)*.16;y+=(ty-y)*.16;box.style.setProperty('--fx',x.toFixed(1)+'px');box.style.setProperty('--fy',y.toFixed(1)+'px');raf=(on||Math.abs(tx-x)>.5)?requestAnimationFrame(loop):null}
  var rtl=document.documentElement.dir==='rtl';
  list.addEventListener('mousemove',function(e){var w=box.offsetWidth,h=box.offsetHeight;tx=rtl?e.clientX-w-40:e.clientX+40;ty=e.clientY-h/2;
    if(tx+w>innerWidth-10)tx=e.clientX-w-40;if(tx<10)tx=e.clientX+40;if(!raf)raf=requestAnimationFrame(loop)});
  list.querySelectorAll('[data-img]').forEach(function(r){
    r.addEventListener('mouseenter',function(e){var s=r.getAttribute('data-img');for(var k in imgs)imgs[k].classList.toggle('is-on',k===s);
      if(!on){var w=box.offsetWidth,h=box.offsetHeight;x=tx=rtl?e.clientX-w-40:e.clientX+40;y=ty=e.clientY-h/2}on=true;box.classList.add('is-on');if(!raf)raf=requestAnimationFrame(loop)})});
  list.addEventListener('mouseleave',function(){on=false;box.classList.remove('is-on')});
})();
