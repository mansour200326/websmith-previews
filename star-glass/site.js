/* Star Glass concept: header state, split-shift opening hours (Abu Dhabi time), map pin drop. */
(function(){
  var top=document.querySelector('.top');
  if(top){var f=function(){top.classList.toggle('is-scrolled',scrollY>8)};f();addEventListener('scroll',f,{passive:true})}

  // Hours: JS day 0=Sun..6=Sat, each day a list of [from,to] in decimal hours.
  var H={0:[],1:[[7,13],[15,17]],2:[[7,13],[15,17]],3:[[7,13],[15,17]],4:[[7,13],[15,17]],5:[[7,12.5],[15,17]],6:[[7,13],[15,17]]};
  var root=document.querySelector('[data-hours]');
  if(root){
    var p=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dubai',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
    var g=function(t){return(p.find(function(x){return x.type===t})||{}).value};
    var day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),now=(+g('hour')%24)+(+g('minute'))/60;
    var row=root.querySelector('tr[data-day="'+day+'"]');if(row)row.classList.add('is-today');
    var open=(H[day]||[]).some(function(s){return now>=s[0]&&now<s[1]});
    var b=root.querySelector('[data-badge]');
    if(b){b.hidden=false;b.classList.add(open?'is-open':'is-shut');b.querySelector('span').textContent=open?b.getAttribute('data-open'):b.getAttribute('data-shut')}
  }

  var map=document.querySelector('.find__map');
  if(map&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){map.classList.add('is-in');io.disconnect()}},{threshold:.35});io.observe(map);
  }else if(map){map.classList.add('is-in')}
})();
