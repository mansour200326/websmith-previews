/* Saudi Edrak concept: project register filter + show more. Content is all in the HTML without JS. */
(function(){
  var reg=document.querySelector('[data-reg]');if(!reg)return;
  var rows=[].slice.call(reg.querySelectorAll('.reg__row')),btns=[].slice.call(document.querySelectorAll('[data-reg-f]'));
  var more=document.querySelector('[data-reg-more]'),SHOW=matchMedia('(max-width:700px)').matches?4:10,group='all';
  function apply(){
    var n=0;
    rows.forEach(function(r){
      var ok=group==='all'||r.getAttribute('data-g')===group;
      r.hidden=!ok;if(!ok)return;
      r.classList.toggle('is-extra',n>=SHOW);n++;
      if(!r.classList.contains('is-in')&&r.getBoundingClientRect().top<innerHeight)r.classList.add('is-in');
    });
    if(more){more.hidden=!reg.classList.contains('is-short')||n<=SHOW;var c=more.querySelector('[data-n]');if(c)c.textContent=n}
  }
  reg.classList.add('is-short');
  btns.forEach(function(b){b.addEventListener('click',function(){
    group=b.getAttribute('data-reg-f');
    btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
    apply();
  })});
  if(more)more.addEventListener('click',function(){
    reg.classList.remove('is-short');more.hidden=true;
    var first=rows.filter(function(r){return!r.hidden&&r.classList.contains('is-extra')})[0];
    if(first){var a=first.querySelector('h3');if(a){a.setAttribute('tabindex','-1');a.focus({preventScroll:true})}}
  });
  apply();
})();
