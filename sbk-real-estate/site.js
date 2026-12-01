/* SBK concept: office open/closed badges (Dubai time, split shifts) and map pin drop. Everything else is kit.js. */
(function(){
  var parts=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dubai',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
  var g=function(t){return(parts.find(function(p){return p.type===t})||{}).value};
  var day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),now=(+g('hour')%24)+(+g('minute'))/60;
  document.querySelectorAll('[data-hours]').forEach(function(o){
    var h={};try{h=JSON.parse(o.getAttribute('data-hours'))}catch(e){}
    var spans=h[day]||[],open=spans.some(function(s){return now>=s[0]&&now<s[1]});
    o.querySelectorAll('tr[data-days]').forEach(function(r){if(r.getAttribute('data-days').split(',').indexOf(String(day))>-1)r.classList.add('is-today')});
    var b=o.querySelector('.badge');if(b){b.hidden=false;b.classList.add(open?'is-open':'is-shut');b.textContent=open?(o.getAttribute('data-open')||'Open now'):(o.getAttribute('data-shut')||'Closed now')}
  });
  var maps=document.querySelectorAll('.map');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{threshold:.4});maps.forEach(function(m){io.observe(m)})}
  else maps.forEach(function(m){m.classList.add('is-in')});
})();
