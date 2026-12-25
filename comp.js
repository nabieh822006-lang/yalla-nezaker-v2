/* ذاكر معي — إضافات المنافسين: تقرير ولي الأمر، امتحان وزاري بتايمر، سؤال في الفيديو، جدول بيظبط نفسه، مراجعة متباعدة */
(function () {
  'use strict';
  var APP = document.getElementById('app');
  var YN = window.YN = window.YN || {};
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function toast(m) { if (YN.toast) return YN.toast(m); }
  function day(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function addDays(n, from) { var d = from ? new Date(from) : new Date(); d.setDate(d.getDate() + n); return day(d); }
  function esc2(x) { return String(x == null ? '' : x); }
  var IC = {
    back: '<path d="M15 5l-7 7 7 7"/>', user: '<circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', play: '<path d="M8 5.5l10 6.5-10 6.5z"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3.5V7M16 3.5V7M4 10h16"/>',
    repeat: '<path d="M4 9a5 5 0 0 1 5-5h9M20 15a5 5 0 0 1-5 5H6"/><path d="M15 1.5L18 4l-3 2.5M9 20.5L6 18l3-2.5"/>',
    check: '<path d="M4.5 12.5l5 5L20 6.5"/>', share: '<circle cx="6" cy="12" r="2.2"/><circle cx="17" cy="6" r="2.2"/><circle cx="17" cy="18" r="2.2"/><path d="M8 11l7-4M8 13l7 4"/>',
    warn: '<path d="M12 4.5l8 14H4z"/><path d="M12 10v4M12 16.6v.2"/>'
  };
  function ic(n, s, w) { s = s || 20; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }
  function top(t, s2, back) {
    return '<div class="tl-hdr"><button class="tl-back" onclick="' + (back || 'YN.go(YN.home)') + '">' + ic('back', 17) + '</button><b>' + esc(t) + '</b><span style="width:34px"></span></div>' +
      '<div class="tlw-wrap"><p class="tlw-sub">' + esc(s2) + '</p>';
  }
  function S() { return window.S || []; }
  function subjName(i) { var s = S()[i] || {}; return s.ar || s.n || ''; }
  function lessonTitle(i, j, k) { try { return S()[i].u[j].l[k][0]; } catch (e) { return ''; } }

  /* ============ ١) تقرير ولي الأمر ============ */
  function stats(days) {
    var since = Date.now() - days * 86400000;
    var done = JS('v2_done', {}), res = JS('v2_results', []), focus = JS('v2_focus_hist', []);
    var per = {}, tot = { lessons: 0, done: 0, q: 0, right: 0, min: 0 };
    S().forEach(function (s, i) { per[i] = { name: subjName(i), total: 0, done: 0, q: 0, right: 0, min: 0, weak: [] }; });
    S().forEach(function (s, i) {
      (s.u || []).forEach(function (u, j) {
        (u.l || []).forEach(function (l, k) {
          per[i].total++; tot.lessons++;
          if (done[i + '-' + j + '-' + k]) { per[i].done++; tot.done++; }
        });
      });
    });
    res.forEach(function (r) {
      if ((r.at || 0) < since) return;
      var nm = String(r.name || ''), idx = -1;
      S().forEach(function (s, i) { if (nm.indexOf(subjName(i)) === 0) idx = i; });
      if (idx < 0) return;
      per[idx].q += r.total || 0; per[idx].right += r.score || 0;
      tot.q += r.total || 0; tot.right += r.score || 0;
    });
    focus.forEach(function (f) {
      if ((f.at || 0) < since) return;
      tot.min += f.m || 0;
    });
    return { per: per, tot: tot, days: days };
  }
  function reportLines(st) {
    var L = [];
    L.push('تقرير مذاكرة — آخر ' + st.days + ' يوم');
    L.push('دروس خلصها: ' + st.tot.done + ' من ' + st.tot.lessons);
    if (st.tot.q) L.push('أسئلة حلها: ' + st.tot.q + ' — صح ' + st.tot.right + ' (' + Math.round(st.tot.right / st.tot.q * 100) + '%)');
    if (st.tot.min) L.push('وقت مذاكرة مسجل: ' + st.tot.min + ' دقيقة');
    Object.keys(st.per).forEach(function (i) {
      var p = st.per[i]; if (!p.done && !p.q) return;
      var acc = p.q ? Math.round(p.right / p.q * 100) + '%' : '—';
      L.push('• ' + p.name + ': ' + p.done + '/' + p.total + ' درس، دقة الحل ' + acc);
    });
    return L;
  }
  function parentBody(st, readonly) {
    var h = '';
    if (!readonly) h += '<div class="pr-seg">' + [[7, 'آخر أسبوع'], [30, 'آخر شهر']].map(function (x) {
      return '<button class="' + (st.days === x[0] ? 'on' : '') + '" onclick="YN.parentReport(' + x[0] + ')">' + x[1] + '</button>';
    }).join('') + '</div>';
    h += '<div class="pr-hero"><small>آخر ' + st.days + ' يوم</small><b>' + st.tot.done + ' / ' + st.tot.lessons + '</b><span>درس خلصه من المنهج</span>' +
      '<div class="pr-hero-row"><div><b>' + (st.tot.q ? Math.round(st.tot.right / st.tot.q * 100) + '%' : '—') + '</b><small>دقة الحل</small></div>' +
      '<div><b>' + st.tot.q + '</b><small>سؤال محلول</small></div>' +
      '<div><b>' + st.tot.min + '</b><small>دقيقة مذاكرة</small></div></div></div>';
    var rows = Object.keys(st.per).map(function (i) { return st.per[i]; }).filter(function (p) { return p.total; });
    h += '<div class="pr-list">' + rows.map(function (p) {
      var pct = Math.round(p.done / Math.max(1, p.total) * 100);
      var acc = p.q ? Math.round(p.right / p.q * 100) : null;
      var weak = acc !== null && acc < 60;
      return '<div class="pr-row"><div class="pr-r-top"><b>' + esc(p.name) + '</b><small>' + p.done + ' / ' + p.total + ' درس</small></div>' +
        '<div class="pr-bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="pr-r-bot"><span>' + pct + '% من المنهج</span>' + (acc === null ? '<span class="pr-na">مفيش امتحانات</span>' : '<span class="' + (weak ? 'pr-weak' : 'pr-ok') + '">دقة ' + acc + '%</span>') + '</div></div>';
    }).join('') + '</div>';
    if (!readonly) {
      var phone = LS('v2_parent_phone') || '';
      h += '<div class="pr-card"><b>رقم ولي الأمر</b><small>التقرير بيتبعت على واتساب برقمه من غير ما تحتاج تشرح حاجة.</small>' +
        '<input id="prPhone" class="pr-in" inputmode="tel" value="' + esc(phone) + '" placeholder="01xxxxxxxxx">' +
        '<button class="pr-btn" onclick="YN.prSend()">' + ic('share', 16) + ' ابعت التقرير على واتساب</button>' +
        '<button class="pr-btn ghost" onclick="YN.prLink()">لينك تقرير يتشير</button>' +
        '<button class="pr-btn ghost" onclick="YN.prCopy()">انسخ التقرير</button></div>';
    }
    return h;
  }
  YN.parentReport = function (days, readonly) {
    var st = stats(days || 7);
    if (readonly) { APP.innerHTML = '<div class="ls-page">' + top('تقرير ولي الأمر', 'نسخة للقراءة فقط', 'YN.go(YN.home)') + parentBody(st, true) + '</div>'; window.scrollTo(0, 0); return; }
    YN.go(function () {
      var h = top('تقرير ولي الأمر', 'أرقام حقيقية من مذاكرة ابنك — دروس، دقة حل، ووقت.');
      h += parentBody(st, false) + '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };
  YN.prSend = function () {
    var ph = (document.getElementById('prPhone') || {}).value || '';
    ph = ph.replace(/[^\d]/g, '');
    if (ph.length < 10) { toast('اكتب رقم ولي الأمر الأول'); return; }
    if (ph.indexOf('0') === 0) ph = '2' + ph;
    LS('v2_parent_phone', (document.getElementById('prPhone') || {}).value || '');
    var txt = reportLines(stats(7)).join('\n');
    window.open('https://wa.me/' + ph + '?text=' + encodeURIComponent(txt), '_blank');
  };
  YN.prCopy = function () {
    var txt = reportLines(stats(7)).join('\n');
    try { navigator.clipboard.writeText(txt); toast('اتنسخ — الصقه في أي مكان'); } catch (e) { toast('مش قادر أنسخ هنا'); }
  };
  YN.prLink = function () {
    var txt = reportLines(stats(7)).join(' | ');
    var b64 = '';
    try { b64 = btoa(unescape(encodeURIComponent(txt))); } catch (e) { b64 = ''; }
    var url = location.origin + location.pathname + '#rep=' + b64;
    try { navigator.clipboard.writeText(url); toast('لينك التقرير اتنسخ'); } catch (e) { toast('اللينك: ' + url.slice(0, 60) + '…'); }
  };
  function readHashReport() {
    var m = (location.hash || '').match(/^#rep=(.+)$/);
    if (!m) return false;
    try {
      var txt = decodeURIComponent(escape(atob(m[1])));
      var box = document.createElement('div');
      box.className = 'ls-page';
      box.innerHTML = top('تقرير ولي الأمر', 'نسخة مشتركة — للقراءة فقط', 'location.hash=\'\';YN.go(YN.home)') +
        '<div class="pr-card"><pre class="pr-pre">' + esc(txt.split(' | ').join('\n')) + '</pre></div></div>';
      APP.innerHTML = box.innerHTML;
      window.scrollTo(0, 0);
      return true;
    } catch (e) { return false; }
  }
  setTimeout(readHashReport, 900);
  try {
    var _tries = 0;
    var _guard = setInterval(function () {
      _tries++;
      if ((location.hash || '').indexOf('#rep=') !== 0) { clearInterval(_guard); return; }
      if (!document.querySelector('.pr-card')) readHashReport();
      if (_tries > 30) clearInterval(_guard);
    }, 400);
  } catch (e) { }
  try {
    var _home = YN.home;
    YN.home = function () {
      var r = _home ? _home.apply(null, arguments) : null;
      if ((location.hash || '').indexOf('#rep=') === 0) setTimeout(readHashReport, 60);
      return r;
    };
  } catch (e) { }

  /* ============ ٢) امتحان وزاري بتايمر ============ */
  var GOV = { i: 0, mins: 90, n: 20, run: null, iv: null };
  function govPool(i) {
    var out = [];
    var G = window.GOV_PAPERS || {};
    var paper = G[S()[i] && S()[i].id];
    if (paper && paper.length) return paper.slice();
    S()[i] && (S()[i].u || []).forEach(function (u, j) {
      (u.l || []).forEach(function (l, k) {
        try { (YN.qAll ? YN.qAll(i, j, k) : []).forEach(function (q) { if (q && q[0] && q[1]) out.push(q); }); } catch (e) { }
      });
    });
    return out;
  }
  YN.govExam = function () {
    YN.go(function () {
      var h = top('امتحان وزاري بتايمر', 'ورقة كاملة بعدّاد وقت رسمي وتصحيح ودرجة.');
      h += '<div class="gv-note">' + ic('warn', 14) + ' الامتحان تدريبي على نمط الوزارة: الأسئلة من منهجك، مش ورقة وزارية رسمية. مكان أي ورقة حقيقية جاهز.</div>';
      h += '<div class="gv-pick">' + S().map(function (s, i) {
        return '<button class="gv-sub" onclick="YN.govPick(' + i + ')"><b>' + esc(s.ar || s.n) + '</b><small>' + (s.u || []).length + ' وحدة</small></button>';
      }).join('') + '</div></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };
  YN.govPick = function (i) {
    GOV.i = i;
    YN.go(function () {
      var h = top(subjName(i), 'اختار مدة الامتحان وعدد الأسئلة.', 'YN.govExam()');
      h += '<div class="gv-time">' + [60, 90, 120].map(function (m) {
        return '<button class="' + (GOV.mins === m ? 'on' : '') + '" onclick="YN.govMins(' + m + ')">' + m + ' دقيقة</button>';
      }).join('') + '</div>';
      h += '<div class="gv-time">' + [10, 20, 30].map(function (n) {
        return '<button class="' + (GOV.n === n ? 'on' : '') + '" onclick="YN.govN(' + n + ')">' + n + ' سؤال</button>';
      }).join('') + '</div>';
      var pool = govPool(i);
      h += '<div class="gv-note">متاح في المادة دي: ' + pool.length + ' سؤال من بنك المنهج.</div>';
      h += '<button class="pr-btn" onclick="YN.govStart()">' + ic('play', 16) + ' ابدأ الامتحان</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };
  YN.govMins = function (m) { GOV.mins = m; YN.govPick(GOV.i); };
  YN.govN = function (n) { GOV.n = n; YN.govPick(GOV.i); };
  YN.govStart = function () {
    var pool = govPool(GOV.i);
    if (!pool.length) { toast('مفيش أسئلة كفاية في المادة دي'); return; }
    pool = pool.slice().sort(function () { return Math.random() - 0.5; }).slice(0, GOV.n);
    GOV.run = { qs: pool, n: 0, ans: {}, left: GOV.mins * 60, t0: Date.now(), name: subjName(GOV.i) };
    govQ();
    clearInterval(GOV.iv);
    GOV.iv = setInterval(function () {
      if (!GOV.run) { clearInterval(GOV.iv); return; }
      GOV.run.left--;
      var el = document.getElementById('gvT');
      if (el) el.textContent = fmtT(GOV.run.left);
      if (GOV.run.left <= 0) { clearInterval(GOV.iv); toast('الوقت خلص'); YN.govSubmit(); }
    }, 1000);
  };
  function fmtT(s) {
    var m = Math.floor(s / 60), x = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (x < 10 ? '0' : '') + x;
  }
  function govQ() {
    var r = GOV.run; if (!r) return;
    if (r.n >= r.qs.length) return YN.govSubmit();
    var item = r.qs[r.n];
    var opts = [item[1]].concat(item.slice(2)).map(function (o) { return { o: o, k: Math.random() }; }).sort(function (a, b) { return a.k - b.k; }).map(function (x) { return x.o; });
    YN.go(function () {
      var h = '<div class="ex-top"><button class="ex-bk" onclick="YN.govQuit()">' + ic('back', 18) + '</button>' +
        '<div class="ex-tt"><b>سؤال ' + (r.n + 1) + ' من ' + r.qs.length + '</b><small>' + esc(r.name) + '</small></div>' +
        '<span class="gv-clock" id="gvT">' + fmtT(r.left) + '</span></div>';
      h += '<div class="ex-prog"><i style="width:' + Math.round(r.n / r.qs.length * 100) + '%"></i></div>';
      h += '<div class="ex-wrap"><div class="ex-q"><small>' + esc(r.name) + '</small><b dir="auto">' + esc(item[0]) + '</b></div>';
      h += '<div class="ex-opts">' + opts.map(function (o) {
        var on = r.ans[r.n] === o;
        return '<button class="ex-opt' + (on ? ' on' : '') + '" dir="auto" onclick="YN.govAns(' + JSON.stringify(o).replace(/"/g, '&quot;') + ',this)">' + esc(o) + '</button>';
      }).join('') + '</div>';
      h += '<button class="ex-main" onclick="YN.govNext()">' + (r.n === r.qs.length - 1 ? 'سلّم الورقة' : 'التالي ←') + '</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
  YN.govAns = function (o, el) {
    if (!GOV.run) return;
    GOV.run.ans[GOV.run.n] = o;
    var p = el.parentNode;
    Array.prototype.forEach.call(p.querySelectorAll('.ex-opt'), function (x) { x.className = 'ex-opt'; });
    el.className = 'ex-opt on';
  };
  YN.govNext = function () { if (!GOV.run) return; GOV.run.n++; govQ(); };
  YN.govQuit = function () { if (GOV.run && !confirm2('تسيب الامتحان؟')) return; GOV.run = null; clearInterval(GOV.iv); YN.govExam(); };
  function confirm2(m) { try { return window.confirm(m); } catch (e) { return true; } }
  YN.govSubmit = function () {
    var r = GOV.run; if (!r) return;
    clearInterval(GOV.iv);
    var score = 0, wrong = [];
    r.qs.forEach(function (item, n) {
      if (r.ans[n] === item[1]) score++;
      else wrong.push({ q: item[0], right: item[1], mine: r.ans[n] || '', subj: r.name });
    });
    var res = JS('v2_results', []);
    res.push({ name: r.name + ' — امتحان بتايمر', score: score, total: r.qs.length, at: Date.now() });
    LS('v2_results', JSON.stringify(res.slice(-30)));
    wrong.forEach(function (w) { YN.srsAdd(w.q, w.right, w.mine, w.subj); });
    var used = GOV.mins * 60 - Math.max(0, r.left);
    GOV.run = null;
    YN.go(function () {
      var pct = Math.round(score / r.qs.length * 100);
      var h = top('نتيجة الامتحان', r.name, 'YN.govExam()');
      h += '<div class="ex-score"><div class="ex-ring" style="--p:' + pct + '"><b>' + pct + '%</b></div>' +
        '<div class="ex-score-d"><b>' + score + ' من ' + r.qs.length + '</b><small>الوقت المستخدم ' + fmtT(used) + ' من ' + GOV.mins + ' دقيقة</small></div></div>';
      h += '<div class="gv-note">' + (wrong.length ? 'الأخطاء (' + wrong.length + ') اتسجلت في مراجعة الأخطاء وهترجع لك على فترات.' : 'مفيش أخطاء — تمام.') + '</div>';
      h += r.qs.map(function (item, n) {
        var ok = r.ans[n] === item[1];
        return '<div class="ex-rev' + (ok ? ' ok' : '') + '"><b dir="auto">' + (n + 1) + '. ' + esc(item[0]) + '</b>' +
          '<div class="ex-rev-a"><span>إجابتك</span><b dir="auto">' + esc(r.ans[n] || 'سايب') + '</b></div>' +
          (ok ? '' : '<div class="ex-rev-a right"><span>الصح</span><b dir="auto">' + esc(item[1]) + '</b></div>') + '</div>';
      }).join('');
      h += '<button class="pr-btn" onclick="YN.srs()">راجع أخطاءك دلوقتي</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };

  /* ============ ٥) مراجعة متباعدة للأسئلة ============ */
  var SRSBOX = [1, 3, 7, 30, 60];
  function srsAll() { return JS('v2_srs', {}); }
  function srsSave(o) { LS('v2_srs', JSON.stringify(o)); }
  YN.srsAdd = function (q, right, mine, subj) {
    if (!q) return;
    var all = srsAll(), key = String(q).slice(0, 80);
    var cur = all[key] || { box: 0, seen: 0, ok: 0, q: q, right: right, subj: subj || '' };
    cur.seen++; cur.mine = mine || ''; cur.subj = subj || cur.subj;
    cur.box = 0; cur.due = addDays(1);
    all[key] = cur; srsSave(all);
  };
  YN.srs = function () {
    YN.go(function () {
      var all = srsAll(), t = day(), due = [], later = 0;
      Object.keys(all).forEach(function (k) { if ((all[k].due || '') <= t) due.push(all[k]); else later++; });
      var h = top('مراجعة الأخطاء', 'كل سؤال غلطت فيه بيرجع بعد 1 / 3 / 7 / 30 يوم — بالحساب مش لما تفتكر.');
      h += '<div class="pc-hb"><div class="pc-hb-l"><b>' + due.length + ' سؤال</b><small>مستحق النهارده</small></div>' +
        '<div class="pc-hb-r"><b>' + later + '</b><small>مستني دوره</small></div></div>';
      if (!due.length) h += '<div class="mj-empty"><b>مفيش أسئلة مستحقة النهارده</b><small>أي غلطة في امتحان بتتحول لسؤال هنا، وبيرجع في ميعاده.</small></div>' +
        (later ? '<button class="pr-btn ghost" onclick="YN.srsQuiz(true)">راجع الـ' + later + ' سؤال اللي عندك دلوقتي</button>' : '');
      else h += '<div class="pr-list">' + due.slice(0, 30).map(function (x, n) {
        return '<div class="pr-row"><div class="pr-r-top"><b dir="auto">' + esc(String(x.q).slice(0, 110)) + '</b><small>' + esc(x.subj || '') + ' · مستوى ' + ((x.box || 0) + 1) + '</small></div>' +
          '<div class="ex-rev-a right"><span>الصح</span><b dir="auto">' + esc(x.right) + '</b></div></div>';
      }).join('') + '</div>';
      h += '<button class="pr-btn" onclick="YN.srsQuiz()">ابدأ المراجعة (' + due.length + ')</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };
  var SQ = { list: [], n: 0 };
  YN.srsQuiz = function (force) {
    var all = srsAll(), t = day();
    SQ.list = Object.keys(all).filter(function (k) { return force || (all[k].due || '') <= t; }).map(function (k) { return { k: k, v: all[k] }; });
    SQ.n = 0;
    if (!SQ.list.length) { toast('مفيش أسئلة مستحقة'); return; }
    srsQ();
  };
  function srsQ() {
    if (SQ.n >= SQ.list.length) { toast('خلصت المراجعة'); return YN.srs(); }
    var it = SQ.list[SQ.n];
    YN.go(function () {
      var h = top('مراجعة الأخطاء', (SQ.n + 1) + ' من ' + SQ.list.length, 'YN.srs()');
      h += '<div class="rv-card"><small>' + esc(it.v.subj || '') + '</small><b dir="auto">' + esc(it.v.q) + '</b>' +
        '<div class="rv-ans" id="sqA" style="display:none"><p dir="auto">الصح: ' + esc(it.v.right) + '</p></div>' +
        '<button class="rv-btn" id="sqB" onclick="YN.srsShow()">وريني الإجابة</button></div>';
      h += '<div class="rv-row"><button class="rv-no" onclick="YN.srsGrade(0)">صعبة</button><button class="rv-yes" onclick="YN.srsGrade(1)">عرفتها</button></div></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
  YN.srsShow = function () { var a = document.getElementById('sqA'), b = document.getElementById('sqB'); if (a) a.style.display = 'block'; if (b) b.style.display = 'none'; };
  YN.srsGrade = function (ok) {
    var it = SQ.list[SQ.n]; if (!it) return;
    var all = srsAll(), cur = all[it.k] || it.v;
    if (ok) { cur.ok = (cur.ok || 0) + 1; cur.box = Math.min(SRSBOX.length - 1, (cur.box || 0) + 1); }
    else cur.box = 0;
    cur.due = addDays(SRSBOX[cur.box] || 1);
    all[it.k] = cur; srsSave(all);
    SQ.n++; srsQ();
  };

  /* ============ ٣) سؤال جوه الفيديو ============ */
  function vqKey(v) { return 'v2_vq_' + v.id; }
  YN.vidHook = function (el, v) {
    if (!el || !v || el.__vq) return;
    el.__vq = 1;
    var i = v.s_i, j = v.u, k = v.l;
    var qs = [];
    try { qs = (YN.qAll ? YN.qAll(i, j, k) : []) || []; } catch (e) { qs = []; }
    if (!qs.length) return;
    var done = JS(vqKey(v), []);
    var cues = [0.25, 0.55, 0.8].map(function (p, n) { return { p: p, q: qs[n % qs.length], n: n }; })
      .filter(function (c) { return done.indexOf(c.n) < 0; });
    if (!cues.length) return;
    var fired = {};
    el.addEventListener('timeupdate', function () {
      if (!el.duration) return;
      var p = el.currentTime / el.duration;
      cues.forEach(function (c) {
        if (fired[c.n] || p < c.p) return;
        fired[c.n] = 1;
        el.pause();
        showVQ(el, v, c);
      });
    });
  };
  function showVQ(el, v, c) {
    var item = c.q;
    var opts = [item[1]].concat(item.slice(2));
    var m = document.createElement('div');
    m.className = 'ls-modal';
    m.innerHTML = '<div class="ls-sheet vq-sheet"><b class="vq-t">سؤال قبل ما تكمّل</b>' +
      '<p class="vq-q" dir="auto">' + esc(item[0]) + '</p>' +
      '<div class="vq-opts">' + opts.map(function (o, n) {
        return '<button class="vq-opt" onclick="YN.vqAns(this,' + JSON.stringify(o).replace(/"/g, '&quot;') + ',' + JSON.stringify(item[1]).replace(/"/g, '&quot;') + ',' + c.n + ',\'' + v.id + '\')" dir="auto">' + esc(o) + '</button>';
      }).join('') + '</div></div>';
    document.body.appendChild(m);
  }
  YN.vqAns = function (btn, chosen, right, n, vid) {
    if (chosen !== right) {
      btn.className = 'vq-opt no';
      toast('مش الصح — جرّب تاني');
      return;
    }
    btn.className = 'vq-opt yes';
    var key = 'v2_vq_' + vid, done = JS(key, []);
    if (done.indexOf(n) < 0) done.push(n);
    LS(key, JSON.stringify(done));
    var m = document.querySelector('.ls-modal'); if (m) m.remove();
    var v = document.querySelector('video');
    if (v) v.play();
  };

  /* ============ ٤) جدول مذاكرة بيظبط نفسه ============ */
  function planLoad() { return JS('v2_autoplan', null); }
  function planSave(p) { LS('v2_autoplan', JSON.stringify(p)); }
  function lessonsLeft() {
    var done = JS('v2_done', {}), out = [];
    S().forEach(function (s, i) {
      (s.u || []).forEach(function (u, j) {
        (u.l || []).forEach(function (l, k) {
          if (!done[i + '-' + j + '-' + k]) out.push({ i: i, j: j, k: k, t: l[0], subj: subjName(i) });
        });
      });
    });
    return out;
  }
  function examBoost() {
    var ex = JS('v2_exams', []), map = {};
    ex.forEach(function (e) {
      var d = Math.round((new Date(e.date) - new Date()) / 86400000);
      if (d < 0) return;
      S().forEach(function (s, i) {
        if (String(e.name || '').indexOf(subjName(i)) >= 0) map[i] = Math.min(map[i] == null ? 999 : map[i], d);
      });
    });
    return map;
  }
  YN.autoPlan = function (perDay) {
    var cap = perDay || (planLoad() || {}).cap || 3;
    var P = planLoad();
    var left = lessonsLeft();
    var boost = examBoost();
    var today = day();
    if (!P || P.cap !== cap) P = { cap: cap, start: today, doneDays: {}, builtAt: today };
    /* أيام فاتت من غير تنفيذ: اللي فات بيتوزع من تاني */
    var pool = left.slice().sort(function (a, b) {
      var ba = boost[a.i] == null ? 999 : boost[a.i], bb = boost[b.i] == null ? 999 : boost[b.i];
      if (ba !== bb) return ba - bb;
      return 0;
    });
    var days = [], idx = 0;
    for (var d = 0; d < 14 && idx < pool.length; d++) {
      var date = addDays(d);
      var items = pool.slice(idx, idx + cap); idx += cap;
      days.push({ date: date, items: items });
    }
    P.days = days; P.builtAt = today; planSave(P);
    if (perDay) { YN.planView(); return; }
    YN.go(function () {
      var h = top('جدول المذاكرة', 'بيتظبط لوحده: اللي فات بيتوزع، ومواد الامتحان بتتقدّم.');
      var todays = (P.days || []).filter(function (x) { return x.date === today; })[0];
      h += '<div class="pc-hb"><div class="pc-hb-l"><b>' + (todays ? todays.items.length : 0) + ' درس</b><small>مهام النهارده</small></div>' +
        '<div class="pc-hb-r"><b>' + left.length + '</b><small>درس فاضل في المنهج</small></div></div>';
      h += '<div class="gv-time">' + [2, 3, 5].map(function (n) {
        return '<button class="' + (cap === n ? 'on' : '') + '" onclick="YN.autoPlan(' + n + ')">' + n + ' دروس/يوم</button>';
      }).join('') + '</div>';
      h += '<div class="pr-list">' + (P.days || []).slice(0, 7).map(function (d) {
        var isT = d.date === today;
        return '<div class="pr-row' + (isT ? ' pr-today' : '') + '"><div class="pr-r-top"><b>' + (isT ? 'النهارده' : d.date) + '</b><small>' + d.items.length + ' درس</small></div>' +
          d.items.map(function (it) {
            return '<div class="pl-item"><span class="pl-dot"></span><b dir="auto">' + esc(it.t) + '</b><small>' + esc(it.subj) + '</small>' +
              '<button class="pl-go" onclick="YN.go(function(){YN.lesson(' + it.i + ',' + it.j + ',' + it.k + ')})">افتح</button></div>';
          }).join('') + '</div>';
      }).join('') + '</div>';
      h += '<button class="pr-btn" onclick="YN.planICS()">' + ic('cal', 16) + ' حط الجلسات في تقويم الموبايل</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };
  YN.planView = function () { YN.autoPlan((planLoad() || {}).cap || 3); };
  YN.planICS = function () {
    var P = planLoad() || { days: [] };
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Zaker Ma3i//Plan//AR', 'CALSCALE:GREGORIAN'];
    (P.days || []).slice(0, 14).forEach(function (d, n) {
      var dt = d.date.replace(/-/g, '');
      var title = 'مذاكرة: ' + d.items.map(function (x) { return x.t; }).join(' + ');
      lines.push('BEGIN:VEVENT', 'UID:zaker-' + dt + '-' + n + '@zaker', 'DTSTAMP:' + dt + 'T060000Z',
        'DTSTART;VALUE=DATE:' + dt, 'DTEND;VALUE=DATE:' + addDays(1, d.date).replace(/-/g, ''),
        'SUMMARY:' + title.slice(0, 120), 'END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'zaker-plan.ics';
    document.body.appendChild(a); a.click(); a.remove();
    toast('ملف التقويم نزل — افتحه يضيف الجلسات');
  };

  /* ============ ربط الأزرار في الرئيسية ============ */
  window.YN_COMP = { parentReport: 1, govExam: 1, srs: 1, autoPlan: 1 };
})();
