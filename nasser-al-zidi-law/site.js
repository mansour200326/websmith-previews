/* Nasser Al Zidi concept: header, phone menu, lawyers index preview. Kit motion lives in kit.js. */
(function(){
  var hd=document.querySelector('.hd');
  if(hd){var on=function(){hd.classList.toggle('is-scrolled',scrollY>8)};on();addEventListener('scroll',on,{passive:true})}
  var mb=document.querySelector('.menu-btn'),mn=document.getElementById('mnav');
  if(mb&&mn){mb.addEventListener('click',function(){var o=mn.classList.toggle('is-open');mb.setAttribute('aria-expanded',o)});
    mn.addEventListener('click',function(e){if(e.target.closest('a')){mn.classList.remove('is-open');mb.setAttribute('aria-expanded','false')}})}
  // lawyers index: the sticky portrait follows hover / keyboard focus
  var view=document.querySelector('.roster__view');
  if(view){
    var frame=view.querySelector('.roster__frame'),cap=view.querySelector('.roster__cap'),items=[].slice.call(document.querySelectorAll('.roster li'));
    var show=function(li){var k=li.getAttribute('data-k');[].forEach.call(frame.children,function(c){c.classList.toggle('is-on',c.getAttribute('data-k')===k)});
      cap.textContent=li.querySelector('.roster__name').textContent+(document.dir==='rtl'?'، ':', ')+li.querySelector('.roster__role').textContent};
    items.forEach(function(li){li.addEventListener('pointerenter',function(){show(li)});li.addEventListener('focusin',function(){show(li)})});
    if(items[0])show(items[0]);
  }
})();
