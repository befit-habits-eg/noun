const CACHE = 'sakoon-v2';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).catch(() => undefined));
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
    const isPage = event.request.mode === 'navigate' || (event.request.headers.get('accept') || '').indexOf('text/html') > -1;
    if (isPage) {
        event.respondWith(
            fetch(event.request)
                .then((response) => {
                    const copy = response.clone();
                    caches.open(CACHE).then((cache) => cache.put(event.request, copy)).catch(() => undefined);
                    return response;
                })
                .catch(() => caches.match(event.request).then((hit) => hit || caches.match('./index.html')))
        );
        return;
    }
    event.respondWith(
        caches.match(event.request).then((hit) => {
            if (hit) return hit;
            return fetch(event.request)
                .then((response) => {
                    const copy = response.clone();
                    caches.open(CACHE).then((cache) => cache.put(event.request, copy)).catch(() => undefined);
                    return response;
                })
                .catch(() => caches.match('./index.html'));
        })
    );
});
