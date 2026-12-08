/* LUUM concept · site behaviour. Front-end only: nothing is sent anywhere. */
(function () {
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var P = window.LUUM_P || {};

  /* header state */
  var hd = $('[data-hd]');
  function onScroll() { if (hd) hd.classList.toggle('is-scrolled', scrollY > 40); }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* mobile menu */
  var mb = $('[data-menu]'), mn = $('[data-mnav]');
  if (mb && mn) mb.addEventListener('click', function () {
    var open = mb.getAttribute('aria-expanded') !== 'true';
    mb.setAttribute('aria-expanded', open); mn.hidden = !open; document.body.classList.toggle('is-locked', open);
  });

  /* magnetic buttons (kit 19 idea, lighter) */
  if (!RM && matchMedia('(hover:hover) and (pointer:fine)').matches) $$('[data-magnetic]').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      el.style.transform = 'translate(' + x * .18 + 'px,' + y * .3 + 'px)';
    });
    el.addEventListener('pointerleave', function () { el.style.transform = ''; });
  });

  /* arch hero: scroll-linked window that opens to full screen */
  var ah = $('[data-ah]');
  if (ah && !RM) {
    var txt = $('.ah__txt', ah), tk = false;
    var upd = function () {
      tk = false;
      var r = ah.getBoundingClientRect(), d = ah.offsetHeight - innerHeight;
      var p = Math.min(1, Math.max(0, -r.top / d));
      var e = Math.min(1, p / .75); e = 1 - Math.pow(1 - e, 3);
      ah.style.setProperty('--p', p.toFixed(4)); ah.style.setProperty('--pe', e.toFixed(4));
      if (txt) txt.classList.toggle('is-live', p > .6);
    };
    addEventListener('scroll', function () { if (!tk) { tk = true; requestAnimationFrame(upd); } }, { passive: true });
    addEventListener('resize', upd); upd();
  } else if (ah) { ah.style.setProperty('--p', 1); ah.style.setProperty('--pe', 1); }

  /* category index: floating arch image follows the pointer */
  var fl = $('[data-cx-float]');
  if (fl && matchMedia('(hover:hover)').matches) {
    var host = fl.parentElement, fimg = $('img', fl);
    $$('.cx__row').forEach(function (row) {
      row.addEventListener('pointerenter', function () { fimg.src = row.dataset.cxImg; fimg.style.objectPosition = row.dataset.cxPos; fl.classList.add('is-on'); });
      row.addEventListener('pointerleave', function () { fl.classList.remove('is-on'); });
    });
    host.addEventListener('pointermove', function (e) {
      var r = host.getBoundingClientRect();
      fl.style.left = (e.clientX - r.left + 140) + 'px'; fl.style.top = (e.clientY - r.top) + 'px';
    });
  }

  /* countdown */
  var cd = $('[data-countdown]');
  if (cd) {
    var target = new Date(cd.dataset.countdown).getTime();
    var pad = function (n, l) { n = String(Math.max(0, n)); while (n.length < l) n = '0' + n; return n; };
    var tick = function () {
      var s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      $('[data-cd=d]', cd).textContent = pad(Math.floor(s / 86400), 3);
      $('[data-cd=h]', cd).textContent = pad(Math.floor(s % 86400 / 3600), 2);
      $('[data-cd=m]', cd).textContent = pad(Math.floor(s % 3600 / 60), 2);
      $('[data-cd=s]', cd).textContent = pad(s % 60, 2);
    };
    tick(); setInterval(tick, 1000);
  }

  /* simple email check */
  var okEmail = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); };

  /* inline waitlist / newsletter forms */
  $$('[data-wl-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = $('input[type=email]', f), msg = $('[data-wl-msg]', f);
      if (!okEmail(inp.value)) { inp.classList.add('is-bad'); inp.setAttribute('aria-invalid', 'true'); msg.textContent = 'That email doesn’t look right. Try again?'; inp.focus(); return; }
      inp.classList.remove('is-bad'); inp.removeAttribute('aria-invalid');
      f.classList.add('is-done');
      msg.textContent = 'You’re on the list. We’ll be in touch before the doors open.';
    });
  });

  /* full waitlist form */
  var wf = $('[data-wf]');
  if (wf) {
    wf.addEventListener('submit', function (e) {
      e.preventDefault();
      var em = $('#wf-email'), ce = $('[data-err-email]'), cc = $('[data-err-consent]'), con = $('input[name=consent]', wf), bad = false;
      ce.textContent = ''; cc.textContent = '';
      if (!okEmail(em.value)) { ce.textContent = 'Add an email so we can tell you first.'; em.setAttribute('aria-invalid', 'true'); bad = true; } else em.removeAttribute('aria-invalid');
      if (!con.checked) { cc.textContent = 'Tick the box so we’re allowed to message you.'; bad = true; }
      if (bad) { (em.getAttribute('aria-invalid') ? em : con).focus(); return; }
      var h = 0, v = em.value.trim().toLowerCase(); for (var i = 0; i < v.length; i++) h = (h * 31 + v.charCodeAt(i)) >>> 0;
      var pos = 1100 + h % 900, code = h.toString(36).slice(0, 6).toUpperCase();
      var name = $('#wf-name').value.trim();
      var ok = $('[data-wok]');
      $('[data-wok-pos]').textContent = pos.toLocaleString('en-US');
      if (name) $('[data-wok-hi]').textContent = 'Thanks, ' + name + '. We’ll email you 48 hours before the doors open.';
      var link = 'luum.ae/r/' + code;
      $('[data-ref-link]').value = link;
      $('[data-ref-wa]').href = 'https://wa.me/?text=' + encodeURIComponent('I just joined the LUUM waitlist. Join with my link and we both move up: https://' + link);
      wf.hidden = true; ok.hidden = false; ok.focus({ preventScroll: true }); ok.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
      if (!RM) countUp($('[data-wok-pos]'), pos);
    });
    var cp = $('[data-ref-copy]');
    if (cp) cp.addEventListener('click', function () {
      var i = $('[data-ref-link]'); i.select();
      try { navigator.clipboard.writeText('https://' + i.value); } catch (e) { try { document.execCommand('copy'); } catch (e2) {} }
      cp.textContent = 'Copied'; setTimeout(function () { cp.textContent = 'Copy'; }, 1800);
    });
  }
  function countUp(el, to) {
    var t0 = performance.now(), from = to + 400;
    (function f(t) { var k = Math.min(1, (t - t0) / 1400); k = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(from - (from - to) * k).toLocaleString('en-US'); if (k < 1) requestAnimationFrame(f); })(t0);
  }

  /* ---------------- cart ---------------- */
  var KEY = 'luum-bag';
  var bag = []; try { bag = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) {}
  var cart = $('[data-cart]'), lastFocus = null;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch (e) {} }
  function count() { return bag.reduce(function (a, b) { return a + b.q; }, 0); }
  function sub() { return bag.reduce(function (a, b) { return a + b.q * b.price; }, 0); }
  function render() {
    $$('[data-count]').forEach(function (c) { c.textContent = count(); });
    $$('[data-bag-label]').forEach(function (b) { b.setAttribute('aria-label', 'Bag ' + count() + ' item' + (count() === 1 ? '' : 's')); });
    if (!cart) return;
    var ul = $('[data-cart-list]', cart);
    ul.innerHTML = bag.map(function (b, i) {
      return '<li><img src="' + b.img + '" alt=""><div><h3>' + b.name + '</h3><p>' + b.colour + ' · ' + b.size + '</p>' +
        '<div class="cart__q"><button type="button" data-q="-1" data-i="' + i + '" aria-label="One less ' + b.name + '">−</button><span>' + b.q + '</span><button type="button" data-q="1" data-i="' + i + '" aria-label="One more ' + b.name + '">+</button></div></div>' +
        '<div><p class="cart__pr">AED ' + (b.q * b.price) + '</p><button type="button" class="cart__rm" data-rm="' + i + '">Remove</button></div></li>';
    }).join('');
    $('[data-cart-empty]', cart).hidden = bag.length > 0;
    $('.cart__foot', cart).hidden = bag.length === 0;
    $('[data-subtotal]', cart).textContent = 'AED ' + sub();
    var left = 500 - sub();
    $('[data-ship-text]', cart).textContent = left > 0 ? 'AED ' + left + ' more for free UAE delivery' : 'Free UAE delivery unlocked';
    $('[data-ship-bar]', cart).style.width = Math.min(100, sub() / 5) + '%';
  }
  function openCart() {
    if (!cart) return; lastFocus = document.activeElement;
    cart.hidden = false; document.body.classList.add('is-locked');
    requestAnimationFrame(function () { requestAnimationFrame(function () { cart.classList.add('is-open'); }); });
    setTimeout(function () { var x = $('.cart__x', cart); if (x) x.focus(); }, 60);
  }
  function closeCart() {
    if (!cart || cart.hidden) return; cart.classList.remove('is-open'); document.body.classList.remove('is-locked');
    setTimeout(function () { cart.hidden = true; }, RM ? 0 : 550);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function add(item) {
    var ex = bag.filter(function (b) { return b.id === item.id && b.size === item.size && b.colour === item.colour; })[0];
    if (ex) ex.q++; else bag.push(Object.assign({ q: 1 }, item));
    save(); render();
    $$('[data-count]').forEach(function (c) { c.classList.add('bump'); setTimeout(function () { c.classList.remove('bump'); }, 450); });
    openCart();
  }
  $$('[data-cart-open]').forEach(function (b) { b.addEventListener('click', openCart); });
  if (cart) {
    cart.addEventListener('click', function (e) {
      var t = e.target.closest('button,[data-cart-close]'); if (!t) return;
      if (t.hasAttribute('data-cart-close')) return closeCart();
      if (t.dataset.q) { var b = bag[+t.dataset.i]; b.q += +t.dataset.q; if (b.q < 1) bag.splice(+t.dataset.i, 1); save(); render(); }
      if (t.dataset.rm) { bag.splice(+t.dataset.rm, 1); save(); render(); }
    });
    addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeCart();
      if (e.key === 'Tab' && cart && !cart.hidden) {
        var f = $$('a[href],button:not([disabled]),input', cart).filter(function (x) { return x.offsetParent; });
        if (!f.length) return; var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
  }
  render();

  /* quick add on tiles */
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-qa-open]');
    if (o) {
      var box = $('[data-qa-sizes]', o.parentElement), open = box.hidden;
      $$('[data-qa-sizes]').forEach(function (b) { b.hidden = true; });
      box.hidden = !open; o.setAttribute('aria-expanded', open);
      if (open) { var first = $('button', box); if (first) first.focus(); }
      return;
    }
    var s = e.target.closest('[data-qa-size]');
    if (s) {
      var pt = s.closest('.pt'), id = pt.dataset.p, p = P[id] || {};
      add({ id: id, name: p.name || $('h3', pt).textContent, price: +pt.dataset.price, img: $('.pt__img img', pt).getAttribute('src'), size: s.dataset.qaSize, colour: pt.dataset.colours.split(' ')[0] });
      s.closest('[data-qa-sizes]').hidden = true; pt.classList.add('is-added');
      return;
    }
    if (!e.target.closest('[data-qa]')) $$('[data-qa-sizes]').forEach(function (b) { b.hidden = true; });
  });

  /* ---------------- shop filters ---------------- */
  var grid = $('[data-grid]');
  if (grid) {
    var st = { cat: 'all', size: [], col: [] };
    var q = new URLSearchParams(location.search).get('cat'); if (q) st.cat = q;
    if (location.hash === '#sets') st.cat = 'sets';
    var tiles = $$('.pt', grid);
    var apply = function () {
      var n = 0;
      tiles.forEach(function (t) {
        var ok = (st.cat === 'all' || t.dataset.cat === st.cat) &&
          (!st.size.length || st.size.some(function (s) { return t.dataset.sizes.split(' ').indexOf(s) > -1; })) &&
          (!st.col.length || st.col.some(function (c) { return t.dataset.colours.split(' ').indexOf(c) > -1; }));
        t.classList.toggle('is-hidden', !ok); if (ok) { n++; t.classList.add('is-in'); }
      });
      $('[data-f-count]').textContent = n;
      grid.classList.toggle('is-filtered', st.cat !== 'all' || st.size.length + st.col.length > 0);
      $('[data-none]').hidden = n > 0;
      $$('[data-f-cat]').forEach(function (b) { var on = b.dataset.fCat === st.cat; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
      $$('[data-f-size]').forEach(function (b) { b.setAttribute('aria-pressed', st.size.indexOf(b.dataset.fSize) > -1); });
      $$('[data-f-col]').forEach(function (b) { b.setAttribute('aria-pressed', st.col.indexOf(b.dataset.fCol) > -1); });
      var k = st.size.length + st.col.length; $('[data-f-n]').textContent = k ? '(' + k + ')' : '';
    };
    var tog = function (arr, v) { var i = arr.indexOf(v); if (i > -1) arr.splice(i, 1); else arr.push(v); };
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-f-cat],[data-f-size],[data-f-col],[data-f-clear],[data-f-toggle],[data-view]'); if (!b) return;
      if (b.dataset.fCat) st.cat = b.dataset.fCat;
      if (b.dataset.fSize) tog(st.size, b.dataset.fSize);
      if (b.dataset.fCol) tog(st.col, b.dataset.fCol);
      if (b.hasAttribute('data-f-clear')) { st = { cat: 'all', size: [], col: [] }; }
      if (b.hasAttribute('data-f-toggle')) { var m = $('[data-f-more]'), o = m.hidden; m.hidden = !o; b.setAttribute('aria-expanded', o); return; }
      if (b.dataset.view) { grid.dataset.cols = b.dataset.view; $$('[data-view]').forEach(function (v) { v.setAttribute('aria-pressed', v === b); }); return; }
      apply();
    });
    var sort = $('[data-sort]');
    if (sort) sort.addEventListener('change', function () {
      var arr = tiles.slice();
      if (sort.value === 'lo') arr.sort(function (a, b) { return a.dataset.price - b.dataset.price; });
      if (sort.value === 'hi') arr.sort(function (a, b) { return b.dataset.price - a.dataset.price; });
      var none = $('[data-none]'); arr.forEach(function (t) { grid.insertBefore(t, none); });
    });
    apply();
  }

  /* ---------------- product page ---------------- */
  var buy = $('[data-buy]');
  if (buy) {
    var pid = new URLSearchParams(location.search).get('p');
    var p = P[pid];
    if (p && pid !== buy.dataset.id) {
      buy.dataset.id = pid; buy.dataset.name = p.name; buy.dataset.price = p.price; buy.dataset.img = 'img/' + p.img + '.webp';
      $('h1', buy).textContent = p.name; document.title = p.name + ' · LUUM';
      $('.buy__price', buy).firstChild.nodeValue = 'AED ' + p.price + ' ';
      $('[data-add-pdp]').textContent = 'Add to bag · AED ' + p.price;
      var cr = $('[aria-current=page]', $('.crumbs')); if (cr) cr.textContent = p.name;
      var cat = $$('.crumbs a')[1]; if (cat) { cat.textContent = p.catName; cat.href = 'shop.html?cat=' + p.cat; }
      var figs = $$('.gal__f img'); [p.img, p.img2].forEach(function (src, i) { if (figs[i]) { figs[i].src = 'img/' + src + '.webp'; figs[i].alt = p.alt; figs[i].style.objectPosition = i ? p.pos2 : p.pos; } });
      figs.slice(2).forEach(function (f) { f.closest('figure').remove(); });
      $('.tagnote span').textContent = p.name.split(' ')[0];
      var cls = $('.cls', buy);
      cls.innerHTML = p.colours.map(function (c, i) { return '<label class="cl"><input type="radio" name="colour" value="' + c + '"' + (i ? '' : ' checked') + '><span class="sw__dot" style="--c:' + p.hex[i] + '"></span><span class="vh">' + c + '</span></label>'; }).join('');
      $('[data-col-name]').textContent = p.colours[0];
      $('.buy__tag', buy).textContent = p.tag || 'Collection 01 · Dune';
      $$('[data-gal-dots] i').slice(3).forEach(function (i) { i.remove(); });
    }
    buy.addEventListener('change', function (e) {
      if (e.target.name === 'colour') $('[data-col-name]').textContent = e.target.value;
      if (e.target.name === 'size') { buy.classList.remove('is-err'); $('[data-pdp-msg]').textContent = ''; }
    });
    $('[data-add-pdp]').addEventListener('click', function () {
      var sz = $('input[name=size]:checked', buy), col = $('input[name=colour]:checked', buy);
      if (!sz) { buy.classList.add('is-err'); $('[data-pdp-msg]').textContent = 'Pick your size first.'; var f = $('input[name=size]:not(:disabled)', buy); if (f) f.focus(); return; }
      add({ id: buy.dataset.id, name: buy.dataset.name, price: +buy.dataset.price, img: buy.dataset.img, size: sz.value, colour: col ? col.value : '' });
    });
    var dlg = $('[data-guide]');
    $$('[data-guide-open]').forEach(function (b) { b.addEventListener('click', function () { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }); });
    if (dlg) dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    if (location.hash === '#size-guide' && dlg && dlg.showModal) setTimeout(function () { dlg.showModal(); }, 400);
    /* gallery dots (mobile) */
    var tr = $('[data-gal-track]'), dots = $$('[data-gal-dots] i');
    if (tr) tr.addEventListener('scroll', function () { var i = Math.round(tr.scrollLeft / tr.clientWidth); dots.forEach(function (d, k) { d.classList.toggle('is-on', k === i); }); }, { passive: true });
  }
})();
