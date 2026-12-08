/* Ibn Sina Pro Care, concept by Websmith. Small page logic on top of kit.js. */
(function(){
  var AR=document.documentElement.lang==='ar';
  // header border once scrolled
  var hd=document.querySelector('.hd');
  if(hd){var f=function(){hd.classList.toggle('is-scrolled',scrollY>8)};f();addEventListener('scroll',f,{passive:true})}

  // Jeddah time (Asia/Riyadh): ER is 24h; specialty clinics Sat-Thu 9:00-12:30 and 17:00-21:30
  function now(){
    var p=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Riyadh',weekday:'short',hour:'numeric',minute:'2-digit',hour12:false}).formatToParts(new Date());
    var g=function(t){return(p.find(function(x){return x.type===t})||{}).value};
    var h=(+g('hour'))%24,m=+g('minute');
    return{day:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),h:h,m:m,t:h+m/60};
  }
  function clinicsOpen(n){return n.day!==5&&((n.t>=9&&n.t<12.5)||(n.t>=17&&n.t<21.5))}
  function pad(x){return(x<10?'0':'')+x}
  function paint(){
    var n=now(),open=clinicsOpen(n),time=pad(n.h)+':'+pad(n.m);
    document.querySelectorAll('[data-clock]').forEach(function(e){e.textContent=time});
    document.querySelectorAll('[data-clinics]').forEach(function(e){
      e.textContent=AR?(open?'العيادات التخصصية مفتوحة الآن':'العيادات التخصصية مغلقة الآن، والطوارئ تستقبلك')
                      :(open?'Specialty clinics open now':'Specialty clinics closed now, emergency is open');
    });
    var row=document.querySelector(open?'[data-row="clinics"]':'[data-row="er"]');
    if(row)row.classList.add('is-now');
  }
  paint();setInterval(paint,30000);

  // directory: hover/focus a floor to swap the photo
  var fig=document.querySelector('.dir__fig');
  if(fig){
    var imgs=fig.querySelectorAll('img'),cap=fig.querySelector('figcaption');
    document.querySelectorAll('.dir__row').forEach(function(r,i){
      function on(){
        document.querySelectorAll('.dir__row').forEach(function(x){x.classList.toggle('is-on',x===r)});
        imgs.forEach(function(im,j){im.classList.toggle('is-on',j===i)});
        if(cap&&imgs[i])cap.textContent=imgs[i].getAttribute('data-cap')||'';
      }
      r.addEventListener('mouseenter',on);r.addEventListener('focusin',on);
    });
  }
})();
