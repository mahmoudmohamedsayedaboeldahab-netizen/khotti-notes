/* Service worker خاص بصفحة الألعاب بس — سكوب /khotti-notes/games/
   بيخزّن صفحة الألعاب (ملف واحد) عشان تفتح من غير نت.
   مش بيلمس كاش أو بيانات تطبيق «ملاحظات»: الكاش بتاعه باسمه، ونسخة احتياطية في IndexedDB
   عشان لو الـ SW بتاع الجذر مسح الكاشات التانية وقت التفعيل، الصفحة تفضل شغالة أوفلاين. */
const CACHE = 'khotti-games-v1';
const ASSETS = ['./', './index.html'];
const DB_NAME = 'khotti-games-db';
const STORE = 'files';
const SCOPE = new URL(self.registration.scope).pathname;

function idbOpen() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
function idbPut(key, value) {
  return idbOpen().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).put(value, key);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  })).catch(() => false);
}
function idbGet(key) {
  return idbOpen().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readonly');
    const rq = tx.objectStore(STORE).get(key);
    rq.onsuccess = () => resolve(rq.result || null);
    rq.onerror = () => reject(rq.error);
  })).catch(() => null);
}

/* نسخة احتياطية من صفحة الألعاب في IndexedDB */
function backup(res) {
  if (!res || !res.ok) return Promise.resolve(false);
  const type = res.headers.get('content-type') || '';
  if (type.indexOf('text/html') === -1) return Promise.resolve(false);
  return res.clone().text().then(body => idbPut('./index.html', { body, type: type || 'text/html; charset=utf-8', ts: Date.now() }));
}

function fromBackup() {
  return idbGet('./index.html').then(rec => {
    if (!rec || !rec.body) return null;
    return new Response(rec.body, { headers: { 'Content-Type': rec.type || 'text/html; charset=utf-8' } });
  });
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(CACHE);
      await cache.addAll(ASSETS);
    } catch (err) { /* لو النت قطع وقت التثبيت، النسخة الاحتياطية بتتظبط وقت الفتح */ }
    try {
      const res = await fetch('./index.html', { cache: 'reload' });
      await backup(res);
      await res.clone().text();
    } catch (err) {}
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter(k => k.indexOf('khotti-games-') === 0 && k !== CACHE).map(k => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(request);
    if (res && res.ok) {
      cache.put(request, res.clone()).catch(() => {});
      backup(res);
    }
    return res;
  } catch (err) {
    const hit = await cache.match(request, { ignoreSearch: true }) || await cache.match('./index.html', { ignoreSearch: true });
    if (hit) return hit;
    const b = await fromBackup();
    if (b) return b;
    return new Response('الصفحة مش متخزنة على الجهاز ولسه محتاجة نت أول مرة.', {
      status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request, { ignoreSearch: true });
  if (hit) return hit;
  try {
    const res = await fetch(request);
    if (res && res.ok) cache.put(request, res.clone()).catch(() => {});
    return res;
  } catch (err) {
    return new Response('offline', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf(SCOPE) !== 0) return;
  if (request.mode === 'navigate') event.respondWith(networkFirst(request));
  else event.respondWith(cacheFirst(request));
});
