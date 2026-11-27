(function () {
  var b = document.getElementById('theme');
  if (!b) return;
  var r = document.documentElement;
  try { var s = localStorage.getItem('theme'); if (s) r.dataset.theme = s; } catch (e) {}
  b.addEventListener('click', function () {
    var dark = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    r.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('theme', r.dataset.theme); } catch (e) {}
  });
})();
