/* Perfect Sign concept: Friday hours aren't confirmed, so on Fridays (Dubai time) the live badge asks people to call
   instead of claiming open or closed. Runs after kit.js (both deferred, in order). */
(function(){
  var d=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dubai',weekday:'short'}).format(new Date());
  if(d!=='Fri')return;
  var ar=document.documentElement.lang==='ar';
  document.querySelectorAll('[data-k-badge]').forEach(function(b){
    b.classList.remove('is-open','is-shut');b.hidden=false;
    b.querySelector('span').textContent=ar?'الجمعة: اتصل قبل':'Friday: call first';
  });
})();
