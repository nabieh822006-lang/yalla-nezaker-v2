/* ذاكر معي — صفحة الدرس: ٧ محطات + بنوك الدرس + الخريطة الذهنية */
(function () {
  'use strict';
  var APP = document.getElementById('app'), NAV = document.getElementById('nav');
  var YN = window.YN = window.YN || {};
  var ORIG = YN.lesson;

  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function ad(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function toast(m) { if (YN.toast) return YN.toast(m); }
  function L(i, j, k) { try { return window.S[i].u[j].l[k]; } catch (e) { return null; } }

  var IC = {
    bulb: '<path d="M9 17.5h6M10 21h4"/><path d="M12 3.5a6 6 0 0 0-3.5 10.8V16h7v-1.7A6 6 0 0 0 12 3.5z"/>',
    note: '<path d="M6 3.5h9l4 4v13H6z"/><path d="M15 3.5V8h4"/><path d="M9 12h6M9 15.5h4"/>',
    map: '<circle cx="12" cy="5.5" r="2.5"/><circle cx="5.5" cy="17" r="2.5"/><circle cx="18.5" cy="17" r="2.5"/><path d="M12 8v4M12 12L6.5 15M12 12l5.5 3"/>',
    tag: '<path d="M11 3.5H4v7l9.5 9.5 7-7z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
    scale: '<path d="M12 4v16M6 8h12M6 8l-2.5 6h5zM18 8l-2.5 6h5z"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v6M12 7.8h.01"/>',
    exam: '<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8.5 8.5h7M8.5 12.5h7M8.5 16.5h4"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    check: '<path d="M4.5 12.5l5 5L20 6.5"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>'
  };
  function ic(n, s, w) { s = s || 20; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }

  function paras(html) {
    var d = document.createElement('div');
    d.innerHTML = String(html || '').replace(/<br\s*\/?>/gi, '\n');
    var out = [];
    d.textContent.split(/\n+/).forEach(function (p) { p = p.replace(/\s+/g, ' ').trim(); if (p.length > 1) out.push(p); });
    return out;
  }
  function sents(t) { return String(t || '').split(/(?<=[.!؟؛:])\s+/).map(function (x) { return x.trim(); }).filter(function (x) { return x.length > 6; }); }
  var DEF = /(هي |هو |تعريف|يعني|بمعنى|قاعدة|قانون|ملاحظة|مهم|لازم|أساس|يتكون|تتكون|بتتكون|تسمى|يسمى)/;
  var CMP = /(أما|بينما|بين |الفرق|مقابل|على عكس|في حين|عن )/;

  function bsumText(i, j, k) {
    try {
      var v = (window.BSUM || {})[i + '-' + j + '-' + k];
      if (!v) return '';
      var d = document.createElement('div');
      d.innerHTML = String(v).replace(/<br\s*\/?>/gi, '\n');
      return (d.textContent || '').replace(/\s+/g, ' ').trim().replace(/^[^\u0600-\u06FF]{0,6}/, '').replace(/^الملخص\s*[:：]\s*/, '');
    } catch (e) { return ''; }
  }
  function allSents(i, j, k) {
    var out = sents(bsumText(i, j, k));
    paras((L(i, j, k) || [])[1]).forEach(function (p) { sents(p).forEach(function (s) { if (s.length > 10) out.push(s); }); });
    var seen = {};
    return out.filter(function (x) { if (seen[x]) return false; seen[x] = 1; return true; });
  }



  /* ---------- تنسيق النص: عزل المعادلات ---------- */
  var EQSRC = '([A-Za-z0-9\u03C0\u03B8\u00B0\u00B2\u00B3\/\^_.]{1,10}\\s*=\\s*[A-Za-z0-9\u03C0\u03B8\u00B0\u00B2\u00B3\/\^_.]{1,10})';
  var TOK = /([A-Za-z0-9\u03C0\u03B8\u00B0\u00B2\u00B3+\-\u2212=<>()\/\^_.\[\]{}]{2,24})/g;
  function fmtPlain(s) {
    return esc(s).replace(TOK, function (w) {
      if (!/[0-9=+\-\/^()]/.test(w)) return w;
      return '<bdi dir="ltr">' + w + '</bdi>';
    });
  }
  function fmt(t) {
    var raw = String(t || ''), out = [], last = 0, re = new RegExp(EQSRC, 'g'), m;
    while ((m = re.exec(raw)) !== null) {
      out.push(fmtPlain(raw.slice(last, m.index)));
      out.push('<bdi dir="ltr">' + esc(m[1]) + '</bdi>');
      last = m.index + m[1].length;
    }
    out.push(fmtPlain(raw.slice(last)));
    return out.join('');
  }
  function uniqRows(list) {
    var seen = {};
    return list.filter(function (x) {
      var k = String(x).replace(/[^\u0600-\u06FFA-Za-z0-9]/g, '').slice(0, 45);
      if (!k || seen[k]) return false;
      seen[k] = 1; return true;
    });
  }
  /* ---------- ملخص AI كاش للبنوك ---------- */
  var AI_URL = 'https://yalla-nezaker-ai.yousefsayed1422011.workers.dev';
  var AI_INSTR = 'رجّع كل المحتوى بالعربية الفصحى المبسطة. أي مصطلح إنجليزي اكتبه عربي وبين قوسين إنجليزي لو لازم. اجعل النقاط جمل قصيرة واضحة.\n\n';
  function aiKey(i, j, k) { return 'v2_ai_' + i + '-' + j + '-' + k; }
  function aiCache(i, j, k) { return JS(aiKey(i, j, k), null); }
  function aiFetch(i, j, k, cb) {
    var c = aiCache(i, j, k);
    if (c) return cb(c);
    var l = L(i, j, k); if (!l) return cb(null);
    var txt = (AI_INSTR + l[0] + '\n' + paras(l[1]).join('\n')).slice(0, 7000);
    var x = new XMLHttpRequest();
    x.open('POST', AI_URL, true);
    x.setRequestHeader('Content-Type', 'application/json');
    x.timeout = 40000;
    x.onload = function () {
      try {
        var r = JSON.parse(x.responseText), sm = r && r.data && r.data.summary;
        if (r.ok && sm && sm.points && sm.points.length) { LS(aiKey(i, j, k), JSON.stringify(sm.points)); return cb(sm.points); }
      } catch (e) { }
      cb(null);
    };
    x.onerror = x.ontimeout = function () { cb(null); };
    x.send(JSON.stringify({ text: txt }));
  }

  /* ---------- تقدم المحطات ---------- */
  var STATIONS = [
    { id: 'fahm', t: 'فهمي الدرس', d: 'بالأسئلة اللي بتريحك', ic: 'bulb', c: '#F2B544', fn: function (i, j, k) { return 'YN.lsDo(\'full\',' + i + ',' + j + ',' + k + ')'; } },
    { id: 'mol', t: 'ملخصي', d: 'ملزمة فاحص', ic: 'note', c: '#0F6E56', fn: function (i, j, k) { return 'YN.lsSummary(' + i + ',' + j + ',' + k + ')'; } },
    { id: 'map', t: 'الخريطة الذهنية', d: 'الدرس في خريطة', ic: 'map', c: '#7B3FE4', fn: function (i, j, k) { return 'YN.ls3Mind(' + i + ',' + j + ',' + k + ')'; } },
    { id: 'def', t: 'بنك التعريفات', d: 'كل مصطلح بتعريفه', ic: 'tag', c: '#2D8C9E', fn: function (i, j, k) { return 'YN.ls3Bank(\'def\',' + i + ',' + j + ',' + k + ')'; } },
    { id: 'cmp', t: 'بنك المقارنات', d: 'الفروق في جدول', ic: 'scale', c: '#B4552D', fn: function (i, j, k) { return 'YN.ls3Bank(\'cmp\',' + i + ',' + j + ',' + k + ')'; } },
    { id: 'info', t: 'بنك المعلومات', d: 'كل معلومة في سطر', ic: 'info', c: '#CF3A4E', fn: function (i, j, k) { return 'YN.ls3Bank(\'info\',' + i + ',' + j + ',' + k + ')'; } },
    { id: 'quiz', t: 'اختبرني', d: 'أسئلة على الدرس', ic: 'exam', c: '#4B5BD6', fn: function (i, j, k) { return 'YN.lsDo(\'quiz\',' + i + ',' + j + ',' + k + ')'; } }
  ];
  function stKey(i, j, k) { return 'v2_st3_' + i + '-' + j + '-' + k; }
  function done(i, j, k) { return JS(stKey(i, j, k), {}); }
  function mark(i, j, k, id) { var d = done(i, j, k); d[id] = 1; LS(stKey(i, j, k), JSON.stringify(d)); }

  function ring(pct, size, label) {
    size = size || 52;
    return '<span class="ls3-ring" style="--p:' + pct + ';width:' + size + 'px;height:' + size + 'px"><b>' + (label || ad(pct) + '٪') + '</b></span>';
  }

  /* ---------- الصفحة ---------- */
  function page(i, j, k) {
    var l = L(i, j, k);
    if (!l) return ORIG ? ORIG(i, j, k) : null;
    var s = window.S[i], d = done(i, j, k);
    var n = STATIONS.filter(function (x) { return d[x.id]; }).length;
    var pct = Math.round(n / 7 * 100);
    var h = '<div class="ls-page">';
    h += '<div class="ls-top"><button class="ls-back" onclick="YN.go(function(){YN.subject(' + i + ')})">' + ic('back', 18) + '</button>' +
      '<div class="ls-tt"><b dir="auto">' + esc(l[0]) + '</b><small dir="auto">' + esc(s.ar || s.n) + '</small></div>' +
      '<span style="width:38px"></span></div>';

    /* كارت التقدم */
    h += '<div class="ls3-prog"><div class="ls3-prog-l"><b>رحلتك في الدرس</b>' +
      '<small>' + ad(n) + ' من ٧ محطات</small>' +
      '<p>' + (n === 7 ? 'خلصت كل المحطات، تمام!' : 'كمّل الرحلة لحد ما تختبرها') + '</p></div>' +
      ring(pct, 62, ad(n) + '/' + ad(7)) + '</div>';

    /* شبكة المحطات */
    h += '<div class="ls3-sec"><b>محطات الدرس</b><small>كل محطة بتتحسب لما تفتحها</small></div>';
    h += '<div class="ls3-grid">' + STATIONS.map(function (x) {
      var on = !!d[x.id];
      return '<button class="ls3-st' + (on ? ' on' : '') + '" onclick="YN.ls3Open(\'' + x.id + '\',' + i + ',' + j + ',' + k + ')">' +
        '<span class="ls3-ci" style="background:' + x.c + '1A;color:' + x.c + '">' + ic(x.ic, 20) + '</span>' +
        (on ? '<span class="ls3-ok">' + ic('check', 12, 3) + '</span>' : '') +
        '<b>' + x.t + '</b><small>' + x.d + '</small></button>';
    }).join('') + '</div>';

    /* اختبرني */
    h += '<div class="ls3-quiz"><div class="ls3-q-h">' + ic('exam', 20) + '<b>اختبرني</b></div>' +
      '<p>زي الوزارة أو الكتاب، أو على طريقة مدرستك</p>' +
      '<div class="ls3-chips">' + ['استخرج', 'معاني الكلمات', 'الميزة والأسلوب', 'وضع'].map(function (c) {
        return '<span class="ls3-chip">' + c + '</span>';
      }).join('') + '</div>' +
      '<button class="ls3-main" onclick="YN.ls3Open(\'quiz\',' + i + ',' + j + ',' + k + ')">ابدأ الأسئلة</button></div>';

    /* أدوات */
    h += '<div class="ls3-sec"><b>أدوات تانية</b></div><div class="ls3-tools">' +
      '<button class="ls3-tool" onclick="YN.lsDo(\'card\',' + i + ',' + j + ',' + k + ')">' + ic('note', 18) + '<span>كروت الحفظ</span></button>' +
      '<button class="ls3-tool" onclick="YN.lsDo(\'read\',' + i + ',' + j + ',' + k + ')">' + ic('note', 18) + '<span>الدرس كصفحة كتاب</span></button>' +
      '<button class="ls3-tool" onclick="YN.lsDo(\'full\',' + i + ',' + j + ',' + k + ')">' + ic('note', 18) + '<span>الشرح الكامل</span></button>' +
      '</div>';
    h += '</div>';
    APP.innerHTML = h;
    if (NAV) NAV.style.display = 'none';
    window.scrollTo(0, 0);
  }

  function syncCount(type) {
    var c = document.getElementById('ls3Count'); if (!c) return;
    var n = document.querySelectorAll('.ls3-wrap .ls3-row').length;
    c.textContent = ad(n) + ' ' + (type === 'def' ? 'مصطلح' : type === 'cmp' ? 'مقارنة' : 'معلومة');
  }

  /* ---------- البنوك ---------- */
  function bank(type, i, j, k) {
    var l = L(i, j, k), all = allSents(i, j, k);
    var title = type === 'def' ? 'بنك التعريفات' : type === 'cmp' ? 'بنك المقارنات' : 'بنك المعلومات';
    var AR = /[\u0600-\u06FF]/;
    var arabic = all.filter(function (s) { return AR.test(s); });
    var rows = arabic;
    if (type === 'def') rows = arabic.filter(function (s) { return DEF.test(s); });
    if (type === 'cmp') rows = arabic.filter(function (s) { return CMP.test(s); });
    if (type === 'info') rows = arabic.map(function (s) { return s.length > 140 ? s.slice(0, 138) + '…' : s; });
    rows = uniqRows(rows);
    YN.go(function () {
      var h = '<div class="ls-top"><button class="ls-back" onclick="YN.ls3Lesson(' + i + ',' + j + ',' + k + ')">' + ic('back', 18) + '</button>' +
        '<div class="ls-tt"><b>' + title + '</b><small dir="auto">' + esc(l[0]) + '</small></div><span style="width:38px"></span></div>';
      h += '<div class="ls3-wrap">';
      h += '<div class="ls3-count" id="ls3Count">' + ad(rows.length) + ' ' + (type === 'def' ? 'مصطلح' : type === 'cmp' ? 'مقارنة' : 'معلومة') + '</div>';
      h += '<div id="ls3Ai"></div>';
      if (!rows.length) {
        h += '<div class="ls3-empty">' + ic('info', 34, 1.6) + '<b>مفيش ' + (type === 'def' ? 'تعريفات صريحة' : type === 'cmp' ? 'مقارنات صريحة' : 'معلومات') + ' في الدرس ده</b>' +
          '<small>افتح «فهمي الدرس» تقرا الشرح كامل.</small></div>';
      } else {
        h += rows.map(function (s, n) {
          return '<div class="ls3-row"><span class="ls3-n">' + ad(n + 1) + '</span><span class="ls3-t" dir="auto">' + fmt(s) + '</span></div>';
        }).join('');
      }
      h += '<button class="ls3-main" onclick="YN.lsDo(\'quiz\',' + i + ',' + j + ',' + k + ')">اختبر نفسك في الدرس</button>';
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
      syncCount(type);
      if (rows.length < 3) {
        var box = document.getElementById('ls3Ai');
        if (box) box.innerHTML = '<div class="ls3-ai loading">بيجهز المحتوى بالعربي…</div>';
        aiFetch(i, j, k, function (pts) {
          var b2 = document.getElementById('ls3Ai'); if (!b2) return;
          if (!pts || !pts.length) { b2.innerHTML = '<div class="ls3-ai err">السيرفر مش راضي يرد دلوقتي، جرّب تاني بعد شوية.</div>'; return; }
          var clean = uniqRows(pts);
          b2.innerHTML = '<div class="ls3-ai-h">محتوى عربي من ملخص الدرس</div>' + clean.map(function (t, n) {
            return '<div class="ls3-row"><span class="ls3-n">' + ad(n + 1) + '</span><span class="ls3-t" dir="auto">' + fmt(t) + '</span></div>';
          }).join('');
          syncCount(type);
        });
      }
    });
  }

  /* ---------- الخريطة الذهنية ---------- */
  function mind(i, j, k) {
    var l = L(i, j, k), ss = allSents(i, j, k).slice(0, 6);
    YN.go(function () {
      var h = '<div class="ls-top"><button class="ls-back" onclick="YN.ls3Lesson(' + i + ',' + j + ',' + k + ')">' + ic('back', 18) + '</button>' +
        '<div class="ls-tt"><b>الخريطة الذهنية</b><small dir="auto">' + esc(l[0]) + '</small></div><span style="width:38px"></span></div>';
      h += '<div class="ls3-wrap">';
      h += '<div class="ls3-map"><div class="ls3-map-c" dir="auto">' + esc(l[0]) + '</div>';
      if (!ss.length) h += '<div class="ls3-empty">مفيش نص كفاية لعمل خريطة.</div>';
      h += ss.map(function (s) {
        var short = s.length > 70 ? s.slice(0, 68) + '…' : s;
        return '<div class="ls3-br" dir="auto">' + esc(short) + '</div>';
      }).join('');
      h += '</div>';
      h += '<button class="ls3-main" onclick="YN.lsSummary(' + i + ',' + j + ',' + k + ')">افتح ملخصي</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }

  /* ---------- تصدير ---------- */
  YN.lesson = function (i, j, k) { return page(i, j, k); };
  YN.ls3Lesson = function (i, j, k) { return page(i, j, k); };
  YN.ls3Open = function (id, i, j, k) {
    mark(i, j, k, id);
    var st = null; STATIONS.forEach(function (x) { if (x.id === id) st = x; });
    if (!st) return page(i, j, k);
    try { eval(st.fn(i, j, k)); } catch (e) { toast('المحطة دي مش جاهزة'); }
  };
  YN.ls3Bank = function (type, i, j, k) { mark(i, j, k, type); bank(type, i, j, k); };
  YN.ls3Mind = function (i, j, k) { mark(i, j, k, 'map'); mind(i, j, k); };
})();
