/* يلا نذاكر — كارت الدرس: البنية والمقاسات من محرك ذاكرلي، الألوان والحس بتاعنا */
(function () {
  'use strict';
  var APP = document.getElementById('app'), NAV = document.getElementById('nav');
  var LANG = 'ar';
  var C = null;
  var ICONS = {
    back: '<path d="M9 5l7 7-7 7"/>', more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
    cam: '<path d="M4 8.5h3l1.5-2h7L17 8.5h3v11H4z"/><circle cx="12" cy="13.5" r="3.4"/>',
    mic: '<rect x="9" y="3" width="6" height="10" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
    send: '<path d="M4 12l16-8-6 8 6 8z"/>', check: '<path d="M4.5 12.5l5 5L20 6.5"/>',
    star: '<path d="M12 2.8l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.7l-5.9 3.1 1.2-6.5L2.5 9.7l6.6-.9z"/>',
    flag: '<path d="M6 21V3.5h12l-2.2 4.6L18 12.7H6"/>', chev: '<path d="M15 5l-7 7 7 7"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>', book: '<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M12 3.5v17"/>',
    trash: '<path d="M4 6.5h16M9 6.5V4h6v2.5M6.5 6.5 7.5 21h9l1-14.5"/>', share: '<path d="M12 16V4M7.5 8.5 12 4l4.5 4.5"/><path d="M5 14v5.5h14V14"/>',
    move: '<path d="M4 9.5V6a2 2 0 0 1 2-2h3.5l2 2H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/>'
  };
  function ic(n, s) { s = s || 18; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[n] || '') + '</svg>'; }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function T(k, v) {
    var d = (window.STR || {})[LANG] || {}, s = d[k] || ((window.STR || {}).ar || {})[k] || k;
    if (v) Object.keys(v).forEach(function (x) { s = s.split('{' + x + '}').join(v[x]); });
    return s;
  }
  function toast(m) { if (window.YN && YN.toast) return YN.toast(m); var t = document.getElementById('toast'); if (t) { t.textContent = m; t.className = 'toast on'; setTimeout(function () { t.className = 'toast'; }, 2400); } }
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }

  /* ===== رصيد اليوم ===== */
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function quota() { var q = JS('v2_quota', null); if (!q || q.d !== today()) { q = { d: today(), used: 0 }; LS('v2_quota', JSON.stringify(q)); } return q; }
  function left() { return Math.max(0, 3 - quota().used); }
  function charge() { var q = quota(); if (q.used >= 3) { toast(T('card.quota')); return false; } q.used++; LS('v2_quota', JSON.stringify(q)); return true; }

  /* ===== بيانات الدرس ===== */
  function LD(i, j, k) {
    var s = (window.S || [])[i] || {}, u = (s.u || [])[j] || {}, l = (u.l || [])[k] || ['', '', []];
    return { subj: s.ar || s.n || '', unit: u.n || '', title: l[0] || '', html: l[1] || '', qs: (l[2] || []).filter(function (q) { return q && q.length >= 2; }) };
  }
  function paras(html) {
    var d = document.createElement('div');
    d.innerHTML = String(html || '').replace(/<br\s*\/?>/gi, '\n\n');
    return d.textContent.split(/\n{2,}/).map(function (x) { return x.replace(/\s+/g, ' ').trim(); }).filter(function (x) { return x.length > 2; });
  }
  function steps(ps) {
    var out = [];
    ps.forEach(function (p) {
      if (/=|\+|\-|×|÷|⇒|→/.test(p) && p.length < 160) out.push(p);
      else if (/^(law|قانون|الحل|خطوة|Step)/i.test(p)) out.push(p);
    });
    if (!out.length) out = ps.filter(function (p) { return p.length < 150; });
    return out.slice(0, 6);
  }
  function words(t) { return String(t || '').toLowerCase().replace(/[^\w\u0600-\u06FF\s]/g, ' ').split(/\s+/).filter(function (w) { return w.length > 3; }); }
  function keywords(d) { var w = words(d.title + ' ' + paras(d.html).join(' ')); var u = []; w.forEach(function (x) { if (u.indexOf(x) < 0) u.push(x); }); return u; }
  function overlap(text, keys) { var t = String(text || '').toLowerCase(), n = 0; keys.forEach(function (k) { if (t.indexOf(k) >= 0) n++; }); return n; }

  function marks(d, key) {
    var fl = JS('v2_cardflags', {})[key] || {};
    var items = [['got', 'card.mark.gotit', 'check'], ['unclear', 'card.mark.confused', 'flag'], ['imp', 'card.mark.important', 'star']];
    return '<div class="tc-marks"><div class="tc-marks-q">' + T('card.marks.q') + '</div><div class="tc-markrow">' +
      items.map(function (f) {
        var on = fl[f[0]] === 1;
        return '<button class="tc-mark' + (on ? ' is-on' : '') + '" data-flag="' + f[0] + '" data-key="' + key + '">' + ic(f[2], 14) + '<span>' + T(f[1]) + '</span></button>';
      }).join('') + '</div></div>';
  }

  /* ===== الهيدر + الحاوية ===== */
  function head(d, sub) {
    return '<div class="tc-hdr"><button class="tc-ico" data-act="back">' + ic('back', 17) + '</button><i class="tc-hdrbar"></i>' +
      '<div class="tc-path"><b dir="auto">' + esc(d.subj) + '</b> <span class="tc-sep">›</span> <span dir="auto">' + esc(sub || d.title) + '</span></div>' +
      '<button class="tc-ico" data-act="more">' + ic('more', 17) + '</button></div>';
  }
  function shell(inner, d) {
    APP.innerHTML = '<div class="tc-page">' + head(d) + '<div class="tc-wrap">' + inner + '</div></div>';
    if (NAV) NAV.style.display = 'none';
    window.scrollTo(0, 0);
  }
  function $(s, r) { return (r || document).querySelector(s); }

  /* ===== الكارت الأساسي (شرح) ===== */
  function open(i, j, k) {
    var d = LD(i, j, k);
    C = { i: i, j: j, k: k, d: d, mode: 'explain', q: 'اشرحلي ' + d.title, part: 0, quiz: null };
    renderCard();
  }
  function renderCard() {
    var d = C.d, ps = paras(d.html), st = steps(ps), key = C.i + '|' + C.j + '|' + C.k;
    var idea = ps.slice(0, 3);
    var h = '<article class="tc-card">';
    h += '<div class="tc-qrow"><span class="tc-qmark">' + T('card.q') + '</span><div class="tc-qbody"><div class="tc-qtext" dir="auto">' + esc(C.q) + '</div></div></div>';
    h += '<div class="tc-stamprow"><span class="tc-tag">شرح</span><span class="tc-pg">' + esc(d.unit) + '</span>' +
      '<span class="tc-guess">' + T('card.guess') + '</span><span class="tc-dot">·</span><button class="tc-lnk" data-act="change">' + T('card.change') + '</button></div>';
    h += '<h1 class="tc-card-title" dir="auto">' + esc(d.title) + '</h1>';
    if (st.length) h += paperBlock(st, 0);
    h += '<div class="tc-idea"><button class="tc-idea-h" data-act="idea">' + T('card.idea') + '<span class="tc-cv">' + ic('chev', 14) + '</span></button><div class="tc-idea-b">' +
      idea.map(function (x) { return '<p dir="auto">' + esc(x) + '</p>'; }).join('') + '</div></div>';
    h += '<div class="tc-exam"><b>' + T('card.examtip') + ':</b> اكتب القانون الأول، وبعده التعويض بالوحدات — الخطوات المرقّمة هي اللي بتاخد الدرجة.</div>';
    h += marks(d, key);
    h += '</article>';
    h += composer();
    shell(h, d);
    wire();
  }
  function plSteps(n) {
    if (n === 1) return T('card.paper.step1');
    if (n === 2) return T('card.paper.step2');
    if (n <= 10) return T('card.paper.steps', { n: n });
    return T('card.paper.stepsMany', { n: n });
  }
  function plPoints(n) {
    if (n === 1) return T('card.paper.point1', { n: n });
    if (n === 2) return T('card.paper.point2', { n: n });
    if (n <= 10) return T('card.paper.points', { n: n });
    return T('card.paper.pointsMany', { n: n });
  }
  /* الخطوة = نص + ناتج (اللي بعد آخر = أو ⇒) */
  function stepParts(s) {
    var t = String(s || '').replace(/\s+/g, ' ').trim(), r = '';
    var m = t.match(/^(.*?)\s*(?:⇒|→|=>|=)\s*([^=⇒→]{1,48})$/);
    if (m && m[1].trim().length > 2) { t = m[1].trim(); r = m[2].trim(); }
    return { t: t, r: r };
  }
  function paperBlock(st, points) {
    var parts = st.map(stepParts);
    var hasR = parts.some(function (p) { return p.r; });
    var chip = points ? plPoints(points) : plSteps(st.length);
    var h = '<div class="tc-paper"><div class="tc-paper-head"><span class="tc-paper-chip">' + chip + '</span><span class="tc-paper-lbl">' + T('card.paper') + '</span></div>' +
      '<div class="tc-steps' + (hasR ? ' has-r' : '') + '">';
    if (parts.length > 1) {
      h += '<div class="tc-steps-hd"><span>' + T('card.steps.num') + '</span><span>' + T('card.steps.what') + '</span>' + (hasR ? '<span>' + T('card.steps.res') + '</span>' : '') + '</div>';
    }
    parts.forEach(function (p, n) {
      h += '<div class="tc-step"><span class="tc-stepn">' + (n + 1) + '</span><span class="tc-stept" dir="auto">' + esc(p.t) + '</span>' +
        (hasR ? '<span class="tc-stepr" dir="auto">' + (p.r ? esc(p.r) : '—') + '</span>' : '') + '</div>';
    });
    h += '</div></div>';
    return h;
  }

  /* ===== شريط السؤال (٦ أشكال) ===== */
  var MODES = [
    ['explain', 'اشرح', 0],
    ['summarize', 'لخّص', 1],
    ['quiz', 'امتحني', 1],
    ['solve', 'حل مسألة', 0],
    ['check', 'صحح إجابتي', 0],
    ['model', 'الإجابة النموذجية', 0]
  ];
  function composer() {
    var chips = MODES.map(function (m) {
      return '<button class="tc-chip' + (C.mode === m[0] ? ' is-selected' : '') + '" data-mode="' + m[0] + '">' + m[1] + (m[2] ? '<i class="tc-cost">-' + m[2] + '</i>' : '') + '</button>';
    }).join('');
    var lbl = C.mode === 'check' ? 'صحح' : (C.mode === 'model' ? 'هات الإجابة' : 'اسأل');
    return '<div class="tc-composer"><div class="tc-chips">' + chips + '</div>' +
      '<div class="tc-askbar">' +
      '<button class="tc-send" data-act="send">' + esc(lbl) + (C.mode === 'summarize' || C.mode === 'quiz' ? ' -1' : '') + '</button>' +
      '<input id="tcAsk" dir="auto" placeholder="' + esc('اسأل عن الكارت · ' + left() + ' متبقي') + '">' +
      '<button class="tc-askico" data-act="voice" title="صوت">' + ic('mic', 18) + '</button>' +
      '<button class="tc-askico" data-act="photo" title="صورة">' + ic('cam', 18) + '</button></div></div>';
  }

  /* ===== الأحداث ===== */
  function wire() {
    var page = $('.tc-page'); if (!page) return;
    page.addEventListener('click', function (e) {
      var t = e.target.closest('[data-act],[data-mode],[data-flag]'); if (!t) return;
      if (t.dataset.flag) return setFlag(t.dataset.key, t.dataset.flag, t);
      if (t.dataset.mode) { C.mode = t.dataset.mode; renderCard(); return; }
      var a = t.dataset.act;
      if (a === 'back') { if (window.YN) YN.lesson(C.i, C.j, C.k, 'الكارت'); }
      else if (a === 'more') sheet();
      else if (a === 'idea') { var b = $('.tc-idea-b'); if (b) b.classList.toggle('is-open'); }
      else if (a === 'change') toast('غيّر الدرس من القائمة');
      else if (a === 'photo') toast('التصوير هيشتغل من الكاميرا على الموبايل');
      else if (a === 'voice') toast('الصوت هيشتغل على الموبايل');
      else if (a === 'send') send();
      else if (a === 'writeit') writeit();
      else if (a === 'wcheck') checkSubmit();
      else if (a === 'wcancel') renderCard();
      else if (a === 'reveal') reveal(t);
      else if (a === 'qanswer') qanswer(t);
      else if (a === 'qnext') qnext();
      else if (a === 'miss') { var r = t.parentNode; r.classList.toggle('is-open'); }
      else if (a === 'unitpick') { toast('الوحدة اتغيّرت'); renderCard(); }
      else if (a === 'tryagain') renderCard();
    });
  }
  function setFlag(key, f, el) {
    var all = JS('v2_cardflags', {}); all[key] = all[key] || {};
    all[key][f] = all[key][f] ? 0 : 1; LS('v2_cardflags', JSON.stringify(all));
    el.classList.toggle('is-on', !!all[key][f]);
  }
  function send() {
    var inp = $('#tcAsk'), val = (inp && inp.value || '').trim();
    var keys = keywords(C.d);
    if (val.length > 6 && overlap(val, keys) === 0 && C.mode !== 'check' && C.mode !== 'quiz') { return offSyllabus(val); }
    var m = C.mode;
    if (m === 'explain') { C.q = val || C.q; return renderCard(); }
    if (m === 'summarize') { if (!charge()) return; return summarize(); }
    if (m === 'solve') { return solve(); }
    if (m === 'model') { return model(); }
    if (m === 'check') { return checkForm(val); }
    if (m === 'quiz') { if (!charge()) return; return quizStart(); }
  }

  /* ===== برا المنهج (بدون خصم) ===== */
  function offSyllabus(val) {
    var d = C.d, s = (window.S || [])[C.i] || {}, units = (s.u || []).map(function (u, ui) {
      return '<button class="tc-unit" data-act="unitpick">' + esc(u.n) + '</button>';
    }).join('');
    var h = '<article class="tc-card">';
    h += '<div class="tc-qrow"><span class="tc-qmark">' + T('card.q') + '</span><div class="tc-qbody"><div class="tc-qtext" dir="auto">' + esc(val) + '</div></div></div>';
    h += '<div class="tc-stamprow"><span class="tc-tag is-warn">' + T('card.offsyllabus') + '</span></div>';
    h += '<div class="tc-note">' + T('card.offsyllabus') + ' — السؤال ده مش من الوحدات اللي مختارها، فمفيش حل ومفيش خصم من رصيدك.</div>';
    h += '<div class="tc-unitwrap"><div class="tc-unitlbl">' + T('card.unit', { n: '' }).trim() + ' الصح:</div>' + units + '</div>';
    h += '<button class="tc-ghost" data-act="tryagain">' + T('card.check.retry') + '</button></article>';
    shell(h, d); wire();
  }

  /* ===== لخّص (-1) ===== */
  function summarize() {
    var d = C.d, ps = paras(d.html);
    var pts = ps.map(function (p) { return p.split(/(?<=[.!؟])\s/)[0]; }).filter(Boolean).slice(0, 5);
    var h = '<article class="tc-card">';
    h += '<div class="tc-qrow"><span class="tc-qmark">' + T('card.q') + '</span><div class="tc-qbody"><div class="tc-qtext" dir="auto">' + esc('لخّصلي ' + d.title) + '</div></div></div>';
    h += '<div class="tc-stamprow"><span class="tc-tag">تلخيص</span><span class="tc-pg">' + esc(d.unit) + '</span></div>';
    h += '<h1 class="tc-card-title" dir="auto">' + esc(d.title) + '</h1>';
    h += '<div class="tc-paper"><div class="tc-paper-head"><span class="tc-paper-chip">' + pts.length + ' نقاط</span><span class="tc-paper-lbl">الملخص</span></div><ul class="tc-sum">' +
      pts.map(function (p) { return '<li dir="auto">' + esc(p) + '</li>'; }).join('') + '</ul></div>';
    h += marks(d, C.i + '|' + C.j + '|' + C.k);
    h += '</article>' + composer();
    shell(h, d); wire();
  }

  /* ===== حل مسألة / على الورق ===== */
  function solve() {
    var d = C.d, ps = paras(d.html), st = steps(ps), q = (d.qs[0] || [])[0] || ('حل ' + d.title);
    var h = '<article class="tc-card">';
    h += '<div class="tc-qrow"><span class="tc-qmark">' + T('card.q') + '</span><div class="tc-qbody"><div class="tc-qtext" dir="auto">' + esc(q) + '</div></div></div>';
    h += '<div class="tc-stamprow"><span class="tc-tag">مسألة</span><span class="tc-pg">' + esc(d.unit) + '</span></div>';
    h += '<h1 class="tc-card-title" dir="auto">' + esc(d.title) + '</h1>';
    h += paperBlock(st, 0);
    h += '<div class="tc-idea"><button class="tc-idea-h" data-act="idea">' + T('card.idea') + '<span class="tc-cv">' + ic('chev', 14) + '</span></button><div class="tc-idea-b">' +
      ps.slice(0, 2).map(function (x) { return '<p dir="auto">' + esc(x) + '</p>'; }).join('') + '</div></div>';
    h += '<div class="tc-exam"><b>' + T('card.examtip') + ':</b> رقّم الخطوات واكتب الوحدة جنب كل ناتج.</div>';
    h += marks(d, C.i + '|' + C.j + '|' + C.k);
    h += '</article>' + composer();
    shell(h, d); wire();
  }

  /* ===== الإجابة النموذجية + اكتبها بنفسك (مجاناً) ===== */
  function model() {
    var d = C.d, ps = paras(d.html);
    var ans = ps.slice(0, 3).join(' ');
    C.modelText = ans;
    var h = '<article class="tc-card">';
    h += '<div class="tc-qrow"><span class="tc-qmark">' + T('card.q') + '</span><div class="tc-qbody"><div class="tc-qtext" dir="auto">' + esc((d.qs[0] || [])[0] || ('الإجابة النموذجية: ' + d.title)) + '</div></div></div>';
    h += '<div class="tc-stamprow"><span class="tc-tag">نموذجية</span><span class="tc-pg">' + esc(d.unit) + '</span></div>';
    h += '<div class="tc-paper"><div class="tc-paper-head"><span class="tc-paper-chip">' + plPoints(1) + '</span><span class="tc-paper-lbl">' + T('card.paper') + '</span></div>' +
      '<p class="tc-paper-body" dir="auto">' + esc(ans) + '</p>' +
      '<button class="tc-writeit" data-act="writeit">' + T('card.writeit') + '<i class="tc-free">free</i></button></div>';
    h += marks(d, C.i + '|' + C.j + '|' + C.k);
    h += '</article>' + composer();
    shell(h, d); wire();
  }

  function writeit() {
    var d = C.d;
    var h = '<article class="tc-card">';
    h += '<div class="tc-qrow"><span class="tc-qmark">' + T('card.q') + '</span><div class="tc-qbody"><div class="tc-qtext" dir="auto">' + esc((d.qs[0] || [])[0] || d.title) + '</div></div></div>';
    h += '<div class="tc-paper"><div class="tc-paper-head"><span class="tc-paper-chip">' + plPoints(1) + '</span><span class="tc-paper-lbl">' + T('card.paper') + '</span></div>' +
      '<div class="tc-paper-hidden">' + T('card.writeit.hidden') + '</div>' +
      '<label class="tc-anslbl">' + T('card.answer.label') + '</label>' +
      '<textarea id="tcW" class="tc-ansin" dir="auto" placeholder="' + esc(T('card.answer.ph')) + '"></textarea>' +
      '<div class="tc-ansrow"><button class="tc-primary" id="tcWgo" data-act="wcheck" disabled>' + T('card.answer.send') + ' <i>-1</i></button>' +
      '<button class="tc-ghost" data-act="wcancel">' + T('card.answer.cancel') + '</button></div></div>';
    h += '</article>';
    shell(h, d); wire();
    var ta = $('#tcW'), go = $('#tcWgo');
    if (ta && go) ta.addEventListener('input', function () { go.disabled = ta.value.trim().length < 12; });
  }

  function correction(val, ref) {
    var d = C.d, keys = keywords(d), uniq = keys.slice(0, 14);
    var low = String(val).toLowerCase();
    var got = uniq.filter(function (w) { return low.indexOf(w) >= 0; });
    var miss = uniq.filter(function (w) { return low.indexOf(w) < 0; }).slice(0, 4);
    var total = 3, score = Math.max(0, Math.min(total, Math.round(got.length / Math.max(1, uniq.length) * total * 2)));
    var reason = miss.length ? ('ناقصك: ' + miss.slice(0, 2).join('، ') + ' — ده اللي بياخد النقط.') : 'الإجابة ماشية في السكة الصح.';
    var h = '<article class="tc-card">';
    h += '<div class="tc-qrow"><span class="tc-qmark">' + T('card.q') + '</span><div class="tc-qbody"><div class="tc-qtext" dir="auto">' + esc(ref) + '</div>' +
      '<div class="tc-q-a" dir="auto">' + T('card.answer.mine') + ' ' + esc(String(val).slice(0, 220)) + '</div></div></div>';
    h += '<div class="tc-stamprow"><span class="tc-tag">تصحيح</span><span class="tc-pg">' + esc(d.unit) + '</span></div>';
    h += '<div class="tc-echo">' + T('card.check.read.q', { text: esc(String(val).slice(0, 120)) }) + ' <button class="tc-lnk" data-act="wcancel">' + T('card.echo.edit') + '</button></div>';
    h += '<div class="tc-score"><div class="tc-scoretxt"><b>' + T('card.check.estimate', { n: score, m: total }) + '</b><span dir="auto">' + esc(reason) + '</span></div>' +
      '<svg class="tc-stamp" viewBox="0 0 92 92" direction="ltr" style="direction:ltr" aria-hidden="true"><circle cx="46" cy="46" r="41"/><text x="46" y="43" text-anchor="middle">' + score + ' / ' + total + '</text><text x="46" y="62" text-anchor="middle" class="tc-stampsub">estimate</text></svg></div>';
    h += '<div class="tc-notoff">' + T('card.check.notofficial') + '</div>';
    if (miss.length) h += '<div class="tc-misslbl">' + T('card.check.miss') + '</div>' + miss.map(function (m) {
      return '<div class="tc-miss"><button class="tc-missrow" data-act="miss">' + ic('x', 14) + '<span dir="auto">' + esc(m) + '</span><i class="tc-chev">' + ic('chev', 13) + '</i></button>' +
        '<div class="tc-missbody" dir="auto">' + esc(d.title) + ' — ' + esc(m) + ' لازم يتكتب في الإجابة.</div></div>';
    }).join('');
    if (got.length) h += '<div class="tc-gotlbl">' + T('card.check.got') + '</div><div class="tc-gotrows">' + got.slice(0, 5).map(function (g) {
      return '<span class="tc-gotrow">' + ic('check', 13) + '<span dir="auto">' + esc(g) + '</span></span>';
    }).join('') + '</div>';
    h += '<div class="tc-paper tc-rewrite"><div class="tc-paper-head"><span class="tc-paper-chip">' + T('card.check.rewrite') + '</span><span class="tc-paper-lbl">' + T('card.paper') + '</span></div>' +
      '<div class="tc-paper-body" dir="auto">' + (steps(paras(d.html)).length > 1 ? '<div class="tc-steps">' + steps(paras(d.html)).map(function (x, n) { var q = stepParts(x); return '<div class="tc-step"><span class="tc-stepn">' + (n + 1) + '</span><span class="tc-stept" dir="auto">' + esc(q.t) + '</span>' + (q.r ? '<span class="tc-stepr" dir="auto">' + esc(q.r) + '</span>' : '') + '</div>'; }).join('') + '</div>' : esc((C.modelText || paras(d.html).slice(0, 2).join(' ')))) + '</div></div>';
    h += '<div class="tc-norub">' + T('card.check.norubric') + '</div>';
    h += '<div class="tc-exam"><b>' + T('card.examtip') + ':</b> اكتب القانون، بعدين التعويض بالوحدات، وبعدين الناتج بالوحدة.</div>';
    h += marks(d, C.i + '|' + C.j + '|' + C.k);
    h += '</article>' + composer();
    shell(h, d); wire();
  }

  /* ===== تصحيح إجابة (مجاني) ===== */
  function checkForm(qv) {
    var d = C.d;
    var q = qv || (d.qs[0] || [])[0] || d.title;
    var h = '<article class="tc-card">';
    h += '<div class="tc-stamprow"><span class="tc-tag">تصحيح</span></div>';
    h += '<label class="tc-anslbl">السؤال</label><textarea id="tcQ" class="tc-ansin" style="min-height:64px" dir="auto">' + esc(q) + '</textarea>';
    h += '<label class="tc-anslbl">' + T('card.answer.label') + '</label><textarea id="tcA" class="tc-ansin" dir="auto" placeholder="' + esc(T('card.answer.ph')) + '"></textarea>';
    h += '<div class="tc-ansrow"><button class="tc-ghost" data-act="photo">' + ic('cam', 15) + ' صوّر إجابتك</button>' +
      '<button class="tc-primary" data-act="wcheck">' + T('card.answer.send') + '</button></div>';
    h += '</article>';
    shell(h, d); wire();
  }
  function checkSubmit() {
    var a = $('#tcA') || $('#tcW'), q = $('#tcQ');
    var val = (a && a.value || '').trim();
    if (val.length < 12) { toast('اكتب إجابتك الأول'); return; }
    if (!$('#tcQ') && !charge()) return; /* التصحيح من «اكتبها بنفسك» بـ -1، والتصحيح العادي مجاني */
    correction(val, (q && q.value || '').trim() || (C.d.qs[0] || [])[0] || C.d.title);
  }

  /* ===== اختبرني ===== */
  function quizStart() {
    var d = C.d, qs = d.qs.slice(0, 4);
    if (!qs.length) { toast('مفيش أسئلة على الدرس ده'); return renderCard(); }
    C.quiz = { list: qs, n: 0, right: 0, shown: {}, answered: {} };
    renderQuiz();
  }

  /* ===== اختبرني: عرض السؤال ===== */
  function renderQuiz() {
    var d = C.d, z = C.quiz, q = z.list[z.n];
    var correct = q[1] || '', opts = q.slice(1).slice();
    if (!C.quiz.order || !C.quiz.order[z.n]) { C.quiz.order = C.quiz.order || {}; C.quiz.order[z.n] = opts.map(function (_, i) { return i; }).sort(function () { return Math.random() - .5; }); }
    opts = C.quiz.order[z.n].map(function (i) { return opts[i]; });
    if (opts.length < 2) return quizFree(q);
    var h = '<article class="tc-card">';
    h += '<div class="tc-quizhead"><span class="tc-quizscore">' + T('card.quiz.score', { n: z.right, m: z.n }) + '</span><span class="tc-quizunit">' + T('card.quiz.unit', { unit: d.unit }) + '</span></div>';
    h += '<div class="tc-qrow"><span class="tc-qmark">' + T('card.q') + '</span><div class="tc-qbody"><div class="tc-qtext" dir="auto">' + esc(q[0]) + '</div></div></div>';
    h += '<div class="tc-opts" data-correct="' + esc(correct) + '">';
    opts.forEach(function (o, oi) {
      h += '<button class="tc-opt" data-act="qanswer" data-val="' + esc(o) + '"><i class="tc-letter">' + 'ABCD'[oi] + '</i><span dir="auto">' + esc(o) + '</span></button>';
    });
    h += '</div><div id="tcFb"></div>';
    h += '<div class="tc-quizrow"><button class="tc-ghost" data-act="reveal">' + T('card.quiz.show') + ' <i class="tc-free">free</i></button>' +
      '<button class="tc-primary" data-act="qanswer" data-val="__first">' + T('card.quiz.answer') + ' <i>-1</i></button></div>';
    h += marks(d, C.i + '|' + C.j + '|' + C.k);
    h += '</article>';
    shell(h, d); wire();
  }
  function quizFree(q) {
    var d = C.d;
    var h = '<article class="tc-card">';
    h += '<div class="tc-quizhead"><span class="tc-quizscore">' + T('card.quiz.score', { n: C.quiz.right, m: C.quiz.n }) + '</span><span class="tc-quizunit">' + T('card.quiz.unit', { unit: d.unit }) + '</span></div>';
    h += '<div class="tc-qrow"><span class="tc-qmark">' + T('card.q') + '</span><div class="tc-qbody"><div class="tc-qtext" dir="auto">' + esc(q[0]) + '</div></div></div>';
    h += '<label class="tc-anslbl">' + T('card.reveal.result') + '</label><input id="tcNum" class="tc-ansin" style="min-height:48px" dir="auto" placeholder="' + esc(T('card.answer.ph')) + '">';
    h += '<div class="tc-quizrow"><button class="tc-ghost" data-act="reveal">' + T('card.quiz.show') + ' <i class="tc-free">free</i></button>' +
      '<button class="tc-primary" data-act="qanswer" data-val="__free">' + T('card.quiz.verify') + ' <i>-1</i></button></div><div id="tcFb"></div>';
    h += marks(d, C.i + '|' + C.j + '|' + C.k) + '</article>';
    shell(h, d); wire();
  }
  function quizNextBtn() {
    var z = C.quiz, last = z.n >= z.list.length - 1;
    return '<button class="tc-primary" data-act="qnext" style="margin-top:12px;width:100%">' + (last ? 'خلص' : 'السؤال اللي بعده') + '</button>';
  }
  function reveal(el) {
    var card = el.closest('.tc-card'), opts = card.querySelectorAll('.tc-opt');
    var correct = card.querySelector('.tc-opts').dataset.correct;
    opts.forEach(function (o) { if (o.dataset.val === correct) o.classList.add('is-right'); });
    var fb = document.getElementById('tcFb');
    if (fb) fb.innerHTML = '<div class="tc-fb is-ok"><b>' + T('card.quiz.right') + '</b><p dir="auto">الصح: ' + esc(correct) + '</p><p class="tc-earn">' + T('card.quiz.points') + ': ' + esc(correct) + '</p></div>' + quizNextBtn();
  }
  function qanswer(el) {
    var card = el.closest('.tc-card'), fb = document.getElementById('tcFb');
    var val = el.dataset.val;
    if (val === '__first') { toast('اختار إجابة الأول'); return; }
    if (!charge()) return;
    var correct = card.querySelector('.tc-opts') ? card.querySelector('.tc-opts').dataset.correct : (C.quiz.list[C.quiz.n][1] || '');
    if (val === '__free') { var n = document.getElementById('tcNum'); val = (n && n.value || '').trim(); }
    var ok = String(val).trim() === String(correct).trim();
    if (ok) C.quiz.right++;
    if (card.querySelector('.tc-opts')) {
      card.querySelectorAll('.tc-opt').forEach(function (o) {
        if (o.dataset.val === val) o.classList.add(ok ? 'is-right' : 'is-wrong');
        if (o.dataset.val === correct) o.classList.add('is-right');
      });
    }
    if (fb) fb.innerHTML = '<div class="tc-fb ' + (ok ? 'is-ok' : 'is-no') + '"><b>' + (ok ? T('card.quiz.right') : T('card.quiz.wrong', { letter: 'A' })) + '</b>' +
      '<p dir="auto">' + esc(correct) + '</p><p class="tc-earn">' + T('card.quiz.points') + ': ' + esc(correct) + '</p></div>' + quizNextBtn();
    wire();
  }
  function qnext() {
    var z = C.quiz;
    if (z.n >= z.list.length - 1) { toast(T('card.quiz.score', { n: z.right, m: z.list.length })); C.quiz = null; return renderCard(); }
    z.n++; renderQuiz();
  }

  /* ===== الشيت من تحت ===== */
  function sheet() {
    var old = document.getElementById('tcSheet'); if (old) old.remove();
    var rows = [['share', T('card.share')], ['move', T('card.move')], ['copy', 'نسخ الكارت'], ['report', T('card.report')], ['del', T('card.delete')]];
    var h = '<div class="tc-sheetwrap" id="tcSheet"><div class="tc-backdrop" data-act="sheetclose"></div><div class="tc-sheet">' +
      rows.map(function (r) { return '<button class="tc-sheetrow' + (r[0] === 'del' ? ' is-del' : '') + '" data-sheet="' + r[0] + '">' + ic(r[0] === 'del' ? 'trash' : (r[0] === 'share' ? 'share' : (r[0] === 'move' ? 'move' : 'book')), 17) + '<span>' + r[1] + '</span></button>'; }).join('') +
      '<button class="tc-sheetrow is-cancel" data-act="sheetclose">' + T('card.close') + '</button></div></div>';
    document.body.insertAdjacentHTML('beforeend', h);
    var wrap = document.getElementById('tcSheet');
    wrap.addEventListener('click', function (e) {
      var t = e.target.closest('[data-act],[data-sheet]'); if (!t) return;
      if (t.dataset.act === 'sheetclose') { wrap.remove(); return; }
      var k = t.dataset.sheet;
      if (k === 'del') { if (!confirm(T('card.delete.warn'))) return; wrap.remove(); toast(T('card.deleted.toast')); if (window.YN) YN.lesson(C.i, C.j, C.k, 'الكارت'); }
      else if (k === 'report') { wrap.remove(); toast(T('card.reported.toast')); }
      else if (k === 'copy') { wrap.remove(); toast('اتنسخ'); }
      else if (k === 'share') { wrap.remove(); toast('المشاركة هتيجي بعدين'); }
      else { wrap.remove(); toast('انقله من تاب الأدوات'); }
    });
  }

  window.YNC = { open: open, left: left };
  window.YN = window.YN || {};
  var _old = window.YN.card2;
  window.YN.card2 = function (i, j, k) { return open(i, j, k); };
})();
