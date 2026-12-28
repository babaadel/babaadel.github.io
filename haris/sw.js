// يجعل «الحارس» يفتح دون إنترنت. الشبكة أولًا، فإن غابت فالنسخة المحفوظة.
var CACHE = 'haris-v3';
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(['./', './index.html', './watch.html', './peerjs.min.js']); }));
  self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  // نحذف نسخ هذا التطبيق القديمة فقط، لأن مشاريعك الأخرى على نفس النطاق
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.map(function (k) {
      if (k.indexOf('haris-') === 0 && k !== CACHE) return caches.delete(k);
    }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || /\.(apk|zip|txt)(\?|$)/.test(e.request.url) || e.request.url.indexOf(self.registration.scope) !== 0) return;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var copy = r.clone(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.put(e.request, copy); })); }
    return r;
  }).catch(function () {
    return caches.open(CACHE).then(function (c) {
      return c.match(e.request, { ignoreSearch: true }).then(function (r) {
        return r || (e.request.mode === 'navigate' ? c.match('./index.html') : Response.error());
      });
    });
  }));
});
