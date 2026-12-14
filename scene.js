(() => {
const T = THREE, $ = id => document.getElementById(id);
const story = $("story"), cv = $("gl");
const mobile = matchMedia("(max-width:820px)").matches, reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
function init() {
  let R;
  try { R = new T.WebGLRenderer({ canvas: cv, antialias: !mobile, powerPreference: "high-performance" }); } catch (e) { document.body.classList.add("nogl"); return; }
  R.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
  R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = .92;
  const scene = new T.Scene();
  const sk = document.createElement("canvas"); sk.width = 2; sk.height = 256;
  const g = sk.getContext("2d"), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, "#2f7fd0"); gr.addColorStop(.55, "#a9d6f2"); gr.addColorStop(1, "#ffe4bd"); g.fillStyle = gr; g.fillRect(0, 0, 2, 256);
  const skyTex = new T.CanvasTexture(sk); skyTex.colorSpace = T.SRGBColorSpace; scene.background = skyTex;
  scene.fog = new T.Fog(0xcfe6f2, 45, 130);
  const cam = new T.PerspectiveCamera(42, 1, .1, 200);
  const M = (c, r = .9, m = 0) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const mat = { grass: M(0x3b7d30, 1), soil: M(0x6b4a32, 1), coping: M(0xf3efe6, .7), brick: M(0xb4532d, .95), white: M(0xf4f1ea, .8), roof: M(0x2b3a4a, .9), trunk: M(0x6a4a2c), leaf: M(0x3f8d3a, .95), orange: M(0xff8a1f, .6), steel: M(0x9aa6b2, .4, .6), glass: M(0x7fc8e0, .2, .1) };
  const add = (geo, m, x, y, z, o = {}) => { const e = new T.Mesh(geo, m); e.position.set(x, y, z); e.castShadow = o.c !== false; e.receiveShadow = true; scene.add(e); return e; };
  const box = (w, h, d) => new T.BoxGeometry(w, h, d);
  const L = 8, W = 3;
  /* cuenco de la pileta: sólido extruido visto desde adentro */
  const sh = new T.Shape(); [[0, 0], [L, 0], [L, -1.6], [2.7, -1.05], [2.2, -1.05], [2.2, -.75], [1.6, -.75], [1.6, -.4], [0, -.4]].forEach((p, i) => i ? sh.lineTo(p[0], p[1]) : sh.moveTo(p[0], p[1]));
  const bg = new T.ExtrudeGeometry(sh, { depth: W, bevelEnabled: false }); bg.translate(-L / 2, 0, -W / 2);
  const poolMat = new T.MeshStandardMaterial({ color: 0x1e90e6, roughness: .75, side: T.BackSide });
  const basin = new T.Mesh(bg, poolMat); basin.receiveShadow = true; scene.add(basin);
  /* terreno con el hueco de la pileta */
  const hx = L / 2 + .4, hz = W / 2 + .4, S = 70;
  add(box(S, 3, S / 2 - hz), mat.grass, 0, -1.5, -(S / 4 + hz / 2), { c: false });
  add(box(S, 3, S / 2 - hz), mat.grass, 0, -1.5, S / 4 + hz / 2, { c: false });
  add(box(S / 2 - hx, 3, hz * 2), mat.grass, -(S / 4 + hx / 2), -1.5, 0, { c: false });
  add(box(S / 2 - hx, 3, hz * 2), mat.grass, S / 4 + hx / 2, -1.5, 0, { c: false });
  /* borde (coping) */
  const cp = .4;
  add(box(L + cp * 2, .3, cp), mat.coping, 0, -.07, -W / 2 - cp / 2); add(box(L + cp * 2, .3, cp), mat.coping, 0, -.07, W / 2 + cp / 2);
  add(box(cp, .3, W), mat.coping, -L / 2 - cp / 2, -.07, 0); add(box(cp, .3, W), mat.coping, L / 2 + cp / 2, -.07, 0);
  /* agua */
  const wg = new T.PlaneGeometry(L - .04, W - .04, 40, 14); wg.rotateX(-Math.PI / 2);
  const waterMat = new T.MeshStandardMaterial({ color: 0x6fd6ff, roughness: .06, metalness: .15, transparent: true, opacity: .2 });
  const water = new T.Mesh(wg, waterMat); water.position.y = -.12; scene.add(water);
  const wp = wg.attributes.position, w0 = Float32Array.from(wp.array);
  const under = new T.PointLight(0x8fe8ff, 7, 9, 2); under.position.set(0, -.7, 0); scene.add(under);
  /* luces de pileta, flotador y escalera */
  const lamps = []; [[-2.2, 1], [1, 1], [3.2, 1], [-.6, -1], [2.2, -1]].forEach(([x, sg]) => { const lm = new T.Mesh(new T.SphereGeometry(.09, 12, 8), new T.MeshBasicMaterial({ color: 0xeaffff })); lm.position.set(x, -.55, sg * (W / 2 - .03)); scene.add(lm); lamps.push(lm); const pl = new T.PointLight(0x9ff0ff, 2.2, 4, 2); pl.position.set(x, -.5, sg * (W / 2 - .3)); scene.add(pl); });
  const ring = new T.Mesh(new T.TorusGeometry(.42, .16, 12, 28), mat.orange); ring.rotation.x = Math.PI / 2; ring.position.set(1.2, -.04, .3); ring.castShadow = true; scene.add(ring);
  [-.45, .45].forEach(zz => { const rail = new T.Mesh(new T.TorusGeometry(.4, .03, 8, 20, Math.PI), mat.steel); rail.position.set(L / 2 - .1, .1, zz); rail.rotation.y = Math.PI / 2; scene.add(rail); });
  /* reposeras y sombrilla */
  [-1.8, 1.4].forEach(x => { add(box(.75, .14, 1.9), mat.white, x, .35, -(W / 2 + 1.6)); add(box(.75, .12, .8), mat.white, x, .55, -(W / 2 + 2.3)).rotation.x = .7; add(box(.78, .16, .5), mat.orange, x, .43, -(W / 2 + 1.3)); [[-.3, -.8], [.3, -.8], [-.3, .8], [.3, .8]].forEach(([a, b]) => add(box(.05, .3, .05), mat.steel, x + a, .15, -(W / 2 + 1.6) + b)); });
  add(new T.CylinderGeometry(.04, .04, 2.6, 8), mat.steel, 3.6, 1.3, -(W / 2 + 1.9)); add(new T.ConeGeometry(1.5, .5, 16), mat.orange, 3.6, 2.7, -(W / 2 + 1.9));
  /* casa de ladrillo al fondo */
  add(box(16, 4.4, 5), mat.brick, 0, 2.2, -9); add(box(16.4, .25, 5.4), mat.roof, 0, 4.5, -9);
  add(new T.CylinderGeometry(.7, .7, 1.2, 16), mat.white, 5, 5.2, -9);
  [-4.5, 0, 4.5].forEach((x, i) => { add(box(1.8, 1.5, .12), mat.glass, x, 2.4, -6.45, { c: false }); add(box(2, 1.7, .08), mat.white, x, 2.4, -6.48, { c: false }); });
  add(box(1.2, 2.3, .1), mat.orange, 3.2, 1.15, -6.46, { c: false });
  add(box(30, 1.1, .2), M(0xd8d2c4, 1), 0, .55, -5.2);
  /* equipo de filtrado */
  add(box(1.5, 1.1, 1), mat.white, -6.2, .55, -1.8); add(new T.CylinderGeometry(.35, .35, .8, 16), mat.orange, -6.2, 1.5, -1.8);
  const pipe = add(new T.CylinderGeometry(.07, .07, 2.4, 10), M(0x2a7fd0, .5), -5, -.1, -1.8); pipe.rotation.z = Math.PI / 2;
  /* árboles */
  const tree = (x, z, s) => { add(new T.CylinderGeometry(.12 * s, .2 * s, 2.2 * s, 6), mat.trunk, x, 1.1 * s, z); [[0, 3.3, 0, 1.6], [.7, 2.7, .3, 1.1], [-.6, 2.9, -.3, 1.2]].forEach(([a, b, c, r]) => add(new T.IcosahedronGeometry(r * s, 1), mat.leaf, x + a * s, b * s, z + c * s)); };
  [[-12, -3, 1.4], [-10, 6, 1.1], [12, -2, 1.3], [14, 7, 1.2], [-9, -4.5, 1.2], [9, -4.5, 1.3], [20, -1, 1.5], [-20, 2, 1.5]].forEach(a => tree(...a));
  /* luces */
  scene.add(new T.HemisphereLight(0xbfdcff, 0x3a4a2a, .6));
  const sun = new T.DirectionalLight(0xffe2b0, 1.7); sun.position.set(14, 18, 16); sun.target.position.set(0, 0, 0); scene.add(sun, sun.target); sun.castShadow = true;
  sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048); Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 14, bottom: -10, near: 1, far: 70 }); sun.shadow.bias = -4e-4; sun.shadow.normalBias = .03;
  /* colores reales de la fábrica */
  const COL = [new T.Color(0x1e90e6), new T.Color(0x13b79a), new T.Color(0xe9eef2)], NAME = ["Azul", "Verde", "Blanco"];
  const ST = [[0, 0], [.34, 0], [.42, 1], [.52, 1], [.58, 2], [.7, 2], [.77, 0], [1, 0]];
  const tmp = new T.Color(), tmp2 = new T.Color();
  function colorAt(p) { let i = 0; while (i < ST.length - 2 && p > ST[i + 1][0]) i++; const a = ST[i], b = ST[i + 1], k = Math.max(0, Math.min(1, (p - a[0]) / (b[0] - a[0]))), s = k * k * (3 - 2 * k); tmp.copy(COL[a[1]]).lerp(COL[b[1]], s); return a[1] === b[1] ? a[1] : (s < .5 ? a[1] : b[1]); }
  /* recorrido de cámara */
  const P = [{ p: 0, pos: [20, 8, 26], tgt: [0, 0, 0] }, { p: .18, pos: [9.5, 4.4, 9.5], tgt: [0, -.4, 0] }, { p: .33, pos: [.5, 5.8, 5.4], tgt: [0, -.6, 0] }, { p: .5, pos: [-8, 2.6, 5.5], tgt: [0, -.3, 0] }, { p: .63, pos: [6.5, 1.3, 4.6], tgt: [-1, -.3, 0] }, { p: .76, pos: [-2.4, 1.9, 1.2], tgt: [-6.2, .7, -1.8] }, { p: .89, pos: [-8, 3.6, 9.5], tgt: [0, 0, 0] }, { p: 1, pos: [-17, 9, 23], tgt: [0, .5, 0] }];
  const cp1 = new T.CatmullRomCurve3(P.map(a => new T.Vector3(...a.pos)), false, "centripetal"), ct1 = new T.CatmullRomCurve3(P.map(a => new T.Vector3(...a.tgt)), false, "centripetal"), PT = P.map(a => a.p);
  const ease = p => { let i = 0; while (i < PT.length - 2 && p > PT[i + 1]) i++; const r = (p - PT[i]) / (PT[i + 1] - PT[i]), s = r * r * (3 - 2 * r); return (i + Math.max(0, Math.min(1, s * .6 + r * .4))) / (PT.length - 1); };
  const Z = [[.08, .33, "Fibra reforzada"], [.34, .70, null], [.71, .85, "Instalación"], [.86, .97, "Garantizada"]];
  const hw = $("hudWord"), hn = $("hudNum"), hb = $("hudBar"), intro = $("intro"), cue = $("cue");
  let prog = 0, sm = 0, mx = 0, my = 0, vis = true, ready = false, last = "";
  const upd = () => { const r = story.getBoundingClientRect(); prog = Math.max(0, Math.min(1, -r.top / (r.height - innerHeight))); };
  addEventListener("scroll", upd, { passive: true }); upd(); sm = prog;
  addEventListener("pointermove", e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  new IntersectionObserver(e => vis = e[0].isIntersecting, { rootMargin: "100px" }).observe(story);
  const size = () => { const w = cv.clientWidth, h = cv.clientHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < .8 ? 58 : 42; cam.updateProjectionMatrix(); };
  addEventListener("resize", size); size();
  const A = new T.Vector3(), B = new T.Vector3();
  function frame(t) {
    requestAnimationFrame(frame); if (!vis) return;
    sm += (prog - sm) * (reduce ? 1 : .07);
    const k = ease(sm); cp1.getPoint(k, A); ct1.getPoint(k, B);
    const dr = reduce ? 0 : Math.sin(t / 3000) * .25;
    cam.position.set(A.x + mx * 1.4 + dr, A.y - my * .6, A.z); cam.lookAt(B.x + mx * .8, B.y - my * .3, B.z);
    const ci = colorAt(sm); poolMat.color.copy(tmp); poolMat.emissive.copy(tmp).multiplyScalar(.25); waterMat.color.copy(tmp).lerp(tmp2.set(0xffffff), .06); under.color.copy(tmp).lerp(tmp2.set(0xffffff), .35);
    if (!reduce) { for (let i = 0; i < wp.count; i++) wp.setY(i, w0[i * 3 + 1] + Math.sin(w0[i * 3] * 1.6 + t / 700) * .012 + Math.cos(w0[i * 3 + 2] * 2.2 + t / 900) * .01); wp.needsUpdate = true; }
    ring.position.y = -.04 + (reduce ? 0 : Math.sin(t / 700) * .015); ring.rotation.z = reduce ? 0 : Math.sin(t / 1800) * .08;
    R.render(scene, cam);
    if (!ready) { ready = true; document.body.classList.add("glready"); }
    const zi = Z.findIndex(z => sm >= z[0] && sm < z[1]), word = zi < 0 ? "" : (Z[zi][2] || NAME[ci]), key = zi + word;
    if (key !== last) { last = key; hw.classList.remove("on"); setTimeout(() => { if (last === key) { hw.textContent = word; hn.textContent = zi >= 0 ? "0" + (zi + 1) : ""; if (zi >= 0) hw.classList.add("on"); } }, 180); }
    hb.style.transform = `scaleX(${sm})`; intro.style.opacity = Math.max(0, 1 - sm / .07); cue.style.opacity = Math.max(0, 1 - sm / .03);
  }
  requestAnimationFrame(frame);
}
document.readyState === "complete" ? init() : addEventListener("load", init);
})();
