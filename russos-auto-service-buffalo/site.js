/* Russo's concept: small extras on top of kit.js */
(function(){
  // Open/closed badge in the hero and header, Buffalo time. Mon-Fri 7:30am-5:00pm.
  var parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
  var g=function(t){return(parts.find(function(p){return p.type===t})||{}).value};
  var day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),now=(+g('hour')%24)+(+g('minute'))/60;
  var open=day>=1&&day<=5&&now>=7.5&&now<17;
  var next=open?'Open now, until 5pm'
    :(day>=1&&day<=5&&now<7.5)?'Closed, opens 7:30am'
    :(day>=1&&day<=4)?'Closed, opens tomorrow 7:30am'
    :'Closed, opens Monday 7:30am';
  document.querySelectorAll('[data-open-badge]').forEach(function(b){b.hidden=false;b.classList.add(open?'is-open':'is-shut');b.querySelector('span').textContent=next});
})();
