/* NÓMADA EXTREMO — Lightweight Service Worker for offline academic showcase */
const CACHE_NAME = 'nomada-extremo-v20261229-10';
const CORE_ASSETS = [
  './',
  './index.html',
  './actividades.html',
  './zonas.html',
  './seguridad.html',
  './blog.html',
  './proyecto-intermodular.html',
  './contacto.html',
  './offline.html',
  './site.webmanifest',
  './assets/css/styles.css',
  './assets/css/design-system.css',
  './assets/css/shared.css',
  './assets/js/components.js',
  './assets/js/global-search.js',
  './assets/js/i18n.js',
  './assets/js/chatbot.js',
  './assets/js/interactive-enhancements.js',
  './assets/data/activity-specs.json',
  './assets/data/assistant-index.json',
  './assets/images/optimized/emblema-web-192.webp',
  './assets/icons/favicon.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.allSettled(CORE_ASSETS.map(url => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Skip cross-origin requests (OSM/OpenTopoMap tiles, Leaflet CDN, external links)
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML/CSS/JS so returning visitors always see fresh updates
  const isCode = /\.(html|js|css|json)(\?|$)/i.test(url.pathname + url.search);
  if (req.mode === 'navigate' || isCode) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then(m => m || (req.mode === 'navigate' ? (caches.match('./offline.html') || caches.match('./index.html')) : undefined)))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(cached => {
      const network = fetch(req).then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
