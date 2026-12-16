const cacheName = 'nfc-contacts-missmaki-v1';
const page = self.registration.scope;
const logo = new URL('missmaki-logo-small.webp', page).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([page, logo])));
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || ![page, logo].includes(request.url)) return;

  event.respondWith(fetch(request).catch(async () => {
    const cache = await caches.open(cacheName);
    return (await cache.match(request)) ?? Response.error();
  }));
});
