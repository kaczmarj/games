'use strict';
/* Offline first: the menu and every game open from the copy saved on the phone,
   without waiting for the network, because a weak signal is worse than none.
   When there is a connection, new versions download in the background and show
   up the next time a page opens, so updates need no version bump.            */
const CACHE = 'browser-games';
const PATIENCE = 10000;                      // ms to wait for a page that isn't saved yet
const FILES = [
  './', 'manifest.webmanifest',
  'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png',
  // Add each game's page, cover and other files here.
  'feed-the-fat-cat/', 'feed-the-fat-cat/cover.jpg',
  'dress-the-cat/', 'dress-the-cat/cover.jpg',
  'downhill-cats/', 'downhill-cats/cover.jpg',
  'jump-the-cat/', 'jump-the-cat/cover.jpg',
  'cat-doku/', 'cat-doku/cover.jpg',
  'kocia-szkola/', 'kocia-szkola/cover.jpg', 'kocia-szkola/style.css', 'kocia-szkola/cats.js', 'kocia-szkola/game.js',
  'kocia-szkola/content/common.js', 'kocia-szkola/content/rules.js', 'kocia-szkola/content/guides.js', 'kocia-szkola/content/01-rodzaj.js', 'kocia-szkola/content/02-biernik.js',
  'kocia-szkola/content/03-dopelniacz.js', 'kocia-szkola/content/04-miejscownik.js', 'kocia-szkola/content/05-narzednik.js',
  'kocia-szkola/content/06-posiadanie.js', 'kocia-szkola/content/07-przypadki.js', 'kocia-szkola/content/08-liczebniki.js', 'kocia-szkola/content/slang.js', 'kocia-szkola/content/delikatesy.js', 'kocia-szkola/content/miesiace.js',
  'kocia-szkola/content/jedzenie.js', 'kocia-szkola/content/jedzenie-obrazki.js',
  'kocia-szkola/content/medyk-1-wywiad.js', 'kocia-szkola/content/medyk-2-badanie.js',
  'kocia-szkola/content/medyk-3-leczenie.js', 'kocia-szkola/content/medyk-4-pacjent.js',
];

// Each file is saved by itself, so a dropped connection doesn't lose the ones that made it.
async function download(url) {
  // no-cache asks the server, but skips unchanged files. A stalled download has to
  // give up in the end, or it would keep a new version of this worker from starting.
  const res = await fetch(url, { cache: 'no-cache', signal: AbortSignal.timeout(60000) });
  if (res.ok && !res.redirected) await (await caches.open(CACHE)).put(url, res.clone());
  return res;
}
const saved = async url => (await caches.open(CACHE)).match(url);
const full = file => new URL(file, self.registration.scope).href;

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(Promise.all(FILES.map(full).map(async url => {
    const res = await download(url).catch(() => null);
    // Fail if a file is missing, so the browser tries again on the next visit.
    if (!res?.ok && !await saved(url)) throw new Error('Not saved: ' + url);
  })));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request, page = req.mode === 'navigate';
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  const url = new URL(req.url); url.search = url.hash = '';
  const key = url.href.replace(/\/index\.html$/, '/');

  const fresh = download(key);
  e.waitUntil(fresh.catch(() => {}));        // updates the saved copy, even after the page has opened
  // The menu's reload button asks for the real thing: wait for the network, and fail if there is none.
  if (req.cache === 'no-store' && !page) return e.respondWith(fresh);
  // Opening the menu also updates every game, so they are current before you go underground.
  if (page && key === self.registration.scope)
    e.waitUntil(Promise.allSettled(FILES.map(full).filter(f => f !== key).map(download)));

  e.respondWith((async () => {
    const hit = await saved(key);
    if (hit) return hit;
    if (!page) return fresh;
    if (!key.endsWith('/') && await saved(key + '/')) return Response.redirect(key + '/');
    const slow = new Promise(done => setTimeout(done, PATIENCE)).then(notSaved);
    const res = await Promise.race([fresh, slow]).catch(notSaved);
    return res.redirected ? Response.redirect(res.url) : res;          // e.g. a missing trailing slash
  })());
});

// The installed app has no back button on iPhone, so never leave it on a browser error page.
function notSaved() {
  return new Response(`<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>Not saved yet</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>body { margin: 0; padding: 20vh 24px; text-align: center; background: #1f5c58; color: #fff6e3; font: 18px/1.5 ui-rounded, system-ui, sans-serif; }
a { display: inline-block; margin: 8px; padding: 10px 26px; border-radius: 12px; background: #fff6e3; color: #54301c; font-weight: 800; text-decoration: none; }</style>
<h1>This page isn’t saved yet</h1><p>Open it once with a good connection and it will work offline after that.</p>
<a href="">Try again</a><a href="${self.registration.scope}">All games</a></html>`,
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
