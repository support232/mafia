/* Jocul se deschide și fără internet; când e internet, ia mereu versiunea nouă. */
const C = 'mafia-37e5d585', F = ['./', 'voce.json?v=823b94c7', 'peerjs.min.js', 'qrcode.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.search.startsWith('?v=')) return e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request.mode === 'navigate' ? './' : e.request, k)); } return r; }).catch(() => caches.match(e.request.mode === 'navigate' ? './' : e.request)));
});
