/* ذاكر معي — لغة كل مادة + شريط ترجمة عربي للمواد الإنجليزية بس */
(function () {
  'use strict';
  var YN = window.YN = window.YN || {};
  /* لغة كل مادة حسب اللي جو حدده: en / de / ar / mix */
  var LANG = { m: 'en', c: 'en', p: 'en', e: 'en', g: 'de', d: 'ar', a: 'ar', t: 'ar', i: 'mix' };
    var AI_URL = 'https://yalla-nezaker-ai.yousefsayed1422011.workers.dev';
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function subj(i) { var S = window.S || []; return S[i] || {}; }
  YN.subjLang = function (i) { return LANG[subj(i).id] || 'ar'; };
  YN.needBar = function (i) { return YN.subjLang(i) === 'en'; };

  function plain(h) { var d = document.createElement('div'); d.innerHTML = String(h || ''); return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  function lessonText(i, j, k) {
    var S = window.S || [];
    try { return plain(S[i].u[j].l[k][1] || ''); } catch (e) { return ''; }
  }
  function key(i, j, k) { return 'v2_tr_' + i + '-' + j + '-' + k; }

  /* الشريط: مخفي الأول، وبيفتح الترجمة عند الطلب */
  YN.tBar = function (i, j, k) {
    if (!YN.needBar(i)) return '';
    var cached = LS(key(i, j, k));
    return '<div class="tr-bar" id="trBar">' +
      '<button class="tr-head" onclick="YN.trToggle(' + i + ',' + j + ',' + k + ')">' +
      '<span class="tr-ic">ع</span><b>شريط الترجمة</b><small>' + (cached ? 'الترجمة جاهزة' : 'اضغط تشوف النص بالعربي') + '</small>' +
      '<i class="tr-arrow">▾</i></button>' +
      '<div class="tr-body" id="trBody" style="display:none">' + (cached ? '<p dir="auto">' + esc(cached) + '</p>' : '<p class="tr-wait">بتترجم…</p>') + '</div></div>';
  };

  YN.trToggle = function (i, j, k) {
    var body = document.getElementById('trBody');
    if (!body) return;
    var open = body.style.display !== 'none';
    body.style.display = open ? 'none' : 'block';
    if (open) return;
    var cached = LS(key(i, j, k));
    if (cached) return;
    translate(i, j, k);
  };

  function translate(i, j, k) {
    var body = document.getElementById('trBody');
    var txt = lessonText(i, j, k);
    if (!txt) { if (body) body.innerHTML = '<p class="tr-wait">مفيش نص في الدرس ده.</p>'; return; }
    var x = new XMLHttpRequest();
    x.open('POST', AI_URL, true);
    x.setRequestHeader('Content-Type', 'application/json');
    x.timeout = 30000;
    x.onload = function () {
      var out = '';
      try {
        var r = JSON.parse(x.responseText);
        out = (r && r.data && (r.data.reply || (r.data.summary && r.data.summary.points && r.data.summary.points.join(' ')))) || '';
      } catch (e) { out = ''; }
      out = String(out || '').trim();
      out = out.replace(/^(يا أهلاً[^\n]*|أهلاً[^\n]*|اتفضل[^\n]*|تحت أمرك[^\n]*|الترجمة\s*:?)\n?/i, '');
      out = out.split('\n').filter(function (l2) { return l2.trim(); }).join(' ');
      out = out.replace(/\s+/g, ' ').trim();
      if (!out) return fallback(i, j, k);
      LS(key(i, j, k), out);
      paint(out, false);
    };
    x.onerror = x.ontimeout = function () { fallback(i, j, k); };
    try {
      x.send(JSON.stringify({
        mode: 'chat',
        messages: [{ role: 'user', content: 'ترجم النص ده للعربية المصرية المبسطة. اكتب الترجمة بس من غير أي مقدمة أو تعليق أو كلمة زيادة، من غير شرح ومن غير تلخيص. النص:\n' + txt.slice(0, 2200) }]
      }));
    } catch (e) { fallback(i, j, k); }
  }
  function fallback(i, j, k) {
    var b = (window.BSUM || {})[i + '-' + j + '-' + k] || '';
    var t = plain(b).replace(/[\u{1F1E6}-\u{1F1FF}]{2}/gu, '').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '').replace(/^\s*الملخص\s*:?\s*/, '').trim();
    if (!t) { if (document.getElementById('trBody')) document.getElementById('trBody').innerHTML = '<p class="tr-wait">الترجمة مش متاحة دلوقتي — جرّب تاني بعد شوية.</p>'; return; }
    paint('ترجمة مختصرة (ملخص عربي): ' + t, true);
  }
  function bidi(t) {
    var out = esc(t);
    out = out.replace(/([A-Za-z][A-Za-z0-9 .,:%/×=+\-()'\u2019]*[A-Za-z0-9)%]|[0-9]+(?:[.,][0-9]+)?(?:\s*[=:×+\/\-]\s*[0-9]+)*)/g, function (m) {
      return '<bdi dir="ltr">' + m + '</bdi>';
    });
    return out;
  }
  function paint(t, isFallback) {
    var body = document.getElementById('trBody');
    if (!body) return;
    body.innerHTML = '<p dir="auto"' + (isFallback ? ' class="tr-fb"' : '') + '>' + bidi(t) + '</p>';
    body.style.display = 'block';
  }
})();
