/* Gallery comp. Two small jobs: the phone menu, and the one movement on the
   page (the mark printing in, dot by dot, once, when it is first seen). The mark is fully visible
   without this script; the script only adds the movement when the page is
   actually on screen and the visitor has not asked for reduced motion. */
(function () {
  var body = document.body;
  var btn = document.querySelector('.menu-btn');
  function setMenu(open) {
    body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Close' : 'Menu';
  }
  if (btn) {
    btn.addEventListener('click', function () { setMenu(!body.classList.contains('menu-open')); });
    document.querySelectorAll('.sheet a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && body.classList.contains('menu-open')) { setMenu(false); btn.focus(); }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && body.classList.contains('menu-open')) setMenu(false);
    });
  }
  var mark = document.querySelector('.b[data-print]');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seen = false;
  function play() {
    if (!seen || document.visibilityState !== 'visible') return;
    mark.classList.add('print');
    document.removeEventListener('visibilitychange', play);
  }
  if (mark && !calm) {
    var plate = mark.closest('.plate') || mark;
    document.addEventListener('visibilitychange', play);
    if (plate.getBoundingClientRect().top < window.innerHeight * 0.9 || !('IntersectionObserver' in window)) {
      seen = true; play();
    } else {
      /* Lower on the page: start as the plate's empty top edge comes into
         view, before any dot can be seen, so nothing blinks. */
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) { seen = true; io.disconnect(); play(); }
      }, { rootMargin: '0px 0px -8% 0px' });
      io.observe(plate);
    }
  }
})();
