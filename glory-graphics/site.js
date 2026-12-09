/* Glory Graphics concept: header menu, split-shift Open now badge, crop marks in view, services index. */
(function(){
  var AR=document.documentElement.lang==='ar';
  // mobile menu
  var hd=document.querySelector('.hd'),b=document.querySelector('.burger');
  if(hd&&b){b.addEventListener('click',function(){var o=hd.classList.toggle('is-open');b.setAttribute('aria-expanded',o)});}

  // Open now badge with two shifts a day (Dubai time). 0=Sun … 6=Sat
  document.querySelectorAll('[data-gg-hours]').forEach(function(root){
    var h={};try{h=JSON.parse(root.getAttribute('data-gg-hours'))}catch(e){}
    var parts=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dubai',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
    var g=function(t){return(parts.find(function(p){return p.type===t})||{}).value};
    var day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),now=(+g('hour')%24)+(+g('minute'))/60;
    var row=root.querySelector('tr[data-day="'+day+'"]');if(row)row.classList.add('is-today');
    var shifts=h[day]||[],state='shut',next=null;
    shifts.forEach(function(s){if(now>=s[0]&&now<s[1])state='open';});
    if(state!=='open'){
      for(var i=0;i<shifts.length;i++){if(now<shifts[i][0]){next=shifts[i][0];if(i>0)state='lunch';break;}}
    }
    var fmt=function(x){var hh=Math.floor(x),mm=Math.round((x-hh)*60),ap=hh>=12?(AR?'م':'pm'):(AR?'ص':'am');hh=hh%12||12;return hh+(mm?':'+(mm<10?'0':'')+mm:'')+(AR?' ':'')+ap};
    var when='';
    if(state!=='open'&&next===null){ // after the last shift: find the next day with hours
      var DN=AR?['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت']:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
      for(var k=1;k<=7;k++){var d=(day+k)%7,sh=h[d];if(sh&&sh.length){next=sh[0][0];when=k===1?(AR?'غداً ':'tomorrow '):(AR?DN[d]+' ':DN[d]+' ');break;}}
    }
    var txt=state==='open'?(AR?'مفتوح الآن':'Open now'):state==='lunch'?(AR?'استراحة الظهر، نعود '+fmt(next):'Midday break, back at '+fmt(next)):next!==null?(AR?'مغلق الآن، نفتح '+when+fmt(next):'Closed now, opens '+when+fmt(next)):(AR?'مغلق الآن':'Closed now');
    root.querySelectorAll('[data-gg-badge]').forEach(function(bd){bd.hidden=false;bd.classList.add(state==='open'?'is-open':state==='lunch'?'is-lunch':'is-shut');bd.querySelector('span').textContent=txt;});
  });

  // crop marks draw in when their frame enters
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{threshold:.25});
    document.querySelectorAll('.crop').forEach(function(c){io.observe(c)});
    // services index: mark the section in view
    var links=document.querySelectorAll('.cat__idx a');
    if(links.length){
      var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('is-on',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-40% 0px -55% 0px'});
      document.querySelectorAll('.svc[id]').forEach(function(s){io2.observe(s)});
    }
  } else {document.querySelectorAll('.crop').forEach(function(c){c.classList.add('is-in')});}
})();
