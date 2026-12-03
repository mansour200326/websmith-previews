/* Midtown Auto concept: tap-to-play video (no YouTube JS until asked) */
(function(){
  document.querySelectorAll('[data-yt]').forEach(function(b){
    b.addEventListener('click',function(){
      var band=b.closest('.news__band');if(!band||band.querySelector('.news__frame'))return;
      var w=document.createElement('div');w.className='news__frame';
      var f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+b.getAttribute('data-yt')+'?autoplay=1&rel=0';
      f.title=b.getAttribute('data-yt-title')||'Video';
      f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;
      w.appendChild(f);band.appendChild(w);f.focus();
    });
  });
})();
