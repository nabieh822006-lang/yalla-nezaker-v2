/* ذاكر معي — خططي: عداد الامتحانات + عاداتي */
(function () {
  'use strict';
  var APP = document.getElementById('app'), NAV = document.getElementById('nav');
  var YN = window.YN = window.YN || {};
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function ad(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function toast(m) { if (YN.toast) return YN.toast(m); }
  var IC = {
    back: '<path d="M15 5l-7 7 7 7"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', trash: '<path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="M6.5 7l1 13h9l1-13"/>',
    check: '<path d="M4.5 12.5l5 5L20 6.5"/>', habit: '<path d="M12 3.5l2.5 5.2 5.5.8-4 3.9 1 5.6L12 16.4l-5 2.6 1-5.6-4-3.9 5.5-.8z"/>'
  };
  function ic(n, s, w) { s = s || 20; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }
  function top(t, s2, back) {
    return '<div class="tl-hdr"><button class="tl-back" onclick="' + (back || 'YN.go(YN.home)') + '">' + ic('back', 17) + '</button><b>' + esc(t) + '</b><span style="width:34px"></span></div>' +
      '<div class="tlw-wrap"><p class="tlw-sub">' + esc(s2) + '</p>';
  }
  function daysLeft(d) {
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var t = new Date(d); t.setHours(0, 0, 0, 0);
    return Math.round((t - now) / 86400000);
  }

  /* ---------- عداد الامتحانات ---------- */
  YN.examsScreen = function () {
    YN.go(function () {
      var list = JS('v2_exams', []);
      list.sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
      var h = top('عداد الامتحانات', 'كل امتحان وعدّاد الأيام اللي فاضلة عليه.', 'YN.go(YN.home)');
      h += '<button class="mj-train" onclick="YN.hAddExam()"><span class="mj-ti">' + ic('plus', 20) + '</span><div><b>ضيف امتحان</b><small>اسم الامتحان وتاريخه</small></div></button>';
      if (!list.length) {
        h += '<div class="mj-empty">' + ic('clock', 32, 1.6) + '<b>لسه مفيش امتحانات</b><small>ضيف أول امتحان وهيفضل يعد لك الأيام.</small></div>';
      } else {
        h += '<div class="pc-list">' + list.map(function (e, n) {
          var d = daysLeft(e.date);
          var label = d > 0 ? ad(d) + ' يوم' : d === 0 ? 'النهارده' : 'فات';
          return '<div class="pc-exam' + (d < 0 ? ' past' : '') + '"><div class="pc-e-l"><b dir="auto">' + esc(e.name) + '</b><small>' + esc(e.date) + '</small></div>' +
            '<div class="pc-e-r"><span class="pc-days">' + label + '</span>' +
            '<button class="pc-del" onclick="YN.examDel(' + n + ')">' + ic('trash', 15) + '</button></div></div>';
        }).join('') + '</div>';
      }
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };
  YN.examDel = function (n) {
    var list = JS('v2_exams', []);
    var sorted = list.slice().sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
    var target = sorted[n];
    list = list.filter(function (x) { return !(x.name === target.name && x.date === target.date); });
    LS('v2_exams', JSON.stringify(list));
    toast('اتمسح'); YN.examsScreen();
  };

  /* ---------- عاداتي ---------- */
  var GROUPS = [
    { t: 'مذاكرة', c: '#0F6E56', items: ['راجعت درس النهارده', 'حليت أسئلة', 'لخصت درس', 'قرأت ٢٠ دقيقة', 'راجعت الأخطاء'] },
    { t: 'صحة', c: '#2D8C9E', items: ['شربت ٨ كبايات مية', 'نمت بدري', 'اتحركت ٢٠ دقيقة', 'فطرت قبل المذاكرة'] },
    { t: 'روح وهدوء', c: '#7B3FE4', items: ['أذكار الصباح', 'قعدة هدوء ٥ دقايق', 'صليت في وقتها', 'شكرت حد'] },
    { t: 'بيت وترتيب', c: '#B4552D', items: ['رتّبت المكتب', 'جهزت شنطة بكرة', 'شلت الموبايل وقت المذاكرة', 'نظّمت ملفاتي'] }
  ];
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function habits() { return JS('v2_habits', {}); }
  function setHabit(g, i) {
    var all = habits(), t = today();
    all[t] = all[t] || {};
    var key = g + '-' + i;
    if (all[t][key]) delete all[t][key]; else all[t][key] = 1;
    LS('v2_habits', JSON.stringify(all));
    YN.habitsScreen();
  }
  function streak() {
    var all = habits(), n = 0, d = new Date();
    for (var k = 0; k < 60; k++) {
      var key = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
      var day = all[key];
      if (day && Object.keys(day).length >= 3) { n++; d.setDate(d.getDate() - 1); }
      else if (k === 0) { d.setDate(d.getDate() - 1); }
      else break;
    }
    return n;
  }
  YN.habitsScreen = function () {
    YN.go(function () {
      var all = habits(), t = today(), done = all[t] || {};
      var total = 0; GROUPS.forEach(function (g) { total += g.items.length; });
      var n = Object.keys(done).length;
      var h = top('عاداتي', 'علّم على اللي عملته النهارده، والسلسلة بتزيد.', 'YN.go(YN.home)');
      h += '<div class="pc-hb"><div class="pc-hb-l"><b>سلسلتك</b><small>' + ad(streak()) + ' يوم متتابع</small></div>' +
        '<div class="pc-hb-r"><b>' + ad(n) + ' / ' + ad(total) + '</b><small>عادات النهارده</small></div></div>';
      GROUPS.forEach(function (g, gi) {
        h += '<div class="pc-gt"><span style="background:' + g.c + '1A;color:' + g.c + '">' + ic('habit', 15) + '</span><b>' + g.t + '</b></div>';
        h += '<div class="pc-hlist">' + g.items.map(function (it, ii) {
          var on = !!done[gi + '-' + ii];
          return '<button class="pc-hrow' + (on ? ' on' : '') + '" onclick="YN.habitToggle(' + gi + ',' + ii + ')"><span class="pc-hbox">' + (on ? ic('check', 12, 3) : '') + '</span><b>' + it + '</b></button>';
        }).join('') + '</div>';
      });
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };

  /* ---------- ليلة الامتحان ---------- */
  function nightScreen() {
    var S = window.S || [];
    YN.go(function () {
      var h = top('ليلة الامتحان', 'اختار المادة وهنجهزلك أهم النقاط وورقة مراجعة سريعة.', 'YN.go(YN.home)');
      h += S.map(function (s, i) {
        return '<button class="mj-row" onclick="YN.nightGo(' + i + ')"><span class="mj-ri" style="background:#CF3A4E1A;color:#CF3A4E">' + ic('clock', 18) + '</span>' +
          '<div><b dir="auto">' + esc(s.ar || s.n) + '</b><small>أهم نقاط المادة + تشك لستة</small></div></button>';
      }).join('');
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
  YN.nightGo = function (i) {
    var S = window.S || [];
    YN.go(function () {
      var s = S[i], pts = [];
      s.u.forEach(function (u) {
        u.l.forEach(function (l, k) {
          var bs = '';
          try {
            var v = (window.BSUM || {})[i + '-' + u.l.indexOf(l) + '-' + k];
          } catch (e) { }
          pts.push({ t: l[0], u: u.n });
        });
      });
      var h = top('ليلة الامتحان', s.ar || s.n, 'YN.nightScreen()');
      h += '<div class="pc-hb"><div class="pc-hb-l"><b>' + ad(s.u.length) + ' وحدة</b><small>راجعها بالترتيب</small></div>' +
        '<div class="pc-hb-r"><b>' + ad(pts.length) + ' درس</b><small>على المادة</small></div></div>';
      h += '<div class="pc-gt"><span style="background:#CF3A4E1A;color:#CF3A4E">' + ic('check', 15) + '</span><b>تشك لستة</b></div>';
      h += '<div class="pc-hlist">' + pts.slice(0, 12).map(function (p, n) {
        return '<div class="pc-hrow"><span class="pc-hbox" style="background:#EEF3F1;border-color:#EEF3F1;color:#5C6B72">' + ad(n + 1) + '</span><b dir="auto">' + esc(p.t) + '</b></div>';
      }).join('') + '</div>';
      h += '<button class="fx-main" onclick="YN.nightQuiz(' + i + ')">امتحان سريع على المادة</button>';
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };
  YN.nightQuiz = function (i) { if (YN.exQuick) YN.exQuick(i); };
  YN.nightScreen = nightScreen;

  YN.habitToggle = setHabit;
})();
