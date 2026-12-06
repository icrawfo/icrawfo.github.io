document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open);
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        document.body.classList.remove('nav-open');
      });
    });
  }

  var nav = document.querySelector('.site-nav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  var reveals = document.querySelectorAll('.entry-card, .stat, .skills-group');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Slide-deck viewer
  document.querySelectorAll('[data-deck]').forEach(function (deck) {
    var base = deck.getAttribute('data-deck-base');
    var count = parseInt(deck.getAttribute('data-deck-count'), 10);
    var stage = deck.querySelector('[data-deck-stage]');
    var img = deck.querySelector('[data-deck-img]');
    var current = deck.querySelector('[data-deck-current]');
    var prev = deck.querySelector('[data-deck-prev]');
    var next = deck.querySelector('[data-deck-next]');
    var thumbsWrap = deck.querySelector('[data-deck-thumbs]');
    var thumbs = deck.querySelectorAll('[data-deck-go]');
    var fsBtn = deck.querySelector('[data-deck-fullscreen]');
    var title = img.alt.split(',')[0];
    var index = 1;

    var src = function (i) { return base + 'slide-' + (i < 10 ? '0' : '') + i + '.jpg'; };
    var preload = function (i) { if (i >= 1 && i <= count) { (new Image()).src = src(i); } };

    var show = function (i) {
      index = Math.max(1, Math.min(count, i));
      img.src = src(index);
      img.alt = title + ', slide ' + index + ' of ' + count;
      current.textContent = index;
      prev.disabled = index === 1;
      next.disabled = index === count;
      thumbs.forEach(function (t, k) {
        var active = k + 1 === index;
        t.classList.toggle('is-active', active);
        if (active) {
          var left = t.offsetLeft - (thumbsWrap.clientWidth - t.offsetWidth) / 2;
          thumbsWrap.scrollTo({ left: left, behavior: 'smooth' });
        }
      });
      preload(index + 1);
      preload(index - 1);
    };

    prev.addEventListener('click', function () { show(index - 1); });
    next.addEventListener('click', function () { show(index + 1); });
    thumbs.forEach(function (t) {
      t.addEventListener('click', function () { show(parseInt(t.getAttribute('data-deck-go'), 10)); });
    });

    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { show(index + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { show(index - 1); e.preventDefault(); }
    });

    var touchX = null;
    stage.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) { show(index + (dx < 0 ? 1 : -1)); }
      touchX = null;
    });

    if (fsBtn && stage.requestFullscreen) {
      fsBtn.hidden = false;
      fsBtn.addEventListener('click', function () {
        if (document.fullscreenElement) { document.exitFullscreen(); }
        else { stage.requestFullscreen(); stage.focus(); }
      });
    }

    show(1);
  });
});
