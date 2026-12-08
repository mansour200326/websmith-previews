/* Miller, Westwood & Brush concept: small extras on top of kit.js */
(function(){
  // Open/closed line in the hero, Ohio time. Mon-Fri 8am-5pm (Google listing).
  var parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
  var g=function(t){return(parts.find(function(p){return p.type===t})||{}).value};
  var day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),now=(+g('hour')%24)+(+g('minute'))/60;
  var open=day>=1&&day<=5&&now>=8&&now<17;
  var txt=open?'Open now, until 5pm'
    :(day>=1&&day<=5&&now<8)?'Closed, opens 8am'
    :(day>=1&&day<=4)?'Closed, opens tomorrow 8am'
    :'Closed, opens Monday 8am';
  document.querySelectorAll('[data-open-badge]').forEach(function(b){b.hidden=false;b.classList.add(open?'is-open':'is-shut');b.querySelector('span').textContent=txt});

  // Practices page: mark the section in view in the sticky index
  var links=[].slice.call(document.querySelectorAll('.pr__idx a'));
  if(links.length&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.toggle('is-on',l.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-40% 0px -55% 0px'});
    links.forEach(function(l){var t=document.querySelector(l.getAttribute('href'));if(t)io.observe(t)});
  }
})();
