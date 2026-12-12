/* Private Care: live "Open now" flag from the hours on their Facebook page
   (Mon–Sat 9:00–21:00, Sunday closed). Not motion; the hours text is in the HTML without JS. */
(function () {
  var el = document.querySelector('[data-open]');
  if (!el) return;
  try {
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dubai', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false })
      .formatToParts(new Date()).reduce(function (o, p) { o[p.type] = p.value; return o; }, {});
    var mins = (+parts.hour % 24) * 60 + (+parts.minute);
    var open = parts.weekday !== 'Sun' && mins >= 540 && mins < 1260;
    var ar = document.documentElement.lang === 'ar';
    el.textContent = open ? (ar ? 'مفتوح الآن' : 'Open now') : (ar ? 'مغلق الآن' : 'Closed now');
    if (open) el.classList.add('is-open');
    el.hidden = false;
  } catch (e) {}
})();
