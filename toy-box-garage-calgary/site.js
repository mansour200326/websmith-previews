/* Toy Box Garage concept: small page helpers (kit.js does the motion). */
(function () {
  var h = document.querySelector('.hdr');
  if (h) {
    var on = function () { h.classList.toggle('is-stuck', window.scrollY > 8); };
    on(); window.addEventListener('scroll', on, { passive: true });
  }
  // close the phone menu when a link inside it is tapped
  document.querySelectorAll('.mnav a').forEach(function (a) {
    a.addEventListener('click', function () { var d = a.closest('details'); if (d) d.open = false; });
  });
})();
