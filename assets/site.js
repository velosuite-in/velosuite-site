/* ============================================================
   Dawaji website settings. Change things HERE, in one place.
   New release: change VERSION and the two HASHES below,
   then change version.json (in the dawaji folder) to the same VERSION.
   ============================================================ */
window.DAWAJI = {
  DOMAIN:        'velosuite.in',
  PATH:          '/dawaji',                 // this product's folder on the site
  VERSION:       '1.0.0',
  EMAIL:         'dawaji@velosuite.in',     // Dawaji help (Dawaji pages)
  EMAIL_HELLO:   'hello@velosuite.in',      // everything else (VeloSuite home page)
  WHATSAPP:      '917992340712',            // digits only, with country code
  WHATSAPP_SHOW: '+91 79923 40712',
  CITY:          'Ranchi',                  // Terms page: "Courts at ..." (must match legal.js in the app)
  // Standard plan prices in Rs. CONFIRM before publishing.
  PRICE:         '4,999',                   // first year, launch price
  PRICE_REGULAR: '5,999',                   // each year after that
  PRICE_MONTH:   '599',                     // monthly
  // SHA-256 of each installer (from dist/SHA256SUMS.txt). In PowerShell: Get-FileHash .\Dawaji-Setup-1.0.0-x64.exe
  HASHES: {
    x64:   'a54a96996a4c0568769cc3ed22e0c8fa5a704f659ea799018a29bdcc15442884',
    arm64: 'd850b66a6fcba1e6edd4b151d95230a6e87db3ad9b4760bc1ff489271164a229'
  }
};

(function () {
  var D = window.DAWAJI;
  var BASE = 'https://' + D.DOMAIN + D.PATH + '/downloads/';
  D.file = function (arch) { return BASE + 'Dawaji-Setup-' + D.VERSION + '-' + arch + '.exe'; };
  D.wa = function (text) { return 'https://wa.me/' + D.WHATSAPP + '?text=' + encodeURIComponent(text || 'Hello, I need help with Dawaji.'); };

  function setAll(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  document.addEventListener('DOMContentLoaded', function () {
    setAll('[data-ver]', function (e) { e.textContent = D.VERSION; });
    setAll('[data-city]', function (e) { e.textContent = D.CITY; });
    setAll('[data-price]', function (e) { e.textContent = D.PRICE; });
    setAll('[data-price-regular]', function (e) { e.textContent = D.PRICE_REGULAR; });
    setAll('[data-price-month]', function (e) { e.textContent = D.PRICE_MONTH; });
    setAll('[data-wa-show]', function (e) { e.textContent = D.WHATSAPP_SHOW; });
    setAll('[data-email]', function (e) {
      var addr = e.getAttribute('data-email') === 'hello' ? D.EMAIL_HELLO : D.EMAIL;
      e.textContent = addr;
      if (e.tagName === 'A') e.href = 'mailto:' + addr;
    });
    setAll('[data-wa]', function (e) {
      e.href = D.wa(e.getAttribute('data-wa') || undefined);
      e.target = '_blank'; e.rel = 'noopener';
    });
    setAll('[data-hash]', function (e) {
      e.textContent = D.HASHES[e.getAttribute('data-hash')] || '';
    });

    // search-engine description of the app, built here so the price stays in one place
    var ld = document.getElementById('ld');
    if (ld) {
      ld.textContent = JSON.stringify({
        '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Dawaji',
        applicationCategory: 'BusinessApplication', operatingSystem: 'Windows 10, Windows 11',
        description: 'Offline billing and stock software for medical shops and pharmacies in India.',
        author: { '@type': 'Person', name: 'MD Ayan Akhtar' },
        offers: [
          { '@type': 'Offer', name: 'Basic', price: '0', priceCurrency: 'INR' },
          { '@type': 'Offer', name: 'Standard (yearly licence, launch price)', price: D.PRICE.replace(/,/g, ''), priceCurrency: 'INR' }
        ]
      });
    }

    // Someone who scanned the QR on a Basic-plan bill: show a friendly line
    try {
      if (/[?&]ref=bill\b/.test(location.search)) {
        var r = document.getElementById('refbar');
        if (r) r.classList.add('on');
      }
    } catch (e) {}
  });
})();
