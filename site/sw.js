const CACHE = 'pronostici-v3';
const SHELL = ['./', 'index.html', 'names.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'img/logo-serie-a.png', 'img/logo-premier.png', 'img/logo-liga.png', 'img/logo-ligue1.png', 'img/logo-eredivisie.png', 'img/logo-primeira.png', 'img/logo-champions.png', 'img/logo-europa.png', 'img/logo-bundesliga.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // dati e pagina: prima la rete, se manca internet l'ultima copia salvata
  e.respondWith(fetch(req,{cache:'no-cache'}).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })
    .catch(() => caches.match(req).then((r) => r || caches.match('index.html'))));
});
