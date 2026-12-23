const CACHE_NAME = 'sovereign-budget-v11';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './css/responsive-common.css',
  './css/responsive-tablet.css',
  './css/responsive-mobile.css',
  './app.js',
  './js/constants.js',
  './js/currencies.js',
  './js/crypto.js',
  './js/financials.js',
  './js/storage.js',
  './js/ui.js',
  './js/responsive.js',
  './favicon.jpg',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './manifest.json',
  './lib/lucide.min.js',
  './lib/chart.min.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(e.request).then((response) => {
        // Cache external assets dynamically if successful
        if (e.request.url.startsWith('http') && response.status === 200) {
          const responseCopy = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(e.request, responseCopy);
          });
        }
        return response;
      });
    })
  );
});
