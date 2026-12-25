/* ذاكر معي — بنك أسئلة موسّع لكل درس (اختيار + صح/غلط) من نص الدرس وملخصه العربي */
(function () {
  'use strict';
  var YN = window.YN = window.YN || {};
  var S = window.S || [];
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function L(i, j, k) { try { return S[i].u[j].l[k]; } catch (e) { return null; } }
  function paras(html) {
    var d = document.createElement('div');
    d.innerHTML = String(html || '').replace(/<br\s*\/?>/gi, '\n');
    var out = [];
    d.textContent.split(/\n+/).forEach(function (p) { p = p.replace(/\s+/g, ' ').trim(); if (p.length > 1) out.push(p); });
    return out;
  }
  var AI_URL = 'https://yalla-nezaker-ai.yousefsayed1422011.workers.dev';
  var INSTR = 'اعمل ١٠ أسئلة اختيار من متعدد على الدرس اللي جاي. كل سؤال في سطر لوحده بالشكل ده بالظبط: السؤال | الإجابة الصح | اختيار غلط | اختيار غلط. من غير ترقيم ولا شرح ولا مقدمات. بالعربية الفصحى المبسطة، واسأل على الأفكار الأساسية.\n\n';
  function key(i, j, k) { return 'v2_q_' + i + '-' + j + '-' + k; }
  function cached(i, j, k) { return JS(key(i, j, k), []); }

  function parse(points) {
    var out = [];
    (points || []).forEach(function (p) {
      var parts = String(p).split(/\s*[|｜]\s*/).filter(function (x) { return x.trim(); });
      if (parts.length >= 3) {
        out.push([parts[0].trim(), parts[1].trim(), parts[2].trim(), parts[3] ? parts[3].trim() : parts[2].trim()]);
      }
    });
    return out;
  }

  function post(txt, cb) {
    var tries = 0;
    function go() {
      tries++;
      var x = new XMLHttpRequest();
      x.open('POST', AI_URL, true);
      x.setRequestHeader('Content-Type', 'application/json');
      x.timeout = 40000;
      x.onload = function () {
        try {
          var r = JSON.parse(x.responseText);
          var rep = r && r.data && (r.data.reply || (r.data.summary && r.data.summary.points && r.data.summary.points.join('\n')));
          var qs = parse(rep ? String(rep).split('\n') : []);
          if (qs.length >= 4) return cb(qs);
        } catch (e) { }
        if (tries < 3) return setTimeout(go, 1500);
        cb(null);
      };
      x.onerror = x.ontimeout = function () { if (tries < 3) return setTimeout(go, 1500); cb(null); };
      x.send(JSON.stringify({ mode: 'chat', messages: [{ role: 'user', content: txt }] }));
    }
    go();
  }

  function ensure(i, j, k, cb) {
    var have = cached(i, j, k);
    if (have && have.length >= 6) return cb(have);
    var loc = localGen(i, j, k);
    if (loc.length) { LS(key(i, j, k), JSON.stringify(loc)); cb(loc); }
    var l = L(i, j, k); if (!l) return cb(loc);
    var txt = (INSTR + l[0] + '\n' + bsum(i, j, k) + '\n' + paras(l[1]).join('\n')).slice(0, 7000);
    post(txt, function (qs) {
      if (qs && qs.length) { LS(key(i, j, k), JSON.stringify(qs)); if (cb) cb(qs); }
    });
  }


  /* ---------- مولّد محلي (بدون سيرفر) ---------- */
  function sents(t) { return String(t || '').split(/(?<=[.!؟؛:])\s+/).map(function (x) { return x.trim(); }).filter(function (x) { return x.length > 12; }); }
  function bsum(i, j, k) {
    try {
      var v = (window.BSUM || {})[i + '-' + j + '-' + k]; if (!v) return '';
      var d = document.createElement('div'); d.innerHTML = String(v).replace(/<br\s*\/?>/gi, '\n');
      return (d.textContent || '').replace(/\s+/g, ' ').trim().replace(/^[^\u0600-\u06FF]{0,6}/, '').replace(/^الملخص\s*[:：]\s*/, '');
    } catch (e) { return ''; }
  }
  function lessonSents(i, j, k) {
    var out = sents(bsum(i, j, k));
    paras((L(i, j, k) || [])[1]).forEach(function (p) { sents(p).forEach(function (x) { out.push(x); }); });
    var seen = {}; return out.filter(function (x) { if (seen[x]) return false; seen[x] = 1; return true; });
  }
  function pairsOf(i, j, k) {
    var out = [];
    lessonSents(i, j, k).forEach(function (x) {
      var m = x.match(/^(.{2,34}?)\s*[:：]\s*(.{8,})$/) || x.match(/^(.{2,34}?)\s+(?:هي|هو)\s+(.{8,})$/);
      if (m) out.push({ t: m[1].trim(), d: m[2].trim() });
    });
    return out;
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function sameSents(i, j, k, n) {
    var pool = [];
    S[i] && S[i].u.forEach(function (u, uj) {
      u.l.forEach(function (l, lk) {
        if (uj === j && lk === k) return;
        sents(bsum(i, uj, lk)).forEach(function (t) { if (t.length > 18) pool.push(t); });
      });
    });
    return shuffle(pool).slice(0, n);
  }
  function otherSents(i, n) {
    var pool = [];
    for (var x = 0; x < S.length && pool.length < n * 6; x++) {
      if (x === i) continue;
      S[x].u.forEach(function (u, uj) { u.l.forEach(function (l, lk) { sents(bsum(x, uj, lk)).forEach(function (t) { if (t.length > 18) pool.push(t); }); }); });
    }
    return shuffle(pool).slice(0, n);
  }
  function localGen(i, j, k) {
    var out = [], ss = lessonSents(i, j, k), pairs = pairsOf(i, j, k);
    var others = sameSents(i, j, k, 18);
    if (others.length < 4) others = otherSents(i, 14);
    pairs.slice(0, 4).forEach(function (p) {
      var wrong = shuffle(ss.filter(function (x) { return x !== p.d && x.length > 15; })).slice(0, 2);
      if (wrong.length < 2) return;
      out.push(['إيه تعريف «' + p.t + '» في الدرس؟', p.d, wrong[0], wrong[1]]);
    });
    ss.filter(function (x) { return x.length > 25; }).slice(0, 4).forEach(function (x, n) {
      var w = others.slice(n * 2, n * 2 + 2);
      if (w.length < 2) return;
      out.push(['أي جملة دي من الدرس؟', x, w[0], w[1]]);
    });
    ss.filter(function (x) {
      if (/[=]/.test(x)) return false;
      var m = String(x).match(/[0-9]+([.,][0-9]+)?/g) || [];
      return m.some(function (v) { return Number(String(v).replace(',', '.')) >= 5; });
    }).slice(0, 3).forEach(function (x) {
      var m = String(x).match(/[0-9]+([.,][0-9]+)?/g) || [];
      var right = m.filter(function (v) { return Number(String(v).replace(',', '.')) >= 5; })[0];
      if (!right) return;
      var v = Number(String(right).replace(',', '.'));
      var cands = [v * 2, Math.round(v / 2), v + 10];
      var wrongs = [];
      cands.forEach(function (c) { var t = String(c); if (t !== right && c > 0 && wrongs.indexOf(t) < 0) wrongs.push(t); });
      if (wrongs.length < 2) return;
      out.push([x.replace(right, '……'), right, wrongs[0], wrongs[1]]);
    });
    ((L(i, j, k) || [])[2] || []).forEach(function (q) { out.push(q); });
    var idx = 0;
    while (out.length < 10 && idx < ss.length) {
      var right = ss[idx], w2 = others.slice(6 + idx * 2, 8 + idx * 2);
      if (w2.length >= 2 && right.length > 20) out.push(['أي جملة دي من الدرس؟', right, w2[0], w2[1]]);
      idx++;
    }
    var seen = {};
    return out.filter(function (q) {
      var kk = String(q[0]).slice(0, 40);
      if (seen[kk]) return false; seen[kk] = 1; return true;
    }).slice(0, 12);
  }

  function all(i, j, k) {
    var l = L(i, j, k);
    var cur = (l && l[2]) || [];
    var c = cached(i, j, k);
    if (!c.length) { try { c = localGen(i, j, k); } catch (e) { c = []; } }
    var seen = {};
    return cur.concat(c).filter(function (q) {
      var kk = String(q && q[0]).slice(0, 40);
      if (!kk || seen[kk]) return false; seen[kk] = 1; return true;
    });
  }

  YN.qEnsure = ensure;
  YN.qAll = all;
  YN.qCount = function (i, j, k) { return all(i, j, k).length; };
})();
