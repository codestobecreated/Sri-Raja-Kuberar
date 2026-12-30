// Minimal service worker: offline cache for core pages (PWA install + push-ready)
// Network-first, bypassing the HTTP cache, so devotees always get the latest pages; the cache is only an offline fallback.
// Bump CACHE whenever you want every visitor's offline copy cleared.
const CACHE = 'rk-v9';
const CORE = ['/', '/poojas', '/track', '/panchangam'];
// Shown only when the server can't be reached and the page isn't cached – never a false "404".
const OFFLINE = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline</title>
<body style="font-family:system-ui,sans-serif;background:#fdf8ef;color:#3e0f0c;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center;padding:24px">
<div><h1 style="margin:.3em 0">You are offline</h1><p>We couldn't reach the server. Please check your connection and try again.</p>
<button onclick="location.reload()" style="margin-top:12px;padding:12px 24px;border:0;border-radius:999px;background:#eeaa2c;font-weight:700;cursor:pointer">Try again</button></div></body>`;
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // Never cache the Django API (signed-in state, bookings) or the page data Next.js loads on a link click (?_rsc=…).
  if (url.pathname.startsWith('/api/') || url.searchParams.has('_rsc')) return;
  // The site's scripts, styles and fonts have their content's hash in the name, so a cached copy is always right.
  if (url.pathname.startsWith('/_next/')) {
    if (url.pathname.startsWith('/_next/static/')) e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })));
    return;
  }
  // A page request can't be copied with extra options, so build a fresh one from its URL. The browser follows a redirect itself:
  // it may lead to the hospital's address, which can't be fetched from here.
  const req = e.request.mode === 'navigate'
    ? new Request(url.href, { cache: 'no-store', credentials: 'same-origin', redirect: 'manual' })
    : new Request(e.request, { cache: 'no-store' });
  e.respondWith(fetch(req).then(r => { if (r.type === 'opaqueredirect') return r; const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: e.request.mode === 'navigate' }).then(r => r || (e.request.mode === 'navigate'
    ? new Response(OFFLINE, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } })
    : Response.error()))));
});
self.addEventListener('push', e => {
  const d = e.data ? e.data.json() : { title: 'Sri Navapasana Raja Murugan', body: 'Live stream starting now' };
  e.waitUntil(self.registration.showNotification(d.title, { body: d.body, icon: '/assets/icon-192.png' }));
});
