(function () {
  var root = document.documentElement, saved = null;
  try { saved = localStorage.getItem('portfolio-theme'); } catch (e) {}
  var dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  function apply() { root.setAttribute('data-theme', dark ? 'dark' : 'light'); }
  // Fade sections in the first time they scroll into view. Without support, everything just shows.
  function reveal() {
    if (still.matches || !('IntersectionObserver' in window)) return;
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        seen.unobserve(e.target);
        e.target.classList.remove('wait');
        e.target.classList.add('show');
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('.sec > h2, .feat, .cards article, .split > :not(h2), .talk .wrap, .body .split > h2').forEach(function (el) {
      if (el.getBoundingClientRect().top < innerHeight) return;
      if (el.matches('.cards article') && innerWidth > 860) el.style.setProperty('--d', [].indexOf.call(el.parentNode.children, el) * 0.08 + 's');
      el.classList.add('wait');
      seen.observe(el);
    });
  }
  apply();
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.getElementById('theme'), menu = document.querySelector('.menu');
    function label() { b.setAttribute('aria-pressed', String(dark)); }
    label();
    b.addEventListener('click', function () {
      dark = !dark;
      if (still.matches) { apply(); label(); }
      else if (document.startViewTransition) {
        // Dark spreads out from the button; switching back draws it in again.
        var r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
        root.style.setProperty('--x', x + 'px');
        root.style.setProperty('--y', y + 'px');
        root.style.setProperty('--r', Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 'px');
        document.startViewTransition(function () { apply(); label(); }).ready.catch(function () {});
      } else {
        root.classList.add('fade');
        apply(); label();
        setTimeout(function () { root.classList.remove('fade'); }, 400);
      }
      try { localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light'); } catch (e) {}
    });
    reveal();
    menu.addEventListener('click', function (e) { if (e.target.closest('nav a')) menu.open = false; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu.open = false; });
  });
})();
