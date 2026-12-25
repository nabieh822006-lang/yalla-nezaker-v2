/* ذاكر معي — غرفة المذاكرة: Jitsi + طبقة الدرس + تحكم صاحب الغرفة */
(function () {
  'use strict';
  var APP = document.getElementById('app'), NAV = document.getElementById('nav');
  var R = { code: '', host: false, api: null, lesson: null, cam: true, mic: true, camLock: false, micLock: false, lockMic: false, lockCam: false, mod: false, tick: null, n: 1, names: {} };
  var IC = {
    back: '<path d="M15 5l-7 7 7 7"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3"/>',
    micoff: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3"/><path d="M4 4l16 16"/>',
    cam: '<rect x="3" y="6.5" width="12" height="11" rx="2.5"/><path d="M15 10.5l6-3v9l-6-3z"/>',
    camoff: '<rect x="3" y="6.5" width="12" height="11" rx="2.5"/><path d="M15 10.5l6-3v9l-6-3z"/><path d="M4 4l16 16"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 11.5a3 3 0 1 0 0-6"/><path d="M17.5 20c0-2.4-.8-4-2-5"/>',
    share: '<path d="M12 16V4"/><path d="M8 8l4-4 4 4"/><path d="M5 14v5.5h14V14"/>',
    phone: '<path d="M6 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5v3c0 1-.8 1.8-1.8 1.7C10.5 19 5 13.5 4.3 5.3 4.2 4.3 5 3.5 6 3.5z"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    kick: '<path d="M10 4.5H5v15h5"/><path d="M14 8l4 4-4 4"/><path d="M9 12h9"/>',
    book: '<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M12 3.5v17"/>'
  };
  function ic(n, s) { s = s || 18; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function JS(k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function LS(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function toast(m) { if (window.YN && YN.toast) return YN.toast(m); }
  function S() { return window.S || []; }
  function plain(h) { var d = document.createElement('div'); d.innerHTML = String(h || '').replace(/<br\s*\/?>/gi, ' '); return d.textContent.replace(/\s+/g, ' ').trim(); }
  function tdir(t) { var l = (String(t).match(/[A-Za-z]/g) || []).length, a = (String(t).match(/[\u0600-\u06FF]/g) || []).length; return l > a ? 'ltr' : 'rtl'; }
  function code6() { var c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = ''; for (var i = 0; i < 6; i++) s += c[Math.floor(Math.random() * c.length)]; return s; }
  function myName() { return (localStorage.getItem('v2_user') || 'طالب').trim().slice(0, 14); }
  function myId() { var i = LS('v2_rid'); i = i || ''; return i; }
  function ensureId() { var i = localStorage.getItem('v2_rid'); if (!i) { i = 'u' + Math.random().toString(36).slice(2, 9); localStorage.setItem('v2_rid', i); } return i; }

  /* ===== اللوبي ===== */
  function rooms() {
    if (YN.fitNav) YN.fitNav();
    NAV.style.display = '';
    NAV.innerHTML = YN.navHtml ? YN.navHtml('rooms') : '';
    if (YN.fitNav) YN.fitNav();
    var cur = JS('v2_last', { i: 0, j: 0, k: 0 });
    var s = S(), opts = '';
    s.forEach(function (sub, i) {
      (sub.u || []).forEach(function (u, j) {
        (u.l || []).forEach(function (l, k) {
          var on = (cur.i === i && cur.j === j && cur.k === k) ? ' selected' : '';
          opts += '<option value="' + i + '-' + j + '-' + k + '"' + on + '>' + esc((sub.ar || sub.n) + ' · ' + l[0]) + '</option>';
        });
      });
    });
    var h = '<div class="rm-page"><div class="rm-hdr"><button class="rm-ico" onclick="YN.home()">' + ic('back', 17) + '</button><div class="rm-ht"><b>ذاكر مع الآخرين</b><small>فيديو كول زي زووم — ذاكر مع أصحابك في نفس الدرس</small></div></div>';
    h += '<div class="rm-card"><label class="rm-lbl">الدرس اللي هتذاكروه</label><select class="rm-sel" id="rmLesson">' + opts + '</select>' +
      '<button class="rm-primary" onclick="YN.roomCreate()">افتح غرفة</button></div>';
    h += '<div class="rm-card"><label class="rm-lbl">أو ادخل بكود</label><div class="rm-row"><input id="rmCode" class="rm-in" placeholder="كود الغرفة" maxlength="6" dir="ltr" style="text-align:center;letter-spacing:3px;font-weight:700">' +
      '<button class="rm-ghost" onclick="YN.roomJoin()">ادخل</button></div></div>';
    h += '<div class="rm-note">' + ic('lock', 14) + ' الكاميرا والمايك مقفولين أول ما تدخل. صاحب الغرفة بس يقدر يفتحهم للطلاب أو يقفلهم.</div></div>';
    APP.innerHTML = h; window.scrollTo(0, 0);
  }

  function pickedLesson() {
    var v = (document.getElementById('rmLesson') || {}).value || '0-0-0';
    var p = v.split('-').map(Number);
    LS('v2_last', JSON.stringify({ i: p[0], j: p[1], k: p[2] }));
    var s = S()[p[0]] || {}, u = (s.u || [])[p[1]] || {}, l = (u.l || [])[p[2]] || ['', ''];
    return { subj: s.ar || s.n || '', unit: u.n || '', title: l[0] || '', text: plain(l[1]) };
  }
  function roomCreate() {
    R.lesson = pickedLesson();
    R.code = code6(); R.host = true;
    openRoom();
  }
  function roomJoin() {
    var c = ((document.getElementById('rmCode') || {}).value || '').trim().toUpperCase();
    if (c.length < 4) return toast('اكتب كود الغرفة');
    R.lesson = pickedLesson();
    R.code = c; R.host = false;
    openRoom();
  }

  /* ===== الغرفة ===== */
  function openRoom() {
    ensureId();
    NAV.style.display = 'none';
    if (YN.fitNav) YN.fitNav();
    var d = R.lesson || { subj: '', title: '', text: '' };
    var h = '<div class="rm-room"><div class="rm-stage" id="rmStage"><div id="jitsiBox" class="rm-jitsi"></div>' +
      '<div class="rm-badge"><span class="rm-dot"></span><b id="rmCount">1</b><small>في الغرفة</small></div>' +
      '<div class="rm-ph" id="rmPh"><span class="rm-phav">' + esc(myName().slice(0, 1)) + '</span><b>' + esc(myName()) + '</b><small>الكاميرا مقفولة</small>' +
      '<button class="rm-phbtn" onclick="YN.roomCam()">افتح الكاميرا</button></div></div>' +
      '<div class="rm-lesson"><div class="rm-lh"><small>' + esc(d.subj) + (d.unit ? ' · ' + esc(d.unit) : '') + '</small><b dir="auto">' + esc(d.title) + '</b></div>' +
      '<div class="rm-lbody" dir="' + tdir(d.text) + '" style="text-align:' + (tdir(d.text) === 'ltr' ? 'left' : 'right') + '">' + esc(d.text) + '</div></div>' +
      '<div class="rm-bar">' +
      '<button class="rm-b' + (R.mic ? '' : ' off') + '" id="rmMic" onclick="YN.roomMic()">' + ic(R.mic ? 'mic' : 'micoff', 18) + '</button>' +
      '<button class="rm-b' + (R.cam ? '' : ' off') + '" id="rmCam" onclick="YN.roomCam()">' + ic(R.cam ? 'cam' : 'camoff', 18) + '</button>' +
      '<button class="rm-b" onclick="YN.roomShare()">' + ic('share', 18) + '<i class="rm-code" dir="ltr">' + esc(R.code) + '</i></button>' +
      (R.host ? '<button class="rm-b rm-host" onclick="YN.roomPanel()">' + ic('users', 18) + '</button>' : '') +
      '<button class="rm-b rm-end" onclick="YN.roomLeave()">' + ic('phone', 18) + '</button></div>' +
      '<div class="rm-lockmsg" id="rmLockMsg"></div></div>';
    APP.innerHTML = h;
    bootJitsi();
  }

  /* meet.jit.si بيحقن بانر إضافة كروم جوّه الفيديو — ffmuc نسخة مجتمعية نضيفة */
  var JITSI_DOMAIN = 'meet.ffmuc.net';
  function bootJitsi() {
    var box = document.getElementById('jitsiBox');
    if (!box) return;
    function make() {
      try {
        R.api = new window.JitsiMeetExternalAPI(JITSI_DOMAIN, {
          roomName: 'YallaNezaker-' + R.code,
          parentNode: box,
          width: '100%', height: '100%',
          userInfo: { displayName: myName() },
          configOverwrite: {
            startWithAudioMuted: true, startWithVideoMuted: true,
            prejoinPageEnabled: false, prejoinConfig: { enabled: false },
            disableDeepLinking: true, requireDisplayName: false, enableWelcomePage: false,
            toolbarButtons: [], notifications: [], disableThirdPartyRequests: true,
            enableCalendarIntegration: false, chromeExtensionBanner: { disabled: true }, chromeExtensionId: '', desktopSharingChromeExtId: '', hideConferenceSubject: true, hideConferenceTimer: true,
            hideParticipantsStats: true, enableInsecureRoomNameWarning: false, disableProfile: true,
            defaultLanguage: 'ar', brandingRoom: '', disableInviteFunctions: true,
            hideDisplayName: false, readOnlyName: true, disableTileEnlargement: false,
            deeplinking: { disabled: true }, welcomePage: { disabled: true },
            disablePolls: true, disableReactions: true, disableChat: true, disableFilmstrip: false,
            filmstrip: { disableTopPanel: true, verticalView: false },
            tileView: { enabled: true, numberOfVisibleTiles: 4, reduceNumberOfVisibleTiles: true }
          },
          interfaceConfigOverwrite: {
            TOOLBAR_BUTTONS: [], SHOW_JITSI_WATERMARK: false, SHOW_BRAND_WATERMARK: false,
            SHOW_WATERMARK_FOR_GUESTS: false, SHOW_POWERED_BY: false,
            DISABLE_JOIN_LEAVE_NOTIFICATIONS: true, MOBILE_APP_PROMO: false,
            HIDE_INVITE_MORE_HEADER: true, DISABLE_FOCUS_INDICATOR: true,
            DEFAULT_BACKGROUND: '#0B5A45', GENERATE_ROOMNAMES_ON_WELCOME_PAGE: false
          }
        });
        R.cam = false; R.mic = false;
        paintBar(); paintStage();
        R.api.addEventListener('videoConferenceJoined', function () { R.n = Math.max(1, R.n); setCount(); });
        R.api.addEventListener('participantJoined', function (e) { R.n++; R.names[e.id] = e.displayName || 'مشارك'; setCount(); if (R.host) { applyLocks(e.id); paintPanelIfOpen(); } });
        R.api.addEventListener('participantRoleChanged', function (e) { if (e && e.role === 'moderator') { R.mod = true; paintPanelIfOpen(); } });
        R.api.addEventListener('participantLeft', function (e) { R.n = Math.max(1, R.n - 1); setCount(); if (R.host) paintPanelIfOpen(); });
        R.api.addEventListener('endpointTextMessageReceived', function (ev) {
          var d = (ev && ev.data) || {}, msg = {};
          try { msg = JSON.parse(d.text || '{}'); } catch (e) { return; }
          if (msg.t === 'ctrl' && msg.to === myId()) {
            if (msg.cam === false) { R.camLock = true; if (R.cam) { R.cam = false; try { R.api.executeCommand('toggleVideo'); } catch (e) {} } }
            if (msg.cam === true) { R.camLock = false; }
            if (msg.mic === false) { R.micLock = true; if (R.mic) { R.mic = false; try { R.api.executeCommand('toggleAudio'); } catch (e) {} } }
            if (msg.mic === true) { R.micLock = false; }
            if (msg.lockMic !== undefined) { R.micLock = !!msg.lockMic; }
            if (msg.lockCam !== undefined) { R.camLock = !!msg.lockCam; }
            if (R.camLock && R.cam) { R.cam = false; try { R.api.executeCommand('toggleVideo'); } catch (e) {} }
            if (R.micLock && R.mic) { R.mic = false; try { R.api.executeCommand('toggleAudio'); } catch (e) {} }
            paintBar(); showLock();
          }
          if (msg.t === 'kick' && msg.to === myId()) {
            try { R.api.dispose(); } catch (e) {}
            APP.innerHTML = '<div class="rm-kicked"><b>صاحب الغرفة طلّعك من الغرفة</b><button class="rm-primary" onclick="YN.rooms()">رجوع</button></div>';
          }
          if (msg.t === 'ask' && R.host) { /* طالب بيسأل عن حالة القفل */ }
        });
      } catch (e) { box.innerHTML = '<div class="rm-jerr">مش قادر أفتح المكالمة — اتأكد من النت</div>'; }
    }
    if (window.JitsiMeetExternalAPI) return make();
    var s = document.createElement('script');
    s.src = 'https://' + JITSI_DOMAIN + '/external_api.js';
    s.onload = make;
    s.onerror = function () { box.innerHTML = '<div class="rm-jerr">مش قادر أحمّل المكالمة — اتأكد من النت</div>'; };
    document.head.appendChild(s);
  }
  /* ===== قفل من السيرفر: أوامر الموديريتور بتتنفذ على البريفيدج مش على شاشة الطالب ===== */
  function applyLocks(pid) {
    if (!R.api || !pid) return;
    try { if (R.lockMic) R.api.executeCommand('muteRemoteParticipant', pid, 'audio'); } catch (e) {}
    try { if (R.lockCam) R.api.executeCommand('muteRemoteParticipant', pid, 'video'); } catch (e) {}
  }
  function enforce() {
    if (!R.host || !R.api) return;
    if (!R.lockMic && !R.lockCam) return;
    try { if (R.lockMic) R.api.executeCommand('muteEveryone', 'audio'); } catch (e) {}
    try { if (R.lockCam) R.api.executeCommand('muteEveryone', 'video'); } catch (e) {}
    var parts = [];
    try { parts = R.api.getParticipantsInfo() || []; } catch (e) {}
    parts.forEach(function (p) { if (p && p.participantId) applyLocks(p.participantId); });
  }
  function startEnforce() {
    if (R.tick) { clearInterval(R.tick); R.tick = null; }
    if (!R.host || (!R.lockMic && !R.lockCam)) return;
    enforce();
    R.tick = setInterval(enforce, 3000);
  }
  function roomLock(what, on) {
    if (!R.host) return;
    if (!R.mod) { toast('انت مش موديريتور الغرفة — القفل بيشتغل لما تكون أول واحد يفتح الغرفة'); }
    if (what === 'mic') R.lockMic = !!on; else R.lockCam = !!on;
    var parts = [];
    try { parts = R.api.getParticipantsInfo() || []; } catch (e) {}
    parts.forEach(function (p) {
      if (!p || !p.participantId) return;
      if (on) applyLocks(p.participantId);
      send(p.participantId, { t: 'ctrl', to: p.participantId, lockMic: R.lockMic, lockCam: R.lockCam });
    });
    startEnforce();
    paintPanelIfOpen();
    toast(on ? (what === 'mic' ? 'المايك اتقفل على الكل' : 'الكاميرا اتقفلت على الكل') : (what === 'mic' ? 'المايك اتفتح' : 'الكاميرا اتفتحت'));
  }

  function setCount() { var e = document.getElementById('rmCount'); if (e) e.textContent = R.n; paintStage(); }
  function paintStage() {
    var ph = document.getElementById('rmPh'), box = document.getElementById('jitsiBox');
    var solo = R.n <= 1 && !R.cam;
    if (ph) ph.style.display = solo ? 'flex' : 'none';
    if (box) box.style.opacity = solo ? '0' : '1';
    if (box) box.style.pointerEvents = solo ? 'none' : 'auto';
  }
  function paintBar() {
    var m = document.getElementById('rmMic'), c = document.getElementById('rmCam');
    if (m) { m.className = 'rm-b' + (R.mic ? '' : ' off') + (R.micLock ? ' locked' : ''); m.innerHTML = ic(R.mic ? 'mic' : 'micoff', 18); m.disabled = R.micLock; }
    if (c) { c.className = 'rm-b' + (R.cam ? '' : ' off') + (R.camLock ? ' locked' : ''); c.innerHTML = ic(R.cam ? 'cam' : 'camoff', 18); c.disabled = R.camLock; }
    paintStage();
  }
  function showLock() {
    var e = document.getElementById('rmLockMsg'); if (!e) return;
    var m = [];
    if (R.camLock) m.push('صاحب الغرفة قفل الكاميرا');
    if (R.micLock) m.push('صاحب الغرفة قفل المايك');
    e.textContent = m.join(' · ');
    e.style.display = m.length ? 'block' : 'none';
  }
  function roomMic() {
    if (R.micLock) return toast('صاحب الغرفة قافل المايك');
    R.mic = !R.mic;
    try { R.api.executeCommand('toggleAudio'); } catch (e) {}
    paintBar();
  }
  function roomCam() {
    if (R.camLock) return toast('صاحب الغرفة قافل الكاميرا');
    R.cam = !R.cam;
    try { R.api.executeCommand('toggleVideo'); } catch (e) {}
    paintBar();
  }
  function roomShare() {
    var txt = 'ذاكر معي — ادخل غرفة المذاكرة بكود: ' + R.code;
    if (navigator.share) { navigator.share({ title: 'غرفة المذاكرة', text: txt }).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(R.code).then(function () { toast('الكود اتنسخ'); }, function () { toast('الكود: ' + R.code); });
    else toast('الكود: ' + R.code);
  }
  function roomLeave() {
    try { R.api && R.api.dispose(); } catch (e) {}
    R.api = null; R.camLock = R.micLock = false; R.lockMic = R.lockCam = false;
    if (R.tick) { clearInterval(R.tick); R.tick = null; }
    rooms();
  }
  function roomPanel() {
    var parts = [];
    try { parts = R.api.getParticipantsInfo() || []; } catch (e) {}
    var rows = parts.slice();
    var hasSelf = rows.some(function (p) { return (p.displayName || '') === myName(); });
    if (!hasSelf) rows.unshift({ participantId: 'self', displayName: myName() + ' (أنت)', self: true });
    var h = '<div class="rm-sheet" id="rmSheet"><div class="rm-sh"><b>المشاركين</b><button class="rm-x" onclick="YN.roomPanelClose()">×</button></div>' +
      '<button class="rm-all" onclick="YN.roomMuteAll()">' + ic('micoff', 16) + ' اكتم الكل</button>' +
      rows.map(function (p) {
        var self = p.self || p.participantId === 'self';
        return '<div class="rm-prow"><b dir="auto">' + esc(p.displayName || 'مشارك') + '</b>' +
          (self ? '<small class="rm-self">صاحب الغرفة</small>' :
          '<button class="rm-mini" onclick="YN.roomCtrl(\'' + p.participantId + '\',\'cam\')">' + ic('camoff', 15) + ' كام</button>' +
          '<button class="rm-mini" onclick="YN.roomCtrl(\'' + p.participantId + '\',\'mic\')">' + ic('micoff', 15) + ' مايك</button>' +
          '<button class="rm-mini rm-k" onclick="YN.roomKick(\'' + p.participantId + '\')">' + ic('kick', 15) + '</button>') + '</div>';
      }).join('') + '</div>';
    var w = document.createElement('div'); w.className = 'rm-modal'; w.id = 'rmModal'; w.innerHTML = h;
    document.body.appendChild(w);
  }
  function roomPanelClose() { var m = document.getElementById('rmModal'); if (m) m.remove(); }
  function paintPanelIfOpen() { if (document.getElementById('rmModal')) { roomPanelClose(); roomPanel(); } }
  function send(to, payload) {
    try { R.api.executeCommand('sendEndpointTextMessage', to, JSON.stringify(payload)); } catch (e) {}
  }
  function roomCtrl(pid, what) {
    try { R.api.executeCommand('muteRemoteParticipant', pid, what === 'cam' ? 'video' : 'audio'); } catch (e) {}
    send(pid, { t: 'ctrl', to: pid, cam: what === 'cam' ? false : undefined, mic: what === 'mic' ? false : undefined });
    toast('اتبعت الأمر');
  }
  function roomMuteAll() {
    var parts = [];
    try { parts = R.api.getParticipantsInfo() || []; } catch (e) {}
    parts.forEach(function (p) {
      try { R.api.executeCommand('muteRemoteParticipant', p.participantId); } catch (e) {}
      send(p.participantId, { t: 'ctrl', to: p.participantId, mic: false });
    });
    toast('اتكتم الكل');
  }
  function roomKick(pid) {
    send(pid, { t: 'kick', to: pid });
    try { R.api.executeCommand('kickParticipant', pid); } catch (e) {}
    toast('اتطرد');
  }

  window.YN = window.YN || {};
  YN.rooms = rooms; YN.roomCreate = roomCreate; YN.roomJoin = roomJoin;
  YN.roomMic = roomMic; YN.roomCam = roomCam; YN.roomShare = roomShare; YN.roomLeave = roomLeave;
  YN.roomPanel = roomPanel; YN.roomPanelClose = roomPanelClose; YN.roomCtrl = roomCtrl;
  YN.roomMuteAll = roomMuteAll; YN.roomKick = roomKick; YN.roomLock = roomLock;
})();
