// Offline-Speicher: immer zuerst das Netz (damit Updates ankommen), sonst die gespeicherte Fassung
const CACHE = 'spielekiste-3';
const FILES = ['./', 'kettengrollen/', 'blechbande/', 'solitaire/', 'sudoku/', 'tatraster/', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'datenschutz.html'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('spielekiste-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
