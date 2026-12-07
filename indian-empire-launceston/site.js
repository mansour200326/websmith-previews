/* Indian Empire concept: "tonight" line (Launceston time) + menu index highlight. Kit behaviour lives in kit.js. */
(function(){
  // They publish "7 nights, 5.00 pm onward" with no closing time, so we only ever say what is certain.
  function hobartHour(){
    try{
      var p=new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Hobart',hour:'numeric',hour12:false}).formatToParts(new Date());
      for(var i=0;i<p.length;i++){if(p[i].type==='hour')return parseInt(p[i].value,10)%24}
    }catch(e){}
    return null;
  }
  var h=hobartHour();
  document.querySelectorAll('[data-tonight]').forEach(function(el){
    if(h===null)return;
    var t=el.querySelector('span');
    if(h>=17){el.classList.add('is-open');t.textContent='Kitchen open tonight from 5pm';}
    else if(h>=5){t.textContent='Opens tonight at 5pm';}
  });

  // Menu page: highlight the category in view
  var links=[].slice.call(document.querySelectorAll('.idx a'));
  if(links.length&&'IntersectionObserver' in window){
    var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){
          links.forEach(function(a){a.classList.remove('is-on')});
          var a=map[e.target.id];if(a){a.classList.add('is-on');
            var bar=a.parentNode;if(bar.scrollWidth>bar.clientWidth){bar.scrollTo({left:a.offsetLeft-20,behavior:'smooth'})}}
        }
      });
    },{rootMargin:'-30% 0px -60% 0px'});
    document.querySelectorAll('.cat[id]').forEach(function(s){io.observe(s)});
  }
})();
