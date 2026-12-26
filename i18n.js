/* ذاكر معي — واجهة عربي/إنجليزي: قاموس للواجهة + تبديل الاتجاه */
(function () {
  'use strict';
  var YN = window.YN = window.YN || {};
  var M = {
    'الرئيسية': 'Home', 'مكتبتي': 'Library', 'المجتمع': 'Community', 'ذاكر مع الآخرين': 'Study together', 'حسابي': 'Account',
    'عايز تعمل إيه النهارده؟': 'What do you want to do today?', 'كمّل من مكان ما وقفت': 'Pick up where you left off',
    'هدف النهارده': "Today's goal", 'مهام النهارده': 'Today tasks', 'رتّب يومك': 'Plan your day', 'عداد الامتحانات': 'Exam countdown',
    'ضيف ميعاد امتحانك وهيفضل يعد': 'Add an exam date and it counts down', 'المساعد الذكي': 'Study assistant', 'اسأل عن أي حاجة': 'Ask anything',
    'ملفاتي بالمادة': 'My subject files', 'سلسلة كل مادة': 'A series for every subject', 'مهامي': 'My tasks', 'جديد': 'New',
    'تقرير ولي الأمر': 'Parent report', 'أرقام مذاكرة ابنك أسبوعي وشهري': 'Weekly and monthly study numbers',
    'امتحان بتايمر': 'Timed exam', 'ورقة كاملة بعدّاد ودرجة': 'Full paper with timer and score',
    'جدول بيظبط نفسه': 'Self-adjusting schedule', 'اللي فات بيتوزع لوحده': 'Missed work is redistributed',
    'مراجعة الأخطاء': 'Mistake review', 'السؤال الغلط يرجعلك بميعاد': 'Wrong answers come back on schedule',
    'تدريب المحادثة': 'Conversation practice', 'اسمع ورد': 'Listen and answer', 'الأقسام': 'Sections',
    'منهجي': 'My curriculum', 'كتب صفك جاهزة للمذاكرة': 'Your books ready to study', 'الشرح والفهم': 'Explain and understand',
    'اسأل عن درسك وافهمه بطريقتك': 'Ask about any lesson', 'الواجب والامتحانات': 'Homework and exams', 'حل واجبك واختبر نفسك': 'Solve and test yourself',
    'التلخيص والملازم': 'Summaries', 'لخص درسك وجهز ملزمتك': 'Summarize your lesson', 'استوديو المنهج': 'Curriculum studio',
    'اتفرج واسمع وشوف درسك': 'Watch and listen', 'الدروس والمحاضرات': 'Lectures', 'فرّغ تسجيلك ونضّف صوته': 'Transcribe your recording',
    'الدورات': 'Courses', 'كورسات خطوة بخطوة': 'Step by step courses', 'الحفظ والمراجعة': 'Memorize and review',
    'احفظ درسك وسمعه وراجعه': 'Memorize and review', 'ألعاب المذاكرة': 'Study games', 'مملكة المذاكرة': 'Study kingdom',
    'ألعاب من دروسك': 'Games from your lessons', 'تحدي أصحابك': 'Challenge friends', 'تحدي اليوم': 'Daily challenge',
    'إنجازاتي': 'Achievements', 'كل الألعاب': 'All games', 'أدوات سريعة': 'Quick tools', 'امتحان سريع': 'Quick exam',
    'التحديات': 'Challenges', 'راجع كلماتك': 'Review your words', 'جلسة مذاكرة': 'Study session', 'غرفة المذاكرة': 'Study room',
    'ملخصي': 'My summary', 'كل الأدوات': 'All tools', 'الإعدادات': 'Settings', 'مذكرتك': 'Your notes', 'الشكل والصوت': 'Look and sound',
    'التطبيق والحساب': 'App and account', 'عنك ومذكرتك': 'About you', 'الشرح والمخرجات': 'Explanation style', 'الشكل والخط': 'Theme and font',
    'الصوت': 'Sound', 'التطبيق والمساعدة': 'App and help', 'الأسئلة الشائعة': 'FAQ', 'بلّغ عن مشكلة': 'Report a problem',
    'الإشعارات': 'Notifications', 'الأمان والنسخ الاحتياطي': 'Security and backup', 'تسجيل الخروج': 'Sign out',
    'منطقة الخطر': 'Danger zone', 'حذف الحساب': 'Delete account', 'تعديل البيانات': 'Edit profile', 'حساب جوجل': 'Google account',
    'عن التطبيق': 'About the app', 'عن ذاكر معي': 'About Zaker Ma3i', 'الباقات والاشتراك': 'Plans',
    'سياسة الخصوصية': 'Privacy policy', 'درس خلصته': 'Lessons done', 'امتحان': 'Exams', 'المتوسط': 'Average',
    'التالي': 'Next', 'السابق': 'Previous', 'رجوع للدرس': 'Back to lesson', 'امتحن نفسك في الدرس': 'Test yourself',
    'خلصت الدرس': 'Lesson finished', 'ابدا الأسئلة': 'Start questions', 'الكارت': 'Card', 'شرح': 'Explain', 'أسئلة': 'Questions',
    'فيديو': 'Video', 'ابحث': 'Search', 'بحث': 'Search', 'دوّر في مكتبتك': 'Search your library', 'المواد': 'Subjects',
    'رجّعني للتطبيق': 'Back to the app', 'إغلاق': 'Close', 'موافقة': 'Approve', 'رفض': 'Reject', 'حظر': 'Block', 'فك الحظر': 'Unblock'
  };
  var RX = [
    [/^صباح الخير يا (.+)$/, function (m) { return 'Good morning, ' + m[1]; }],
    [/^مساء الخير يا (.+)$/, function (m) { return 'Good evening, ' + m[1]; }],
    [/^هدف النهارده (.+)$/, function (m) { return "Today's goal " + m[1]; }],
    [/^رتّب مهام يومك$/, function () { return 'Plan your tasks'; }],
    [/^اكتب… «عندي امتحان بكرة» أو اسم أداة$/, function () { return 'Type… “I have an exam tomorrow” or a tool name'; }],
    [/^دوّر بالاسم أو الإيميل$/, function () { return 'Search by name or email'; }],
    [/^دوّر في مكتبتك$/, function () { return 'Search your library'; }],
    [/^مهام يومك$/, function () { return 'Your day tasks'; }],
    [/^سلسلة كل مادة$/, function () { return 'A series for every subject'; }],
    [/^كل جديد ونصايح المذاكرة أول بأول$/, function () { return 'All news and study tips'; }],
    [/^الدرس كصفحة كتاب$/, function () { return 'Lesson as a book page'; }],
    [/^الشرح الكامل$/, function () { return 'Full explanation'; }],
    [/^اختبرني$/, function () { return 'Test me'; }],
    [/^التقدم$/, function () { return 'Progress'; }]
  ];
  function lang() { try { return localStorage.getItem('v2_lang') || 'ar'; } catch (e) { return 'ar'; } }
  function setLang(l) { try { localStorage.setItem('v2_lang', l); } catch (e) { } apply(); }
  function apply() {
    var l = lang();
    document.documentElement.lang = l === 'en' ? 'en' : 'ar';
    document.documentElement.dir = l === 'en' ? 'ltr' : 'rtl';
    if (l !== 'en') { document.body.setAttribute('data-lang', 'ar'); return; }
    document.body.setAttribute('data-lang', 'en');
    walk(document.body);
  }
  function walk(node) {
    var kids = node.childNodes || [];
    for (var i = 0; i < kids.length; i++) {
      var c = kids[i];
      if (c.nodeType === 3) {
        var t = c.nodeValue, k = (t || '').trim();
        if (!k) continue;
        if (M[k]) { c.nodeValue = t.replace(k, M[k]); c.parentNode.setAttribute('data-i18n', '1'); continue; }
        for (var r = 0; r < RX.length; r++) {
          var mm = k.match(RX[r][0]);
          if (mm) { c.nodeValue = t.replace(k, RX[r][1](mm)); c.parentNode.setAttribute('data-i18n', '1'); break; }
        }
      } else if (c.nodeType === 1 && !/^(SCRIPT|STYLE|TEXTAREA|INPUT|SVG)$/.test(c.nodeName)) {
        walk(c);
      }
    }
  }
  YN.lang = lang; YN.setLang = setLang; YN.applyLang = apply;
  var t = null;
  function schedule() { clearTimeout(t); t = setTimeout(function () { try { if (lang() === 'en') walk(document.body); } catch (e) { } }, 120); }
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', apply);
  setTimeout(apply, 400);
})();
