const CACHE_NAME = 'te-amo-colgando-v1';
const urlsToCache = [
  '/',
  './index.html',
  './colgando.mp3'          // ← importante: cacheamos la canción para offline
  // Si tienes más archivos (imágenes, etc.) agrégalos aquí
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache abierto');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Si está en caché → lo usamos (ideal para offline)
        if (response) {
          return response;
        }
        // Si no → pedimos a la red
        return fetch(event.request).catch(() => {
          // Opcional: podrías devolver una página offline personalizada aquí
        });
      })
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (!cacheWhitelist.includes(cacheName)) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});