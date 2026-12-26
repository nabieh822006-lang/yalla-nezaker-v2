/* ذاكر معي — حزمة الميزات: جولة أول استخدام، أسئلة شائعة، بلّغ عن مشكلة، إشعارات، تراجع عن حذف الحساب */
(function () {
  'use strict';
  var YN = window.YN = window.YN || {};
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function toast(m) { if (YN.toast) return YN.toast(m); var t = document.getElementById('toast'); if (t) { t.textContent = m; t.className = 'toast on'; setTimeout(function () { t.className = 'toast'; }, 2200); } }
  var APP = document.getElementById('app');
  function page(title, body) {
    APP.innerHTML = '<div class="c2hdr"><span onclick="YN.go(YN.account)" style="cursor:pointer;color:#5C6B72">‹</span><i class="c2bar"></i><div class="c2path"><b>' + esc(title) + '</b></div></div><div class="accBody">' + body + '</div>';
    window.scrollTo(0, 0);
  }

  /* ---------- ٩: جولة أول استخدام ---------- */
  var TOUR = [
    ['منهجك كله هنا', '٩ مواد، وكل مادة فيها وحدات ودروس. اضغط على أي مادة تبدأ.'],
    ['كل درس ٧ محطات', 'شرح، ملخص، كارت، أسئلة، بنك تعريفات، خريطة، وامتحان. تخلص المحطة تتفتح اللي بعدها.'],
    ['امتحن نفسك', 'امتحان بمؤقت ودرجة، وأي سؤال تغلط فيه بيرجعلك في المراجعة.'],
    ['حسابك وتقدمك', 'ادخل بجوجل عشان تقدمك يتحفظ وتفتحه من أي جهاز. من «حسابي» تقدر تعدّل اسمك وتشوف إحصائياتك.']
  ];
  YN.tour = function (i) {
    i = i || 0;
    var old = document.getElementById('ynTour'); if (old) old.remove();
    var d = document.createElement('div');
    d.id = 'ynTour';
    d.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(10,34,51,.55);display:grid;place-items:center;padding:18px;direction:rtl';
    d.innerHTML = '<div style="width:100%;max-width:380px;background:#fff;border-radius:22px;padding:22px 18px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.25)">' +
      '<div style="font-size:11.5px;color:#6B7A8F;font-weight:700">خطوة ' + (i + 1) + ' من ' + TOUR.length + '</div>' +
      '<h2 style="font-size:18px;margin:8px 0 8px;color:#0F2233">' + esc(TOUR[i][0]) + '</h2>' +
      '<p style="font-size:13.5px;color:#5C6B72;line-height:2;margin:0 0 18px">' + esc(TOUR[i][1]) + '</p>' +
      '<button id="ynTourNext" style="width:100%;background:#0F6E56;color:#fff;border:0;border-radius:14px;padding:13px;font:700 14px system-ui,Tahoma;cursor:pointer">' + (i < TOUR.length - 1 ? 'التالي' : 'يلا نبدأ') + '</button>' +
      '<button id="ynTourSkip" style="width:100%;margin-top:8px;background:#EFF4F2;color:#0F6E56;border:0;border-radius:14px;padding:11px;font:700 13px system-ui,Tahoma;cursor:pointer">تخطّي</button></div>';
    document.body.appendChild(d);
    document.getElementById('ynTourNext').onclick = function () { if (i < TOUR.length - 1) YN.tour(i + 1); else { LS('v2_tour', '1'); d.remove(); } };
    document.getElementById('ynTourSkip').onclick = function () { LS('v2_tour', '1'); d.remove(); };
  };
  function maybeTour() { if (LS('v2_user') && !LS('v2_tour')) setTimeout(function () { try { YN.tour(0); } catch (e) { } }, 900); }

  /* ---------- ٢٦: أسئلة شائعة ---------- */
  var FAQ = [
    ['التطبيق محتاج نت؟', 'لأ. بعد أول فتحة، الدروس والأسئلة والملخصات وصفحات الكتاب بتشتغل من غير نت. بس فيديوهات الشرح ومكالمة المساعدة محتاجين نت.'],
    ['تقدمي بيتحفظ فين؟', 'على جهازك أول حاجة، ولو دخلت بحساب جوجل بيتحفظ كمان على حسابك وتلاقيه لما تفتح من أي جهاز.'],
    ['أنا دخلت كضيف، أعمل إيه عشان أحفظ تقدمي؟', 'من «حسابي» اختار «حساب جوجل» وسجّل دخول. اللي عملته على الجهاز بيتنقل لحسابك تلقائي.'],
    ['نسيت الباسورد؟', 'الدخول بحساب جوجل، فالباسورد بتاع جوجل نفسه. لو نسيته رجّعه من حساب جوجل، مش من التطبيق.'],
    ['الدرس اللي بعده مقفول ليه؟', 'لازم تخلّص محطات الدرس الحالي الأول، وبعدها الدرس اللي بعده بيفتح لوحده.'],
    ['ليه الدرجة مش بتزيد؟', 'الدرجة بتتحسب من إجاباتك في الامتحانات والأسئلة. راجع الأخطاء من «مراجعة الأخطاء» وهتلاقي نفسك بتتحسن.'],
    ['أقدر أمسح بياناتي؟', 'أيوه، من «حسابي» تحت «منطقة الخطر» فيه «حذف الحساب»، وبعده فيه مهلة تراجع لو غيرت رأيك.'],
    ['لقيت غلط في درس، أعمل إيه؟', 'من «حسابي» → «بلّغ عن مشكلة»، اكتب اللي حصل وابعت. البلاغ بيوصل لصاحب البرنامج.'],
    ['البرنامج مش بيفتح عندي', 'اتأكد إنك فاتحه من كروم أو سفاري مش من متصفح جوه تطبيق تاني. لو لسه، من الإعدادات جرّب «التطبيق والمساعدة».'],
    ['إزاي أثبّت التطبيق على الشاشة؟', 'من كروم: القائمة (⋮) → «إضافة إلى الشاشة الرئيسية». هيشتغل زي التطبيق بأيقونته.']
  ];
  YN.faq = function () {
    page('الأسئلة الشائعة', FAQ.map(function (q, i) {
      return '<div class="accCard" style="margin-bottom:10px"><div onclick="YN.faqToggle(' + i + ')" style="cursor:pointer;display:flex;justify-content:space-between;gap:8px"><b style="font-size:13.5px">' + esc(q[0]) + '</b><span style="color:#0F6E56">▾</span></div><p id="faqA' + i + '" style="display:none;font-size:13px;line-height:2;color:#42555A;margin:8px 0 0">' + esc(q[1]) + '</p></div>';
    }).join(''));
  };
  YN.faqToggle = function (i) { var e = document.getElementById('faqA' + i); if (e) e.style.display = e.style.display === 'none' ? 'block' : 'none'; };

  /* ---------- ٢٥: بلّغ عن مشكلة ---------- */
  YN.report = function () {
    page('بلّغ عن مشكلة', '<div class="accCard"><b style="font-size:14px">إيه المشكلة؟</b><p style="font-size:12.5px;color:#6B7A8F;margin:6px 0 10px">اكتب اللي حصل، ولو تقدر اسم الدرس. البلاغ بيوصل لصاحب البرنامج.</p>' +
      '<textarea id="rpTxt" dir="auto" rows="4" placeholder="مثال: في درس 3 الوحدة 1 السؤال التاني الإجابة الصح مش موجودة" style="width:100%;border:1px solid #E3E8EF;border-radius:12px;padding:10px;font:14px system-ui,Tahoma"></textarea>' +
      '<button class="btn" style="margin-top:10px;width:100%" onclick="YN.reportSend()">ابعت البلاغ</button></div>');
  };
  YN.reportSend = function () {
    var el = document.getElementById('rpTxt'), t = (el && el.value || '').trim();
    if (t.length < 5) return toast('اكتب المشكلة الأول');
    var list = JS('v2_reports', []);
    list.unshift({ t: t, at: Date.now(), u: LS('v2_user') || '', e: LS('v2_email') || '', v: (navigator.userAgent || '').slice(0, 120) });
    LS('v2_reports', JSON.stringify(list.slice(0, 30)));
    LS('v2_sync_ts', JSON.stringify(Object.assign(JS('v2_sync_ts', {}), { v2_reports: Date.now() })));
    try { if (window.YNCloud) YNCloud.push(); } catch (e) { }
    toast('البلاغ اتبعت، شكراً ✓');
    YN.account();
  };

  /* ---------- ١٥: إعدادات الإشعارات ---------- */
  YN.notif = function () {
    var s = JS('v2_set', {});
    var on = s.remind !== 'off', time = s.remindAt || '17:00';
    page('الإشعارات', '<div class="accCard"><div style="display:flex;justify-content:space-between;align-items:center"><div><b style="font-size:14px">تذكير يومي</b><small style="display:block;color:#6B7A8F">نفتكرك تذاكر في نفس الوقت كل يوم</small></div>' +
      '<button class="btn ' + (on ? '' : 'gh') + '" onclick="YN.notifToggle()">' + (on ? 'شغال' : 'مقفول') + '</button></div>' +
      '<div style="margin-top:14px"><b style="font-size:13.5px">وقت التذكير</b><input type="time" value="' + esc(time) + '" onchange="YN.notifTime(this.value)" style="margin-top:6px;width:100%;border:1px solid #E3E8EF;border-radius:12px;padding:10px;font:14px system-ui"></div>' +
      '<p style="font-size:12px;color:#6B7A8F;line-height:1.9;margin-top:14px">التذكير بيظهر لما يكون البرنامج مفتوح أو في الخلفية على أندرويد. أول مرة هيطلب إذن الإشعارات من المتصفح.</p>' +
      '<button class="btn gh" style="width:100%;margin-top:10px" onclick="YN.notifAsk()">اسمح بالإشعارات</button></div>');
  };
  YN.notifToggle = function () { var s = JS('v2_set', {}); s.remind = (s.remind === 'off') ? 'on' : 'off'; LS('v2_set', JSON.stringify(s)); YN.notif(); };
  YN.notifTime = function (v) { var s = JS('v2_set', {}); s.remindAt = v; LS('v2_set', JSON.stringify(s)); toast('اتحفظ ✓'); };
  YN.notifAsk = function () {
    if (!('Notification' in window)) return toast('المتصفح ده مش بيدعم الإشعارات');
    Notification.requestPermission().then(function (p) { toast(p === 'granted' ? 'الإشعارات مسموحة ✓' : 'الإشعارات مرفوضة من المتصفح'); });
  };
  function remindLoop() {
    setInterval(function () {
      var s = JS('v2_set', {}); if (s.remind === 'off') return;
      var t = s.remindAt || '17:00', now = new Date(), hh = ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2);
      var day = now.toISOString().slice(0, 10);
      if (hh !== t || LS('v2_remind_day') === day) return;
      LS('v2_remind_day', day);
      var done = Object.keys(JS('v2_done', {})).length;
      var msg = 'وقت المذاكرة 📚 خلّصت ' + done + ' درس لحد دلوقتي. تعال نكمل شوية.';
      try {
        if ('Notification' in window && Notification.permission === 'granted') new Notification('ذاكر معي', { body: msg, icon: 'icon-192.png' });
        else toast(msg);
      } catch (e) { toast(msg); }
    }, 60000);
  }

  /* ---------- ١١: ترتيب القوائم ---------- */
  YN.libSort = function (v) { LS('v2_libsort', v); if (YN.library) YN.library(); };

  /* ---------- ٢: تراجع بعد حذف الحساب ---------- */
  var KEYS = ['v2_done', 'v2_results', 'v2_plan', 'v2_exams', 'v2_notes', 'v2_flags', 'v2_chal', 'v2_cardflags', 'v2_set', 'v2_last', 'v2_reports', 'v2_sync_ts', 'v2_user', 'v2_email', 'v2_photo', 'v2_uid', 'v2_tour'];
  function snapshot() { var o = {}; KEYS.forEach(function (k) { var v = LS(k); if (v != null) o[k] = v; }); return o; }
  function wrapDelete() {
    var old = YN.deleteAccount;
    if (!old || old.__wrapped) return;
    YN.deleteAccount = function () {
      if (!confirm('حذف الحساب نهائي؟ كل بياناتك هتتمسح ومفيش رجوع.')) return;
      if (!confirm('تأكيد أخير: امسح الحساب؟')) return;
      try { sessionStorage.setItem('v2_trash', JSON.stringify({ at: Date.now(), data: snapshot() })); } catch (e) { }
      /* مسح بيانات السحابة (progress) قبل المسح المحلي — في حدود القواعد الحالية */
      try {
        if (window.YNCloud && window.YNCloud.wipe) window.YNCloud.wipe();
      } catch (e) { }
      old.__wrapped = 1;
      old.call(null);
    };
    YN.deleteAccount.__wrapped = 1;
  }
  YN.restoreAccount = function () {
    var raw = null; try { raw = sessionStorage.getItem('v2_trash'); } catch (e) { }
    if (!raw) return toast('مفيش حساب ترجعه');
    var t; try { t = JSON.parse(raw); } catch (e) { return toast('مفيش حساب ترجعه'); }
    if (!t || !t.data || Date.now() - t.at > 7 * 86400000) { try { sessionStorage.removeItem('v2_trash'); } catch (e) { } return toast('مهلة التراجع خلصت'); }
    Object.keys(t.data).forEach(function (k) { LS(k, t.data[k]); });
    try { sessionStorage.removeItem('v2_trash'); } catch (e) { }
    toast('رجّعنا حسابك ✓');
    if (YN.home) YN.home();
  };
  function maybeUndo() {
    var raw = null; try { raw = sessionStorage.getItem('v2_trash'); } catch (e) { }
    if (!raw) return;
    var t; try { t = JSON.parse(raw); } catch (e) { return; }
    if (!t || !t.at || Date.now() - t.at > 7 * 86400000) return;
    var b = document.createElement('button');
    b.textContent = 'رجّع حسابي';
    b.style.cssText = 'position:fixed;inset-inline:16px;bottom:16px;z-index:9997;background:#0F6E56;color:#fff;border:0;border-radius:14px;padding:13px;font:700 14px system-ui,Tahoma;cursor:pointer;box-shadow:0 10px 24px rgba(15,110,86,.3)';
    b.onclick = function () { YN.restoreAccount(); b.remove(); };
    document.body.appendChild(b);
  }

  function checkMaint() {
    try {
      fetch('maint.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
        if (!d || !d.on) return;
        var el = document.createElement('div');
        el.id = 'ynMaint';
        el.style.cssText = 'position:fixed;inset:0;z-index:10001;background:#F8F8F8;display:grid;place-items:center;padding:24px;direction:rtl;font-family:system-ui,Tahoma';
        el.innerHTML = '<div style="max-width:380px;background:#fff;border:1px solid #E3E8EF;border-radius:22px;padding:26px 20px;text-align:center"><h2 style="font-size:19px;margin:0 0 8px">بنحدّث البرنامج دلوقتي</h2><p style="font-size:13.5px;color:#6B7A8F;line-height:2;margin:0">' + esc(d.msg || 'جرّب تاني بعد شوية.') + '</p></div>';
        document.body.appendChild(el);
      }).catch(function () { });
    } catch (e) { }
  }
  /* ---------- ٢٨: عدّادات الاستخدام (بتظهر في لوحة الإدارة) ---------- */
  function bump(k) {
    try {
      var m = JS('v2_pv', {}); m[k] = (m[k] || 0) + 1; LS('v2_pv', JSON.stringify(m));
      var ts = JS('v2_sync_ts', {}); ts.v2_pv = Date.now(); LS('v2_sync_ts', JSON.stringify(ts));
    } catch (e) { }
  }
  function wrapCounters() {
    var pairs = [['lesson', 'lesson'], ['card2', 'card'], ['examStart', 'exam'], ['studio', 'video'], ['library', 'library'], ['subjects', 'subjects'], ['home', 'home']];
    pairs.forEach(function (pr) {
      var k = pr[0], nm = pr[1], f = YN[k];
      if (typeof f !== 'function' || f.__cnt) return;
      YN[k] = function () { bump(nm); return f.apply(null, arguments); };
      YN[k].__cnt = 1;
    });
    window.addEventListener('pagehide', function () { bump('exit'); });
  }
  function boot() {
    wrapCounters();
    checkMaint();
    wrapDelete();
    maybeUndo();
    maybeTour();
    remindLoop();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 600); }); else setTimeout(boot, 600);
})();
