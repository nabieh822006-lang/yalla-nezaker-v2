/* ذاكر معي — أدوات المذاكرة: هَب ١٢ أداة + آلة حاسبة علمية بشكل fx-991 */
(function () {
  'use strict';
  var APP = document.getElementById('app'), NAV = document.getElementById('nav');
  var YN = window.YN = window.YN || {};

  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function toast(m) { if (YN.toast) return YN.toast(m); }

  var IC = {
    back: '<path d="M15 5l-7 7 7 7"/>', calc: '<rect x="4.5" y="2.5" width="15" height="19" rx="2.5"/><rect x="7" y="5" width="10" height="4" rx="1"/><path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"/>',
    sel: '<path d="M8 4.5h8M12 4.5v15M8 19.5h8"/>', eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    words: '<path d="M5 5h6M8 5v14"/><path d="M13.5 19l3-9 3 9"/><path d="M14.6 16h3.8"/>', essay: '<path d="M5 3.5h9l5 5v12H5z"/><path d="M14 3.5v5h5"/>',
    translate: '<path d="M4 6h9M8.5 6v2c0 3-2 5.5-4.5 6.5"/><path d="M6 11c1.5 2 3.5 3 5.5 3.5"/><path d="M13 20l4-10 4 10M14.4 16.5h5.2"/>',
    dict: '<path d="M5 4.5h11a2 2 0 0 1 2 2v13H7a2 2 0 0 1-2-2z"/><path d="M8.5 8h6M8.5 12h4"/>',
    arabic: '<path d="M5 19c4-1 6-4 7-9M9 6c2 4 4 7 8 8"/><path d="M14 15c1 2 2 3 4 4"/>',
    inher: '<path d="M12 3v18M5 8h14"/><circle cx="12" cy="12" r="8.5"/>',
    pdf: '<path d="M6 3.5h9l4 4v13H6z"/><path d="M9 13h6M9 16.5h4"/>', img: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4.5 17l4.5-4 3.5 3 2.5-2 4 3.5"/>',
    timer: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 1.5M9.5 3h5"/>'
  };
  function ic(n, s, w) { s = s || 20; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }

  var TOOLS = [
    { id: 'sel', t: 'حدد واشرح', d: 'اشرح أي جزء من درسك', ic: 'sel', c: '#0F6E56', fn: function () { return 'YN.tSel()'; } },
    { id: 'cover', t: 'غطّي وافكّر', d: 'غطي واحفظ واسترجع', ic: 'eye', c: '#7B3FE4', fn: function () { return 'YN.tCover()'; } },
    { id: 'words', t: 'حفظ الكلمات', d: 'كلمات ومصطلحات', ic: 'words', c: '#CF3A4E', fn: function () { return 'YN.tPick()'; } },
    { id: 'essay', t: 'التدريب على المقالي', d: 'تدريب على الأسئلة المقالية', ic: 'essay', c: '#B4552D', fn: function () { return 'YN.tPdf()'; } },
    { id: 'calc', t: 'الآلة الحاسبة العلمية', d: 'زي fx-991 بالظبط', ic: 'calc', c: '#1F6FB2', fn: function () { return 'YN.calc()'; } },
    { id: 'translate', t: 'الترجمة', d: 'ترجم كلمة أو جملة', ic: 'translate', c: '#2D8C9E', fn: function () { return 'YN.tlTranslate()'; } },
    { id: 'dict', t: 'قاموس الكلمات', d: 'كلمة ومعناها ومثال', ic: 'dict', c: '#6A5ACD', fn: function () { return 'YN.tlDict()'; } },
    { id: 'arabic', t: 'الإعراب', d: 'تدريب على الإعراب', ic: 'arabic', c: '#0F6E56', fn: function () { return 'YN.tlErab()'; } },
    { id: 'pdf', t: 'أدوات الملفات', d: 'دمج وتقسيم وضغط PDF', ic: 'pdf', c: '#CF3A4E', fn: function () { return 'YN.tlPdfTools()'; } },
    { id: 'img', t: 'صور الورق PDF', d: 'حوّل صور لمستند', ic: 'img', c: '#B4552D', fn: function () { return 'YN.tlImgPdf()'; } },
    { id: 'timer', t: 'مؤقت المذاكرة', d: 'جلسة تركيز', ic: 'timer', c: '#1F6FB2', fn: function () { return 'YN.tlTimer()'; } }
  ];

  function hub() {
    YN.go(function () {
      var h = '<div class="tl-hdr"><button class="tl-back" onclick="YN.go(YN.home)">' + ic('back', 17) + '</button><b>أدوات المذاكرة</b><span style="width:34px"></span></div>';
      h += '<div class="tlw-wrap"><p class="tlw-sub">' + TOOLS.length + ' أداة تذاكر بيها وتخلص واجبك.</p><div class="tlw-grid">' + TOOLS.map(function (t) {
        return '<button class="tlw-card" onclick="' + t.fn() + '"><span class="tlw-i" style="background:' + t.c + '1A;color:' + t.c + '">' + ic(t.ic, 20) + '</span>' +
          '<b>' + t.t + '</b><small>' + t.d + '</small></button>';
      }).join('') + '</div></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }

  /* ================= الآلة الحاسبة ================= */
  var C = { expr: '', ans: 0, mem: 0, deg: true, shift: false, alpha: false, hist: JS('v2_calc_hist', []) };

  function tok(s) {
    var out = [], i = 0;
    var nums = /[0-9.]/;
    while (i < s.length) {
      var c = s.charAt(i);
      if (c === ' ') { i++; continue; }
      if (nums.test(c)) {
        var n = '';
        while (i < s.length && /[0-9.]/.test(s.charAt(i))) { n += s.charAt(i); i++; }
        out.push({ t: 'n', v: parseFloat(n) });
        continue;
      }
      if (/[a-zA-Z\u03C0\u221A]/.test(c)) {
        var w = '';
        while (i < s.length && /[a-zA-Z\u03C0\u221A]/.test(s.charAt(i))) { w += s.charAt(i); i++; }
        out.push({ t: 'f', v: w });
        continue;
      }
      if ('+-*/^%()'.indexOf(c) >= 0) { out.push({ t: 'o', v: c }); i++; continue; }
      throw new Error('bad');
    }
    return out;
  }
  var PREC = { '+': 1, '-': 1, '*': 2, '/': 2, '%': 2, '^': 3 };
  function toRPN(ts) {
    var out = [], ops = [];
    for (var i = 0; i < ts.length; i++) {
      var x = ts[i];
      if (x.t === 'n') out.push(x);
      else if (x.t === 'f') ops.push(x);
      else if (x.v === '(') ops.push(x);
      else if (x.v === ')') {
        while (ops.length && ops[ops.length - 1].v !== '(') out.push(ops.pop());
        ops.pop();
        if (ops.length && ops[ops.length - 1].t === 'f') out.push(ops.pop());
      } else {
        if (x.v === '-' && (i === 0 || (ts[i - 1].t === 'o' && ts[i - 1].v !== ')'))) { out.push({ t: 'n', v: 0 }); }
        while (ops.length && ops[ops.length - 1].t === 'o' && PREC[ops[ops.length - 1].v] >= PREC[x.v]) out.push(ops.pop());
        ops.push(x);
      }
    }
    while (ops.length) out.push(ops.pop());
    return out;
  }
  function evalRPN(rpn) {
    var st = [];
    rpn.forEach(function (x) {
      if (x.t === 'n') return st.push(x.v);
      if (x.t === 'f') {
        var a = st.pop(); if (a === undefined) throw new Error('x');
        var rad = C.deg ? a * Math.PI / 180 : a;
        var v = 0;
        switch (x.v.toLowerCase()) {
          case 'sin': v = Math.sin(rad); break;
          case 'cos': v = Math.cos(rad); break;
          case 'tan': v = Math.tan(rad); break;
          case 'log': v = Math.log(a) / Math.LN10; break;
          case 'ln': v = Math.log(a); break;
          case '√': case 'sqrt': v = Math.sqrt(a); break;
          case 'π': case 'pi': v = Math.PI; break;
          case 'e': v = Math.E; break;
          case 'ans': v = C.ans; break;
          case 'm': v = C.mem; break;
          default: throw new Error('fn');
        }
        return st.push(v);
      }
      var b = st.pop(), a2 = st.pop();
      if (a2 === undefined || b === undefined) throw new Error('x');
      switch (x.v) {
        case '+': st.push(a2 + b); break;
        case '-': st.push(a2 - b); break;
        case '*': st.push(a2 * b); break;
        case '/': st.push(a2 / b); break;
        case '%': st.push(a2 * b / 100); break;
        case '^': st.push(Math.pow(a2, b)); break;
      }
    });
    var r = st.pop();
    if (r === undefined || isNaN(r)) throw new Error('x');
    return r;
  }
  function fmt(n) {
    if (!isFinite(n)) return 'خطأ';
    var r = Math.round(n * 1e10) / 1e10;
    var s = String(r);
    if (s.indexOf('e') > 0) return r.toExponential(6);
    if (s.length > 14) return r.toPrecision(10).replace(/0+$/, '');
    return s;
  }
  function calcScreen() {
    YN.go(function () {
      var h = '<div class="calc-page">';
      h += '<div class="calc-top"><button class="calc-bk" onclick="YN.tools()">' + ic('back', 18) + '</button>' +
        '<b>الآلة الحاسبة العلمية</b>' +
        '<button class="calc-mode" onclick="YN.calcDeg()">' + (C.deg ? 'DEG' : 'RAD') + '</button></div>';
      h += '<div class="calc-body"><div class="calc-dev">';
      h += '<div class="calc-brand"><span>ذاكر معي</span><span class="calc-model">fx-991</span></div>';
      h += '<div class="calc-lcd"><div class="calc-flags">' + flags() + '</div>' +
        '<div class="calc-expr" dir="ltr">' + esc(C.expr) + '</div>' +
        '<div class="calc-res" dir="ltr" id="calcRes">0</div></div>';
      h += '<div class="calc-keys">' + keysHtml() + '</div>';
      h += '</div>';
      h += '<div class="calc-hist"><b>آخر العمليات</b>' + (C.hist.length ? C.hist.slice(0, 8).map(function (x) {
        return '<div class="calc-hrow"><span dir="ltr">' + esc(x.e) + ' = ' + esc(x.r) + '</span><button onclick="YN.calcUse(\'' + esc(x.r) + '\')">استخدم</button></div>';
      }).join('') : '<small>لسه مفيش عمليات</small>') + '</div>';
      h += '</div></div>';
      APP.innerHTML = h;
      if (NAV) NAV.style.display = 'none';
      window.scrollTo(0, 0);
    });
  }
  function k(label, cls, fn, sub) {
    return '<button class="calc-k ' + (cls || '') + '" onclick="' + fn + '">' + (sub ? '<i>' + sub + '</i>' : '') + '<b>' + label + '</b></button>';
  }
  function keysHtml() {
    return [
      k('SHIFT', 'sm', 'YN.calcShift()'), k('ALPHA', 'sm', 'YN.calcAlpha()'), k('MODE', 'sm', 'YN.calcDeg()'), k('AC', 'sm red', 'YN.calcAC()'), k('DEL', 'sm red', 'YN.calcDel()'),
      k('x²', 'fn', 'YN.calcIns(\'^\')'), k('x^', 'fn', 'YN.calcIns(\'^\')'), k('√', 'fn', 'YN.calcIns(\'√(\')'), k('log', 'fn', 'YN.calcIns(\'log(\')'), k('ln', 'fn', 'YN.calcIns(\'ln(\')'),
      k('sin', 'fn', 'YN.calcIns(\'sin(\')'), k('cos', 'fn', 'YN.calcIns(\'cos(\')'), k('tan', 'fn', 'YN.calcIns(\'tan(\')'), k('(', 'op', 'YN.calcIns(\'(\')'), k(')', 'op', 'YN.calcIns(\')\')'),
      k('a b/c', 'fn', 'YN.calcIns(\'/\')'), k('×10^x', 'fn', 'YN.calcIns(\'×10^\')'), k('π', 'fn', 'YN.calcIns(\'π\')'), k('e', 'fn', 'YN.calcIns(\'e\')'), k('%', 'op', 'YN.calcIns(\'%\')'),
      k('7', 'num', 'YN.calcIns(\'7\')'), k('8', 'num', 'YN.calcIns(\'8\')'), k('9', 'num', 'YN.calcIns(\'9\')'), k('÷', 'op', 'YN.calcIns(\'/\')'), k('M+', 'sm', 'YN.calcMPlus()'),
      k('4', 'num', 'YN.calcIns(\'4\')'), k('5', 'num', 'YN.calcIns(\'5\')'), k('6', 'num', 'YN.calcIns(\'6\')'), k('×', 'op', 'YN.calcIns(\'*\')'), k('STO', 'sm', 'YN.calcSto()'),
      k('1', 'num', 'YN.calcIns(\'1\')'), k('2', 'num', 'YN.calcIns(\'2\')'), k('3', 'num', 'YN.calcIns(\'3\')'), k('−', 'op', 'YN.calcIns(\'-\')'), k('RCL', 'sm', 'YN.calcRcl()'),
      k('0', 'num', 'YN.calcIns(\'0\')'), k('.', 'num', 'YN.calcIns(\'.\')'), k('Ans', 'fn', 'YN.calcIns(\'ans\')'), k('+', 'op', 'YN.calcIns(\'+\')'), k('=', 'eq', 'YN.calcEq()')
    ].join('');
  }
  function flags() {
    var out = '';
    if (C.shift) out += '<span class="on">S</span>';
    if (C.alpha) out += '<span class="on">A</span>';
    out += '<span class="on">' + (C.deg ? 'D' : 'R') + '</span>';
    if (C.mem) out += '<span class="on">M</span>';
    return out;
  }
  function refresh() {
    var e = document.querySelector('.calc-expr'); if (e) e.innerHTML = esc(C.expr);
    var f = document.querySelector('.calc-flags');
    if (f) f.innerHTML = flags();
  }

  /* ---------- أفعال ---------- */
  YN.tools = hub;
  if (window.addEventListener) window.addEventListener('load', function () { YN.tools = hub; });
  YN.calc = calcScreen;
  YN.calcIns = function (t) {
    if (t === '×10^') t = '*10^';
    C.expr += t; refresh();
  };
  YN.calcDel = function () { C.expr = C.expr.slice(0, -1); refresh(); };
  YN.calcAC = function () { C.expr = ''; refresh(); var r = document.getElementById('calcRes'); if (r) r.textContent = '0'; };
  YN.calcShift = function () { C.shift = !C.shift; refresh(); };
  YN.calcAlpha = function () { C.alpha = !C.alpha; refresh(); };
  YN.calcDeg = function () { C.deg = !C.deg; LS('v2_calc_deg', C.deg ? '1' : '0'); refresh(); var b = document.querySelector('.calc-mode'); if (b) b.textContent = C.deg ? 'DEG' : 'RAD'; toast(C.deg ? 'درجات DEG' : 'راديان RAD'); };
  YN.calcEq = function () {
    var res = document.getElementById('calcRes');
    if (!C.expr) return;
    try {
      var v = evalRPN(toRPN(tok(C.expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'))));
      var out = fmt(v);
      if (res) res.textContent = out;
      C.ans = v;
      C.hist.unshift({ e: C.expr, r: out }); C.hist = C.hist.slice(0, 12); LS('v2_calc_hist', JSON.stringify(C.hist));
      var hb = document.querySelector('.calc-hist');
      if (hb) hb.innerHTML = '<b>آخر العمليات</b>' + C.hist.slice(0, 8).map(function (x) {
        return '<div class="calc-hrow"><span dir="ltr">' + esc(x.e) + ' = ' + esc(x.r) + '</span><button onclick="YN.calcUse(\'' + esc(x.r) + '\')">استخدم</button></div>';
      }).join('');
    } catch (e) {
      if (res) res.textContent = 'خطأ';
    }
  };
  YN.calcUse = function (v) { C.expr += v; refresh(); };
  YN.calcMPlus = function () {
    try { C.mem += evalRPN(toRPN(tok(C.expr || '0'))); toast('اتحفظ في الذاكرة: ' + fmt(C.mem)); } catch (e) { toast('اكتب عملية صحيحة'); }
    refresh();
  };
  YN.calcSto = function () {
    try { C.mem = evalRPN(toRPN(tok(C.expr || '0'))); toast('STO: ' + fmt(C.mem)); } catch (e) { toast('مفيش قيمة'); }
    refresh();
  };
  YN.calcRcl = function () { C.expr += fmt(C.mem); refresh(); };


  /* ---------- تنظيف ماركداون الردود ---------- */
  function md(t) {
    var out = esc(t);
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/^#{1,4}\s*/gm, '');
    out = out.replace(/\*\s/g, '• ');
    return out;
  }

  /* ---------- أداة محادثة (ترجمة/قاموس) ---------- */
  function chatTool(title, instruction, ph, storeKey, note) {
    var hist = JS(storeKey, []);
    YN.go(function () {
      var h = '<div class="tl-hdr"><button class="tl-back" onclick="YN.tools()">' + ic('back', 17) + '</button><b>' + title + '</b><span style="width:34px"></span></div>';
      h += '<div class="tlw-wrap">';
      h += '<div class="ct-box"><textarea id="ctIn" placeholder="' + esc(ph) + '"></textarea>' +
        '<button class="ct-go" onclick="YN.ctRun(\'' + esc(title) + '\',\'' + esc(instruction).replace(/'/g, "\\'") + '\',\'' + storeKey + '\')">نفّذ</button></div>';
      if (note) h += '<div class="ct-note">' + esc(note) + '</div>';
      h += '<div id="ctOut">' + (hist.length ? hist.map(function (x) {
        return '<div class="ct-card"><b dir="auto">' + esc(x.q) + '</b><p dir="auto">' + md(x.a) + '</p></div>';
      }).join('') : '<div class="mj-empty">' + ic('translate', 30, 1.6) + '<b>لسه مفيش نتايج</b><small>اكتب فوق واضغط نفّذ.</small></div>') + '</div>';
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
  YN.ctRun = function (title, instruction, storeKey) {
    var inp = document.getElementById('ctIn'); if (!inp) return;
    var q = inp.value.trim(); if (!q) { toast('اكتب حاجة الأول'); return; }
    var out = document.getElementById('ctOut');
    if (out) out.innerHTML = '<div class="ct-load">بيجهز الرد…</div>';
    var x = new XMLHttpRequest();
    x.open('POST', 'https://yalla-nezaker-ai.yousefsayed1422011.workers.dev', true);
    x.setRequestHeader('Content-Type', 'application/json');
    x.timeout = 40000;
    x.onload = function () {
      var a = '';
      try { var r = JSON.parse(x.responseText); a = (r.data && (r.data.reply || (r.data.summary && (r.data.summary.points || []).join('\n')))) || ''; } catch (e) { }
      if (!a) a = 'السيرفر مش راضي يرد دلوقتي، جرّب تاني بعد شوية.';
      finish(q, a);
    };
    x.onerror = x.ontimeout = function () { finish(q, 'مفيش اتصال بالسيرفر دلوقتي، جرّب تاني.'); };
    x.send(JSON.stringify({ mode: 'chat', messages: [{ role: 'user', content: instruction + '\n\n' + q }] }));

    function finish(qq, aa) {
      var hist = JS(storeKey, []);
      hist.unshift({ q: qq, a: aa }); hist = hist.slice(0, 20);
      LS(storeKey, JSON.stringify(hist));
      var box = document.getElementById('ctOut');
      if (box) box.innerHTML = hist.map(function (y) {
        return '<div class="ct-card"><b dir="auto">' + esc(y.q) + '</b><p dir="auto">' + md(y.a) + '</p></div>';
      }).join('');
    }
  };

  /* ---------- أدوات لسه ---------- */
  function soon(name, needs) {
    return function () {
      YN.go(function () {
        var h = '<div class="tl-hdr"><button class="tl-back" onclick="YN.tools()">' + ic('back', 17) + '</button><b>' + name + '</b><span style="width:34px"></span></div>';
        h += '<div class="tlw-wrap"><div class="mj-empty">' + ic('calc', 32, 1.6) + '<b>' + name + ' لسه مش جاهزة</b><small>' + needs + '</small>' +
          '<button class="mj-main" onclick="YN.tools()">ارجع للأدوات</button></div></div>';
        APP.innerHTML = h; window.scrollTo(0, 0);
      });
    };
  }
  YN.tlTranslate = function () { chatTool('الترجمة', 'ترجم النص ده للعربية لو إنجليزي، وللإنجليزي لو عربي. اكتب الترجمة بس من غير شرح.', 'اكتب كلمة أو جملة وعايز ترجمتها…', 'v2_tr_hist'); };
  YN.tlDict = function () { chatTool('قاموس الكلمات', 'اشرح الكلمة دي بالعربي في سطرين: المعنى، وبعدها مثال جملة قصيرة.', 'اكتب الكلمة وعايز معناها…', 'v2_dict_hist'); };
  YN.tlErab = function () {
    chatTool('الإعراب', 'أعرب الجملة دي إعرابًا مبسطًا: كل كلمة وإعرابها في سطر، وبعدها جملة توضيح قصيرة.', 'اكتب الجملة اللي عايز تعربها…', 'v2_erab_hist', 'إعراب مبسّط — مش إعراب كامل زي محرك الإعراب.');
  };
  YN.tlInherit = soon('حاسبة الموارث', 'محتاجة قواعد المواريث كاملة، وهتتبني كأداة مستقلة.');
  YN.tlPdfTools = soon('أدوات الملفات', 'دمج وتقسيم وضغط PDF محتاج أدوات ملفات، وهي البند السادس.');
  YN.tlImgPdf = soon('صور الورق PDF', 'محتاجة تحويل صور لمستند، وهي البند السادس.');
  YN.tlTimer = function () {
    var S0 = { left: 25 * 60, run: false, total: 25 * 60, iv: null };
    window.__tm = S0;
    YN.go(function () {
      var hist = JS('v2_focus_hist', []);
      var h = '<div class="tl-hdr"><button class="tl-back" onclick="YN.tools()">' + ic('back', 17) + '</button><b>مؤقت المذاكرة</b><span style="width:34px"></span></div>';
      h += '<div class="tlw-wrap">';
      h += '<div class="tm-box"><div class="tm-ring" id="tmRing"><b id="tmTxt">25:00</b></div>' +
        '<div class="tm-chips">' + [15, 25, 45, 60].map(function (m) {
          return '<button class="tm-chip" onclick="YN.tmSet(' + m + ')">' + m + ' دقيقة</button>';
        }).join('') + '</div>' +
        '<div class="tm-actions"><button class="tm-go" id="tmGo" onclick="YN.tmToggle()">ابدأ</button>' +
        '<button class="tm-ghost" onclick="YN.tmReset()">صفّر</button></div>' +
        '<p class="tm-note">جلسة تركيز من غير موبايل. لما تخلص، اسمع صوت صغير وسجّل الجلسة.</p></div>';
      h += '<div class="tm-hist"><b>جلساتك</b>' + (hist.length ? hist.slice(0, 8).map(function (x) {
        return '<div class="tm-hrow"><span>' + x.m + ' دقيقة</span><small>' + new Date(x.at).toLocaleTimeString('ar-EG') + '</small></div>';
      }).join('') : '<small>لسه مفيش جلسات</small>') + '</div>';
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
      YN.tmPaint();
    });
  };
  YN.tmSet = function (m) { var t = window.__tm; if (!t) return; t.total = m * 60; t.left = m * 60; t.run = false; clearInterval(t.iv); YN.tmPaint(); };
  YN.tmPaint = function () {
    var t = window.__tm; if (!t) return;
    var txt = document.getElementById('tmTxt'), ring = document.getElementById('tmRing'), go = document.getElementById('tmGo');
    var mm = Math.floor(t.left / 60), ss = t.left % 60;
    if (txt) txt.textContent = mm + ':' + ('0' + ss).slice(-2);
    if (ring) ring.style.setProperty('--p', Math.round((1 - t.left / t.total) * 100));
    if (go) go.textContent = t.run ? 'وقف مؤقت' : (t.left === t.total ? 'ابدأ' : 'كمّل');
  };
  YN.tmToggle = function () {
    var t = window.__tm; if (!t) return;
    if (t.run) { clearInterval(t.iv); t.run = false; YN.tmPaint(); return; }
    t.run = true;
    t.iv = setInterval(function () {
      t.left--;
      if (t.left <= 0) {
        clearInterval(t.iv); t.run = false; t.left = 0;
        var hist = JS('v2_focus_hist', []); hist.unshift({ m: Math.round(t.total / 60), at: Date.now() });
        LS('v2_focus_hist', JSON.stringify(hist.slice(0, 40)));
        toast('خلصت الجلسة، تمام!');
        try { var a = new (window.AudioContext || window.webkitAudioContext)(); var o = a.createOscillator(); o.connect(a.destination); o.frequency.value = 880; o.start(); setTimeout(function () { o.stop(); }, 600); } catch (e) { }
        YN.tlTimer();
        return;
      }
      YN.tmPaint();
    }, 1000);
    YN.tmPaint();
  };
  YN.tmReset = function () { var t = window.__tm; if (!t) return; clearInterval(t.iv); t.run = false; t.left = t.total; YN.tmPaint(); };
})();
