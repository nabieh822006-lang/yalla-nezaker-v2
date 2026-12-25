/* ذاكر معي — معمل الكيمياء: تجارب تفاعلية على منهج الكيمياء (4 وحدات) */
(function () {
  'use strict';
  var APP = document.getElementById('app');
  var YN = window.YN = window.YN || {};
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function toast(m) { if (YN.toast) return YN.toast(m); }
  var IC = {
    back: '<path d="M15 5l-7 7 7 7"/>', flask: '<path d="M9 3.5h6M10.5 3.5v5L5.6 18a2 2 0 0 0 1.8 3h9.2a2 2 0 0 0 1.8-3l-4.9-9.5v-5"/><path d="M7.5 14h9"/>',
    check: '<path d="M4.5 12.5l5 5L20 6.5"/>', book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H19v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M8 8h7M8 12h7"/>',
    play: '<path d="M8 5.5l10 6.5-10 6.5z"/>', drop: '<path d="M12 3.5s5 5.6 5 9a5 5 0 0 1-10 0c0-3.4 5-9 5-9z"/>',
    bolt: '<path d="M13 3L6 13h5l-1 8 7-10h-5z"/>'
  };
  function ic(n, s, w) { s = s || 20; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }
  function top(t, s2, back) {
    return '<div class="tl-hdr"><button class="tl-back" onclick="' + (back || 'YN.go(YN.home)') + '">' + ic('back', 17) + '</button><b>' + esc(t) + '</b><span style="width:34px"></span></div>' +
      '<div class="tlw-wrap"><p class="tlw-sub">' + esc(s2) + '</p>';
  }
  var CI = 1; /* فهرس مادة الكيمياء */
  function U() { try { return (window.S[CI].u) || []; } catch (e) { return []; } }
  function lessonTitle(j, k) { try { return window.S[CI].u[j].l[k][0]; } catch (e) { return ''; } }
  function doneMap() { return JS('v2_lab', {}); }
  function markDone(id) { var d = doneMap(); d[id] = Date.now(); LS('v2_lab', JSON.stringify(d)); }

  /* ================= التجارب ================= */
  var EXP = [
    {
      id: 'flame', j: 0, k: 2, t: 'Flame Test', goal: 'تعرف الفلز من لون لهبه — زي ما بتعمل في المعمل بالضبط.',
      steps: [{
        q: 'اغمس سلك في محلول الملح وحطه في لهب البنزن. تختار أي ملح؟',
        opts: [{ l: 'كلوريد صوديوم NaCl', v: 'Na' }, { l: 'كلوريد بوتاسيوم KCl', v: 'K' }, { l: 'كبريتات نحاس CuSO₄', v: 'Cu' }, { l: 'كلوريد كالسيوم CaCl₂', v: 'Ca' }]
      }],
      calc: function (st) {
        var M = { Na: ['أصفر ذهبي', '#F2C230', 'الصوديوم'], K: ['بنفسجي فاتح (ليلكي)', '#9B7BD4', 'البوتاسيوم'], Cu: ['أخضر مزرق', '#1FA37A', 'النحاس'], Ca: ['أحمر طوبي', '#CF3A4E', 'الكالسيوم'] };
        var m = M[st[0]] || M.Na;
        return { color: m[1], head: 'اللون: ' + m[0], lines: ['العينة: ' + m[2], 'اختبار اللهب بيفرق بين الفلزات لأن كل فلز بيبعت طول موجي مختلف لما إلكتروناته تتهيج وترجع لمستواها.'] };
      }
    },
    {
      id: 'ion', j: 0, k: 1, t: 'Ionization Energy Trend', goal: 'تقيس جهد التأين وتشوف اتجاهه في الدورة الواحدة.',
      steps: [{
        q: 'اختار العنصر اللي هتقيس له جهد التأين الأول (الدورة التالتة):',
        opts: [{ l: 'Na (11)', v: 'Na' }, { l: 'Mg (12)', v: 'Mg' }, { l: 'Al (13)', v: 'Al' }, { l: 'Cl (17)', v: 'Cl' }]
      }, {
        q: 'وعنصر تاني للمقارنة:',
        opts: [{ l: 'Na', v: 'Na' }, { l: 'Mg', v: 'Mg' }, { l: 'Al', v: 'Al' }, { l: 'Cl', v: 'Cl' }]
      }],
      calc: function (st) {
        var V = { Na: 496, Mg: 738, Al: 578, Cl: 1251 };
        var a = V[st[0]] || 496, b = V[st[1]] || 738;
        var hi = a > b ? st[0] : st[1], lo = a > b ? st[1] : st[0];
        return {
          head: Math.max(a, b) + ' kJ/mol أعلى',
          lines: ['جهد تأين ' + st[0] + ' = ' + a + ' kJ/mol', 'جهد تأين ' + st[1] + ' = ' + b + ' kJ/mol',
            'الأعلى: ' + hi + ' — لأن نصف القطر بيصغر فالجذب بين النواة والإلكترون بيزيد.',
            'ملاحظة: Al أقل من Mg لأن إلكترون الألومنيوم الخارجي في تحت مستوى 3p أبعد وأسهل في الفصل.']
        };
      }
    },
    {
      id: 'ox', j: 0, k: 3, t: 'Oxidation Numbers', goal: 'تطلع عدد التأكسد لعنصر جوه مركب بقواعد الأعداد.',
      steps: [{
        q: 'اختار المركب:',
        opts: [{ l: 'KMnO₄', v: 'KMnO4' }, { l: 'H₂SO₄', v: 'H2SO4' }, { l: 'K₂Cr₂O₇', v: 'K2Cr2O7' }]
      }],
      calc: function (st) {
        if (st[0] === 'KMnO4') return { head: 'Mn = +7', lines: ['K = +1 (فلز قلوي)', 'O = −2 × 4 = −8', '+1 + x − 8 = 0 ⇒ x = +7'] };
        if (st[0] === 'H2SO4') return { head: 'S = +6', lines: ['H = +1 × 2 = +2', 'O = −2 × 4 = −8', '+2 + x − 8 = 0 ⇒ x = +6'] };
        return { head: 'Cr = +6', lines: ['K = +1 × 2 = +2', 'O = −2 × 7 = −14', '+2 + 2x − 14 = 0 ⇒ 2x = 12 ⇒ x = +6'] };
      }
    },
    {
      id: 'conc', j: 1, k: 0, t: 'Preparing a Standard Solution', goal: 'توزن المادة وتكمل بالماء وتحسب التركيز بالمولارية.',
      steps: [{
        q: 'اختار المذاب:',
        opts: [{ l: 'NaCl (M = 58.5)', v: '58.5' }, { l: 'NaOH (M = 40)', v: '40' }, { l: 'CuSO₄ (M = 160)', v: '160' }]
      }, {
        q: 'الكتلة اللي هتوزنها (جرام):', opts: [{ l: '2 جرام', v: '2' }, { l: '5 جرام', v: '5' }, { l: '10 جرام', v: '10' }]
      }, {
        q: 'حجم الدورق (ملي):', opts: [{ l: '250 ملي', v: '0.25' }, { l: '500 ملي', v: '0.5' }, { l: '1000 ملي', v: '1' }]
      }],
      calc: function (st) {
        var M = parseFloat(st[0]), m = parseFloat(st[1]), v = parseFloat(st[2]);
        var n = m / M, c = n / v;
        return { head: 'التركيز = ' + c.toFixed(3) + ' M', lines: ['عدد المولات = ' + m + ' ÷ ' + M + ' = ' + n.toFixed(3) + ' مول', 'التركيز = المولات ÷ الحجم باللتر = ' + n.toFixed(3) + ' ÷ ' + v + ' = ' + c.toFixed(3) + ' مولر'] };
      }
    },
    {
      id: 'sat', j: 1, k: 1, t: 'Saturated or Supersaturated', goal: 'تضيف مذاب على دفعات وتصنّف المحلول.',
      steps: [{
        q: 'بتضيف سكر على 100 ملي مية بالتدريج. بعد كام جرام بدأ يترسب في القاع؟',
        opts: [{ l: 'بعد 20 جرام — ولسه بيذوب بسرعة', v: 'under' }, { l: 'بعد 200 جرام — وبدأ يتجمع في القاع', v: 'sat' }, { l: 'سخّنت وبعدين برّدت فظهر بلورات', v: 'super' }]
      }],
      calc: function (st) {
        if (st[0] === 'under') return { head: 'محلول غير مشبع', lines: ['لسه بيقدر يذيب كمية زيادة عند نفس درجة الحرارة.'] };
        if (st[0] === 'sat') return { head: 'محلول مشبع', lines: ['وصل لأقصى كمية تذوب عند درجة الحرارة دي، وأي زيادة بتترسب.'] };
        return { head: 'محلول فوق مشبع', lines: ['اتشبع عند حرارة عالية، ولما برد زادت الكمية الذايبة عن حد الإشباع — أي هزة بتطلع بلورات.'] };
      }
    },
    {
      id: 'tit', j: 1, k: 3, t: 'Acid–Base Titration', goal: 'تضيف القاعدة نقطة نقطة لحد نقطة التعادل وتحسب تركيز الحمض.',
      steps: [{
        q: 'اختار الكاشف:',
        opts: [{ l: 'فينولفثالين', v: 'ph' }, { l: 'ميثيل أورانج', v: 'mo' }]
      }, {
        q: 'ابدأ إضافة NaOH 0.1 M على 25 ملي حمض. أضف لحد ما اللون يتغير:',
        opts: [{ l: 'أضفت 10 ملي — لسه مفيش تغيير', v: '10' }, { l: 'أضفت 20 ملي — اللون اتغير', v: '20' }, { l: 'أضفت 35 ملي — اللون غامق جدًا', v: '35' }]
      }],
      calc: function (st) {
        var v = parseFloat(st[1]);
        var ca = 0.1 * v / 25;
        var col = st[0] === 'ph' ? '#E8608C' : '#F2B544';
        return {
          color: col,
          head: 'تركيز الحمض = ' + ca.toFixed(3) + ' M',
          lines: [st[0] === 'ph' ? 'الفينولفثالين بيرد على الوسط القاعدي بلون وردي.' : 'ميثيل أورانج بيتحول من أحمر لأصفر في الوسط القاعدي.',
            'المعادلة: c₁v₁ = c₂v₂ ⇒ c₁ = (0.1 × ' + v + ') ÷ 25 = ' + ca.toFixed(3) + ' M',
            v === 20 ? 'دي أقرب نقطة لنقطة التعادل.' : 'الزيادة عن نقطة التعادل بتخلي اللون غامق — خد بالك من القراءة.']
        };
      }
    },
    {
      id: 'cond', j: 2, k: 0, t: 'Conductivity: Ionic vs Covalent', goal: 'تختبر المواد في دايرة كهربية وتشوف اللمبة بتنور ولا لأ.',
      steps: [{
        q: 'اختار المادة اللي هتحطها في الدايرة:',
        opts: [{ l: 'ملح طعام صلب NaCl', v: 'nacl_s' }, { l: 'محلول NaCl في الماء', v: 'nacl_aq' }, { l: 'سكر جلوكوز صلب', v: 'sugar' }, { l: 'محلول سكر', v: 'sugar_aq' }]
      }],
      calc: function (st) {
        var on = st[0] === 'nacl_aq';
        return {
          color: on ? '#0F6E56' : '#9AA8A4',
          head: on ? 'اللمبة نورت' : 'اللمبة منورتش',
          lines: [on ? 'أيونات Na⁺ و Cl⁻ حرة في المحلول فنقلت التيار.' : 'مفيش أيونات حرة تتحرك، فمفيش توصيل.',
            'المركب الأيوني الصلب مش بيوصل لأن أيوناته مقفولة في الشبكة البلورية؛ بيسري لما يدوب أو ينصهر.']
        };
      }
    },
    {
      id: 'bond', j: 2, k: 0, t: 'Bond Type from Properties', goal: 'تستنتج نوع الرابطة من درجة الانصهار والتوصيل.',
      steps: [{
        q: 'مادة صلبة: درجة انصهارها عالية جدًا، بتدوب في الماء، ومحلولها بيوصل الكهرباء. نوعها؟',
        opts: [{ l: 'أيونية', v: 'i' }, { l: 'تساهمية', v: 'c' }, { l: 'فلزية', v: 'm' }]
      }],
      calc: function (st) {
        if (st[0] === 'i') return { head: 'صح — أيونية', lines: ['شبكة أيونية قوية ⇒ انصهار عالي، وأيونات حرة في المحلول ⇒ توصيل.'] };
        if (st[0] === 'c') return { head: 'لأ — تساهمية', lines: ['المركبات التساهمية غالبًا انصهارها منخفض ومش بتوصل في المحلول (ماعدا الأحماض).'] };
        return { head: 'لأ — فلزية', lines: ['الفلزات بتوصل في الحالة الصلبة، لكن مش بتدوب في الماء عادةً.'] };
      }
    },
    {
      id: 'galv', j: 3, k: 0, t: 'Galvanic Cell', goal: 'تختار قطبين وتحسب القوة الدافعة الكهربية للخلية.',
      steps: [{
        q: 'اختار قطب الأنود (اللي بيتأكسد):',
        opts: [{ l: 'Zn (−0.76)', v: '-0.76' }, { l: 'Fe (−0.44)', v: '-0.44' }, { l: 'Cu (+0.34)', v: '0.34' }]
      }, {
        q: 'واختار قطب الكاثود:',
        opts: [{ l: 'Cu (+0.34)', v: '0.34' }, { l: 'Ag (+0.80)', v: '0.80' }, { l: 'Zn (−0.76)', v: '-0.76' }]
      }],
      calc: function (st) {
        var a = parseFloat(st[0]), c = parseFloat(st[1]);
        var e = c - a;
        var ok = e > 0;
        return {
          color: ok ? '#0F6E56' : '#CF3A4E',
          head: 'E° للخلية = ' + e.toFixed(2) + ' فولت',
          lines: [ok ? 'خلية شغالة: الأنود بيتأكسد والكاثود بيترسب عليه الفلز.' : 'الترتيب مقلوب — الأنود لازم يكون الأقل في جهد الاختزال، بدّل الأقطاب.',
            'الإلكترونات بتمشي من الأنود للكاثود في الدايرة الخارجية.']
        };
      }
    },
    {
      id: 'rust', j: 3, k: 2, t: 'Corrosion and Protection', goal: 'تجرّب طرق حماية مختلفة وتشوف أثرها.',
      steps: [{
        q: 'عندك مسمار حديد. هتعمله إيه قبل ما تحطه في مية وملح؟',
        opts: [{ l: 'تسيبه زي ما هو', v: 'none' }, { l: 'تدّه بوية', v: 'paint' }, { l: 'تغلفه بزنك (جلفنة)', v: 'zn' }, { l: 'تربطه بقطعة مغنيسيوم', v: 'mg' }]
      }],
      calc: function (st) {
        var M = {
          none: ['صدأ خلال أيام', '#B4552A', 'الحديد بيتأكسد: Fe → Fe²⁺ + 2e⁻ والأكسجين والماء بيكملوا الصدأ.'],
          paint: ['محمي طالما البوية سليمة', '#0F6E56', 'البوية بتعزل الحديد عن الأكسجين والماء — وأي خدش بيرجع الصدأ مكانه.'],
          zn: ['محمي حتى لو اتخدش', '#0F6E56', 'الزنك بيتأكسد قبل الحديد (حماية تضحية) فبيحميه من الخدوش.'],
          mg: ['محمي بقوة', '#0F6E56', 'المغنسيوم أنشط من الحديد فبيتأكسد هو الأول — ده مبدأ الحماية الكاثودية.']
        };
        var m = M[st[0]] || M.none;
        return { color: m[1], head: m[0], lines: [m[2]] };
      }
    },
    {
      id: 'elec', j: 3, k: 3, t: 'Electrolysis', goal: 'تشغّل خلية تحليل وتشوف النواتج عند كل قطب.',
      steps: [{
        q: 'اختار المحلول:',
        opts: [{ l: 'CuSO₄ بأقطاب جرافيت', v: 'cuso4' }, { l: 'NaCl مائي بأقطاب جرافيت', v: 'nacl' }, { l: 'CuSO₄ بقطب نحاس', v: 'cu' }]
      }],
      calc: function (st) {
        if (st[0] === 'cuso4') return { head: 'نحاس عند الكاثود وأكسجين عند الأنود', lines: ['الكاثود: Cu²⁺ + 2e⁻ → Cu (ترسيب نحاس أحمر)', 'الأنود: 2H₂O → O₂ + 4H⁺ + 4e⁻'] };
        if (st[0] === 'nacl') return { head: 'هيدروجين عند الكاثود وكلور عند الأنود', lines: ['الكاثود: 2H₂O + 2e⁻ → H₂ + 2OH⁻', 'الأنود: 2Cl⁻ → Cl₂ + 2e⁻'] };
        return { head: 'تنقية النحاس', lines: ['الكاثود: نحاس نقي بيترسب', 'الأنود: النحاس غير النقي بيذوب — الشوائب بتقع في القاع.'] };
      }
    }
  ];

  /* ================= الشاشات ================= */
  YN.chemLab = function () {
    YN.go(function () {
      var d = doneMap(), units = U();
      var h = top('Chemistry Lab', 'اعمل التجربة بإيدك، شوف النتيجة، وارجع لدرسها.');
      var doneN = EXP.filter(function (e) { return d[e.id]; }).length;
      h += '<div class="pc-hb"><div class="pc-hb-l"><b>' + doneN + ' / ' + EXP.length + '</b><small>تجربة خلصتها</small></div>' +
        '<div class="pc-hb-r"><b>4</b><small>وحدات المنهج</small></div></div>';
      for (var j = 0; j < units.length; j++) {
        var list = EXP.filter(function (e) { return e.j === j; });
        if (!list.length) continue;
        h += '<div class="lb-unit"><b>' + esc(units[j].n) + '</b><small>' + list.length + ' تجربة</small></div>';
        h += '<div class="lb-list">' + list.map(function (e) {
          var on = !!d[e.id];
          return '<button class="lb-row' + (on ? ' on' : '') + '" onclick="YN.labOpen(\'' + e.id + '\')">' +
            '<span class="lb-ic">' + ic(on ? 'check' : 'flask', 17) + '</span>' +
            '<span class="lb-t"><b dir="auto">' + esc(e.t) + '</b><small dir="auto">' + esc(lessonTitle(e.j, e.k)) + '</small></span>' +
            '<i class="lb-go">›</i></button>';
        }).join('') + '</div>';
      }
      h += '<button class="pr-btn ghost" onclick="YN.labScreen&&YN.labScreen()">تجارب عامة (فيزياء وكيمياء)</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };

  var RUN = { id: null, step: 0, st: [] };
  function expById(id) { var f = null; EXP.forEach(function (e) { if (e.id === id) f = e; }); return f; }
  YN.labOpen = function (id) {
    var e = expById(id); if (!e) return;
    RUN = { id: id, step: 0, st: [] };
    labStep();
  };
  function labStep() {
    var e = expById(RUN.id); if (!e) return;
    var step = e.steps[RUN.step];
    YN.go(function () {
      var h = top(e.t, 'الخطوة ' + (RUN.step + 1) + ' من ' + e.steps.length + ' — ' + lessonTitle(e.j, e.k), 'YN.chemLab()');
      h += '<div class="lb-goal">' + ic('drop', 14) + ' ' + esc(e.goal) + '</div>';
      if (!step) return labResult(e);
      h += '<div class="lb-card"><b dir="auto">' + esc(step.q) + '</b><div class="lb-opts">' + step.opts.map(function (o, n) {
        return '<button class="lb-opt" onclick="YN.labPick(' + n + ')">' + esc(o.l) + '</button>';
      }).join('') + '</div></div>';
      h += '<div class="lb-prog"><i style="width:' + Math.round(RUN.step / e.steps.length * 100) + '%"></i></div>';
      h += '<button class="pr-btn ghost" onclick="YN.go(function(){YN.lesson(1,' + e.j + ',' + e.k + ')})">' + ic('book', 15) + ' الدرس المرتبط</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
  YN.labPick = function (n) {
    var e = expById(RUN.id); if (!e) return;
    var step = e.steps[RUN.step]; if (!step) return;
    RUN.st[RUN.step] = step.opts[n].v;
    RUN.step++;
    labStep();
  };
  function labResult(e) {
    var r = e.calc(RUN.st) || {};
    markDone(e.id);
    YN.go(function () {
      var h = top('نتيجة التجربة', e.t, 'YN.chemLab()');
      h += '<div class="lb-res"' + (r.color ? ' style="background:' + r.color + '14;border-color:' + r.color + '55"' : '') + '>' +
        (r.color ? '<span class="lb-dot" style="background:' + r.color + '"></span>' : '') +
        '<b dir="auto">' + esc(r.head || '') + '</b></div>';
      h += '<div class="lb-card"><b>اللي حصل في التجربة</b>' + (r.lines || []).map(function (l) {
        return '<div class="lb-line" dir="auto">' + esc(l) + '</div>';
      }).join('') + '</div>';
      h += '<button class="pr-btn" onclick="YN.labOpen(\'' + e.id + '\')">أعد التجربة</button>' +
        '<button class="pr-btn ghost" onclick="YN.go(function(){YN.lesson(1,' + e.j + ',' + e.k + ')})">' + ic('book', 15) + ' افتح الدرس المرتبط</button>' +
        '<button class="pr-btn ghost" onclick="YN.chemLab()">رجوع للمعمل</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
})();
