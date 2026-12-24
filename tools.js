/* يلا نذاكر — تاب الأدوات: حدد واشرح · غطي وافكر · حفظ الكلمات · التدريب على المقالي */
(function () {
  'use strict';
  var APP = document.getElementById('app'), NAV = document.getElementById('nav');
  var API = 'https://yalla-nezaker-ai.yousefsayed1422011.workers.dev';
  var MODEL = 'llama-3.3-70b-versatile';
  var IC = {
    sel: '<path d="M8 4.5h8M12 4.5v15M8 19.5h8"/><path d="M4.5 8v-2.5H7M17 5.5h2.5V8M19.5 16v2.5H17M7 18.5H4.5V16"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    words: '<path d="M5 5h6M8 5v14"/><path d="M13.5 19l3-9 3 9"/><path d="M14.6 16h3.8"/>',
    essay: '<path d="M5 3.5h9l5 5v12H5z"/><path d="M14 3.5v5h5"/><path d="M8.5 13h7M8.5 16.5h5"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="M6.5 7l1 13h9l1-13"/>',
    check: '<path d="M4.5 12.5l5 5L20 6.5"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    book: '<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M12 3.5v17"/>'
  };
  function ic(n, s) { s = s || 18; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function JS(k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function LS(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function killToast() { var t = document.getElementById('toast'); if (t) t.className = 'toast'; }
  function toast(m) { if (window.YN && YN.toast) return YN.toast(m); var t = document.getElementById('toast'); if (t) { t.textContent = m; t.className = 'toast on'; setTimeout(function () { t.className = 'toast'; }, 2200); } }
  function S() { return window.S || []; }
  function ttl(x) { return String(x || '').replace(/^\s*\d+\s*[.)\-]\s*/, '').trim(); }
  function plain(h) { var d = document.createElement('div'); d.innerHTML = String(h || '').replace(/<br\s*\/?>/gi, ' '); return d.textContent.replace(/\s+/g, ' ').trim(); }
  /* اتجاه النص: الدروس الإنجليزية تتعرض LTR عشان الكلمات ما تتقلبش */
  function tdir(t) {
    var lat = (String(t).match(/[A-Za-z]/g) || []).length;
    var ara = (String(t).match(/[\u0600-\u06FF]/g) || []).length;
    return lat > ara ? 'ltr' : 'rtl';
  }
  function ai(prompt, cb) {
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'chat', model: MODEL, messages: [{ role: 'user', content: prompt }] }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { var rep = (j.data && j.data.reply) || j.reply || ''; if (!rep) throw new Error('empty'); cb(null, rep); })
      .catch(function (e) { cb(e); });
  }
  function lastLesson() {
    var l = JS('v2_last', null);
    if (l && S()[l.i]) return l;
    return { i: 0, j: 0, k: 0 };
  }
  function L(i, j, k) {
    var s = S()[i] || {}, u = (s.u || [])[j] || {}, l = (u.l || [])[k] || ['', '', []];
    return { subj: s.ar || s.n || '', unit: u.n || '', title: ttl(l[0]) || '', text: plain(l[1]), raw: l[1] || '', qs: l[2] || [], i: i, j: j, k: k };
  }
  function head(title, sub) {
    return '<div class="tl-hdr"><button class="tl-back" onclick="YN.tools()">' + ic('back', 17) + '</button>' +
      '<div class="tl-ht"><b>' + esc(title) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</div></div>';
  }

  /* ===== الهَب ===== */
  var HUB = [
    ['sel', 'حدد واشرح', 'علّم على أي جزء من الدرس وهشرحه لك', 'YN.tSel()'],
    ['eye', 'غطّي وافكّر', 'الكلمات المهمة بتتغطى — افتكرها وبعدين اكشفها', 'YN.tCover()'],
    ['words', 'حفظ الكلمات', 'كلمة + معناها، وترجع تراجعها في أي وقت', 'YN.tWords()'],
    ['essay', 'التدريب على المقالي', 'اكتب مقالك وهتلاقي تصحيح ونقط ناقصة', 'YN.tEssay()']
  ];
  function tools() {
    if (window.YN && YN.fitNav) YN.fitNav();
    NAV.style.display = '';
    NAV.innerHTML = YN.navHtml ? YN.navHtml('tools') : '';
    if (YN.fitNav) YN.fitNav();
    var h = '<div class="tl-page"><div class="tl-top"><h1>الأدوات</h1><small>أربع أدوات بتشتغل على دروسك</small></div>';
    h += '<div class="tl-hub">' + HUB.map(function (t) {
      return '<button class="tl-card" onclick="' + t[3] + '"><span class="tl-ico">' + ic(t[0], 20) + '</span>' +
        '<span class="tl-cb"><b>' + t[1] + '</b><small>' + t[2] + '</small></span></button>';
    }).join('') + '</div></div>';
    APP.innerHTML = h; window.scrollTo(0, 0);
  }

  function lessonPick(id, cur) {
    var s = S(), opts = '';
    s.forEach(function (sub, i) {
      (sub.u || []).forEach(function (u, j) {
        (u.l || []).forEach(function (l, k) {
          var on = (cur && cur.i === i && cur.j === j && cur.k === k) ? ' selected' : '';
          opts += '<option value="' + i + '-' + j + '-' + k + '"' + on + '>' + esc((sub.ar || sub.n) + ' · ' + window.lName(l[0])) + '</option>';
        });
      });
    });
    return '<select class="tl-sel" id="' + id + '" onchange="YN.tPick(this)">' + opts + '</select>';
  }

  /* ===== ١. حدد واشرح ===== */
  function tSel() {
    var cur = lastLesson(), d = L(cur.i, cur.j, cur.k);
    var h = '<div class="tl-page">' + head('حدد واشرح', d.subj + ' · ' + d.title);
    h += '<div class="tl-note">' + ic('sel', 14) + ' علّم على أي جملة في الدرس بإصبعك أو بالماوس، وبعدين دوس «اشرح الجزء المحدد».</div>';
    h += '<div class="tl-pdfrow"><label class="tl-ghost tl-filelbl">' + ic('file', 15) + ' ارفع PDF<input type="file" accept="application/pdf" id="tlPdf" onchange="YN.tPdf(this)"></label>' +
      '<span id="tlPdfName" class="tl-pdfname">أو علّم على نص الدرس تحت</span></div>';
    h += lessonPick('tlPick', cur);
    h += '<div class="tl-body" id="tlText" dir="' + tdir(d.text) + '" style="text-align:' + (tdir(d.text) === 'ltr' ? 'left' : 'right') + '">' + d.text.split(/(?<=[.!?؟])\s+/).map(function (s) {
      return '<span class="tl-s">' + esc(s) + '</span> ';
    }).join('') + '</div>';
    h += '<div class="tl-selbar"><span id="tlSelInfo">مفيش تحديد</span><button class="tl-primary" id="tlGo" disabled>اشرح الجزء المحدد</button></div>';
    h += '<div id="tlOut"></div></div>';
    APP.innerHTML = h; window.scrollTo(0, 0); wireSel();
  }
  /* PDF بيطلع الحروف العربية مشكّلة ومتفرّقة — نرجّعها لشكلها الطبيعي */
  function fixAr(t) {
    return String(t).replace(/[\uFB50-\uFDFF\uFE70-\uFEFF]/g, function (c) { try { return c.normalize('NFKC'); } catch (e) { return c; } })
      .replace(/(?:[\u0621-\u064A]\s){2,}[\u0621-\u064A]/g, function (run) { return run.replace(/\s/g, '').split('').reverse().join(''); });
  }
  /* يبني سطور من items بمواضعها: نفس الـy = سطر، والفرق في x = مسافة */
  function pageText(pg) {
    var its = (pg.items || []).filter(function (it) { return it && it.str && it.str.trim(); });
    var lines = [];
    its.forEach(function (it) {
      var y = Math.round(it.transform[5]), x = it.transform[4];
      var str = it.str;
      try { str = str.normalize('NFKC'); } catch (e) {}
      var w = it.width || 0;
      var line = null;
      for (var i = 0; i < lines.length; i++) { if (Math.abs(lines[i].y - y) <= 2) { line = lines[i]; break; } }
      if (!line) { line = { y: y, items: [] }; lines.push(line); }
      line.items.push({ x: x, w: w, s: str });
    });
    lines.sort(function (a, b) { return b.y - a.y; });
    return lines.map(function (ln) {
      var ar = 0, la = 0;
      ln.items.forEach(function (t) { ar += (t.s.match(/[\u0600-\u06FF]/g) || []).length; la += (t.s.match(/[A-Za-z]/g) || []).length; });
      var rtl = ar > la;
      ln.items.sort(function (a, b) { return rtl ? b.x - a.x : a.x - b.x; });
      var out = '', prev = null;
      ln.items.forEach(function (t) {
        if (prev) {
          var cw = Math.max(1, (prev.w || 0) / Math.max(1, prev.s.length));
          var gap = rtl ? (prev.x - (t.x + (t.w || 0))) : (t.x - (prev.x + (prev.w || 0)));
          if (gap > 0.25 * cw) out += ' ';
        }
        out += t.s;
        prev = t;
      });
      return out.replace(/\s+/g, ' ').trim();
    }).filter(function (x) { return x; }).reduce(function (acc, ln) {
      if (acc.length && /^[.,;:!?،؛]/.test(ln)) acc[acc.length - 1] += ln;
      else acc.push(ln);
      return acc;
    }, []).join('\n');
  }
  function tPdf(inp) {
    var f = inp.files && inp.files[0];
    if (!f) return;
    if (!window.pdfjsLib) return toast('قارئ PDF لسه بيحمّل — جرّب تاني');
    var nm = document.getElementById('tlPdfName'); if (nm) nm.textContent = f.name;
    var box = document.getElementById('tlText');
    if (box) box.innerHTML = '<span class="tl-wait">بقرا الملف…</span>';
    var fr = new FileReader();
    fr.onload = function () {
      window.pdfjsLib.getDocument({ data: new Uint8Array(fr.result) }).promise.then(function (pdf) {
        var jobs = [];
        for (var i = 1; i <= Math.min(pdf.numPages, 30); i++) jobs.push(pdf.getPage(i).then(function (pg) { return pg.getTextContent(); }));
        return Promise.all(jobs);
      }).then(function (pages) {
        var txt = pages.map(pageText).join('\n\n').trim();
        LS('v2_pdftext', txt);
        if (box) { box.setAttribute('dir', 'ltr'); box.style.textAlign = 'left'; box.innerHTML = txt.split('\n').map(function (ln) { var d2 = tdir(ln); return '<div class="tl-line" dir="' + d2 + '" style="text-align:' + (d2 === 'ltr' ? 'left' : 'right') + '">' + esc(ln) + '</div>'; }).join(''); }
      }).catch(function () { if (box) box.innerHTML = '<span class="tl-err">مش قادر أقرا الملف ده — جرّب PDF تاني.</span>'; });
    };
    fr.readAsArrayBuffer(f);
  }
  function tPick(sel) {
    var p = sel.value.split('-').map(Number);
    LS('v2_last', JSON.stringify({ i: p[0], j: p[1], k: p[2] }));
    tSel();
  }
  function wireSel() {
    var box = document.getElementById('tlText'), info = document.getElementById('tlSelInfo'), go = document.getElementById('tlGo');
    if (!box) return;
    function upd() {
      var s = window.getSelection();
      var txt = s ? String(s).trim() : '';
      if (txt.length > 2) { info.textContent = 'محدد: ' + txt.slice(0, 40) + (txt.length > 40 ? '…' : ''); go.disabled = false; }
      else { info.textContent = 'مفيش تحديد'; go.disabled = true; }
    }
    box.addEventListener('mouseup', upd); box.addEventListener('touchend', upd);
    go.addEventListener('click', function () {
      var s = window.getSelection(); var txt = s ? String(s).trim() : '';
      if (txt.length < 3) return toast('علّم على جزء الأول');
      var out = document.getElementById('tlOut');
      out.innerHTML = '<div class="tl-wait">بشرح…</div>';
      ai('اشرح الجزء ده من درس «' + L(lastLesson().i, lastLesson().j, lastLesson().k).title + '» ببساطة، بمثال، وفي ٤ أسطر:\n' + txt, function (e, rep) {
        out.innerHTML = e ? '<div class="tl-err">مش قادر أوصل دلوقتي — جرّب تاني</div>'
          : '<div class="tl-res"><b>الشرح</b><p dir="auto">' + esc(rep).replace(/\n/g, '<br>') + '</p></div>';
      });
    });
  }

  /* ===== ٢. غطي وافكّر ===== */
  var CV = { n: 0, tot: 0 };
  function tCover() {
    var cur = lastLesson(), d = L(cur.i, cur.j, cur.k);
    var words = {};
    d.text.split(/\s+/).forEach(function (w) { var c = w.replace(/[^\w\u0621-\u064A]/g, ''); if (c.length >= 5) words[c] = (words[c] || 0) + 1; });
    var keys = Object.keys(words).sort(function (a, b) { return words[b] - words[a]; }).slice(0, 10);
    CV = { n: 0, tot: 0 };
    var h = '<div class="tl-page">' + head('غطّي وافكّر', d.subj + ' · ' + d.title);
    h += '<div class="tl-note">' + ic('eye', 14) + ' الكلمات المهمة متغطية — قولها في سرك، وبعدين دوس عليها عشان تتأكد.</div>';
    h += lessonPick('tlPick', cur);
    h += '<div class="tl-body" id="tlCover" dir="' + tdir(d.text) + '" style="text-align:' + (tdir(d.text) === 'ltr' ? 'left' : 'right') + '">';
    var parts = d.text.split(/(\s+)/);
    var seen = 0;
    parts.forEach(function (p) {
      var clean = p.replace(/[^\w\u0621-\u064A]/g, '');
      if (clean.length >= 5 && keys.indexOf(clean) >= 0 && seen < 14) {
        seen++; CV.tot++;
        h += '<button class="tl-cv" onclick="YN.tReveal(this)">' + esc(p) + '</button>';
      } else h += esc(p);
    });
    h += '</div><div class="tl-selbar"><span id="tlCvInfo">كشفت 0 من ' + CV.tot + '</span><button class="tl-ghost" onclick="YN.tRevealAll()">ورّيني كله</button></div></div>';
    APP.innerHTML = h; window.scrollTo(0, 0);
  }
  function tReveal(el) {
    if (el.classList.contains('is-on')) return;
    el.classList.add('is-on'); CV.n++;
    var i = document.getElementById('tlCvInfo'); if (i) i.textContent = 'كشفت ' + CV.n + ' من ' + CV.tot;
  }
  function tRevealAll() {
    [].slice.call(document.querySelectorAll('.tl-cv')).forEach(function (e) { e.classList.add('is-on'); });
    CV.n = CV.tot;
    var i = document.getElementById('tlCvInfo'); if (i) i.textContent = 'كشفت ' + CV.n + ' من ' + CV.tot;
  }

  /* ===== ٣. حفظ الكلمات ===== */
  function tWords() {
    killToast();
    var list = JS('v2_words', []);
    var h = '<div class="tl-page">' + head('حفظ الكلمات', list.length + ' كلمة محفوظة');
    h += '<div class="tl-form"><input id="twWord" placeholder="الكلمة" dir="auto"><input id="twMean" placeholder="معناها أو تعريفها" dir="auto">' +
      '<button class="tl-primary" onclick="YN.tAddWord()">' + ic('plus', 15) + ' احفظ</button></div>';
    h += '<div class="tl-search">' + ic('search', 16) + '<input id="twQ" placeholder="دوّر في كلماتك" oninput="YN.tWordsList(this.value)"></div>';
    h += '<div id="twList">' + wordsList(list, '') + '</div></div>';
    APP.innerHTML = h; window.scrollTo(0, 0);
  }
  function wordsList(list, q) {
    var f = list.filter(function (w) { return !q || (w.w + ' ' + w.m).toLowerCase().indexOf(q.toLowerCase()) >= 0; });
    if (!f.length) return '<div class="tl-empty"><b>' + (q ? 'مفيش نتيجة' : 'مفيش كلمات لسه') + '</b><small>' + (q ? 'جرّب كلمة تانية' : 'أول كلمة تحفظها هتظهر هنا') + '</small></div>';
    return '<div class="tl-wlist">' + f.map(function (w, n) {
      return '<div class="tl-wrow"><div class="tl-wb"><b dir="auto">' + esc(w.w) + '</b><small dir="auto">' + esc(w.m) + '</small></div>' +
        '<button class="tl-del" onclick="YN.tDelWord(' + list.indexOf(w) + ')">' + ic('trash', 16) + '</button></div>';
    }).join('') + '</div>';
  }
  function tAddWord() {
    var w = (document.getElementById('twWord').value || '').trim(), m = (document.getElementById('twMean').value || '').trim();
    if (!w) return toast('اكتب الكلمة الأول');
    if (!m) return toast('اكتب معناها');
    var list = JS('v2_words', []);
    list.unshift({ w: w, m: m, t: Date.now() });
    LS('v2_words', JSON.stringify(list)); tWords();
  }
  function tDelWord(n) {
    var list = JS('v2_words', []); list.splice(n, 1); LS('v2_words', JSON.stringify(list)); tWords();
  }
  function tWordsList(q) { var b = document.getElementById('twList'); if (b) b.innerHTML = wordsList(JS('v2_words', []), (q || '').trim()); }

  /* ===== ٤. التدريب على المقالي ===== */
  function tEssay() {
    killToast();
    var cur = lastLesson(), d = L(cur.i, cur.j, cur.k);
    var q = (d.qs[0] || [])[0] || ('اكتب عن: ' + d.title);
    var h = '<div class="tl-page">' + head('التدريب على المقالي', d.subj + ' · ' + d.title);
    h += '<div class="tl-note">' + ic('essay', 14) + ' اكتب مقالك في ٥–٨ أسطر، وهقولك النقط اللي ناقصة واللي خدت درجتها.</div>';
    h += '<label class="tl-lbl">السؤال</label><textarea id="teQ" class="tl-ta" style="min-height:70px" dir="auto">' + esc(q) + '</textarea>';
    h += '<label class="tl-lbl">مقالك</label><textarea id="teA" class="tl-ta" dir="auto" placeholder="اكتب هنا…"></textarea>';
    h += '<div class="tl-selbar"><span id="teInfo">0 كلمة</span><button class="tl-primary" id="teGo" onclick="YN.tEssayCheck()">صحح لي</button></div>';
    h += '<div id="teOut"></div></div>';
    APP.innerHTML = h; window.scrollTo(0, 0);
    var a = document.getElementById('teA');
    a.addEventListener('input', function () { document.getElementById('teInfo').textContent = (a.value.trim().split(/\s+/).filter(Boolean).length) + ' كلمة'; });
  }
  function tEssayCheck() {
    var q = (document.getElementById('teQ').value || '').trim(), a = (document.getElementById('teA').value || '').trim();
    var out = document.getElementById('teOut');
    if (a.split(/\s+/).filter(Boolean).length < 15) return toast('اكتب ١٥ كلمة على الأقل');
    out.innerHTML = '<div class="tl-wait">بصحح…</div>';
    ai('السؤال: ' + q + '\nمقال الطالب: ' + a + '\nصحح المقال في: نقطتين قوية، ٣ نقط ناقصة، ودرجة من ١٠. بالعربي وباختصار.', function (e, rep) {
      if (e) { out.innerHTML = '<div class="tl-err">مش قادر أصحح دلوقتي — جرّب تاني</div>'; return; }
      var tries = JS('v2_essays', []); tries.unshift({ q: q, a: a, r: rep, t: Date.now() }); LS('v2_essays', JSON.stringify(tries.slice(0, 20)));
      out.innerHTML = '<div class="tl-res"><b>التصحيح</b><p dir="auto">' + esc(rep).replace(/\n/g, '<br>') + '</p></div>';
    });
  }

  window.YN = window.YN || {};
  YN.tools = tools; YN.tSel = tSel; YN.tPdf = tPdf; YN.tPick = tPick; YN.tCover = tCover;
  YN.tReveal = tReveal; YN.tRevealAll = tRevealAll;
  YN.tWords = tWords; YN.tAddWord = tAddWord; YN.tDelWord = tDelWord; YN.tWordsList = tWordsList;
  YN.tEssay = tEssay; YN.tEssayCheck = tEssayCheck;
})();
