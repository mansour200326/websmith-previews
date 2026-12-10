/* Dalma concept: small non-motion behaviours only. All motion comes from shared/motion.js (Websmith motion engine). */
(function(){
  var d=document;
  var top=d.querySelector('.top');
  // header border on scroll + mobile menu
  if(top){
    var onS=function(){top.classList.toggle('is-scrolled',scrollY>8)};onS();addEventListener('scroll',onS,{passive:true});
    var mb=top.querySelector('.menu-btn');
    if(mb)mb.addEventListener('click',function(){var o=top.classList.toggle('is-open');mb.setAttribute('aria-expanded',o)});
  }
  // photo strip: native horizontal scroll, progress bar only
  d.querySelectorAll('[data-strip]').forEach(function(s){
    var bar=s.parentNode.querySelector('.strip__bar i');
    var upd=function(){if(!bar)return;var m=s.scrollWidth-s.clientWidth;var p=m>0?Math.abs(s.scrollLeft)/m:1;bar.style.width=(15+p*85)+'%'};
    s.addEventListener('scroll',upd,{passive:true});upd();
  });
  // tap-to-load map: no Google request until asked
  d.querySelectorAll('[data-map]').forEach(function(m){
    var b=m.querySelector('button');b&&b.addEventListener('click',function(){
      var f=d.createElement('iframe');f.src=m.dataset.map;f.title=b.dataset.title||'Map';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';m.appendChild(f);b.remove();
    });
  });
})();
// R5: lotus draw starts 0.3s after the preloader has gone (repeat visit: 0.3s after this script runs)
(function(){
  var pre=document.querySelector('.lead-pre');
  var go=function(){document.documentElement.classList.add('lotus-go')};
  if(pre&&getComputedStyle(pre).display!=='none'&&getComputedStyle(pre).visibility!=='hidden'){
    pre.addEventListener('animationend',go,{once:true});setTimeout(go,1200);
  } else go();
})();
