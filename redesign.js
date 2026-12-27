(function () {
  var root = document.documentElement, saved = null;
  try { saved = localStorage.getItem('portfolio-theme'); } catch (e) {}
  var dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  function apply() { root.setAttribute('data-theme', dark ? 'dark' : 'light'); }
  apply();
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.getElementById('theme'), menu = document.querySelector('.menu');
    function label() { b.setAttribute('aria-pressed', String(dark)); }
    label();
    b.addEventListener('click', function () {
      dark = !dark; apply(); label();
      try { localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light'); } catch (e) {}
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('nav a')) menu.open = false; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu.open = false; });
  });
})();
