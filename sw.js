/* The app opens without a network. With one, the page comes from the server, so everybody gets a new version by opening the app;
   on a slow connection the kept copy opens after 1 s and the new one is there the next time.
   The 3D figures (fig-<version>/) the body reader (pose-<version>/) and the account code (nuvem-<version>/) never change inside a version: once seen they come from the phone,
   and the files of an older version leave when a newer one arrives. */
const seen = new Set(), C = 'aos', ALL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(ALL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
async function guardarFig(c, url) {
  const old = await c.match(url); if (old) return old;
  const r = await fetch(url); if (r.ok) await c.put(url, r.clone()).catch(() => {});
  return r;
}
self.addEventListener('message', e => {
  const p = e.data?.prefetch; if (!p?.base || !Array.isArray(p.ids)) return;
  e.waitUntil((async () => {
    const c = await caches.open('aos-fig'), base = new URL(p.base, self.registration.scope).href, sex = p.sex === 'female' ? 'female' : 'male';
    for (const f of ['leitor.js', 'three.module.js', 'three.core.js', 'asset.js', 'OrbitControls.js', 'paint.js', 'skin.js', 'skins/' + sex + '.jpg']) await guardarFig(c, base + f).catch(() => {});
    for (const id of p.ids) try {
      const r = await guardarFig(c, base + 'clips/' + id + '-' + sex + '.bin'); if (!r?.ok) continue;
      const buf = await r.arrayBuffer(), view = new DataView(buf), start = view.getUint32(4, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, start - 8)));
      const pecas = [head.rig && 'rigs/' + head.rig, head.prop && 'equipment/' + head.prop, head.stationary && 'equipment/' + head.stationary, ...(head.pieces || []).map(x => 'equipment/' + x[0]), ...(head.rigid || []).map(x => 'equipment/' + x)].filter(Boolean);
      for (const peca of pecas) { await guardarFig(c, base + peca + '.json').catch(() => {}); await guardarFig(c, base + peca + '.bin').catch(() => {}) }
    } catch {}
  })());
});
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || !q.url.startsWith(self.registration.scope)) return;
  const dir = /\/(fig|pose|nuvem)-\w+\//.exec(q.url);
  if (dir && q.mode !== 'navigate') return e.respondWith(caches.open('aos-fig').then(async c => {
    const old = await c.match(q); if (old) return old;
    if (!seen.has(dir[0])) { seen.add(dir[0]); c.keys().then(k => k.forEach(x => { if (x.url.includes(`/${dir[1]}-`) && !x.url.includes(dir[0])) c.delete(x) })).catch(() => {}) }
    const r = await fetch(q); if (r.ok) e.waitUntil(c.put(q, r.clone()).catch(() => {})); return r;   // kept while it is used, so the progress shows; a phone without room still shows it
  }));
  const key = q.mode === 'navigate' ? './' : q, kept = caches.open(C).then(c => c.match(key));
  const net = fetch(q).then(async r => { if (r.ok) await (await caches.open(C)).put(key, r.clone()); return r });
  e.waitUntil(net.catch(() => {}));
  e.respondWith((async () => {
    const old = await kept; if (!old) return net;
    return Promise.race([net.then(r => r.ok ? r : old).catch(() => old), new Promise(ok => setTimeout(() => ok(old), 1000))]);
  })());
});
