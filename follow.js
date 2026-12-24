/* ===== مكوّن المتابعة (واتساب + فيسبوك) =====
   عدّل اللينكات من هنا بس. */
window.FOLLOW = {
  whatsapp: 'https://whatsapp.com/channel/0029VbA3JJc9hXExGYbEqH1X',
  facebook: '',                      /* لينك صفحة الفيسبوك — يتحط لما يوصل */
  brand: 'يلا نذاكر',
  title: 'تابع قناة يلا نذاكر على واتساب',
  sub: 'واعرف أحدث المفاجآت والعروض أول بأول',
  cta: 'تابع القناة دلوقتي',
  note: 'تابعنا على واتساب وفيسبوك، وهتلاقي كل جديد عن البرنامج.',
  later: 'بعدين',
  key: 'v2_follow_seen'
};
(function () {
  var WA = '<svg viewBox="0 0 24 24" width="46" height="46" fill="#fff" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.02c-.24.68-1.4 1.3-1.93 1.35-.53.05-1.02.24-3.45-.72-2.93-1.15-4.76-4.2-4.9-4.4-.14-.2-1.16-1.55-1.16-2.96 0-1.4.73-2.09 1-2.38.26-.29.57-.36.76-.36l.55.01c.18.01.41-.07.64.49.24.58.81 1.98.88 2.12.07.14.12.31.02.5-.1.19-.15.31-.29.48l-.43.5c-.14.14-.29.3-.12.58.17.29.74 1.22 1.59 1.98 1.09.97 1.75 1.12 2.02 1.24.2.09.35.08.48-.05.15-.15.62-.72.79-.97.17-.24.34-.2.57-.12.24.09 1.5.71 1.76.84.26.14.43.2.5.31.06.11.06.65-.18 1.33z"/></svg>';
  var FB = '<svg viewBox="0 0 24 24" width="20" height="20" fill="#1877F2" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06C2 17.08 5.66 21.24 10.44 22v-7.02H7.9v-2.92h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.45 2.92h-2.33V22C18.34 21.24 22 17.08 22 12.06z"/></svg>';
  window.showFollow = function () {
    if (document.getElementById('followModal')) return;
    /* الرئيسية بس — ممنوع يطلع في غرفة المذاكرة أو الأدوات أو أي شاشة تانية */
    if (!document.querySelector('.hm-top')) return;
    var F = window.FOLLOW;
    var d = document.createElement('div');
    d.id = 'followModal';
    d.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(10,36,64,.55);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto';
    d.innerHTML =
      '<div style="width:100%;max-width:400px;background:#fff;border-radius:24px;overflow:hidden;box-shadow:0 24px 60px rgba(10,36,64,.35);animation:fpop .22s ease-out">' +
        '<div style="background:linear-gradient(160deg,#0A2440 0%,#123A63 60%,#1B4E7A 100%);padding:18px 18px 26px;text-align:center;position:relative">' +
          '<div style="display:flex;justify-content:space-between;align-items:center"><span style="color:#F5B942;font-weight:700;font-size:13px">' + F.brand + '</span>' +
          '<button onclick="window.closeFollow(true)" aria-label="إغلاق" style="background:rgba(255,255,255,.14);border:0;color:#fff;width:30px;height:30px;border-radius:50%;font-size:16px;cursor:pointer">×</button></div>' +
          '<div style="margin:16px auto 10px;width:86px;height:86px;border-radius:26px;background:#25D366;display:grid;place-items:center;position:relative;box-shadow:0 12px 26px rgba(37,211,102,.35)">' + WA +
            '<span style="position:absolute;top:-7px;left:-7px;background:#F5B942;color:#0A2440;font-size:10.5px;font-weight:700;padding:3px 7px;border-radius:999px;box-shadow:0 4px 10px rgba(0,0,0,.2)">جديد</span></div>' +
          '<h2 style="color:#fff;font-size:18px;line-height:1.6;margin:6px 0 6px;font-weight:700">' + F.title + '</h2>' +
          '<p style="color:#CFE0F0;font-size:12.5px;line-height:1.8;margin:0">' + F.sub + '</p>' +
          '<a href="' + F.whatsapp + '" target="_blank" rel="noopener" onclick="window.closeFollow(false)" style="display:block;margin-top:16px;background:#25D366;color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:14px;border-radius:14px">' + F.cta + '</a>' +
        '</div>' +
        '<div style="padding:16px 18px 18px">' +
          '<p style="font-size:11.5px;color:#7A8798;line-height:1.9;margin:0 0 12px;text-align:center">' + F.note + '</p>' +
          '<div style="display:flex;gap:10px">' +
            (F.facebook ? '<a href="' + F.facebook + '" target="_blank" rel="noopener" onclick="window.closeFollow(false)" style="flex:1;display:flex;align-items:center;justify-content:center;gap:6px;background:#F1F5FA;color:#0A2440;text-decoration:none;font-weight:700;font-size:13px;padding:13px;border-radius:13px">' + FB + ' فيسبوك</a>' : '') +
            '<button onclick="window.closeFollow(true)" style="flex:1;background:#F1F5FA;color:#0A2440;border:0;font-weight:700;font-size:13px;padding:13px;border-radius:13px;cursor:pointer;font-family:inherit">' + F.later + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(d);
    if (!document.getElementById('followCss')) {
      var st = document.createElement('style'); st.id = 'followCss';
      st.textContent = '@keyframes fpop{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}';
      document.head.appendChild(st);
    }
  };
  window.closeFollow = function (seen) {
    if (seen) localStorage.setItem(window.FOLLOW.key, '1');
    var d = document.getElementById('followModal'); if (d) d.remove();
  };
  /* يظهر مرة واحدة بعد أول تسجيل دخول — مش للضيف ومش لو اتقفل قبل كده */
  window.maybeFollow = function () {
    try {
      var u = localStorage.getItem('v2_user') || '';
      if (!u || u === 'ضيف') return;
      if (localStorage.getItem(window.FOLLOW.key)) return;
      setTimeout(function () { if (document.querySelector('.hm-top') && !document.getElementById('followModal')) { localStorage.setItem(window.FOLLOW.key, '1'); window.showFollow(); } }, 700);
    } catch (e) { }
  };
})();
