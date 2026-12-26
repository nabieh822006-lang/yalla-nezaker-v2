/* ذاكر معي — offline shell (نسخة ٨)
   قواعد ثابتة:
   1) رقم الكاش بيتغير مع كل build، والقديم بيتمسح.
   2) الـ HTML بيتجيب من الشبكة الأول (عشان أي تحديث يبان فورًا)، والكاش احتياطي.
   3) لو الشبكة فشلت في ملف JS/CSS بنرجّع خطأ شبكة — عمرنا ما نرجّع HTML مكان سكريبت.
   4) فشل أي ملف في التحميل المبدئي مش بيمنع باقي الملفات. */
var C = 'yn-v2-53';
var SHELL = ['./', 'index.html', 'app.css', 'curriculum.js', 'videos.js', 'follow.js', 'app.js', 'strings.js', 'card.js', 'lesson2.js', 'games.js', 'home2.js', 'library.js', 'bag.js', 'tools.js', 'faheem.js', 'rooms.js', 'manifest.webmanifest',
  'vendor/pdfjs/pdf.min.js', 'vendor/pdfjs/pdf.worker.min.js', 'vendor/pdf-lib.min.js','rev.js','comp.js','lang.js','lab.js','conv.js','deep.js', 'vendor/firebase/f8app.js', 'vendor/firebase/f8auth.js', 'vendor/firebase/f8store.js', 'cloud2.js', 'features.js', 'i18n.js', 'fonts/sans-arabic.woff2', 'fonts/sans-latin.woff2'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(C).then(function (c) {
    return Promise.all(SHELL.map(function (u) {
      return fetch(u, { cache: 'reload' }).then(function (r) {
        if (r && r.ok) return c.put(u, r);
      }).catch(function () { });
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== C; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('message', function (e) {
  if (e && e.data === 'skip') self.skipWaiting();
});

function isNav(req) {
  return req.mode === 'navigate' || (req.method === 'GET' && req.headers.get('accept') && req.headers.get('accept').indexOf('text/html') >= 0);
}

self.addEventListener('fetch', function (e) {
  var req = e.request, u = req.url;
  if (req.method !== 'GET') return;
  if (u.indexOf('workers.dev') >= 0) return;
  if (u.indexOf('http') !== 0) return;
  var same = u.indexOf(self.location.origin) === 0;

  /* صفحات: الشبكة الأول، والكاش احتياطي */
  if (isNav(req)) {
    e.respondWith(fetch(req).then(function (r) {
      if (r && r.ok && same) { var cp = r.clone(); caches.open(C).then(function (c) { c.put('index.html', cp); }); }
      return r;
    }).catch(function () {
      return caches.match('index.html', { ignoreSearch: true }).then(function (r) { return r || caches.match('./'); });
    }));
    return;
  }

  /* ملفات: كاش الأول (بدون النظر للـ ?v=) وبعدين الشبكة */
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) {
    if (hit) {
      fetch(req).then(function (r) {
        if (r && r.ok && same) { var cp = r.clone(); caches.open(C).then(function (c) { c.put(req, cp); }); }
      }).catch(function () { });
      return hit;
    }
    return fetch(req).then(function (r) {
      if (r && r.ok && same) { var cp = r.clone(); caches.open(C).then(function (c) { c.put(req, cp); }); }
      return r;
    }).catch(function () {
      /* ممنوع نرجّع HTML مكان سكريبت أو CSS */
      return new Response('', { status: 504, statusText: 'offline' });
    });
  }));
});
