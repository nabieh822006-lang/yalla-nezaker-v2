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
  var INSTR = 'اعمل ١٠ أسئلة على الدرس. كل سؤال في سطر واحد بالشكل ده بالظبط: السؤال | الإجابة الصح | اختيار غلط | اختيار غلط. اسأل عن الأفكار الأساسية في النص. بالعربية الفصحى المبسطة. من غير ترقيم ولا مقدمات.\n\n';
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
          var sm = r && r.data && r.data.summary;
          var qs = parse(sm && sm.points);
          if (qs.length) return cb(qs);
        } catch (e) { }
        if (tries < 3) return setTimeout(go, 1800);
        cb(null);
      };
      x.onerror = x.ontimeout = function () { if (tries < 3) return setTimeout(go, 1800); cb(null); };
      x.send(JSON.stringify({ text: txt }));
    }
    go();
  }

  function ensure(i, j, k, cb) {
    var have = cached(i, j, k);
    if (have && have.length >= 6) return cb(have);
    var l = L(i, j, k); if (!l) return cb(have);
    var bs = '';
    try {
      var v = (window.BSUM || {})[i + '-' + j + '-' + k];
      if (v) { var d = document.createElement('div'); d.innerHTML = v; bs = (d.textContent || '').replace(/\s+/g, ' '); }
    } catch (e) { }
    var txt = (INSTR + l[0] + '\n' + bs + '\n' + paras(l[1]).join('\n')).slice(0, 7000);
    post(txt, function (qs) {
      if (qs && qs.length) LS(key(i, j, k), JSON.stringify(qs));
      cb(qs || have);
    });
  }

  function all(i, j, k) {
    var l = L(i, j, k);
    return ((l && l[2]) || []).concat(cached(i, j, k));
  }

  YN.qEnsure = ensure;
  YN.qAll = all;
  YN.qCount = function (i, j, k) { return all(i, j, k).length; };
})();
