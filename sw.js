// A unique name for the cache
const CACHE_NAME = 'numcount-mockups-cache-v1';

// List of files that should be cached for offline use
const urlsToCache = [
  '/',
  '/index.html',
  '/index.css',
  '/index.tsx',
  '/manifest.json'
];

// Install event: open the cache and add the core files to it
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache and caching core files');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event: serve content from the network first, then fall back to cache
self.addEventListener('fetch', event => {
  event.respondWith(
    // Try to fetch from the network first
    fetch(event.request).catch(() => {
      // If the network request fails (e.g., user is offline),
      // try to serve the content from the cache.
      return caches.match(event.request);
    })
  );
});

// Activate event: clean up old caches
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
