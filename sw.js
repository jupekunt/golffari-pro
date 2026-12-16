// Verkko ensin, välimuisti varalla: sivu toimii kentällä ilman yhteyttä, mutta päivittyy aina kun yhteys on.
const NIMI = 'golfapuri-5';
const TIEDOSTOT = ['./', 'index.html', 'manifest.webmanifest', 'kuvake.svg', 'kuvake-192.png', 'kuvake-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(NIMI).then(c => c.addAll(TIEDOSTOT)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== NIMI).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(NIMI).then(c => c.put(e.request, k)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
