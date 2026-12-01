/* Al Arbash concept: live Kuwait time in the header cell. */
(function(){
  var el=document.querySelector('[data-kw-time]');if(!el)return;
  var ar=document.documentElement.lang==='ar';
  var f=new Intl.DateTimeFormat(ar?'ar-KW-u-nu-latn':'en-GB',{timeZone:'Asia/Kuwait',hour:'2-digit',minute:'2-digit',hour12:false});
  function tick(){el.textContent=f.format(new Date())}
  tick();setInterval(tick,15000);
})();
