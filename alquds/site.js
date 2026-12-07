/* Arabian Jerusalem concept: header, phone menu, stock-board floating photo. Kit motion lives in kit.js. */
(function(){
  var d=document.documentElement,hd=document.querySelector('.hd'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // header turns solid once the hero is behind it
  if(hd&&!hd.classList.contains('hd--solid')){
    var upd=function(){hd.classList.toggle('is-solid',scrollY>innerHeight*.6||d.classList.contains('menu-open'))};
    addEventListener('scroll',upd,{passive:true});upd();
  }
  // phone menu
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('mnav');
  if(btn&&nav){
    var set=function(o){d.classList.toggle('menu-open',o);btn.setAttribute('aria-expanded',o);nav.inert=!o;if(hd&&!hd.classList.contains('hd--solid'))hd.classList.toggle('is-solid',o||scrollY>innerHeight*.6)};
    set(false);
    btn.addEventListener('click',function(){set(!d.classList.contains('menu-open'))});
    nav.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
    addEventListener('keydown',function(e){if(e.key==='Escape'&&d.classList.contains('menu-open')){set(false);btn.focus()}});
  }
  // stock board: one floating photo follows the pointer over the rows (desktop, mouse only)
  var board=document.querySelector('[data-board]'),fl=document.querySelector('.float');
  if(board&&fl&&!RM&&matchMedia('(hover:hover) and (pointer:fine) and (min-width:900px)').matches){
    var imgs={},x=0,y=0,tx=0,ty=0,raf=0,on=false;
    board.querySelectorAll('[data-img]').forEach(function(r){var src=r.getAttribute('data-img');if(!imgs[src]){var im=new Image();im.src=src;im.alt='';im.decoding='async';fl.appendChild(im);imgs[src]=im}});
    function loop(){x+=(tx-x)*.16;y+=(ty-y)*.16;fl.style.setProperty('--x',x.toFixed(1)+'px');fl.style.setProperty('--y',y.toFixed(1)+'px');raf=on||Math.abs(tx-x)>.5?requestAnimationFrame(loop):0}
    board.addEventListener('pointermove',function(e){tx=e.clientX+28;ty=e.clientY-fl.offsetHeight/2;if(tx+fl.offsetWidth>innerWidth-16)tx=e.clientX-fl.offsetWidth-28;if(!raf)raf=requestAnimationFrame(loop)});
    board.addEventListener('pointerover',function(e){var r=e.target.closest('[data-img]');if(!r)return;var src=r.getAttribute('data-img');
      if(!on){x=tx;y=ty}on=true;fl.classList.add('is-on');for(var k in imgs)imgs[k].classList.toggle('is-on',k===src)});
    board.addEventListener('pointerleave',function(){on=false;fl.classList.remove('is-on')});
    board.addEventListener('pointerover',function(e){if(!e.target.closest('[data-img]')&&on){fl.classList.remove('is-on');on=false}});
  }
})();
