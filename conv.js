/* ذاكر معي — تدريبات محادثة بالإنجليزي والألماني */
(function () {
  'use strict';
  var APP = document.getElementById('app');
  var YN = window.YN = window.YN || {};
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function toast(m) { if (YN.toast) return YN.toast(m); }
  var IC = {
    back: '<path d="M15 5l-7 7 7 7"/>', play: '<path d="M8 5.5l10 6.5-10 6.5z"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
    check: '<path d="M4.5 12.5l5 5L20 6.5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', chat: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H9l-5 4z"/>'
  };
  function ic(n, s, w) { s = s || 20; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }
  function top(t, s2, back) {
    return '<div class="tl-hdr"><button class="tl-back" onclick="' + (back || 'YN.go(YN.home)') + '">' + ic('back', 17) + '</button><b>' + esc(t) + '</b><span style="width:34px"></span></div>' +
      '<div class="tlw-wrap"><p class="tlw-sub">' + esc(s2) + '</p>';
  }
  var TTS = { en: 'en-US', de: 'de-DE' };
  var LBL = { en: 'English', de: 'Deutsch' };

  /* الحوارات: كل دور فيه كلام الطرف التاني + ردود الطالب */
  var SC = [
    { id: 'en-intro', lang: 'en', t: 'Introducing yourself', d: 'تعارف في أول يوم دراسة', turns: [
      { say: 'Hi! I am Omar. Are you new here?', ar: 'أهلاً! أنا عمر. إنت جديد هنا؟', q: 'What do you say?', opts: [
        { l: 'Hi Omar, yes. I am Youssef. Nice to meet you.', ok: 1, why: 'رد كامل: تحية + اسم + Nice to meet you.' },
        { l: 'I am new.', ok: 0, why: 'ناقص: مفيش تحية ولا اسم ولا رد على التعارف. الأصح: Hi Omar, yes. I am Youssef. Nice to meet you.' },
        { l: 'Yes, I new here.', ok: 0, why: 'خطأ في القاعدة: لازم am — «I am new here».' }] },
      { say: 'Nice to meet you too. What do you study?', ar: 'وأنا سعيد بمعرفتك. بتدرس إيه؟', q: 'What do you say?', opts: [
        { l: 'I study industrial secondary, plastering and drywall.', ok: 1, why: 'إجابة مباشرة بتخصصك.' },
        { l: 'I am study industrial.', ok: 0, why: '«I am study» غلط. الصح: I study industrial secondary.' },
        { l: 'Study.', ok: 0, why: 'كلمة واحدة مش إجابة كاملة.' }] },
      { say: 'Good luck! See you in class.', ar: 'بالتوفيق! أشوفك في الحصة.', q: 'What do you say?', opts: [
        { l: 'Thanks! See you.', ok: 1, why: 'رد قصير ومهذب.' },
        { l: 'Goodbye forever.', ok: 0, why: 'مبالغة وغير مناسبة.' },
        { l: 'Yes.', ok: 0, why: 'مش بيرد على الكلام.' }] }] },
    { id: 'en-work', lang: 'en', t: 'At work: asking about a task', d: 'سؤال عن مهمة في الشغل', turns: [
      { say: 'Could you finish the wall before noon?', ar: 'تقدر تخلص الحيطة قبل الضهر؟', q: 'What do you say?', opts: [
        { l: 'Yes, I can. I will finish it before noon.', ok: 1, why: 'رد واضح بالموافقة والوقت.' },
        { l: 'Yes, I finish it yesterday.', ok: 0, why: 'الماضي مش مناسب للسؤال عن المستقبل. الصح: I will finish it before noon.' },
        { l: 'Maybe.', ok: 0, why: 'غامض ومش بيرد على المطلوب.' }] },
      { say: 'Do you need any help?', ar: 'محتاج أي مساعدة؟', q: 'What do you say?', opts: [
        { l: 'Yes please, I need one more bag of plaster.', ok: 1, why: 'طلب محدد ومهذب.' },
        { l: 'No.', ok: 0, why: 'مختصر زيادة؛ الأفضل ترد وتشكر أو تطلب اللي محتاجه.' },
        { l: 'I need help you.', ok: 0, why: 'خطأ في التركيب. الصح: I need your help.' }] },
      { say: 'Anything else?', ar: 'حاجة تانية؟', q: 'What do you say?', opts: [
        { l: 'No, that is all. Thank you.', ok: 1, why: 'إغلاق مهذب للمحادثة.' },
        { l: 'That is all no thank.', ok: 0, why: 'الترتيب والكلمات غلط.' },
        { l: 'Nothing.', ok: 0, why: 'ممكن بس جاف؛ الأفضل No, that is all. Thank you.' }] }] },
    { id: 'en-dir', lang: 'en', t: 'Asking for directions', d: 'سؤال عن الطريق', turns: [
      { say: 'You look lost. Can I help you?', ar: 'شكلك تايه. أقدر أساعدك؟', q: 'What do you say?', opts: [
        { l: 'Yes, please. How do I get to the pharmacy?', ok: 1, why: 'سؤال واضح ومهذب.' },
        { l: 'Where pharmacy?', ok: 0, why: 'ناقص فعل مساعد. الصح: Where is the pharmacy?' },
        { l: 'I am lost.', ok: 0, why: 'مش سؤال عن الطريق.' }] },
      { say: 'Go straight, then turn left at the school.', ar: 'امشي على طول، وبعدين خد شمال عند المدرسة.', q: 'What do you say?', opts: [
        { l: 'Straight, then left at the school. Thank you.', ok: 1, why: 'تأكيد التعليمات بشكل صح.' },
        { l: 'Turn left then straight school.', ok: 0, why: 'الترتيب اتقلب — لازم Straight first.' },
        { l: 'Ok bye.', ok: 0, why: 'مش بيتأكد من الطريق.' }] },
      { say: 'It is next to the bakery.', ar: 'جنب المخبز.', q: 'What do you say?', opts: [
        { l: 'Got it, next to the bakery. Thanks a lot!', ok: 1, why: 'رد طبيعي.' },
        { l: 'Where bakery?', ok: 0, why: 'لو مش عارف المخبز، اسأل: Where is the bakery?' },
        { l: 'I know.', ok: 0, why: 'مش بيرد على المعلومة.' }] }] },
    { id: 'en-interview', lang: 'en', t: 'A job interview', d: 'مقابلة شغل', turns: [
      { say: 'Tell me about yourself.', ar: 'كلمني عن نفسك.', q: 'What do you say?', opts: [
        { l: 'I am a plastering student. I finished two training courses.', ok: 1, why: 'إجابة مختصرة بمؤهلك.' },
        { l: 'I am fine thank you.', ok: 0, why: 'ده رد على How are you، مش على Tell me about yourself.' },
        { l: 'I like money.', ok: 0, why: 'مش مناسب في مقابلة.' }] },
      { say: 'Why do you want this job?', ar: 'ليه عايز الشغل ده؟', q: 'What do you say?', opts: [
        { l: 'I want to improve my skills and work with a good team.', ok: 1, why: 'سبب مهني واضح.' },
        { l: 'Because I need any job.', ok: 0, why: 'ضعيف في المقابلة. الأفضل تتكلم عن مهاراتك.' },
        { l: 'I do not know.', ok: 0, why: 'إجابة سلبية.' }] },
      { say: 'Do you have any questions for me?', ar: 'عندك أي سؤال ليا؟', q: 'What do you say?', opts: [
        { l: 'Yes, what are the working hours?', ok: 1, why: 'سؤال مهني مناسب.' },
        { l: 'No questions, bye.', ok: 0, why: 'الأفضل تسأل سؤال واحد على الأقل.' },
        { l: 'How much money now?', ok: 0, why: 'أسلوب مباشر زيادة؛ الأفضل What is the salary?' }] }] },
    { id: 'en-food', lang: 'en', t: 'At a restaurant', d: 'في مطعم', turns: [
      { say: 'Good evening. A table for one?', ar: 'مساء الخير. طاولة لفرد؟', q: 'What do you say?', opts: [
        { l: 'Yes, please. A table for one.', ok: 1, why: 'رد مباشر ومهذب.' },
        { l: 'I want eat.', ok: 0, why: 'ناقص: I would like to eat, please.' },
        { l: 'One.', ok: 0, why: 'مختصر زيادة.' }] },
      { say: 'What would you like to order?', ar: 'تحب تطلب إيه؟', q: 'What do you say?', opts: [
        { l: 'I would like grilled chicken and water, please.', ok: 1, why: 'صيغة الطلب الصحيحة.' },
        { l: 'Give me chicken.', ok: 0, why: 'جاف. الأفضل I would like … please.' },
        { l: 'Chicken is good.', ok: 0, why: 'مش طلب واضح.' }] },
      { say: 'Anything to drink?', ar: 'حاجة تشربها؟', q: 'What do you say?', opts: [
        { l: 'Water, please. No ice.', ok: 1, why: 'طلب واضح.' },
        { l: 'Yes.', ok: 0, why: 'ناقص تحدد إيه.' },
        { l: 'I drink water yesterday.', ok: 0, why: 'زمن غلط.' }] }] },
    { id: 'en-shop', lang: 'en', t: 'Buying materials', d: 'شراء أدوات', turns: [
      { say: 'Can I help you find something?', ar: 'أقدر أساعدك تلاقي حاجة؟', q: 'What do you say?', opts: [
        { l: 'Yes, I am looking for a trowel.', ok: 1, why: 'طلب محدد.' },
        { l: 'I look trowel.', ok: 0, why: 'ناقص: I am looking for a trowel.' },
        { l: 'No.', ok: 0, why: 'مختصر.' }] },
      { say: 'We have two sizes. Which one do you need?', ar: 'عندنا مقاسين. محتاج أنهي؟', q: 'What do you say?', opts: [
        { l: 'The smaller one, please. How much is it?', ok: 1, why: 'اختيار + سؤال عن السعر.' },
        { l: 'Small.', ok: 0, why: 'ناقص سؤال السعر.' },
        { l: 'How much cost?', ok: 0, why: 'التركيب غلط. الصح: How much does it cost?' }] },
      { say: 'It is 120 pounds.', ar: 'بـ120 جنيه.', q: 'What do you say?', opts: [
        { l: 'That is fine. I will take it.', ok: 1, why: 'قرار شراء واضح.' },
        { l: 'Expensive very.', ok: 0, why: 'التركيب غلط: That is very expensive.' },
        { l: 'No money.', ok: 0, why: 'مش مناسب.' }] }] },

    { id: 'de-intro', lang: 'de', t: 'Sich vorstellen', d: 'تعارف بالألماني', turns: [
      { say: 'Hallo! Ich heiße Ali. Wie heißt du?', ar: 'أهلاً! اسمي علي. اسمك إيه؟', q: 'What do you say?', opts: [
        { l: 'Hallo Ali. Ich heiße Youssef.', ok: 1, why: 'رد كامل بالاسم.' },
        { l: 'Ich bin gut.', ok: 0, why: 'ده رد على Wie geht es dir، مش على الاسم.' },
        { l: 'Ich heiße du.', ok: 0, why: 'خطأ: لازم Ich heiße Youssef.' }] },
      { say: 'Freut mich. Woher kommst du?', ar: 'تشرّفت. إنت منين؟', q: 'What do you say?', opts: [
        { l: 'Ich komme aus Ägypten.', ok: 1, why: 'الصيغة الصح للسؤال Woher.' },
        { l: 'Ich bin Ägypten.', ok: 0, why: 'ناقص kommen aus: Ich komme aus Ägypten.' },
        { l: 'Aus.', ok: 0, why: 'كلمة واحدة مش إجابة.' }] },
      { say: 'Was machst du?', ar: 'بتعمل إيه؟', q: 'What do you say?', opts: [
        { l: 'Ich bin Schüler.', ok: 1, why: 'إجابة مباشرة.' },
        { l: 'Ich mache Schüler.', ok: 0, why: 'التركيب غلط. الصح: Ich bin Schüler.' },
        { l: 'Ja.', ok: 0, why: 'مش بيرد على السؤال.' }] }] },
    { id: 'de-work', lang: 'de', t: 'Auf der Arbeit', d: 'في الشغل بالألماني', turns: [
      { say: 'Kannst du die Wand heute fertig machen?', ar: 'تقدر تخلص الحيطة النهارده؟', q: 'What do you say?', opts: [
        { l: 'Ja, ich kann das heute machen.', ok: 1, why: 'رد بالموافقة والوقت.' },
        { l: 'Ja, ich mache gestern.', ok: 0, why: 'gestern ماضي؛ الصح heute.' },
        { l: 'Vielleicht.', ok: 0, why: 'غامض.' }] },
      { say: 'Brauchst du Hilfe?', ar: 'محتاج مساعدة؟', q: 'What do you say?', opts: [
        { l: 'Ja, bitte. Ich brauche einen Eimer.', ok: 1, why: 'طلب محدد ومهذب.' },
        { l: 'Nein danke, alles gut.', ok: 1, why: 'برضه صح — رفض مهذب.' },
        { l: 'Ich brauche du.', ok: 0, why: 'خطأ: Ich brauche deine Hilfe.' }] },
      { say: 'Alles klar. Bis später!', ar: 'تمام. أشوفك بعدين!', q: 'What do you say?', opts: [
        { l: 'Bis später!', ok: 1, why: 'رد طبيعي.' },
        { l: 'Guten Morgen.', ok: 0, why: 'تحية الصبح مش مناسبة هنا.' },
        { l: 'Tschüss heute nicht.', ok: 0, why: 'تركيب غلط.' }] }] },
    { id: 'de-dir', lang: 'de', t: 'Nach dem Weg fragen', d: 'سؤال عن الطريق بالألماني', turns: [
      { say: 'Entschuldigung, suchst du etwas?', ar: 'لو سمحت، بتدوّر على حاجة؟', q: 'What do you say?', opts: [
        { l: 'Ja, wo ist die Apotheke?', ok: 1, why: 'سؤال مباشر وصح.' },
        { l: 'Wo Apotheke?', ok: 0, why: 'ناقص ist: Wo ist die Apotheke?' },
        { l: 'Ich suche nichts.', ok: 0, why: 'مش بيرد على طلبك.' }] },
      { say: 'Geh geradeaus, dann links.', ar: 'امشي على طول، بعدين شمال.', q: 'What do you say?', opts: [
        { l: 'Geradeaus, dann links. Danke.', ok: 1, why: 'تأكيد صح.' },
        { l: 'Links dann geradeaus.', ok: 0, why: 'الترتيب اتقلب.' },
        { l: 'Ok tschüss.', ok: 0, why: 'مش بيتأكد.' }] },
      { say: 'Die Apotheke ist neben der Bank.', ar: 'الصيدلية جنب البنك.', q: 'What do you say?', opts: [
        { l: 'Neben der Bank. Vielen Dank!', ok: 1, why: 'رد مهذب وواضح.' },
        { l: 'Wo Bank?', ok: 0, why: 'ممكن تسأل، بس الأفضل تأكد الأول: Alles klar, danke.' },
        { l: 'Ich weiß.', ok: 0, why: 'مش بيرد على المعلومة.' }] }] },
    { id: 'de-food', lang: 'de', t: 'Im Restaurant', d: 'في مطعم بالألماني', turns: [
      { say: 'Guten Abend. Möchten Sie bestellen?', ar: 'مساء الخير. تحب تطلب؟', q: 'What do you say?', opts: [
        { l: 'Ja, ich möchte ein Wasser, bitte.', ok: 1, why: 'صيغة الطلب المهذبة.' },
        { l: 'Ich will Wasser.', ok: 0, why: 'ممكن بس جافة؛ الأفضل ich möchte … bitte.' },
        { l: 'Wasser gut.', ok: 0, why: 'مش طلب.' }] },
      { say: 'Sonst noch etwas?', ar: 'حاجة تانية؟', q: 'What do you say?', opts: [
        { l: 'Nein danke, das ist alles.', ok: 1, why: 'إغلاق مهذب.' },
        { l: 'Nein.', ok: 0, why: 'مختصر؛ الأفضل Nein danke, das ist alles.' },
        { l: 'Etwas nichts.', ok: 0, why: 'تركيب غلط.' }] },
      { say: 'Das macht zwölf Euro.', ar: 'الحساب 12 يورو.', q: 'What do you say?', opts: [
        { l: 'Hier bitte. Stimmt so.', ok: 1, why: 'طبيعي جدًا في ألمانيا (الباقي ليك).' },
        { l: 'Ich habe kein.', ok: 0, why: 'ناقص: Ich habe kein Geld.' },
        { l: 'Zwölf.', ok: 0, why: 'مش بيرد.' }] }] },
    { id: 'de-shop', lang: 'de', t: 'Im Baumarkt', d: 'في محل أدوات بالألماني', turns: [
      { say: 'Kann ich Ihnen helfen?', ar: 'أقدر أساعد حضرتك؟', q: 'What do you say?', opts: [
        { l: 'Ja, ich suche eine Kelle.', ok: 1, why: 'طلب محدد.' },
        { l: 'Ich suche Kelle ein.', ok: 0, why: 'ترتيب غلط: eine Kelle.' },
        { l: 'Nein.', ok: 0, why: 'مختصر.' }] },
      { say: 'Welche Größe brauchen Sie?', ar: 'محتاج مقاس إيه؟', q: 'What do you say?', opts: [
        { l: 'Die kleinere, bitte. Was kostet sie?', ok: 1, why: 'اختيار + سؤال سعر.' },
        { l: 'Klein.', ok: 0, why: 'ناقص السؤال عن السعر.' },
        { l: 'Was kosten?', ok: 0, why: 'ناقص الفاعل: Was kostet sie?' }] },
      { say: 'Sie kostet acht Euro.', ar: 'بـ8 يورو.', q: 'What do you say?', opts: [
        { l: 'Gut, ich nehme sie.', ok: 1, why: 'قرار شراء.' },
        { l: 'Sehr teuer.', ok: 0, why: 'ممكن، بس مش بيرد على البيع.' },
        { l: 'Ich nehme nicht.', ok: 0, why: 'تركيب غلط.' }] }] }
  ];

  function say(text, lang) {
    try {
      if (!window.speechSynthesis) return toast('الصوت مش مدعوم على الجهاز');
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = TTS[lang] || 'en-US';
      u.rate = 0.88;
      speechSynthesis.speak(u);
    } catch (e) { toast('الصوت مش متاح'); }
  }
  YN.say = say;

  function doneKey(id) { return 'v2_conv_' + id; }
  function doneTurns(id) { return JS(doneKey(id), []); }
  function markTurn(id, n) { var d = doneTurns(id); if (d.indexOf(n) < 0) d.push(n); LS(doneKey(id), JSON.stringify(d)); }

  YN.conv = function () {
    YN.go(function () {
      var h = top('تدريب المحادثة', 'اسمع الطرف التاني، ورد عليه — والتطبيق يقولك ردك صح ولا محتاج تعديل.');
      ['en', 'de'].forEach(function (lang) {
        var list = SC.filter(function (x) { return x.lang === lang; });
        h += '<div class="lb-unit" style="direction:rtl"><b>' + LBL[lang] + '</b><small>' + list.length + ' موقف</small></div>';
        h += '<div class="lb-list">' + list.map(function (x) {
          var done = doneTurns(x.id).length, tot = x.turns.length;
          return '<button class="lb-row' + (done >= tot ? ' on' : '') + '" onclick="YN.convOpen(\'' + x.id + '\')">' +
            '<span class="lb-ic">' + ic(done >= tot ? 'check' : 'chat', 17) + '</span>' +
            '<span class="lb-t"><b dir="ltr" style="unicode-bidi:isolate">' + esc(x.t) + '</b><small>' + esc(x.d) + ' · ' + done + '/' + tot + '</small></span>' +
            '<i class="lb-go">›</i></button>' +
            '<button class="cv-voicebtn" onclick="YN.convVoiceStart(\'' + x.id + '\')">' + ic('mic', 14) + '</button>';
        }).join('') + '</div>';
      });
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };

  var C = { id: null, n: 0, shown: 0, last: null };
  function byId(id) { var f = null; SC.forEach(function (x) { if (x.id === id) f = x; }); return f; }
  YN.convOpen = function (id) { C = { id: id, n: 0, shown: 0, last: null }; convTurn(); };

  function convTurn() {
    var s = byId(C.id); if (!s) return;
    var t = s.turns[C.n];
    if (!t) return convEnd(s);
    YN.go(function () {
      var h = top(s.t, LBL[s.lang] + ' · ' + (C.n + 1) + ' من ' + s.turns.length, 'YN.conv()');
      h += '<div class="cv-thread">';
      for (var i = 0; i < C.n; i++) {
        var p = s.turns[i];
        h += '<div class="cv-b them" dir="ltr">' + esc(p.say) + '</div>';
        if (p.picked) h += '<div class="cv-b me" dir="ltr">' + esc(p.picked) + '</div>';
      }
      h += '<div class="cv-b them" dir="ltr">' + esc(t.say) + '<button class="cv-play" onclick="YN.say(' + JSON.stringify(t.say).replace(/"/g, '&quot;') + ',\'' + s.lang + '\')">' + ic('play', 13) + '</button></div>';
      h += '<div class="cv-ar">' + esc(t.ar) + '</div>';
      h += '</div>';
      h += '<div class="lb-card"><b>' + esc(t.q) + '</b><div class="lb-opts">' + t.opts.map(function (o, n) {
        return '<button class="lb-opt" dir="ltr" style="text-align:left" onclick="YN.convPick(' + n + ')">' + esc(o.l) + '</button>';
      }).join('') + '</div></div>';
      if (C.last) {
        h += '<div class="cv-fb ' + (C.last.ok ? 'ok' : 'no') + '"><b>' + (C.last.ok ? 'إجابة صح' : 'محتاج تعديل') + '</b>' +
          '<p>' + esc(C.last.why) + '</p>' +
          '<button class="cv-say" onclick="YN.say(' + JSON.stringify(C.last.l).replace(/"/g, '&quot;') + ',\'' + s.lang + '\')">' + ic('mic', 14) + ' اسمع الرد الصح</button></div>';
        h += '<button class="pr-btn" onclick="YN.convNext()">' + (C.n >= s.turns.length - 1 ? 'خلّص الموقف' : 'الدور اللي بعده') + '</button>';
      }
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
      if (C.shown === 0) { C.shown = 1; say(t.say, s.lang); }
    });
  }

  YN.convPick = function (n) {
    var s = byId(C.id); if (!s) return;
    var t = s.turns[C.n], o = t.opts[n];
    C.last = { ok: !!o.ok, why: o.why, l: o.l };
    t.picked = o.l;
    if (o.ok) markTurn(C.id, C.n);
    convTurn();
  };
  YN.convNext = function () {
    C.n++; C.last = null; C.shown = 0;
    convTurn();
  };
  function convEnd(s) {
    YN.go(function () {
      var done = doneTurns(s.id).length;
      var h = top('خلصت الموقف', s.t, 'YN.conv()');
      h += '<div class="lb-res"><span class="lb-dot" style="background:#0F6E56"></span><b>' + done + ' من ' + s.turns.length + ' رد صح</b></div>';
      h += '<div class="lb-card"><b>نصيحة</b><div class="lb-line">اسمع الجملة أكتر من مرة، وبعدين قولها بصوت عالي قبل ما تختار الرد.</div></div>';
      h += '<button class="pr-btn" onclick="YN.convOpen(\'' + s.id + '\')">أعد الموقف</button>' +
        '<button class="pr-btn ghost" onclick="YN.conv()">مواقف تانية</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }

  /* ============ الوضع الصوتي: ميكروفون + رد بالصوت ============ */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  var V = { id: null, n: 0, rec: null, listening: false, said: '', ok: null, why: '', tries: 0 };
  function norm(t) { return String(t || '').toLowerCase().replace(/[.,!?؟،؛:'"()\-]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function tokens(t) { return norm(t).split(' ').filter(function (x) { return x.length > 2; }); }
  function matchScore(said, target) {
    var a = tokens(said), b = tokens(target);
    if (!b.length) return 0;
    var hit = 0;
    b.forEach(function (w) { if (a.indexOf(w) >= 0) hit++; });
    return hit / b.length;
  }
  YN.voiceSupport = function () { return !!SR; };

  YN.convVoice = function (id, n) {
    V = { id: id, n: n || 0, rec: null, listening: false, said: '', ok: null, why: '', tries: 0 };
    voiceTurn(true);
  };

  function voiceTurn(autoplay) {
    var s = byId(V.id); if (!s) return;
    var t = s.turns[V.n];
    if (!t) return voiceEnd(s);
    YN.go(function () {
      var h = top('محادثة صوتية', LBL[s.lang] + ' · ' + (V.n + 1) + ' من ' + s.turns.length, 'YN.conv()');
      h += '<div class="cv-thread">';
      for (var i = 0; i < V.n; i++) {
        var p = s.turns[i];
        h += '<div class="cv-b them" dir="ltr">' + esc(p.say) + '</div>';
        if (p.spoken) h += '<div class="cv-b me" dir="ltr">' + esc(p.spoken) + '</div>';
      }
      h += '<div class="cv-b them" dir="ltr">' + esc(t.say) + '<button class="cv-play" onclick="YN.say(' + JSON.stringify(t.say).replace(/"/g, '&quot;') + ',\'' + s.lang + '\')">' + ic('play', 13) + '</button></div>';
      h += '<div class="cv-ar">' + esc(t.ar) + '</div>';
      h += '</div>';

      h += '<div class="vv-box">' +
        '<button class="vv-mic' + (V.listening ? ' on' : '') + '" id="vvMic" onclick="YN.voiceListen()">' + ic('mic', 26, 2) + '</button>' +
        '<b id="vvState">' + (V.listening ? 'بسمعك… اتكلم' : 'دوس على المايك واتكلم') + '</b>' +
        '<small id="vvHint">' + (SR ? 'اتكلم ' + (s.lang === 'de' ? 'بالألماني' : 'بالإنجليزي') + ' — التطبيق هيسمعك ويقولك ردك صح ولا لأ' : 'المتصفح ده مش بيدعم المايك — استخدم الاختيارات تحت') + '</small>' +
        (V.said ? '<div class="vv-said" dir="ltr">' + esc(V.said) + '</div>' : '') +
        '</div>';

      if (V.ok !== null) {
        h += '<div class="cv-fb ' + (V.ok ? 'ok' : 'no') + '"><b>' + (V.ok ? 'ردك صح — تمام' : 'محتاج تعديل') + '</b>' +
          '<p>' + esc(V.why) + '</p>' +
          '<button class="cv-say" onclick="YN.say(' + JSON.stringify(t.opts.filter(function (o) { return o.ok; })[0].l).replace(/"/g, '&quot;') + ',\'' + s.lang + '\')">' + ic('mic', 14) + ' اسمع الرد الصح</button></div>';
        h += '<button class="pr-btn" onclick="YN.voiceNext()">' + (V.n >= s.turns.length - 1 ? 'خلّص الموقف' : 'الدور اللي بعده') + '</button>';
      }

      h += '<div class="vv-type"><input id="vvTxt" dir="ltr" placeholder="' + (s.lang === 'de' ? 'Schreib deine Antwort…' : 'Type your answer…') + '" onkeydown="if(event.key===\'Enter\')YN.voiceType()"><button onclick="YN.voiceType()">ابعت</button></div>';
      h += '<div class="vv-fallback"><b>أو اختار رد:</b><div class="lb-opts">' + t.opts.map(function (o, n2) {
        return '<button class="lb-opt" dir="ltr" style="text-align:left" onclick="YN.voicePick(' + n2 + ')">' + esc(o.l) + '</button>';
      }).join('') + '</div></div>';
      h += '</div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
      if (autoplay) setTimeout(function () { say(t.say, s.lang); }, 350);
    });
  }

  YN.voiceListen = function () {
    var s = byId(V.id); if (!s) return;
    if (!SR) return toast('المتصفح مش بيدعم المايك');
    try {
      if (V.rec) { try { V.rec.stop(); } catch (e) { } }
      var rec = new SR();
      V.rec = rec;
      rec.lang = TTS[s.lang];
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 1;
      V.listening = true; V.said = ''; V.ok = null; V.err = 0;
      paintVoice('بسمعك… اتكلم');
      rec.onresult = function (e) {
        var txt = '';
        for (var i = e.resultIndex; i < e.results.length; i++) txt += e.results[i][0].transcript;
        V.said = txt.trim();
        var el = document.querySelector('.vv-said');
        if (el) el.textContent = V.said; else {
          var box = document.querySelector('.vv-box');
          if (box) { var d = document.createElement('div'); d.className = 'vv-said'; d.dir = 'ltr'; d.textContent = V.said; box.appendChild(d); }
        }
        if (e.results[e.results.length - 1].isFinal) { V.listening = false; gradeVoice(); }
      };
      rec.onerror = function (e) {
        V.listening = false;
        var msg = e.error === 'not-allowed' ? 'المايك مقفول — اسمح بالوصول من إعدادات المتصفح'
          : e.error === 'audio-capture' ? 'مفيش مايك متاح على الجهاز ده — اكتب ردك تحت'
          : e.error === 'network' ? 'السماع محتاج إنترنت — اكتب ردك تحت أو جرّب تاني'
          : 'مش سامع — دوس تاني';
        V.err = 1; paintVoice(msg);
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') toast('اسمح بالمايك من المتصفح');
      };
      rec.onend = function () { V.listening = false; if (V.ok === null && !V.err) paintVoice('دوس على المايك واتكلم تاني'); };
      if (window.__cvSim) { V.said = window.__cvSim; rec.start(); V.listening = false; gradeVoice(); return; }
      rec.start();
      paintVoice('بسمعك… اتكلم');
    } catch (e) { toast('المايك مش متاح: ' + (e && e.message ? e.message : '')); }
  };

  function paintVoice(state) {
    var m = document.getElementById('vvMic'), s2 = document.getElementById('vvState');
    if (m) m.className = 'vv-mic' + (V.listening ? ' on' : '');
    if (s2 && state) s2.textContent = state;
  }

  function gradeVoice() {
    var s = byId(V.id); if (!s) return;
    var t = s.turns[V.n];
    var best = null, bestScore = 0;
    t.opts.forEach(function (o) {
      var sc = matchScore(V.said, o.l);
      if (sc > bestScore) { bestScore = sc; best = o; }
    });
    V.tries++;
    if (best && best.ok && bestScore >= 0.5) {
      V.ok = true;
      V.why = 'قولت: «\u2068' + V.said + '\u2069» — ده قريب جدًا من الرد الصح: \u2068' + best.l + '\u2069';
      t.spoken = V.said;
      markTurn(V.id, V.n);
      var praise = s.lang === 'de' ? 'Sehr gut!' : 'Good job!';
      setTimeout(function () { say(praise, s.lang); }, 250);
    } else if (best && !best.ok && bestScore >= 0.5) {
      V.ok = false;
      V.why = best.why;
    } else {
      V.ok = false;
      var right = t.opts.filter(function (o) { return o.ok; })[0];
      V.why = 'مش واضح إن ده الرد المناسب. الأصح: «\u2068' + right.l + '\u2069» — ' + right.why;
    }
    voiceTurn(false);
  }

  YN.voiceType = function () {
    var el = document.getElementById('vvTxt');
    if (!el || !el.value.trim()) return;
    V.said = el.value.trim();
    gradeVoice();
  };
  YN.voicePick = function (n) {
    var s = byId(V.id); if (!s) return;
    var t = s.turns[V.n], o = t.opts[n];
    V.ok = !!o.ok; V.why = o.why; V.said = o.l; t.spoken = o.l;
    if (o.ok) markTurn(V.id, V.n);
    voiceTurn(false);
  };
  YN.voiceNext = function () {
    V.n++; V.ok = null; V.said = ''; V.why = ''; V.tries = 0;
    voiceTurn(true);
  };
  function voiceEnd(s) {
    YN.go(function () {
      var done = doneTurns(s.id).length;
      var h = top('خلصت المحادثة الصوتية', s.t, 'YN.conv()');
      h += '<div class="lb-res"><span class="lb-dot" style="background:#0F6E56"></span><b>' + done + ' من ' + s.turns.length + ' رد صح</b></div>';
      h += '<div class="lb-card"><b>نصيحة</b><div class="lb-line">اسمع الجملة، بعدين اتكلم على راحتك — مش لازم بسرعة. التطبيق بيسمعك ويقولك لو النطق محتاج تعديل.</div></div>';
      h += '<button class="pr-btn" onclick="YN.convVoice(\'' + s.id + '\')">أعد المحادثة بالصوت</button>' +
        '<button class="pr-btn ghost" onclick="YN.conv()">مواقف تانية</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
  /* زر الوضع الصوتي في قائمة المواقف */
  YN.convVoiceStart = function (id) { YN.convVoice(id, 0); };
})();
