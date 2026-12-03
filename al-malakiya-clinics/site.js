/* Al Malakiya Clinics concept: menu, doctor filter, services index. Kit motion lives in kit.js. */
(function(){
  var hd=document.querySelector('.hd'),mb=document.querySelector('.hd__menu');
  if(hd&&mb){mb.addEventListener('click',function(){var o=hd.classList.toggle('is-open');mb.setAttribute('aria-expanded',o)});}

  var grid=document.querySelector('.dr__grid');
  if(grid){
    var tabs=document.querySelectorAll('.tabs button'),more=document.querySelector('.dr__all');
    grid.classList.add('is-capped');
    tabs.forEach(function(b){b.addEventListener('click',function(){
      var g=b.getAttribute('data-g');
      tabs.forEach(function(t){t.setAttribute('aria-pressed',t===b)});
      grid.querySelectorAll('.dr').forEach(function(d){d.hidden=!(g==='all'||d.getAttribute('data-g')===g)});
      grid.classList.toggle('is-capped',g==='all');grid.classList.toggle('is-filtered',g!=='all');
    })});
    if(more)more.addEventListener('click',function(){grid.classList.remove('is-capped');var n=grid.querySelector('.dr:nth-child(7) h3');if(n){n.setAttribute('tabindex','-1');n.focus({preventScroll:true})}});
  }

  var idx=document.querySelectorAll('.sv__idx a');
  if(idx.length&&'IntersectionObserver' in window){
    var map={};idx.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){idx.forEach(function(a){a.classList.remove('is-on')});var a=map[e.target.id];if(a)a.classList.add('is-on')}})},{rootMargin:'-40% 0px -55% 0px'});
    document.querySelectorAll('.svc').forEach(function(s){io.observe(s)});
  }
})();
