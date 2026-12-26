/* ذاكر معي — مزامنة السحابة (Firebase Firestore)
   القواعد: التطبيق يشتغل عادي من غير نت ومن غير حساب. لو فيه حساب جوجل:
   - users/{uid}   : الاسم والإيميل وآخر ظهور وعدد الدروس (نفس شكل البرنامج القديم، عشان لوحة الإدارة تشوفه)
   - progress/{uid}: حالة التقدم الكاملة (done / results / plan / exams / notes / flags / chal / set ...)
   الأوفلاين: Firestore persistence، وlocalStorage هو المصدر المحلي دايمًا. */
(function () {
  'use strict';
  try {
    var FBC = { apiKey: 'AIzaSyBU-yVhdMtaXyos7CqLsp30CWb3JODPIZI', authDomain: 'yalla-nezaker.firebaseapp.com', projectId: 'yalla-nezaker' };
    var KEYS = ['v2_done', 'v2_results', 'v2_plan', 'v2_exams', 'v2_notes', 'v2_flags', 'v2_chal', 'v2_cardflags', 'v2_set', 'v2_last', 'v2_reports', 'v2_pv'];
    var MAX_BYTES = 700000;
    var db = null, auth = null, uid = null, pushT = null, busy = false, lastOk = 0, gateEl = null, started = false, dirty = false, busyAt = 0;

    function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
    function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
    function tsMap() { return JS('v2_sync_ts', {}); }
    function setTs(k, t) { var m = tsMap(); m[k] = t; LS('v2_sync_ts', JSON.stringify(m)); }
    function doneMap() { return JS('v2_done', {}); }
    function doneCount() { return Object.keys(doneMap()).length; }
    function xp() { var c = JS('v2_chal', {}), stars = 0; Object.keys(c.done || {}).forEach(function (k) { stars += (+c.done[k] || 0); }); return (+c.coins || 0) + stars * 10; }
    function srv() { return firebase.firestore.FieldValue.serverTimestamp(); }

    function ready() {
      if (db) return true;
      if (!window.firebase || !firebase.initializeApp) return false;
      try {
        if (!firebase.apps.length) firebase.initializeApp(FBC);
        auth = firebase.auth();
        db = firebase.firestore();
        try { db.enablePersistence({ synchronizeTabs: true }).catch(function () { }); } catch (e) { }
        return true;
      } catch (e) { db = null; return false; }
    }
    function userRef() { return db.collection('users').doc(uid); }
    function progRef() { return db.collection('progress').doc(uid); }

    /* ---------- بوابة الحساب (محظور / مستني موافقة) ---------- */
    function paintGate(kind) {
      if (gateEl) gateEl.remove();
      var d = document.createElement('div');
      d.id = 'ynGate';
      d.style.cssText = 'position:fixed;inset:0;z-index:10000;background:#F8F8F8;display:grid;place-items:center;padding:24px;font-family:system-ui,Tahoma,sans-serif;direction:rtl';
      var ban = kind === 'banned';
      d.innerHTML = '<div style="max-width:380px;background:#fff;border:1px solid #E3E8EF;border-radius:22px;padding:26px 20px;text-align:center;box-shadow:0 18px 40px rgba(15,34,51,.08)">' +
        '<div style="font-size:42px;line-height:1">' + (ban ? '🚫' : '⏳') + '</div>' +
        '<h2 style="font-size:18px;margin:10px 0 8px;color:#0F2233">' + (ban ? 'حسابك محظور' : 'حسابك مستني موافقة') + '</h2>' +
        '<p style="font-size:13px;color:#6B7A8F;line-height:1.9;margin:0 0 14px">' + (ban ? 'كلم صاحب البرنامج لو في مشكلة.' : 'صاحب البرنامج هيراجع حسابك ويفتحه. تقدر تكمل كمذاكرة على الجهاز في الوقت ده.') + '</p>' +
        (ban ? '' : '<button id="ynGateRefresh" style="width:100%;background:#0F6E56;color:#fff;border:0;border-radius:14px;padding:13px;font:700 14px system-ui,Tahoma;cursor:pointer">تحقق تاني</button>') +
        '<button id="ynGateGuest" style="width:100%;margin-top:8px;background:#EFF4F2;color:#0F6E56;border:0;border-radius:14px;padding:13px;font:700 14px system-ui,Tahoma;cursor:pointer">كمّل من غير حساب</button></div>';
      document.body.appendChild(d); gateEl = d;
      var b = document.getElementById('ynGateRefresh');
      if (b) b.onclick = function () { b.textContent = 'بتحقق…'; checkGate().then(function (r) { if (r === 'approved') { clearGate(); } else { b.textContent = 'لسه مستني الموافقة'; } }); };
      document.getElementById('ynGateGuest').onclick = function () { clearGate(); };
    }
    function clearGate() { if (gateEl) { gateEl.remove(); gateEl = null; } }
    function checkGate() {
      if (!db || !uid) return Promise.resolve('approved');
      return userRef().get().then(function (s) {
        var d = (s.exists && s.data()) || {};
        if (d.banned === true) return 'banned';
        if (d.pendingReview === true) return 'pending';
        var st = d.status || 'approved';
        return st === 'approved' ? 'approved' : st;
      }).catch(function () { return 'approved'; });
    }

    /* ---------- المستخدم ---------- */
    var baseCount = 0;   /* عدد دروس المستند قبل «ذاكر معي» — مش بننزّله أبدًا */
    function isGuestName(n) { return !n || n === 'ضيف' || n === 'طالب' || n === 'صاحب الحساب'; }
    function countForDoc() { return Math.max(baseCount, doneCount()); }
    function ensureDoc(u) {
      var localName = LS('v2_user') || '';
      var googleName = (u.displayName || '').trim();
      var email = u.email || LS('v2_email') || '';
      return userRef().get().then(function (snap) {
        var d = snap.exists ? (snap.data() || {}) : null;
        var docName = (d && d.name) ? String(d.name) : '';
        /* الاسم: الاسم اللي الطالب كتبه بنفسه الأول، وبعده اسم جوجل، وبعده اللي في المستند */
        var name = !isGuestName(localName) ? localName : (googleName || docName || 'طالب');
        if (isGuestName(localName) && (googleName || docName)) LS('v2_user', googleName || docName);
        var photo = u.photoURL || (d && d.photo) || LS('v2_photo') || '';
        if (d) {
          baseCount = Array.isArray(d.done) ? d.done.length : (+d.doneCount || 0);
          userRef().update({ name: name, email: email, photo: photo, doneCount: countForDoc(), lastSeen: srv(), updatedAt: Date.now() }).catch(function () { });
          return { status: (d.pendingReview === true ? 'pending' : (d.status || 'approved')), banned: d.banned === true };
        }
        return userRef().set({
          v: 1, name: name, email: email, photo: photo,
          provider: (u.providerData && u.providerData[0] && u.providerData[0].providerId) || 'google.com',
          createdAt: Date.now(), status: 'approved', pendingReview: true, banned: false, vip: '', badge: '',
          doneCount: countForDoc(), lastSeen: srv(), updatedAt: Date.now(), _srv: srv()
        }).then(function () { return { status: 'approved', banned: false }; });
      });
    }

    /* ---------- سحب من السحابة ---------- */
    function pull() {
      return progRef().get().then(function (snap) {
        if (!snap.exists) return false;
        var d = snap.data() || {}, st = d.st || {}, mine = tsMap(), changed = false;
        KEYS.forEach(function (k) {
          var r = st[k];
          if (!r || r.v == null) return;
          var rt = +r.t || 0, lt = +mine[k] || 0;
          if (rt > lt) { LS(k, String(r.v)); setTs(k, rt); changed = true; }
        });
        if (changed) {
          try { if (window.YN && YN.home && LS('v2_user')) YN.home(); } catch (e) { }
          try { if (window.YN && YN.account && /حسابي/.test(document.body.innerText || '')) { } } catch (e) { }
        }
        return changed;
      }).catch(function () { return false; });
    }

    /* ---------- دفع للسحابة ---------- */
    function push() {
      if (!db || !uid || busy || !auth || !auth.currentUser) return;
      var st = {}, mine = tsMap(), total = 0;
      KEYS.forEach(function (k) {
        var v = LS(k);
        if (v == null || v === '') return;
        st[k] = { v: v, t: +mine[k] || Date.now() };
        total += v.length;
      });
      if (total > MAX_BYTES) {   /* لو الحجم كبير نشيل الأثقل */
        var arr = Object.keys(st).map(function (k) { return [k, String(st[k].v).length]; }).sort(function (a, b) { return b[1] - a[1]; });
        for (var i = 0; i < arr.length && total > MAX_BYTES; i++) { total -= arr[i][1]; delete st[arr[i][0]]; }
      }
      busy = true; busyAt = Date.now(); dirty = false;
      /* لو الرفع اتعلق (نت واقع أو تاب تاني ماسك الاتصال) منسيبش busy عالق */
      setTimeout(function () { if (busy && Date.now() - busyAt > 12000) { busy = false; dirty = true; } }, 13000);
      progRef().set({ st: st, xp: xp(), done: Object.keys(doneMap()), updatedAt: Date.now(), at: Date.now() }, { merge: true })
        .then(function () {
          lastOk = Date.now(); busy = false;
          return userRef().update({ doneCount: countForDoc(), lastSeen: srv(), updatedAt: Date.now() }).catch(function () { });
        })
        .catch(function () { busy = false; dirty = true; });
    }
    function beat() {
      if (!db || !uid || !auth || !auth.currentUser) return;
      userRef().update({ lastSeen: srv(), doneCount: countForDoc(), updatedAt: Date.now() }).catch(function () { });
      if (dirty) push();
    }
    function schedule() { clearTimeout(pushT); pushT = setTimeout(push, 4000); }

    /* ---------- ربط الكتابة المحلية ---------- */
    function hook() {
      if (localStorage.__ynHooked) return;
      var set = localStorage.setItem.bind(localStorage);
      localStorage.setItem = function (k, v) {
        set(k, v);
        if (KEYS.indexOf(k) >= 0) { setTs(k, Date.now()); dirty = true; schedule(); }
      };
      localStorage.__ynHooked = true;
      window.addEventListener('pagehide', function () { if (uid) push(); });
      document.addEventListener('visibilitychange', function () { if (document.hidden && uid) push(); });
      setInterval(beat, 120000);
    }

    function start() {
      if (started) return;
      if (!ready()) return;
      started = true;
      hook();
      auth.onAuthStateChanged(function (u) {
        uid = u ? u.uid : null;
        if (!u) { return; }
        ensureDoc(u).then(function (res) {
          if (res.banned) { paintGate('banned'); return; }
          if (res.status && res.status !== 'approved') { paintGate('pending'); return; }
          clearGate();
          return pull().then(function () { push(); });
        }).catch(function () { });
      });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
    setTimeout(start, 2500);
    function wipe() {
      if (!db || !uid || !auth || !auth.currentUser) return;
      try {
        progRef().set({ st: {}, done: [], xp: 0, reports: [], wipedAt: Date.now(), updatedAt: Date.now() }, { merge: true }).catch(function () { });
        userRef().update({ name: '', photo: '', doneCount: 0, updatedAt: Date.now() }).catch(function () { });
      } catch (e) { }
    }
    window.YNCloud = { start: start, push: push, pull: pull, beat: beat, wipe: wipe, state: function () { return { uid: uid, db: !!db, lastOk: lastOk }; } };
  } catch (e) { /* لو حصل أي خطأ التطبيق يفضل شغال على localStorage */ }
})();
