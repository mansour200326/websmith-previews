/* Al Manar Arabian concept: small page behaviours (kit.js does the motion). */
(function(){
  var hd=document.querySelector('.hd');
  if(hd){var on=function(){hd.classList.toggle('is-scrolled',scrollY>8)};on();addEventListener('scroll',on,{passive:true});}

  var mb=document.querySelector('.hd__menu'),mn=document.getElementById('mnav');
  if(mb&&mn){mb.addEventListener('click',function(){var o=mn.classList.toggle('is-open');mb.setAttribute('aria-expanded',o)});}

  /* project ledger filter */
  document.querySelectorAll('[data-ledger]').forEach(function(box){
    var btns=box.querySelectorAll('[data-f]'),rows=box.querySelectorAll('tbody tr'),out=box.querySelector('[data-count]');
    btns.forEach(function(b){b.addEventListener('click',function(){
      var f=b.getAttribute('data-f'),n=0;
      btns.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
      rows.forEach(function(r){var show=f==='all'||r.getAttribute('data-d')===f;r.hidden=!show;if(show)n++;});
      if(out)out.textContent=n;
    })});
  });

  /* services side index */
  var idx=document.querySelectorAll('.svc__idx a');
  if(idx.length&&'IntersectionObserver' in window){
    var map={};idx.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){idx.forEach(function(a){a.classList.remove('is-on')});var a=map[e.target.id];if(a){a.classList.add('is-on');var bar=a.parentNode;if(bar.scrollWidth>bar.clientWidth){var r=a.getBoundingClientRect(),br=bar.getBoundingClientRect();bar.scrollBy({left:(r.left+r.width/2)-(br.left+br.width/2),behavior:'smooth'})}}}})},{rootMargin:'-40% 0px -55% 0px'});
    document.querySelectorAll('.dv-block[id]').forEach(function(s){io.observe(s)});
  }
  /* services folds: all open on wide screens, first-open on phones */
  if(matchMedia('(min-width:1050px)').matches){document.querySelectorAll('details.fold').forEach(function(d){d.open=true})}
})();
