/* Học được khi mất mạng: có mạng thì lấy bản mới, không có thì dùng bản đã lưu */
const CACHE = 'oly-2';
const FILES = ['./', 'css/style.css', 'js/data.js', 'js/store.js', 'js/sync.js', 'js/qrcode.js', 'js/lesson.js', 'js/games.js', 'js/app.js',
  'fonts/lexend-latin.woff2', 'fonts/lexend-latin-ext.woff2', 'fonts/lexend-vietnamese.woff2', 'icons/icon.svg', 'icons/icon-192.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('oly-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); } return r; })
    .catch(() => caches.match(e.request, {ignoreSearch:true}).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
