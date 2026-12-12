/* ==========================================================================
   Websmith Motion Engine: shared/motion.js
   THE shared piece. One motion engine for every preview; a per-lead page
   needs NO JS. Everything is switched on by data-attributes / classes in the
   HTML. This file holds behaviour only: no colours, fonts or layout.
   Each site's layout and design are unique and live in that site's lead.css.

   Load order (end of <body>):
     gsap.min.js -> ScrollTrigger.min.js -> SplitText.min.js -> lenis.min.js
     -> shared/motion.js

   Hooks (put these on elements in the page):
     data-preloader            optional preloader, total <= 0.9 s from page start (see PRELOADER TIMING below). Children:
                                 [data-pre-ring]  ring container, filled with
                                                  N copies of <symbol id="ring-shape">
                                 [data-pre-pct]   percentage text
     data-wordmark             hero wordmark: char reveal on load, parallax on scroll
     data-hero-scene           hero scene/image that scales 1 -> data-hero-scale (default 1.35) while scrolling past
                                 data-hero-scale="1.15"  end scale of the hero dolly
     data-parallax="-40"       floating hero element, moves at its own speed
     data-word-scrub           paragraph: words scrub from 16% to 100% opacity
     class="split"             headline: masked line-by-line reveal
     data-fade-rows=".row"     stagger fade-up of children matching the selector
     data-drift                element drifts + rotates while its section passes
     data-stages               pinned stage section (desktop only). Children:
                                 .stage (3-5), .prog i (progress bar)
     data-estimator            <form> whose checked inputs carry value="price";
                                 sum shown in [data-estimator-total], currency in
                                 data-currency (default "AED")

   PRELOADER TIMING (Fannan fix a): the whole preloader, from navigation start to the curtain being gone, must be
   <= 0.9 s (SPEC). Durations are configurable per page (data attribute on [data-preloader], or CSS variable):
     data-pre-budget / --motion-pre-budget   total budget, seconds (default 0.9)
     data-pre-count  / --motion-pre-count    % counter, seconds (default 0.4)
     data-pre-curtain/ --motion-pre-curtain  curtain up, seconds (default 0.3)
     data-pre-fonts  / --motion-pre-fonts    max wait for document.fonts.ready, seconds (default 0.15)
   If the page took long to load, the counter and curtain are scaled down so the total still fits the budget.

   HERO CTAs (Fannan fix d): the intro animates `.hero-copy > *` from opacity 0. Primary CTAs (a[href^="tel:"],
   a[href*="wa.me"], [data-cta], and any wrapper of them) are excluded, so they are visible from the first frame.
   Conversion-led pages skip the preloader (leave [data-preloader] out).

   Rules: transform/opacity only; one rAF loop (Lenis driven by gsap.ticker);
   prefers-reduced-motion: no Lenis, no pins, no preloader, everything visible.
   If the CDN is blocked (no window.gsap) the page still shows all content.
   ========================================================================== */
(function () {
  'use strict';

  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const num = (v, d) => (v === undefined || v === '' || isNaN(+v) ? d : +v);

  /* ---------- estimator: plain JS, works with or without GSAP ---------- */
  $$('[data-estimator]').forEach((form) => {
    const out = $('[data-estimator-total]', form);
    const cur = form.dataset.currency || 'AED';
    const calc = () => {
      let t = 0;
      $$('input:checked', form).forEach((i) => { t += num(i.value, 0); });
      if (out) out.textContent = cur + ' ' + t;
    };
    form.addEventListener('submit', (e) => e.preventDefault());
    form.addEventListener('change', calc);
    calc();
  });

  /* ---------- graceful fallback if GSAP is unavailable ---------- */
  const pre = $('[data-preloader]');
  if (!window.gsap) { if (pre) pre.remove(); return; }
  gsap.registerPlugin(ScrollTrigger, SplitText);

  /* ---------- preloader ring (built from <symbol id="ring-shape">) ---------- */
  if (pre) {
    const ring = $('[data-pre-ring]', pre);
    if (ring && $('#ring-shape')) {
      const N = 12;
      for (let i = 0; i < N; i++) {
        const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        s.setAttribute('viewBox', '0 0 40 56');
        s.innerHTML = '<use href="#ring-shape"/>';
        const a = (i / N) * Math.PI * 2;
        s.style.transform = `translate(${Math.cos(a) * 48}px,${Math.sin(a) * 48}px) rotate(${a + Math.PI / 2}rad)`;
        s.style.opacity = 0;
        ring.appendChild(s);
      }
    }
  }

  /* ---------- hero intro: wordmark chars ---------- */
  const CTA = 'a[href^="tel:"], a[href*="wa.me"], [data-cta]';
  function intro() {
    const wm = $('[data-wordmark]');
    const tl = gsap.timeline();
    if (wm) {
      const chars = SplitText.create(wm, { type: 'words,chars', wordsClass: 'wd', charsClass: 'ch' }).chars;
      tl.from(chars, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.06 });
    }
    // primary CTAs stay visible from the first frame (no opacity-0 start)
    const copyItems = $$('.hero-copy > *').filter((el) => !(el.matches(CTA) || el.querySelector(CTA)));
    if (copyItems.length) tl.from(copyItems, { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1 }, '-=.6')
    tl.from('.nav', { y: -30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=.8');
  }

  /* ---------- scroll behaviours ---------- */
  function start() {
    if (!REDUCED && window.Lenis) {
      const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    const mm = gsap.matchMedia();

    // motion allowed: all widths
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // hero dolly
      $$('[data-hero-scene]').forEach((el) => gsap.to(el, {
        scale: num(el.dataset.heroScale, 1.35), ease: 'none',
        scrollTrigger: { trigger: el.closest('.hero') || el, start: 'top top', end: 'bottom top', scrub: true },
      }));
      $$('[data-wordmark]').forEach((el) => gsap.to(el, {
        yPercent: -30, ease: 'none',
        scrollTrigger: { trigger: el.closest('.hero') || el, start: 'top top', end: 'bottom top', scrub: true },
      }));
      // floating parallax elements
      $$('[data-parallax]').forEach((el) => gsap.to(el, {
        y: num(el.dataset.parallax, -40) * 3, rotate: 120, ease: 'none',
        scrollTrigger: { trigger: el.closest('.hero') || el, start: 'top top', end: 'bottom top', scrub: true },
      }));
      // word-by-word scrub
      $$('[data-word-scrub]').forEach((el) => {
        const words = SplitText.create(el, { type: 'words', wordsClass: 'w', aria: 'none' }).words;
        gsap.fromTo(words, { opacity: 0.16 }, {
          opacity: 1, stagger: 0.1, ease: 'none',
          scrollTrigger: { trigger: el.parentElement || el, start: 'top 75%', end: 'bottom 55%', scrub: true },
        });
      });
      // headline line reveals
      $$('.split').forEach((el) => {
        const s = SplitText.create(el, { type: 'lines', mask: 'lines' });
        gsap.from(s.lines, { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      });
      // staggered fade-ups
      $$('[data-fade-rows]').forEach((sec) => {
        const rows = $$(sec.dataset.fadeRows || '.row', sec);
        gsap.from(rows, { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out', stagger: 0.08,
          scrollTrigger: { trigger: sec, start: 'top 70%', once: true } });
      });
      // drifting art in colour-block panels
      $$('[data-drift]').forEach((b) => gsap.fromTo(b, { rotate: -25, y: 60 }, {
        rotate: 25, y: -60, ease: 'none',
        scrollTrigger: { trigger: b.closest('section') || b, start: 'top bottom', end: 'bottom top', scrub: true },
      }));
    });

    // pinned stages: desktop only
    mm.add('(min-width:768px) and (prefers-reduced-motion: no-preference)', () => {
      $$('[data-stages]').forEach((sec) => {
        const st = $$('.stage', sec);
        if (st.length < 2) return;
        const bar = $('.prog i', sec);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: sec, start: 'top top', end: '+=' + (st.length - 1) * 100 + '%', pin: true, scrub: 0.6 },
          defaults: { ease: 'none' },
        });
        if (bar) tl.to(bar, { scaleX: 1, duration: st.length - 1 }, 0);
        st.forEach((s, i) => {
          if (i > 0) tl.to(st[i - 1], { opacity: 0, duration: 0.5 }, i - 0.5)
                      .fromTo(s, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5 }, i - 0.4);
        });
      });
    });

    // mobile: no pin, each stage fades in once
    mm.add('(max-width:767px) and (prefers-reduced-motion: no-preference)', () => {
      $$('[data-stages]').forEach((sec) => {
        sec.style.height = 'auto';
        const bar = $('.prog', sec); if (bar) bar.style.display = 'none';
        $$('.stage', sec).forEach((s) => {
          s.style.position = 'relative'; s.style.opacity = 1; s.style.minHeight = '70svh';
          gsap.from(s, { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: s, start: 'top 80%', once: true } });
        });
      });
    });

    ScrollTrigger.refresh();
  }

  /* ---------- boot ---------- */
  const SAFETY = 0.05;
  function secs(attr, cssVar, d) {   // data attribute (s) > CSS variable (s/ms) > default
    if (pre && pre.dataset[attr] !== undefined && pre.dataset[attr] !== '') return num(pre.dataset[attr], d);
    const v = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
    if (!v) return d;
    return v.endsWith('ms') ? parseFloat(v) / 1000 : parseFloat(v);
  }
  function go() {
    if (REDUCED || !pre) { if (pre) pre.remove(); start(); if (!REDUCED) intro(); return; }
    const budget = secs('preBudget', '--motion-pre-budget', 0.9);
    let count = secs('preCount', '--motion-pre-count', 0.4);
    let curtain = secs('preCurtain', '--motion-pre-curtain', 0.3);
    const elapsed = performance.now() / 1000;              // since navigation start
    const left = budget - SAFETY - elapsed;                 // SAFETY: gsap ticker start + frame rounding (~30 ms measured)
    if (count + curtain > left) {                          // loaded slowly: shrink to what is left (min 0)
      const k = Math.max(0, left) / (count + curtain);
      count *= k; curtain *= k;
    }
    const rings = $$('svg', pre), pct = $('[data-pre-pct]', pre), o = { v: 0 };
    gsap.to(rings, { opacity: 1, stagger: { amount: Math.min(0.2, count * 0.5) }, duration: 0.15 });
    const finish = () => {
      pre.remove();
      window.__preloaderDone = Math.round(performance.now());   // ms since navigation start (QA reads this)
    };
    gsap.to(o, {
      v: 100, duration: count, ease: 'power2.inOut',
      onUpdate: () => { if (pct) pct.textContent = Math.round(o.v) + '%'; },
      onComplete: () => {
        start(); intro();
        if (curtain <= 0.01) { finish(); return; }
        gsap.to(pre, { yPercent: -100, duration: curtain, ease: 'expo.inOut', onComplete: finish });
      },
    });
  }
  function boot() {
    const cap = secs('preFonts', '--motion-pre-fonts', 0.15) * 1000;
    const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    let done = false; const once = () => { if (!done) { done = true; go(); } };
    fonts.then(once, once);
    setTimeout(once, cap);                                  // fonts.ready never holds the preloader past the cap
  }
  boot();
})();
