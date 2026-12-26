/* ذاكر معي — صفحة الدرس بالدوائر + ملخصي (بسولة / ملخص عادي / مفصل) */
(function () {
  'use strict';
  var APP = document.getElementById('app'), NAV = document.getElementById('nav');
  var YN = window.YN = window.YN || {};
  var ORIG = YN.lesson;

  /* ---------- أدوات ---------- */
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function toast(m) { if (YN.toast) return YN.toast(m); }
  var IC = {
    back: '<path d="M15 5l-7 7 7 7"/>', eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3.2"/>',
    game: '<rect x="2.5" y="7" width="19" height="10.5" rx="5"/><path d="M7 11v3M5.5 12.5h3M15.5 11.6h.01M18 13.6h.01"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5.5H5.5V7a3 3 0 0 0 3 3M16 5.5h2.5V7a3 3 0 0 1-3 3"/><path d="M12 13v4M8.5 20h7"/>',
    people: '<circle cx="9" cy="8" r="3"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><circle cx="17.5" cy="9.5" r="2.3"/><path d="M15 19.5a4.5 4.5 0 0 1 6.5-3.4"/>',
    list: '<path d="M4 6.5h16M4 12h16M4 17.5h10"/>', note: '<path d="M6 3.5h9l4 4v13H6z"/><path d="M15 3.5V8h4"/>',
    cards: '<rect x="3" y="6" width="13" height="14" rx="2.5"/><path d="M7.5 3.5H18a2 2 0 0 1 2 2V16"/>', play: '<circle cx="12" cy="12" r="8.5"/><path d="M10.2 8.6l5.4 3.4-5.4 3.4z"/>',
    exam: '<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8.5 8.5h7M8.5 12.5h7M8.5 16.5h4"/>', star: '<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4l-5.6 2.9 1.1-6.2L3 9.7l6.2-.9z"/>',
    check: '<path d="M4.5 12.5l5 5L20 6.5"/>', chev: '<path d="M9 5l7 7-7 7"/>', spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'
  };
  function ic(n, s, w) { s = s || 20; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }

  function cnt(n, one, two, many) { return n === 1 ? one : (n === 2 ? two : n + ' ' + many); }
  function L(i, j, k) { try { return window.S[i].u[j].l[k]; } catch (e) { return null; } }
  function key(i, j, k) { return i + '-' + j + '-' + k; }
  function steps(i, j, k) { var m = JS('v2_lsteps', {}); return m[key(i, j, k)] || {}; }
  function markStep(i, j, k, w) { var m = JS('v2_lsteps', {}); var kk = key(i, j, k); m[kk] = m[kk] || {}; m[kk][w] = 1; LS('v2_lsteps', JSON.stringify(m)); }

  /* ---------- نص الدرس ---------- */
  function paras(html) {
    var d = document.createElement('div');
    d.innerHTML = String(html || '').replace(/<br\s*\/?>/gi, '\n');
    var out = [];
    d.textContent.split(/\n+/).forEach(function (p) {
      p = p.replace(/\s+/g, ' ').trim();
      if (p.length > 1) out.push(p);
    });
    return out;
  }
  function sents(t) {
    return String(t || '').split(/(?<=[.!؟؛:])\s+/).map(function (x) { return x.trim(); }).filter(function (x) { return x.length > 3; });
  }
  var DEF = /(هي |هو |تعريف|يعني|بمعنى|قاعدة|قانون|ملاحظة|مهم|لازم|أساس|اساس|بتتكون|يتكون|تتكون)/;

  function keepLines(ps, max) {
    var out = [];
    ps.forEach(function (p) {
      var ss = sents(p);
      var pick = ss[0] || p;
      if (DEF.test(p)) {
        for (var i = 0; i < ss.length; i++) { if (DEF.test(ss[i])) { pick = ss[i]; break; } }
      }
      if (pick.length > 150) pick = pick.slice(0, 148).replace(/\s\S*$/, '') + '…';
      if (out.indexOf(pick) < 0) out.push(pick);
    });
    return out.slice(0, max || 99);
  }

  function summaryData(i, j, k) {
    var l = L(i, j, k) || ['', '', []];
    var ps = paras(l[1]);
    var memo = [];
    ps.forEach(function (p) {
      sents(p).forEach(function (s) {
        if (DEF.test(s) && s.length < 165 && memo.indexOf(s) < 0) memo.push(s);
      });
    });
    var bulb = keepLines(ps, 5);
    if (bulb.length < 3) {
      ps.forEach(function (p) {
        sents(p).forEach(function (sn) {
          if ((sn.indexOf('=') >= 0 || sn.indexOf(':') >= 0) && sn.length < 150 && bulb.indexOf(sn) < 0) bulb.push(sn);
        });
      });
      bulb = bulb.slice(0, 6);
    }
    var mid = keepLines(ps, 12);
    var full = ps;
    return { title: l[0], ps: ps, bulb: bulb, mid: mid, full: full, memo: memo.slice(0, 4) };
  }

  /* ---------- صفحة الدرس (دوائر) ---------- */
  function ring(pct, size) {
    var r = (size || 46) / 2 - 4, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
    return '<svg viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size + '">' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="#E4F3EE" stroke-width="5"/>' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="#0F6E56" stroke-width="5" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/>' +
      '<text x="' + size / 2 + '" y="' + (size / 2 + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#0F6E56" font-family="inherit">' + Math.round(pct) + '%</text></svg>';
  }

  function stars(i, j, k) {
    var m = JS('v2_lstars', {}), v = m[key(i, j, k)] || 0;
    var h = '<div class="ls-stars">';
    for (var n = 1; n <= 4; n++) h += '<button class="ls-star' + (n <= v ? ' on' : '') + '" onclick="YN.lsStar(' + i + ',' + j + ',' + k + ',' + n + ')">' + ic('star', 17, 1.6) + '</button>';
    h += '</div>';
    return h;
  }

  function journey(i, j, k) {
    var l = L(i, j, k); if (!l) return ORIG ? ORIG(i, j, k) : null;
    var s = window.S[i], st = steps(i, j, k);
    var done = (st.read ? 1 : 0) + (st.card ? 1 : 0) + (st.quiz ? 1 : 0);
    var pct = Math.round(done / 3 * 100);
    var _vs = (window.VIDS || []).filter(function (v) { return v.s_i === i && v.u === j && v.l === k; });
    var hasVid = _vs.length > 0;
    var h = '<div class="ls-page">';
    /* الهيدر */
    h += '<div class="ls-top"><button class="ls-back" onclick="YN.go(function(){YN.subject(' + i + ')})">' + ic('back', 18) + '</button>' +
      '<div class="ls-tt"><b dir="auto">' + esc(l[0]) + '</b><small dir="auto">' + esc(s.ar || s.n) + '</small></div>' +
      '<button class="ls-more" onclick="YN.lsMore(' + i + ',' + j + ',' + k + ')">⋯</button></div>';
    /* البانر */
    h += '<div class="ls-ban"><div class="ls-ban-in"><span class="ls-ban-chip" dir="auto">' + esc(s.u[j].n || '') + '</span>' +
      '<b dir="auto">' + esc(l[0]) + '</b><small>' + cnt((l[2] || []).length, 'سؤال', 'سؤالان', 'أسئلة') + ' · ' + cnt(paras(l[1]).length, 'فقرة', 'فقرتان', 'فقرات') + '</small></div></div>';
    h += stars(i, j, k);
    /* كارت فيديو الدرس */
    if (_vs.length) {
      h += '<button class="ls3-vid" onclick="YN.play(\'' + _vs[0].id + '\')"><span class="ls3-vid-i">' + ic('play', 20) + '</span>' +
        '<span style="flex:1;text-align:right"><b>فيديو الدرس</b><small>' + _vs[0].len + ' · شرح كامل + حل أسئلة في الآخر</small></span>' +
        '<span class="ls3-vid-go">شاهد</span></button>';
    }
    /* الرحلة */
    h += '<div class="ls-jh"><b>رحلتك في الدرس</b><span class="ls-ring">' + ring(pct, 46) + '</span></div>';
    h += '<div class="ls-j">';
    /* 1 اتفرج واسمع */
    h += '<div class="ls-step s1"><div class="ls-node gold">' + ic('eye', 26) + '</div>' +
      '<b>اتفرج واسمع</b><small>' + (hasVid ? 'فيديو شرح الدرس' : 'اقرأ الدرس كصفحة كتاب') + '</small>' +
      '<button class="ls-go" onclick="' + (hasVid ? "YN.play('" + _vs[0].id + "')" : "YN.lsDo('read'," + i + ',' + j + ',' + k + ")") + '">يلا بينا</button></div>';
    h += '<i class="ls-dash"></i>';
    /* 2 العب واتعلم */
    h += '<div class="ls-step s2"><div class="ls-node green">' + ic('game', 26) + '</div>' +
      '<b>العب واتعلم</b><small>كروت وألعاب من الدرس</small>' +
      '<button class="ls-go ghost" onclick="YN.lsDo(\'card\',' + i + ',' + j + ',' + k + ')">' + (st.card ? 'العبه تاني' : 'ابدأ') + '</button></div>';
    h += '<i class="ls-dash"></i>';
    /* 3 يلا نختبر */
    h += '<div class="ls-step s3"><div class="ls-node red">' + ic('trophy', 26) + '</div>' +
      '<b>يلا نختبر</b><small>' + cnt((l[2] || []).length, 'سؤال', 'سؤالان', 'أسئلة') + ' على الدرس</small>' +
      '<button class="ls-go ghost" onclick="YN.lsDo(\'quiz\',' + i + ',' + j + ',' + k + ')">' + (st.quiz ? 'جرّب تاني' : 'اختبر نفسك') + '</button></div>';
    h += '</div>';
    /* أدوات الدرس */
    h += '<div class="ls-sh">أدوات الدرس</div><div class="ls-tools">' +
      tool('note', 'ملخصي', '٣ مستويات', 'green', 'YN.lsSummary(' + i + ',' + j + ',' + k + ')') +
      tool('list', 'الشرح الكامل', 'كل الدرس بالتفصيل', 'blue', 'YN.lsDo(\'full\',' + i + ',' + j + ',' + k + ')') +
      tool('cards', 'كروت الحفظ', 'راجع بسرعة', 'lav', 'YN.lsDo(\'card\',' + i + ',' + j + ',' + k + ')') +
      tool('exam', 'امتحن نفسك', 'أسئلة الدرس', 'rose', 'YN.lsDo(\'quiz\',' + i + ',' + j + ',' + k + ')') +
      '</div>';
    /* ركن ولي الأمر */
    h += '<div class="ls-parent" onclick="YN.lsParent(' + i + ',' + j + ',' + k + ')"><span class="ls-pico">' + ic('people', 18) + '</span>' +
      '<span class="ls-pt"><b>ركن ولي الأمر</b><small>إزاي تذاكر الدرس ده مع ابنك</small></span>' + ic('chev', 16) + '</div>';
    h += '</div>';
    APP.innerHTML = h;
    if (NAV) NAV.style.display = 'none';
    window.scrollTo(0, 0);
  }

  function tool(icon, t, sub, cls, fn) {
    return '<button class="ls-tool ' + cls + '" onclick="' + fn + '"><span class="ls-tico">' + ic(icon, 19) + '</span>' +
      '<span class="ls-tt2"><b>' + t + '</b><small>' + sub + '</small></span></button>';
  }

  /* ---------- ملخصي ---------- */
  var SUM = { i: 0, j: 0, k: 0, lvl: 'بسولة' };
  function summaryScreen(i, j, k, lvl) {
    SUM = { i: i, j: j, k: k, lvl: lvl || SUM.lvl || 'بسولة' };
    var l = L(i, j, k); if (!l) return;
    var d = summaryData(i, j, k);
    var h = '<div class="ls-page"><div class="ls-top"><button class="ls-back" onclick="YN.lesson(' + i + ',' + j + ',' + k + ')">' + ic('back', 18) + '</button>' +
      '<div class="ls-tt"><b>ملخصي</b><small dir="auto">' + esc(l[0]) + '</small></div><span style="width:34px"></span></div>';
    h += '<div class="sm-seg">' + ['بسولة', 'ملخص عادي', 'مفصل'].map(function (x) {
      return '<button class="' + (x === SUM.lvl ? 'on' : '') + '" onclick="YN.lsSummary(' + i + ',' + j + ',' + k + ',\'' + x + '\')">' + x + '</button>';
    }).join('') + '</div>';
    h += '<div class="sm-body">';
    var n = 0;
    var PG = (window.PG || {})[i + '-' + j + '-' + k] || [];
    var zub = (d.mid && d.mid[0]) || (d.bulb && d.bulb[0]) || '';
    if (zub) h += '<div class="sm-zubda"><div class="sm-zub-h">' + ic('bulb', 13) + ' الزبدة</div><p dir="auto">' + esc(zub.slice(0, 300)) + '</p></div>';
    var PGN = PG.map(function (pg) { return String(pg).replace(/\D/g, ''); }).filter(function (x) { return x; });
    if (PGN.length) h += '<div class="sm-pgs">' + PGN.slice(0, 14).map(function (pg) { return '<span class="sm-pg">ص ' + esc(pg) + '</span>'; }).join('') + '</div>';
    if (SUM.lvl === 'بسولة') {
      h += '<div class="sm-intro">الدرس في ' + d.bulb.length + ' نقط بس.</div>';
      h += d.bulb.filter(function (x) { return x.length > 22; }).map(function (p) { n++; return point(n, p); }).join('');
      if (d.memo.length) h += memoBox(d.memo[0]);
    } else if (SUM.lvl === 'ملخص عادي') {
      h += d.mid.map(function (p) {
        n++;
        var ss = sents(p), head = ss[0] || p, rest = p.slice(head.length).trim();
        if (!rest || rest.length < 3) return '<div class="sm-sec"><span class="sm-num">' + n + '</span><div><div class="sm-tx" dir="auto">' + esc(p) + '</div></div></div>';
        return '<div class="sm-sec"><span class="sm-num">' + n + '</span><div><b class="sm-h2" dir="auto">' + esc(head.slice(0, 80)) + '</b>' +
          '<div class="sm-tx" dir="auto">' + esc(rest) + '</div></div></div>';
      }).join('');
      d.memo.slice(0, 2).forEach(function (m) { h += memoBox(m); });
    } else {
      d.full.forEach(function (p, idx) {
        var ss = sents(p), head = (ss[0] || p).slice(0, 90);
        n++;
        h += '<div class="sm-fp"><div class="sm-fh"><span class="sm-num">' + n + '</span><b dir="auto">' + esc(head) + '</b></div>';
        var rest = p.slice(head.length).trim() || p;
        h += '<p dir="auto">' + esc(rest) + '</p></div>';
        if (d.memo[idx]) h += memoBox(d.memo[idx]);
      });
    }
    h += '</div>';
    h += '<div class="sm-foot"><button class="sm-btn" onclick="YN.lsDo(\'card\',' + i + ',' + j + ',' + k + ')">' + ic('cards', 17) + ' حوّلها كروت حفظ</button>' +
      '<button class="sm-btn ghost" onclick="YN.lsDo(\'quiz\',' + i + ',' + j + ',' + k + ')">اختبر نفسك</button></div></div>';
    APP.innerHTML = h;
    if (NAV) NAV.style.display = 'none';
    window.scrollTo(0, 0);
  }
  function point(n, txt) {
    return '<div class="sm-pt"><span class="sm-num">' + n + '</span><div class="sm-tx" dir="auto">' + esc(txt) + '</div></div>';
  }
  function memoBox(txt) {
    return '<div class="sm-memo"><div class="sm-memo-h">' + ic('check', 13) + ' احفظ دي</div><div class="sm-memo-b" dir="auto">' + esc(txt) + '</div></div>';
  }

  /* ---------- أفعال ---------- */
  YN.lesson = function (i, j, k, tab) {
    if (tab && tab !== 'الرحلة') return ORIG ? ORIG(i, j, k, tab) : null;
    if (NAV) NAV.style.display = 'none';
    journey(i, j, k);
  };
  YN.lsSummary = function (i, j, k, lvl) { summaryScreen(i, j, k, lvl); };
  YN.lsStar = function (i, j, k, n) {
    var m = JS('v2_lstars', {}); m[key(i, j, k)] = (m[key(i, j, k)] === n ? 0 : n);
    LS('v2_lstars', JSON.stringify(m)); journey(i, j, k);
  };
  YN.lsDo = function (what, i, j, k) {
    if (what === 'read') { markStep(i, j, k, 'read'); return ORIG(i, j, k, 'فيديو'); }
    if (what === 'full') { markStep(i, j, k, 'read'); return ORIG(i, j, k, 'شرح'); }
    if (what === 'card') { markStep(i, j, k, 'card'); return YN.card2(i, j, k); }
    if (what === 'quiz') { markStep(i, j, k, 'quiz'); return ORIG(i, j, k, 'أسئلة'); }
  };
  YN.lsMore = function (i, j, k) {
    var l = L(i, j, k) || [];
    var m = document.createElement('div');
    m.className = 'ls-modal';
    m.innerHTML = '<div class="ls-sheet"><b class="ls-sh-t" dir="auto">' + esc(l[0]) + '</b>' +
      '<button onclick="YN.lsSummary(' + i + ',' + j + ',' + k + ',\'بسولة\');YN.lsClose()">' + ic('note', 17) + ' ملخصي</button>' +
      '<button onclick="YN.lsDo(\'full\',' + i + ',' + j + ',' + k + ');YN.lsClose()">' + ic('list', 17) + ' الشرح الكامل</button>' +
      '<button onclick="YN.lsDo(\'card\',' + i + ',' + j + ',' + k + ');YN.lsClose()">' + ic('cards', 17) + ' كروت الحفظ</button>' +
      '<button onclick="YN.lsDo(\'quiz\',' + i + ',' + j + ',' + k + ');YN.lsClose()">' + ic('exam', 17) + ' امتحن نفسك</button>' +
      '<button class="x" onclick="YN.lsClose()">إلغاء</button></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (e) { if (e.target === m) YN.lsClose(); });
  };
  YN.lsClose = function () { var m = document.querySelector('.ls-modal'); if (m) m.remove(); };
  YN.lsParent = function (i, j, k) {
    var l = L(i, j, k) || [];
    var m = document.createElement('div');
    m.className = 'ls-modal';
    m.innerHTML = '<div class="ls-sheet"><b class="ls-sh-t">ركن ولي الأمر</b>' +
      '<div class="ls-sh-p">اقعد مع ابنك ١٠ دقايق: اسأله يشرحلك الدرس بصوته، وبعدها افتحوا «يلا نختبر» مع بعض، وشوفوا الأسئلة اللي غلط فين.</div>' +
      '<button class="x" onclick="YN.lsClose()">تمام</button></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (e) { if (e.target === m) YN.lsClose(); });
  };
})();
