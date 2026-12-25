/* ذاكر معي — الشرح التفصيلي + كوميك الملخص (نسخة تجريبية: درس النسبة والتناسب) */
(function () {
  'use strict';
  var APP = document.getElementById('app');
  var YN = window.YN = window.YN || {};
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function toast(m) { if (YN.toast) return YN.toast(m); }
  var IC = { back: '<path d="M15 5l-7 7 7 7"/>', book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H19v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M8 8h7M8 12h7"/>', art: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M8 11l3 3 2.5-2.5L18 16"/><circle cx="9" cy="8.5" r="1.2"/>' };
  function ic(n, s, w) { s = s || 20; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }
  function top(t, s2, back) {
    return '<div class="tl-hdr"><button class="tl-back" onclick="' + (back || 'YN.go(YN.home)') + '">' + ic('back', 17) + '</button><b>' + esc(t) + '</b><span style="width:34px"></span></div>' +
      '<div class="tlw-wrap"><p class="tlw-sub">' + esc(s2) + '</p>';
  }

  /* ===== الشرح التفصيلي ===== */
  var DEEP = window.DEEP = window.DEEP || {};
  DEEP['0-0-0'] = {
    title: 'Ratio and Proportion',
    mins: 9,
    sections: [
      { h: '1. What a ratio really is', p: 'A ratio compares two quantities of the same kind and the same units. We write it as x : y or as the fraction x/y. The first number is the antecedent and the second is the consequent. Because the units are the same, a ratio has no unit at all — 3 kg : 5 kg is just 3 : 5.', ex: 'In a class there are 12 boys and 18 girls. The ratio of boys to girls is 12 : 18 = 2 : 3.' },
      { h: '2. Simplifying a ratio', p: 'Multiply or divide both terms by the same non-zero number and the ratio does not change. To simplify, divide both terms by their greatest common factor.', ex: '24 : 36 ÷ 12 → 2 : 3. Same ratio, smaller numbers.' },
      { h: '3. Ratio with different units', p: 'If the units differ you must convert first. A ratio only works between quantities of the same kind, so 50 piastres : 3 pounds becomes 50 : 300 = 1 : 6.', ex: '20 minutes : 2 hours → 20 : 120 = 1 : 6.' },
      { h: '4. Proportion: two equal ratios', p: 'A proportion says two ratios are equal: a/b = c/d. The outer terms a and d are the extremes, the inner terms b and c are the means. In any proportion the product of the extremes equals the product of the means: ad = bc. This is called cross multiplication and it is the tool you use in almost every proportion question.', ex: '3/4 = x/12 ⇒ 3 × 12 = 4 × x ⇒ 36 = 4x ⇒ x = 9.' },
      { h: '5. The fourth proportional', p: 'If you know three terms of a proportion you can always find the fourth: d = bc/a. Read the question carefully to see which term is missing — the wording "the fourth proportional to a, b, c" always means d.', ex: 'The fourth proportional to 2, 5, 8 is d = (5 × 8)/2 = 20.' },
      { h: '6. Adding the same number to both terms', p: 'A common exam question: what number must be added to both terms of a : b so the ratio becomes c : d? Add x to both terms, write the new ratio as an equation, then cross multiply and solve for x.', ex: 'What number added to both terms of 7 : 11 gives 3 : 4? (7 + x)/(11 + x) = 3/4 ⇒ 4(7 + x) = 3(11 + x) ⇒ 28 + 4x = 33 + 3x ⇒ x = 5.' },
      { h: '7. Sharing in a given ratio', p: 'To divide an amount in the ratio a : b, add the parts (a + b), divide the total by that sum to get one part, then multiply by each share.', ex: 'Share 240 pounds between two workers in the ratio 3 : 5. Parts = 8, one part = 30, shares = 90 and 150 pounds.' },
      { h: '8. Mistakes to avoid', p: 'Do not mix units inside a ratio. Do not add the same number to the numerator only. And remember that simplifying a ratio changes the numbers but never the comparison — if you simplify you must simplify both terms by the same factor.' }
    ],
    comic: {
      title: 'The lesson in 4 panels',
      art: [
        { img: 'img/comic/0-0-0/p1.webp', w: 760, h: 265, cap: 'A ratio compares two quantities of the same kind.', ar: 'النسبة بتقارن كميتين من نفس النوع.' },
        { img: 'img/comic/0-0-0/p2.webp', w: 760, h: 382, cap: 'Balance 12 blocks against 18 blocks.', ar: 'الميزان: 12 مكعب مقابل 18 مكعب.' },
        { img: 'img/comic/0-0-0/p3.webp', w: 760, h: 405, cap: 'Divide both sides by 6: 2 blocks against 3.', ar: 'نقسم الطرفين على 6: 2 مقابل 3 — نفس النسبة.' },
        { img: 'img/comic/0-0-0/p4.webp', w: 760, h: 407, cap: 'Cross multiply, solve for x, then check.', ar: 'اضرب الطرفين في الوسطين، طلّع x، وتأكد من إجابتك.' }
      ],
      formula: 'a/b = c/d  ⇒  ad = bc'
    }  };

  /* ===== رسم الكوميك: SVG خفيف بدون أي صور ===== */
  function face(kind) {
    var hair = kind === 'a' ? '#14302A' : '#5A3B1E';
    return '<g>' +
      '<circle cx="60" cy="66" r="30" fill="#F6D9B8"/>' +
      '<path d="M30 60c0-18 13-30 30-30s30 12 30 30c-8-8-18-11-30-11s-22 3-30 11z" fill="' + hair + '"/>' +
      '<circle cx="49" cy="66" r="3.2" fill="#14302A"/><circle cx="71" cy="66" r="3.2" fill="#14302A"/>' +
      '<path d="M52 78c5 4 11 4 16 0" stroke="#B4552A" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '</g>';
  }
  function panelSVG(p, n) {
    var bubble = esc(p.bubble);
    var bubbleW = Math.min(230, 60 + bubble.length * 7.2);
    var flip = p.who === 'b';
    return '<svg class="cm-panel" viewBox="0 0 300 220" role="img" aria-label="' + esc(p.cap) + '">' +
      '<rect x="0" y="0" width="300" height="220" rx="16" fill="#F7FBF9"/>' +
      '<rect x="10" y="10" width="280" height="200" rx="12" fill="#fff" stroke="#DCEBE4"/>' +
      '<g transform="translate(' + (flip ? 200 : 20) + ',44) scale(0.9)">' + face(p.who) + '</g>' +
      '<g transform="translate(' + (flip ? 20 : 108) + ',26)">' +
      '<rect x="0" y="0" width="' + bubbleW + '" height="46" rx="12" fill="#EAF3F0" stroke="#CFE9DE"/>' +
      '<path d="M18 46l-8 12 20-12z" fill="#EAF3F0" stroke="#CFE9DE"/>' +
      '<text x="12" y="29" font-size="13" fill="#0F6E56" font-family="system-ui,sans-serif" direction="ltr">' + bubble + '</text>' +
      '</g>' +
      '<text x="150" y="182" font-size="11.5" text-anchor="middle" fill="#5C6B72" font-family="system-ui,sans-serif">' + esc(p.cap).slice(0, 58) + '</text>' +
      '<text x="150" y="200" font-size="9" text-anchor="middle" fill="#9AA8A4" font-family="system-ui,sans-serif">' + n + '</text>' +
      '</svg>';
  }
  YN.comic = function (i, j, k) {
    var key = i + '-' + j + '-' + k, d = DEEP[key];
    if (!d || !d.comic) { toast('الكوميك لسه على الدرس التجريبي'); return; }
    YN.go(function () {
      var h = top('كوميك الدرس', d.title + ' — ' + d.comic.title, 'YN.go(function(){YN.lesson(' + i + ',' + j + ',' + k + ')})');
      if (d.comic.art) {
        h += '<div class="cm-art">' + d.comic.art.map(function (a, n) {
          return '<figure class="cm-fig"><img src="' + a.img + '" width="' + a.w + '" height="' + a.h + '" loading="lazy" alt="' + esc(a.cap) + '">' +
            '<figcaption><b>' + (n + 1) + '</b><span class="cm-cap"><i dir="ltr">' + esc(a.cap) + '</i>' + (a.ar ? '<em>' + esc(a.ar) + '</em>' : '') + '</span></figcaption></figure>';
        }).join('') + '</div>';
        if (d.comic.formula) h += '<div class="cm-formula" dir="ltr">' + esc(d.comic.formula) + '</div>';
      } else {
        h += '<div class="cm-wrap">' + d.comic.panels.map(function (p, n) { return panelSVG(p, n + 1); }).join('') + '</div>';
      }
      h += '<div class="cm-note">الرسومات متولدة بـ Gemini على حسابك، ومضغوطة ومحمّلة من ملفات البرنامج — بتشتغل أوفلاين وحجمها 9 كيلوبايت.</div>';
      h += '<button class="pr-btn" onclick="YN.go(function(){YN.lesson(' + i + ',' + j + ',' + k + ',\'شرح\')})">' + ic('book', 16) + ' اقرا الشرح التفصيلي</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };

  /* ===== الشرح التفصيلي كشاشة ===== */
  YN.deepExplain = function (i, j, k) {
    var key = i + '-' + j + '-' + k, d = DEEP[key];
    if (!d) return null;
    var h = top('الشرح التفصيلي', d.title + ' · ' + d.mins + ' دقايق قراية', 'YN.go(function(){YN.lesson(' + i + ',' + j + ',' + k + ')})');
    h += '<div class="dp-meta"><b>' + d.sections.length + ' أقسام</b><small>شرح كامل بأمثلة محلولة</small></div>';
    h += d.sections.map(function (s) {
      return '<div class="dp-sec"><b dir="ltr">' + esc(s.h) + '</b><p dir="ltr">' + esc(s.p) + '</p>' +
        (s.ex ? '<div class="dp-ex" dir="ltr"><span>Example</span>' + esc(s.ex) + '</div>' : '') + '</div>';
    }).join('');
    h += '<button class="pr-btn" onclick="YN.comic(' + i + ',' + j + ',' + k + ')">' + ic('art', 16) + ' شوف الكوميك</button></div>';
    APP.innerHTML = h; window.scrollTo(0, 0);
    return true;
  };
  YN.hasDeep = function (i, j, k) { return !!DEEP[i + '-' + j + '-' + k]; };
})();
