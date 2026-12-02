/* Site behaviour for the Al-Lamkiah concept (kit.js does reveals, story, accordion, quotes, magnetic). */
(function(){
  var hd=document.querySelector('.hd');
  if(hd){var f=function(){hd.classList.toggle('is-scrolled',scrollY>8)};f();addEventListener('scroll',f,{passive:true})}

  // Open now / closed, Muscat time, with the lunch break (Sun–Thu 9–13 and 14–18)
  var AR=/^ar/.test(document.documentElement.lang);
  document.querySelectorAll('[data-hours]').forEach(function(root){
    var spans={};try{spans=JSON.parse(root.getAttribute('data-hours'))}catch(e){}
    var p=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Muscat',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
    var g=function(t){return(p.find(function(x){return x.type===t})||{}).value};
    var day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),now=(+g('hour')%24)+(+g('minute'))/60;
    var today=spans[day]||[],open=today.some(function(r){return now>=r[0]&&now<r[1]});
    var lunch=!open&&today.length>1&&now>=today[0][1]&&now<today[1][0];
    var row=root.querySelector('tr[data-day="'+day+'"]');if(row)row.classList.add('is-today');
    var b=root.querySelector('[data-badge]');
    if(b){b.hidden=false;b.classList.add(open?'is-open':'is-shut');
      b.querySelector('span').textContent=open?(AR?'المكتب مفتوح الآن':'Open now'):lunch?(AR?'استراحة الظهر، نعود الساعة 2':'Lunch break, back at 2pm'):(AR?'المكتب مغلق الآن':'Closed now');}
  });

  // Map loads only when asked (saves ~400KB of Google JS)
  document.querySelectorAll('[data-map]').forEach(function(m){
    var btn=m.querySelector('button');
    btn&&btn.addEventListener('click',function(){
      var f=document.createElement('iframe');f.src=m.getAttribute('data-map');f.title=AR?'خريطة موقع المكتب':'Map to the office';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';
      m.appendChild(f);btn.remove();var l=m.querySelector('.mapbox__lines');l&&l.remove();
    });
  });
})();
