/* يلا نذاكر — فهيم: المساعد الذكي (شات بيتحفظ) */
(function () {
  'use strict';
  var APP = document.getElementById('app'), NAV = document.getElementById('nav');
  var API = 'https://yalla-nezaker-ai.yousefsayed1422011.workers.dev';
  var MODEL = 'llama-3.3-70b-versatile';
  var KEY = 'v2_chats';
  var IC = {
    back: '<path d="M15 5l-7 7 7 7"/>',
    send: '<path d="M4 12l16-8-6 16-3-6-7-2z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    chat: '<path d="M4 5.5h16v11H12l-5 4v-4H4z"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="M6.5 7l1 13h9l1-13"/>'
  };
  function ic(n, s) { s = s || 18; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function JS(k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function LS(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function toast(m) { if (window.YN && YN.toast) return YN.toast(m); }
  function chats() { return JS(KEY, []); }
  function save(list) { LS(KEY, JSON.stringify(list.slice(0, 30))); }
  function cur() {
    var list = chats();
    if (!list.length) { list.unshift({ id: 'c' + Date.now(), t: 'محادثة جديدة', m: [], ts: Date.now() }); save(list); }
    return list[0];
  }
  function setCur(c) { var list = chats(); list[0] = c; save(list); }
  function tdir(t) {
    var lat = (String(t).match(/[A-Za-z]/g) || []).length, ara = (String(t).match(/[\u0600-\u06FF]/g) || []).length;
    return lat > ara ? 'ltr' : 'rtl';
  }
  function fmt(t) {
    return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  }

  function faheem() {
    var c = cur();
    NAV.style.display = 'none';
    document.body.style.paddingBottom = '';
    var h = '<div class="fh-page"><div class="fh-hdr"><button class="fh-ico" onclick="YN.home()">' + ic('back', 17) + '</button>' +
      '<div class="fh-ht"><b>فهيم</b><small>المساعد الذكي</small></div>' +
      '<button class="fh-ico" onclick="YN.fNew()" title="محادثة جديدة">' + ic('plus', 17) + '</button>' +
      '<button class="fh-ico" onclick="YN.fClear()" title="امسح">' + ic('trash', 16) + '</button></div>';
    if (!c.m.length) {
      h += '<div class="fh-hero"><span class="fh-spark">' + ic('spark', 26) + '</span><h1>اسألني في أي حاجة. وهفهموها لك.</h1>' +
        '<p>اشرحلي درس، لخّص وحدة، صحح إجابة، أو اسألني عن أي حاجة في منهجك.</p>' +
        '<div class="fh-sugs">' + ['اشرحلي التناسب ببساطة', 'لخّص وحدة الكيمياء', 'إيه الفرق بين mitosis و meiosis؟', 'صحح إجابتي على سؤال النسبة'].map(function (s) {
          return '<button class="fh-sug" onclick="YN.fSend(' + JSON.stringify(s).replace(/"/g, '&quot;') + ')">' + esc(s) + '</button>';
        }).join('') + '</div></div>';
    } else {
      h += '<div class="fh-thread" id="fhThread">' + c.m.map(function (m) {
        return '<div class="fh-msg fh-' + m.r + '"><div class="fh-b" dir="' + tdir(m.t) + '">' + fmt(m.t) + '</div></div>';
      }).join('') + '</div>';
    }
    h += '<div class="fh-bar"><button class="fh-plus" onclick="YN.fAttach()">' + ic('plus', 18) + '</button>' +
      '<input id="fhIn" dir="auto" placeholder="اسأل فهيم في أي حاجة..." onkeydown="if(event.key===\'Enter\')YN.fSend()">' +
      '<button class="fh-ico" onclick="YN.fMic()">' + ic('mic', 18) + '</button>' +
      '<button class="fh-send" id="fhGo" onclick="YN.fSend()">' + ic('send', 18) + '</button></div></div>';
    APP.innerHTML = h;
    window.scrollTo(0, 0);
    var th = document.getElementById('fhThread');
    if (th) th.scrollTop = th.scrollHeight;
    setTimeout(function () { var i = document.getElementById('fhIn'); if (i) i.focus(); }, 60);
  }

  function fSend(pre) {
    var inp = document.getElementById('fhIn');
    var text = (typeof pre === 'string' ? pre : (inp && inp.value) || '').trim();
    if (!text) return toast('اكتب سؤالك الأول');
    var c = cur();
    c.m.push({ r: 'me', t: text, ts: Date.now() });
    if (c.t === 'محادثة جديدة' || !c.t) c.t = text.slice(0, 32);
    setCur(c);
    faheem();
    var th = document.getElementById('fhThread');
    if (th) th.innerHTML += '<div class="fh-msg fh-ai fh-wait" id="fhWait"><div class="fh-b">بفكر…</div></div>';
    if (th) th.scrollTop = th.scrollHeight;
    var msgs = c.m.slice(-10).map(function (m) { return { role: m.r === 'me' ? 'user' : 'assistant', content: m.t }; });
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'chat', model: MODEL, messages: msgs }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var rep = (j.data && j.data.reply) || j.reply || '';
        if (!rep) throw new Error('empty');
        var cc = cur(); cc.m.push({ r: 'ai', t: rep, ts: Date.now() }); setCur(cc);
        var w = document.getElementById('fhWait');
        if (w) { w.classList.remove('fh-wait'); w.innerHTML = '<div class="fh-b" dir="' + tdir(rep) + '">' + fmt(rep) + '</div>'; }
        var t2 = document.getElementById('fhThread'); if (t2) t2.scrollTop = t2.scrollHeight;
      })
      .catch(function () {
        var w = document.getElementById('fhWait');
        if (w) { w.classList.remove('fh-wait'); w.innerHTML = '<div class="fh-b fh-err">مش قادر أوصل دلوقتي — اتأكد من النت وجرّب تاني.</div>'; }
      });
  }
  function fNew() {
    var list = chats();
    if (list[0] && !list[0].m.length) { toast('المحادثة الحالية فاضية'); return; }
    list.unshift({ id: 'c' + Date.now(), t: 'محادثة جديدة', m: [], ts: Date.now() });
    save(list); faheem();
  }
  function fClear() {
    var list = chats();
    if (!list[0] || !list[0].m.length) return toast('مفيش حاجة تتمسح');
    if (!confirm('تمسح المحادثة دي؟')) return;
    list.shift();
    if (!list.length) list.unshift({ id: 'c' + Date.now(), t: 'محادثة جديدة', m: [], ts: Date.now() });
    save(list); faheem(); toast('اتمسحت');
  }
  function fMic() { toast('الصوت هيتفتح من الموبايل'); }
  function fAttach() { toast('ارفع صورة أو ملف من الموبايل'); }

  window.YN = window.YN || {};
  YN.faheem = faheem; YN.fSend = fSend; YN.fNew = fNew; YN.fClear = fClear; YN.fMic = fMic; YN.fAttach = fAttach;
})();
