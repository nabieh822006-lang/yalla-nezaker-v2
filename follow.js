/* ===== مكوّن المتابعة (واتساب + فيسبوك) =====
   عدّل اللينكات من هنا بس. */
window.FOLLOW = {
  whatsapp: 'https://whatsapp.com/channel/0029VbA3JJc9hXExGYbEqH1X',
  facebook: 'https://www.facebook.com/profile.php?id=61597970190898',
  instagram: 'https://www.instagram.com/yalla.nezaker.app/',
  brand: 'ذاكر معي',
  title: 'تابع قناة ذاكر معي على واتساب',
  sub: 'واعرف أحدث المفاجآت والعروض أول بأول',
  cta: 'تابع القناة دلوقتي',
  note: 'تابعنا على واتساب وفيسبوك وإنستجرام، وهتلاقي كل جديد عن البرنامج.',
  later: 'بعدين',
  key: 'v2_follow_seen'
};
(function () {
  var WA = '<svg viewBox="0 0 24 24" width="46" height="46" fill="#fff" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.02c-.24.68-1.4 1.3-1.93 1.35-.53.05-1.02.24-3.45-.72-2.93-1.15-4.76-4.2-4.9-4.4-.14-.2-1.16-1.55-1.16-2.96 0-1.4.73-2.09 1-2.38.26-.29.57-.36.76-.36l.55.01c.18.01.41-.07.64.49.24.58.81 1.98.88 2.12.07.14.12.31.02.5-.1.19-.15.31-.29.48l-.43.5c-.14.14-.29.3-.12.58.17.29.74 1.22 1.59 1.98 1.09.97 1.75 1.12 2.02 1.24.2.09.35.08.48-.05.15-.15.62-.72.79-.97.17-.24.34-.2.57-.12.24.09 1.5.71 1.76.84.26.14.43.2.5.31.06.11.06.65-.18 1.33z"/></svg>';
  var FB = '<svg viewBox="0 0 24 24" width="20" height="20" fill="#1877F2" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06C2 17.08 5.66 21.24 10.44 22v-7.02H7.9v-2.92h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.45 2.92h-2.33V22C18.34 21.24 22 17.08 22 12.06z"/></svg>';
  var IG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="#C13584" aria-hidden="true"><path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.5.01-4.73.07-.92.04-1.4.19-1.72.31-.43.17-.74.37-1.06.69-.32.32-.52.63-.69 1.06-.12.32-.27.8-.31 1.72C3.43 8.5 3.42 8.85 3.42 12s.01 3.5.07 4.73c.04.92.19 1.4.31 1.72.17.43.37.74.69 1.06.32.32.63.52 1.06.69.32.12.8.27 1.72.31 1.23.06 1.58.07 4.73.07s3.5-.01 4.73-.07c.92-.04 1.4-.19 1.72-.31.43-.17.74-.37 1.06-.69.32-.32.52-.63.69-1.06.12-.32.27-.8.31-1.72.06-1.23.07-1.58.07-4.73s-.01-3.5-.07-4.73c-.04-.92-.19-1.4-.31-1.72a2.9 2.9 0 0 0-.69-1.06 2.9 2.9 0 0 0-1.06-.69c-.32-.12-.8-.27-1.72-.31-1.23-.06-1.58-.07-4.73-.07zm0 3.06a4.94 4.94 0 1 1 0 9.88 4.94 4.94 0 0 1 0-9.88zm0 1.8a3.14 3.14 0 1 0 0 6.28 3.14 3.14 0 0 0 0-6.28zm6.3-2a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0z"/></svg>';
  var WAsm = '<svg viewBox="0 0 24 24" width="20" height="20" fill="#25D366" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.02c-.24.68-1.4 1.3-1.93 1.35-.53.05-1.02.24-3.45-.72-2.93-1.15-4.76-4.2-4.9-4.4-.14-.2-1.16-1.55-1.16-2.96 0-1.4.73-2.09 1-2.38.26-.29.57-.36.76-.36l.55.01c.18.01.41-.07.64.49.24.58.81 1.98.88 2.12.07.14.12.31.02.5-.1.19-.15.31-.29.48l-.43.5c-.14.14-.29.3-.12.58.17.29.74 1.22 1.59 1.98 1.09.97 1.75 1.12 2.02 1.24.2.09.35.08.48-.05.15-.15.62-.72.79-.97.17-.24.34-.2.57-.12.24.09 1.5.71 1.76.84.26.14.43.2.5.31.06.11.06.65-.18 1.33z"/></svg>';
  var FBs = FB, IGs = IG;
  window.showFollow = function () {
    if (document.getElementById('followModal')) return;
    /* الرئيسية بس — ممنوع يطلع في غرفة المذاكرة أو الأدوات أو أي شاشة تانية */
    var onHome = !!document.querySelector('.hm-top') || /عايز تعمل إيه|عايز تعمل ايه/.test(document.body.innerText || '');
    if (!onHome) return;
    var F = window.FOLLOW;
    var d = document.createElement('div');
    d.id = 'followModal';
    d.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(10,36,64,.55);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto';
    d.innerHTML =
      '<div class="v66-modal" style="width:100%;max-width:400px;background:#fff;border-radius:24px;overflow:hidden;box-shadow:0 24px 60px rgba(10,36,64,.35);animation:fpop .22s ease-out">' +
        '<div style="background:linear-gradient(160deg,#0F6E56 0%,#123A63 60%,#0F6E56 100%);padding:18px 18px 26px;text-align:center;position:relative">' +
          '<div style="display:flex;justify-content:space-between;align-items:center"><span style="color:#F2B544;font-weight:700;font-size:13px">' + F.brand + '</span>' +
          '<button onclick="window.closeFollow(true)" aria-label="إغلاق" style="background:rgba(255,255,255,.14);border:0;color:#fff;width:30px;height:30px;border-radius:50%;font-size:16px;cursor:pointer">×</button></div>' +
          '<div style="margin:16px auto 10px;width:86px;height:86px;border-radius:26px;background:#25D366;display:grid;place-items:center;position:relative;box-shadow:0 12px 26px rgba(37,211,102,.35)">' + WA +
            '<span style="position:absolute;top:-7px;left:-7px;background:#F2B544;color:#0F6E56;font-size:10.5px;font-weight:700;padding:3px 7px;border-radius:999px;box-shadow:0 4px 10px rgba(0,0,0,.2)">جديد</span></div>' +
          '<h2 style="color:#fff;font-size:18px;line-height:1.6;margin:6px 0 6px;font-weight:700">' + F.title + '</h2>' +
          '<p style="color:#CFE6DE;font-size:12.5px;line-height:1.8;margin:0">' + F.sub + '</p>' +
          '<a href="' + F.whatsapp + '" target="_blank" rel="noopener" onclick="window.closeFollow(false)" style="display:block;margin-top:16px;background:#25D366;color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:14px;border-radius:14px">' + F.cta + '</a>' +
        '</div>' +
        '<div style="padding:14px 14px 16px">' +
          '<p style="font-size:11.5px;color:#7A8798;line-height:1.9;margin:0 0 12px;text-align:center">' + F.note + '</p>' +
          '<div class="v66-bars">' +
            '<a class="v66-bar v66-wa" href="' + F.whatsapp + '" target="_blank" rel="noopener" onclick="window.closeFollow(false)">' +
              '<span class="v66-ic v66-ic-wa">' + WAsm + '</span>' +
              '<span class="v66-tx"><b>تابعنا على واتساب</b><small>قناة فيها كل جديد</small></span>' +
              '<span class="v66-go v66-go-wa">تابع</span></a>' +
            '<a class="v66-bar v66-fb" href="' + F.facebook + '" target="_blank" rel="noopener" onclick="window.closeFollow(false)">' +
              '<span class="v66-ic v66-ic-fb">' + FBs + '</span>' +
              '<span class="v66-tx"><b>تابعنا على فيسبوك</b><small>منشورات ومواعيد الامتحانات</small></span>' +
              '<span class="v66-go v66-go-fb">تابع</span></a>' +
            '<a class="v66-bar v66-ig" href="' + F.instagram + '" target="_blank" rel="noopener" onclick="window.closeFollow(false)">' +
              '<span class="v66-ic v66-ic-ig">' + IGs + '</span>' +
              '<span class="v66-tx"><b>تابعنا على إنستجرام</b><small>صور وريلز وكل جديد</small></span>' +
              '<span class="v66-go v66-go-ig">تابع</span></a>' +
          '</div>' +
          '<button class="v66-later" onclick="window.closeFollow(true)">' + F.later + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(d);
    if (!document.getElementById('followCss')) {
      var st = document.createElement('style'); st.id = 'followCss';
      st.textContent = '@keyframes fpop{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}' +
        '.v66-bars{display:grid;grid-template-columns:1fr;gap:9px}' +
        '@media(min-width:700px){.v66-modal{max-width:780px!important}}' +
        '@media(min-width:700px){.v66-bars{grid-template-columns:repeat(3,1fr)}}' +
        '.v66-bar{display:flex;align-items:center;gap:9px;text-decoration:none;background:#fff;border:1px solid #E7E2D6;border-radius:14px;padding:9px 10px}' +
        '.v66-ic{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;flex:0 0 auto}' +
        '.v66-ic-wa{background:#E9F9EF}.v66-ic-fb{background:#EAF2FE}.v66-ic-ig{background:#FDE9F1}' +
        '.v66-tx{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}' +
        '.v66-tx b{font-size:12px;color:#14302A;font-weight:700;white-space:nowrap}' +
        '.v66-tx small{font-size:10px;color:#7A8798;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
        '.v66-go{flex:0 0 auto;color:#fff;font-size:11.5px;font-weight:700;padding:7px 11px;border-radius:9px}' +
        '.v66-go-wa{background:#25D366}.v66-go-fb{background:#1877F2}.v66-go-ig{background:#C13584}' +
        '.v66-later{margin-top:11px;width:100%;background:#EFF4F2;color:#0F6E56;border:0;font-weight:700;font-size:12.5px;padding:11px;border-radius:12px;cursor:pointer;font-family:inherit}';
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
      setTimeout(function () { if ((document.querySelector('.hm-top') || /عايز تعمل إيه|عايز تعمل ايه/.test(document.body.innerText || '')) && !document.getElementById('followModal')) { localStorage.setItem(window.FOLLOW.key, '1'); window.showFollow(); } }, 700);
    } catch (e) { }
  };
})();
