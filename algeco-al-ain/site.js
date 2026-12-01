/* ALGECO concept: live Al Ain clock in the header, menu closing. Runs after kit.js. */
(function(){
  var c=document.querySelector('[data-clock]');
  if(c){
    var out=c.querySelector('b'),ar=document.documentElement.lang==='ar';
    var f=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Dubai',hour:'2-digit',minute:'2-digit',hour12:false});
    var tick=function(){out.textContent=f.format(new Date())};
    tick();setInterval(tick,15000);
  }
  var m=document.querySelector('.menu');
  if(m){
    m.addEventListener('click',function(e){if(e.target.closest('a'))m.removeAttribute('open')});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.open){m.removeAttribute('open');m.querySelector('summary').focus()}});
    document.addEventListener('click',function(e){if(m.open&&!m.contains(e.target))m.removeAttribute('open')});
  }
})();
