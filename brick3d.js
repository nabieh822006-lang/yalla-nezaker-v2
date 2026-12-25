/* ذاكر معي — موديل 3D تفاعلي: أنواع ربط الطوب (English / Flemish / Stretcher) */
(function () {
  var W = 0.225, H = 0.075, D = 0.11, GAP = 0.012;
  var COL = { brick: 0xB4532F, brick2: 0x9C4526, mortar: 0xE8E2D6, bg: 0xF6F4EE, navy: 0x071A2F, green: 0x0F6E56 };
  var host, renderer, scene, camera, controls, raf, wallGroup, bond = 'english', peeled = 0, rows = 9, cols = 5;

  function mat(c, r) { return new THREE.MeshStandardMaterial({ color: c, roughness: r == null ? 0.88 : r, metalness: 0.02 }); }
  function box(w, h, d, m) { return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); }

  function addStretcher(g, x, y, m) { var b = box(W, H, D, m); b.position.set(x, y, 0); g.add(b); }
  function addHeader(g, x, y, m) { var b = box(D, H, W, m); b.position.set(x, y, 0); g.add(b); }

  function build(bondType) {
    if (wallGroup) { scene.remove(wallGroup); }
    wallGroup = new THREE.Group();
    var m1 = mat(COL.brick), m2 = mat(COL.brick2), mm = mat(COL.mortar, 1);
    var rowH = H + GAP, wallW = cols * (W + GAP), wallH = rows * rowH;
    var y0 = -wallH / 2 + H / 2;

    function fillRow(y, pattern, startX) {
      var x = startX;
      var limit = wallW / 2 - 0.004;
      var i = 0;
      while (x < limit) {
        var L = pattern[i % pattern.length];
        if (x + L > wallW / 2 + 0.02) { L = wallW / 2 - x; if (L < 0.05) break; }
        if (L > W - 0.001) { var b1 = box(W, H, D, m1); b1.position.set(x + W / 2, y, 0); wallGroup.add(b1); }
        else { var b2 = box(L, H, W, m2); b2.position.set(x + L / 2, y, 0); wallGroup.add(b2); }
        x += L + GAP;
        i++;
      }
    }

    for (var r = 0; r < rows; r++) {
      if (r < peeled) continue;
      var y = y0 + r * rowH;
      if (bondType === 'stretcher') {
        var off = (r % 2) ? (W + GAP) / 2 : 0;
        fillRow(y, [W], -wallW / 2 - off);
      } else if (bondType === 'english') {
        if (r % 2 === 0) fillRow(y, [W], -wallW / 2);
        else fillRow(y, [D], -wallW / 2);
      } else {
        fillRow(y, [W, D], -wallW / 2);
      }
      var bed = box(wallW, GAP * 0.5, D + 0.004, mm);
      bed.position.set(0, y - rowH / 2 + GAP * 0.15, 0);
      wallGroup.add(bed);
    }
    var plinth = box(wallW + 0.07, 0.045, D + 0.07, mat(COL.navy, 0.7));
    plinth.position.set(0, y0 - rowH / 2 - 0.018, 0);
    wallGroup.add(plinth);
    scene.add(wallGroup);
  }

  function init(el, bondType) {
    host = el; bond = bondType || 'english'; peeled = 0;
    var w = el.clientWidth || 360, h = el.clientHeight || 320;
    scene = new THREE.Scene();
    scene.background = new THREE.Color(COL.bg);
    camera = new THREE.PerspectiveCamera(40, w / h, 0.05, 40);
    camera.position.set(0.5, 0.34, 1.45);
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
      controls.target.set(0, -0.03, 0);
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
    reset: function () { peeled = 0; if (scene) build(bond); if (controls) { camera.position.set(0.5, 0.34, 1.45); controls.target.set(0, 0, 0); controls.update(); } }
  };
})();
