// Офлайн-кэш. После изменения файлов увеличьте VERSION, чтобы телефоны подхватили обновление.
var VERSION = 'uroki-v9';
var FILES = ['./', 'index.html', 'style.css', 'app.js', 'schedule.js', 'manifest.webmanifest',
  'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'katex/katex.min.css', 'fonts/fonts.css', 'fonts/nunito-cyrillic.woff2', 'fonts/nunito-latin.woff2', 'fonts/lobster-cyrillic.woff2', 'fonts/marckscript-cyrillic.woff2',
  'data/f7.json', 'data/f8.json', 'data/f9.json', 'data/h7.json', 'data/h8.json', 'data/h9.json', 'img/me-1.jpg', 'img/me-2.jpg', 'img/me-3.jpg', 'img/me-4.jpg', 'img/me-5.jpg', 'img/me-6.jpg', 'img/me-7.jpg', 'img/me-8.jpg', 'img/me-9.jpg', 'img/me-10.jpg', 'img/me-11.jpg', 'img/me-12.jpg', 'img/me-13.jpg'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Сначала сеть (свежая версия), без сети — из кэша.
// cache: 'no-cache' — не брать старую копию из кэша браузера (GitHub Pages разрешает держать её 10 минут),
// а каждый раз спрашивать сервер, не изменился ли файл.
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== self.location.origin) return; // GitHub API и прочее чужое — мимо кэша
  var req = e.request.mode === 'navigate' ? new Request(e.request.url, { cache: 'no-cache' }) : new Request(e.request, { cache: 'no-cache' });
  e.respondWith(fetch(req).then(function (r) {
    if (r.ok) { var copy = r.clone(); caches.open(VERSION).then(function (c) { c.put(e.request, copy); }); }
    return r;
  }).catch(function () {
    return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('index.html'); });
  }));
});
