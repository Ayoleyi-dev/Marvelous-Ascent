/* Counts visits with Cloudflare Web Analytics. It sets no cookies and saves nothing on the visitor's device.
   The token isn't a secret: it only says which site a visit belongs to. Leave it empty to stop counting.
   When the site moves to its own domain, change HOST here and the hostname in Cloudflare. The privacy page describes this. */
(() => {
  'use strict';
  const TOKEN = '71df495c2dbb41089d110a83a9b67677';
  const HOST = 'ayoleyi-dev.github.io';
  // Only real visits to the real site: not our tests, and not a copy on someone's computer.
  if (!TOKEN || location.hostname !== HOST || navigator.webdriver) return;
  addEventListener('load', () => {
    const beacon = document.createElement('script');
    beacon.type = 'module';
    beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    beacon.dataset.cfBeacon = JSON.stringify({ token: TOKEN });
    document.head.append(beacon);
  });
})();
