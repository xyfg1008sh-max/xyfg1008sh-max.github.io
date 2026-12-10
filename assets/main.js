/* ============================================================
   Chloe Chan — site behaviour
   Reveal on scroll, back-to-top, footer year.
   Everything degrades gracefully without JS.
   ============================================================ */

(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- reveal on scroll ---------- */
  var revealables = document.querySelectorAll('.rv');

  if (reduce || !('IntersectionObserver' in window)) {
    revealables.forEach(function (el) { el.classList.add('in'); });
  } else {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        revealer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

    revealables.forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i % 3, 2) * 70) + 'ms';
      revealer.observe(el);
    });
  }

  /* ---------- back to top ---------- */
  var toTop = document.querySelector('.to-top');

  if (toTop) {
    var ticking = false;

    var syncButton = function () {
      toTop.classList.toggle('show', window.scrollY > 700);
      ticking = false;
    };

    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(syncButton);
    }, { passive: true });

    syncButton();

    toTop.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: reduce ? 'auto' : 'smooth'
      });
    });
  }

  /* ---------- footer year ---------- */
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

})();
