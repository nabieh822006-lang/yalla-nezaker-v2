/* ذاكر معي — الواجب والامتحانات: هيرو المنقذ + ٦ كروت امتحن نفسك + ٣ كروت حل وضحّح + stepper ٤ خطوات */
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
    bolt: '<path d="M13 3L5 13h5l-1 8 8-10h-5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M18.5 5.5l-1.4 1.4M6.9 17.1l-1.4 1.4"/>',
    book: '<path d="M4 5.5A2 2 0 0 1 6 3.5h13v17H6a2 2 0 0 0-2 2z"/><path d="M4 5.5v15"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
    wheel: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6L6 18"/>',
    cam: '<path d="M3.5 8.5h3l1.5-2h8l1.5 2h3v10h-17z"/><circle cx="12" cy="13" r="3.2"/>',
    check: '<path d="M4.5 12.5l5 5L20 6.5"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    file: '<path d="M6 3.5h9l4 4v13H6z"/><path d="M15 3.5V8h4"/>',
    shield: '<path d="M12 3l7 3v6c0 5-3.2 7.5-7 9-3.8-1.5-7-4-7-9V6z"/>',
    star: '<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4l-5.6 2.9 1.1-6.2L3 9.7l6.2-.9z"/>'
  };
  function ic(n, s, w) { s = s || 20; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }

  /* ---------- حالة ---------- */
  var EX = null;
  function reset() {
    EX = { type: 'shamel', src: null, i: null, j: null, k: null, shape: 'وزارة', count: 10, wheel: false };
    return EX;
  }

  var TYPES = [
    { id: 'saree3', t: 'سريع', d: '٥ أسئلة على حاجة صغيرة', n: 5, ic: 'bolt', c: '#F2B544' },
    { id: 'mom', t: 'الموم', d: 'امتحان يومي قصير', n: 10, ic: 'sun', c: '#0F6E56' },
    { id: 'shamel', t: 'شامل', d: 'امتحان من الباب كله', n: 20, ic: 'book', c: '#7B3FE4' },
    { id: 'talmee3', t: 'تلميع', d: 'أسئلة على اللي غلطت فيه', n: 10, ic: 'spark', c: '#CF3A4E' },
    { id: 'bswtk', t: 'بصوتك', d: 'اقرا السؤال بصوتك وجاوب', n: 5, ic: 'mic', c: '#2D8C9E' },
    { id: 'wheel', t: 'عجلة الأسئلة', d: 'سؤال عشوائي مع كل لفة', n: 1, ic: 'wheel', c: '#B4552D' }
  ];

  /* ---------- الشاشة الرئيسية ---------- */
  function shell(title, sub, backFn) {
    return '<div class="ex-top">' + (backFn ? '<button class="ex-bk" onclick="' + backFn + '">' + ic('back', 18) + '</button>' : '<span style="width:38px"></span>') +
      '<div class="ex-tt"><b>' + esc(title) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</div><span style="width:38px"></span></div>';
  }

  function pick() {
    YN.go(function () {
      var h = shell('الواجب والامتحانات', 'حل واجبك واختبر نفسك', null);
      h += '<div class="ex-wrap">';
      /* الهيرو */
      h += '<div class="ex-hero"><div class="ex-hero-l"><b>المنقذ</b><p>لمّ المادة درس درس لحد ما تخلص</p>' +
        '<button class="ex-hero-b" onclick="YN.exStart(\'monqez\')">ابدأ ' + ic('chev', 15) + '</button></div>' +
        '<div class="ex-hero-i">' + ic('shield', 46, 1.6) + '</div></div>';
      /* امتحن نفسك */
      h += '<div class="ex-sec"><b>امتحن نفسك</b><small>اختار نوع الامتحان وامتحن على طول</small></div>';
      h += '<div class="ex-grid">' + TYPES.map(function (x) {
        return '<button class="ex-card" onclick="YN.exType(\'' + x.id + '\')"><span class="ex-ci" style="background:' + x.c + '1A;color:' + x.c + '">' + ic(x.ic, 20) + '</span>' +
          '<b>' + x.t + '</b><small>' + x.d + '</small></button>';
      }).join('') + '</div>';
      /* حل وضحّح */
      h += '<div class="ex-sec"><b>حل وضحّح</b><small>واجب مصوّر، امتحان من كتابك، أو تصحيح إجابتك</small></div>';
      h += '<div class="ex-grid">' +
        '<button class="ex-card" onclick="YN.exCam()"><span class="ex-ci" style="background:#7B3FE41A;color:#7B3FE4">' + ic('cam', 20) + '</span><b>صور الواجب</b><small>صوّر الصفحة وسيب الباقي علينا</small></button>' +
        '<button class="ex-card" onclick="YN.exBook()"><span class="ex-ci" style="background:#0F6E561A;color:#0F6E56">' + ic('book', 20) + '</span><b>حل امتحان من كتابك</b><small>اختار الدرس وحل أسئلته</small></button>' +
        '<button class="ex-card" onclick="YN.exCorrect()"><span class="ex-ci" style="background:#CF3A4E1A;color:#CF3A4E">' + ic('pen', 20) + '</span><b>صحح إجابتي</b><small>اكتب سؤالك وإجابتك</small></button>' +
        '</div>';
      /* آخر امتحان */
      var res = JS('v2_results', []);
      if (res.length) {
        var last = res[res.length - 1];
        h += '<div class="ex-sec"><b>آخر امتحان</b></div><div class="ex-last"><div><b dir="auto">' + esc(last.name) + '</b><small>' + ad(last.score) + ' من ' + ad(last.total) + '</small></div>' +
          '<span class="ex-chip">' + Math.round(last.score / Math.max(1, last.total) * 100) + '%</span></div>';
      }
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }

  /* ---------- stepper ---------- */
  function stepHead(n) {
    var names = ['على إيه؟', 'الأسئلة', 'شامل', 'جاهز'];
    var h = '<div class="ex-steps">';
    for (var i = 1; i <= 4; i++) {
      h += '<div class="ex-st' + (i < n ? ' done' : '') + (i === n ? ' on' : '') + '"><i>' + (i < n ? '✓' : ad(i)) + '</i><span>' + names[i - 1] + '</span></div>';
      if (i < 4) h += '<em></em>';
    }
    return h + '</div>';
  }

  function typeName(id) { var t = null; TYPES.forEach(function (x) { if (x.id === id) t = x; }); return t; }

  /* خطوة ١: الامتحان على إيه */
  function step1() {
    YN.go(function () {
      if (!EX) reset();
      var h = shell('امتحن نفسك', 'على إيه؟', 'YN.exPick()');
      h += '<div class="ex-wrap">' + stepHead(1);
      h += '<p class="ex-hint">الامتحان على إيه؟ اختار واحدة وامتحن على طول</p>';
      h += '<div class="ex-src">' +
        src('monhagi', 'book', 'منهجي', 'وحدة أو كذا درس', EX.src === 'monhagi') +
        src('lesson', 'file', 'درس واحد', 'لحد ٥ صفحات', EX.src === 'lesson') +
        src('file', 'file', 'ملزمة أو ملف', 'PDF أو صور', EX.src === 'file') +
        '</div>';
      h += '<div class="ex-or"><span>أو</span></div>';
      h += '<button class="ex-wheel" onclick="YN.exWheel()"><span class="ex-ci" style="background:#B4552D1A;color:#B4552D">' + ic('wheel', 20) + '</span>' +
        '<div><b>عجلة الأسئلة</b><small>سؤال عشوائي مع كل لفة</small></div>' + ic('chev', 16) + '</button>';
      h += '<button class="ex-main" onclick="YN.exNext1()">اختار من فوق ←</button>';
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
  function src(id, icon, t, d, on) {
    return '<button class="ex-src-c' + (on ? ' on' : '') + '" onclick="YN.exSrc(\'' + id + '\')"><span class="ex-ci" style="background:#0F6E561A;color:#0F6E56">' + ic(icon, 20) + '</span>' +
      '<div><b>' + t + '</b><small>' + d + '</small></div><span class="ex-radio' + (on ? ' on' : '') + '"></span></button>';
  }

  /* اختيار المادة / الوحدة / الدرس */
  function subjects() {
    YN.go(function () {
      var h = shell('اختار المادة', EX && EX.src === 'lesson' ? 'وبعدها الدرس' : 'وبعدها الوحدة', 'YN.exStep1()');
      h += '<div class="ex-wrap">' + stepHead(1);
      h += S.map(function (s, i) {
        return '<button class="ex-row" onclick="YN.exSubject(' + i + ')"><span class="ex-ci" style="background:#7B3FE41A;color:#7B3FE4">' + ic('book', 18) + '</span>' +
          '<div><b dir="auto">' + esc(s.ar || s.n) + '</b><small>' + ad(s.u.length) + ' وحدة</small></div>' + ic('chev', 16) + '</button>';
      }).join('');
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
  function units() {
    YN.go(function () {
      var s = S[EX.i];
      var h = shell(s.ar || s.n, EX.src === 'lesson' ? 'اختار الوحدة' : 'اختار الوحدة', 'YN.exSubjects()');
      h += '<div class="ex-wrap">' + stepHead(1);
      if (EX.src !== 'lesson') h += '<button class="ex-row" onclick="YN.exUnit(-1)"><span class="ex-ci" style="background:#F2B5441A;color:#B4552D">' + ic('star', 18) + '</span><div><b>المنهج كله</b><small>أسئلة من كل الوحدات</small></div>' + ic('chev', 16) + '</button>';
      s.u.forEach(function (u, j) {
        h += '<button class="ex-row" onclick="YN.exUnit(' + j + ')"><span class="ex-ci" style="background:#0F6E561A;color:#0F6E56">' + ic('file', 18) + '</span>' +
          '<div><b dir="auto">' + esc(u.n) + '</b><small>' + ad(u.l.length) + ' ' + (u.l.length === 1 ? 'درس' : (u.l.length === 2 ? 'درسان' : (u.l.length <= 10 ? 'دروس' : 'درسًا'))) + '</small></div>' + ic('chev', 16) + '</button>';
      });
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
  function lessons() {
    YN.go(function () {
      var s = S[EX.i], u = s.u[EX.j];
      var h = shell(u.n, 'اختار الدرس', 'YN.exUnits()');
      h += '<div class="ex-wrap">' + stepHead(1);
      u.l.forEach(function (l, k) {
        h += '<button class="ex-row" onclick="YN.exLesson(' + k + ')"><span class="ex-ci" style="background:#7B3FE41A;color:#7B3FE4">' + ic('file', 18) + '</span>' +
          '<div><b dir="auto">' + esc(l[0]) + '</b><small>' + ad((l[2] || []).length) + ' سؤال جاهز</small></div>' + ic('chev', 16) + '</button>';
      });
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }

  /* خطوة ٢: شكل الأسئلة والعدد */
  function step2() {
    YN.go(function () {
      var t = typeName(EX.type) || TYPES[2];
      var h = shell('امتحن نفسك', t.t, 'YN.exStep1()');
      h += '<div class="ex-wrap">' + stepHead(2);
      h += '<div class="ex-chip-row"><span class="ex-chip">النوع: ' + t.t + ' · ' + t.d + '</span><button class="ex-ghost" onclick="YN.exStep1()">غيّر</button></div>';
      h += '<div class="ex-sec"><b>شكل الأسئلة</b></div>';
      h += '<div class="ex-shapes">' + [['وزارة', 'زي امتحان الوزارة', 'أغلبها اختيار من متعدد'], ['كتاب', 'زي تمارين الكتاب', 'استخرج، معاني الكلمات، وضع'], ['طريقتي', 'على طريقتي', 'الأسئلة تطلع على شكل ملزمتك']].map(function (x) {
        return '<button class="ex-shape' + (EX.shape === x[0] ? ' on' : '') + '" onclick="YN.exShape(\'' + x[0] + '\')"><b>' + x[1] + '</b><small>' + x[2] + '</small></button>';
      }).join('') + '</div>';
      h += '<div class="ex-sec"><b>قد إيه؟</b></div>';
      h += '<div class="ex-counts">' + [10, 15, 20].map(function (n) {
        return '<button class="ex-count' + (EX.count === n ? ' on' : '') + '" onclick="YN.exCount(' + n + ')">' + ad(n) + ' سؤال</button>';
      }).join('') + '</div>';
      h += '<button class="ex-main" onclick="YN.exStep3()">التالي ←</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }

  /* خطوة ٣: شامل (ملخص الإعدادات) */
  function step3() {
    YN.go(function () {
      var t = typeName(EX.type) || TYPES[2];
      var scope = EX.src === 'lesson' ? ('درس: ' + S[EX.i].u[EX.j].l[EX.k][0])
        : EX.src === 'monhagi' ? ((S[EX.i].ar || S[EX.i].n) + (EX.j >= 0 ? ' — ' + S[EX.i].u[EX.j].n : ' — المنهج كله'))
          : 'ملزمة أو ملف';
      var h = shell('امتحن نفسك', 'شامل', 'YN.exStep2()');
      h += '<div class="ex-wrap">' + stepHead(3);
      h += '<div class="ex-sum">' +
        row('النوع', t.t) + row('على إيه', scope) + row('شكل الأسئلة', EX.shape === 'وزارة' ? 'زي امتحان الوزارة' : EX.shape === 'كتاب' ? 'زي تمارين الكتاب' : 'على طريقتي') +
        row('عدد الأسئلة', ad(EX.count) + ' سؤال') + row('المؤقت', 'بدون وقت') + '</div>';
      h += '<div class="ex-note">' + ic('shield', 17) + '<span>الأسئلة بتتولد من بنك أسئلة الدرس نفسه، مش من النت.</span></div>';
      h += '<button class="ex-main" onclick="YN.exStep4()">التالي ←</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
  function row(a, b) { return '<div class="ex-srow"><span>' + esc(a) + '</span><b dir="auto">' + esc(b) + '</b></div>'; }

  /* خطوة ٤: جاهز */
  function step4() {
    YN.go(function () {
      var pool = buildPool();
      var h = shell('امتحن نفسك', 'جاهز', 'YN.exStep3()');
      h += '<div class="ex-wrap">' + stepHead(4);
      h += '<div class="ex-ready"><div class="ex-ready-i">' + ic('check', 34, 2.4) + '</div><b>جاهز!</b><p>' + ad(Math.min(EX.count, pool.length)) + ' سؤال مستنيينك' + (pool.length < EX.count ? ' (البنك فيه ' + ad(pool.length) + ' بس)' : '') + '</p></div>';
      h += '<button class="ex-main" onclick="YN.exRun()">▶ ابدأ الامتحان</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }

  /* ---------- بناء الأسئلة ---------- */
  function buildPool() {
    var pool = [];
    if (!EX || EX.i == null) return pool;
    var s = S[EX.i];
    if (!s) return pool;
    function qsOf(i, j, k) {
      if (window.YN && window.YN.qAll) { try { return window.YN.qAll(i, j, k) || []; } catch (e) { } }
      try { return S[i].u[j].l[k][2] || []; } catch (e) { return []; }
    }
    if (EX.src === 'lesson') {
      qsOf(EX.i, EX.j, EX.k).forEach(function (q) { pool.push(q); });
    } else {
      s.u.forEach(function (u, uj) {
        if (EX.j >= 0 && uj !== EX.j) return;
        u.l.forEach(function (l, k) { qsOf(EX.i, uj, k).forEach(function (q) { pool.push(q); }); });
      });
    }
    return pool;
  }

  /* ---------- تشغيل الامتحان ---------- */
  function run() {
    var pool = buildPool().slice();
    if (!pool.length) { toast('مفيش أسئلة في النطاق ده، جرّب وحدة تانية'); return step1(); }
    pool.sort(function () { return Math.random() - 0.5; });
    var qs = pool.slice(0, Math.max(1, Math.min(EX.count, pool.length)));
    var name = EX.src === 'lesson' ? S[EX.i].u[EX.j].l[EX.k][0] : (S[EX.i].ar || S[EX.i].n) + (EX.j >= 0 ? ' — ' + S[EX.i].u[EX.j].n : ' — المنهج كله');
    EX.run = { qs: qs, n: 0, ans: {}, t0: Date.now(), name: name };
    q();
  }
  function q() {
    var r = EX.run;
    YN.go(function () {
      if (r.n >= r.qs.length) return result();
      var item = r.qs[r.n];
      var opts = [item[1]].concat(item.slice(2));
      opts = opts.map(function (o) { return { o: o, k: Math.random() }; }).sort(function (a, b) { return a.k - b.k; }).map(function (x) { return x.o; });
      r.opts = opts;
      var h = '<div class="ex-top"><button class="ex-bk" onclick="YN.exQuit()">' + ic('back', 18) + '</button>' +
        '<div class="ex-tt"><b>سؤال ' + ad(r.n + 1) + ' من ' + ad(r.qs.length) + '</b><small>' + esc(r.name) + '</small></div>' +
        '<span class="ex-chip" id="exT">' + ad(Math.floor((Date.now() - r.t0) / 1000)) + ' ث</span></div>';
      h += '<div class="ex-prog"><i style="width:' + Math.round(r.n / r.qs.length * 100) + '%"></i></div>';
      h += '<div class="ex-wrap">';
      h += '<div class="ex-q"><small>' + esc(r.name) + '</small><b dir="auto">' + esc(item[0]) + '</b></div>';
      h += '<div class="ex-opts">' + opts.map(function (o, oi) {
        var on = r.ans[r.n] === o;
        return '<button class="ex-opt' + (on ? ' on' : '') + '" dir="auto" onclick="YN.exAns(' + oi + ',this)">' + esc(o) + '</button>';
      }).join('') + '</div>';
      h += '<button class="ex-main" onclick="YN.exGo()">' + (r.n === r.qs.length - 1 ? 'خلّص الامتحان' : 'التالي ←') + '</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
      clearInterval(q._t);
      q._t = setInterval(function () {
        var el = document.getElementById('exT'); if (!el || !EX || !EX.run) return;
        el.textContent = ad(Math.floor((Date.now() - EX.run.t0) / 1000)) + ' ث';
      }, 1000);
    });
  }

  /* ---------- النتيجة ---------- */
  function result() {
    var r = EX.run, score = 0;
    r.qs.forEach(function (item, n) { if (r.ans[n] === item[1]) score++; });
    var res = JS('v2_results', []);
    try {
      if (YN.srsAdd) r.qs.forEach(function (item, n) { if (r.ans[n] !== item[1]) YN.srsAdd(item[0], item[1], r.ans[n] || '', r.name); });
    } catch (e) { }
    res.push({ name: r.name, score: score, total: r.qs.length, at: Date.now() });
    LS('v2_results', JSON.stringify(res.slice(-30)));
    YN.go(function () {
      var pct = Math.round(score / Math.max(1, r.qs.length) * 100);
      var h = shell('نتيجتك', r.name, 'YN.exPick()');
      h += '<div class="ex-wrap">';
      h += '<div class="ex-score"><div class="ex-ring" style="--p:' + pct + '"><b>' + ad(pct) + '%</b></div>' +
        '<div class="ex-score-d"><b>' + ad(score) + ' من ' + ad(r.qs.length) + '</b><small>' + (pct >= 80 ? 'ممتاز، ثبّت بمذاكرة تانية' : pct >= 50 ? 'كويس، راجع اللي غلط' : 'محتاج مراجعة، ابدأ بالغلط') + '</small></div></div>';
      h += '<div class="ex-sec"><b>مراجعة</b><small>كل سؤال وإجابته الصح</small></div>';
      h += r.qs.map(function (item, n) {
        var ok = r.ans[n] === item[1];
        return '<div class="ex-rev' + (ok ? ' ok' : '') + '"><b dir="auto">' + ad(n + 1) + '. ' + esc(item[0]) + '</b>' +
          '<div class="ex-rev-a"><span>إجابتك</span><b dir="auto">' + esc(r.ans[n] || 'مجابة') + '</b></div>' +
          (ok ? '' : '<div class="ex-rev-a right"><span>الصح</span><b dir="auto">' + esc(item[1]) + '</b></div>') + '</div>';
      }).join('');
      h += '<button class="ex-main" onclick="YN.exAgain()">جرّب تاني</button><button class="ex-ghost ex-wide" onclick="YN.exPick()">ارجع للقسم</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }

  /* ---------- عجلة الأسئلة ---------- */
  function wheel() {
    var h = '<div class="ex-sheet-bg" onclick="YN.exClose()"></div><div class="ex-sheet"><div class="ex-sh"><b>العجلة على إيه؟</b><button class="ex-x" onclick="YN.exClose()">×</button></div>' +
      '<button class="ex-row" onclick="YN.exWheelPick(\'monhagi\')"><span class="ex-ci" style="background:#0F6E561A;color:#0F6E56">' + ic('book', 18) + '</span><div><b>منهجي</b><small>سؤال من أي درس في المادة</small></div></button>' +
      '<button class="ex-row" onclick="YN.exWheelPick(\'lesson\')"><span class="ex-ci" style="background:#7B3FE41A;color:#7B3FE4">' + ic('file', 18) + '</span><div><b>درس واحد</b><small>سؤال من درس انت تختاره</small></div></button>' +
      '<button class="ex-row" onclick="YN.exWheelPick(\'file\')"><span class="ex-ci" style="background:#F2B5441A;color:#B4552D">' + ic('file', 18) + '</span><div><b>ملزمة أو ملف</b><small>محتاج ملف وأسئلة منه</small></div></button>' +
      '</div>';
    var w = document.createElement('div'); w.id = 'exSheet'; w.innerHTML = h; document.body.appendChild(w);
  }

  /* ---------- صحح إجابتي ---------- */
  var COR = null;
  function correct() {
    COR = { step: 1, q: '', a: '' };
    YN.go(function () {
      var h = shell('صحح إجابتي', 'السؤال ← إجابتك ← التصحيح', 'YN.exPick()');
      h += '<div class="ex-wrap"><div class="ex-steps small">' +
        ['السؤال', 'إجابتك', 'التصحيح'].map(function (n, i) {
          return '<div class="ex-st' + (i + 1 < COR.step ? ' done' : '') + (i + 1 === COR.step ? ' on' : '') + '"><i>' + (i + 1 < COR.step ? '✓' : ad(i + 1)) + '</i><span>' + n + '</span></div>' + (i < 2 ? '<em></em>' : '');
        }).join('') + '</div>';
      h += '<div class="ex-warn">' + ic('shield', 17) + '<span>التصحيح آلي ومحتاج مراجعة منك، متعتمدش عليه لوحده.</span></div>';
      h += '<div class="ex-field"><label>السؤال</label><textarea id="exQ" placeholder="اكتب نص السؤال...">' + esc(COR.q) + '</textarea></div>';
      h += '<div class="ex-field"><label>إجابتك</label><textarea id="exA" placeholder="اكتب إجابتك...">' + esc(COR.a) + '</textarea></div>';
      h += '<div class="ex-field"><label>المصدر (اختياري)</label><button class="ex-ghost ex-wide" onclick="YN.exCorSrc()">اختار مصدر</button></div>';
      h += '<button class="ex-main" onclick="YN.exCorGo()">التالي ←</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
  function correctResult() {
    var qtxt = String(COR.q || '').trim();
    var found = null;
    for (var i = 0; i < S.length && !found; i++) {
      for (var j = 0; j < S[i].u.length && !found; j++) {
        for (var k = 0; k < S[i].u[j].l.length && !found; k++) {
          (S[i].u[j].l[k][2] || []).forEach(function (it) {
            if (!found && qtxt && it[0] && (qtxt.indexOf(it[0].slice(0, 12)) >= 0 || it[0].indexOf(qtxt.slice(0, 12)) >= 0)) found = it;
          });
        }
      }
    }
    YN.go(function () {
      var h = shell('التصحيح', 'راجع واتأكد', 'YN.exCorrect()');
      h += '<div class="ex-wrap">';
      h += '<div class="ex-q"><small>سؤالك</small><b dir="auto">' + esc(COR.q || '—') + '</b></div>';
      h += '<div class="ex-q"><small>إجابتك</small><b dir="auto">' + esc(COR.a || '—') + '</b></div>';
      if (found) {
        var ok = String(COR.a).trim() === String(found[1]).trim();
        h += '<div class="ex-verdict ' + (ok ? 'ok' : 'no') + '">' + ic(ok ? 'check' : 'pen', 22) + '<div><b>' + (ok ? 'إجابتك صح' : 'الإجابة الصح') + '</b>' +
          '<small dir="auto">' + esc(found[1]) + '</small></div></div>';
        if (!ok) h += '<div class="ex-note">' + ic('spark', 17) + '<span>لقيت السؤال ده في بنك أسئلة المنهج، والإجابة الصح من الكتاب.</span></div>';
      } else {
        h += '<div class="ex-note warn">' + ic('shield', 17) + '<span>مش لاقي السؤال ده في بنك المنهج، والتصحيح الحر محتاج تشغيل الذكاء الاصطناعي. لحد ما نفعّله، اكتب سؤالك في «فهيم» وهو بيشرح لك.</span></div>';
        h += '<button class="ex-main" onclick="YN.go(function(){YN.c2ask?YN.c2ask():0});">اسأل فهيم</button>';
      }
      h += '<button class="ex-ghost ex-wide" onclick="YN.exCorrect()">صحح سؤال تاني</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }

  /* ---------- صور الواجب ---------- */
  function cam() {
    YN.go(function () {
      var h = shell('صور الواجب', 'ورقة واحدة زي الامتحان', 'YN.exPick()');
      h += '<div class="ex-wrap">';
      h += '<div class="ex-cam"><span class="ex-c1"></span><span class="ex-c2"></span><span class="ex-c3"></span><span class="ex-c4"></span>' +
        '<div class="ex-cam-i">' + ic('file', 48, 1.5) + '</div></div>';
      h += '<p class="ex-hint">دوس وصوّر الصفحة</p>';
      h += '<p class="ex-sub">صور الواجب وسيب الباقي علينا. ورقة واحدة زي الامتحان، كل سؤال برقمه وإجابته.</p>';
      h += '<label class="ex-main" for="exFile">صوّر الصفحة</label><input id="exFile" type="file" accept="image/*" capture="environment" style="display:none" onchange="YN.exCamPick(this)">';
      h += '<label class="ex-ghost ex-wide" for="exFile2">من الاستوديو</label><input id="exFile2" type="file" accept="image/*" style="display:none" onchange="YN.exCamPick(this)">';
      h += '<div id="exCamOut"></div></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
  function camPick(el) {
    var f = el.files && el.files[0]; if (!f) return;
    var url = URL.createObjectURL(f);
    var out = document.getElementById('exCamOut');
    if (out) out.innerHTML = '<div class="ex-photo"><img src="' + url + '" alt=""></div>' +
      '<div class="ex-note warn">' + ic('shield', 17) + '<span>قراءة الصفحة وحل الأسئلة تلقائيًا محتاجة تشغيل قراءة الصور بالذكاء الاصطناعي، وده مش مفعّل عندنا لسه. الصورة اتحمّلت وعندك في الملفات، وتقدر تكتب السؤال في «صحح إجابتي» أو تسأل فهيم.</span></div>';
  }

  /* ---------- حل امتحان من كتابك ---------- */
  function book() {
    EX = EX || reset(); EX.src = 'lesson';
    YN.exSubjects();
  }

  /* ---------- تصدير ---------- */
  YN.exPick = pick;
  YN.exType = function (id) { if (!EX) reset(); EX.type = id; var t = typeName(id); EX.count = t ? t.n : 10; if (id === 'wheel') { EX.wheel = true; return wheel(); } step1(); };
  YN.exSrc = function (id) { EX.src = id; step1(); };
  YN.exNext1 = function () { if (!EX.src) { toast('اختار الامتحان على إيه الأول'); return; } if (EX.src === 'file') { toast('الملفات محتاجة قراءة PDF/صور، اختار منهجي أو درس واحد'); return; } subjects(); };
  YN.exSubjects = subjects;
  YN.exSubject = function (i) { EX.i = i; EX.j = null; units(); };
  YN.exUnits = units;
  YN.exUnit = function (j) { EX.j = j; if (EX.src === 'lesson') return lessons(); step2(); };
  YN.exLessons = lessons;
  YN.exLesson = function (k) { EX.k = k; step2(); };
  YN.exStep1 = step1; YN.exStep2 = step2; YN.exStep3 = step3; YN.exStep4 = step4;
  YN.exShape = function (s) { EX.shape = s; step2(); };
  YN.exCount = function (n) { EX.count = n; step2(); };
  YN.exRun = run;
  YN.exAns = function (oi, el) {
    var r = EX.run; var item = r.qs[r.n];
    r.ans[r.n] = (r.opts || [])[oi];
    var p = el.parentNode;
    Array.prototype.forEach.call(p.querySelectorAll('.ex-opt'), function (o) { o.className = 'ex-opt'; });
    el.className = 'ex-opt on';
  };
  YN.exGo = function () {
    var r = EX.run;
    if (r.ans[r.n] === undefined) { toast('اختار إجابة الأول'); return; }
    r.n++; q();
  };
  YN.exQuit = function () { if (EX) EX.run = null; pick(); };
  YN.exAgain = function () { EX.count = EX.run ? EX.run.qs.length : EX.count; run(); };
  YN.exWheel = wheel;
  YN.exClose = function () { var s = document.getElementById('exSheet'); if (s) s.remove(); };
  YN.exWheelPick = function (src) { YN.exClose(); if (!EX) reset(); EX.src = src; EX.type = 'wheel'; EX.count = 1; if (src === 'file') { toast('الملفات محتاجة قراءة PDF/صور، اختار منهجي أو درس واحد'); return step1(); } subjects(); };
  YN.exCorrect = correct;
  YN.exCorGo = function () {
    var qq = document.getElementById('exQ'), aa = document.getElementById('exA');
    if (qq) COR.q = qq.value; if (aa) COR.a = aa.value;
    if (!COR.q.trim()) { toast('اكتب السؤال الأول'); return; }
    COR.step = 3; correctResult();
  };
  YN.exCorSrc = function () { toast('المصدر الاختياري: اربط الدرس من منهجي'); };
  YN.exCam = cam;
  YN.exCamPick = camPick;
  YN.exBook = book;

  /* استبدال شاشة القسم القديمة */
  YN.examPick = pick;

  /* اختصار: درب كتابك — امتحان سريع على مادة كاملة */
  YN.exQuick = function (i) {
    if (!EX) reset();
    EX.type = 'shamel'; EX.count = 10; EX.src = 'monhagi'; EX.i = i; EX.j = -1; EX.shape = 'وزارة';
    step2();
  };
  /* امتحان على درس واحد بكل أسئلته */
  YN.exLesson = function (i, j, k) {
    if (!EX) reset();
    EX.type = 'mom'; EX.count = 10; EX.src = 'lesson'; EX.i = i; EX.j = j; EX.k = k; EX.shape = 'وزارة';
    step2();
  };
})();


