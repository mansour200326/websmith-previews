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
      box.setAttribute('data-f',f);
      rows.forEach(function(r){var show=f==='all'||r.getAttribute('data-d')===f;r.hidden=!show;if(show)n++;});
      if(out)out.textContent=n;
    })});
  });

  /* ledger: phones see 8 rows first */
  document.querySelectorAll('[data-ledger][data-more-label]').forEach(function(box){
    var rows=box.querySelectorAll('tbody tr');if(rows.length<=8)return;
    rows.forEach(function(r,i){if(i>=8)r.classList.add('x')});
    box.setAttribute('data-f','all');box.classList.add('is-collapsed');
    var btn=document.createElement('button');btn.type='button';btn.className='ledger__more';btn.textContent=box.getAttribute('data-more-label');
    btn.addEventListener('click',function(){box.classList.remove('is-collapsed');rows[8].querySelector('td.p')&&rows[8].scrollIntoView({block:'nearest'})});
    box.querySelector('table').after(btn);
  });

  /* divisions: real photo in the empty right half on hover */
  document.querySelectorAll('.k-acc__list').forEach(function(list){
    var fig=list.querySelector('.acc-prev');if(!fig)return;var img=fig.querySelector('img');
    list.querySelectorAll('[data-prev]').forEach(function(row){
      var pre=new Image();pre.src=row.getAttribute('data-prev');
      row.addEventListener('mouseenter',function(){
        if(getComputedStyle(fig).display==='none')return;
        img.src=row.getAttribute('data-prev');
        var t=row.offsetTop+Math.min(row.querySelector('summary').offsetHeight,140)/2-fig.offsetHeight/2;
        fig.style.top=Math.max(-40,Math.min(t,list.offsetHeight-fig.offsetHeight))+'px';fig.classList.add('is-on');
      });
    });
    list.addEventListener('mouseleave',function(){fig.classList.remove('is-on')});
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
