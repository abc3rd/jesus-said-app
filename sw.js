// THRONED service worker: offline shell, network-first daily verse.
// The daily payload is only served from cache when its Eastern date is
// still today, so a new morning never shows yesterday's verse as today's.
const CACHE = 'throned-pwa-v8';
const SHELL = [
  '/',
  '/index.html',
  '/hope-and-humor.html',
  '/styles.css',
  '/app.js',
  '/manifest.json',
  '/icon-192.svg',
  '/icon-512.svg',
  '/api/icon?size=192',
  '/assets/brand/icon-192.png',
  '/assets/brand/icon-512.png',
  '/assets/brand/logo-cream.png',
  '/assets/brand/feathered.jpg'
];

function easternToday() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
}

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.allSettled(SHELL.map((u) => cache.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;

  // Gift endpoint is secret-gated and no-store: never cache it.
  if (url.pathname === '/api/gift') return;

  // Daily verse: network-first, cache only as same-day offline fallback.
  if (url.pathname === '/api/daily') {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const fresh = await fetch(e.request);
        if (fresh.ok && !url.searchParams.get('offset')) {
          cache.put('/api/daily', fresh.clone());
        }
        return fresh;
      } catch (err) {
        const cached = await cache.match('/api/daily');
        if (cached) {
          try {
            const payload = await cached.clone().json();
            if (payload && payload.date === easternToday()) return cached;
          } catch (parseErr) { /* fall through */ }
        }
        return new Response(JSON.stringify({ error: 'offline' }), {
          status: 503,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    })());
    return;
  }

  // Navigations: network-first so deploys show up, shell fallback offline.
  if (e.request.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        return await fetch(e.request);
      } catch (err) {
        const cache = await caches.open(CACHE);
        return (await cache.match(e.request, { ignoreSearch: true }))
          || (await cache.match('/hope-and-humor.html'))
          || (await cache.match('/index.html'))
          || Response.error();
      }
    })());
    return;
  }

  // Static assets: stale-while-revalidate.
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(e.request);
    const network = fetch(e.request).then((resp) => {
      if (resp.ok) cache.put(e.request, resp.clone());
      return resp;
    }).catch(() => cached);
    return cached || network;
  })());
});
