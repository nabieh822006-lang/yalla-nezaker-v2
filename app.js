/* يلا نذاكر — v2 (استنساخ كامل) */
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
    home: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/>',
    book: '<path d="M4 5h7v15H4zM13 5h7v15h-7z"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 10h6M7 14h4"/>',
    play: '<path d="M8 5l11 7-11 7z"/>',
    back: '<path d="M9 6l6 6-6 6"/>',
    chev: '<path d="M15 6l-6 6 6 6"/>',
    flag: '<path d="M6 21V4h12l-2 5 2 5H6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 4 10.5V16H8v-2.5A6 6 0 0 1 12 3z"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
    people: '<circle cx="9" cy="9" r="3"/><path d="M3 19a6 6 0 0 1 12 0"/><circle cx="17.5" cy="10" r="2.4"/>',
    star: '<path d="M12 3l2.6 5.6 6.1.8-4.5 4.2 1.2 6L12 16.8 6.6 19.6l1.2-6L3.3 9.4l6.1-.8z"/>',
    exam: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 10l2 2 4-4M8 16h8"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'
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
  function nav(on) {
    var items = [['home', 'الرئيسية', 'home'], ['subjects', 'منهجي', 'book'], ['card', 'الكارت', 'card'], ['studio', 'الفيديوهات', 'play']];
    NAV.innerHTML = items.map(function (x) {
      return '<a class="' + (on === x[0] ? 'on' : '') + '" onclick="YN.go(YN.' + x[0] + ')">' + ic(x[2], 20) + x[1] + '</a>';
    }).join('');
  }


  /* ===== شاشة الدخول ===== */
  function login() {
    NAV.innerHTML = ''; ST.screen = 'login';
    var nm = LS('v2_user') || '';
    APP.innerHTML = '<div style="padding:40px 6px 0;text-align:center">' +
      '<div style="width:74px;height:74px;border-radius:22px;background:var(--nv);color:var(--gold);display:grid;place-items:center;margin:0 auto 16px">' + ic('book', 34) + '</div>' +
      '<h1 style="font-size:24px;margin-bottom:8px">يلا نذاكر</h1>' +
      '<p style="font-size:13px;color:var(--mut);line-height:1.8;margin-bottom:26px">رفيقك في المذاكرة — ٩ مواد، ' + totalLessons() + ' درس، و' + VIDS.length + ' فيديو شرح</p>' +
      '<div class="card" style="text-align:right"><b style="font-size:13.5px;display:block;margin-bottom:8px">اسمك إيه؟</b>' +
      '<input id="lname" type="text" value="' + esc(nm) + '" placeholder="اكتب اسمك">' +
      '<button class="btn" style="margin-top:12px" onclick="YN.doLogin()">ابدأ المذاكرة</button>' +
      '<button class="btn gh" style="margin-top:8px" onclick="YN.guest()">دخول كضيف</button></div>' +
      '<p style="font-size:11.5px;color:var(--mut);margin-top:16px;line-height:1.7">حسابك محفوظ على جهازك — تقدر تربطه بإيميل بعدين.</p></div>';
  }
  function doLogin() {
    var v = (document.getElementById('lname') || {}).value || '';
    if (!v.trim()) return toast('اكتب اسمك الأول');
    LS('v2_user', v.trim()); home(); toast('أهلاً ' + v.trim() + ' ✓');
  }
  function guest() { LS('v2_user', 'ضيف'); home(); }

  /* ===== home ===== */
  function pct() {
    var d = done(), n = 0, t = 0;
    S.forEach(function (s, i) { s.u.forEach(function (u, j) { u.l.forEach(function (l, k) { t++; if (d[lkey(i, j, k)]) n++; }); }); });
    return t ? Math.round(n / t * 100) : 0;
  }
  function home() {
    nav('home'); ST.screen = 'home';
    var last = JS(KEYS.last, null), p = pct();
    var h = '<div class="hero"><h1>عايز تعمل إيه النهاردة؟</h1><p>' + S.length + ' مواد · ' + totalLessons() + ' درس · إنجازك ' + p + '%</p>' +
      '<div class="kdots" style="justify-content:flex-start;margin-top:12px"><i class="on" style="width:' + Math.max(6, p) + '%;height:7px;border-radius:4px;background:#F5B942"></i></div></div>';
    h += '<div class="grid2">' +
      '<div class="tile click" onclick="YN.go(YN.subjects)"><b>' + totalLessons() + '</b><small>درس في المنهج</small></div>' +
      '<div class="tile click" onclick="YN.go(YN.studio)"><b>' + VIDS.length + '</b><small>فيديو شرح</small></div></div>';
    if (last) {
      var l = lesson(last.i, last.j, last.k);
      h += '<h2 class="h">كمّل من حيث ما وقفت</h2><div class="card click" onclick="YN.go(function(){YN.lesson(' + last.i + ',' + last.j + ',' + last.k + ')})">' +
        '<b dir="auto" style="font-size:14px;display:block">' + esc(l ? l[0] : '') + '</b><small class="muted" style="display:block;margin-top:4px">' + esc(S[last.i].ar || S[last.i].n) + '</small></div>';
    }
    h += '<h2 class="h">المواد</h2>' + S.map(function (s, i) {
      var n = 0; s.u.forEach(function (u) { n += u.l.length; });
      return '<div class="row click" onclick="YN.go(function(){YN.subject(' + i + ')})"><span class="ic">' + ic('book', 17) + '</span><div style="flex:1;min-width:0"><b dir="auto">' + esc(s.ar || s.n) + '</b><small>' + n + ' درس · ' + s.u.length + ' وحدة</small></div><span style="color:#B6C0CE">' + ic('chev', 16) + '</span></div>';
    }).join('');
    APP.innerHTML = h; window.scrollTo(0, 0);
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
      h += '<div class="card"><div class="body-text" dir="auto">' + clean(l[1] || '') + '</div></div>';
      h += '<button class="btn gr" onclick="YN.finish()">' + ic('check', 18) + ' خلصت الدرس</button>';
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
    if (ST.tab === 'الكارت') renderCard();
  }
  function finish() {
    markDone(lkey(ST.i, ST.j, ST.k)); toast('اتحسب ✓'); home();
  }

  /* ===== الكارت ===== */
  function cardData() {
    var l = lesson(ST.i, ST.j, ST.k); if (!l) return [];
    var key = lkey(ST.i, ST.j, ST.k), body = String(l[1] || '');
    var text = plain(body);
    var sents = text.split(/(?<=[.!؟])\s+/).filter(function (x) { return x.trim().length > 12; });
    var terms = [];
    body.replace(/<b>([^<]{2,40})<\/b>/g, function (_, t) { if (terms.indexOf(t) < 0) terms.push(t); return _; });
    var qs = l[2] || [];
    var cards = [];
    cards.push({ k: 'idea', tag: 'الفكرة', title: 'فكرة الدرس في سطر', body: '<p>' + esc(sents[0] || text.slice(0, 160)) + '</p>' + (sents[1] ? '<p style="margin-top:8px;color:#41586F">' + esc(sents[1]) + '</p>' : '') });
    if (terms.length) cards.push({ k: 'sheet', tag: 'الشيت', title: 'مصطلحات لازم تعرفها', body: '<div class="terms">' + terms.slice(0, 12).map(function (t) { return '<span class="term">' + esc(t) + '</span>'; }).join('') + '</div>' });
    cards.push({ k: 'steps', tag: 'الخطوات', title: 'امشي على الخطوات', body: '<ul>' + (sents.slice(0, 5).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') || '<li>' + esc(text.slice(0, 200)) + '</li>') + '</ul>' });
    cards.push({ k: 'tip', tag: 'نصيحة امتحان', title: 'قبل ما تدخل الامتحان', body: '<p>اقرا السؤال مرتين، وحدد المطلوب قبل ما تكتب. لو السؤال فيه «اشرح» اكتب الفكرة ثم مثال، ولو فيه «اذكر» اكتب نقاط قصيرة مرقمة.</p><p style="margin-top:8px;color:#41586F">المصطلح الإنجليزي في السؤال اكتبه زي ما هو، والمقصود بالعربي.</p>' });
    if (qs.length) cards.push({ k: 'model', tag: 'الإجابة النموذجية', title: qs[0][0], body: '<p><b>الإجابة:</b> ' + esc(qs[0][1]) + '</p>' + (qs[0][2] ? '<p style="margin-top:8px;color:#41586F">اختيارات: ' + qs[0].slice(2).map(esc).join(' · ') + '</p>' : '') });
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
      .then(function (j) { var rep = (j.data && j.data.reply) || j.reply || ''; if (!rep) throw new Error('رد فاضي'); out.innerHTML = '<div style="background:#F7FAFD;border:1px solid var(--bd);border-radius:12px;padding:12px;font-size:13px;line-height:1.9" dir="auto">' + esc(rep) + '</div>'; })
      .catch(function () { out.innerHTML = '<div style="color:#A32A2A;font-size:12.5px">مش قادر أصحح دلوقتي — جرّب تاني</div>'; });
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
      return '<div class="card"><b dir="auto" style="font-size:13.5px;display:block;margin-bottom:10px">' + (qi + 1) + '. ' + esc(q[0]) + '</b>' +
        q.slice(2).map(function (o, oi) {
          return '<div class="qopt" dir="auto" onclick="YN.answer(this,' + oi + ',' + (q[1] === o ? 1 : 0) + ')">' + esc(o) + '</div>';
        }).join('') + '</div>';
    }).join('');
  }
  function answer(el, oi, right) {
    if (right) { el.className = 'qopt right'; } else { el.className = 'qopt wrong'; }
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
  }

  window.YN = { go: go, home: home, login: login, doLogin: doLogin, guest: guest, subjects: subjects, subject: subject, lesson: lessonScreen, finish: finish, cardScreen: cardScreen, cardStep: cardStep, flag: flag, correct: correct, studio: studio, play: play, answer: answer, card: cardScreen };
  if (LS('v2_user')) home(); else login();
})();
