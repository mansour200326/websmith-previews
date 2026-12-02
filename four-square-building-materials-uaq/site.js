/* Four Square concept: header state + live shop status (split shift, Umm Al Quwain = Asia/Dubai). */
(function(){
  var top=document.querySelector('.top');
  if(top){var on=function(){top.classList.toggle('is-scrolled',window.scrollY>8)};on();addEventListener('scroll',on,{passive:true})}

  var ar=document.documentElement.lang==='ar';
  // JS day 0=Sun … 6=Sat. Google listing: Mon–Sat 7–13 + 15:15–20 (Fri 7–12 + 15:15–20), Sunday closed.
  var day=[[7,13],[15.25,20]],fri=[[7,12],[15.25,20]];
  var H={1:day,2:day,3:day,4:day,5:fri,6:day};
  var parts=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dubai',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
  var g=function(t){return(parts.find(function(p){return p.type===t})||{}).value};
  var d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),now=(+g('hour')%24)+(+g('minute'))/60;
  var fmt=function(h){var hh=Math.floor(h),mm=Math.round((h-hh)*60),m=mm?':'+(mm<10?'0':'')+mm:'';
    if(ar)return (hh>12?hh-12:hh)+m+(hh>=12?' م':' ص');return (hh>12?hh-12:hh)+m+(hh>=12?'pm':'am')};
  var names=ar?['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت']:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  var today=H[d]||[],state,note;
  var span=today.filter(function(s){return now>=s[0]&&now<s[1]})[0];
  if(span){state='open';note=(ar?'حتى ':'until ')+fmt(span[1])}
  else{
    var later=today.filter(function(s){return now<s[0]})[0];
    if(later){state='shut';note=(ar?'نفتح ':'opens ')+fmt(later[0])+(ar?' اليوم':' today')}
    else{var n=1;while(!H[(d+n)%7]&&n<7)n++;var nd=(d+n)%7;state='shut';
      note=(ar?'نفتح ':'opens ')+(n===1?(ar?'غداً ':'tomorrow '):names[nd]+' ')+fmt(H[nd][0][0])}
  }
  document.querySelectorAll('[data-fs-status]').forEach(function(el){
    el.hidden=false;el.classList.add(state==='open'?'is-open':'is-shut');
    el.querySelector('.st').textContent=state==='open'?(ar?'مفتوح الآن':'Open now'):(ar?'مغلق الآن':'Closed now');
    el.querySelector('small').textContent=note;
  });
  document.querySelectorAll('.hours tr[data-day="'+d+'"]').forEach(function(r){r.classList.add('is-today')});
})();
