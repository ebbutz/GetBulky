var CACHE = 'gymlog-v37';
// main and /staging/ share one origin, so each only clears its own caches.
var STG = self.location.pathname.indexOf('/staging/') > -1;
if (STG) CACHE += '-staging';
var FILES = ['./', 'index.html', 'manifest.webmanifest'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); })); }));
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE && (k.indexOf('-staging') > -1) === STG; }).map(function (k) { return caches.delete(k); }));
  }));
});

// Network first (so updates show up right away); every good response is also
// stored, so the latest version you opened is what works offline.
// no-cache: GitHub Pages lets browsers keep files 10 min; always revalidate.
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(function (res) {
    if (res && res.ok && new URL(e.request.url).origin === self.location.origin) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
    }
    return res;
  }).catch(function () { return caches.match(e.request); }));
});
