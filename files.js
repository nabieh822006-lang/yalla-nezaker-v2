/* ذاكر معي — أدوات الملفات: دمج، تقسيم/استخراج، ضغط، علامة مائية، صور PDF، باركود */
(function () {
  'use strict';
  var APP = document.getElementById('app'), NAV = document.getElementById('nav');
  var YN = window.YN = window.YN || {};
  var CDN = {
    lib: 'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js',
    js: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js',
    worker: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js'
  };

  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function toast(m) { if (YN.toast) return YN.toast(m); }
  function ad(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  var IC = {
    back: '<path d="M15 5l-7 7 7 7"/>', merge: '<path d="M8 3.5h6l4 4v6"/><path d="M3.5 9.5h6l4 4v7h-10z"/>',
    split: '<path d="M12 3v6M12 15v6"/><circle cx="12" cy="12" r="2.5"/><path d="M5 8.5h4M15 8.5h4M5 17.5h4M15 17.5h4"/>',
    zip: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M12 3.5v3M12 8.5v2M12 12.5v2M12 16.5v1"/>',
    mark: '<path d="M4 19l5-1 9-9-4-4-9 9z"/><path d="M13 5l4 4"/>',
    img: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4.5 17l4.5-4 3.5 3 2.5-2 4 3.5"/>',
    qr: '<rect x="3.5" y="3.5" width="7" height="7"/><rect x="13.5" y="3.5" width="7" height="7"/><rect x="3.5" y="13.5" width="7" height="7"/><path d="M13.5 13.5h3v3h-3zM19 17h1.5v3.5H17"/>'
  };
  function ic(n, s, w) { s = s || 20; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }

  /* ---------- تحميل المكتبات ---------- */
  var loaded = {};
  function loadLib(which) {
    return new Promise(function (res, rej) {
      if (which === 'lib' && window.PDFLib) return res(window.PDFLib);
      if (which === 'js' && window.pdfjsLib) return res(window.pdfjsLib);
      if (loaded[which]) return loaded[which].then(function () { res(which === 'lib' ? window.PDFLib : window.pdfjsLib); }).catch(rej);
      loaded[which] = new Promise(function (r2, j2) {
        var s = document.createElement('script');
        s.src = which === 'lib' ? CDN.lib : CDN.js;
        s.onload = function () {
          if (which === 'js' && window.pdfjsLib) window.pdfjsLib.GlobalWorkerOptions.workerSrc = CDN.worker;
          r2();
        };
        s.onerror = function () { j2(new Error('cdn')); };
        document.head.appendChild(s);
      });
      loaded[which].then(function () { res(which === 'lib' ? window.PDFLib : window.pdfjsLib); }).catch(rej);
    });
  }
  function download(bytes, name, type) {
    var blob = new Blob([bytes], { type: type || 'application/pdf' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 4000);
  }
  function readFile(f) {
    return new Promise(function (res, rej) {
      var r = new FileReader();
      r.onload = function () { res(new Uint8Array(r.result)); };
      r.onerror = rej;
      r.readAsArrayBuffer(f);
    });
  }
  function fmtSize(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + ' م.ب' : Math.max(1, Math.round(b / 1024)) + ' ك.ب'; }

  /* ---------- واجهة عامة ---------- */
  var TITLES = {
    merge: ['دمج ملفات PDF', 'اختار ملفين أو أكتر وهنجمعهم في ملف واحد بالترتيب.'],
    split: ['تقسيم واستخراج صفحات', 'حدد أرقام الصفحات اللي عايزها في ملف جديد.'],
    zip: ['ضغط PDF', 'بنعيد بناء الملف بجودة أقل شوية عشان الحجم يصغر.'],
    mark: ['علامة مائية', 'اكتب النص اللي يظهر على كل صفحة.'],
    img: ['صور لـ PDF', 'اختار صور وهنعمل منها ملف PDF صفحة لكل صورة.'],
    qr: ['قارئ الباركود', 'اقرا كود QR أو باركود بكاميرا التابلت أو الموبايل.']
  };
  function shell(id, body) {
    var t = TITLES[id] || ['أدوات الملفات', ''];
    return '<div class="tl-hdr"><button class="tl-back" onclick="YN.tools()">' + ic('back', 17) + '</button><b>' + t[0] + '</b><span style="width:34px"></span></div>' +
      '<div class="tlw-wrap"><p class="tlw-sub">' + t[1] + '</p>' + body + '</div>';
  }

  function open(id) {
    YN.go(function () {
      var h = '';
      if (id === 'merge') h = shell(id, '<label class="fx-drop" for="fxMerge">' + ic('merge', 26) + '<b>اختار ملفات PDF</b><small>تقدر تختار أكتر من ملف</small></label>' +
        '<input id="fxMerge" type="file" accept="application/pdf" multiple style="display:none" onchange="YN.fxMerge(this)">' +
        '<div id="fxOut"></div>');
      if (id === 'split') h = shell(id, '<label class="fx-drop" for="fxSplit">' + ic('split', 26) + '<b>اختار ملف PDF</b><small>وبعدها حدد الصفحات</small></label>' +
        '<input id="fxSplit" type="file" accept="application/pdf" style="display:none" onchange="YN.fxSplitPick(this)">' +
        '<div id="fxSplitBox"></div><div id="fxOut"></div>');
      if (id === 'zip') h = shell(id, '<label class="fx-drop" for="fxZip">' + ic('zip', 26) + '<b>اختار ملف PDF</b><small>هنضغطه على قد ما نقدر</small></label>' +
        '<input id="fxZip" type="file" accept="application/pdf" style="display:none" onchange="YN.fxZip(this)">' +
        '<div id="fxOut"></div>');
      if (id === 'mark') h = shell(id, '<label class="fx-drop" for="fxMark">' + ic('mark', 26) + '<b>اختار ملف PDF</b><small>وبعدها اكتب العلامة</small></label>' +
        '<input id="fxMark" type="file" accept="application/pdf" style="display:none" onchange="YN.fxMarkPick(this)">' +
        '<div id="fxMarkBox"></div><div id="fxOut"></div>');
      if (id === 'img') h = shell(id, '<label class="fx-drop" for="fxImg">' + ic('img', 26) + '<b>اختار صور</b><small>JPG أو PNG</small></label>' +
        '<input id="fxImg" type="file" accept="image/*" multiple style="display:none" onchange="YN.fxImg(this)">' +
        '<div id="fxOut"></div>');
      if (id === 'qr') h = shell(id, '<div class="fx-qr"><video id="fxVid" playsinline muted></video><div class="fx-qrbox" id="fxQrRes">لسه مفيش قراءة</div></div>' +
        '<button class="fx-main" onclick="YN.fxQr()">شغّل الكاميرا</button>' +
        '<label class="fx-ghost" for="fxQrFile">من صورة</label><input id="fxQrFile" type="file" accept="image/*" style="display:none" onchange="YN.fxQrFile(this)">' +
        '<div id="fxOut"></div>');
      APP.innerHTML = h;
      if (NAV) NAV.style.display = 'none';
      window.scrollTo(0, 0);
    });
  }

  /* ---------- دمج ---------- */
  YN.fxMerge = function (inp) {
    var files = Array.prototype.slice.call(inp.files || []);
    if (files.length < 2) { toast('اختار ملفين على الأقل'); return; }
    var out = document.getElementById('fxOut');
    out.innerHTML = '<div class="fx-load">بيدمج ' + ad(files.length) + ' ملفات…</div>';
    loadLib('lib').then(function (PL) {
      return PL.PDFDocument.create().then(function (doc) {
      var chain = Promise.resolve();
      files.forEach(function (f) {
        chain = chain.then(function () {
          return readFile(f).then(function (bytes) { return PL.PDFDocument.load(bytes); }).then(function (src) {
            return doc.copyPages(src, src.getPageIndices()).then(function (pages) {
              pages.forEach(function (p) { doc.addPage(p); });
            });
          });
        });
      });
      return chain.then(function () { return doc.save(); });
      });
    }).then(function (bytes) {
      download(bytes, 'مدمج-ذاكر-معي.pdf');
      out.innerHTML = '<div class="fx-ok">تم الدمج: ' + (files.length === 2 ? 'ملفين' : ad(files.length) + ' ملفات') + ' في ملف واحد (' + fmtSize(bytes.length) + '). التحميل بدأ.</div>';
    }).catch(function () { out.innerHTML = '<div class="fx-err">مش قادر أدمج الملفات. تأكد إنها PDF سليمة وإن فيه نت.</div>'; });
  };

  /* ---------- تقسيم ---------- */
  YN.fxSplitPick = function (inp) {
    var f = inp.files && inp.files[0]; if (!f) return;
    YN.__splitFile = f;
    loadLib('lib').then(function (PL) { return readFile(f).then(function (b) { return PL.PDFDocument.load(b); }); }).then(function (doc) {
      var n = doc.getPageCount();
      document.getElementById('fxSplitBox').innerHTML = '<div class="fx-card"><b>الملف فيه ' + ad(n) + ' صفحة</b>' +
        '<div class="fx-field"><label>الصفحات المطلوبة</label><input id="fxRange" placeholder="مثال: 1-3,5"></div>' +
        '<button class="fx-main" onclick="YN.fxSplitDo()">اعمل ملف جديد</button></div>';
    }).catch(function () { toast('الملف مش مقروء'); });
  };
  YN.fxSplitDo = function () {
    var f = YN.__splitFile; if (!f) return;
    var val = (document.getElementById('fxRange').value || '').trim();
    var out = document.getElementById('fxOut');
    loadLib('lib').then(function (PL) {
      return readFile(f).then(function (b) { return PL.PDFDocument.load(b); }).then(function (src) {
        var n = src.getPageCount(), idx = [];
        val.split(',').forEach(function (part) {
          part = part.trim(); if (!part) return;
          var m = part.match(/^(\d+)\s*-\s*(\d+)$/);
          if (m) { for (var i = +m[1]; i <= +m[2]; i++) if (i >= 1 && i <= n) idx.push(i - 1); }
          else if (/^\d+$/.test(part) && +part >= 1 && +part <= n) idx.push(+part - 1);
        });
        idx = idx.filter(function (v, i2, a) { return a.indexOf(v) === i2; });
        if (!idx.length) throw new Error('range');
        return PL.PDFDocument.create().then(function (doc) {
          return doc.copyPages(src, idx).then(function (pages) { pages.forEach(function (p) { doc.addPage(p); }); return doc.save(); });
        });
      });
    }).then(function (bytes) {
      download(bytes, 'صفحات-مختارة.pdf');
      out.innerHTML = '<div class="fx-ok">تم إنشاء الملف (' + fmtSize(bytes.length) + ') والتحميل بدأ.</div>';
    }).catch(function () { out.innerHTML = '<div class="fx-err">اكتب نطاق صفحات صح، مثال: 1-3,5</div>'; });
  };

  /* ---------- ضغط ---------- */
  YN.fxZip = function (inp) {
    var f = inp.files && inp.files[0]; if (!f) return;
    var out = document.getElementById('fxOut');
    out.innerHTML = '<div class="fx-load">بيضغط الملف… يتيمه شوية.</div>';
    var original = f.size;
    Promise.all([loadLib('js'), loadLib('lib')]).then(function (libs) {
      var pdfjs = libs[0], PL = libs[1];
      return readFile(f).then(function (bytes) {
        return pdfjs.getDocument({ data: bytes }).promise.then(function (pdf) {
          return PL.PDFDocument.create().then(function (doc) {
          var chain = Promise.resolve();
          var seq = [];
          for (var p = 1; p <= pdf.numPages; p++) seq.push(p);
          seq.forEach(function (p) {
            chain = chain.then(function () {
              return pdf.getPage(p).then(function (page) {
                var vp = page.getViewport({ scale: 1.4 });
                var cv = document.createElement('canvas');
                cv.width = vp.width; cv.height = vp.height;
                return page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise.then(function () {
                  var jpg = cv.toDataURL('image/jpeg', 0.62);
                  return doc.embedJpg(jpg).then(function (img) {
                    var pg = doc.addPage([vp.width, vp.height]);
                    pg.drawImage(img, { x: 0, y: 0, width: vp.width, height: vp.height });
                  });
                });
              });
            });
          });
          return chain.then(function () { return doc.save(); });
          });
        });
      });
    }).then(function (bytes) {
      var less = original - bytes.length;
      download(bytes, 'مضغوط-ذاكر-معي.pdf');
      out.innerHTML = '<div class="fx-ok">قبل: ' + fmtSize(original) + ' · بعد: ' + fmtSize(bytes.length) +
        (less > 0 ? ' · وفّرت ' + Math.round(less / original * 100) + '٪' : ' · الملف أصغر أصلاً من كده') + '. التحميل بدأ.</div>';
    }).catch(function () { out.innerHTML = '<div class="fx-err">مش قادر أضغط الملف ده (ممكن يكون محمي أو مش PDF سليم).</div>'; });
  };

  /* ---------- علامة مائية ---------- */
  YN.fxMarkPick = function (inp) {
    var f = inp.files && inp.files[0]; if (!f) return;
    YN.__markFile = f;
    document.getElementById('fxMarkBox').innerHTML = '<div class="fx-card"><div class="fx-field"><label>نص العلامة</label>' +
      '<input id="fxMarkTxt" value="ذاكر معي" placeholder="نص العلامة"></div>' +
      '<button class="fx-main" onclick="YN.fxMarkDo()">حط العلامة</button></div>';
  };
  YN.fxMarkDo = function () {
    var f = YN.__markFile; if (!f) return;
    var txt = (document.getElementById('fxMarkTxt').value || 'ذاكر معي').trim();
    var out = document.getElementById('fxOut');
    out.innerHTML = '<div class="fx-load">بيحط العلامة…</div>';
    // نرسم النص على كانفس عشان العربي يظهر صح
    var cv = document.createElement('canvas');
    cv.width = 900; cv.height = 200;
    var ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.font = 'bold 90px system-ui, "Segoe UI", Tahoma, sans-serif';
    ctx.fillStyle = 'rgba(15,110,86,0.55)';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(txt, cv.width / 2, cv.height / 2);
    var png = cv.toDataURL('image/png');
    loadLib('lib').then(function (PL) {
      return readFile(f).then(function (b) { return PL.PDFDocument.load(b); }).then(function (doc) {
        return doc.embedPng(png).then(function (img) {
          doc.getPages().forEach(function (page) {
            var w = page.getWidth(), h = page.getHeight();
            var iw = w * 0.6, ih = iw * (cv.height / cv.width);
            page.drawImage(img, { x: (w - iw) / 2, y: (h - ih) / 2, width: iw, height: ih, opacity: 0.55, rotate: PL.degrees(25) });
          });
          return doc.save();
        });
      });
    }).then(function (bytes) {
      download(bytes, 'عليه-علامة.pdf');
      out.innerHTML = '<div class="fx-ok">تمت العلامة على كل الصفحات (' + fmtSize(bytes.length) + '). التحميل بدأ.</div>';
    }).catch(function () { out.innerHTML = '<div class="fx-err">مش قادر أعدّل الملف ده.</div>'; });
  };

  /* ---------- صور لـ PDF ---------- */
  YN.fxImg = function (inp) {
    var files = Array.prototype.slice.call(inp.files || []);
    if (!files.length) return;
    var out = document.getElementById('fxOut');
    out.innerHTML = '<div class="fx-load">بيجمع ' + ad(files.length) + ' صورة…</div>';
    loadLib('lib').then(function (PL) {
      return PL.PDFDocument.create().then(function (doc) {
      var chain = Promise.resolve();
      files.forEach(function (f) {
        chain = chain.then(function () {
          return readFile(f).then(function (bytes) {
            var isPng = /png$/i.test(f.type);
            var emb = isPng ? doc.embedPng(bytes) : doc.embedJpg(bytes);
            return emb.then(function (img) {
              var pw = 595.28, ph = 841.89;
              var scale = Math.min(pw / img.width, ph / img.height);
              var w = img.width * scale, h = img.height * scale;
              var page = doc.addPage([pw, ph]);
              page.drawImage(img, { x: (pw - w) / 2, y: (ph - h) / 2, width: w, height: h });
            });
          });
        });
      });
      return chain.then(function () { return doc.save(); });
      });
    }).then(function (bytes) {
      download(bytes, 'صور-في-PDF.pdf');
      out.innerHTML = '<div class="fx-ok">تم إنشاء الملف من ' + ad(files.length) + ' صورة (' + fmtSize(bytes.length) + '). التحميل بدأ.</div>';
    }).catch(function () { out.innerHTML = '<div class="fx-err">مش قادر أقرا الصور دي (استخدم JPG أو PNG).</div>'; });
  };

  /* ---------- باركود ---------- */
  YN.fxQr = function () {
    var res = document.getElementById('fxQrRes');
    if (!('BarcodeDetector' in window)) {
      res.textContent = 'المتصفح ده مش بيدعم قراءة الباركود من الكاميرا. جرّب من صورة تحت أو استخدم كروم على أندرويد.';
      return;
    }
    var det = new window.BarcodeDetector();
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then(function (stream) {
      var v = document.getElementById('fxVid');
      v.srcObject = stream; v.play();
      YN.__qrStop = function () { stream.getTracks().forEach(function (t) { t.stop(); }); };
      res.textContent = 'وجّه الكاميرا ناحية الكود…';
      var tick = setInterval(function () {
        det.detect(v).then(function (codes) {
          if (codes && codes.length) {
            res.innerHTML = '<b>النتيجة:</b> <span dir="ltr">' + esc(codes[0].rawValue) + '</span>';
            clearInterval(tick); if (YN.__qrStop) YN.__qrStop();
          }
        }).catch(function () { });
      }, 700);
    }).catch(function () { res.textContent = 'محتاج إذن الكاميرا عشان تقرا الكود.'; });
  };
  YN.fxQrFile = function (inp) {
    var f = inp.files && inp.files[0]; if (!f) return;
    var res = document.getElementById('fxQrRes');
    if (!('BarcodeDetector' in window)) { res.textContent = 'المتصفح ده مش بيدعم قراءة الباركود من صورة.'; return; }
    var img = new Image();
    img.onload = function () {
      new window.BarcodeDetector().detect(img).then(function (codes) {
        res.innerHTML = codes && codes.length ? '<b>النتيجة:</b> <span dir="ltr">' + esc(codes[0].rawValue) + '</span>' : 'مفيش كود واضح في الصورة.';
      }).catch(function () { res.textContent = 'مش قادر أقرا الصورة.'; });
    };
    img.src = URL.createObjectURL(f);
  };

  YN.fxOpen = open;
  YN.filesHub = function () {
    YN.go(function () {
      var items = [['merge', 'دمج PDF', 'اجمع ملفات في ملف واحد'], ['split', 'تقسيم واستخراج', 'اختار صفحات معينة'], ['zip', 'ضغط PDF', 'صغّر حجم الملف'],
      ['mark', 'علامة مائية', 'نص على كل صفحة'], ['img', 'صور لـ PDF', 'من صور لمستند'], ['qr', 'قارئ الباركود', 'كاميرا أو صورة']];
      var h = '<div class="tl-hdr"><button class="tl-back" onclick="YN.tools()">' + ic('back', 17) + '</button><b>أدوات الملفات</b><span style="width:34px"></span></div>';
      h += '<div class="tlw-wrap"><p class="tlw-sub">كل الأدوات بتشتغل على جهازك، مفيش ملف بيطلع على سيرفر.</p><div class="tlw-grid">' + items.map(function (x) {
        return '<button class="tlw-card" onclick="YN.fxOpen(\'' + x[0] + '\')"><span class="tlw-i" style="background:#CF3A4E1A;color:#CF3A4E">' + ic(x[0] === 'qr' ? 'qr' : x[0], 20) + '</span>' +
          '<b>' + x[1] + '</b><small>' + x[2] + '</small></button>';
      }).join('') + '</div></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };
})();
