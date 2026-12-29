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
        toggle.setAttribute('aria-expanded', false);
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

  // Copy the email address, for visitors without a mail app
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var label = btn.querySelector('span');
    var original = label.textContent;
    btn.addEventListener('click', function () {
      var done = function (text) {
        label.textContent = text;
        setTimeout(function () { label.textContent = original; }, 2000);
      };
      // Older copy method; if that is blocked too, the address stays selected
      var fallback = function () {
        var link = document.querySelector('.contact-email');
        if (link) { window.getSelection().selectAllChildren(link); }
        done(document.execCommand('copy') ? 'Copied' : 'Email selected');
      };
      if (!navigator.clipboard) { fallback(); return; }
      navigator.clipboard.writeText(btn.getAttribute('data-copy')).then(function () { done('Copied'); }, fallback);
    });
  });

  // Mark the section being read in the page contents
  var tocItems = [];
  document.querySelectorAll('.toc a').forEach(function (a) {
    var target = document.getElementById(a.getAttribute('href').slice(1));
    if (target) { tocItems.push({ link: a, target: target }); }
  });
  if (tocItems.length) {
    var markToc = function () {
      var active = tocItems[0];
      tocItems.forEach(function (item) {
        if (item.target.getBoundingClientRect().top < 200) { active = item; }
      });
      tocItems.forEach(function (item) {
        if (item === active) { item.link.setAttribute('aria-current', 'true'); }
        else { item.link.removeAttribute('aria-current'); }
      });
    };
    markToc();
    window.addEventListener('scroll', markToc, { passive: true });
    window.addEventListener('hashchange', markToc);
  }

  // Escape closes the mobile menu
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
      document.body.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', false);
      toggle.focus();
    }
  });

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
