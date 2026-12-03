/* Siwak concept: close the phone menu after a tap on an in-page link */
document.querySelectorAll('.mnav nav a').forEach(function(a){a.addEventListener('click',function(){var d=a.closest('details');if(d)d.removeAttribute('open')})});
