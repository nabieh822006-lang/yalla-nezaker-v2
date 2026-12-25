/* ذاكر معي — offline shell */
var C = 'yn-v2-7';
var SHELL = ['./', 'index.html', 'app.css', 'curriculum.js', 'videos.js', 'follow.js', 'app.js', 'strings.js', 'card.js', 'lesson2.js','games.js','home2.js', 'library.js', 'bag.js', 'tools.js', 'faheem.js', 'rooms.js', 'manifest.webmanifest',
  'vendor/pdfjs/pdf.min.js', 'vendor/pdfjs/pdf.worker.min.js', 'vendor/firebase/firebase-app-compat.js', 'vendor/firebase/firebase-auth-compat.js', 'fonts/sans-arabic.woff2', 'fonts/sans-latin.woff2'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(C).then(function (c) { return c.addAll(SHELL).catch(function () {}); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== C; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = e.request.url;
  if (e.request.method !== 'GET' || u.indexOf('workers.dev') >= 0) return;
  e.respondWith(caches.match(e.request).then(function (r) {
    return r || fetch(e.request).then(function (res) {
      var cp = res.clone();
      caches.open(C).then(function (c) { c.put(e.request, cp); });
      return res;
    }).catch(function () { return caches.match('index.html'); });
  }));
});
