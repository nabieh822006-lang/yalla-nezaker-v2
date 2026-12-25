/* ذاكر معي — منهجي: مراحل وصفوف، كتبي، البكالوريا، درب كتابك */
(function () {
  'use strict';
  var APP = document.getElementById('app');
  var YN = window.YN = window.YN || {};
  var S = window.S || [];

  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function ad(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function toast(m) { if (YN.toast) return YN.toast(m); }
  var IC = {
    back: '<path d="M15 5l-7 7 7 7"/>', chev: '<path d="M9 5l7 7-7 7"/>', book: '<path d="M4 5.5A2 2 0 0 1 6 3.5h13v17H6a2 2 0 0 0-2 2z"/><path d="M4 5.5v15"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>', check: '<path d="M4.5 12.5l5 5L20 6.5"/>', cap: '<path d="M3 9l9-4 9 4-9 4z"/><path d="M7 11.5V16c0 1.7 2.2 3 5 3s5-1.3 5-3v-4.5"/>',
    star: '<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4l-5.6 2.9 1.1-6.2L3 9.7l6.2-.9z"/>', file: '<path d="M6 3.5h9l4 4v13H6z"/><path d="M15 3.5V8h4"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v6M12 7.8h.01"/>'
  };
  function ic(n, s, w) { s = s || 20; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }
  function pl(n, a, b, c, d) { return n === 1 ? a : n === 2 ? b : (n <= 10 ? c : d); }
  function cnt(n, one, two, few, many) {
    if (n === 1) return one + ' واحد';
    if (n === 2) return two;
    return ad(n) + ' ' + (n <= 10 ? few : many);
  }

  var STAGES = [
    { id: 'prep', t: 'المرحلة الإعدادية', d: 'الصف الأول والثاني والثالث الإعدادي', grades: ['الصف الأول الإعدادي', 'الصف الثاني الإعدادي', 'الصف الثالث الإعدادي'], has: false },
    { id: 'sec', t: 'المرحلة الثانوية', d: 'الصف الأول والثاني والثالث الثانوي', grades: ['الصف الأول الثانوي', 'الصف الثاني الثانوي', 'الصف الثالث الثانوي'], has: true },
    { id: 'prim', t: 'المرحلة الابتدائية', d: 'من الصف الأول للسادس الابتدائي', grades: ['الصف الرابع الابتدائي', 'الصف الخامس الابتدائي', 'الصف السادس الابتدائي'], has: false }
  ];
  var ST = { tab: 'manhaj', stage: 'sec', grade: 0 };

  function tabs() {
    return '<div class="mj-tabs">' + [['manhaj', 'المناهج'], ['books', 'كتبي'], ['bac', 'البكالوريا']].map(function (x) {
      return '<button class="' + (ST.tab === x[0] ? 'on' : '') + '" onclick="YN.mjTab(\'' + x[0] + '\')">' + x[1] + '</button>';
    }).join('') + '</div>';
  }
  function top(title, sub, back) {
    return '<div class="mj-top">' + (back ? '<button class="mj-bk" onclick="' + back + '">' + ic('back', 18) + '</button>' : '<span style="width:38px"></span>') +
      '<div class="mj-tt"><b>' + esc(title) + '</b><small>' + esc(sub) + '</small></div><span style="width:38px"></span></div>';
  }

  function home() {
    YN.go(function () {
      var h = top('منهجي', 'اختار مرحلتك وابدأ من أول درس', null) + tabs();
      h += '<div class="mj-wrap">';
      if (ST.tab === 'manhaj') {
        h += '<div class="mj-sec"><b>اختار المرحلة</b></div>';
        h += '<div class="mj-stages">' + STAGES.map(function (s) {
          return '<button class="mj-stage' + (ST.stage === s.id ? ' on' : '') + '" onclick="YN.mjStage(\'' + s.id + '\')">' +
            '<span class="mj-si">' + ic('cap', 22) + '</span><b>' + s.t + '</b><small>' + s.d + '</small></button>';
        }).join('') + '</div>';
        var st = STAGES.filter(function (x) { return x.id === ST.stage; })[0] || STAGES[1];
        h += '<div class="mj-sec"><b>اختار الصف</b></div><div class="mj-grades">';
        st.grades.forEach(function (g, n) {
          var on = st.has && n === ST.grade;
          h += '<button class="mj-grade' + (on ? ' on' : '') + (st.has ? '' : ' dis') + '" onclick="YN.mjGrade(' + n + ')">' + g + '</button>';
        });
        h += '</div>';
        if (!st.has) {
          h += '<div class="mj-empty">' + ic('info', 30, 1.6) + '<b>منهج المرحلة دي لسه مش متحمّل</b><small>المحتوى الموجود دلوقتي للصف الأول الثانوي.</small>' +
            '<button class="mj-main" onclick="YN.mjStage(\'sec\')">افتح الثانوية</button></div>';
        } else {
          h += '<div class="mj-sec"><b>المواد</b><small>' + ad(S.length) + ' مادة</small></div>';
          h += S.map(function (s, i) {
            var n = 0; s.u.forEach(function (u) { n += u.l.length; });
            return '<button class="mj-row" onclick="YN.subject(' + i + ')"><span class="mj-ri" style="background:#0F6E561A;color:#0F6E56">' + ic('book', 18) + '</span>' +
              '<div><b dir="auto">' + esc(s.ar || s.n) + '</b><small>' + ad(s.u.length) + ' ' + pl(s.u.length, 'وحدة', 'وحدتان', 'وحدات', 'وحدة') + ' · ' + ad(n) + ' ' + pl(n, 'درس', 'درسان', 'دروس', 'درسًا') + '</small></div>' + ic('chev', 16) + '</button>';
          }).join('');
        }
      } else if (ST.tab === 'books') {
        h += '<div class="mj-sec"><b>كتبي</b><small>الدرس كصفحة كتاب</small></div>';
        h += '<div class="mj-note">' + ic('info', 17) + '<span>صفحات الكتاب المدرسي مش متحمّلة عندنا لسه، بس كل درس متاح في وضع «الدرس كصفحة كتاب» من صفحة الدرس.</span></div>';
        h += S.map(function (s, i) {
          return '<button class="mj-row" onclick="YN.subject(' + i + ')"><span class="mj-ri" style="background:#7B3FE41A;color:#7B3FE4">' + ic('file', 18) + '</span>' +
            '<div><b dir="auto">' + esc(s.ar || s.n) + '</b><small>افتح دروس المادة</small></div>' + ic('chev', 16) + '</button>';
        }).join('');
      } else {
        h += '<div class="mj-sec"><b>البكالوريا</b></div>';
        h += '<div class="mj-empty">' + ic('star', 32, 1.6) + '<b>مسار البكالوريا لسه مش متظبط</b><small>محتاجه من جو يحدد المواد والصف المطلوب للبكالوريا.</small></div>';
      }
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }

  function subject(i) {
    var s = S[i];
    YN.go(function () {
      var d = JS('v2_done', {});
      var h = top(s.ar || s.n, cnt(s.u.length, 'وحدة', 'وحدتان', 'وحدات', 'وحدة'), 'YN.mjHome()');
      h += '<div class="mj-wrap">';
      h += '<button class="mj-train" onclick="YN.exQuick(' + i + ')"><span class="mj-ti">' + ic('pen', 20) + '</span>' +
        '<div><b>درب كتابك</b><small>امتحان سريع من أسئلة المادة</small></div>' + ic('chev', 16) + '</button>';
      s.u.forEach(function (u, j) {
        h += '<div class="mj-unit"><b dir="auto">' + esc(u.n) + '</b><small>' + ad(u.l.length) + ' ' + pl(u.l.length, 'درس', 'درسان', 'دروس', 'درسًا') + '</small></div>';
        u.l.forEach(function (l, k) {
          var ok = d[i + '-' + j + '-' + k];
          h += '<button class="mj-row" onclick="YN.lesson(' + i + ',' + j + ',' + k + ')"><span class="mj-ri" style="background:#F2B5441A;color:#B4552D">' + ic('book', 18) + '</span>' +
            '<div><b dir="auto">' + esc(l[0]) + '</b><small>' + ad((l[2] || []).length) + ' ' + pl((l[2] || []).length, 'سؤال', 'سؤالان', 'أسئلة', 'سؤالًا') + '</small></div>' +
            (ok ? '<span class="mj-ok">' + ic('check', 14, 2.6) + '</span>' : ic('chev', 16)) + '</button>';
        });
      });
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }

  YN.mjHome = home;
  YN.mjTab = function (t) { ST.tab = t; home(); };
  YN.mjStage = function (id) { ST.stage = id; home(); };
  YN.mjGrade = function (n) {
    var st = STAGES.filter(function (x) { return x.id === ST.stage; })[0];
    if (!st.has) { toast('منهج المرحلة دي لسه مش متحمّل'); return; }
    ST.grade = n; home();
  };
  YN.subjects = home;
  YN.subject = subject;
})();
