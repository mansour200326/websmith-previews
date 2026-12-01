(function(){
  var hd=document.querySelector('.hd');
  if(hd&&!hd.classList.contains('hd--solid')){var s=function(){hd.classList.toggle('is-solid',scrollY>40)};s();addEventListener('scroll',s,{passive:true})}
  var mb=document.querySelector('.hd__menu');
  if(mb)mb.addEventListener('click',function(){var o=hd.classList.toggle('is-open');mb.setAttribute('aria-expanded',o)});

  // project reference tabs
  document.querySelectorAll('[data-tabs]').forEach(function(root){
    var tabs=[].slice.call(root.querySelectorAll('[role=tab]'));
    function sel(t,focus){tabs.forEach(function(b){var on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on});if(focus)t.focus()}
    tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(document.dir==='rtl')d=-d;if(d){e.preventDefault();sel(tabs[(i+d+tabs.length)%tabs.length],true)}})});
  });

  // open now, Dubai time, with the lunch break (hours from their Google listing)
  var H={0:[],1:[[8,12.5],[14,18]],2:[[8,12.5],[14,18]],3:[[8,12.5],[14,18]],4:[[8,12.5],[14,18]],5:[[8,12],[14,19]],6:[[8,12.5],[14,18]]};
  document.querySelectorAll('[data-hours]').forEach(function(root){
    var p=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dubai',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
    var g=function(t){return(p.find(function(x){return x.type===t})||{}).value};
    var d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),now=(+g('hour')%24)+(+g('minute'))/60;
    var open=(H[d]||[]).some(function(s){return now>=s[0]&&now<s[1]});
    var row=root.querySelector('tr[data-day="'+d+'"]');if(row)row.classList.add('is-today');
    var b=root.querySelector('.badge');if(b){b.hidden=false;b.classList.add(open?'is-open':'is-shut');b.querySelector('span').textContent=open?(b.dataset.open||'Open now'):(b.dataset.shut||'Closed now')}
  });
})();
// load the rest of the photos quietly after the page is up, so clip reveals never open on an empty box
addEventListener('load',function(){setTimeout(function(){document.querySelectorAll('img[loading=lazy]').forEach(function(i){i.loading='eager'})},1200)});
