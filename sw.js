'use strict';
/* Lets the installed app, and every game in it, open without a connection.
   Online, the newest version always wins, so updates need no version bump.
   The saved copy is used when the network fails or takes too long.         */
const CACHE = 'browser-games';
const PATIENCE = 3000;                       // ms to wait for a slow network
const FILES = [
  './', 'manifest.webmanifest',
  'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png',
  // Add each game's page, cover and other files here.
  'feed-the-fat-cat/', 'feed-the-fat-cat/cover.jpg',
  'dress-the-cat/', 'dress-the-cat/cover.jpg',
  'downhill-cats/', 'downhill-cats/cover.jpg',
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request, page = req.mode === 'navigate';
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  const url = new URL(req.url); url.search = url.hash = '';
  const key = url.href.replace(/\/index\.html$/, '/');

  const fresh = fetch(req.url, { cache: 'no-cache' }).then(async res => {
    if (page && res.redirected) return Response.redirect(res.url);   // e.g. a missing trailing slash
    if (res.ok) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  const saved = async () => {
    const c = await caches.open(CACHE), hit = await c.match(key);
    if (hit || !page || key.endsWith('/')) return hit;
    return await c.match(key + '/') && Response.redirect(key + '/');
  };
  const slow = new Promise(done => setTimeout(done, PATIENCE)).then(saved);

  e.waitUntil(fresh.catch(() => {}));        // a slow download still updates the saved copy
  e.respondWith(
    Promise.race([fresh, slow.then(hit => hit || fresh)])
      .catch(async err => { const hit = await saved(); if (hit) return hit; throw err; })
  );
});
