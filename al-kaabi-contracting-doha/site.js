/* Al Kaabi concept: menu, Doha opening hours (split shift), services index highlight */
(function(){
  var hd=document.querySelector('.hd'),b=document.querySelector('.burger');
  if(hd&&b)b.addEventListener('click',function(){var o=hd.classList.toggle('is-open');b.setAttribute('aria-expanded',o)});

  // Hours: Sat–Thu 8:00–12:30 and 16:30–20:00, Friday closed (Google listing). Doha time.
  var H={0:[[8,12.5],[16.5,20]],1:[[8,12.5],[16.5,20]],2:[[8,12.5],[16.5,20]],3:[[8,12.5],[16.5,20]],4:[[8,12.5],[16.5,20]],5:[],6:[[8,12.5],[16.5,20]]};
  document.querySelectorAll('[data-hours]').forEach(function(root){
    var p=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Qatar',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
    var g=function(t){return(p.find(function(x){return x.type===t})||{}).value};
    var day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),now=(+g('hour')%24)+(+g('minute'))/60;
    var row=root.querySelector('tr[data-day="'+day+'"]');if(row)row.classList.add('is-today');
    var open=(H[day]||[]).some(function(s){return now>=s[0]&&now<s[1]});
    var bd=root.querySelector('[data-badge]');
    if(bd){bd.hidden=false;bd.classList.add(open?'is-open':'is-shut');bd.querySelector('span').textContent=open?bd.getAttribute('data-open'):bd.getAttribute('data-shut')}
  });

  // services index: mark the division in view
  var idx=[].slice.call(document.querySelectorAll('.idx a'));
  if(idx.length&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){idx.forEach(function(a){a.classList.toggle('is-on',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-40% 0px -55% 0px'});
    idx.forEach(function(a){var t=document.querySelector(a.getAttribute('href'));if(t)io.observe(t)});
  }
})();
