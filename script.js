  // Records a Contact event in Meta Pixel when someone taps a call button (only if the pixel is installed).
  ['call-main', 'call-bar'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('click', function () {
      try { if (window.fbq) { fbq('track', 'Contact'); } } catch (e) {}
    });
  });
