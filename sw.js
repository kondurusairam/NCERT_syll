self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('ncert-study-app').then(cache => {
      return cache.addAll([
        '/',
        '/index.html',
        '/manifest.json',
        '/syllabus.json'
      ]);
    })
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});
