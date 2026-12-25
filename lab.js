/* ذاكر معي — Chemistry Lab: interactive experiments on the Chemistry curriculum (4 units) */
(function () {
  'use strict';
  var APP = document.getElementById('app');
  var YN = window.YN = window.YN || {};
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function JS(k, d) { try { var v = JSON.parse(LS(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function fx(str) {
    var t = String(str == null ? '' : str);
    var i = -1, n;
    for (n = 0; n < t.length; n++) { if (/[A-Za-z]/.test(t[n])) { i = n; break; } }
    if (i < 0) return esc(t);
    var j = -1;
    for (n = t.length - 1; n >= i; n--) { if (/[A-Za-z0-9\u2080-\u2089\u2070-\u207F)\]]/.test(t[n])) { j = n; break; } }
    if (j < i) j = t.length - 1;
    while (i > 0 && /[0-9=\u00d7\u00f7\u21d2+\-.,()\s\u2080-\u2089]/.test(t[i - 1])) i--;
    var pre = t.slice(0, i), mid = t.slice(i, j + 1), post = t.slice(j + 1);
    function sub(x) { return x.replace(/[\u2080-\u2089]/g, function (c) { return '<sub>' + ('\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089'.indexOf(c)) + '</sub>'; }); }
    if (pre) pre = pre.replace(/\s+$/, '') + ' ';
    return (pre ? esc(pre) : '') + '<span class="fx-ltr" dir="ltr">' + sub(esc(mid)) + '</span>' + (post ? (/^[.,:;!?)\]]/.test(post.replace(/^\s+/, '')) ? '' : ' ') + esc(post.replace(/^\s+/, '')) : '');
  }
  function toast(m) { if (YN.toast) return YN.toast(m); }
  var IC = {
    back: '<path d="M15 5l-7 7 7 7"/>', flask: '<path d="M9 3.5h6M10.5 3.5v5L5.6 18a2 2 0 0 0 1.8 3h9.2a2 2 0 0 0 1.8-3l-4.9-9.5v-5"/><path d="M7.5 14h9"/>',
    check: '<path d="M4.5 12.5l5 5L20 6.5"/>', book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H19v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M8 8h7M8 12h7"/>',
    play: '<path d="M8 5.5l10 6.5-10 6.5z"/>', drop: '<path d="M12 3.5s5 5.6 5 9a5 5 0 0 1-10 0c0-3.4 5-9 5-9z"/>'
  };
  function ic(n, s, w) { s = s || 20; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }
  function top(t, s2, back) {
    return '<div class="tl-hdr"><button class="tl-back" onclick="' + (back || 'YN.go(YN.home)') + '">' + ic('back', 17) + '</button><b dir="ltr" style="unicode-bidi:isolate">' + esc(t) + '</b><span style="width:34px"></span></div>' +
      '<div class="tlw-wrap lb-en"><p class="tlw-sub" dir="ltr">' + esc(s2) + '</p>';
  }
  var CI = 1;
  function U() { try { return (window.S[CI].u) || []; } catch (e) { return []; } }
  function lessonTitle(j, k) { try { return window.S[CI].u[j].l[k][0]; } catch (e) { return ''; } }
  function doneMap() { return JS('v2_lab', {}); }
  function markDone(id) { var d = doneMap(); d[id] = Date.now(); LS('v2_lab', JSON.stringify(d)); }

  var EXP = [
    {
      id: 'flame', j: 0, k: 2, t: 'Flame Test', goal: 'Identify a metal from the colour it gives in a flame.',
      steps: [{
        q: 'Dip the wire in a salt solution and hold it in the burner flame. Which salt do you test?',
        opts: [{ l: 'Sodium chloride NaCl', v: 'Na' }, { l: 'Potassium chloride KCl', v: 'K' }, { l: 'Copper sulfate CuSO\u2084', v: 'Cu' }, { l: 'Calcium chloride CaCl\u2082', v: 'Ca' }]
      }],
      calc: function (st) {
        var M = { Na: ['golden yellow', '#F2C230', 'Sodium'], K: ['lilac (pale violet)', '#9B7BD4', 'Potassium'], Cu: ['blue-green', '#1FA37A', 'Copper'], Ca: ['brick red', '#CF3A4E', 'Calcium'] };
        var m = M[st[0]] || M.Na;
        return { color: m[1], head: 'Colour: ' + m[0], lines: ['Sample: ' + m[2], 'Each metal gives its own wavelength when its electrons are excited and fall back to their ground level.'] };
      }
    },
    {
      id: 'ion', j: 0, k: 1, t: 'Ionization Energy Trend', goal: 'Measure ionization energy and see the trend across a period.',
      steps: [{
        q: 'Pick the first element to measure (Period 3):',
        opts: [{ l: 'Na (11)', v: 'Na' }, { l: 'Mg (12)', v: 'Mg' }, { l: 'Al (13)', v: 'Al' }, { l: 'Cl (17)', v: 'Cl' }]
      }, {
        q: 'Pick a second element to compare:',
        opts: [{ l: 'Na', v: 'Na' }, { l: 'Mg', v: 'Mg' }, { l: 'Al', v: 'Al' }, { l: 'Cl', v: 'Cl' }]
      }],
      calc: function (st) {
        var V = { Na: 496, Mg: 738, Al: 578, Cl: 1251 };
        var a = V[st[0]] || 496, b = V[st[1]] || 738;
        var hi = a > b ? st[0] : st[1];
        return {
          head: Math.max(a, b) + ' kJ/mol is higher',
          lines: ['Ionization energy of ' + st[0] + ' = ' + a + ' kJ/mol', 'Ionization energy of ' + st[1] + ' = ' + b + ' kJ/mol',
            'Higher value: ' + hi + ' — smaller atomic radius means a stronger pull from the nucleus.',
            'Note: Al is lower than Mg because aluminium\u2019s outer electron sits in a 3p sublevel, further away and easier to remove.']
        };
      }
    },
    {
      id: 'ox', j: 0, k: 3, t: 'Oxidation Numbers', goal: 'Work out the oxidation number of an element inside a compound.',
      steps: [{ q: 'Choose the compound:', opts: [{ l: 'KMnO\u2084', v: 'KMnO4' }, { l: 'H\u2082SO\u2084', v: 'H2SO4' }, { l: 'K\u2082Cr\u2082O\u2087', v: 'K2Cr2O7' }] }],
      calc: function (st) {
        if (st[0] === 'KMnO4') return { head: 'Mn = +7', lines: ['K = +1 (alkali metal)', 'O = \u22122 \u00d7 4 = \u22128', '+1 + x \u2212 8 = 0 \u21d2 x = +7'] };
        if (st[0] === 'H2SO4') return { head: 'S = +6', lines: ['H = +1 \u00d7 2 = +2', 'O = \u22122 \u00d7 4 = \u22128', '+2 + x \u2212 8 = 0 \u21d2 x = +6'] };
        return { head: 'Cr = +6', lines: ['K = +1 \u00d7 2 = +2', 'O = \u22122 \u00d7 7 = \u221214', '+2 + 2x \u2212 14 = 0 \u21d2 2x = 12 \u21d2 x = +6'] };
      }
    },
    {
      id: 'conc', j: 1, k: 0, t: 'Preparing a Standard Solution', goal: 'Weigh the solute, make up the volume, then calculate molarity.',
      steps: [
        { q: 'Choose the solute:', opts: [{ l: 'NaCl (M = 58.5)', v: '58.5' }, { l: 'NaOH (M = 40)', v: '40' }, { l: 'CuSO\u2084 (M = 160)', v: '160' }] },
        { q: 'Mass to weigh (grams):', opts: [{ l: '2 g', v: '2' }, { l: '5 g', v: '5' }, { l: '10 g', v: '10' }] },
        { q: 'Volumetric flask size:', opts: [{ l: '250 mL', v: '0.25' }, { l: '500 mL', v: '0.5' }, { l: '1000 mL', v: '1' }] }
      ],
      calc: function (st) {
        var M = parseFloat(st[0]), m = parseFloat(st[1]), v = parseFloat(st[2]);
        var n = m / M, c = n / v;
        return { head: 'Concentration = ' + c.toFixed(3) + ' M', lines: ['Moles = ' + m + ' \u00f7 ' + M + ' = ' + n.toFixed(3) + ' mol', 'Concentration = moles \u00f7 volume in litres = ' + n.toFixed(3) + ' \u00f7 ' + v + ' = ' + c.toFixed(3) + ' M'] };
      }
    },
    {
      id: 'sat', j: 1, k: 1, t: 'Saturated or Supersaturated', goal: 'Add solute in portions and classify the solution.',
      steps: [{
        q: 'You add sugar to 100 mL of water in portions. When did solid start settling at the bottom?',
        opts: [{ l: 'After 20 g — still dissolving quickly', v: 'under' }, { l: 'After 200 g — crystals collecting at the bottom', v: 'sat' }, { l: 'I heated it, then cooled it and crystals appeared', v: 'super' }]
      }],
      calc: function (st) {
        if (st[0] === 'under') return { head: 'Unsaturated solution', lines: ['It can still dissolve more solute at the same temperature.'] };
        if (st[0] === 'sat') return { head: 'Saturated solution', lines: ['It holds the maximum solute at this temperature; any extra settles out.'] };
        return { head: 'Supersaturated solution', lines: ['It was saturated hot, then cooled — so it holds more than the saturation limit, and any disturbance starts crystallisation.'] };
      }
    },
    {
      id: 'tit', j: 1, k: 3, t: 'Acid\u2013Base Titration', goal: 'Add base dropwise to the endpoint, then calculate the acid concentration.',
      steps: [
        { q: 'Choose the indicator:', opts: [{ l: 'Phenolphthalein', v: 'ph' }, { l: 'Methyl orange', v: 'mo' }] },
        { q: 'Run 0.1 M NaOH into 25 mL of acid. How much did you add?', opts: [{ l: '10 mL — no colour change yet', v: '10' }, { l: '20 mL — colour changed', v: '20' }, { l: '35 mL — colour very deep', v: '35' }] }
      ],
      calc: function (st) {
        var v = parseFloat(st[1]);
        var ca = 0.1 * v / 25;
        var col = st[0] === 'ph' ? '#E8608C' : '#F2B544';
        return {
          color: col,
          head: 'Acid concentration = ' + ca.toFixed(3) + ' M',
          lines: [st[0] === 'ph' ? 'Phenolphthalein turns pink in basic solution.' : 'Methyl orange shifts from red to yellow in basic solution.',
            'c\u2081v\u2081 = c\u2082v\u2082 \u21d2 c\u2081 = (0.1 \u00d7 ' + v + ') \u00f7 25 = ' + ca.toFixed(3) + ' M',
            v === 20 ? 'That is the closest volume to the endpoint.' : 'Going past the endpoint deepens the colour — read the burette carefully.']
        };
      }
    },
    {
      id: 'cond', j: 2, k: 0, t: 'Conductivity: Ionic vs Covalent', goal: 'Test substances in a circuit and see whether the bulb lights.',
      steps: [{
        q: 'Choose the substance for the circuit:',
        opts: [{ l: 'Solid sodium chloride NaCl', v: 'nacl_s' }, { l: 'NaCl solution in water', v: 'nacl_aq' }, { l: 'Solid glucose', v: 'sugar' }, { l: 'Sugar solution', v: 'sugar_aq' }]
      }],
      calc: function (st) {
        var on = st[0] === 'nacl_aq';
        return {
          color: on ? '#0F6E56' : '#9AA8A4',
          head: on ? 'The bulb lights up' : 'The bulb stays off',
          lines: [on ? 'Na\u207a and Cl\u207b ions are free in solution, so they carry the current.' : 'No free ions can move, so no current flows.',
            'A solid ionic compound does not conduct because its ions are locked in the lattice; it conducts once it melts or dissolves.']
        };
      }
    },
    {
      id: 'bond', j: 2, k: 0, t: 'Bond Type from Properties', goal: 'Work out the bond type from melting point and conductivity.',
      steps: [{
        q: 'A solid has a very high melting point, dissolves in water, and its solution conducts electricity. What is it?',
        opts: [{ l: 'Ionic', v: 'i' }, { l: 'Covalent', v: 'c' }, { l: 'Metallic', v: 'm' }]
      }],
      calc: function (st) {
        if (st[0] === 'i') return { head: 'Correct — ionic', lines: ['A strong ionic lattice gives a high melting point, and free ions in solution give conductivity.'] };
        if (st[0] === 'c') return { head: 'Not quite — covalent', lines: ['Covalent compounds usually melt low and do not conduct in solution (acids are the exception).'] };
        return { head: 'Not quite — metallic', lines: ['Metals conduct as solids, but they do not usually dissolve in water.'] };
      }
    },
    {
      id: 'galv', j: 3, k: 0, t: 'Galvanic Cell', goal: 'Pick two electrodes and work out the cell EMF.',
      steps: [
        { q: 'Choose the anode (the electrode that is oxidised):', opts: [{ l: 'Zn (\u22120.76)', v: '-0.76' }, { l: 'Fe (\u22120.44)', v: '-0.44' }, { l: 'Cu (+0.34)', v: '0.34' }] },
        { q: 'Choose the cathode:', opts: [{ l: 'Cu (+0.34)', v: '0.34' }, { l: 'Ag (+0.80)', v: '0.80' }, { l: 'Zn (\u22120.76)', v: '-0.76' }] }
      ],
      calc: function (st) {
        var a = parseFloat(st[0]), c = parseFloat(st[1]);
        var e = c - a, ok = e > 0;
        return {
          color: ok ? '#0F6E56' : '#CF3A4E',
          head: 'Cell EMF = ' + e.toFixed(2) + ' V',
          lines: [ok ? 'The cell works: the anode is oxidised and metal deposits on the cathode.' : 'The order is reversed — the anode must be the more negative electrode, so swap them.',
            'Electrons flow from the anode to the cathode through the external circuit.']
        };
      }
    },
    {
      id: 'rust', j: 3, k: 2, t: 'Corrosion and Protection', goal: 'Try different protection methods and see what happens.',
      steps: [{
        q: 'You have an iron nail. What do you do before putting it in salt water?',
        opts: [{ l: 'Leave it as it is', v: 'none' }, { l: 'Paint it', v: 'paint' }, { l: 'Galvanise it with zinc', v: 'zn' }, { l: 'Attach a piece of magnesium', v: 'mg' }]
      }],
      calc: function (st) {
        var M = {
          none: ['Rusts within days', '#B4552A', 'Iron is oxidised: Fe \u2192 Fe\u00b2\u207a + 2e\u207b, and oxygen and water complete the rust.'],
          paint: ['Protected while the paint is intact', '#0F6E56', 'Paint keeps oxygen and water away from the iron — any scratch lets rust start again.'],
          zn: ['Protected even when scratched', '#0F6E56', 'Zinc oxidises before iron (sacrificial protection), so it protects the scratches too.'],
          mg: ['Strongly protected', '#0F6E56', 'Magnesium is more reactive than iron, so it oxidises first — the principle of cathodic protection.']
        };
        var m = M[st[0]] || M.none;
        return { color: m[1], head: m[0], lines: [m[2]] };
      }
    },
    {
      id: 'elec', j: 3, k: 3, t: 'Electrolysis', goal: 'Run an electrolytic cell and read the products at each electrode.',
      steps: [{
        q: 'Choose the electrolyte:',
        opts: [{ l: 'CuSO\u2084 with graphite electrodes', v: 'cuso4' }, { l: 'NaCl solution with graphite electrodes', v: 'nacl' }, { l: 'CuSO\u2084 with a copper anode', v: 'cu' }]
      }],
      calc: function (st) {
        if (st[0] === 'cuso4') return { head: 'Copper at the cathode, oxygen at the anode', lines: ['Cathode: Cu\u00b2\u207a + 2e\u207b \u2192 Cu (red copper deposits)', 'Anode: 2H\u2082O \u2192 O\u2082 + 4H\u207a + 4e\u207b'] };
        if (st[0] === 'nacl') return { head: 'Hydrogen at the cathode, chlorine at the anode', lines: ['Cathode: 2H\u2082O + 2e\u207b \u2192 H\u2082 + 2OH\u207b', 'Anode: 2Cl\u207b \u2192 Cl\u2082 + 2e\u207b'] };
        return { head: 'Copper refining', lines: ['Cathode: pure copper deposits', 'Anode: impure copper dissolves and the impurities fall to the bottom.'] };
      }
    }
  ];

  YN.chemLab = function () {
    YN.go(function () {
      var d = doneMap(), units = U();
      var h = top('Chemistry Lab', 'Run the experiment yourself, read the result, then open its lesson.');
      var doneN = EXP.filter(function (e) { return d[e.id]; }).length;
      h += '<div class="pc-hb"><div class="pc-hb-l"><b>' + doneN + ' / ' + EXP.length + '</b><small>experiments done</small></div>' +
        '<div class="pc-hb-r"><b>4</b><small>curriculum units</small></div></div>';
      for (var j = 0; j < units.length; j++) {
        var list = EXP.filter(function (e) { return e.j === j; });
        if (!list.length) continue;
        h += '<div class="lb-unit"><b>' + esc(units[j].n) + '</b><small>' + list.length + ' experiments</small></div>';
        h += '<div class="lb-list">' + list.map(function (e) {
          var on = !!d[e.id];
          return '<button class="lb-row' + (on ? ' on' : '') + '" onclick="YN.labOpen(\'' + e.id + '\')">' +
            '<span class="lb-ic">' + ic(on ? 'check' : 'flask', 17) + '</span>' +
            '<span class="lb-t"><b dir="ltr" style="unicode-bidi:isolate">' + esc(e.t) + '</b><small dir="ltr" style="unicode-bidi:isolate">' + esc(lessonTitle(e.j, e.k)) + '</small></span>' +
            '<i class="lb-go">\u203a</i></button>';
        }).join('') + '</div>';
      }
      h += '<button class="pr-btn ghost" onclick="YN.labScreen&&YN.labScreen()">General experiments (physics &amp; chemistry)</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  };

  var RUN = { id: null, step: 0, st: [] };
  function expById(id) { var f = null; EXP.forEach(function (e) { if (e.id === id) f = e; }); return f; }
  YN.labOpen = function (id) {
    var e = expById(id); if (!e) return;
    RUN = { id: id, step: 0, st: [] };
    labStep();
  };
  function labStep() {
    var e = expById(RUN.id); if (!e) return;
    var step = e.steps[RUN.step];
    YN.go(function () {
      var h = top(e.t, 'Step ' + (RUN.step + 1) + ' of ' + e.steps.length + ' — ' + lessonTitle(e.j, e.k), 'YN.chemLab()');
      h += '<div class="lb-goal">' + ic('drop', 14) + ' <span dir="ltr">' + esc(e.goal) + '</span></div>';
      if (!step) return labResult(e);
      h += '<div class="lb-card"><b dir="ltr">' + fx(step.q) + '</b><div class="lb-opts">' + step.opts.map(function (o, n) {
        return '<button class="lb-opt" dir="ltr" onclick="YN.labPick(' + n + ')">' + fx(o.l) + '</button>';
      }).join('') + '</div></div>';
      h += '<div class="lb-prog"><i style="width:' + Math.round(RUN.step / e.steps.length * 100) + '%"></i></div>';
      h += '<button class="pr-btn ghost" onclick="YN.go(function(){YN.lesson(1,' + e.j + ',' + e.k + ')})">' + ic('book', 15) + ' Open linked lesson</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
  YN.labPick = function (n) {
    var e = expById(RUN.id); if (!e) return;
    var step = e.steps[RUN.step]; if (!step) return;
    RUN.st[RUN.step] = step.opts[n].v;
    RUN.step++;
    labStep();
  };
  function labResult(e) {
    var r = e.calc(RUN.st) || {};
    markDone(e.id);
    YN.go(function () {
      var h = top('Result', e.t, 'YN.chemLab()');
      h += '<div class="lb-res"' + (r.color ? ' style="background:' + r.color + '14;border-color:' + r.color + '55"' : '') + '>' +
        (r.color ? '<span class="lb-dot" style="background:' + r.color + '"></span>' : '') +
        '<b dir="ltr">' + fx(r.head || '') + '</b></div>';
      h += '<div class="lb-card"><b dir="ltr">What happened</b>' + (r.lines || []).map(function (l) {
        return '<div class="lb-line" dir="ltr">' + fx(l) + '</div>';
      }).join('') + '</div>';
      h += '<button class="pr-btn" onclick="YN.labOpen(\'' + e.id + '\')">Run again</button>' +
        '<button class="pr-btn ghost" onclick="YN.go(function(){YN.lesson(1,' + e.j + ',' + e.k + ')})">' + ic('book', 15) + ' Open linked lesson</button>' +
        '<button class="pr-btn ghost" onclick="YN.chemLab()">Back to the lab</button></div>';
      APP.innerHTML = h; window.scrollTo(0, 0);
    });
  }
})();
