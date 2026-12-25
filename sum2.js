/* ذاكر معي — التلخيص والملازم: منشئ ملخصات + ملازم + مراجعات + لمّ المادة + ملخصاتي وملازمي */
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
  function uniq(a) { var o = []; a.forEach(function (x) { if (x && o.indexOf(x) < 0) o.push(x); }); return o; }

  var IC = {
    note: '<path d="M6 3.5h9l4 4v13H6z"/><path d="M15 3.5V8h4"/><path d="M9 12h6M9 15.5h4"/>',
    book: '<path d="M4 5.5A2 2 0 0 1 6 3.5h13v17H6a2 2 0 0 0-2 2z"/><path d="M4 5.5v15"/>',
    exam: '<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8.5 8.5h7M8.5 12.5h7M8.5 16.5h4"/>',
    folder: '<path d="M3.5 7.5A2 2 0 0 1 5.5 5.5h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
    list: '<path d="M4 6.5h16M4 12h16M4 17.5h10"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    check: '<path d="M4.5 12.5l5 5L20 6.5"/>',
    star: '<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4l-5.6 2.9 1.1-6.2L3 9.7l6.2-.9z"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
    layers: '<path d="M12 3.5l8.5 4.5L12 12.5 3.5 8z"/><path d="M3.5 12.5L12 17l8.5-4.5M3.5 16.5L12 21l8.5-4.5"/>',
    tag: '<path d="M11 3.5H4v7l9.5 9.5 7-7z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
    scale: '<path d="M12 4v16M6 8h12M6 8l-2.5 6h5zM18 8l-2.5 6h5z"/>',
    bulb: '<path d="M9 17.5h6M10 21h4"/><path d="M12 3.5a6 6 0 0 0-3.5 10.8V16h7v-1.7A6 6 0 0 0 12 3.5z"/>'
  };
  function ic(n, s, w) { s = s || 20; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }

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
  var DEF = /(هي |هو |تعريف|يعني|بمعنى|قاعدة|قانون|ملاحظة|مهم|لازم|أساس|اساس|يتكون|تتكون|بتتكون)/;
  var CMP = /(أما|بينما|بين |الفرق|مقابل|على عكس|في حين)/;

  function lessonParas(i, j, k) { var l = S[i].u[j].l[k]; return paras(l && l[1]); }
  function lessonQs(i, j, k) { var l = S[i].u[j].l[k]; return (l && l[2]) || []; }


  /* ---------- ملخصات الكتاب العربي (BSUM) ---------- */
  function bsum(i, j, k) {
    try {
      var m = window.BSUM || {};
      var v = m[i + '-' + j + '-' + k];
      if (!v) return '';
      var d = document.createElement('div');
      d.innerHTML = String(v).replace(/<br\s*\/?>/gi, '\n');
      var tx = (d.textContent || '').replace(/\s+/g, ' ').trim();
      tx = tx.replace(/^[^\u0600-\u06FF]{0,6}/, '').replace(/^الملخص\s*[:：]\s*/, '').trim();
      return tx;
    } catch (e) { return ''; }
  }
  function bsumSents(i, j, k) {
    var t = bsum(i, j, k);
    if (!t) return [];
    return sents(t).filter(function (x) { return x.length > 6; });
  }

  /* ---------- الأدوات ---------- */
  var GROUPS = [
    {
      t: 'منشئ الملخصات', ic: 'note', c: '#0F6E56', tools: [
        { id: 'sumLesson', t: 'ملخص درس', d: 'الدرس كله في صفحة', scope: 'lesson' },
        { id: 'sumUnit', t: 'ملخص باب', d: 'وحدة كاملة ملخصة', scope: 'unit' },
        { id: 'sumSubject', t: 'ملخص مادة', d: 'المادة في ملخص واحد', scope: 'subject' }
      ]
    },
    {
      t: 'منشئ الملازم', ic: 'book', c: '#7B3FE4', tools: [
        { id: 'handExplain', t: 'ملزمة شرح', d: 'شرح الدرس كامل', scope: 'lesson' },
        { id: 'handSolve', t: 'ملزمة حل', d: 'الأسئلة وإجابتها', scope: 'lesson' },
        { id: 'handDrill', t: 'ملزمة تدريبات', d: 'أسئلة للتدريب', scope: 'lesson' }
      ]
    },
    {
      t: 'منشئ المراجعات', ic: 'moon', c: '#CF3A4E', tools: [
        { id: 'revSubject', t: 'مراجعة منهج', d: 'المنهج كله في نقاط', scope: 'subject' },
        { id: 'revNight', t: 'ليلة الامتحان', d: 'أهم اللي تراجعه', scope: 'lesson' },
        { id: 'revBrief', t: 'خلاصة', d: 'ورقة واحدة', scope: 'lesson' },
        { id: 'revFold', t: 'مطوية', d: 'نقاط قصيرة للطبع', scope: 'lesson' }
      ]
    },
    {
      t: 'لمّ المادة', ic: 'layers', c: '#B4552D', tools: [
        { id: 'colInfo', t: 'بنك المعلومات', d: 'كل معلومة في سطر', scope: 'lesson' },
        { id: 'colDef', t: 'بنك التعريفات', d: 'كل مصطلح بتعريفه', scope: 'lesson' },
        { id: 'colCmp', t: 'بنك المقارنات', d: 'الفروق في جدول', scope: 'lesson' }
      ]
    },
    {
      t: 'ملازم الحل', ic: 'exam', c: '#2D8C9E', tools: [
        { id: 'qaBank', t: 'سؤال وجواب', d: 'أسئلة الدرس بإجابتها', scope: 'lesson' },
        { id: 'qaBlank', t: 'ملزمة أسئلة', d: 'أسئلة بدون إجابة', scope: 'lesson' }
      ]
    }
  ];
  function toolById(id) {
    var out = null;
    GROUPS.forEach(function (g) { g.tools.forEach(function (t) { if (t.id === id) out = t; }); });
    return out;
  }

  var SM = null;
  function reset() { SM = { tool: null, i: null, j: null, k: null, tone: 'green' }; return SM; }

  function shell(title, sub, back) {
    return '<div class="sm-top">' + (back ? '<button class="sm-bk" onclick="' + back + '">' + ic('back', 18) + '</button>' : '<span style="width:38px"></span>') +
      '<div class="sm-tt"><b>' + esc(title) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</div><span style="width:38px"></span></div>';
  }

  /* ---------- الهَب ---------- */
  function hub() {
    YN.go(function () {
      var h = shell('التلخيص والملازم', 'لخص درسك وجهز ملزمتك', null);
      h += '<div class="sm-wrap">';
      h += '<div class="sm-hero"><b>ملخصك وملزمتك في دقيقة</b><p>اختار الأداة، حدد الدرس، وطلع ورقة جاهزة للمذاكرة أو الطبع.</p>' +
        '<button class="sm-hero-b" onclick="YN.smMine()">ملخصاتي وملازمي ' + ic('chev', 14) + '</button></div>';
      GROUPS.forEach(function (g) {
        h += '<div class="sm-sec"><span class="sm-gi" style="background:' + g.c + '1A;color:' + g.c + '">' + ic(g.ic, 17) + '</span><b>' + g.t + '</b></div>';
        h += '<div class="sm-tools">' + g.tools.map(function (t) {
          return '<button class="sm-tool" onclick="YN.smTool(\'' + t.id + '\')"><b>' + t.t + '</b><small>' + t.d + '</small></button>';
        }).join('') + '</div>';
      });
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }

  /* ---------- stepper ---------- */
  function steps(n) {
    var names = ['الدرس', 'المحتوى', 'الشكل'];
    var h = '<div class="sm-steps">';
    for (var i = 1; i <= 3; i++) {
      h += '<div class="sm-st' + (i < n ? ' done' : '') + (i === n ? ' on' : '') + '"><i>' + (i < n ? '✓' : ad(i)) + '</i><span>' + names[i - 1] + '</span></div>';
      if (i < 3) h += '<em></em>';
    }
    return h + '</div>';
  }

  function start(id) {
    if (!SM) reset();
    SM.tool = id;
    YN.go(function () {
      var t = toolById(id) || { t: 'أداة', scope: 'lesson' };
      var h = shell(t.t, 'الدرس ← المحتوى ← الشكل', 'YN.summaries()');
      h += '<div class="sm-wrap">' + steps(1);
      h += '<p class="sm-hint">اختار ' + (t.scope === 'lesson' ? 'المادة والدرس' : t.scope === 'unit' ? 'المادة والوحدة' : 'المادة') + '</p>';
      h += S.map(function (s, i) {
        return '<button class="sm-row" onclick="YN.smSubject(' + i + ')"><span class="sm-ci" style="background:#0F6E561A;color:#0F6E56">' + ic('book', 18) + '</span>' +
          '<div><b dir="auto">' + esc(s.ar || s.n) + '</b><small>' + ad(s.u.length) + ' وحدة</small></div>' + ic('chev', 16) + '</button>';
      }).join('');
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
  function units() {
    YN.go(function () {
      var t = toolById(SM.tool), s = S[SM.i];
      var h = shell(t.t, 'اختار الوحدة', 'YN.smTool(\'' + SM.tool + '\')');
      h += '<div class="sm-wrap">' + steps(1);
      s.u.forEach(function (u, j) {
        h += '<button class="sm-row" onclick="YN.smUnit(' + j + ')"><span class="sm-ci" style="background:#7B3FE41A;color:#7B3FE4">' + ic('folder', 18) + '</span>' +
          '<div><b dir="auto">' + esc(u.n) + '</b><small>' + ad(u.l.length) + ' ' + (u.l.length === 1 ? 'درس' : (u.l.length === 2 ? 'درسان' : (u.l.length <= 10 ? 'دروس' : 'درسًا'))) + '</small></div>' + ic('chev', 16) + '</button>';
      });
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
  function lessons() {
    YN.go(function () {
      var t = toolById(SM.tool), u = S[SM.i].u[SM.j];
      var h = shell(t.t, 'اختار الدرس', 'YN.smUnits()');
      h += '<div class="sm-wrap">' + steps(1);
      u.l.forEach(function (l, k) {
        h += '<button class="sm-row" onclick="YN.smLesson(' + k + ')"><span class="sm-ci" style="background:#F2B5441A;color:#B4552D">' + ic('note', 18) + '</span>' +
          '<div><b dir="auto">' + esc(l[0]) + '</b><small>' + ad((l[2] || []).length) + ' سؤال · ' + ad(paras(l[1]).length) + ' فقرة</small></div>' + ic('chev', 16) + '</button>';
      });
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }

  /* خطوة ٢: المحتوى */
  function content() {
    YN.go(function () {
      var t = toolById(SM.tool);
      var where = SM.k != null ? S[SM.i].u[SM.j].l[SM.k][0] : SM.j != null ? S[SM.i].u[SM.j].n : (S[SM.i].ar || S[SM.i].n);
      var h = shell(t.t, where, 'YN.smBack()');
      h += '<div class="sm-wrap">' + steps(2);
      h += '<div class="sm-sum"><div class="sm-srow"><span>الأداة</span><b>' + t.t + '</b></div>' +
        '<div class="sm-srow"><span>المصدر</span><b dir="auto">' + esc(where) + '</b></div>' +
        '<div class="sm-srow"><span>المحتوى</span><b>' + esc(contentKind(SM.tool)) + '</b></div></div>';
      h += '<div class="sm-note">' + ic('spark', 17) + '<span>المحتوى بيتبني من نص الدرس وأسئلته اللي في المنهج، مش من النت.</span></div>';
      h += '<button class="sm-main" onclick="YN.smStep3()">التالي ←</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
  function contentKind(id) {
    var map = {
      sumLesson: 'زبدة + عناوين + نقاط', sumUnit: 'ملخص لكل درس في الوحدة', sumSubject: 'خطوط عامة لكل وحدة',
      handExplain: 'شرح الدرس كامل', handSolve: 'الأسئلة وإجابتها', handDrill: 'أسئلة للتدريب',
      revSubject: 'أهم نقاط المنهج', revNight: 'أهم ١٠ نقاط + أسئلة متوقعة', revBrief: 'خلاصة في ورقة', revFold: 'نقاط قصيرة',
      colInfo: 'معلومة في سطر', colDef: 'مصطلح + تعريف', colCmp: 'مقارنات في جدول',
      qaBank: 'سؤال وجواب', qaBlank: 'أسئلة بدون إجابة'
    };
    return map[id] || 'ملخص';
  }

  /* خطوة ٣: الشكل */
  function shape() {
    YN.go(function () {
      var t = toolById(SM.tool);
      var h = shell(t.t, 'الشكل', 'YN.smContent()');
      h += '<div class="sm-wrap">' + steps(3);
      h += '<div class="sm-sec"><b>الشكل</b><small>بص على المعاينة قبل الحفظ</small></div>';
      h += '<div class="sm-tones">' + [['green', 'أخضر', '#0F6E56'], ['purple', 'بنفسجي', '#7B3FE4'], ['plain', 'أبيض للطبع', '#5C6B72']].map(function (x) {
        return '<button class="sm-tone' + (SM.tone === x[0] ? ' on' : '') + '" onclick="YN.smTone(\'' + x[0] + '\')"><i style="background:' + x[2] + '"></i>' + x[1] + '</button>';
      }).join('') + '</div>';
      h += '<button class="sm-main" onclick="YN.smBuild()">اعمل الملخص</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }

  /* ---------- التوليد ---------- */
  function buildDoc() {
    var id = SM.tool, i = SM.i, j = SM.j, k = SM.k;
    var title = '', blocks = [];
    function H(t) { blocks.push({ k: 'h', t: t }); }
    function P(t) { blocks.push({ k: 'p', t: t }); }
    function B(list) { blocks.push({ k: 'b', t: list }); }
    function N(t) { blocks.push({ k: 'n', t: t }); }
    function T(head, rows) { blocks.push({ k: 't', t: head, rows: rows }); }

    var bs = (k != null) ? bsumSents(i, j, k) : [];
    if (bs.length && (id === 'sumLesson' || id === 'revNight' || id === 'revBrief' || id === 'revFold' || id === 'handExplain' || id === 'colInfo' || id === 'colDef')) {
      title = (id === 'sumLesson' ? 'ملخص: ' : id === 'revNight' ? 'ليلة الامتحان: ' : id === 'revBrief' ? 'خلاصة: ' : id === 'revFold' ? 'مطوية: ' : id === 'handExplain' ? 'ملزمة شرح: ' : id === 'colInfo' ? 'بنك المعلومات: ' : 'بنك التعريفات: ') + S[i].u[j].l[k][0];
      H('الزبدة');
      P(bs[0]);
      var rest = bs.slice(1);
      if (rest.length) {
        var groups = Math.min(6, Math.max(1, Math.ceil(rest.length / 2)));
        var per = Math.ceil(rest.length / groups);
        for (var a2 = 0, n0 = 0; a2 < rest.length && n0 < groups; a2 += per, n0++) {
          H('القسم ' + ad(n0 + 1));
          B(rest.slice(a2, a2 + per));
        }
      }
      var qs0 = lessonQs(i, j, k).slice(0, 5);
      if (qs0.length && (id === 'revNight' || id === 'handExplain')) { H('أسئلة على الدرس'); B(qs0.map(function (q) { return q[0] + '  ←  ' + q[1]; })); }
      blocks.push({ k: 'src', t: 'ملخص الكتاب' });
    } else if (id === 'sumLesson' || id === 'revNight' || id === 'revBrief' || id === 'revFold') {
      var ps = lessonParas(i, j, k), ss = [];
      ps.forEach(function (p) { sents(p).forEach(function (s) { if (s.length > 8) ss.push(s); }); });
      ss = uniq(ss);
      title = (id === 'sumLesson' ? 'ملخص: ' : id === 'revNight' ? 'ليلة الامتحان: ' : id === 'revBrief' ? 'خلاصة: ' : 'مطوية: ') + S[i].u[j].l[k][0];
      H('الزبدة');
      P(ss.slice(0, 2).join(' '));
      if (id === 'revFold') {
        H('نقاط سريعة');
        B(ss.slice(0, 8).map(function (s) { return s.length > 90 ? s.slice(0, 88) + '…' : s; }));
      } else if (id === 'revBrief') {
        H('أهم النقاط');
        B(ss.slice(0, 6).map(function (s) { return s.length > 120 ? s.slice(0, 118) + '…' : s; }));
        N('لو خلصت الست نقاط دول تقدر تدخل الامتحان.');
      } else if (id === 'revNight') {
        H('أهم ١٠ نقاط');
        B(ss.slice(0, 10).map(function (s) { return s.length > 120 ? s.slice(0, 118) + '…' : s; }));
        var qs = lessonQs(i, j, k).slice(0, 5);
        if (qs.length) { H('أسئلة متوقعة'); B(qs.map(function (q) { return q[0] + '  ←  ' + q[1]; })); }
      } else {
        var groups = Math.min(6, Math.max(2, Math.ceil(ss.length / 3)));
        var per = Math.ceil(ss.length / groups);
        for (var a = 0, n = 0; a < ss.length && n < groups; a += per, n++) {
          H('القسم ' + ad(n + 1));
          B(ss.slice(a, a + per));
        }
        if (!ss.length) N('الدرس ده نصه قصير، افتح الشرح الكامل من صفحة الدرس.');
      }
    } else if (id === 'sumUnit' || id === 'sumSubject') {
      var unitIdx = id === 'sumUnit' ? [j] : S[i].u.map(function (_, x) { return x; });
      title = (id === 'sumUnit' ? 'ملخص باب: ' + S[i].u[j].n : 'ملخص مادة: ' + (S[i].ar || S[i].n));
      unitIdx.forEach(function (uj) {
        H(S[i].u[uj].n);
        S[i].u[uj].l.forEach(function (l) {
          var ss = [];
          sents(paras(l[1]).join(' ')).forEach(function (s) { ss.push(s); });
          var first = ss.slice(0, 2).join(' ');
          B([l[0] + (first ? ': ' + (first.length > 150 ? first.slice(0, 148) + '…' : first) : '')]);
        });
      });
    } else if (id === 'handExplain') {
      title = 'ملزمة شرح: ' + S[i].u[j].l[k][0];
      var ps2 = lessonParas(i, j, k);
      ps2.forEach(function (p, n2) { H('فقرة ' + ad(n2 + 1)); P(p); });
      if (!ps2.length) N('مفيش نص شرح للدرس ده.');
    } else if (id === 'handSolve' || id === 'qaBank') {
      title = (id === 'handSolve' ? 'ملزمة حل: ' : 'سؤال وجواب: ') + S[i].u[j].l[k][0];
      var qs2 = lessonQs(i, j, k);
      if (!qs2.length) N('مفيش أسئلة جاهزة للدرس ده.');
      qs2.forEach(function (q, n3) { H('سؤال ' + ad(n3 + 1)); P(q[0]); B(['الإجابة: ' + q[1]]); });
    } else if (id === 'handDrill' || id === 'qaBlank') {
      title = (id === 'handDrill' ? 'ملزمة تدريبات: ' : 'ملزمة أسئلة: ') + S[i].u[j].l[k][0];
      var qs3 = lessonQs(i, j, k);
      if (!qs3.length) N('مفيش أسئلة جاهزة للدرس ده.');
      qs3.forEach(function (q, n4) { P(ad(n4 + 1) + '. ' + q[0]); });
      if (qs3.length) N('اكتب إجاباتك في مسودة وبعدين راجعها من «سؤال وجواب».');
    } else if (id === 'colDef') {
      title = 'بنك التعريفات: ' + S[i].u[j].l[k][0];
      var defs = [];
      lessonParas(i, j, k).forEach(function (p) { sents(p).forEach(function (s) { if (DEF.test(s)) defs.push(s); }); });
      defs = uniq(defs).slice(0, 20);
      if (!defs.length) N('الدرس ده مفيهوش تعريفات صريحة في النص.');
      defs.forEach(function (d, n5) { N(ad(n5 + 1) + '. ' + d); });
    } else if (id === 'colCmp') {
      title = 'بنك المقارنات: ' + S[i].u[j].l[k][0];
      var cmps = [];
      lessonParas(i, j, k).forEach(function (p) { sents(p).forEach(function (s) { if (CMP.test(s)) cmps.push(s); }); });
      cmps = uniq(cmps).slice(0, 10);
      if (!cmps.length) N('مفيش مقارنات صريحة في نص الدرس.');
      cmps.forEach(function (c) { N(c); });
    } else if (id === 'colInfo') {
      title = 'بنك المعلومات: ' + S[i].u[j].l[k][0];
      var infos = [];
      lessonParas(i, j, k).forEach(function (p) { sents(p).forEach(function (s) { infos.push(s.length > 130 ? s.slice(0, 128) + '…' : s); }); });
      infos = uniq(infos).slice(0, 25);
      if (!infos.length) N('مفيش معلومات كفاية في نص الدرس.');
      infos.forEach(function (x, n6) { N(ad(n6 + 1) + '. ' + x); });
    } else if (id === 'revSubject') {
      title = 'مراجعة منهج: ' + (S[i].ar || S[i].n);
      S[i].u.forEach(function (u) {
        H(u.n);
        B(u.l.map(function (l) { var s0 = sents(paras(l[1]).join(' '))[0] || ''; return l[0] + (s0 ? ': ' + (s0.length > 110 ? s0.slice(0, 108) + '…' : s0) : ''); }));
      });
    }
    var srcText = aiText({ i: i, j: j, k: k });
    var hasSrc = blocks.some(function (b) { return b.k === 'src'; });
    var doc = { id: 'doc-' + Date.now(), tool: id, toolName: toolById(id).t, title: title, i: i, j: j, k: k, tone: SM.tone, blocks: blocks, at: Date.now(), lang: hasSrc ? 'ar' : (arRatio(srcText) < 0.35 ? 'en' : 'ar') };
    var list = JS('v2_docs', []);
    list.unshift(doc);
    LS('v2_docs', JSON.stringify(list.slice(0, 60)));
    return doc;
  }

  function view(doc, isNew) {
    YN.go(function () {
      var tone = doc.tone || 'green';
      var h = shell(doc.toolName || 'ملخص', doc.title, 'YN.smMine()');
      h += '<div class="sm-wrap">';
      if (isNew) h += '<div class="sm-ok">' + ic('check', 17) + '<span>اتحفظ في «ملخصاتي وملازمي».</span></div>';
      h += '<div class="sm-doc ' + tone + '"><div class="sm-doc-h"><b dir="auto">' + esc(doc.title) + '</b><small>' + ad(doc.blocks.length) + ' قسم · ' + new Date(doc.at).toLocaleDateString('ar-EG') + '</small></div>';
      if (doc.lang === 'en') {
        h += '<div class="sm-note">' + ic('spark', 17) + '<span>نص الدرس الأصلي إنجليزي، فالمحتوى اللي تحت اتولّد بالعربي من السيرفر.</span></div>';
      }
      if (doc.ai && doc.ai !== 'err' && doc.ai !== 'loading') {
        h += '<div class="sm-ai"><div class="sm-ai-h">' + ic('spark', 16) + '<b dir="auto">' + esc(doc.ai.title || 'ملخص بالذكاء الاصطناعي') + '</b></div>' +
          '<ul>' + doc.ai.points.map(function (x) { return '<li dir="auto">' + esc(x) + '</li>'; }).join('') + '</ul>' +
          '<small>متولّد من نص الدرس، راجعه قبل ما تعتمد عليه.</small></div>';
      } else if (doc.ai === 'loading') {
        h += '<div class="sm-ai loading">' + ic('spark', 16) + '<span>بيجهز ملخص بالذكاء الاصطناعي…</span></div>';
      } else if (doc.ai === 'err') {
        h += '<div class="sm-ai err">' + ic('spark', 16) + '<span>الملخص العربي مش راضي يجهز دلوقتي. جرّب تاني بعد شوية.</span></div>';
        if (doc.lang === 'en') {
          h += '<h4>النص الأصلي</h4><div class="sm-n">' + esc(aiText(doc).slice(0, 1200)) + '</div>';
        }
      }
      var blocks = doc.lang === 'en' ? [] : doc.blocks;
      blocks.forEach(function (b) {
        if (b.k === 'src') return;
        if (b.k === 'h') h += '<h4 dir="auto">' + esc(b.t) + '</h4>';
        else if (b.k === 'p') h += '<p dir="auto">' + esc(b.t) + '</p>';
        else if (b.k === 'n') h += '<div class="sm-n" dir="auto">' + esc(b.t) + '</div>';
        else if (b.k === 'b') h += '<ul>' + b.t.map(function (x) { return '<li dir="auto">' + esc(x) + '</li>'; }).join('') + '</ul>';
      });
      h += '</div>';
      h += '<button class="sm-main" onclick="window.print()">اطبع أو احفظ PDF</button>';
      h += '<button class="sm-ghost sm-wide" onclick="YN.smMine()">كل ملخصاتي</button>';
      h += '<button class="sm-ghost sm-wide" onclick="YN.smDel(\'' + doc.id + '\')">امسح الملخص ده</button>';
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
      if (AI_TOOLS[doc.tool] && doc.ai === undefined) aiSummarize(doc);
    });
  }

  function mine() {
    YN.go(function () {
      var list = JS('v2_docs', []);
      var h = shell('ملخصاتي وملازمي', ad(list.length) + ' ملف', 'YN.summaries()');
      h += '<div class="sm-wrap">';
      if (!list.length) h += '<div class="sm-empty">' + ic('folder', 34, 1.6) + '<b>لسه مفيش ملفات</b><small>اعمل أول ملخص من القسم اللي فوق وهيظهر هنا.</small></div>';
      list.forEach(function (d) {
        h += '<button class="sm-row" onclick="YN.smOpen(\'' + d.id + '\')"><span class="sm-ci" style="background:#7B3FE41A;color:#7B3FE4">' + ic('note', 18) + '</span>' +
          '<div><b dir="auto">' + esc(d.title) + '</b><small>' + esc(d.toolName) + ' · ' + new Date(d.at).toLocaleDateString('ar-EG') + '</small></div>' + ic('chev', 16) + '</button>';
      });
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }


  /* ---------- ملخص بالذكاء الاصطناعي (worker) ---------- */
  var AI_URL = 'https://yalla-nezaker-ai.yousefsayed1422011.workers.dev';
  var AI_TOOLS = { sumLesson: 1, sumUnit: 1, sumSubject: 1, revBrief: 1, revNight: 1, revFold: 1, handExplain: 1, handSolve: 1, handDrill: 1, revSubject: 1, colInfo: 1, colDef: 1, colCmp: 1, qaBank: 1, qaBlank: 1 };
  function aiText(doc) {
    var i = doc.i, j = doc.j, k = doc.k;
    try {
      if (k != null) return S[i].u[j].l[k][0] + '\n' + paras(S[i].u[j].l[k][1]).join('\n');
      if (j != null) {
        var out = [S[i].u[j].n];
        S[i].u[j].l.forEach(function (l) { out.push(l[0]); out.push(paras(l[1]).join(' ')); });
        return out.join('\n');
      }
      var o2 = [S[i].ar || S[i].n];
      S[i].u.forEach(function (u) { o2.push(u.n); u.l.forEach(function (l) { o2.push(l[0]); }); });
      return o2.join('\n');
    } catch (e) { return ''; }
  }
  var AI_INSTR = 'رجّع كل المحتوى بالعربية الفصحى المبسطة. أي مصطلح إنجليزي اكتبه عربي وبين قوسين إنجليزي لو لازم. اجعل النقاط جمل قصيرة واضحة.\n\n';
  function arRatio(t) {
    var ar = (String(t).match(/[\u0600-\u06FF]/g) || []).length;
    var la = (String(t).match(/[A-Za-z]/g) || []).length;
    return la === 0 ? 1 : ar / (ar + la);
  }
  function aiSummarize(doc) {
    var txt = (AI_INSTR + aiText(doc)).slice(0, 7000);
    if (!txt) { doc.ai = 'err'; save(doc); return; }
    doc.ai = 'loading'; save(doc);
    var xhr = new XMLHttpRequest();
    xhr.open('POST', AI_URL, true);
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.timeout = 45000;
    xhr.onload = function () {
      try {
        var r = JSON.parse(xhr.responseText);
        var sm = r && r.data && r.data.summary;
        if (r.ok && sm && sm.points && sm.points.length) {
          doc.ai = { title: sm.title || '', points: sm.points.slice(0, 12) };
        } else { doc.ai = 'err'; }
      } catch (e) { doc.ai = 'err'; }
      save(doc); redraw(doc);
    };
    xhr.onerror = xhr.ontimeout = function () { doc.ai = 'err'; save(doc); redraw(doc); };
    xhr.send(JSON.stringify({ text: txt }));
  }
  function save(doc) {
    var list = JS('v2_docs', []).map(function (x) { return x.id === doc.id ? doc : x; });
    LS('v2_docs', JSON.stringify(list));
  }
  function redraw(doc) { view(doc, false); }

  /* ---------- تصدير ---------- */
  YN.summaries = hub;
  YN.smTool = start;
  YN.smSubject = function (i) { SM.i = i; SM.j = null; SM.k = null; units(); };
  YN.smUnits = units;
  YN.smUnit = function (j) {
    SM.j = j; SM.k = null;
    var t = toolById(SM.tool);
    if (t.scope === 'lesson') return lessons();
    content();
  };
  YN.smLesson = function (k) { SM.k = k; content(); };
  YN.smContent = content;
  YN.smBack = function () {
    var t = toolById(SM.tool);
    if (t.scope === 'lesson') return lessons();
    return units();
  };
  YN.smStep3 = shape;
  YN.smTone = function (t) { SM.tone = t; shape(); };
  YN.smBuild = function () { var d = buildDoc(); view(d, true); };
  YN.smMine = mine;
  YN.smOpen = function (id) { var d = (JS('v2_docs', []) || []).filter(function (x) { return x.id === id; })[0]; if (d) view(d, false); };
  YN.smDel = function (id) {
    var list = (JS('v2_docs', []) || []).filter(function (x) { return x.id !== id; });
    LS('v2_docs', JSON.stringify(list)); toast('اتمسح'); mine();
  };
})();
