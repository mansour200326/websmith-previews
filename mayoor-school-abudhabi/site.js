// Mayoor concept: two small functional helpers (not motion). All motion is shared/motion.js.
(function(){
  // mobile menu toggle
  var t=document.querySelector('.top'),b=document.querySelector('.menu-btn');
  if(t&&b)b.addEventListener('click',function(){var o=t.classList.toggle('is-open');b.setAttribute('aria-expanded',o)});
  // Google map loads only when the visitor asks for it (privacy, weight)
  document.querySelectorAll('[data-map]').forEach(function(m){
    var btn=m.querySelector('button');
    if(btn)btn.addEventListener('click',function(){
      if(m.querySelector('iframe'))return;
      var f=document.createElement('iframe');
      f.src=m.getAttribute('data-src');f.title='Map: Mayoor Private School, Al Wathba South';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';
      f.onload=function(){f.classList.add('is-on');btn.remove()};
      m.appendChild(f);
    });
  });
})();
