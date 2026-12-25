/* ذاكر معي — موديل 3D تفاعلي: أنواع ربط الطوب (English / Flemish / Stretcher) */
(function () {
  /* أبعاد الطوبة: L طول (وسُمك الحيطة = طوبة كاملة 215مم)، T عرض الوش القصير، H ارتفاع، M مونة */
  var L = 0.225, T = 0.1065, H = 0.075, M = 0.012, HM = (L + M) / 2;
  var COL = { brick: 0xB4532F, brick2: 0x9C4526, mortar: 0xE8E2D6, bg: 0xF6F4EE, navy: 0x071A2F, green: 0x0F6E56 };
  var host, renderer, scene, camera, controls, raf, wallGroup, bond = 'english', peeled = 0, rows = 8;
  var wallW = 12 * HM;

  function mat(c, r) { return new THREE.MeshStandardMaterial({ color: c, roughness: r == null ? 0.88 : r, metalness: 0.02 }); }
  function box(w, h, d, m) { return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); }

  /* pat: قائمة {t:'s'|'h', w?:عرض الوش} — s = طوبة بالطول، h = طوبة بالعرض */
  function fillRow(y, pat, mS, mH) {
    var half = wallW / 2, x = -half, i = 0, guard = 0;
    while (x < half - 0.004 && guard++ < 80) {
      if (i >= pat.length) break;
      var p = pat[i];
      var fw = p.w != null ? p.w : (p.t === 'h' ? T : L);
      if (x + fw > half) fw = half - x;
      if (fw > 0.028) {
        var b = box(fw, H, L, p.t === 'h' ? mH : mS);
        b.position.set(x + fw / 2, y, 0);
        wallGroup.add(b);
      }
      x += fw + M; i++;
    }
  }

  var S = { t: 's' }, HD = { t: 'h' };
  var CLOSER = { t: 's', w: L / 2 - M / 2 }, HCLOSER = { t: 'h', w: T / 2 - M / 2 };

  function build(bondType) {
    if (wallGroup) { scene.remove(wallGroup); }
    wallGroup = new THREE.Group();
    var mS = mat(COL.brick), mH = mat(COL.brick2), mm = mat(COL.mortar, 1);
    var rowH = H + M, wallH = rows * rowH, y0 = -wallH / 2 + H / 2;

    for (var r = 0; r < rows; r++) {
      if (r < peeled) continue;
      var y = y0 + r * rowH, even = (r % 2 === 0);
      if (bondType === 'stretcher') {
        fillRow(y, even ? [S, S, S, S, S, S] : [CLOSER, S, S, S, S, S, S], mS, mH);
      } else if (bondType === 'english') {
        /* English bond: دور كله طولي، ودور كله عرضي (الطوبة بتعدّي سُمك الحيطة) */
        fillRow(y, even ? [S, S, S, S, S, S] : [HCLOSER, HD, HD, HD, HD, HD, HD, HD, HD, HD, HD, HD, HD, HD, HD, HD], mS, mH);
      } else {
        /* Flemish bond: في نفس الدور طوبة طولي وطوبة عرضي بالتبادل، والدور اللي بعده بالعكس */
        fillRow(y, even ? [S, HD, S, HD, S, HD, S, HD] : [HD, S, HD, S, HD, S, HD, S], mS, mH);
      }
      var bed = box(wallW, M * 0.55, L + 0.006, mm);
      bed.position.set(0, y - rowH / 2 + M * 0.12, 0);
      wallGroup.add(bed);
    }
    var plinth = box(wallW + 0.06, 0.04, L + 0.06, mat(COL.navy, 0.7));
    plinth.position.set(0, y0 - rowH / 2 - 0.016, 0);
    wallGroup.add(plinth);
    scene.add(wallGroup);
  }

  function init(el, bondType) {
    host = el; bond = bondType || 'english'; peeled = 0;
    var w = el.clientWidth || 360, h = el.clientHeight || 320;
    scene = new THREE.Scene();
    scene.background = new THREE.Color(COL.bg);
    camera = new THREE.PerspectiveCamera(40, w / h, 0.05, 40);
    camera.position.set(0.22, 0.3, 1.55);
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    el.innerHTML = ''; el.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.78));
    var d1 = new THREE.DirectionalLight(0xffffff, 0.75); d1.position.set(1.6, 2.6, 2.2); scene.add(d1);
    var d2 = new THREE.DirectionalLight(0xffffff, 0.3); d2.position.set(-2, 1.4, -1.6); scene.add(d2);

    build(bond);

    if (THREE.OrbitControls) {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true; controls.dampingFactor = 0.08;
      controls.enablePan = false; controls.minDistance = 0.65; controls.maxDistance = 3.4;
      controls.minPolarAngle = 0.35; controls.maxPolarAngle = Math.PI / 2 + 0.28;
      controls.target.set(0, -0.02, 0);
      controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE };
      controls.update();
    }
    function loop() { raf = requestAnimationFrame(loop); if (controls) controls.update(); renderer.render(scene, camera); }
    loop();
    window.addEventListener('resize', function () {
      if (!host || !renderer) return;
      var w2 = host.clientWidth || w, h2 = host.clientHeight || h;
      camera.aspect = w2 / h2; camera.updateProjectionMatrix(); renderer.setSize(w2, h2);
    });
  }

  window.BRICK3D = {
    mount: function (id, bondType) {
      var el = document.getElementById(id);
      if (!el || !window.THREE) return false;
      if (raf) { cancelAnimationFrame(raf); raf = null; }
      init(el, bondType);
      return true;
    },
    setBond: function (b) { bond = b; peeled = 0; if (scene) build(b); },
    peel: function () { peeled = Math.min(rows - 3, peeled + 3); if (scene) build(bond); },
    zoom: function (d) {
      if (!controls || !camera) return;
      var v = camera.position.clone().sub(controls.target).normalize().multiplyScalar(d);
      camera.position.copy(controls.target.clone().add(v)); controls.update();
    },
    reset: function () { peeled = 0; if (scene) build(bond); if (controls) { camera.position.set(0.22, 0.3, 1.55); controls.target.set(0, -0.02, 0); controls.update(); } }
  };
})();
