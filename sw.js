// D&D Character Sheet — Service Worker
// Versie updaten om cache te vernieuwen
const CACHE_NAME = 'dd-sheet-galaxy-v1';

const ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './js/loader.js',
  './js/data.js',
  './js/logic.js',
  './js/render.js',
  './js/settings.js',
  './js/storage.js',
  './js/onboarding.js',
  './data/spells.json',
  './data/classes.json',
  './data/config.json',
  './manifest.json'
];

// Installeer: cache alle assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS).catch(err => {
        console.warn('[SW] Niet alle assets gecached:', err);
      });
    })
  );
  self.skipWaiting();
});

// Activeer: verwijder oude caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// Fetch: cache-first voor eigen bestanden, network voor Google Fonts
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Google Fonts: network first, val terug op cache
  if(url.hostname.includes('fonts.googleapis.com') || url.hostname.includes('fonts.gstatic.com')){
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request))
    );
    return;
  }

  // Eigen bestanden: cache first
  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request).then(response => {
        // Sla nieuwe bestanden ook op in cache
        if(response.ok){
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      });
    })
  );
});
