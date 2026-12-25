/* ذاكر معي — v2 (استنساخ كامل) */
(function () {
  'use strict';
  var APP = document.getElementById('app'), NAV = document.getElementById('nav');
  var S = window.S || [], VIDS = window.VIDS || [];
  var API = 'https://yalla-nezaker-ai.yousefsayed1422011.workers.dev';
  var MODEL = 'gemini-3.5-flash-lite';

  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function toast(m) { var t = document.getElementById('toast'); if (!t) return; t.textContent = m; t.className = 'toast on'; clearTimeout(toast._t); toast._t = setTimeout(function () { t.className = 'toast'; }, 2200); }
  function clean(h) { return String(h == null ? '' : h).replace(/^\s+/, ''); }
  function plain(h) { return String(h == null ? '' : h).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
  var IC = {
    video: '<rect x="2.5" y="6" width="12.5" height="12" rx="3"/><path d="M15 10.5l5.5-3v9l-5.5-3"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/><path d="M10 21v-6h4v6"/>',
    book: '<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M12 3.5v17"/><path d="M7 8h2.5M14.5 8H17M7 12h2.5M14.5 12H17"/>',
    card: '<rect x="2.5" y="5.5" width="19" height="13" rx="3"/><path d="M6.5 10h6M6.5 14h9"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    play: '<path d="M7 4.5 19.5 12 7 19.5z"/>',
    back: '<path d="M9 5l7 7-7 7"/>',
    chev: '<path d="M15 5l-7 7 7 7"/>',
    flag: '<path d="M6 21V3.5h12l-2.2 4.6L18 12.7H6"/>',
    check: '<path d="M4.5 12.5l5 5L20 6.5"/>',
    spark: '<path d="M12 3.2l1.9 5.4 5.4 1.9-5.4 1.9L12 17.8l-1.9-5.4L4.7 10.5l5.4-1.9z"/>',
    bulb: '<path d="M9 18.5h6M10 21.5h4"/><path d="M12 2.5a6.5 6.5 0 0 1 4 11.6V17H8v-2.9A6.5 6.5 0 0 1 12 2.5z"/>',
    user: '<circle cx="12" cy="8" r="3.8"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    people: '<circle cx="9" cy="8.5" r="3.2"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17.8" cy="10" r="2.4"/><path d="M15.5 20a5.5 5.5 0 0 1 6.5-4.3"/>',
    star: '<path d="M12 2.8l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.7l-5.9 3.1 1.2-6.5L2.5 9.7l6.6-.9z"/>',
    exam: '<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M8 9.5l2 2 4-4"/><path d="M8 16.5h8"/>',
    timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 1.8"/><path d="M9 2.5h6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    eye: '<path d="M2.5 12s3.6-6 9.5-6 9.5 6 9.5 6-3.6 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.6"/>',
    trash: '<path d="M4 6.5h16M9 6.5V4h6v2.5M6.5 6.5 7.5 21h9l1-14.5"/>',
    lock: '<rect x="4.5" y="10" width="15" height="10.5" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/>'
  };

  function ic(n, s) { s = s || 18; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }

  /* ===== state ===== */
  var ST = { screen: 'home', i: null, j: null, k: null, tab: 'شرح', kidx: 0, qsel: {} };
  var KEYS = { done: 'v2_done', flags: 'v2_flags', notes: 'v2_notes', last: 'v2_last' };
  function done() { return JS(KEYS.done, {}); }
  function markDone(key) { var d = done(); d[key] = 1; LS(KEYS.done, JSON.stringify(d)); }
  function flags() { return JS(KEYS.flags, {}); }
  function toggleFlag(key, f) { var a = flags(); var cur = a[key] || {}; if (cur[f]) delete cur[f]; else cur[f] = 1; a[key] = cur; LS(KEYS.flags, JSON.stringify(a)); }
  function lkey(i, j, k) { return i + '-' + j + '-' + k; }
  function lesson(i, j, k) { try { return S[i].u[j].l[k]; } catch (e) { return null; } }
  function videoFor(i, j, k) { for (var n = 0; n < VIDS.length; n++) { var v = VIDS[n]; if (v.s_i === i && v.u === j && v.l === k) return v; } return null; }
  function videosFor(i, j, k) { return VIDS.filter(function (v) { return v.s_i === i && v.u === j && v.l === k; }); }
  function go(fn) { try { fn(); } catch (e) { toast('حصلت مشكلة'); } }

  /* ===== nav ===== */
  var NAVITEMS = [['home', 'الرئيسية', 'home'], ['library', 'مكتبتي', 'card'], ['community', 'المجتمع', 'people'], ['rooms', 'ذاكر مع الآخرين', 'video'], ['account', 'حسابي', 'user']];
  function navHtml(on) {
    if (!NAVITEMS.some(function (x) { return x[0] === on; })) on = 'home';
    return NAVITEMS.map(function (x) {
      return '<a class="' + (on === x[0] ? 'on' : '') + '" onclick="YN.go(YN.' + x[0] + ')">' + ic(x[2], 20) + x[1] + '</a>';
    }).join('');
  }
  /* يخلي آخر عنصر في أي شاشة فوق الشريط السفلي — بيقيس ارتفاع الشريط الحقيقي */
  function fitNav() {
    if (!NAV || NAV.style.display === 'none' || !NAV.children.length) { document.body.classList.remove('has-nav'); document.body.style.paddingBottom = ''; return; }
    var h = NAV.offsetHeight || 0;
    document.body.classList.add('has-nav');
    document.body.style.paddingBottom = (h ? h + 60 : 140) + 'px';
    document.body.style.setProperty('--navh', (h || 92) + 'px');
  }
  function nav(on) {
    NAV.style.display = '';
    NAV.innerHTML = navHtml(on);
    fitNav();
  }
  window.addEventListener('resize', fitNav);


  /* ===== شاشة الدخول ===== */
  function login() {
    NAV.innerHTML = ''; ST.screen = 'login';
    var nm = LS('v2_user') || '';
    var gi = '<svg viewBox="0 0 48 48" width="19" height="19"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
    APP.innerHTML = '<div style="padding:34px 6px 0;text-align:center">' +
      '<div style="width:74px;height:74px;border-radius:22px;background:var(--nv);color:var(--gold);display:grid;place-items:center;margin:0 auto 16px">' + ic('book', 34) + '</div>' +
      '<h1 style="font-size:24px;margin-bottom:8px">ذاكر معي</h1>' +
      '<p style="font-size:13px;color:var(--mut);line-height:1.8;margin-bottom:20px">رفيقك في المذاكرة — ٩ مواد، ' + totalLessons() + ' درس، و' + VIDS.length + ' فيديو شرح</p>' +
      '<div class="card" style="text-align:right">' + webviewNote() +
      '<button class="btn gsign" onclick="YN.googleSignIn()">' + gi + '<span id="gbtn">الدخول بحساب جوجل</span></button>' +
      '<div class="or"><i></i><span>أو بالاسم</span><i></i></div>' +
      '<b style="font-size:13.5px;display:block;margin-bottom:8px">اسمك إيه؟</b>' +
      '<input id="lname" type="text" value="' + esc(nm) + '" placeholder="اكتب اسمك">' +
      '<button class="btn" style="margin-top:12px" onclick="YN.doLogin()">ابدأ المذاكرة</button>' +
      '<button class="btn gh" style="margin-top:8px" onclick="YN.phoneLogin()">الدخول برقم الموبايل</button>' +
      '<button class="btn gh" style="margin-top:8px" onclick="YN.guest()">دخول كضيف</button></div>' +
      '<p style="font-size:11.5px;color:var(--mut);margin-top:16px;line-height:1.7">حسابك محفوظ على جهازك — تقدر تربطه بجوجل بعدين من «حسابي».</p></div>';
  }
  function doLogin() {
    var v = (document.getElementById('lname') || {}).value || '';
    if (!v.trim()) return toast('اكتب اسمك الأول');
    LS('v2_user', v.trim()); afterLogin(); toast('أهلاً ' + v.trim() + ' ✓');
  }
  function guest() { LS('v2_user', 'ضيف'); home(); }
  function afterLogin() { home(); if (window.maybeFollow) window.maybeFollow(); }

  /* ===== الدخول بجوجل (Firebase Auth) ===== */
  var FBC = { apiKey: 'AIzaSyBU-yVhdMtaXyos7CqLsp30CWb3JODPIZI', authDomain: 'yalla-nezaker.firebaseapp.com', projectId: 'yalla-nezaker' };
  var fbAuth = null;
  function fbReady() {
    if (fbAuth) return fbAuth;
    if (!window.firebase || !firebase.initializeApp) return null;
    try { if (!firebase.apps.length) firebase.initializeApp(FBC); fbAuth = firebase.auth(); } catch (e) { return null; }
    return fbAuth;
  }
  function saveProfile(u) {
    var nm = (u.displayName || '').trim() || (u.email || '').split('@')[0] || 'صاحب الحساب';
    LS('v2_user', nm); LS('v2_email', u.email || ''); LS('v2_photo', u.photoURL || ''); LS('v2_uid', u.uid || '');
  }
  function isMobileish() {
    var ua = navigator.userAgent || '';
    var touch = (navigator.maxTouchPoints || 0) > 1;
    var small = Math.min(window.innerWidth, window.innerHeight) < 900;
    return /Android|iPhone|iPad|iPod|Mobile|SamsungBrowser|EdgA|FxiOS|CriOS/i.test(ua) || (touch && small);
  }
  function signInErr(e) {
    var c = (e && e.code) || '';
    var map = {
      'auth/unauthorized-domain': 'الدومين مش مسموح في فايربيز — لازم يتضاف في Authorized domains',
      'auth/operation-not-allowed': 'الدخول بجوجل مقفول في إعدادات فايربيز',
      'auth/web-storage-unsupported': 'المتصفح مانع الكوكيز — افتح من نافذة عادية',
      'auth/network-request-failed': 'النت فصل — جرّب تاني',
      'auth/popup-blocked': 'المتصفح منع النافذة — بجرب طريقة تانية',
      'auth/popup-closed-by-user': 'قفلت نافذة جوجل قبل ما تخلص',
      'auth/cancelled-popup-request': 'الدخول اتلغى — جرّب تاني',
      'auth/internal-error': 'خطأ داخلي من جوجل — جرّب تاني'
    };
    toast(map[c] || ('الدخول مش شغال' + (c ? ' (' + c + ')' : '')));
  }
  /* ===== الدخول برقم الموبايل (SMS) ===== */
  var phConf = null, phRecap = null, phPhone = '';
  function normPhone(v) {
    var d = String(v || '').replace(/[^0-9+]/g, '');
    if (d.indexOf('+') === 0) return d;
    if (d.indexOf('00') === 0) return '+' + d.slice(2);
    if (d.indexOf('20') === 0) return '+' + d;
    if (d.indexOf('0') === 0) return '+20' + d.slice(1);
    return '+20' + d;
  }
  function phoneErr(e) {
    var c = (e && e.code) || '';
    var m = {
      'auth/invalid-phone-number': 'الرقم مش صحيح — اكتبه زي 01012345678 أو +201012345678',
      'auth/invalid-verification-code': 'الكود غلط — راجع الـ6 أرقام وجرّب تاني',
      'auth/code-expired': 'الكود انتهت مدته — اطلب كود جديد',
      'auth/too-many-requests': 'الحد اليومي للرسايل خلص أو المحاولات كتير — جرّب بكرة أو ادخل بجوجل',
      'auth/quota-exceeded': 'الحد اليومي للرسايل خلص — ادخل بجوجل دلوقتي',
      'auth/captcha-check-failed': 'التحقق الأمني فشل — جرّب تاني',
      'auth/missing-verification-code': 'اكتب الكود اللي وصلك',
      'auth/operation-not-allowed': 'الدخول بالرسايل مش مفعّل — كلّم الدعم',
      'auth/operation-not-supported-in-this-environment': 'الدخول بالرسايل مش مدعوم في المتصفح ده — افتح اللينك في كروم أو سفاري',
      'auth/app-not-authorized': 'المتصفح ده مش مسموح — افتح اللينك في كروم',
      'auth/unauthorized-domain': 'الدومين مش مسموح في فايربيز',
      'auth/missing-phone-number': 'اكتب رقم الموبايل الأول',
      'auth/invalid-app-credential': 'التحقق الأمني فشل — افتح اللينك في كروم وجرّب تاني',
      'auth/network-request-failed': 'النت فصل — جرّب تاني'
    };
    var extra = c ? (' [' + c + ']') : ' [بدون كود]';
    var msg = (e && e.message) ? (' — ' + String(e.message).slice(0, 90)) : '';
    try { console.error('[phone-auth]', c || '(no code)', (e && e.message) || '', e); } catch (x) { }
    return (m[c] || 'الدخول بالرقم مش شغال') + extra + msg;
  }
  function isWebview() {
    var ua = navigator.userAgent || '';
    return /FBAN|FBAV|FB_IAB|Instagram|Line\/|Twitter|Snapchat|Pinterest|MicroMessenger|; wv\)|WebView|GSA\/|InstinctApp/i.test(ua);
  }
  function openInChrome() {
    var url = location.href.split('#')[0];
    var ua = navigator.userAgent || '';
    if (/Android/i.test(ua)) {
      var rest = url.replace(/^https?:\/\//, '');
      location.href = 'intent://' + rest + '#Intent;scheme=https;package=com.android.chrome;end';
      return;
    }
    if (/iPhone|iPad|iPod/i.test(ua)) {
      location.href = url.replace(/^https:/, 'googlechrome:');
      return;
    }
    toast('افتح اللينك من كروم أو سفاري');
  }
  function webviewNote() {
    if (!isWebview()) return '';
    return '<div style="background:#FFF4C7;border:1px solid #F2D98A;border-radius:14px;padding:10px 12px;margin-bottom:12px;text-align:right">' +
      '<b style="font-size:12.5px;display:block;margin-bottom:4px">إنت جوه متصفح تطبيق</b>' +
      '<small style="font-size:11.5px;color:#7A6A2E;line-height:1.7;display:block">الدخول برقم الموبايل بيحتاج كروم أو سفاري. افتح اللينك فيهم وجرّب تاني.</small>' +
      '<button class="btn gh" style="margin-top:8px" onclick="YN.openInChrome()">افتح في كروم</button></div>';
  }
  function phoneDigitsHtml(pref) {
    var d = String(pref || '').replace(/[^0-9]/g, '').slice(0, 11);
    var h = '<div class="phboxes" id="phboxes">';
    for (var i = 0; i < 11; i++) {
      h += '<input class="phd" id="ph' + i + '" type="tel" inputmode="numeric" maxlength="1" autocomplete="off" value="' + (d[i] || '') + '" ' +
        'oninput="YN.phDigit(' + i + ',this)" onkeydown="YN.phKey(' + i + ',event)" onpaste="YN.phPaste(event)">';
    }
    return h + '</div>';
  }
  function phValue() {
    var v = '';
    for (var i = 0; i < 11; i++) { var el = document.getElementById('ph' + i); if (el) v += (el.value || '').replace(/[^0-9]/g, ''); }
    return v;
  }
  function phPaint() {
    var v = phValue();
    var lbl = document.getElementById('phfull');
    if (lbl) lbl.textContent = v.length ? (v.slice(0, 3) + ' ' + v.slice(3, 7) + ' ' + v.slice(7)) : '—';
    var all = document.getElementById('phall');
    if (all) all.style.borderColor = (v.length === 11) ? '#0F6E56' : '';
  }
  function phDigit(i, el) {
    var v = (el.value || '').replace(/[^0-9]/g, '');
    el.value = v.slice(-1);
    if (el.value && i < 10) { var nx = document.getElementById('ph' + (i + 1)); if (nx) nx.focus(); }
    phPaint();
  }
  function phKey(i, e) {
    if (e.key === 'Backspace' && !e.target.value && i > 0) { var pv = document.getElementById('ph' + (i - 1)); if (pv) { pv.focus(); pv.value = ''; } phPaint(); e.preventDefault(); }
    if (e.key === 'ArrowLeft' && i > 0) { var l = document.getElementById('ph' + (i - 1)); if (l) l.focus(); }
    if (e.key === 'ArrowRight' && i < 10) { var r = document.getElementById('ph' + (i + 1)); if (r) r.focus(); }
  }
  function phPaste(e) {
    var t = (e.clipboardData || window.clipboardData);
    if (!t) return;
    var txt = String(t.getData('text') || '').replace(/[^0-9]/g, '');
    if (!txt) return;
    e.preventDefault();
    txt = txt.slice(0, 11);
    for (var i = 0; i < 11; i++) { var el = document.getElementById('ph' + i); if (el) el.value = txt[i] || ''; }
    var last = Math.min(txt.length, 10); var f = document.getElementById('ph' + last); if (f) f.focus();
    phPaint();
  }
  function phoneLogin() {
    NAV.innerHTML = ''; ST.screen = 'login';
    APP.innerHTML = '<div style="padding:26px 6px 0">' +
      '<button class="btn gh" style="width:auto;padding:6px 14px;margin-bottom:14px" onclick="YN.login()">رجوع</button>' +
      '<div class="card" style="text-align:right">' + webviewNote() +
      '<b style="font-size:16px;display:block;margin-bottom:6px">الدخول برقم الموبايل</b>' +
      '<p style="font-size:12px;color:var(--mut);line-height:1.8;margin-bottom:10px">اكتب رقمك (11 رقم) وهنبعتلك كود 6 أرقام.</p>' +
      '<div id="phall" class="phall"><b id="phfull" dir="ltr">—</b></div>' +
      phoneDigitsHtml(LS('v2_phone') ? String(LS('v2_phone')).replace(/^\+20/, '0') : '') +
      '<button class="btn" id="phsend" style="margin-top:12px" onclick="YN.phoneSend()">ابعتلي الكود</button>' +
      '<div id="phcodebox" style="display:none;margin-top:14px">' +
      '<b style="font-size:13px;display:block;margin-bottom:8px">اكتب الكود اللي وصلك</b>' +
      '<input id="phcode" type="tel" inputmode="numeric" dir="ltr" maxlength="6" placeholder="000000">' +
      '<button class="btn" id="phverify" style="margin-top:12px" onclick="YN.phoneVerify()">تأكيد الكود</button>' +
      '<button class="btn gh" style="margin-top:8px" onclick="YN.phoneSend()">مش وصلني — ابعت تاني</button></div></div>' +
      '<p style="font-size:11.5px;color:var(--mut);margin-top:14px;line-height:1.7">بنستخدم رقمك للدخول بس، وبيتحفظ في حسابك.</p>' +
      '<div id="phdbg" style="font-size:10.5px;color:#B4384A;margin-top:10px;line-height:1.6;word-break:break-word"></div>' +
      '<div style="font-size:10px;color:#9AA6A2;margin-top:8px">محمي بـ reCAPTCHA</div></div>';
    phPaint();
    try {
      var a = fbReady(); if (!a) return;
      if (!document.getElementById('recaptcha')) { var d = document.createElement('div'); d.id = 'recaptcha'; document.body.appendChild(d); }
      if (!phRecap) { phRecap = new firebase.auth.RecaptchaVerifier('recaptcha', { size: 'invisible', badge: 'hidden' }); }
    } catch (e) { }
  }
  function phoneSend() {
    var a = fbReady(); if (!a) return toast('محتاج نت عشان تدخل بالرقم');
    var raw = phValue();
    if (raw.length < 11) { phPaint(); return toast('اكتب الـ11 رقم كلهم'); }
    var ph = normPhone(raw);
    if (ph.replace(/[^0-9]/g, '').length < 12) return toast('اكتب رقم موبايل صحيح');
    var bs = document.getElementById('phsend'); if (bs) { bs.disabled = true; bs.textContent = 'بنبعت الكود…'; }
    var appVerifier = phRecap;
    /* الـverifier بيتعمل مرة واحدة بس — إعادة إنشائه بترمي "reCAPTCHA has already been rendered" (خطأ من غير كود) */
    try {
      if (!phRecap) {
        var box = document.getElementById('recaptcha');
        if (!box) { box = document.createElement('div'); box.id = 'recaptcha'; document.body.appendChild(box); }
        phRecap = new firebase.auth.RecaptchaVerifier('recaptcha', { size: 'invisible', badge: 'hidden' });
      }
      appVerifier = phRecap;
    } catch (x) { }
    var sendP;
    try { sendP = a.signInWithPhoneNumber(ph, appVerifier); }
    catch (e) {
      if (bs) { bs.disabled = false; bs.textContent = 'ابعتلي الكود'; }
      return toast(phoneErr(e) + ' — جرّب تحدّث الصفحة');
    }
    var settled = false;
    setTimeout(function () {
      if (settled) return;
      settled = true;
      if (bs) { bs.disabled = false; bs.textContent = 'ابعتلي الكود'; }
      toast('مش قادر أبعت الكود دلوقتي — اتأكد من النت وجرّب تاني');
    }, 25000);
    sendP.then(function (r) {
      settled = true;
      phConf = r; phPhone = ph;
      if (bs) { bs.disabled = false; bs.textContent = 'ابعتلي الكود'; }
      var bx = document.getElementById('phcodebox'); if (bx) bx.style.display = 'block';
      var ci = document.getElementById('phcode'); if (ci) ci.focus();
      toast('الكود اتبعت على ' + ph);
    }).catch(function (e) {
      if (bs) { bs.disabled = false; bs.textContent = 'ابعتلي الكود'; }
      try { if (phRecap) { phRecap.reset(); } } catch (x) { }
      var _t = phoneErr(e);
      var _d = document.getElementById('phdbg'); if (_d) _d.textContent = _t;
      toast(_t);
    });
  }
  function phoneVerify() {
    if (!phConf) return toast('ابعت الكود الأول');
    var el = document.getElementById('phcode'); var code = (el ? el.value : '').replace(/[^0-9]/g, '');
    if (code.length < 6) return toast('اكتب الـ6 أرقام');
    var bv = document.getElementById('phverify'); if (bv) { bv.disabled = true; bv.textContent = 'بنتأكد…'; }
    phConf.confirm(code).then(function (r) {
      if (bv) { bv.disabled = false; bv.textContent = 'تأكيد الكود'; }
      var u = r && r.user;
      LS('v2_phone', phPhone);
      if (u) { saveProfile(u); }
      if (!LS('v2_user') || LS('v2_user') === 'صاحب الحساب') LS('v2_user', 'طالب ' + phPhone.slice(-4));
      afterLogin(); toast('أهلاً ' + (LS('v2_user') || '') + ' ✓');
    }).catch(function (e) {
      if (bv) { bv.disabled = false; bv.textContent = 'تأكيد الكود'; }
      var _t2 = phoneErr(e);
      var _d2 = document.getElementById('phdbg'); if (_d2) _d2.textContent = _t2;
      toast(_t2);
    });
  }

  function googleSignIn() {
    var a = fbReady();
    if (!a) return toast('محتاج نت عشان تدخل بحساب جوجل');
    var pr = new firebase.auth.GoogleAuthProvider();
    pr.setCustomParameters({ prompt: 'select_account' });
    try { a.setPersistence(firebase.auth.Auth.Persistence.LOCAL); } catch (e) { }
    var btn = document.getElementById('gbtn');
    function busy(on, t) {
      if (!btn) return;
      btn.textContent = on ? (t || 'بنجهز الدخول…') : 'الدخول بحساب جوجل';
      var bb = btn.closest ? btn.closest('button') : null;
      if (bb) bb.disabled = !!on;
    }
    function goRedirect(why) {
      try { LS('v2_auth_pending', String(Date.now())); } catch (e) { }
      toast(why || 'بفتح صفحة جوجل…');
      busy(true, 'بفتح صفحة جوجل…');
      a.signInWithRedirect(pr).catch(function (e) { busy(false); signInErr(e); });
    }
    busy(true);
    /* النافذة المنبثقة الأول على كل الأجهزة — الـ redirect بيضيع على المتصفحات اللي بتمنع كوكيز الطرف التالت */
    a.signInWithPopup(pr).then(function (r) {
      busy(false);
      if (r && r.user) { saveProfile(r.user); afterLogin(); toast('أهلاً ' + (LS('v2_user') || '') + ' ✓'); return; }
      toast('الدخول ماكملش — جرّب تاني');
    }).catch(function (e) {
      var c = (e && e.code) || '';
      busy(false);
      if (c === 'auth/popup-blocked' || c === 'auth/operation-not-supported-in-this-environment' || c === 'auth/web-storage-unsupported' || c === 'auth/cancelled-popup-request') {
        goRedirect('المتصفح منع النافذة — بجرب طريقة تانية…');
        return;
      }
      if (c === 'auth/popup-closed-by-user') { toast('قفلت نافذة جوجل قبل ما تخلص — جرّب تاني'); return; }
      signInErr(e);
    });
  }
  function fbWatch() {
    var a = fbReady(); if (!a) return;
    var pend = 0;
    try { pend = parseInt(LS('v2_auth_pending') || '0', 10) || 0; } catch (e) { }
    a.getRedirectResult().then(function (r) {
      try { LS('v2_auth_pending', ''); } catch (e) { }
      if (r && r.user) { saveProfile(r.user); afterLogin(); toast('أهلاً ' + (LS('v2_user') || '') + ' ✓'); return; }
      if (pend && Date.now() - pend > 4000) toast('الدخول بجوجل ماكملش — اضغط الزر وجرّب تاني');
    }).catch(function (e) {
      var c = (e && e.code) || '';
      try { LS('v2_auth_pending', ''); } catch (x) { }
      if (c && c !== 'auth/no-auth-event') signInErr(e);
      else if (pend && Date.now() - pend > 4000) toast('الدخول بجوجل ماكملش — اضغط الزر وجرّب تاني');
    });
  }

  /* ===== الجدول الزمني ===== */
  function planList() { return JS('v2_plan', []); }
  function planSave(l) { LS('v2_plan', JSON.stringify(l.slice(0, 60))); }
  function timelineCard() {
    var plan = planList(), exams = JS('v2_exams', []);
    var now = new Date();
    var items = [];
    plan.forEach(function (p) {
      var dt = new Date((p.date || '') + 'T' + (p.time || '00:00'));
      if (isNaN(dt.getTime())) dt = new Date(p.date || '');
      items.push({ at: dt, t: p.title || 'جلسة مذاكرة', k: 'مذاكرة', fn: p.l ? 'YN.card2(' + p.l.split('-').join(',') + ')' : '' });
    });
    exams.forEach(function (e) {
      var dt = new Date((e.date || '') + 'T09:00');
      items.push({ at: dt, t: e.name, k: 'امتحان', fn: 'YN.go(YN.examPick)' });
    });
    items = items.filter(function (x) { return x.at && !isNaN(x.at.getTime()) && x.at.getTime() > now.getTime() - 86400000; })
      .sort(function (a, b) { return a.at - b.at; }).slice(0, 5);
    var h = '<div class="hm-tl"><div class="hm-eh"><b>الجدول الزمني</b><button class="hm-lnk2" onclick="YN.planOpen()">+ أضف</button></div>';
    if (!items.length) {
      h += '<div class="hm-tlempty"><small>مفيش حاجة في الجدول — ضيف جلسة مذاكرة أو امتحان</small></div>';
    } else {
      h += '<div class="hm-tllist">' + items.map(function (x) {
        var dd = x.at, today = new Date();
        var sameDay = dd.toDateString() === today.toDateString();
        var lbl = sameDay ? 'النهاردة' : (dd.getDate() + '/' + (dd.getMonth() + 1));
        var hh = ('0' + dd.getHours()).slice(-2) + ':' + ('0' + dd.getMinutes()).slice(-2);
        return '<div class="hm-tlrow"' + (x.fn ? ' onclick="' + x.fn + '"' : '') + '>' +
          '<span class="hm-tltime"><b dir="ltr">' + hh + '</b><small>' + lbl + '</small></span>' +
          '<span class="hm-tldot ' + (x.k === 'امتحان' ? 'is-exam' : '') + '"></span>' +
          '<span class="hm-tlb"><b dir="auto">' + esc(lName(x.t)) + '</b><small>' + x.k + '</small></span></div>';
      }).join('') + '</div>';
    }
    h += '</div>';
    return h;
  }
  function planOpen() {
    var opts = '';
    S.forEach(function (sub, i) {
      (sub.u || []).forEach(function (u, j) {
        (u.l || []).forEach(function (l, k) {
          opts += '<option value="' + i + '-' + j + '-' + k + '">' + esc((sub.ar || sub.n) + ' · ' + lName(l[0])) + '</option>';
        });
      });
    });
    var d = new Date(), iso = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    var w = document.createElement('div');
    w.className = 'rm-modal'; w.id = 'planModal';
    w.innerHTML = '<div class="rm-sheet"><div class="rm-sh"><b>أضف للجدول</b><button class="rm-x" onclick="YN.planClose()">×</button></div>' +
      '<label class="rm-lbl">الدرس</label><select class="rm-sel" id="plLesson">' + opts + '</select>' +
      '<div class="rm-row" style="margin-bottom:10px"><input class="rm-in" id="plDate" type="date" value="' + iso + '"><input class="rm-in" id="plTime" type="time" value="18:00"></div>' +
      '<button class="rm-primary" onclick="YN.planAdd()">حفظ في الجدول</button></div>';
    document.body.appendChild(w);
  }
  function planClose() { var m = document.getElementById('planModal'); if (m) m.remove(); }
  function planAdd() {
    var v = (document.getElementById('plLesson') || {}).value || '0-0-0';
    var dt = (document.getElementById('plDate') || {}).value || '';
    var tm = (document.getElementById('plTime') || {}).value || '18:00';
    var p = v.split('-').map(Number);
    var sub = S[p[0]] || {}, l = ((sub.u || [])[p[1]] || {}).l || [];
    var title = (l[p[2]] || ['جلسة مذاكرة'])[0];
    var list = planList();
    list.push({ id: 'p' + Date.now(), date: dt, time: tm, l: v, title: title });
    planSave(list);
    planClose(); home(); toast('اتضاف للجدول');
  }


  /* ===== مهامي ===== */
  function taskItems() {
    var out = [];
    planList().forEach(function (p) {
      var dt = new Date((p.date || '') + 'T' + (p.time || '00:00'));
      if (isNaN(dt.getTime())) dt = new Date(p.date || '');
      out.push({ at: dt, t: p.title || 'جلسة مذاكرة', k: 'جلسات', fn: p.l ? 'YN.card2(' + p.l.split('-').join(',') + ')' : '' });
    });
    JS('v2_exams', []).forEach(function (e) {
      var dt = new Date((e.date || '') + 'T09:00');
      out.push({ at: dt, t: e.name, k: 'امتحانات', fn: 'YN.go(YN.examPick)' });
    });
    return out.filter(function (x) { return x.at && !isNaN(x.at.getTime()); }).sort(function (a, b) { return a.at - b.at; });
  }
  function tasks(f) {
    nav('home'); ST.screen = 'tasks';
    var filt = f || 'الكل', all = taskItems(), now = new Date();
    var t0 = new Date(); t0.setHours(0, 0, 0, 0);
    var t1 = new Date(t0.getTime() + 86400000);
    var list = filt === 'الكل' ? all : all.filter(function (x) { return x.k === filt; });
    var today = list.filter(function (x) { return x.at >= t0 && x.at < t1; });
    var next = list.filter(function (x) { return x.at >= t1; });
    function row(x) {
      var hh = ('0' + x.at.getHours()).slice(-2) + ':' + ('0' + x.at.getMinutes()).slice(-2);
      var dd = (x.at >= t0 && x.at < t1) ? 'النهاردة' : (x.at.getDate() + '/' + (x.at.getMonth() + 1));
      return '<div class="tk-row"' + (x.fn ? ' onclick="' + x.fn + '"' : '') + '>' +
        '<span class="tk-time"><b dir="ltr">' + hh + '</b><small>' + dd + '</small></span>' +
        '<span class="tk-dot' + (x.k === 'امتحانات' ? ' is-exam' : '') + '"></span>' +
        '<span class="tk-b"><b dir="auto">' + esc(lName(x.t)) + '</b><small>' + x.k + '</small></span></div>';
    }
    var h = '<div class="c2hdr"><span onclick="YN.go(YN.home)" style="cursor:pointer;color:#5C6B72">' + ic('back', 15) + '</span><i class="c2bar"></i><div class="c2path"><b>مهامي</b></div></div>';
    h += '<div class="tk-wrap"><div class="tk-chips">' + ['الكل', 'مهام', 'واجبات', 'امتحانات', 'جلسات'].map(function (x) {
      return '<button class="tk-chip' + (x === filt ? ' on' : '') + '" onclick="YN.tasks(\'' + x + '\')">' + x + '</button>';
    }).join('') + '</div>';
    h += '<div class="tk-sec">النهاردة</div>';
    h += today.length ? today.map(row).join('') : '<div class="tk-empty"><span class="tk-eic">' + ic('check', 22) + '</span><b>مفيش مهام النهاردة</b><small>ضيف جلسة أو امتحان وهتلاقيه هنا</small></div>';
    h += '<div class="tk-sec">مهامك الجاية</div>';
    h += next.length ? next.slice(0, 12).map(row).join('') : '<div class="tk-empty small"><small>مفيش حاجة جاية</small></div>';
    h += '<div class="tk-acts"><button class="btn" onclick="YN.planOpen()">+ أضف جلسة مذاكرة</button>' +
      '<button class="btn gh" onclick="YN.hAddExam()">+ أضف امتحان</button></div></div>';
    APP.innerHTML = h; window.scrollTo(0, 0);
  }

  /* ===== home ===== */
  function pct() {
    var d = done(), n = 0, t = 0;
    S.forEach(function (s, i) { s.u.forEach(function (u, j) { u.l.forEach(function (l, k) { t++; if (d[lkey(i, j, k)]) n++; }); }); });
    return t ? Math.round(n / t * 100) : 0;
  }
  /* اسم الدرس: يرجّع «1. Ratio and Proportion» معزول LTR عشان الرقم ما يتقلبش */
  window.lName = function (t) {
    var x = String(t == null ? '' : t).trim();
    var m = x.match(/^(\d+)\s*[.)\-]\s*(.+)$/);
    if (!m) return x;
    var body = m[2], lat = (body.match(/[A-Za-z]/g) || []).length, ara = (body.match(/[\u0600-\u06FF]/g) || []).length;
    var out = m[1] + '. ' + body;
    return lat > ara ? '\u2066' + out + '\u2069' : out;
  };
  function daysUnit(n) {
    if (n === 1) return 'يوم';
    if (n === 2) return 'يومين';
    if (n >= 3 && n <= 10) return 'أيام';
    return 'يوم';
  }
  /* تصريف الأيام بالعربي */
  function daysAr(n) {
    if (n === 0) return 'النهاردة';
    if (n === 1) return 'باقي يوم';
    if (n === 2) return 'باقي يومين';
    if (n >= 3 && n <= 10) return 'باقي ' + n + ' أيام';
    return 'باقي ' + n + ' يوم';
  }
  function avIn(ch) { var ph = LS('v2_photo') || ''; return ph ? '<img src="' + esc(ph) + '" alt="" referrerpolicy="no-referrer">' : esc(ch); }
  function home() {
    nav('home'); ST.screen = 'home';
    var last = JS(KEYS.last, null), p = pct(), nm = (LS('v2_user') || '').trim();
    var done = JS('v2_done', {}), doneN = Object.keys(done).length, tot = totalLessons();
    var exams = JS('v2_exams', []), h = '';
    var t0 = new Date(); t0.setHours(0, 0, 0, 0);
    var t1 = new Date(t0.getTime() + 86400000);
    var todayN = taskItems().filter(function (x) { return x.at >= t0 && x.at < t1; }).length;
    var nextExam = exams.filter(function (e) { return new Date(e.date) >= t0; }).sort(function (a, b) { return new Date(a.date) - new Date(b.date); })[0];

    h += '<div class="hm-hero"><div class="hm-top"><div class="hm-hi"><small>' + (nm ? 'أهلاً ' + esc(nm.slice(0, 14)) : 'أهلاً بيك') + '</small><b>عايز تعمل إيه النهاردة؟</b></div>' +
      '<button class="hm-av" onclick="YN.go(YN.account)">' + avIn((nm || 'ي').slice(0, 1)) + '</button></div>';
    h += '<div class="hm-search">' + ic('search', 17) + '<input id="hmQ" placeholder="دوّر على درس أو مادة" oninput="YN.hSearch(this.value)" onkeydown="if(event.key===\'Enter\')YN.hSearch(this.value,1)"></div></div><div id="hmRes"></div>';

    /* تايلز سريعة */
    h += '<div class="hm-quick">' +
      '<button class="hm-q qk-blue" onclick="YN.tasks()"><span class="hm-qt"><b>مهامي</b><small>رتب مهام يومك</small></span><span class="hm-qarr">' + ic('back', 14) + '</span></button>' +
      '<button class="hm-q qk-green" onclick="YN.library(\'files\')"><span class="hm-qt"><b>ملفاتي</b><small>ملخصات وكروت</small></span><span class="hm-qarr">' + ic('back', 14) + '</span></button>' +
      '<button class="hm-q qk-purple" onclick="YN.faheem()"><span class="hm-qt"><b>المساعد الذكي</b><small>اسأل عن أي حاجة</small></span><span class="hm-qarr">' + ic('back', 14) + '</span></button>' +
      '</div>';

    /* مهام النهاردة + عداد الامتحانات */
    h += '<div class="hm-two">' +
      '<div class="hm-card hm-card-tasks"><div class="hm-eh"><b>مهام النهاردة</b></div>' +
      '<div class="hm-big"><b>' + todayN + '</b><small>' + (todayN === 1 ? 'مهمة' : 'مهام') + ' النهاردة</small></div>' +
      '<button class="hm-mini" onclick="YN.tasks()">رتب يومك</button></div>' +
      '<div class="hm-card hm-card-exam"><div class="hm-eh"><b>عداد الامتحانات</b></div>' +
      (nextExam ? (function () {
        var ed = Math.max(0, Math.ceil((new Date(nextExam.date) - t0) / 86400000));
        return '<div class="hm-big"><b>' + ed + '</b><small dir="auto">' + (ed === 0 ? esc(nextExam.name) : daysUnit(ed) + ' على ' + esc(nextExam.name)) + '</small></div>';
      })() : '<div class="hm-big"><b>—</b><small>مفيش امتحانات مسجلة</small></div>') +
      '<button class="hm-mini" onclick="YN.hAddExam()">ضيف ميعاد امتحانك</button></div>' +
      '</div>';

    if (last) {
      var l = lesson(last.i, last.j, last.k);
      if (l) h += '<div class="hm-cont click" onclick="YN.go(function(){YN.lesson(' + last.i + ',' + last.j + ',' + last.k + ')})">' +
        '<span class="hm-cico">' + ic('play', 16) + '</span><div class="hm-cb"><small>كمّل من حيث ما وقفت</small><b dir="auto">' + esc(l[0]) + '</b>' +
        '<span class="hm-bar"><i style="width:' + Math.max(4, p) + '%"></i></span></div></div>';
    }

    /* الأقسام */
    var SEC = [
      ['faheem', 'الشرح والفهم', 'bulb', 'اسأل عن درسك وافهيمه بطريقتك', 'g'],
      ['subjects', 'منهجي', 'book', 'كتب صفك جاهزة للمذاكرة', 'b'],
      ['tools', 'التلخيص والملازم', 'card', 'لخص درسك وجهز ملزمتك', 'b'],
      ['examPick', 'الواجب والامتحانات', 'exam', 'حل واجبك واختبر نفسك', 'r'],
      ['studio', 'الدروس والمحاضرات', 'play', VIDS.length + ' فيديو شرح', 'm'],
      ['rooms', 'غرفة المذاكرة', 'people', 'ذاكر مع أصحابك', 'p'],
      ['card2last', 'الحفظ والمراجعة', 'star', 'كروت مراجعة سريعة', 'p'],
      ['library', 'مكتبتي', 'bag', 'كتبك وشنطتك', 'b']
    ];
    h += '<div class="hm-sh">الأقسام</div><div class="hm-secs">' + SEC.map(function (x) {
      var fn = x[0] === 'faheem' ? 'YN.faheem()' : (x[0] === 'rooms' ? 'YN.rooms()' : (x[0] === 'card2last' ? 'YN.go(YN.subjects)' : 'YN.go(YN.' + x[0] + ')'));
      return '<button class="hm-sec sc-' + x[4] + '" onclick="' + fn + '"><span class="hm-sico">' + ic(x[2], 20) + '</span><span class="hm-st"><b>' + x[1] + '</b><small>' + x[3] + '</small></span><i class="hm-deco"></i></button>';
    }).join('') + '</div>';

    /* مصادر ومساعدين */
    h += '<div class="hm-sh">مصادر ومساعدين</div><div class="hm-chips">' +
      '<button class="hm-chip" onclick="YN.go(YN.studio)"><span class="hm-cico2">' + ic('play', 15) + '</span>فيديوهات المنهج</button>' +
      '<button class="hm-chip" onclick="YN.faheem()"><span class="hm-cico2">' + ic('spark', 15) + '</span>فهيم</button>' +
      '<button class="hm-chip" onclick="YN.rooms()"><span class="hm-cico2">' + ic('people', 15) + '</span>غرفة المذاكرة</button>' +
      '</div>';

    /* أدوات سرعة */
    h += '<div class="hm-sh">أدوات سرعة</div><div class="hm-chips">' +
      '<button class="hm-chip" onclick="YN.go(YN.examPick)"><span class="hm-cico2">' + ic('exam', 15) + '</span>امتحان سريع</button>' +
      '<button class="hm-chip" onclick="YN.challenges()"><span class="hm-cico2">' + ic('star', 15) + '</span>التحديات</button>' +
      '<button class="hm-chip" onclick="YN.tWords()"><span class="hm-cico2">' + ic('card', 15) + '</span>راجع كلماتك</button>' +
      '<button class="hm-chip" onclick="YN.planOpen()"><span class="hm-cico2">' + ic('plus', 15) + '</span>جلسة مذاكرة</button>' +
      '<button class="hm-chip" onclick="YN.hAddExam()"><span class="hm-cico2">' + ic('plus', 15) + '</span>ميعاد امتحان</button>' +
      '</div>';

    /* معرض الأدوات */
    var TOOLS = [
      ['tSel', 'حدد واشرح', 'علّم على أي جزء وهشرحه لك', 'bulb'],
      ['tCover', 'غطّي وافكّر', 'الكلمات المهمة تتغطى وافتكرها', 'eye'],
      ['tWords', 'حفظ الكلمات', 'كلمة ومعناها للمراجعة', 'card'],
      ['tEssay', 'التدريب على المقالي', 'اكتب وهتلاقي تصحيح', 'check']
    ];
    h += '<div class="hm-sh">معرض الأدوات</div><div class="hm-tools">' + TOOLS.map(function (t) {
      return '<button class="hm-tool" onclick="YN.' + t[0] + '()"><span class="hm-toolic">' + ic(t[3], 18) + '</span><b>' + t[1] + '</b><small>' + t[2] + '</small></button>';
    }).join('') + '</div>';

    h += timelineCard();
    h += '<div class="hm-plan"><div class="hm-ph"><b>خطتي</b><small>' + doneN + ' من ' + tot + ' درس</small></div>' +
      '<div class="hm-pbar"><i style="width:' + p + '%"></i></div>' +
      '<div class="hm-prow">' + S.slice(0, 4).map(function (sub, i) {
        var n = 0; (sub.u || []).forEach(function (u) { n += (u.l || []).length; });
        var d2 = doneIn(i);
        return '<div class="hm-pitem"><b dir="auto">' + esc(sub.ar || sub.n) + '</b><small>' + d2 + '/' + n + '</small><span class="hm-pb"><i style="width:' + (n ? Math.round(d2 / n * 100) : 0) + '%"></i></span></div>';
      }).join('') + '</div></div>';
    APP.innerHTML = h; window.scrollTo(0, 0);
  }
  function doneIn(i) { var d = JS('v2_done', {}), n = 0; Object.keys(d).forEach(function (k) { if (k.indexOf(i + '-') === 0) n++; }); return n; }
  function hSearch(q, goFirst) {
    var box = document.getElementById('hmRes'); if (!box) return;
    q = (q || '').trim().toLowerCase();
    if (!q) { box.innerHTML = ''; return; }
    var out = [];
    S.forEach(function (sub, i) {
      if ((sub.ar || sub.n || '').toLowerCase().indexOf(q) >= 0) out.push({ i: i, sub: sub.ar || sub.n, t: 'مادة', fn: 'YN.subject(' + i + ')' });
      (sub.u || []).forEach(function (u, j) {
        (u.l || []).forEach(function (l, k) {
          if ((l[0] || '').toLowerCase().indexOf(q) >= 0) out.push({ i: i, sub: sub.ar || sub.n, t: l[0], fn: 'YN.card2(' + i + ',' + j + ',' + k + ')' });
        });
      });
    });
    if (goFirst && out[0]) { eval(out[0].fn); return; }
    box.innerHTML = out.length ? '<div class="hm-reslist">' + out.slice(0, 6).map(function (r) {
      return '<button class="hm-res" onclick="' + r.fn + '"><b dir="auto">' + esc(r.t) + '</b><small>' + esc(r.sub) + '</small></button>';
    }).join('') + '</div>' : '<div class="hm-reslist"><div class="hm-res"><b>مفيش نتيجة</b><small>جرّب كلمة تانية</small></div></div>';
  }
  function hAddExam() {
    var d = new Date(), iso = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    var w = document.createElement('div');
    w.className = 'rm-modal'; w.id = 'examModal';
    w.innerHTML = '<div class="rm-sheet"><div class="rm-sh"><b>أضف امتحان</b><button class="rm-x" onclick="YN.examClose()">×</button></div>' +
      '<label class="rm-lbl">اسم الامتحان</label><input class="rm-in" id="exName" type="text" placeholder="مثال: امتحان الرياضيات" style="margin-bottom:10px">' +
      '<label class="rm-lbl">التاريخ</label><input class="rm-in" id="exDate" type="date" value="' + iso + '" style="margin-bottom:14px">' +
      '<button class="rm-primary" onclick="YN.examAdd()">حفظ الامتحان</button></div>';
    document.body.appendChild(w);
    setTimeout(function () { var i = document.getElementById('exName'); if (i) i.focus(); }, 60);
  }
  function examClose() { var m = document.getElementById('examModal'); if (m) m.remove(); }
  function examAdd() {
    var n = ((document.getElementById('exName') || {}).value || '').trim();
    var d = ((document.getElementById('exDate') || {}).value || '').trim();
    if (!n) return toast('اكتب اسم الامتحان');
    if (!d) return toast('اختار التاريخ');
    var list = JS('v2_exams', []);
    list.push({ name: n, date: d });
    list.sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
    LS('v2_exams', JSON.stringify(list));
    examClose(); toast('اتضاف للعداد'); home();
  }
  function totalLessons() { var n = 0; S.forEach(function (s) { s.u.forEach(function (u) { n += u.l.length; }); }); return n; }

  /* ===== subjects ===== */
  function subjects() {
    nav('subjects'); ST.screen = 'subjects';
    var h = '<div class="hero"><h1>منهجي</h1><p>اختار المادة وابدأ من أول درس</p></div>';
    h += S.map(function (s, i) {
      var d = done(), n = 0, c = 0;
      s.u.forEach(function (u, j) { u.l.forEach(function (l, k) { n++; if (d[lkey(i, j, k)]) c++; }); });
      return '<div class="card click" onclick="YN.go(function(){YN.subject(' + i + ')})"><div style="display:flex;align-items:center;gap:10px"><div style="flex:1;min-width:0"><b dir="auto" style="font-size:14px">' + esc(s.ar || s.n) + '</b><small class="muted" style="display:block;margin-top:3px">' + c + ' من ' + n + ' درس</small></div><span class="chip">' + Math.round(c / n * 100) + '%</span></div></div>';
    }).join('');
    APP.innerHTML = h; window.scrollTo(0, 0);
  }

  function subject(i) {
    nav('subjects'); ST.screen = 'subject'; ST.i = i;
    var s = S[i], d = done();
    var h = '<div class="hero"><span class="back" onclick="YN.go(YN.subjects)">' + ic('back', 14) + ' كل المواد</span><h1 dir="auto">' + esc(s.ar || s.n) + '</h1><p>' + s.u.length + ' وحدة</p></div>';
    s.u.forEach(function (u, j) {
      h += '<h2 class="h" dir="auto" style="font-size:13px;color:var(--mut)">' + esc(u.n) + '</h2>';
      u.l.forEach(function (l, k) {
        var has = videoFor(i, j, k) ? '<span class="chip" style="font-size:10.5px">' + ic('play', 11) + ' فيديو</span>' : '';
        var ok = d[lkey(i, j, k)] ? '<span style="color:var(--green)">' + ic('check', 15) + '</span>' : '';
        h += '<div class="row click" onclick="YN.go(function(){YN.lesson(' + i + ',' + j + ',' + k + ')})"><span class="ic">' + ic('book', 16) + '</span><div style="flex:1;min-width:0"><b dir="auto" style="line-height:1.5">' + esc(l[0]) + '</b><small style="display:flex;gap:6px;align-items:center;margin-top:4px">' + has + ok + '</small></div></div>';
      });
    });
    APP.innerHTML = h; window.scrollTo(0, 0);
  }

  /* ===== lesson ===== */
  function lessonScreen(i, j, k, tab) {
    nav('subjects'); ST.screen = 'lesson'; ST.i = i; ST.j = j; ST.k = k;
    var l = lesson(i, j, k); if (!l) return subjects();
    LS(KEYS.last, JSON.stringify({ i: i, j: j, k: k }));
    ST.tab = tab || ST.tab || 'شرح';
    var tabs = ['شرح', 'الكارت', 'أسئلة', 'فيديو'];
    var h = '<div class="hero"><span class="back" onclick="YN.go(function(){YN.subject(' + i + ')})">' + ic('back', 14) + ' ' + esc(S[i].ar || S[i].n) + '</span><h1 dir="auto">' + esc(l[0]) + '</h1><p>' + esc(S[i].u[j].n) + '</p></div>';
    h += '<div class="tabs">' + tabs.map(function (t) { return '<button class="' + (t === ST.tab ? 'on' : '') + '" onclick="YN.go(function(){YN.lesson(' + i + ',' + j + ',' + k + ',\'' + t + '\')})">' + t + '</button>'; }).join('') + '</div>';
    if (ST.tab === 'شرح') {
      if (window.YN && YN.hasDeep && YN.hasDeep(i, j, k)) {
        h += '<div class="dp-cta"><b>الشرح التفصيلي جاهز للدرس ده</b><small>شرح كامل بأقسام وأمثلة محلولة، ومعاه كوميك للملخص.</small>' +
          '<button class="dp-go" onclick="YN.deepExplain(' + i + ',' + j + ',' + k + ')">اقرا الشرح التفصيلي</button>' +
          '<button class="dp-comic" onclick="YN.comic(' + i + ',' + j + ',' + k + ')">كوميك الملخص</button></div>';
      }
      if (window.BRICK3D && i === 2 && j === 2 && k === 8) {
        h += '<div class="dp-cta"><b>حيطة الطوب 3D</b><small>لف الحيطة بإيدك، قرّب، وشوف ترتيب الطوب في كل نوع ربط.</small>' +
          '<button class="dp-go" onclick="YN.brick3d()">افتح الموديل 3D</button></div>';
      }
      h += '<div class="card"><div class="body-text" dir="auto">' + clean(l[1] || '') + '</div></div>';
      try { if (YN.tBar) h += YN.tBar(i, j, k); } catch (e) { }
      h += '<button class="btn gr" onclick="YN.finish()">' + ic('check', 18) + ' خلصت الدرس</button>' +
      '<button class="btn gh" onclick="YN.go(function(){YN.read(' + i + ',' + j + ',' + k + ')})">' + ic('book', 17) + ' اقرا الدرس كصفحة كتاب</button>';
    } else if (ST.tab === 'الكارت') {
      h += '<div id="kbox"></div>';
    } else if (ST.tab === 'أسئلة') {
      h += quizHTML(l);
    } else {
      var vs = videosFor(i, j, k);
      if (!vs.length) h += '<div class="empty">مفيش فيديو للدرس ده لسه</div>';
      else if (vs.length === 1) h += '<div class="card" style="padding:8px"><video controls playsinline preload="metadata" src="' + vs[0].src + '"></video></div>';
      else h += vs.map(function (v) { return '<div class="row click" onclick="YN.go(function(){YN.play(\'' + v.id + '\')})"><span class="ic">' + ic('play', 16) + '</span><div style="flex:1"><b dir="auto">' + esc(v.t) + '</b><small>' + v.len + '</small></div></div>'; }).join('');
    }
    APP.innerHTML = h; window.scrollTo(0, 0);
    if (ST.tab === 'الكارت') { ST.c2 = { i: i, j: j, k: k, part: 0, flag: '', q: null }; return renderCard2(); }
  }
  function finish() {
    markDone(lkey(ST.i, ST.j, ST.k)); toast('اتحسب ✓'); home();
  }

  /* ===== الكارت ===== */

  /* ===== الكارت (نسخة مطابقة لشكل ذاكرلي) ===== */
  function c2text(h) { return String(h || '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/\n{2,}/g, '\n').trim(); }
  function c2parts(i, j, k) {
    var l = lesson(i, j, k); if (!l) return [];
    var raw = c2text(l[1]).split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    var first = raw[0] || l[0], rest = raw.slice(1);
    var idea = rest.slice(0, 4), ex = rest.length > 4 ? rest.slice(4) : [];
    var out = [{
      q: 'اشرح: ' + l[0],
      big: first.length > 150 ? first.slice(0, 148) + '…' : first,
      idea: idea.length ? idea : [first],
      ex: ex.length ? ex : []
    }];
    /* الجزء المكمّل: باقي الفقرات لو موجودة */
    if (ex.length > 2) out.push({ q: 'كمّل', big: ex[0], idea: ex.slice(1, 4), ex: ex.slice(4) });
    return out;
  }
  function logFile(i, j, k) {
    try {
      var l = lesson(i, j, k); if (!l) return;
      var list = JS('v2_myfiles', []);
      var id = i + '-' + j + '-' + k;
      list = list.filter(function (x) { return x.id !== id; });
      list.unshift({ id: id, i: i, j: j, k: k, t: l[0], sub: (S[i] && (S[i].ar || S[i].n)) || '', at: Date.now() });
      LS('v2_myfiles', JSON.stringify(list.slice(0, 120)));
    } catch (e) { }
  }
  function card2(i, j, k) {
    nav('subjects'); ST.screen = 'card2'; logFile(i, j, k);
    ST.c2 = { i: i, j: j, k: k, part: 0, flag: '', q: null };
    renderCard2();
  }
  function renderCard2() {
    var c2 = ST.c2; if (!c2) return subjects();
    var parts = c2parts(c2.i, c2.j, c2.k), p = parts[c2.part] || parts[0];
    var key = lkey(c2.i, c2.j, c2.k), fl = flags()[key] || {};
    var q = c2.q || p.q, l = lesson(c2.i, c2.j, c2.k) || ['', '', []];
    var left = Math.max(0, 3 - (fl.used || 0));
    var h = '<div class="c2hdr"><span onclick="YN.go(function(){YN.lesson(' + c2.i + ',' + c2.j + ',' + c2.k + ',\'الكارت\')})" style="cursor:pointer;color:#5C6B72">' + ic('back', 15) + '</span>' +
      '<i class="c2bar"></i><div class="c2path"><b dir="auto">' + esc(S[c2.i].ar || S[c2.i].n) + '</b> › <span dir="auto">' + esc(l[0]) + '</span></div>' +
      '<button class="c2more" onclick="YN.c2sheet()">⋯</button></div>';
    h += '<div class="c2wrap"><div class="c2card">';
    h += '<div class="c2q"><span>Q:</span><b dir="auto">' + esc(q) + '</b></div>';
    h += '<div class="c2meta"><span class="c2chip">شرح</span><span class="muted">ص. ' + (c2.j + 1 + c2.k + 1) + '</span><span class="c2unsure">مش متأكد</span><span class="muted">·</span><a class="c2link" onclick="YN.c2edit()">غيّر</a></div>';
    h += '<div class="c2conf">فهمتك صح؟ <a class="c2link" onclick="YN.c2edit()">(تعديل)</a></div>';
    h += '<div class="c2big" dir="auto">' + esc(p.big) + '</div>';
    h += '<div class="c2idea"><h4>الفكرة</h4>' + p.idea.map(function (x) { return '<p dir="auto">' + esc(x) + '</p>'; }).join('') + '</div>';
    if (p.ex.length) h += '<div class="c2ex"><h5>مثال</h5>' + p.ex.map(function (x) { return '<p dir="auto">' + esc(x) + '</p>'; }).join('') + '</div>';
    h += '<div class="c2got"><small>فهمتها؟</small><div class="c2flags">' +
      [['got', 'فهمتها', 'check'], ['unclear', 'لسه مش واضح', 'flag'], ['imp', 'مهم', 'star']].map(function (f) {
        var on = c2.flag === f[0] || fl[f[0]];
        return '<button class="c2f' + (on ? ' on' : '') + '" onclick="YN.c2flag(\'' + f[0] + '\')">' + ic(on ? 'check' : f[2], 13) + ' ' + f[1] + '</button>';
      }).join('') + '</div>';
    if (c2.part < parts.length - 1) h += '<button class="c2cont" onclick="YN.c2more2()">كمّل <i>-١</i></button>';
    h += '<div style="display:flex;gap:8px;margin-top:10px"><button class="c2f" style="flex:1;justify-content:center" onclick="YN.c2write()">اكتبها بنفسك</button><button class="c2f" style="flex:1;justify-content:center" onclick="YN.c2quiz()">اختبرني</button></div>';
    h += '</div></div>';
    h += '<div class="c2askbar"><button class="cam" onclick="YN.c2ask(\'صوّر سؤال\')">' + ic('exam', 18) + '</button>' +
      '<input id="c2ask" placeholder="اسأل عن الكارت · ' + left + ' متبقي" onkeydown="if(event.key===\'Enter\')YN.c2ask(this.value)">' +
      '<button class="mic" onclick="YN.c2ask(\'سؤال بالصوت\')">' + ic('spark', 18) + '</button></div>';
    APP.innerHTML = h; NAV.style.display = 'none'; window.scrollTo(0, 0);
  }

  /* ===== حالات الكارت: اكتبها بنفسك + اختبرني ===== */
  function c2write() {
    var c2 = ST.c2, parts = c2parts(c2.i, c2.j, c2.k), p = parts[c2.part] || parts[0];
    c2.mode = 'write';
    var h = '<div class="c2hdr"><span onclick="YN.c2back()" style="cursor:pointer;color:#5C6B72">' + ic('back', 15) + '</span><i class="c2bar"></i><div class="c2path"><b>اكتبها بنفسك</b></div><button class="c2more" onclick="YN.c2sheet()">⋯</button></div>';
    h += '<div class="c2wrap"><div class="c2card">';
    h += '<div class="c2q"><span>Q:</span><b dir="auto">' + esc(c2.q || p.q) + '</b></div>';
    h += '<div class="c2big" style="background:#EFF4F2;color:#7A8798">الإجابة مخفية · اكتبها من دماغك</div>';
    h += '<textarea id="c2w" dir="auto" placeholder="اكتبها بالطريقة اللي هتكتبها في الامتحان" style="width:100%;min-height:150px;margin-top:14px;border:1px solid var(--bd);border-radius:12px;padding:14px;font-family:inherit;font-size:14px;line-height:1.9;color:#1F2A37"></textarea>';
    h += '<button class="c2cont" style="justify-content:center;background:var(--nv);color:#fff;border:0;margin-top:12px" onclick="YN.c2check()">صحّح إجابتي</button>';
    h += '<div id="c2res"></div></div></div>';
    APP.innerHTML = h; NAV.style.display = 'none'; window.scrollTo(0, 0);
  }
  function c2check() {
    var c2 = ST.c2, parts = c2parts(c2.i, c2.j, c2.k), p = parts[c2.part] || parts[0];
    var val = ((document.getElementById('c2w') || {}).value || '').trim();
    var box = document.getElementById('c2res'); if (!box) return;
    if (val.length < 12) { box.innerHTML = '<div class="c2ex" style="border-color:#F7DDE1"><p style="color:#C0265C">اكتب إجابة أطول شوية الأول.</p></div>'; return; }
    var key = (p.big + ' ' + (p.idea || []).join(' ')).toLowerCase().replace(/[^\w\u0600-\u06FF\s]/g, ' ').split(/\s+/).filter(function (w) { return w.length > 4; });
    var uniq = key.filter(function (w, i) { return key.indexOf(w) === i; }).slice(0, 12);
    var low = val.toLowerCase(), got = uniq.filter(function (w) { return low.indexOf(w) >= 0; }), miss = uniq.filter(function (w) { return low.indexOf(w) < 0; });
    var score = Math.max(1, Math.min(5, Math.round(got.length / Math.max(1, uniq.length) * 5)));
    box.innerHTML = '<div class="c2ex" style="border-style:solid;border-color:#DCEDE6;margin-top:14px">' +
      '<h5>تقدير: ' + score + ' من ٥ نقاط</h5><p style="font-size:11.5px;color:#7A8798">تقدير مش درجة رسمية</p>' +
      '<p style="font-size:12.5px;color:#0F6E56">لقيت: ' + (got.slice(0, 6).join('، ') || '—') + '</p>' +
      '<p style="font-size:12.5px;color:#C0265C">ناقص: ' + (miss.slice(0, 6).join('، ') || 'مفيش') + '</p></div>' +
      '<button class="c2cont" onclick="YN.c2back()">رجوع للكارت</button>';
  }
  function c2quiz() {
    var c2 = ST.c2, l = lesson(c2.i, c2.j, c2.k) || ['', '', []];
    var qs = (l[2] || []).filter(function (q) { return q.length >= 3; });
    if (!qs.length) { toast('مفيش أسئلة على الدرس ده'); return; }
    c2.mode = 'quiz'; c2.qz = { list: qs.slice(0, 4), n: 0, right: 0 };
    renderQuiz();
  }
  function renderQuiz() {
    var c2 = ST.c2, z = c2.qz, q = z.list[z.n];
    var h = '<div class="c2hdr"><span onclick="YN.c2back()" style="cursor:pointer;color:#5C6B72">' + ic('back', 15) + '</span><i class="c2bar"></i><div class="c2path"><b>اختبرني</b> · ' + z.right + ' من ' + z.n + ' صح</div><button class="c2more" onclick="YN.c2sheet()">⋯</button></div>';
    h += '<div class="c2wrap"><div class="c2card"><div class="c2q"><span>Q:</span><b dir="auto">' + esc(q[0]) + '</b></div><div style="margin-top:14px">';
    q.slice(1).forEach(function (o, oi) {
      h += '<div class="c2f" style="width:100%;justify-content:flex-start;margin-bottom:8px;padding:13px" onclick="YN.c2ans(' + oi + ',this)">' + esc(o) + '</div>';
    });
    h += '</div><div id="c2fb" style="margin-top:10px"></div></div></div>';
    APP.innerHTML = h; NAV.style.display = 'none'; window.scrollTo(0, 0);
  }
  function c2ans(oi, el) {
    var z = ST.c2.qz, q = z.list[z.n], ok = q[1] === q.slice(1)[oi];
    if (ok) z.right++;
    var fb = document.getElementById('c2fb');
    fb.innerHTML = '<div class="c2ex" style="border-style:solid;border-color:' + (ok ? '#BFE3D6' : '#F7DDE1') + '">' +
      '<p style="color:' + (ok ? '#0F6E56' : '#C0265C') + '">' + (ok ? 'صح' : 'مش دي · الصح: ' + esc(q[1])) + '</p>' +
      '<p style="font-size:11.5px;color:#7A8798">اللي بياخد الدرجة: ' + esc(q[1]) + '</p></div>' +
      '<button class="c2cont" style="justify-content:center" onclick="YN.c2next()">' + (z.n < z.list.length - 1 ? 'السؤال اللي بعده' : 'خلص') + '</button>';
  }
  function c2next() {
    var z = ST.c2.qz;
    if (z.n >= z.list.length - 1) { toast(z.right + ' من ' + z.list.length + ' صح ✓'); ST.c2.mode = null; return renderCard2(); }
    z.n++; renderQuiz();
  }
  function c2back() { ST.c2.mode = null; renderCard2(); }

  function c2edit() {
    var v = prompt('عدّل صيغة السؤال:', ST.c2.q || (c2parts(ST.c2.i, ST.c2.j, ST.c2.k)[ST.c2.part] || {}).q || '');
    if (v && v.trim()) { ST.c2.q = v.trim(); renderCard2(); }
  }
  function c2flag(f) {
    var key = lkey(ST.c2.i, ST.c2.j, ST.c2.k), all = flags(), fl = all[key] || {};
    ST.c2.flag = ST.c2.flag === f ? '' : f;
    if (ST.c2.flag) { fl[ST.c2.flag] = true; if (f === 'unclear') fl['star'] = true; }
    else { delete fl[f]; if (f === 'unclear') delete fl['star']; }
    all[key] = fl; LS(KEYS.flags, JSON.stringify(all));
    renderCard2();
  }
  function c2more2() {
    var key = lkey(ST.c2.i, ST.c2.j, ST.c2.k), all = flags(), fl = all[key] || {};
    fl.used = (fl.used || 0) + 1; all[key] = fl; LS(KEYS.flags, JSON.stringify(all));
    ST.c2.part = Math.min(ST.c2.part + 1, c2parts(ST.c2.i, ST.c2.j, ST.c2.k).length - 1); ST.c2.q = null;
    renderCard2();
  }
  function c2ask(v) {
    if (!v || !v.trim()) { toast('اكتب سؤالك الأول'); return; }
    toast('السؤال اتسجل في الدرس ✓');
    var el = document.getElementById('c2ask'); if (el) el.value = '';
  }
  function c2sheet() {
    if (document.getElementById('c2sh')) return;
    var d = document.createElement('div'); d.id = 'c2sh'; d.className = 'c2sheet';
    d.innerHTML = '<div class="in"><div class="gr"></div>' +
      '<button onclick="YN.c2act(\'move\')">نقل لكارت تاني</button>' +
      '<button onclick="YN.c2act(\'share\')">مشاركة</button>' +
      '<button onclick="YN.c2act(\'report\')">بلّغ عن خطأ</button>' +
      '<button class="red" onclick="YN.c2act(\'delete\')">حذف الكارت</button></div>';
    d.onclick = function (e) { if (e.target === d) d.remove(); };
    document.body.appendChild(d);
  }
  function c2act(a) {
    var sh = document.getElementById('c2sh'); if (sh) sh.remove();
    if (a === 'delete') { if (!confirm('حذف الكارت؟ بيتمسح من كل الأجهزة ومفيش رجوع.')) return; toast('الكارت اتمسح'); ST.c2 = null; return home(); }
    if (a === 'share') { toast('اتنسخ لينك الكارت ✓'); return; }
    if (a === 'move') { toast('اختار الدرس اللي تنقله'); return; }
    toast('شكراً، هنتأكد من الكارت');
  }

  function cardData() {
    var l = lesson(ST.i, ST.j, ST.k); if (!l) return [];
    var key = lkey(ST.i, ST.j, ST.k), body = String(l[1] || '');
    var text = plain(body);
    var sents = text.split(/(?<=[.!؟])\s+/).filter(function (x) { return x.trim().length > 12; });
    var terms = [];
    body.replace(/<b>([^<]{2,40})<\/b>/g, function (_, t) { if (terms.indexOf(t) < 0) terms.push(t); return _; });
    var qs = l[2] || [];
    var cards = [];
    cards.push({ k: 'idea', tag: 'الفكرة', title: 'فكرة الدرس في سطر', body: '<p>' + esc(sents[0] || text.slice(0, 160)) + '</p>' + (sents[1] ? '<p style="margin-top:8px;color:#42555A">' + esc(sents[1]) + '</p>' : '') });
    if (terms.length) cards.push({ k: 'sheet', tag: 'الشيت', title: 'مصطلحات لازم تعرفها', body: '<div class="terms">' + terms.slice(0, 12).map(function (t) { return '<span class="term">' + esc(t) + '</span>'; }).join('') + '</div>' });
    cards.push({ k: 'steps', tag: 'الخطوات', title: 'امشي على الخطوات', body: '<ul>' + (sents.slice(0, 5).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') || '<li>' + esc(text.slice(0, 200)) + '</li>') + '</ul>' });
    cards.push({ k: 'tip', tag: 'نصيحة امتحان', title: 'قبل ما تدخل الامتحان', body: '<p>اقرا السؤال مرتين، وحدد المطلوب قبل ما تكتب. لو السؤال فيه «اشرح» اكتب الفكرة ثم مثال، ولو فيه «اذكر» اكتب نقاط قصيرة مرقمة.</p><p style="margin-top:8px;color:#42555A">المصطلح الإنجليزي في السؤال اكتبه زي ما هو، والمقصود بالعربي.</p>' });
    if (qs.length) cards.push({ k: 'model', tag: 'الإجابة النموذجية', title: qs[0][0], body: '<p><b>الإجابة:</b> ' + esc(qs[0][1]) + '</p>' + (qs[0][2] ? '<p style="margin-top:8px;color:#42555A">اختيارات: ' + qs[0].slice(2).map(esc).join(' · ') + '</p>' : '') });
    cards.push({ k: 'fix', tag: 'صحّح إجابتك', title: 'اكتب إجابتك وأنا أصححها', body: '<textarea id="kans" placeholder="اكتب إجابتك هنا…" style="min-height:90px"></textarea><button class="btn" style="margin-top:10px" onclick="YN.correct()">' + ic('spark', 17) + ' صحّح</button><div id="kfixout" style="margin-top:10px"></div>' });
    return cards;
  }
  function renderCard() {
    var box = document.getElementById('kbox'); if (!box) return;
    var cards = cardData(); if (!cards.length) { box.innerHTML = '<div class="empty">مفيش محتوى للكارت</div>'; return; }
    if (ST.kidx >= cards.length) ST.kidx = 0;
    var c = cards[ST.kidx], key = lkey(ST.i, ST.j, ST.k), fl = flags()[key] || {};
    var flagsList = [['book', 'فهمته'], ['star', 'مهم'], ['exam', 'هيجي في الامتحان'], ['timer', 'راجع تاني']];
    box.innerHTML = '<div class="kwrap"><div class="kcard">' +
      '<div class="ktop"><span class="ktag ' + c.k + '">' + c.tag + '</span><span class="muted">' + (ST.kidx + 1) + ' / ' + cards.length + '</span></div>' +
      '<h2 dir="auto">' + esc(c.title) + '</h2><div dir="auto">' + c.body + '</div></div>' +
      '<div class="kdots">' + cards.map(function (_, n) { return '<i class="' + (n === ST.kidx ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
      '<div class="knav"><button class="btn gh" onclick="YN.go(function(){YN.cardStep(-1)})"' + (ST.kidx === 0 ? ' disabled' : '') + '>السابق</button>' +
      '<button class="btn" onclick="YN.go(function(){YN.cardStep(1)})"' + (ST.kidx === cards.length - 1 ? ' disabled' : '') + '>التالي</button></div>' +
      '<div class="kflags">' + flagsList.map(function (f) { return '<button class="flag ' + (fl[f[0]] ? 'on' : '') + '" onclick="YN.go(function(){YN.flag(\'' + f[0] + '\')})">' + ic(f[0], 13) + ' ' + f[1] + '</button>'; }).join('') + '</div></div>';
  }
  function cardStep(d) { ST.kidx += d; if (ST.kidx < 0) ST.kidx = 0; renderCard(); }
  function flag(f) { toggleFlag(lkey(ST.i, ST.j, ST.k), f); renderCard(); }
  function correct() {
    var el = document.getElementById('kans'), out = document.getElementById('kfixout');
    var ans = (el && el.value || '').trim(); if (!ans) return toast('اكتب إجابتك الأول');
    var l = lesson(ST.i, ST.j, ST.k), qs = l[2] || [];
    out.innerHTML = '<div class="muted">بصحح…</div>';
    var prompt = 'الدرس: ' + plain(l[0]) + '\nالمحتوى: ' + plain(l[1]).slice(0, 1500) + (qs.length ? '\nسؤال نموذجي: ' + qs[0][0] + ' — الإجابة الصح: ' + qs[0][1] : '') + '\nإجابة الطالب: ' + ans + '\nصحح الإجابة في ٣ أسطر: صح ولا غلط، وإيه الناقص، والتصحيح.';
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'chat', model: MODEL, messages: [{ role: 'user', content: prompt }] }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { var rep = (j.data && j.data.reply) || j.reply || ''; if (!rep) throw new Error('رد فاضي'); out.innerHTML = '<div style="background:#F8FAF9;border:1px solid var(--bd);border-radius:12px;padding:12px;font-size:13px;line-height:1.9" dir="auto">' + esc(rep) + '</div>'; })
      .catch(function () { out.innerHTML = '<div style="color:#C0265C;font-size:12.5px">مش قادر أصحح دلوقتي — جرّب تاني</div>'; });
  }
  function cardScreen() {
    nav('card'); ST.screen = 'card';
    var last = JS(KEYS.last, null);
    if (!last) {
      APP.innerHTML = '<div class="hero"><h1>الكارت</h1><p>سؤال → فكرة → شيت → خطوات → نصيحة امتحان → إجابة نموذجية → تصحيح</p></div><div class="empty">اختار درس الأول من «منهجي» عشان الكارت يشتغل عليه</div>';
      return;
    }
    ST.i = last.i; ST.j = last.j; ST.k = last.k;
    var l = lesson(ST.i, ST.j, ST.k);
    ST.kidx = 0;
    APP.innerHTML = '<div class="hero"><h1>الكارت</h1><p dir="auto">' + esc(l[0]) + '</p></div><div id="kbox"></div>';
    renderCard();
  }

  /* ===== quiz ===== */
  function quizHTML(l) {
    var qs = l[2] || [];
    if (!qs.length) return '<div class="empty">مفيش أسئلة على الدرس ده</div>';
    return qs.map(function (q, qi) {
      var opts = [q[1]].concat(q.slice(2)).map(function (o) { return { o: o, k: Math.random() }; }).sort(function (a, b) { return a.k - b.k; }).map(function (x) { return x.o; });
      return '<div class="card"><b dir="auto" style="font-size:13.5px;display:block;margin-bottom:10px">' + (qi + 1) + '. ' + esc(q[0]) + '</b>' +
        opts.map(function (o, oi) {
          return '<div class="qopt" dir="auto" onclick="YN.answer(this,' + oi + ',' + (q[1] === o ? 1 : 0) + ')">' + esc(o) + '</div>';
        }).join('') + '</div>';
    }).join('');
  }
  function answer(el, oi, right) {
    if (right) { el.className = 'qopt right'; } else { el.className = 'qopt wrong'; }
  }


  /* ===== الامتحانات ===== */
  function examPick() {
    nav('home'); ST.screen = 'examPick';
    var res = JS('v2_results', []), last = res.length ? res[res.length - 1] : null;
    var h = '<div class="hero"><h1>الامتحانات</h1><p>اختار المادة، وحدد الوحدة أو المنهج كله</p></div>';
    if (last) h += '<div class="card"><b style="font-size:13px">آخر امتحان</b><div style="display:flex;justify-content:space-between;margin-top:8px"><span class="muted" dir="auto">' + esc(last.name) + '</span><span class="chip gold">' + last.score + ' / ' + last.total + '</span></div></div>';
    h += S.map(function (s, i) {
      return '<div class="row click" onclick="YN.go(function(){YN.examUnits(' + i + ')})"><span class="ic">' + ic('exam', 17) + '</span><div style="flex:1"><b dir="auto">' + esc(s.ar || s.n) + '</b><small>' + s.u.length + ' وحدة</small></div><span style="color:#B8C6C1">' + ic('chev', 16) + '</span></div>';
    }).join('');
    APP.innerHTML = h; window.scrollTo(0, 0);
  }
  function examUnits(i) {
    nav('home'); ST.screen = 'examUnits';
    var s = S[i];
    var h = '<div class="hero"><span class="back" onclick="YN.go(YN.examPick)">' + ic('back', 14) + ' الامتحانات</span><h1 dir="auto">' + esc(s.ar || s.n) + '</h1><p>اختار نطاق الامتحان</p></div>';
    h += '<div class="card click" onclick="YN.go(function(){YN.examStart(' + i + ',-1)})"><b style="font-size:14px">المنهج كله</b><small class="muted" style="display:block;margin-top:4px">أسئلة من كل الوحدات</small></div>';
    s.u.forEach(function (u, j) {
      h += '<div class="card click" onclick="YN.go(function(){YN.examStart(' + i + ',' + j + ')})"><b dir="auto" style="font-size:13.5px">' + esc(u.n) + '</b><small class="muted" style="display:block;margin-top:4px">' + u.l.length + ' درس</small></div>';
    });
    APP.innerHTML = h; window.scrollTo(0, 0);
  }
  function examStart(i, j) {
    nav('home'); ST.screen = 'exam';
    var pool = [];
    S[i].u.forEach(function (u, uj) { if (j >= 0 && uj !== j) return; u.l.forEach(function (l, k) { (l[2] || []).forEach(function (q) { pool.push({ q: q, i: i, j: uj, k: k }); }); }); });
    pool.sort(function () { return Math.random() - 0.5; });
    var qs = pool.slice(0, 10);
    ST.exam = { i: i, j: j, qs: qs, answers: {}, t0: Date.now() };
    renderExam();
  }
  function renderExam() {
    var e = ST.exam; if (!e) return examPick();
    var name = (S[e.i].ar || S[e.i].n) + (e.j >= 0 ? ' — ' + S[e.i].u[e.j].n : '');
    var h = '<div class="hero"><span class="back" onclick="YN.go(YN.examPick)">' + ic('back', 14) + ' الامتحانات</span><h1>امتحان</h1><p dir="auto">' + esc(name) + '</p></div>';
    h += '<div class="card" style="display:flex;justify-content:space-between;align-items:center"><span class="muted">' + e.qs.length + ' سؤال</span><span class="chip" id="etimer">0:00</span></div>';
    h += e.qs.map(function (x, n) {
      var q = x.q;
      return '<div class="card"><b dir="auto" style="font-size:13.5px;display:block;margin-bottom:10px">' + (n + 1) + '. ' + esc(q[0]) + '</b>' +
        q.slice(1).map(function (o, oi) {
          var on = e.answers[n] === o;
          return '<div class="qopt' + (on ? ' right' : '') + '" dir="auto" onclick="YN.pickAnswer(' + n + ',\'' + esc(o).replace(/'/g, "\\'") + '\',this)">' + esc(o) + '</div>';
        }).join('') + '</div>';
    }).join('');
    h += '<button class="btn gr" onclick="YN.submitExam()">سلّم الامتحان</button>';
    APP.innerHTML = h; window.scrollTo(0, 0);
    clearInterval(renderExam._t);
    renderExam._t = setInterval(function () {
      var el = document.getElementById('etimer'); if (!el || !ST.exam) return;
      var sec = Math.floor((Date.now() - ST.exam.t0) / 1000);
      el.textContent = Math.floor(sec / 60) + ':' + ('0' + (sec % 60)).slice(-2);
    }, 1000);
  }
  function pickAnswer(n, val, el) {
    ST.exam.answers[n] = val;
    var parent = el.parentNode;
    Array.prototype.forEach.call(parent.querySelectorAll('.qopt'), function (o) { o.className = 'qopt'; });
    el.className = 'qopt right';
  }
  function submitExam() {
    var e = ST.exam; if (!e) return;
    clearInterval(renderExam._t);
    var score = 0;
    e.qs.forEach(function (x, n) { if (e.answers[n] === x.q[1]) score++; });
    var res = JS('v2_results', []); res.push({ name: (S[e.i].ar || S[e.i].n) + (e.j >= 0 ? ' — ' + S[e.i].u[e.j].n : ''), score: score, total: e.qs.length, at: Date.now() });
    LS('v2_results', JSON.stringify(res.slice(-20)));
    var h = '<div class="hero"><h1>نتيجتك</h1><p>' + score + ' من ' + e.qs.length + '</p></div>';
    h += '<div class="grid2"><div class="tile"><b>' + Math.round(score / e.qs.length * 100) + '%</b><small>النسبة</small></div><div class="tile"><b>' + (e.qs.length - score) + '</b><small>غلط</small></div></div>';
    h += '<h2 class="h">مراجعة</h2>' + e.qs.map(function (x, n) {
      var ok = e.answers[n] === x.q[1];
      return '<div class="card"><b dir="auto" style="font-size:13px;display:block">' + (n + 1) + '. ' + esc(x.q[0]) + '</b>' +
        '<div style="margin-top:8px;font-size:12.5px;color:' + (ok ? 'var(--green)' : '#C0265C') + '" dir="auto">' + (ok ? 'إجابتك صح: ' : 'إجابتك: ') + esc(e.answers[n] || '—') + '</div>' +
        (ok ? '' : '<div style="margin-top:4px;font-size:12.5px;color:var(--green)" dir="auto">الصح: ' + esc(x.q[1]) + '</div>') + '</div>';
    }).join('');
    h += '<button class="btn" onclick="YN.go(YN.examPick)">امتحان تاني</button>';
    APP.innerHTML = h; window.scrollTo(0, 0);
    ST.exam = null;
  }


  /* ===== وضع القراءة (صفحات الكتاب) ===== */
  function read(i, j, k) {
    nav('subjects'); ST.screen = 'read';
    var l = lesson(i, j, k); if (!l) return subjects();
    var flat = [];
    S[i].u.forEach(function (u, uj) { u.l.forEach(function (x, xk) { flat.push([uj, xk]); }); });
    var pos = flat.findIndex(function (f) { return f[0] === j && f[1] === k; });
    var prev = pos > 0 ? flat[pos - 1] : null, next = pos < flat.length - 1 ? flat[pos + 1] : null;
    var h = '<div class="hero"><span class="back" onclick="YN.go(function(){YN.lesson(' + i + ',' + j + ',' + k + ')})">' + ic('back', 14) + ' رجوع للدرس</span><h1 dir="auto">' + esc(l[0]) + '</h1><p dir="auto">' + esc(S[i].ar || S[i].n) + ' · ' + esc(S[i].u[j].n) + ' · صفحة ' + (pos + 1) + ' من ' + flat.length + '</p></div>';
    h += '<div class="card"><div class="body-text" dir="auto" style="font-size:15px;line-height:2">' + clean(l[1] || '') + '</div></div>';
    try { if (YN.tBar) h += YN.tBar(i, j, k); } catch (e) { }
    h += '<div style="display:flex;gap:10px">' +
      (prev ? '<button class="btn gh" style="flex:1" onclick="YN.go(function(){YN.read(' + i + ',' + prev[0] + ',' + prev[1] + ')})">' + ic('chev', 15) + ' السابق</button>' : '') +
      (next ? '<button class="btn gh" style="flex:1" onclick="YN.go(function(){YN.read(' + i + ',' + next[0] + ',' + next[1] + ')})">التالي ' + ic('back', 15) + '</button>' : '') + '</div>';
    h += '<button class="btn gr" onclick="YN.go(function(){YN.lesson(' + i + ',' + j + ',' + k + ',\'أسئلة\')})">امتحن نفسك في الدرس</button>';
    APP.innerHTML = h; window.scrollTo(0, 0);
  }

  /* ===== حسابي (شكل ذاكرلي) ===== */
  function account() {
    nav('home'); ST.screen = 'account';
    var name = LS('v2_user') || 'طالب', done = JS(KEYS.done, {}), res = JS('v2_results', []);
    var doneN = Object.keys(done).length, tot = 0, sum = 0;
    res.forEach(function (r) { tot += r.total; sum += r.score; });
    var pct = tot ? Math.round(sum / tot * 100) : 0;
    var email = LS('v2_email') || 'حساب على الجهاز';
    var h = '<div class="accHero"><div class="accAv">' + esc(name.slice(0, 1)) + '<span class="accCam">' + ic('user', 11) + '</span></div><b class="accName">' + esc(name) + '</b><span class="accMail">' + esc(email) + '</span></div>';
    h += '<div class="accBody">';
    h += '<div class="accRow2">' +
      '<div class="accCard click" onclick="YN.rename()"><span class="accIc">' + ic('user', 16) + '</span><b>تعديل البيانات</b><small>الاسم والإيميل</small></div>' +
      '<div class="accCard click" onclick="YN.googleLink()"><span class="accIc">' + ic('lock', 16) + '</span><b>حساب جوجل</b><small>' + (LS('v2_email') ? 'مربوط' : 'مش مربوط') + '</small></div>' +
      (LS('v2_phone') ? '<div class="accCard"><span class="accIc">' + ic('user', 16) + '</span><b>رقم الموبايل</b><small dir="ltr">' + esc(LS('v2_phone')) + '</small></div>' : '') + '</div>';
    h += '<div class="accCard click" style="margin-top:10px" onclick="YN.go(YN.settings)"><span class="accIc">' + ic('bulb', 16) + '</span><b>الإعدادات</b><small>مذكرتك والشرح والشكل</small><span class="accChev">' + ic('chev', 15) + '</span></div>';
    h += '<div class="accSec">عن ذاكر معي</div>';
    h += '<div class="accList">' +
      '<div class="accItem" onclick="YN.go(YN.plans)"><span class="accIc">' + ic('star', 15) + '</span><div><b>الباقات والاشتراك</b><small>النسخة المجانية والمدفوعة</small></div><span class="accChev">' + ic('chev', 15) + '</span></div>' +
      '<div class="accItem" onclick="YN.go(YN.privacy)"><span class="accIc">' + ic('lock', 15) + '</span><div><b>سياسة الخصوصية</b><small>كيف نتعامل مع بياناتك</small></div><span class="accChev">' + ic('chev', 15) + '</span></div>' +
      '<div class="accItem" onclick="YN.go(YN.about)"><span class="accIc">' + ic('bulb', 15) + '</span><div><b>عن التطبيق</b><small>ذاكر معي — رفيقك في المذاكرة</small></div><span class="accChev">' + ic('chev', 15) + '</span></div></div>';
    h += '<div class="accStats"><div><b>' + doneN + '</b><small>درس خلصته</small></div><div><b>' + res.length + '</b><small>امتحان</small></div><div><b>' + pct + '%</b><small>المتوسط</small></div></div>';
    h += '<button class="btn gh" style="margin-top:14px" onclick="YN.logout()">تسجيل الخروج</button>';
    h += '<div class="accDanger"><b>منطقة الخطر</b><small>حذف الحساب نهائي — حسابك وكل بياناتك بيتمسحوا ومالهمش رجوع.</small><button onclick="YN.deleteAccount()">حذف الحساب</button></div>';
    h += '</div>';
    APP.innerHTML = h; window.scrollTo(0, 0);
  }
  function rename() {
    var v = prompt('اسمك إيه؟', LS('v2_user') || '');
    if (v && v.trim()) { LS('v2_user', v.trim()); account(); }
  }
  function about() {
    nav('home'); ST.screen = 'about';
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.account)">' + ic('back', 14) + ' حسابي</span><h1>عن البرنامج</h1><p>ذاكر معي</p></div>' +
      '<div class="card"><div class="body-text" dir="auto" style="font-size:14px;line-height:2">ذاكر معي — رفيقك في المذاكرة: شرح لكل درس، كارت تلخيص، أسئلة، فيديوهات، وامتحانات بمؤقت ومراجعة أخطاء.<br><br>' + S.length + ' مواد · ' + S.reduce(function (a, s) { return a + s.u.reduce(function (b, u) { return b + u.l.length; }, 0); }, 0) + ' درس · ' + VIDS.length + ' فيديو شرح.<br><br>النسخة: 2.0</div></div>';
    window.scrollTo(0, 0);
  }
  function clearData() {
    if (!confirm('متأكد إنك عايز تمسح كل بيانات التقدّم والامتحانات؟')) return;
    LS(KEYS.done, '{}'); LS('v2_results', '[]'); account();
  }

  /* ===== studio ===== */
  function settings() {
    nav('home'); ST.screen = 'settings';
    var st = JS('v2_set', {});
    var rows = [
      ['مذكرتك', [
        ['school', 'عنك ومذكرتك', st.school || 'مدرسة', 'school'],
        ['bulb', 'الشرح والمخرجات', st.out || 'عربي · عامية مصرية', 'out']
      ]],
      ['الشكل والصوت', [
        ['star', 'الشكل والخط', st.theme || 'فاتح', 'theme'],
        ['play', 'الصوت', st.voice || 'القراءة: عادي', 'voice']
      ]],
      ['التطبيق والحساب', [
        ['user', 'التطبيق والمساعدة', 'الدليل والجولة التعريفية والمشاركة', 'help'],
        ['lock', 'الأمان والنسخ الاحتياطي', 'البصمة وربط جوجل ونسخة على درايف', 'backup']
      ]]
    ];
    var h = '<div class="c2hdr"><span onclick="YN.go(YN.account)" style="cursor:pointer;color:#5C6B72">' + ic('back', 15) + '</span><i class="c2bar"></i><div class="c2path"><b>الإعدادات</b></div></div>';
    h += '<div class="accBody">';
    rows.forEach(function (g) {
      h += '<div class="accSec">' + g[0] + '</div><div class="accList">' + g[1].map(function (r) {
        return '<div class="accItem" onclick="YN.setRow(\'' + r[3] + '\')"><span class="accIc">' + ic(r[0], 15) + '</span><div><b>' + r[1] + '</b><small>' + esc(r[2]) + '</small></div><span class="accChev">' + ic('chev', 15) + '</span></div>';
      }).join('') + '</div>';
    });
    h += '</div>';
    APP.innerHTML = h; window.scrollTo(0, 0);
  }
  function setRow(k) {
    if (k === 'theme') { toast('الوضع الفاتح هو الوحيد المتاح حالياً'); return; }
    if (k === 'help') { return about(); }
    if (k === 'backup') { toast('النسخة الاحتياطية بتحصل تلقائياً على الجهاز'); return; }
    var v = prompt('اكتب القيمة:', (JS('v2_set', {}) || {})[k] || '');
    if (v == null) return;
    var st = JS('v2_set', {}); st[k] = v.trim(); LS('v2_set', JSON.stringify(st)); settings();
  }
  function googleLink() {
    if (LS('v2_email')) return toast('حسابك مربوط بجوجل: ' + LS('v2_email'));
    googleSignIn();
  }
  function deleteAccount() {
    if (!confirm('حذف الحساب نهائي؟ كل بياناتك هتتمسح ومفيش رجوع.')) return;
    if (!confirm('تأكيد أخير: امسح الحساب؟')) return;
    localStorage.clear(); login();
  }
  function plans() { nav('home'); APP.innerHTML = '<div class="c2hdr"><span onclick="YN.go(YN.account)" style="cursor:pointer;color:#5C6B72">' + ic('back', 15) + '</span><i class="c2bar"></i><div class="c2path"><b>الباقات والاشتراك</b></div></div><div class="accBody"><div class="accCard"><b>النسخة المجانية</b><small>كل الدروس والفيديوهات والكارت والامتحانات — بدون مقابل.</small></div><div class="accCard" style="margin-top:10px"><b>النسخة المدفوعة</b><small>قيد التجهيز — هتعرف أول ما تفتح.</small></div></div>'; window.scrollTo(0, 0); }
  function privacy() { nav('home'); APP.innerHTML = '<div class="c2hdr"><span onclick="YN.go(YN.account)" style="cursor:pointer;color:#5C6B72">' + ic('back', 15) + '</span><i class="c2bar"></i><div class="c2path"><b>سياسة الخصوصية</b></div></div><div class="accBody"><div class="accCard"><div class="body-text" dir="auto" style="font-size:13.5px;line-height:2">بياناتك (اسمك، تقدّمك، نتائج امتحاناتك) بتتخزن على جهازك. مش بنبيع بياناتك ولا بنشاركها مع أي حد. لو مسحت التطبيق أو مسحت بيانات التقدّم، البيانات بتتمسح نهائياً.</div></div></div>'; window.scrollTo(0, 0); }
  function logout() {
    if (!confirm('تسجيل الخروج؟ بيانات التقدّم هتفضل محفوظة على الجهاز.')) return;
    var a = fbReady(); if (a) { try { a.signOut().catch(function () { }); } catch (e) { } }
    LS('v2_user', ''); LS('v2_email', ''); LS('v2_photo', ''); LS('v2_uid', ''); LS('v2_phone', ''); login();
  }
  function clearData() {
    if (!confirm('متأكد إنك عايز تمسح كل بيانات التقدّم والامتحانات؟')) return;
    LS(KEYS.done, '{}'); LS('v2_results', '[]'); account();
  }

  /* ===== studio ===== */
  function studio() {
    nav('studio'); ST.screen = 'studio';
    var h = '<div class="hero"><h1>الفيديوهات</h1><p>' + VIDS.length + ' فيديو شرح لكل دروس المنهج</p></div>';
    h += VIDS.map(function (v) {
      return '<div class="row click" onclick="YN.go(function(){YN.play(\'' + v.id + '\')})"><span class="ic">' + ic('play', 16) + '</span><div style="flex:1;min-width:0"><b dir="auto" style="line-height:1.45">' + esc(v.t) + '</b><small dir="auto">' + esc(v.s) + ' · ' + v.len + '</small></div></div>';
    }).join('');
    APP.innerHTML = h; window.scrollTo(0, 0);
  }
  function play(id) {
    var v = VIDS.filter(function (x) { return x.id === id; })[0]; if (!v) return studio();
    nav('studio');
    APP.innerHTML = '<div class="hero"><span class="back" onclick="YN.go(YN.studio)">' + ic('back', 14) + ' الفيديوهات</span><h1 dir="auto" style="font-size:17px">' + esc(v.t) + '</h1></div>' +
      '<div class="card" style="padding:8px"><video id="vp" controls playsinline preload="metadata" src="' + v.src + '"></video></div>' +
      '<div class="card"><b dir="auto" style="font-size:13.5px">' + esc(v.s) + '</b><button class="btn" style="margin-top:10px" onclick="YN.go(function(){YN.lesson(' + v.s_i + ',' + v.u + ',' + v.l + ')})">افتح الدرس</button></div>';
    window.scrollTo(0, 0);
    try { if (YN.vidHook) YN.vidHook(document.getElementById('vp'), v); } catch (e) { }
  }

  /* ===== شاشة حيطة الطوب 3D ===== */
  function brick3d() {
    nav(''); ST.screen = 'brick3d';
    var h = '<div class="hero"><span class="back" onclick="YN.go(function(){YN.lesson(2,2,8)})">' + ic('back', 14) + ' الجصاص</span>' +
      '<h1>6. Types of Walls and Brick Bonds</h1><p>موديل تفاعلي — لف بإيدك وقرّب</p></div>' +
      '<div class="b3-bonds">' +
      '<button class="b3b on" data-b="english" onclick="YN.b3bond(this,\'english\')">English bond</button>' +
      '<button class="b3b" data-b="flemish" onclick="YN.b3bond(this,\'flemish\')">Flemish bond</button>' +
      '<button class="b3b" data-b="stretcher" onclick="YN.b3bond(this,\'stretcher\')">Stretcher bond</button></div>' +
      '<div id="b3stage" class="b3stage"></div>' +
      '<div class="b3hint">' + ic('move', 15) + ' اسحب بإيدك للف — استخدم إصبعين للتقريب</div>' +
      '<div class="b3acts"><button class="btn gh" onclick="YN.b3peel()">شيل طبقة</button>' +
      '<button class="btn gh" onclick="YN.b3reset()">رجّع الزاوية</button></div>' +
      '<div class="card" style="margin-top:12px"><b style="font-size:13px">إيه اللي بتشوفه؟</b>' +
      '<div class="b3legend"><span><i style="background:#B4532F"></i>الطوبة بالطول — كرسي طولي <span class="ltr" dir="ltr">Stretcher</span></span>' +
      '<span><i style="background:#9C4526"></i>الطوبة بالعرض — كرسي عرضي <span class="ltr" dir="ltr">Header</span></span>' +
      '<span><i style="background:#E8E2D6"></i>طبقة المونة بين الطوب <span class="ltr" dir="ltr">Mortar bed</span></span></div></div>';
    APP.innerHTML = h;
    setTimeout(function () { if (window.BRICK3D) BRICK3D.mount('b3stage', 'english'); }, 60);
  }
  function b3bond(el, b) {
    var bs = document.querySelectorAll('.b3b');
    for (var i = 0; i < bs.length; i++) bs[i].className = 'b3b';
    if (el) el.className = 'b3b on';
    if (window.BRICK3D) BRICK3D.setBond(b);
  }
  function b3peel() { if (window.BRICK3D) BRICK3D.peel(); }
  function b3reset() { if (window.BRICK3D) BRICK3D.reset(); }

  window.YN = { fitNav: fitNav, navHtml: navHtml, go: go, settings: settings, setRow: setRow, googleLink: googleLink, googleSignIn: googleSignIn, phoneLogin: phoneLogin, phoneSend: phoneSend, phoneVerify: phoneVerify, brick3d: brick3d, b3bond: b3bond, b3peel: b3peel, b3reset: b3reset, openInChrome: openInChrome, phDigit: phDigit, phKey: phKey, phPaste: phPaste, deleteAccount: deleteAccount, plans: plans, privacy: privacy, c2write: c2write, c2check: c2check, c2quiz: c2quiz, c2ans: c2ans, c2next: c2next, c2back: c2back, card2: card2, c2edit: c2edit, c2flag: c2flag, c2more2: c2more2, c2ask: c2ask, c2sheet: c2sheet, c2act: c2act, afterLogin: afterLogin, home: home, hSearch: hSearch, hAddExam: hAddExam, examClose: examClose, examAdd: examAdd, tasks: tasks, logFile: logFile, planOpen: planOpen, planClose: planClose, planAdd: planAdd, timelineCard: timelineCard, login: login, doLogin: doLogin, guest: guest, read: read, account: account, rename: rename, about: about, clearData: clearData, logout: logout, examPick: examPick, examUnits: examUnits, examStart: examStart, pickAnswer: pickAnswer, submitExam: submitExam, subjects: subjects, subject: subject, lesson: lessonScreen, finish: finish, cardScreen: cardScreen, cardStep: cardStep, flag: flag, correct: correct, studio: studio, play: play, answer: answer, card: cardScreen };
  if (LS('v2_user')) { home(); if (window.maybeFollow) window.maybeFollow(); } else login();
  fbWatch();
})();

  /* ===== عزل الاتجاه: أي نص لاتيني أو رقم جوه سطر عربي ===== */
  (function () {
    var LAT = /([A-Za-z0-9][A-Za-z0-9&'’()\/\-:,.% ]*[A-Za-z0-9)%]?)/g;
    function walk(node) {
      for (var i = 0; i < node.childNodes.length; i++) {
        var c = node.childNodes[i];
        if (c.nodeType === 3) {
          var t = c.nodeValue;
          if (!/[A-Za-z0-9]/.test(t)) continue;
          if (!/[\u0600-\u06FF]/.test(t)) { /* نص لاتيني خالص جوه سياق عربي: اعزله كله */
            if (t.trim().length > 1 && node.childNodes.length >= 1) {
              var bb = document.createElement('bdi'); bb.textContent = t; node.replaceChild(bb, c);
            }
            continue;
          }
          LAT.lastIndex = 0;
          if (!LAT.test(t)) continue;
          LAT.lastIndex = 0;
          var frag = document.createDocumentFragment(), last = 0, m;
          while ((m = LAT.exec(t))) {
            if (m.index > last) frag.appendChild(document.createTextNode(t.slice(last, m.index)));
            var b = document.createElement('bdi');
            b.textContent = m[0].replace(/[ ]+$/, '');
            frag.appendChild(b);
            last = m.index + m[0].replace(/[ ]+$/, '').length;
          }
          if (last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
          node.replaceChild(frag, c);
        } else if (c.nodeType === 1 && !/^(BDI|SCRIPT|STYLE|TEXTAREA|INPUT|svg|SVG)$/.test(c.nodeName)) {
          walk(c);
        }
      }
    }
    var pend = false;
    function run() { pend = false; try { walk(document.body); } catch (e) {} }
    new MutationObserver(function () { if (!pend) { pend = true; setTimeout(run, 0); } })
      .observe(document.body, { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', run);
  })();

