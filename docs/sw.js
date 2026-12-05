// Dev-Cook PWA Service Worker (iPhone / Android / Desktop Web Offline Support)
const CACHE_VERSION = 'dev-cook-mxa0o7zf';
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const IMAGE_CACHE = 'dev-cook-images-v1';

const CORE_ASSETS = [
    './',
    './index.html',
    './manifest.webmanifest',
    './vendor/marked.min.js',
    './bundled-recipes.js',
    './images/apple-touch-icon.png',
    './images/app-icon-192.png',
    './images/app-icon-512.png',
    './images/app-icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(STATIC_CACHE)
            .then((cache) => cache.addAll(CORE_ASSETS))
            .catch(() => {})
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => Promise.all(
            keys
                .filter((k) => k !== STATIC_CACHE && k !== IMAGE_CACHE)
                .map((k) => caches.delete(k))
        )).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    // 1. Recipe & app images: cache-first (URLs include ?v=<hash> for automatic busting)
    if (url.pathname.includes('/images/')) {
        event.respondWith(
            caches.open(IMAGE_CACHE).then((cache) =>
                cache.match(req).then((cached) => {
                    if (cached) return cached;
                    return fetch(req).then((res) => {
                        if (res && res.ok) {
                            cache.put(req, res.clone());
                        }
                        return res;
                    });
                })
            )
        );
        return;
    }

    // 2. HTML, JS, manifest, recipes-manifest.json: network-first with offline cache fallback
    event.respondWith(
        fetch(req)
            .then((res) => {
                if (res && res.ok) {
                    const resClone = res.clone();
                    caches.open(STATIC_CACHE).then((cache) => cache.put(req, resClone)).catch(() => {});
                }
                return res;
            })
            .catch(() =>
                caches.match(req).then((cached) => {
                    if (cached) return cached;
                    if (req.mode === 'navigate') {
                        return caches.match('./index.html');
                    }
                    return new Response('Offline', { status: 503, statusText: 'Offline' });
                })
            )
    );
});
