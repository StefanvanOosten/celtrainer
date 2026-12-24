// Eenvoudige offline-cache: eerst netwerk (zodat updates direct binnenkomen), anders de cache.
const CACHE = 'celtrainer-v3';
const FILES = ['./', 'index.html', 'css/style.css', 'js/app.js', 'data/00-basis.js', 'data/01-macromoleculen.js', 'data/02-energie.js', 'data/03-membraan.js', 'data/04-ademhaling.js', 'data/05-celbouw.js', 'data/06-microbiologie-a.js', 'data/07-microbiologie-b.js', 'data/08-schemas.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('celtrainer-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
