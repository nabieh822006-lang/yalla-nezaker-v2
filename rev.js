/* ذاكر معي — الحفظ والمراجعة + المعمل + الدورات */
(function () {
  'use strict';
  var APP = document.getElementById('app');
  var YN = window.YN = window.YN || {};
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function toast(m) { if (YN.toast) return YN.toast(m); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function addDays(n) { var d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  var IC = {
    back: '<path d="M15 5l-7 7 7 7"/>', star: '<path d="M12 3.5l2.5 5.2 5.5.8-4 3.9 1 5.6L12 16.4l-5 2.6 1-5.6-4-3.9 5.5-.8z"/>',
    sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 8.5a4.5 4.5 0 0 1 0 7"/>',
    dict: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H19v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M8 8h7M8 12h7"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3.5V7M16 3.5V7M4 10h16"/>',
    warn: '<path d="M12 4.5l8 14H4z"/><path d="M12 10v4M12 16.6v.2"/>',
    play: '<path d="M8 5.5l10 6.5-10 6.5z"/>', check: '<path d="M4.5 12.5l5 5L20 6.5"/>', arrow: '<path d="M9 5l7 7-7 7"/>'
  };
  function ic(n, s, w) { s = s || 20; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }
  function top(t, s2, back) {
    return '<div class="tl-hdr"><button class="tl-back" onclick="' + (back || 'YN.go(YN.home)') + '">' + ic('back', 17) + '</button><b>' + esc(t) + '</b><span style="width:34px"></span></div>' +
      '<div class="tlw-wrap"><p class="tlw-sub">' + esc(s2) + '</p>';
  }
  function plain(h) {
    var d = document.createElement('div'); d.innerHTML = String(h || '');
    var t = (d.textContent || '');
    t = t.replace(/[\u{1F1E6}-\u{1F1FF}]{2}/gu, '').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '');
    return t.replace(/\s+/g, ' ').trim();
  }

  /* كل الدروس اللي عندها ملخص عربي */
  function items() {
    var out = [], S = window.S || [], B = window.BSUM || {};
    for (var i = 0; i < S.length; i++) for (var j = 0; j < (S[i].u || []).length; j++) for (var k = 0; k < (S[i].u[j].l || []).length; k++) {
      var key = i + '-' + j + '-' + k, b = B[key];
      if (!b) continue;
      out.push({ i: i, j: j, k: k, key: key, subj: S[i].ar || S[i].n, title: S[i].u[j].l[k][0], txt: plain(b) });
    }
    return out;
  }
  function find(key) { var a = items(), m = null; a.forEach(function (x) { if (x.key === key) m = x; }); return m; }
  function rev() { return JS('v2_rev', {}); }
  function saveRev(o) { LS('v2_rev', JSON.stringify(o)); }
  var BOX = [1, 3, 7, 14, 30, 60];

  /* ===== الشاشة الرئيسية ===== */
  YN.review = function () {
    YN.go(function () {
      var all = items(), R = rev(), t = today(), due = 0, seen = 0;
      all.forEach(function (x) { var r = R[x.key]; if (r) { seen++; if (r.due <= t) due++; } });
      var h = top('الحفظ والمراجعة', 'احفظ، اسمع، وراجع على فترات — كل حاجة من ملخصات دروسك.');
      h += '<div class="pc-hb"><div class="pc-hb-l"><b>' + due + ' درس</b><small>مستحق النهارده</small></div>' +
        '<div class="pc-hb-r"><b>' + seen + ' / ' + all.length + '</b><small>داخل المراجعة</small></div></div>';
      var T = [
        ['YN.revCards()', 'star', 'كروت سؤال وجواب', 'اسأل نفسك واكشف الإجابة'],
        ['YN.revListen()', 'sound', 'اسمعني', 'يقرا لك الملخص بصوت'],
        ['YN.revDict()', 'dict', 'قاموس المادة', 'دوّر على أي مصطلح في دروسك'],
        ['YN.revPlan()', 'cal', 'مراجعة على فترات', '1 / 3 / 7 / 14 / 30 يوم'],
        ['YN.revWrong()', 'warn', 'مراجعة الأخطاء', 'اللي غلطت فيه']
      ];
      h += '<div class="rv-grid">' + T.map(function (x) {
        return '<button class="rv-tile" onclick="' + x[0] + '"><span class="rv-ic">' + ic(x[1], 19) + '</span><b>' + x[2] + '</b><small>' + x[3] + '</small></button>';
      }).join('') + '</div>';
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };

  /* ===== كروت سؤال وجواب ===== */
  var cardQueue = [], cardIdx = 0;
  function buildQueue() {
    var all = items(), R = rev(), t = today();
    var due = all.filter(function (x) { return R[x.key] && R[x.key].due <= t; });
    var fresh = all.filter(function (x) { return !R[x.key]; });
    var rest = all.filter(function (x) { return R[x.key] && R[x.key].due > t; });
    function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), s = a[i]; a[i] = a[j]; a[j] = s; } return a; }
    cardQueue = shuf(due).concat(shuf(fresh)).concat(shuf(rest)).slice(0, 12);
    cardIdx = 0;
  }
  YN.revCards = function () {
    if (!cardQueue.length || cardIdx >= cardQueue.length) buildQueue();
    if (!cardQueue.length) { toast('مفيش دروس بملخصات'); return; }
    var x = cardQueue[cardIdx];
    YN.go(function () {
      var h = top('كروت سؤال وجواب', (cardIdx + 1) + ' من ' + cardQueue.length + ' — ' + x.subj, 'YN.review()');
      h += '<div class="rv-card" id="rvCard"><small>' + esc(x.subj) + '</small><b dir="auto">' + esc(x.title) + '</b>' +
        '<p class="rv-q">إيه أهم النقاط اللي فاكرها في الدرس ده؟</p>' +
        '<div class="rv-ans" id="rvAns" style="display:none"><p>' + esc(x.txt) + '</p></div>' +
        '<button class="rv-btn" id="rvShow" onclick="YN.revShow()">وريني الإجابة</button></div>';
      h += '<div class="rv-row"><button class="rv-no" onclick="YN.revGrade(0)">صعبة</button><button class="rv-yes" onclick="YN.revGrade(1)">عرفتها</button></div>';
      h += '<button class="rv-snd" onclick="YN.revSay(' + JSON.stringify(x.txt.slice(0, 400)).replace(/"/g, '&quot;') + ')">' + ic('sound', 16) + ' اسمعني</button>';
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };
  YN.revShow = function () {
    var a = document.getElementById('rvAns'), b = document.getElementById('rvShow');
    if (a) a.style.display = 'block';
    if (b) b.style.display = 'none';
  };
  YN.revGrade = function (ok) {
    var x = cardQueue[cardIdx]; if (!x) return;
    var R = rev(), r = R[x.key] || { box: 0, seen: 0, ok: 0 };
    r.seen++; if (ok) { r.ok++; r.box = Math.min(BOX.length - 1, (r.box || 0) + 1); } else { r.box = 0; }
    r.due = addDays(BOX[r.box] || 1);
    R[x.key] = r; saveRev(R);
    cardIdx++;
    if (cardIdx >= cardQueue.length) { toast('خلصت الكروت — ' + r.ok + ' من ' + r.seen); YN.review(); return; }
    YN.revCards();
  };
  YN.revSay = function (t) {
    try {
      if (!window.speechSynthesis) return toast('الصوت مش مدعوم على الجهاز ده');
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(t);
      u.lang = 'ar-EG'; u.rate = 0.95;
      speechSynthesis.speak(u);
      toast('بيقرا…');
    } catch (e) { toast('الصوت مش متاح'); }
  };

  /* ===== اسمعني ===== */
  YN.revListen = function () {
    YN.go(function () {
      var all = items().slice(0, 400);
      var h = top('اسمعني', 'اختار درس وسمّعه بصوت — مفيد قبل النوم أو وإنت ماشي.', 'YN.review()');
      h += '<div class="rv-list">' + all.map(function (x) {
        return '<button class="rv-li" onclick="YN.revSay(' + JSON.stringify((x.title + '. ' + x.txt).slice(0, 380)).replace(/"/g, '&quot;') + ')">' +
          '<span class="rv-li-ic">' + ic('play', 13) + '</span><span class="rv-li-t"><b dir="auto">' + esc(x.title) + '</b><small>' + esc(x.subj) + '</small></span></button>';
      }).join('') + '</div></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };

  /* ===== قاموس المادة ===== */
  YN.revDict = function (q) {
    YN.go(function () {
      var all = items(), res = [], term = (q || '').trim().toLowerCase();
      if (term) {
        all.forEach(function (x) {
          var t = (x.title + ' ' + x.txt).toLowerCase(), p = t.indexOf(term);
          if (p >= 0) res.push({ x: x, snip: x.txt.slice(Math.max(0, p - 60), p + 140) });
        });
      }
      var h = top('قاموس المادة', 'اكتب أي كلمة أو مصطلح وهندور عليه في كل ملخصات دروسك.', 'YN.review()');
      h += '<div class="rv-srch"><input id="rvQ" value="' + esc(q || '') + '" placeholder="مثال: النسبة، osmosis، معايرة" onkeydown="if(event.key===\'Enter\')YN.revDict(this.value)"><button onclick="YN.revDict(document.getElementById(\'rvQ\').value)">دوّر</button></div>';
      if (!term) h += '<div class="mj-empty"><b>اكتب كلمة وابدأ</b><small>بيدور في ' + all.length + ' ملخص درس.</small></div>';
      else if (!res.length) h += '<div class="mj-empty"><b>مفيش نتايج</b><small>جرّب كلمة أقصر أو بالإنجليزي.</small></div>';
      else {
        h += '<div class="rv-list">' + res.slice(0, 40).map(function (r) {
          return '<div class="rv-res"><b dir="auto">' + esc(r.x.title) + '</b><small>' + esc(r.x.subj) + '</small><p>' + esc('…' + r.snip + '…') + '</p>' +
            '<button class="rv-open" onclick="YN.go(function(){YN.lesson(' + r.x.i + ',' + r.x.j + ',' + r.x.k + ')})">افتح الدرس</button></div>';
        }).join('') + '</div>';
      }
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };

  /* ===== مراجعة على فترات ===== */
  YN.revPlan = function () {
    YN.go(function () {
      var R = rev(), t = today(), all = items(), buckets = {};
      all.forEach(function (x) {
        var r = R[x.key]; if (!r) return;
        var d = r.due <= t ? 'النهارده' : r.due === addDays(1) ? 'بكرة' : r.due;
        (buckets[d] = buckets[d] || []).push({ x: x, r: r });
      });
      var h = top('مراجعة على فترات', 'كل درس بتراجعه بيرجع لك بعد 1 / 3 / 7 / 14 / 30 يوم.', 'YN.review()');
      var keys = Object.keys(buckets).sort();
      if (!keys.length) h += '<div class="mj-empty"><b>مفيش دروس في الجدول</b><small>ابدأ من كروت سؤال وجواب وهيتحط هنا أوتوماتيك.</small></div>';
      keys.forEach(function (d) {
        h += '<div class="rv-sh">' + esc(d) + ' <i>' + buckets[d].length + '</i></div><div class="rv-list">' + buckets[d].map(function (o) {
          return '<button class="rv-li" onclick="YN.go(function(){YN.lesson(' + o.x.i + ',' + o.x.j + ',' + o.x.k + ')})">' +
            '<span class="rv-li-t"><b dir="auto">' + esc(o.x.title) + '</b><small>' + esc(o.x.subj) + ' · مستوى ' + ((o.r.box || 0) + 1) + '</small></span>' +
            '<i class="rv-due">' + esc(o.r.due) + '</i></button>';
        }).join('') + '</div>';
      });
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };

  /* ===== مراجعة الأخطاء ===== */
  YN.revWrong = function () {
    YN.go(function () {
      var W = JS('v2_wrong', []);
      var h = top('مراجعة الأخطاء', 'كل سؤال غلطت فيه بيتسجل هنا ويرجع لك تاني.', 'YN.review()');
      if (!W.length) {
        h += '<div class="mj-empty">' + ic('warn', 30, 1.6) + '<b>مفيش أخطاء مسجلة</b><small>حل امتحان سريع، وأي غلطة هتظهر هنا.</small></div>' +
          '<button class="mj-train" onclick="YN.go(YN.examPick)"><span class="mj-ti">' + ic('play', 18) + '</span><div><b>حل امتحان سريع</b><small>عشان نجمع أخطاءك</small></div></button>';
      } else {
        h += '<div class="rv-list">' + W.slice(0, 40).map(function (w, n) {
          return '<div class="rv-res"><b dir="auto">' + esc(w.q || w[0] || '') + '</b><small>' + esc(w.lesson || '') + '</small>' +
            '<p>إجابتك: ' + esc(w.mine || '') + ' — الصح: ' + esc(w.right || '') + '</p></div>';
        }).join('') + '</div>';
      }
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };

  /* ===== المعمل ===== */
  YN.lab = function () {
    YN.go(function () {
      var h = top('المعمل', 'تجارب تفاعلية — حرّك المؤشرات وشوف النتيجة بتتغير.');
      var E = [
        ['بندول بسيط', 'الزمن الدوري بيعتمد على الطول والجذب، مش على الكتلة.', 'YN.labPend()', 'g'],
        ['قانون أوم', 'التيار = الجهد ÷ المقاومة.', 'YN.labOhm()', 'b'],
        ['معايرة حمض وقاعدة', 'شوف لون الكاشف بيتغير مع الـpH.', 'YN.labPH()', 'r']
      ];
      h += '<div class="rv-grid">' + E.map(function (x) {
        return '<button class="rv-tile" onclick="' + x[2] + '"><span class="rv-ic">' + ic('star', 19) + '</span><b>' + x[0] + '</b><small>' + x[1] + '</small></button>';
      }).join('') + '</div></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };
  YN.labScreen = YN.lab;
  YN.labPend = function () {
    YN.go(function () {
      var h = top('بندول بسيط', 'T = 2π √(L/g)', 'YN.lab()');
      h += '<div class="lb-box"><label>الطول L: <b id="lbL">1.0</b> م</label><input id="lbLs" type="range" min="0.2" max="2" step="0.05" value="1" oninput="YN.labCalc()">' +
        '<label>الجذب g: <b id="lbG">9.8</b> م/ث²</label><input id="lbGs" type="range" min="1.6" max="24" step="0.1" value="9.8" oninput="YN.labCalc()">' +
        '<div class="lb-out"><b id="lbT">2.01</b><small>الزمن الدوري T (ثانية)</small><i id="lbF">0.50 هرتز</i></div>' +
        '<p class="lb-note">جرّب الجذب 1.6 بتاع القمر، أو 24 بتاع المشتري، وشوف الفرق.</p></div></div>';
      APP.innerHTML = h; YN.labCalc(); window.scrollTo(0, 0);
    });
  };
  YN.labCalc = function () {
    var L = parseFloat(document.getElementById('lbLs').value), g = parseFloat(document.getElementById('lbGs').value);
    var T = 2 * Math.PI * Math.sqrt(L / g);
    document.getElementById('lbL').textContent = L.toFixed(2);
    document.getElementById('lbG').textContent = g.toFixed(1);
    document.getElementById('lbT').textContent = T.toFixed(2);
    document.getElementById('lbF').textContent = (1 / T).toFixed(2) + ' هرتز';
  };
  YN.labOhm = function () {
    YN.go(function () {
      var h = top('قانون أوم', 'I = V / R', 'YN.lab()');
      h += '<div class="lb-box"><label>الجهد V: <b id="lbV">6</b> فولت</label><input id="lbVs" type="range" min="1" max="24" step="1" value="6" oninput="YN.labOhmCalc()">' +
        '<label>المقاومة R: <b id="lbR">12</b> أوم</label><input id="lbRs" type="range" min="1" max="100" step="1" value="12" oninput="YN.labOhmCalc()">' +
        '<div class="lb-out"><b id="lbI">0.50</b><small>التيار I (أمبير)</small><i id="lbP">3.0 وات</i></div></div></div>';
      APP.innerHTML = h; YN.labOhmCalc(); window.scrollTo(0, 0);
    });
  };
  YN.labOhmCalc = function () {
    var V = parseFloat(document.getElementById('lbVs').value), R = parseFloat(document.getElementById('lbRs').value);
    document.getElementById('lbV').textContent = V; document.getElementById('lbR').textContent = R;
    document.getElementById('lbI').textContent = (V / R).toFixed(2);
    document.getElementById('lbP').textContent = (V * V / R).toFixed(1) + ' وات';
  };
  YN.labPH = function () {
    YN.go(function () {
      var h = top('معايرة حمض وقاعدة', 'زوّد القاعدة نقطة نقطة وشوف الـpH ولون الكاشف.', 'YN.lab()');
      h += '<div class="lb-box"><label>حجم القاعدة المضاف: <b id="lbMl">0</b> ملليلتر</label><input id="lbMls" type="range" min="0" max="40" step="1" value="0" oninput="YN.labPHCalc()">' +
        '<div class="lb-out" id="lbPhOut"><b id="lbPh">1.0</b><small>الـ pH</small><i id="lbCol">أحمر</i></div>' +
        '<p class="lb-note">نقطة التعادل عند 20 ملليلتر تقريبًا.</p></div></div>';
      APP.innerHTML = h; YN.labPHCalc(); window.scrollTo(0, 0);
    });
  };
  YN.labPHCalc = function () {
    var ml = parseFloat(document.getElementById('lbMls').value), ph, col, bg;
    if (ml < 18) { ph = 1 + ml * 0.12; col = 'أحمر'; bg = '#E5484D'; }
    else if (ml < 20) { ph = 4 + (ml - 18) * 1.4; col = 'برتقالي'; bg = '#F2B544'; }
    else if (ml < 22) { ph = 7; col = 'أخضر (نقطة التعادل)'; bg = '#0F6E56'; }
    else { ph = Math.min(13, 8 + (ml - 22) * 0.35); col = 'أزرق بنفسجي'; bg = '#7B3FE4'; }
    document.getElementById('lbMl').textContent = ml;
    document.getElementById('lbPh').textContent = ph.toFixed(1);
    document.getElementById('lbCol').textContent = col;
    var o = document.getElementById('lbPhOut'); o.style.background = bg; o.style.color = '#fff';
  };

  /* ===== الدورات ===== */
  var COURSES = [
    { id: 'en', t: 'إنجليزي للمذاكرة', c: [
      ['ازاي تقرا سؤال بالإنجليزي', 'اقرا الفعل الأول: ask / explain / compare / calculate. الفعل بيقولك المطلوب. بعدين دور على الكلمات المفتاحية (define, state, give reasons).'],
      ['الكلمات اللي بتتكرر في الامتحانات', 'define = عرّف، state = اذكر، explain = فسّر، describe = اوصف، compare = قارن، calculate = احسب، give reasons = اذكر الأسباب.'],
      ['تكتب إجابة قصيرة صح', 'ابدأ بالمصطلح نفسه، بعده تعريف في سطر، وبعده مثال. من غير حشو.'],
      ['الربط بين الجمل', 'because / so / however / for example / as a result — كل واحد بيغيّر معنى الجملة.']
    ] },
    { id: 'pc', t: 'أساسيات الكمبيوتر', c: [
      ['إكسل: أول معادلة', '=SUM(A1:A10) بيجمع، =AVERAGE(A1:A10) بيطلع المتوسط، =IF(A1>50,"ناجح","راسب") بيقرر.'],
      ['إكسل: التنسيق الشرطي', 'Home → Conditional Formatting → Highlight Cells Rules. مفيد تلوّن الدرجات الأقل من 50.'],
      ['وورد: أنماط العناوين', 'استخدم Heading 1/2 بدل التكبير اليدوي، عشان تعمل فهرس أوتوماتيك من References → Table of Contents.'],
      ['ملفات PDF', 'دمج وتقسيم وعلامة مائية كلها في «أدوات المذاكرة → أدوات الملفات» جوه التطبيق.']
    ] }
  ];
  YN.courses = function () {
    YN.go(function () {
      var P = JS('v2_course', {});
      var h = top('الدورات', 'كورسات قصيرة خطوة بخطوة — بتتحفظ أول ما تخلص الدرس.');
      h += '<div class="rv-grid">' + COURSES.map(function (c) {
        var done = (P[c.id] || []).length;
        return '<button class="rv-tile" onclick="YN.courseOpen(\'' + c.id + '\')"><span class="rv-ic">' + ic('play', 18) + '</span><b>' + c.t + '</b><small>' + done + ' / ' + c.c.length + ' خلصت</small></button>';
      }).join('') + '</div></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };
  YN.courseOpen = function (id) {
    var c = null; COURSES.forEach(function (x) { if (x.id === id) c = x; }); if (!c) return;
    YN.go(function () {
      var P = JS('v2_course', {}), done = P[id] || [];
      var h = top(c.t, c.c.length + ' دروس قصيرة — بتتحفظ أول ما تخلص الدرس', 'YN.courses()');
      h += '<div class="rv-list">' + c.c.map(function (l, n) {
        var ok = done.indexOf(n) >= 0;
        return '<button class="rv-li' + (ok ? ' on' : '') + '" onclick="YN.courseLesson(\'' + id + '\',' + n + ')">' +
          '<span class="rv-li-ic">' + (ok ? ic('check', 13) : ic('play', 13)) + '</span>' +
          '<span class="rv-li-t"><b dir="auto">' + esc(l[0]) + '</b><small>' + (ok ? 'خلصته' : 'لسه') + '</small></span></button>';
      }).join('') + '</div></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };
  YN.courseLesson = function (id, n) {
    var c = null; COURSES.forEach(function (x) { if (x.id === id) c = x; }); if (!c) return;
    var l = c.c[n];
    YN.go(function () {
      var h = top(l[0], c.t, 'YN.courseOpen(\'' + id + '\')');
      h += '<div class="rv-card"><p class="rv-body" dir="auto">' + esc(l[1]) + '</p>' +
        '<button class="rv-btn" onclick="YN.courseDone(\'' + id + '\',' + n + ')">خلصت الدرس</button></div></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };
  YN.coursesScreen = YN.courses;
  YN.courseDone = function (id, n) {
    var P = JS('v2_course', {}), d = P[id] || [];
    if (d.indexOf(n) < 0) d.push(n);
    P[id] = d; LS('v2_course', JSON.stringify(P));
    toast('تمام — اتحفظ');
    YN.courseOpen(id);
  };
})();
