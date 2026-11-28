// Tema terang/gelap (ikut sistem, bisa diganti manual) + penanda bagian aktif di daftar isi.
(function () {
  var root = document.documentElement;
  var KEY = 'iwallet-theme';

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) { /* mode privat: abaikan */ }
  }
  function systemDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function current() {
    return root.getAttribute('data-theme') || (systemDark() ? 'dark' : 'light');
  }
  function label(btn) {
    var dark = current() === 'dark';
    var text = btn.getAttribute(dark ? 'data-label-light' : 'data-label-dark');
    btn.setAttribute('aria-label', text);
    btn.setAttribute('title', text);
    btn.querySelector('.i-sun').style.display = dark ? 'block' : 'none';
    btn.querySelector('.i-moon').style.display = dark ? 'none' : 'block';
  }

  var s = stored();
  if (s === 'light' || s === 'dark') root.setAttribute('data-theme', s);

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('[data-theme-toggle]');
    if (btn) {
      label(btn);
      btn.addEventListener('click', function () {
        var next = current() === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        save(next);
        label(btn);
      });
    }

    var y = document.querySelectorAll('[data-year]');
    for (var i = 0; i < y.length; i++) y[i].textContent = new Date().getFullYear();

    // Daftar isi: tandai bagian yang sedang dibaca.
    var links = document.querySelectorAll('.toc a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    var map = {};
    for (var j = 0; j < links.length; j++) map[links[j].getAttribute('href').slice(1)] = links[j];
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        for (var k in map) map[k].classList.remove('active');
        if (map[e.target.id]) map[e.target.id].classList.add('active');
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  });
})();
