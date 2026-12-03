(function () {
  var btn = document.getElementById('btn-copy-address'); if (!btn) return;
  btn.addEventListener('click', function () {
    var text = document.getElementById('full-address-text').textContent.replace(/\s+/g, ' ').trim();
    var done = function (k) { Arunika.toast(I18N.t(k), 'content_copy'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done('loc.copied'); }, function () { done('loc.copy_fail'); });
    else done('loc.copy_fail');
  });
})();
