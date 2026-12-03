(function () {
  var items = document.querySelectorAll('.faq-item');
  items.forEach(function (it) {
    var b = it.querySelector('.faq-q');
    b.addEventListener('click', function () {
      var open = it.getAttribute('data-open') !== 'true';
      items.forEach(function (o) { o.setAttribute('data-open', 'false'); o.querySelector('.faq-q').setAttribute('aria-expanded', 'false'); });
      if (open) { it.setAttribute('data-open', 'true'); b.setAttribute('aria-expanded', 'true'); }
    });
  });
})();
