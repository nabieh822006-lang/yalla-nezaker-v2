/* ذاكر معي — التحديات: مسار التحديات + ٤ ألعاب حقيقية من أسئلة المنهج */
(function () {
  'use strict';
  var APP = document.getElementById('app'), NAV = document.getElementById('nav');
  var KEY = 'v2_chal';
  var S = window.S || [];

  function LS(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function SS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function ad(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function toast(t) { var e = document.getElementById('toast'); if (!e) return; e.textContent = t; e.classList.add('on'); setTimeout(function () { e.classList.remove('on'); }, 2200); }
  function ic(p, s) { return '<svg viewBox="0 0 24 24" width="' + (s || 18) + '" height="' + (s || 18) + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; }
  var I = { eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>', list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>', back: '<path d="M15 5l-7 7 7 7"/>', play: '<path d="M7 4.5l12 7.5-12 7.5z"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>', star: '<path d="M12 3.5l2.6 5.6 6 .7-4.4 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.4 9.8l6-.7z"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>', coin: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M9.5 10h4M9.5 14h4"/>', medal: '<circle cx="12" cy="14.5" r="4.5"/><path d="M8 3.5l3 5M16 3.5l-3 5"/>' };

  /* ===== الحالة ===== */
  function st() { var s = LS(KEY, null); if (!s || !s.done) s = { coins: 0, level: 1, done: {}, sub: 0 }; return s; }
  function save(s) { SS(KEY, s); }

  /* بنك الأسئلة من المنهج */
  function pool(si) {
    var out = [], s = S[si]; if (!s) return out;
    s.u.forEach(function (u, j) {
      u.l.forEach(function (l, k) {
        (l[2] || []).forEach(function (q) {
          if (!q || q.length < 3) return;
          out.push({ q: q[0], ok: q[1], opts: q.slice(1), si: si, j: j, k: k, lesson: l[0] });
        });
      });
    });
    return out;
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ===== المسار ===== */
  var NODES = [
    { t: 'القنبلة', ic: 'clock', m: 'sprint', d: 'أسئلة سريعة على أول وحدة' },
    { t: 'لعبة الذاكرة', ic: 'eye', m: 'memory', d: 'وصّل السؤال بإجابته الصح' },
    { t: 'حدد ولا تفشل', ic: 'close', m: 'sprint', d: 'اختار الصح من أول مرة' },
    { t: 'رتبها صح', ic: 'list', m: 'order', d: 'رتّب خطوات الحل بالترتيب' },
    { t: 'تحدي ٣٠ ثانية', ic: 'clock', m: 'sprint', d: '٣٠ ثانية — أقصى عدد صح' },
    { t: 'سلّم وتماسيح', ic: 'eye', m: 'memory', d: 'ذاكرة أسرع، ووقت أقل' },
    { t: 'المليونير', ic: 'coin', m: 'million', d: '٥ أسئلة بتصعب تدريجيًا، تكسب ولا تخسر' },
    { t: 'اسحب ولا تفلت', ic: 'play', m: 'sprint', d: 'منهج كامل، أسئلة عشوائية' },
    { t: 'كلمة السر', ic: 'list', m: 'order', d: 'لمّ الكلمة من حروفها' },
    { t: 'تحدي الموسم', ic: 'medal', m: 'million', d: 'تحدي الموسم للشاطرين' }
  ];

  function unlocked(s, i) { return i === 0 || !!(s.done[i - 1] && s.done[i - 1] > 0); }

  function board() {
    var s = st(), n = S.length, si = s.sub || 0;
    var W = 100, H = NODES.length * 96 + 40;
    var pts = NODES.map(function (x, i) { return { x: i % 2 ? 70 : 30, y: 40 + i * 96 }; });
    var d = 'M' + pts[0].x + ' ' + pts[0].y;
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], my = (a.y + b.y) / 2;
      d += ' C' + a.x + ' ' + my + ' ' + b.x + ' ' + my + ' ' + b.x + ' ' + b.y;
    }
    var stars = 0; Object.keys(s.done).forEach(function (k) { stars += s.done[k] ? 1 : 0; });

    var h = '<div class="ch-wrap">' +
      '<div class="ch-top">' +
      '<button class="ch-ico" onclick="YN.go(YN.home)">' + ic('<path d="M4 7h16M4 12h16M4 17h16"/>', 20) + '</button>' +
      '<button class="ch-ico ch-red" onclick="YN.chStart(4)">' + ic(I.play, 15) + '</button>' +
      '<b class="ch-ttl">تحديات</b>' +
      '<button class="ch-ico" onclick="YN.go(YN.home)">' + ic('<path d="M15 5l-7 7 7 7"/>', 20) + '</button>' +
      '</div>' +
      '<div class="ch-alert"><b>تنبيه</b><span>٣ أسئلة على طول = نجمة على المسار. كمّل من غير ما تغلط.</span></div>' +
      '<div class="ch-stats">' +
      '<span class="ch-pill">' + ic(I.medal, 15) + ' مستوى ' + ad(s.level || 1) + '</span>' +
      '<span class="ch-pill">' + ic(I.coin, 15) + ' عملة ' + ad(s.coins || 0) + '</span>' +
      '</div>' +
      '<div class="ch-sub"><b>اختر مادة</b><button class="ch-chg" onclick="YN.chPick()">غير</button></div>' +
      '<div class="ch-subname">' + esc((S[si] && (S[si].ar || S[si].n)) || '—') + ' · ' + ad(stars) + ' من ' + ad(NODES.length) + ' نجمة</div>' +
      '<div class="ch-board">' +
      '<svg class="ch-path" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none"><path d="' + d + '" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>' +
      NODES.map(function (x, i) {
        var p = pts[i], on = unlocked(s, i), done = s.done[i] || 0;
        return '<div class="ch-node' + (on ? '' : ' lock') + '" style="top:' + (p.y - 34) + 'px;right:calc(' + p.x + '% - 34px)" onclick="YN.chOpen(' + i + ')">' +
          '<span class="ch-bub' + (i === 0 ? ' first' : '') + '">' + (on ? ic(I[x.ic] || I.play, 24) : ic(I.lock, 18)) + '</span>' +
          '<span class="ch-lbl">' + esc(x.t) + '</span>' +
          (done ? '<span class="ch-st">' + new Array(done + 1).join('★') + '</span>' : '') +
          '</div>';
      }).join('') +
      '</div>' +
      '<div class="ch-foot"><button class="ch-main" onclick="YN.chOpen(0)">+ ضيف أول طقم</button><button class="ch-gh" onclick="YN.chOpen(4)">ضد صحابك</button></div>' +
      '</div>';
    if (NAV) NAV.style.display = 'none';
    document.body.classList.remove('has-nav'); document.body.style.paddingBottom = '';
    APP.innerHTML = h; window.scrollTo(0, 0);
  }

  function pick() {
    var h = '<div class="ch-wrap"><div class="ch-top"><button class="ch-ico" onclick="YN.challenges()">' + ic(I.back, 20) + '</button><b class="ch-ttl">اختار مادة</b><span style="width:38px"></span></div>';
    h += S.map(function (s, i) {
      var st0 = st();
      return '<button class="ch-row' + (st0.sub === i ? ' on' : '') + '" onclick="YN.chSub(' + i + ')"><b dir="auto">' + esc(s.ar || s.n) + '</b><small>' + s.u.length + ' وحدة</small></button>';
    }).join('');
    h += '</div>';
    APP.innerHTML = h; window.scrollTo(0, 0);
  }

  function sheet(i) {
    var s = st(), x = NODES[i], on = unlocked(s, i), done = s.done[i] || 0;
    var modeTxt = { sprint: 'أسئلة سريعة', memory: 'لعبة ذاكرة', order: 'ترتيب', million: 'مسار الجوائز' }[x.m];
    var h = '<div class="ch-sheet-bg" onclick="YN.chClose(event)"><div class="ch-sheet" onclick="event.stopPropagation()">' +
      '<i class="ch-bar"></i>' +
      '<div class="ch-sheet-e">' + ic(I[x.ic] || I.play, 34) + '</div>' +
      '<b class="ch-sheet-t">' + esc(x.t) + '</b>' +
      '<p class="ch-sheet-d">' + esc(x.d) + '</p>' +
      '<div class="ch-sheet-meta"><span>' + modeTxt + '</span><span>أفضل نتيجة: ' + done + ' / 3 ' + (done ? '★' : '') + '</span></div>' +
      (on ? '<button class="ch-main" onclick="YN.chStart(' + i + ')">يلا نبدأ</button>' : '<button class="ch-main dis">مقفول — اخلص ' + esc(NODES[i - 1].t) + ' الأول</button>') +
      '</div></div>';
    var w = document.createElement('div'); w.id = 'chSheet'; w.innerHTML = h; document.body.appendChild(w);
  }

  /* ===== المشغّل ===== */
  var G = null, timer = null;

  function start(i) {
    var s = st(), si = s.sub || 0, x = NODES[i];
    var bank = shuffle(pool(si));
    if (!bank.length) { toast('المادة دي ملهاش أسئلة لسه'); return; }
    G = { i: i, mode: x.m, name: x.t, bank: bank, n: 0, ok: 0, over: false, si: si };
    if (x.m === 'sprint') { G.total = 12; G.limit = (i === 4 ? 30 : 90); G.t = G.limit; }
    else if (x.m === 'million') { G.total = 5; G.prize = [100, 300, 700, 1500, 3000]; }
    else if (x.m === 'memory') { G.pairs = bank.slice(0, 6); G.total = G.pairs.length; buildMemory(); }
    else if (x.m === 'order') { G.total = 6; G.limit = 120; G.t = 120; }
    if (G.mode === 'sprint' || G.mode === 'order') tick();
    render();
  }
  function tick() {
    if (timer) clearInterval(timer);
    timer = setInterval(function () {
      if (!G || G.over) { clearInterval(timer); return; }
      G.t--; var e = document.getElementById('chT'); if (e) e.textContent = ad(G.t) + ' ث';
      if (G.t <= 0) { clearInterval(timer); end(); }
    }, 1000);
  }

  function buildMemory() {
    var cards = [];
    G.pairs.forEach(function (p, k) { cards.push({ k: k, side: 0, t: p.q }); cards.push({ k: k, side: 1, t: p.ok }); });
    G.cards = shuffle(cards); G.open = []; G.matched = {};
  }

  function head() {
    var sub = (S[G.si] && (S[G.si].ar || S[G.si].n)) || '';
    return '<div class="ch-top"><button class="ch-ico" onclick="YN.chQuit()">' + ic(I.close, 20) + '</button>' +
      '<b class="ch-ttl">' + esc(G.name) + '</b>' +
      (G.limit ? '<span class="ch-timer" id="chT">' + ad(G.t) + ' ث</span>' : '<span class="ch-timer">' + ad(G.ok) + ' صح</span>') + '</div>' +
      '<div class="ch-prog"><i style="width:' + Math.round(G.n / Math.max(1, G.total) * 100) + '%"></i></div>' +
      '<div class="ch-subname">' + esc(sub) + '</div>';
  }

  function render() {
    if (!G) return board();
    var h = '<div class="ch-wrap">' + head();
    if (G.mode === 'memory') return renderMemory(h);
    if (G.over) return renderEnd(h);
    var p = G.bank[G.n % G.bank.length];
    if (G.mode === 'order') return renderOrder(h, p);
    h += '<div class="ch-card"><small class="ch-k">سؤال ' + (G.n + 1) + ' من ' + G.total + '</small>' +
      '<b class="ch-q" dir="auto">' + esc(p.q) + '</b></div><div class="ch-opts">';
    shuffle(p.opts).forEach(function (o) {
      h += '<button class="ch-opt" dir="auto" onclick="YN.chAns(this,' + (o === p.ok) + ')">' + esc(o) + '</button>';
    });
    h += '</div>';
    if (G.mode === 'million') h += '<div class="ch-prize">الجائزة الحالية: ' + (G.prize[Math.min(G.n, G.prize.length - 1)]) + ' عملة</div>';
    APP.innerHTML = h;
  }

  function renderOrder(h, p) {
    if (!G.seq) {
      var items = [];
      if (p.opts && p.opts.length > 2) items = p.opts.slice(0, Math.min(4, p.opts.length));
      else items = [p.ok];
      G.seq = shuffle(items); G.picked = [];
    }
    h += '<div class="ch-card"><small class="ch-k">رتب الخطوات الصح</small><b class="ch-q" dir="auto">' + esc(p.q) + '</b></div>';
    h += '<div class="ch-seq">' + G.seq.map(function (o, k) {
      var at = G.picked.indexOf(o);
      return '<button class="ch-opt' + (at >= 0 ? ' on' : '') + '" dir="auto" onclick="YN.chPickSeq(' + k + ')"><span class="ch-num">' + (at >= 0 ? at + 1 : '') + '</span>' + esc(o) + '</button>';
    }).join('') + '</div>';
    h += '<button class="ch-main' + (G.picked.length === G.seq.length ? '' : ' dis') + '" onclick="YN.chSeqOk()">تحقق</button>';
    APP.innerHTML = h;
  }

  function renderMemory(h) {
    h += '<div class="ch-card"><small class="ch-k">وصّل السؤال بالإجابة</small><b class="ch-q">لاقي الأزواج — ' + Object.keys(G.matched).length + ' / ' + G.pairs.length + '</b></div>';
    h += '<div class="ch-mem">' + G.cards.map(function (c, k) {
      var shown = G.open.indexOf(k) >= 0 || G.matched[c.k];
      return '<button class="ch-mc' + (shown ? ' on' : '') + (G.matched[c.k] ? ' done' : '') + '" onclick="YN.chFlip(' + k + ')">' + (shown ? '<span dir="auto">' + esc(c.t) + '</span>' : '؟') + '</button>';
    }).join('') + '</div>';
    APP.innerHTML = h;
  }

  function renderEnd(h) {
    var stars = G.ok >= 3 ? 3 : (G.ok >= 2 ? 2 : (G.ok >= 1 ? 1 : 0));
    h += '<div class="ch-end"><div class="ch-end-e">' + (stars ? '🎉' : '💪') + '</div>' +
      '<b class="ch-end-t">' + (stars ? 'تمام!' : 'قربت') + '</b>' +
      '<p class="ch-end-d">جبت ' + G.ok + ' صح من ' + G.total + ' · كسبت ' + (G.won || 0) + ' عملة</p>' +
      '<div class="ch-stars">' + [1, 2, 3].map(function (k) { return '<span class="' + (k <= stars ? 'on' : '') + '">★</span>'; }).join('') + '</div>' +
      '<button class="ch-main" onclick="YN.chStart(' + G.i + ')">جرّب تاني</button>' +
      '<button class="ch-gh" onclick="YN.challenges()">ارجع للمسار</button></div>';
    APP.innerHTML = h;
  }

  function end() {
    if (!G || G.over) return;
    G.over = true;
    var stars = G.ok >= 3 ? 3 : (G.ok >= 2 ? 2 : (G.ok >= 1 ? 1 : 0));
    G.won = G.mode === 'million' ? (G.ok ? G.prize[Math.min(G.ok - 1, 4)] : 0) : G.ok * 10;
    var s = st();
    s.coins = (s.coins || 0) + G.won;
    if (stars > (s.done[G.i] || 0)) s.done[G.i] = stars;
    var tot = 0; Object.keys(s.done).forEach(function (k) { tot += s.done[k]; });
    s.level = 1 + Math.floor(tot / 3);
    save(s);
    if (timer) clearInterval(timer);
    render();
  }

  /* ===== أكشنز ===== */
  function ans(el, ok) {
    if (!G || G.over) return;
    el.classList.add(ok ? 'right' : 'wrong');
    if (ok) { G.ok++; }
    else { Array.prototype.forEach.call(document.querySelectorAll('.ch-opt'), function (b) { if (b.textContent === G.bank[G.n % G.bank.length].ok) b.classList.add('right'); }); }
    G.n++;
    setTimeout(function () {
      if (!G) return;
      if (G.n >= G.total) end(); else render();
    }, ok ? 320 : 900);
  }
  function flip(k) {
    if (!G || G.open.indexOf(k) >= 0 || G.matched[G.cards[k].k]) return;
    G.open.push(k); render();
    if (G.open.length === 2) {
      var a = G.cards[G.open[0]], b = G.cards[G.open[1]];
      if (a.k === b.k && a.side !== b.side) {
        G.matched[a.k] = 1; G.ok++; G.open = []; G.n = Object.keys(G.matched).length;
        setTimeout(function () { if (G && Object.keys(G.matched).length === G.pairs.length) { G.total = G.pairs.length; end(); } else render(); }, 320);
      } else {
        setTimeout(function () { if (G) { G.open = []; render(); } }, 750);
      }
    }
  }
  function pickSeq(k) {
    if (!G) return;
    var o = G.seq[k], at = G.picked.indexOf(o);
    if (at >= 0) G.picked.splice(at, 1); else G.picked.push(o);
    render();
  }
  function seqOk() {
    if (!G || G.picked.length !== G.seq.length) return;
    var ok = G.picked.every(function (o, k) { return o === G.seq[k]; });
    if (ok) { G.ok++; toast('صح'); } else toast('الترتيب مش مظبوط');
    G.n++; G.seq = null; G.picked = [];
    if (G.n >= G.total) end(); else render();
  }
  function quit() { if (timer) clearInterval(timer); G = null; board(); }
  function close(e) { var s = document.getElementById('chSheet'); if (s) s.remove(); }

  function sub(i) { var s = st(); s.sub = i; save(s); G = null; board(); }

  window.YN = window.YN || {};
  YN.challenges = function () { G = null; board(); };
  YN.chPick = pick; YN.chSub = sub; YN.chOpen = sheet; YN.chStart = function (i) { close(); start(i); };
  YN.chAns = ans; YN.chFlip = flip; YN.chPickSeq = pickSeq; YN.chSeqOk = seqOk; YN.chQuit = quit; YN.chClose = close;
})();
