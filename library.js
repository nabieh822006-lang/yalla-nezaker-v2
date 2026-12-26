/* ذاكر معي — مكتبتي: جوز كتابك / ملفاتي / شنطتي / المفضلة */
(function () {
  'use strict';
  var APP = document.getElementById('app'), NAV = document.getElementById('nav');
  var TAB = 'book';
  var IC = {
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    book: '<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M12 3.5v17"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    heart: '<path d="M12 20s-7-4.4-7-9.3A4.2 4.2 0 0 1 12 7.7 4.2 4.2 0 0 1 19 10.7C19 15.6 12 20 12 20z"/>',
    file: '<path d="M6 3.5h7l5 5v12H6z"/><path d="M13 3.5v5h5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    play: '<path d="M7 4.5 19.5 12 7 19.5z"/>',
    check: '<path d="M4.5 12.5l5 5L20 6.5"/>',
    star: '<path d="M12 2.8l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.7l-5.9 3.1 1.2-6.5L2.5 9.7l6.6-.9z"/>'
  };
  function ic(n, s) { s = s || 18; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function JS(k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function toast(m) { var t = document.getElementById('toast'); if (t) { t.textContent = m; t.className = 'toast on'; setTimeout(function () { t.className = 'toast'; }, 2200); } }
  function S() { return window.S || []; }
  function lessonsOf(s) { var n = 0; (s.u || []).forEach(function (u) { n += (u.l || []).length; }); return n; }
  function doneIn(i) { var d = JS('v2_done', {}), n = 0; Object.keys(d).forEach(function (k) { if (k.indexOf(i + '-') === 0) n++; }); return n; }

  var TABS = [['book', 'كتبك', 'book'], ['files', 'ملفاتي', 'file'], ['bag', 'شنطتي', 'bag'], ['fav', 'المفضلة', 'heart']];

  function library(tab) {
    if (tab) TAB = tab;
    NAV.style.display = '';
    NAV.innerHTML = YN.navHtml ? YN.navHtml('library') : '';
    var h = '<div class="lib-hdr"><h1>مكتبتي</h1></div>';
    h += '<div class="row" style="display:flex;gap:8px;margin:0 0 8px"><select onchange="YN.libSort(this.value)" style="flex:1;border:1px solid #E3E8EF;border-radius:12px;padding:8px 10px;font:13px system-ui"><option value="def">ترتيب: زي المنهج</option><option value="name">ترتيب: بالاسم</option><option value="prog">ترتيب: بالأقل تقدمًا</option></select></div>';
    h += '<div class="lib-search">' + ic('search', 17) + '<input id="libQ" placeholder="دوّر في مكتبتك" oninput="YN.libSearch(this.value)"></div>';
    h += '<div class="lib-tabs">' + TABS.map(function (t) {
      return '<button class="lib-tab' + (TAB === t[0] ? ' on' : '') + '" onclick="YN.library(\'' + t[0] + '\')">' + t[1] + '</button>';
    }).join('') + '</div>';
    h += '<div id="libBody">' + body() + '</div>';
    APP.innerHTML = h;
    window.scrollTo(0, 0);
    if (YN.fitNav) YN.fitNav();
  }

  function empty(icon, title, sub, btn) {
    return '<div class="lib-empty"><div class="lib-eico">' + ic(icon, 26) + '</div><b>' + title + '</b><small>' + sub + '</small>' +
      (btn ? '<button class="lib-ebtn" onclick="' + btn[1] + '">' + btn[0] + '</button>' : '') + '</div>';
  }

  function body(q) {
    var s = S(), d = JS('v2_done', {}), fl = JS('v2_cardflags', {});
    if (TAB === 'book') {
      var order = s.map(function (sub, i) { return i; });
      var srt = (function () { try { return localStorage.getItem('v2_libsort') || 'def'; } catch (e) { return 'def'; } })();
      if (srt === 'name') order.sort(function (a, b) { return String(s[a].ar || s[a].n).localeCompare(String(s[b].ar || s[b].n), 'ar'); });
      if (srt === 'prog') order.sort(function (a, b) { var ta = lessonsOf(s[a]) || 1, tb = lessonsOf(s[b]) || 1; return (doneIn(a) / ta) - (doneIn(b) / tb); });
      var rows = order.map(function (i) { var sub = s[i];
        var tot = lessonsOf(sub), dn = doneIn(i);
        return '<div class="lib-sub" onclick="YN.subject(' + i + ')"><span class="lib-sico">' + ic('book', 17) + '</span>' +
          '<div class="lib-sbody"><b>' + esc(sub.ar || sub.n) + '</b><small>' + (sub.u || []).length + ' وحدات · ' + tot + ' درس</small>' +
          '<div class="lib-bar"><i style="width:' + (tot ? Math.round(dn / tot * 100) : 0) + '%"></i></div></div>' +
          '<span class="lib-sdone">' + dn + '/' + tot + '</span></div>';
      }).join('');
      if (!s.length) return empty('book', 'مكتبتك فاضية', 'ابدأ بأول مادة في منهجك', ['افتح منهجي', 'YN.subjects()']);
      return '<div class="lib-list">' + rows + '</div>';
    }
    if (TAB === 'files') {
      var mf = JS('v2_myfiles', []);
      if (!mf.length) return empty('file', 'مفيش ملفات لسه', 'أي درس تفتح كارت أو ملخص بتاعه هيتسجل هنا', ['افتح منهجي', 'YN.subjects()']);
      return '<div class="lib-list">' + mf.map(function (f) {
        var d = new Date(f.at), ds = d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
        return '<div class="lib-fav" onclick="YN.card2(' + f.i + ',' + f.j + ',' + f.k + ')"><span class="lib-sico lib-fileico">' + ic('file', 16) + '</span>' +
          '<div class="lib-sbody"><b dir="auto">' + esc(window.lName ? window.lName(f.t) : f.t) + '</b><small>' + esc(f.sub) + ' · ' + ds + '</small></div></div>';
      }).join('') + '</div>';
    }
    if (TAB === 'bag') return (window.YN && YN.bagBody) ? YN.bagBody() : '';
    /* المفضلة */
    var favs = [];
    Object.keys(fl).forEach(function (k) {
      if (fl[k] && fl[k].imp) {
        var p = k.split('-'), i = +p[0], j = +p[1], kk = +p[2];
        var l = (s[i] && s[i].u[j] && s[i].u[j].l[kk]) || null;
        if (l) favs.push({ i: i, j: j, k: kk, title: l[0], sub: s[i].ar || s[i].n });
      }
    });
    if (!favs.length) return empty('heart', 'مفيش كروت في المفضلة', 'علّم أي كارت بـ«مهم» وهتلاقيه هنا', ['افتح منهجي', 'YN.subjects()']);
    return '<div class="lib-list">' + favs.map(function (f) {
      return '<div class="lib-fav" onclick="YN.card2(' + f.i + ',' + f.j + ',' + f.k + ')"><span class="lib-sico">' + ic('star', 16) + '</span><div class="lib-sbody"><b dir="auto">' + esc(f.title) + '</b><small>' + esc(f.sub) + '</small></div></div>';
    }).join('') + '</div>';
  }

  function libSearch(q) {
    var box = document.getElementById('libBody'); if (!box) return;
    q = (q || '').trim();
    if (!q) { box.innerHTML = body(); return; }
    var nq = (window.YN && YN.norm) ? YN.norm(q) : q.toLowerCase();
    var s = S(), out = [];
    s.forEach(function (sub, i) {
      (sub.u || []).forEach(function (u, j) {
        (u.l || []).forEach(function (l, k) {
          if (((window.YN && YN.norm) ? YN.norm(l[0]) : String(l[0] || '').toLowerCase()).indexOf(nq) >= 0) out.push({ i: i, j: j, k: k, title: l[0], sub: sub.ar || sub.n });
        });
      });
    });
    box.innerHTML = out.length ? '<div class="lib-list">' + out.slice(0, 40).map(function (f) {
      return '<div class="lib-fav" onclick="YN.card2(' + f.i + ',' + f.j + ',' + f.k + ')"><span class="lib-sico">' + ic('book', 15) + '</span><div class="lib-sbody"><b dir="auto">' + esc(f.title) + '</b><small>' + esc(f.sub) + '</small></div></div>';
    }).join('') + '</div>' : empty('search', 'مفيش نتيجة', 'جرّب كلمة تانية من اسم الدرس');
  }

  function libUpload() { toast('الرفع هيتفتح من المتصفح على الموبايل'); }
  function libNewSubject() { toast('إضافة مادة جديدة هتيجي بعد ما نفتح المحرر'); }

  window.YN = window.YN || {};
  window.YN.library = library;
  window.YN.libSearch = libSearch;
  window.YN.libUpload = libUpload;
  window.YN.libNewSubject = libNewSubject;
})();
