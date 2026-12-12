/* Al Jawhara Dental Clinic concept: site.js (no motion here; motion is shared/motion.js).
   1) Marks the page when GSAP loaded, so the desktop visit story can pin (else it stays stacked).
   2) "Today" line from the published hours: Sat-Thu 1 pm - 10 pm (Ajman time, UTC+4). Friday is unconfirmed. */
(function () {
  if (window.gsap && window.ScrollTrigger) document.documentElement.classList.add('has-gsap');
  var el = document.querySelector('[data-open]');
  if (!el) return;
  var ar = document.documentElement.lang === 'ar';
  var now = new Date(Date.now() + 4 * 3600 * 1000); // Gulf Standard Time
  var day = now.getUTCDay(), h = now.getUTCHours() + now.getUTCMinutes() / 60;
  var t;
  if (day === 5) t = ar ? 'الجمعة: اتصل أولاً' : 'Friday: call first';
  else if (h >= 13 && h < 22) { t = ar ? 'مفتوح الآن حتى 10 مساءً' : 'Open now, until 10 pm'; el.classList.add('is-open'); }
  else if (h < 13) t = ar ? 'نفتح اليوم الساعة 1 ظهراً' : 'Opens today at 1 pm';
  else t = day === 4 ? (ar ? 'مغلق الآن. الجمعة: اتصل أولاً' : 'Closed. Friday: call first') : (ar ? 'مغلق الآن، نفتح غداً 1 ظهراً' : 'Closed now, opens 1 pm tomorrow');
  el.textContent = t;
})();
