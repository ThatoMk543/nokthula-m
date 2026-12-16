(function () {
  'use strict';

  var pages = ['home', 'story', 'testimonials'];
  var titles = {
    home: 'Nokthula M | Official Website',
    story: 'My story | Nokthula M',
    testimonials: 'Client reviews | Nokthula M'
  };
  var navLinks = document.querySelectorAll('.nav-link');
  var firstLoad = true;

  /* ---- Page switching (works with the browser back button) ---- */
  function show() {
    var id = (location.hash || '#home').slice(1);
    if (id === 'main') return;               /* "Skip to content" link */
    if (pages.indexOf(id) === -1) id = 'home';

    pages.forEach(function (p) {
      document.getElementById('page-' + p).classList.toggle('active', p === id);
    });

    navLinks.forEach(function (a) {
      var on = a.getAttribute('data-page') === id;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    document.title = titles[id];
    window.scrollTo(0, 0);

    if (!firstLoad) {
      var h = document.querySelector('#page-' + id + ' h1');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }
    firstLoad = false;
  }
  window.addEventListener('hashchange', show);
  show();

  /* ---- If a photo file is missing, remove it so the gold placeholder shows ---- */
  document.querySelectorAll('.frame img, .avatar img').forEach(function (img) {
    function drop() { img.remove(); }
    img.addEventListener('error', drop);
    if (img.complete && img.naturalWidth === 0) drop();
  });

  /* ---- Copy number button ---- */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var label = btn.querySelector('span');
    var original = label.textContent;
    var text = btn.getAttribute('data-copy');

    function done() {
      label.textContent = 'Copied';
      btn.classList.add('done');
      setTimeout(function () { label.textContent = original; btn.classList.remove('done'); }, 1800);
    }
    function fallback() {
      var t = document.createElement('textarea');
      t.value = text; t.setAttribute('readonly', '');
      t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { if (document.execCommand('copy')) done(); } catch (e) {}
      document.body.removeChild(t);
    }
    btn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else { fallback(); }
    });
  });
})();