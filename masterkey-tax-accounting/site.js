/* MasterKey concept: header state + live office status/clock (Ajman = Asia/Dubai). */
(function(){
  var top=document.querySelector('.top');
  if(top){var on=function(){top.classList.toggle('is-scrolled',window.scrollY>8)};on();window.addEventListener('scroll',on,{passive:true})}

  var chip=document.querySelector('[data-mk-status]');
  if(!chip)return;
  var ar=document.documentElement.lang==='ar';
  // JS day 0=Sun … 6=Sat. Mon–Sat 9:00–19:00, Sunday closed (Google listing).
  var hours={1:[9,19],2:[9,19],3:[9,19],4:[9,19],5:[9,19],6:[9,19]};
  var txt=chip.querySelector('.st'),clk=chip.querySelector('.mono');
  function tick(){
    var p=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dubai',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
    var g=function(t){return(p.find(function(x){return x.type===t})||{}).value};
    var d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),h=+g('hour')%24,m=+g('minute');
    var now=h+m/60,s=hours[d],open=!!s&&now>=s[0]&&now<s[1];
    chip.classList.toggle('is-open',open);
    var next='';
    if(!open){
      if(s&&now<s[0])next=ar?'نفتح اليوم ٩ صباحاً':'opens today 9am';
      else next=ar?(d===6?'نفتح الاثنين ٩ صباحاً':'نفتح غداً ٩ صباحاً'):(d===6?'opens Monday 9am':'opens tomorrow 9am');
    }
    txt.textContent=open?(ar?'المكتب مفتوح الآن':'Office open now'):(ar?'مغلق، ':'Closed, ')+next;
    clk.textContent=(h<10?'0':'')+h+':'+(m<10?'0':'')+m+(ar?' بتوقيت عجمان':' in Ajman');
  }
  tick();setInterval(tick,30000);
})();
