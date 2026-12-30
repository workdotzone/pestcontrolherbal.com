// Progressive extras only. Every page and the booking form work without this file.
(function () {
  // Analytics on the live domain only, after the page has loaded.
  if (location.hostname === 'pestcontrolherbal.com') {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', 'G-PSY120N7NK');
    if (location.pathname === '/thank-you.html') gtag('event', 'generate_lead', { method: 'form' });
    addEventListener('load', function () {
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=G-PSY120N7NK';
      document.head.appendChild(s);
    });
    addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="tel:"], a[href^="https://wa.me/"]');
      if (a) gtag('event', a.protocol === 'tel:' ? 'call_click' : 'whatsapp_click', { page: location.pathname });
    });
  }
  // The Google map loads only when asked for.
  var map = document.querySelector('[data-map]');
  if (map) {
    var b = map.querySelector('button');
    b.hidden = false;
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = map.dataset.map;
      f.title = 'Map to Herbal Pest Control Mumbai';
      map.replaceChildren(f);
    });
  }
  // Avoid double submissions.
  document.querySelectorAll('form').forEach(function (f) {
    f.addEventListener('submit', function () { var s = f.querySelector('button'); s.disabled = true; s.textContent = 'Sending…'; });
  });
  addEventListener('pageshow', function (e) {
    if (e.persisted) document.querySelectorAll('form button').forEach(function (s) { s.disabled = false; s.textContent = 'Request a call back'; });
  });
})();
