// Marschtrainer – Offline-Speicher (Service Worker)
// Die App-Dateien werden auf dem Gerät zwischengespeichert, damit die App auch ohne Internet startet.
// Deine Daten (Märsche, Verlauf) liegen nicht hier, sondern im Speicher der App.
const V = 'marschtrainer-6a57ef3675';
const EXT = 'marschtrainer-ext';
const CORE = ['./', './index.html', './config.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './favicon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== V && k !== EXT).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const put = (cache, req, res) => caches.open(cache).then(c => c.put(req, res)).catch(() => {});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);

  if (u.origin === location.origin) {
    // App-Seite und Einstellungen: zuerst aus dem Netz (damit Updates sofort ankommen), sonst aus dem Speicher
    if (r.mode === 'navigate' || u.pathname.endsWith('/config.js')) {
      // «no-cache»: immer beim Server nachfragen, ob es eine neue Version gibt (sonst bleibt die alte bis zu 10 Minuten)
      e.respondWith(fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => { if (res.ok) put(V, r, res.clone()); return res; })
        .catch(() => caches.match(r).then(m => m || caches.match('./index.html'))));
      return;
    }
    // Bilder usw.: aus dem Speicher, im Hintergrund auffrischen
    e.respondWith(caches.match(r).then(m => {
      const net = fetch(r).then(res => { if (res.ok) put(V, r, res.clone()); return res; }).catch(() => m);
      return m || net;
    }));
    return;
  }

  // Schriften und (falls eingerichtet) der Konto-Dienst: einmal laden, dann aus dem Speicher
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname) || (u.hostname === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/'))) {
    e.respondWith(caches.open(EXT).then(c => c.match(r).then(m => m || fetch(r).then(res => {
      if (res.ok || res.type === 'opaque') c.put(r, res.clone());
      return res;
    }))));
  }
  // Alles andere (z. B. die Online-Datenbank) läuft normal übers Netz.
});
