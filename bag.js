/* ===== شنطتي — ملفات المستخدم (IndexedDB) ===== */
(function () {
  var DB = null;
  function open() {
    return new Promise(function (res, rej) {
      if (DB) return res(DB);
      var r = indexedDB.open('ynbag', 1);
      r.onupgradeneeded = function () { var d = r.result; if (!d.objectStoreNames.contains('files')) d.createObjectStore('files', { keyPath: 'id' }); };
      r.onsuccess = function () { DB = r.result; res(DB); };
      r.onerror = function () { rej(r.error); };
    });
  }
  function meta() { try { return JSON.parse(localStorage.getItem('v2_bag') || '[]'); } catch (e) { return []; } }
  function saveMeta(l) { localStorage.setItem('v2_bag', JSON.stringify(l.slice(0, 200))); }
  function toast(m) { var t = document.getElementById('toast'); if (t) { t.textContent = m; t.className = 'toast on'; setTimeout(function () { t.className = 'toast'; }, 2200); } }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function size(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + ' ميجا' : Math.max(1, Math.round(b / 1024)) + ' كيلو'; }
  function ic(n, s) {
    var P = { file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>', img: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="M4 17l5-4 4 3 3-2 4 3"/>', trash: '<path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/>', plus: '<path d="M12 5v14M5 12h14"/>' };
    s = s || 18;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + (P[n] || '') + '</svg>';
  }
  window.YN = window.YN || {};
  window.YN.bagList = function () { return meta(); };
  window.YN.bagUpload = function () {
    var inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'application/pdf,image/*'; inp.multiple = true;
    inp.onchange = function () {
      var fs = [].slice.call(inp.files || []); if (!fs.length) return;
      var i = 0;
      (function next() {
        if (i >= fs.length) { toast('اتضاف لشنطتك'); if (window.YN.library) window.YN.library('bag'); return; }
        var f = fs[i++];
        if (f.size > 20 * 1048576) { toast('الملف كبير — الحد ٢٠ ميجا'); return next(); }
        open().then(function (db) {
          var id = 'f' + Date.now() + Math.floor(Math.random() * 999);
          var tx = db.transaction('files', 'readwrite');
          tx.objectStore('files').put({ id: id, blob: f, name: f.name, type: f.type, size: f.size, at: Date.now() });
          tx.oncomplete = function () {
            var l = meta(); l.unshift({ id: id, name: f.name, type: f.type, size: f.size, at: Date.now() }); saveMeta(l); next();
          };
          tx.onerror = function () { toast('مش قادر أحفظ الملف'); next(); };
        }).catch(function () { toast('مش قادر أحفظ الملف'); next(); });
      })();
    };
    inp.click();
  };
  window.YN.bagOpen = function (id) {
    open().then(function (db) {
      var g = db.transaction('files', 'readonly').objectStore('files').get(id);
      g.onsuccess = function () {
        var r = g.result; if (!r) return toast('الملف مش موجود');
        var url = URL.createObjectURL(r.blob);
        if ((r.type || '').indexOf('image') === 0) {
          var d = document.createElement('div');
          d.id = 'bagView'; d.className = 'bag-view';
          d.innerHTML = '<div class="bag-vhead"><b dir="auto">' + esc(r.name) + '</b><button onclick="document.getElementById(\'bagView\').remove()">×</button></div><img src="' + url + '" alt="">';
          document.body.appendChild(d);
        } else { window.open(url, '_blank'); }
      };
    });
  };
  window.YN.bagDelete = function (id) {
    if (!confirm('تمسح الملف من شنطتك؟')) return;
    open().then(function (db) {
      var tx = db.transaction('files', 'readwrite'); tx.objectStore('files').delete(id);
      tx.oncomplete = function () { saveMeta(meta().filter(function (x) { return x.id !== id; })); toast('اتمسح'); if (window.YN.library) window.YN.library('bag'); };
    });
  };
  window.YN.bagBody = function () {
    var l = meta();
    if (!l.length) return '<div class="lib-empty"><div class="lib-eico">' + ic('file', 26) + '</div><b>شنطتك فاضية</b><small>ارفع PDF أو صورة من درسك وهتلاقيها هنا</small><button class="lib-ebtn" onclick="YN.bagUpload()">+ ضيف ملف</button></div>';
    return '<div class="lib-list">' + l.map(function (f) {
      var isImg = (f.type || '').indexOf('image') === 0;
      var d = new Date(f.at), ds = d.getDate() + '/' + (d.getMonth() + 1);
      return '<div class="bag-row"><span class="bag-ico">' + ic(isImg ? 'img' : 'file', 18) + '</span>' +
        '<div class="bag-b" onclick="YN.bagOpen(\'' + f.id + '\')"><b dir="auto">' + esc(f.name) + '</b><small>' + size(f.size) + ' · ' + ds + '</small></div>' +
        '<button class="bag-del" onclick="YN.bagDelete(\'' + f.id + '\')" aria-label="مسح">' + ic('trash', 16) + '</button></div>';
    }).join('') + '</div><button class="lib-add" onclick="YN.bagUpload()">+ ضيف ملف</button>';
  };
})();
