/* The app opens without a network. With one, the page comes from the server, so everybody gets a new version by opening the app;
   on a slow connection the kept copy opens after 2.5 s and the new one is there the next time.
   The 3D figures (fig-<version>/) never change inside a version: once seen they come from the phone. */
const C = 'aos', ALL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(ALL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || !q.url.startsWith(self.registration.scope)) return;
  if (/\/fig-\w+\//.test(q.url) && q.mode !== 'navigate') return e.respondWith(caches.open('aos-fig').then(async c => {
    const old = await c.match(q); if (old) return old;
    const r = await fetch(q); if (r.ok) await c.put(q, r.clone()).catch(() => {}); return r;   // a phone without room still shows it
  }));
  const key = q.mode === 'navigate' ? './' : q, kept = caches.open(C).then(c => c.match(key));
  const net = fetch(q).then(async r => { if (r.ok) await (await caches.open(C)).put(key, r.clone()); return r });
  e.waitUntil(net.catch(() => {}));
  e.respondWith((async () => {
    const old = await kept; if (!old) return net;
    return Promise.race([net.then(r => r.ok ? r : old).catch(() => old), new Promise(ok => setTimeout(() => ok(old), 2500))]);
  })());
});
