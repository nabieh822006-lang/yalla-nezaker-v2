/* ذاكر معي — الرئيسية الجديدة (شكل ذاكريلي) + المجتمع */
(function () {
  'use strict';
  var APP = document.getElementById('app'), NAV = document.getElementById('nav');
  var S = window.S || [];

  function LS(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function SS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ad(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function toast(t) { var e = document.getElementById('toast'); if (!e) return; e.textContent = t; e.classList.add('on'); setTimeout(function () { e.classList.remove('on'); }, 2400); }
  function ic(p, s) { return '<svg viewBox="0 0 24 24" width="' + (s || 18) + '" height="' + (s || 18) + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; }
  var I = {
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H19v3H6.5"/>',
    bulb: '<path d="M9 17.5h6M10 20.5h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.5.4.8 1 .8 1.6h5.4c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3z"/>',
    exam: '<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8.5 8.5h7M8.5 12.5h7M8.5 16.5h4"/>',
    card: '<rect x="3.5" y="6" width="17" height="12" rx="2.5"/><path d="M7 12h6M7 15h3"/>',
    board: '<rect x="3.5" y="4.5" width="17" height="11" rx="2"/><path d="M12 15.5V20M8.5 20h7"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
    cap: '<path d="M3 9l9-4 9 4-9 4z"/><path d="M7 11.5V16c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-4.5"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    flask: '<path d="M9 3h6M10 3v6l-4.5 8a2 2 0 0 0 1.7 3h9.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7.5 15h9"/>',
    game: '<rect x="3" y="7.5" width="18" height="10" rx="4"/><path d="M8 10.5v4M6 12.5h4M15.5 11.5h.01M17.5 13.5h.01"/>',
    tool: '<path d="M14.5 3.5a4.5 4.5 0 0 0-5.6 6.1L4 14.5V20h5.5l4.9-4.9a4.5 4.5 0 0 0 6.1-5.6l-2.8 2.8-2.9-.7-.7-2.9z"/>',
    plan: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h3M8 17h6"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5.5H5.5V8a3 3 0 0 0 3 3M16 5.5h2.5V8a3 3 0 0 1-3 3"/><path d="M12 13v4M9 20.5h6"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c0-3 2.5-5 5.5-5s5.5 2 5.5 5"/><path d="M16 5.5a3 3 0 0 1 0 5.6M17.5 20c0-2.2-.8-3.7-2-4.6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    cam: '<path d="M4 8.5h3l1.5-2.5h7L17 8.5h3v10H4z"/><circle cx="12" cy="13" r="3.2"/>',
    crown: '<path d="M3 8l3.5 3L12 5l5.5 6L21 8l-2 10H5z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    play: '<path d="M7 4.5l12 7.5-12 7.5z"/>',
    arrow: '<path d="M14 6l-6 6 6 6"/>',
    heart: '<path d="M12 20s-7.5-4.4-7.5-9.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 3.1C19.5 15.6 12 20 12 20z"/>',
    chat: '<path d="M20 12.5a7.5 7.5 0 0 1-11 6.6L4.5 20.5l1.4-4.3A7.5 7.5 0 1 1 20 12.5z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>'
  };

  /* ===== البيانات ===== */
  function user() { return LS('v2_user', '') || 'يوسف'; }
  function hello() { var h = new Date().getHours(); return h < 12 ? 'صباح الخير' : (h < 17 ? 'نهارك سعيد' : 'مساء الخير'); }
  function lastLesson() {
    var l = LS('v2_last', null);
    if (l && S[l.i] && S[l.i].u[l.j] && S[l.i].u[l.j].l[l.k]) return l;
    return { i: 0, j: 0, k: 0 };
  }
  function lessonTitle(i, j, k) { try { return S[i].u[j].l[k][0]; } catch (e) { return ''; } }
  function subName(i) { try { return S[i].ar || S[i].n; } catch (e) { return ''; } }
  function prog() {
    var st = LS('v2_prog', {}), n = 0, done = 0;
    S.forEach(function (s) { s.u.forEach(function (u) { u.l.forEach(function (l, k) { n++; }) }); });
    Object.keys(st).forEach(function (k) { if (st[k]) done++; });
    return { done: done, n: n, pct: n ? Math.round(done / n * 100) : 0 };
  }

  /* ===== أيقونة قسم ===== */
  var SEC = [
    ['منهجي', 'كتب صفك جاهزة للمذاكرة', 'book', 'g', 'YN.go(YN.subjects)'],
    ['الشرح والفهم', 'اسأل عن درسك وافهمه بطريقتك', 'bulb', 'b', 'YN.faheem()'],
    ['الواجب والامتحانات', 'حل واجبك واختبر نفسك', 'exam', 'r', 'YN.go(YN.examPick)'],
    ['التلخيص والملازم', 'لخص درسك وجهز ملزمتك', 'card', 'b', 'YN.go(YN.summaries)'],
    ['استوديو المنهج', 'اتفرج واسمع وشوف درسك', 'board', 'v', 'YN.go(YN.studio)'],
    ['الدروس والمحاضرات', 'فرّغ تسجيلك ونضّف صوته', 'mic', 't', 'YN.go(YN.studio)'],
    ['الدورات', 'كورسات خطوة بخطوة', 'cap', 'b', 'YN.coursesScreen()'],
    ['الحفظ والمراجعة', 'احفظ درسك وسمعه وراجعه', 'eye', 'p', 'YN.review()']
  ];

  function secGrid() {
    return '<div class="h2-grid">' + SEC.map(function (x) {
      return '<button class="h2-sec c-' + x[3] + '" onclick="' + x[4] + '">' +
        '<span class="h2-sico">' + ic(I[x[2]], 19) + '</span>' +
        '<b>' + x[0] + '</b><small>' + x[1] + '</small>' +
        '<i class="h2-sarrow">' + ic(I.arrow, 13) + '</i></button>';
    }).join('') + '</div>';
  }

  function navBar(on) {
    if (!NAV) return;
    NAV.style.display = '';
    NAV.innerHTML = (window.YN && YN.navHtml) ? YN.navHtml(on) : '';
    if (window.YN && YN.fitNav) YN.fitNav();
  }

  /* ===== الرئيسية ===== */
  function home() {
    navBar('home');
    var u = user(), l = lastLesson(), p = prog();
    var h = '<div class="h2">' +
      '<div class="h2-hero">' +
      '<div class="h2-hrow"><div class="h2-hello">' + hello() + ' يا <b>' + esc(u) + '</b></div>' +
      '<div class="h2-hchips">' +
      '<button class="h2-hchip" onclick="YN.go(YN.settings)">' + ic(I.menu, 16) + '</button>' +
      '<button class="h2-hchip gold" onclick="YN.h2Sub()">' + ic(I.crown, 15) + '</button>' +
      '</div></div>' +
      '<h1 class="h2-h1">عايز تعمل إيه النهارده؟</h1>' +
      '<div class="h2-search"><span class="h2-scam" onclick="YN.h2Cam()">' + ic(I.cam, 17) + '</span>' +
      '<input id="h2q" placeholder="اكتب… «عندي امتحان بكرة» أو اسم أداة" oninput="YN.h2Search(this.value)" onkeydown="if(event.key===\'Enter\')YN.h2Go(this.value)">' +
      '<span class="h2-sic">' + ic(I.search, 17) + '</span></div>' +
      '<div id="h2res"></div>' +
      '</div>' +
      '<div class="h2-body">' +

      '<button class="h2-cont" onclick="YN.lesson(' + l.i + ',' + l.j + ',' + l.k + ')">' +
      '<span class="h2-cplay">' + ic(I.play, 15) + '</span>' +
      '<span class="h2-ctxt"><b>كمّل من مكان ما وقفت</b>' +
      '<small>' + esc(subName(l.i)) + ' — ' + esc(lessonTitle(l.i, l.j, l.k)) + '</small>' +
      '<i class="h2-cbar"><u style="width:' + Math.max(4, p.pct) + '%"></u></i>' +
      '<em>هدف النهارده ' + ad(p.pct) + '%</em></span></button>' +

      '<div class="h2-two">' +
      '<button class="h2-mini" onclick="YN.go(YN.tasks)"><span class="h2-mico g">' + ic(I.plan, 17) + '</span><b>مهام النهارده</b><small>رتّب مهام يومك</small><i class="h2-mbtn">رتّب يومك</i></button>' +
      '<button class="h2-mini yellow" onclick="YN.examsScreen()"><span class="h2-mico o">' + ic(I.plan, 17) + '</span><b>عداد الامتحانات</b><small>ضيف ميعاد امتحانك وهيفضل يعد</small></button>' +
      '</div>' +

      '<div class="h2-three">' +
      '<button class="h2-tile lav" onclick="YN.faheem()"><span class="h2-tico">' + ic(I.bulb, 20) + '</span><b>المساعد الذكي</b><small>اسأل عن أي حاجة</small><i>' + ic(I.arrow, 12) + '</i></button>' +
      '<button class="h2-tile grn" onclick="YN.go(YN.library)"><span class="h2-tico">' + ic(I.book, 20) + '</span><b>ملفاتي بالمادة</b><small>سلسلة كل مادة</small><i>' + ic(I.arrow, 12) + '</i></button>' +
      '<button class="h2-tile blu" onclick="YN.go(YN.tasks)"><span class="h2-tico">' + ic(I.plan, 20) + '</span><b>مهامي</b><small>رتّب مهام يومك</small><i>' + ic(I.arrow, 12) + '</i></button>' +
      '</div>' +

      '<div class="h2-sh">جديد</div>' +
      '<div class="h2-grid">' +
      '<button class="h2-sec c-g" onclick="YN.parentReport(7)"><span class="h2-sico">' + ic(I.people, 19) + '</span><b>تقرير ولي الأمر</b><small>أرقام مذاكرة ابنك أسبوعي وشهري</small><i class="h2-sarrow">' + ic(I.arrow, 13) + '</i></button>' +
      '<button class="h2-sec c-r" onclick="YN.govExam()"><span class="h2-sico">' + ic(I.exam, 19) + '</span><b>امتحان بتايمر</b><small>ورقة كاملة بعدّاد ودرجة</small><i class="h2-sarrow">' + ic(I.arrow, 13) + '</i></button>' +
      '<button class="h2-sec c-b" onclick="YN.autoPlan()"><span class="h2-sico">' + ic(I.plan, 19) + '</span><b>جدول بيظبط نفسه</b><small>اللي فات بيتوزع لوحده</small><i class="h2-sarrow">' + ic(I.arrow, 13) + '</i></button>' +
      '<button class="h2-sec c-p" onclick="YN.srs()"><span class="h2-sico">' + ic(I.bulb, 19) + '</span><b>مراجعة الأخطاء</b><small>السؤال الغلط يرجعلك بميعاد</small><i class="h2-sarrow">' + ic(I.arrow, 13) + '</i></button>' +
      '<button class="h2-sec c-t" onclick="YN.conv()"><span class="h2-sico">' + ic(I.mic, 19) + '</span><b>تدريب المحادثة</b><small>English · Deutsch — اسمع ورد</small><i class="h2-sarrow">' + ic(I.arrow, 13) + '</i></button>' +
      '</div>' +

      '<div class="h2-sh">الأقسام</div>' + secGrid() +

      '<button class="h2-lab" onclick="YN.chemLab()"><span class="h2-labico">' + ic(I.flask, 22) + '</span>' +
      '<span class="h2-labt"><b>Chemistry Lab</b><small>Hands-on experiments from the curriculum</small></span>' + ic(I.arrow, 15) + '</button>' +

      '<div class="h2-sh">ألعاب المذاكرة</div>' +
      '<div class="h2-games">' +
      gameBtn('مملكة المذاكرة', 'board', 'v') + gameBtn('ألعاب من دروسك', 'game', 'g') +
      gameBtn('تحدي أصحابك', 'people', 'r') + gameBtn('تحدي اليوم', 'bulb', 'o') + gameBtn('إنجازاتي', 'trophy', 'b') +
      '</div>' +
      '<button class="h2-more" onclick="YN.challenges()">كل الألعاب ' + ic(I.arrow, 12) + '</button>' +

      '<div class="h2-sh">أدوات سريعة</div>' +
      '<div class="h2-chips">' +
      chip('امتحان سريع', 'YN.go(YN.examPick)') + chip('التحديات', 'YN.challenges()') +
      chip('راجع كلماتك', 'YN.tWords()') + chip('جلسة مذاكرة', 'YN.planOpen()') +
      chip('غرفة المذاكرة', 'YN.rooms()') + chip('ملخصي', 'YN.h2Summary()') +
      '</div>' +
      '<button class="h2-more" onclick="YN.go(YN.tools)">كل الأدوات ' + ic(I.arrow, 12) + '</button>' +

      '<div class="h2-sh">خططي</div>' +
      '<div class="h2-plan">' + [
        ['رفيق المذاكرة', 'YN.faheem()'], ['جدول مذاكرة', 'YN.planOpen()'],
        ['ورقة اليوم', 'YN.go(YN.tasks)'], ['عداد الامتحانات', 'YN.examsScreen()'], ['ليلة الامتحان', 'YN.nightScreen()'], ['عاداتي', 'YN.habitsScreen()'],
        ['ملاحظاتي', 'YN.go(YN.tasks)'], ['خطة المراجعة', 'YN.go(YN.subjects)'],
        ['المتصدرين', 'YN.h2Board()'], ['دفعاتي', 'YN.rooms()']
      ].map(function (x) {
        return '<button class="h2-pq" onclick="' + x[1] + '">' + x[0] + '</button>';
      }).join('') + '</div>' +

      '<button class="h2-row" onclick="YN.go(YN.library)"><span class="h2-rico">' + ic(I.book, 18) + '</span><b>مكتبتي</b><small>شنطتي وملفاتي وكتبي</small>' + ic(I.arrow, 14) + '</button>' +
      '<button class="h2-row" onclick="YN.h2Board()"><span class="h2-rico">' + ic(I.trophy, 18) + '</span><b>المتصدرين</b><small>نقاطك وترتيبك الأسبوعي</small>' + ic(I.arrow, 14) + '</button>' +
      '<button class="h2-row" onclick="YN.rooms()"><span class="h2-rico">' + ic(I.people, 18) + '</span><b>دفعاتي</b><small>جروبات مذاكرة بالكود</small>' + ic(I.arrow, 14) + '</button>' +
      '</div></div>';
    APP.innerHTML = h;
    window.scrollTo(0, 0);
  }

  function gameBtn(t, icon, tone) {
    return '<button class="h2-gb" onclick="YN.challenges()"><span class="h2-gbico ' + tone + '">' + ic(I[icon] || I.game, 19) + '</span><small>' + t + '</small></button>';
  }
  function chip(t, fn) { return '<button class="h2-chip" onclick="' + fn + '">' + t + '</button>'; }

  /* ===== بحث ===== */
  function search(q) {
    var box = document.getElementById('h2res'); if (!box) return;
    q = (q || '').trim();
    if (q.length < 2) { box.innerHTML = ''; return; }
    var nq = (window.YN && YN.norm) ? YN.norm(q) : q.toLowerCase();
    var out = [];
    S.forEach(function (s, i) {
      s.u.forEach(function (u, j) {
        u.l.forEach(function (l, k) {
          if (((window.YN && YN.norm) ? YN.norm(l[0]) : String(l[0]).toLowerCase()).indexOf(nq) >= 0 && out.length < 6) out.push({ i: i, j: j, k: k, t: l[0], s: s.ar || s.n });
        });
      });
    });
    if (!out.length) { box.innerHTML = '<div class="h2-res"><span class="h2-rempty">مفيش درس بالاسم ده</span></div>'; return; }
    box.innerHTML = '<div class="h2-res">' + out.map(function (x) {
      return '<button class="h2-ritem" onclick="YN.lesson(' + x.i + ',' + x.j + ',' + x.k + ')"><b dir="auto">' + esc(x.t) + '</b><small>' + esc(x.s) + '</small></button>';
    }).join('') + '</div>';
  }
  function goSearch(q) { search(q); }

  /* ===== شيتات مساعدة ===== */
  function sheet(html) {
    var w = document.createElement('div'); w.id = 'h2Sheet';
    w.innerHTML = '<div class="h2-sbg" onclick="YN.h2Close(event)"><div class="h2-sheet" onclick="event.stopPropagation()"><i class="h2-bar"></i>' + html + '</div></div>';
    document.body.appendChild(w);
  }
  function close(e) { var s = document.getElementById('h2Sheet'); if (s) s.remove(); }
  function sub() {
    sheet('<b class="h2-st">اشترك في ذاكر معي</b><p class="h2-sd">الباقة بتفتح التوليد بالذكاء الاصطناعي من غير حدود. السعر لسه مش متحدد — هنبلغك أول ما يبقى جاهز.</p><button class="h2-sbtn" onclick="YN.h2Close()">تمام</button>');
  }
  function cam() { toast('الكاميرا هتفتح في البحث عن درس — قريب'); }
  function lab() {
    sheet('<b class="h2-st">المعمل</b><p class="h2-sd">تجارب تفاعلية مربوطة بدروسك (فيزياء وكيمياء وأحياء). التجارب نفسها لسه بتتربط بالمنهج.</p><button class="h2-sbtn" onclick="YN.h2Close()">تمام</button>');
  }
  function board() {
    var s = LS('v2_chal', { coins: 0, level: 1, done: {} });
    var stars = 0; Object.keys(s.done || {}).forEach(function (k) { stars += s.done[k] || 0; });
    sheet('<b class="h2-st">المتصدرين</b>' +
      '<div class="h2-lb"><div><b>' + ad(s.level || 1) + '</b><small>مستواك</small></div>' +
      '<div><b>' + ad(s.coins || 0) + '</b><small>عملة</small></div>' +
      '<div><b>' + ad(stars) + '</b><small>نجمة</small></div></div>' +
      '<p class="h2-sd">الترتيب مع أصحابك بيفتح لما غرفة المذاكرة تبقى شغالة عند الكل.</p>' +
      '<button class="h2-sbtn" onclick="YN.h2Close();YN.challenges()">روح للتحديات</button>');
  }
  function summary() {
    var l = lastLesson();
    if (window.YN && YN.lsSummary) { YN.lsSummary(l.i, l.j, l.k, 'بسولة'); }
    else toast('افتح درس الأول');
  }
  function courses() {
    sheet('<b class="h2-st">الدورات</b><p class="h2-sd">كورسات إنجليزي وكومبيوتر خطوة بخطوة. المحتوى لسه بيتجهز — قولنا تحب نبدأ بأنهي كورس.</p>' +
      '<div class="h2-lb"><div><b>إنجليزي</b><small>من الصفر</small></div><div><b>كمبيوتر</b><small>أساسيات</small></div></div>' +
      '<button class="h2-sbtn" onclick="YN.h2Close()">تمام</button>');
  }

  /* ===== المجتمع ===== */
  var SEED = [
    { n: 'مريم حسن', t: 'ذاكرت ٣ ساعات النهارده بالطريقة الجديدة — بقالي أسبوع مش بفتح الكتاب غير ساعة. الفرق إنك بتختبر نفسك أول بأول.', l: 24, c: 3, w: 'من ٤ ساعات' },
    { n: 'أحمد سمير', t: 'نصيحة: خد ملخص الدرس في ٥ سطور قبل ما تنام، وبكرة الصبح هتلاقي دماغك فاكرة.', l: 41, c: 6, w: 'من ٩ ساعات' },
    { n: 'سلمى يوسف', t: 'مين عنده امتحان رياضيات الأسبوع الجاي؟ نعمل غرفة مذاكرة ونراجع الأسئلة مع بعض.', l: 12, c: 8, w: 'من ١٩ ساعة' }
  ];
  function feed() { return LS('v2_feed', []); }
  function saveFeed(f) { SS('v2_feed', f); }

  function community() {
    navBar('community');
    var mine = feed();
    var h = '<div class="h2"><div class="h2-chead"><b>المجتمع</b></div><div class="h2-body">' +
      '<div class="h2-comp"><span class="h2-cav">' + esc(user().slice(0, 1)) + '</span>' +
      '<button class="h2-cin" onclick="YN.h2Post()">بتفكر في إيه يا ' + esc(user()) + '؟</button></div>' +
      '<div class="h2-wa"><span class="h2-waico">' + ic(I.chat, 18) + '</span><div><b>قناة ذاكر معي على الواتساب</b><small>كل جديد ونصايح المذاكرة أول بأول</small></div>' +
      '<button onclick="YN.h2Wa()">انضم</button></div>' +
      mine.concat(SEED).map(function (p, i) {
        var liked = LS('v2_like_' + i, false);
        return '<div class="h2-post"><div class="h2-ph"><span class="h2-pav">' + esc(p.n.slice(0, 1)) + '</span><div><b>' + esc(p.n) + '</b><small>' + esc(p.w) + '</small></div></div>' +
          '<p class="h2-pt" dir="auto">' + esc(p.t) + '</p>' +
          '<div class="h2-pa"><button class="h2-pb' + (liked ? ' on' : '') + '" onclick="YN.h2Like(' + i + ',this)">' + ic(I.heart, 15) + ' أعجبني</button>' +
          '<button class="h2-pb" onclick="YN.h2Cmt(' + i + ')">' + ic(I.chat, 15) + ' تعليق</button>' +
          '<span class="h2-pc">' + ad(p.l + (liked ? 1 : 0)) + ' إعجاب · ' + ad(p.c + cmts(i).length) + ' تعليق</span></div></div>';
      }).join('') +
      '</div></div>';
    APP.innerHTML = h; window.scrollTo(0, 0);
  }
  function like(i, el) {
    var v = !LS('v2_like_' + i, false); SS('v2_like_' + i, v);
    if (el) { el.classList.toggle('on', v); }
    community();
  }
  function post() {
    sheet('<b class="h2-st">بوست جديد</b><textarea id="h2pt" class="h2-ta" placeholder="بتفكر في إيه؟" dir="auto"></textarea>' +
      '<button class="h2-sbtn" onclick="YN.h2Send()">انشر</button>');
  }
  function send() {
    var t = (document.getElementById('h2pt') || {}).value || '';
    if (t.trim().length < 3) { toast('اكتب حاجة الأول'); return; }
    var f = feed(); f.unshift({ n: user(), t: t.trim(), l: 0, c: 0, w: 'الآن' }); saveFeed(f);
    close(); community(); toast('اتنشر');
  }
  function cmts(i) { return LS('v2_cmts', {})[i] || []; }
  function cmt(i) {
    var list = cmts(i);
    sheet('<b class="h2-st">التعليقات</b>' +
      (list.length ? list.map(function (c) { return '<div class="h2-cm" dir="auto">' + esc(c) + '</div>'; }).join('') : '<p class="h2-sd">لسه مفيش تعليقات — كن أول واحد.</p>') +
      '<textarea id="h2ct" class="h2-ta" placeholder="اكتب تعليقك" dir="auto"></textarea>' +
      '<button class="h2-sbtn" onclick="YN.h2SendCmt(' + i + ')">أضف تعليق</button>');
  }
  function sendCmt(i) {
    var t = ((document.getElementById('h2ct') || {}).value || '').trim();
    if (t.length < 1) { toast('اكتب حاجة الأول'); return; }
    var all = LS('v2_cmts', {}); (all[i] = all[i] || []).push(t); SS('v2_cmts', all);
    close(); community(); toast('اتضاف');
  }
  function wa() { toast('لينك القناة لسه مش متسجل — قولي اللينك وأنا أضيفه'); }

  window.YN = window.YN || {};
  YN.home = home;
  YN.community = community;
  YN.h2Search = search; YN.h2Go = goSearch; YN.h2Sub = sub; YN.h2Cam = cam;
  YN.h2Lab = lab; YN.h2Board = board; YN.h2Summary = summary; YN.courses = courses;
  YN.h2Close = close; YN.h2Post = post; YN.h2Send = send; YN.h2Like = like; YN.h2Cmt = cmt; YN.h2SendCmt = sendCmt; YN.h2Wa = wa;
})();

/* إعادة رسم الرئيسية الجديدة بعد تحميل app.js */
(function boot() {
  function u() { try { return localStorage.getItem('v2_user'); } catch (e) { return null; } }
  function tick() { try { if (u() && window.YN && YN.home && !document.querySelector('.h2')) YN.home(); } catch (e) { } }
  tick(); setTimeout(tick, 80); setTimeout(tick, 400); setTimeout(tick, 1200);
})();
