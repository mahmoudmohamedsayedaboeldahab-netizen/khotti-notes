const V = 'school-v8';
const SHELL = [
  './', './index.html', './manifest.webmanifest',
  './assets/css/app.css', './assets/fonts/cairo.css',
  './assets/fonts/cairo-400-arabic.woff2', './assets/fonts/cairo-400-latin.woff2',
  './assets/fonts/cairo-600-arabic.woff2', './assets/fonts/cairo-600-latin.woff2',
  './assets/fonts/cairo-800-arabic.woff2', './assets/fonts/cairo-800-latin.woff2',
  './assets/js/data.js?v=7', './assets/js/laws.js?v=7', './assets/js/app.js?v=7',
  './assets/img/icon-192.png', './assets/img/icon-512.png', './assets/img/icon-180.png', './assets/img/icon-maskable-512.png', './favicon-32.png',
  './games/runner.html', './games/blocks.html', './games/2048.html',
  './games/snake.html', './games/math.html', './games/memory.html'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL).catch(()=>{})).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('school-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // external links go to network

  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => {
    if (hit) return hit;
    return fetch(req).then(res => {
      const copy = res.clone();
      caches.open(V).then(c => c.put(req, copy)).catch(()=>{});
      return res;
    }).catch(() => hit);
  }));
});
