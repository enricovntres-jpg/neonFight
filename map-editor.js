// map-editor.js — MAP STUDIO // 07 (FLEXSTAX//07 v0.7)
// Browser-3D-Grid-Editor für eigene Arenen. Eigenständig: eigener Renderer/Scene (wird beim Schließen freigegeben),
// Daten in localStorage, Share-Codes als kompaktes JSON/Base64. game.js baut die Arena über window.MapStudio.getActiveMap()
// und startet TEST PLAY über window.FX07.testPlay().
(function () {
  'use strict';
  const LS_MAPS = 'flexstax07_maps_v1', LS_ACTIVE = 'flexstax07_maps_active';
  const HALF = 42, GRID = 2, ELEV = 1.2, MAX_LV = 10, MAX_PIECES = 500, MAX_MAPS = 24, CODE_PFX = 'FX07M1:';
  const DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  // w = Breite quer zur Blickrichtung, d = Tiefe entlang der Blickrichtung (Footprint für Raster-Snap)
  const DEFS = [
    { t: 'block', name: 'COVER BLOCK', sub: 'PILLAR // 2 × 2.4 M', w: 2, d: 2, elev: true },
    { t: 'wall', name: 'WALLRUN LANE', sub: 'TALL WALL // 8 × 6 M', w: 8, d: 1, elev: true },
    { t: 'ramp', name: 'RAMP / PLATFORM', sub: 'DECK 2.4 M // 6 × 12 M', w: 6, d: 12, elev: true },
    { t: 'pad', name: 'JUMP PAD', sub: 'LAUNCH // 16.8 M/S', w: 2, d: 2, elev: true },
    { t: 'zip', name: 'ZIPLINE PAIR', sub: 'A → B // 16 M ▲ 6 M', w: 2, d: 2, elev: true },
    { t: 'safe', name: 'SAFE ZONE // 07', sub: 'HOUNDS // NO ENTRY', w: 6, d: 6, elev: false },
    { t: 'hound', name: 'HOUND SPAWN', sub: 'ROBO-SPIDER-HOUND // MAX 6', w: 2, d: 2, elev: false, max: 6 },
    { t: 'vault', name: 'VAULT DROP ZONE', sub: '$800 HEIST // HOUND GUARD', w: 2, d: 2, elev: false },
    { t: 'spawn', name: 'SPAWN POINT', sub: 'PLAYER / BOT // BLUE +Z', w: 2, d: 2, elev: true }
  ];
  const TYPE_IDX = {}; DEFS.forEach((d, i) => { TYPE_IDX[d.t] = i; });

  // ---------------------------------------------------------------- Daten & Speicher
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const uid = () => 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  function cleanPieces(arr) {
    const out = [];
    (Array.isArray(arr) ? arr : []).forEach(p => {
      if (!p || TYPE_IDX[p.t] === undefined || out.length >= MAX_PIECES) return;
      const def = DEFS[TYPE_IDX[p.t]], r = ((p.r | 0) % 4 + 4) % 4;
      const lv = def.elev ? clamp(Math.round((+p.y || 0) / ELEV), 0, MAX_LV) : 0;
      const s = snapXZ(def, r, +p.x || 0, +p.z || 0);
      out.push({ t: p.t, x: s.x, z: s.z, y: +(lv * ELEV).toFixed(2), r });
    });
    return out;
  }
  function cleanName(n) { return String(n || '').replace(/[^\w \-#.!/]/g, '').trim().toUpperCase().slice(0, 22) || 'UNTITLED ARENA'; }
  function loadAll(forWrite = false) {
    try {
      const maps = JSON.parse(localStorage.getItem(LS_MAPS) || '[]');
      if (Array.isArray(maps)) return maps.filter(m => m && m.id && Array.isArray(m.pieces));
    } catch (e) {}
    if (!forWrite) return [];
    toast(localText('CANNOT READ SAVED MAPS', 'GESPEICHERTE MAPS NICHT LESBAR'), true);
    return null;
  }
  function saveAll(list) { try { localStorage.setItem(LS_MAPS, JSON.stringify(list)); return true; } catch (e) { return false; } }
  function getActiveId() { try { return localStorage.getItem(LS_ACTIVE) || ''; } catch (e) { return ''; } }
  function setActive(id) {
    S.play = null;
    try { localStorage.setItem(LS_ACTIVE, id || ''); return true; }
    catch (e) { return false; }
  }
  const localText = (en, de) => document.documentElement.lang === 'de' ? de : en;
  function upsertMap(rec) {
    const list = loadAll(true);
    if (!list) return null;
    const i = list.findIndex(m => m.id === rec.id);
    if (i < 0 && list.length >= MAX_MAPS) {
      toast(localText(`${MAX_MAPS} MAP SLOTS FULL — DELETE A SAVED MAP FIRST`, `ALLE ${MAX_MAPS} PLÄTZE BELEGT — ZUERST EINE GESPEICHERTE MAP LÖSCHEN`), true);
      return null;
    }
    const row = { id: rec.id, name: cleanName(rec.name), pieces: cleanPieces(rec.pieces), updated: Date.now() };
    if (i >= 0) list.splice(i, 1);
    list.unshift(row);
    if (saveAll(list)) return row;
    toast(localText('SAVE FAILED — CHECK STORAGE', 'SPEICHERN FEHLGESCHLAGEN — SPEICHER PRÜFEN'), true);
    return null;
  }
  // Share-Code: FX07M1:<Base64(JSON [name, [[typ, x, z, ebene, rot], ...]])>
  function encodeMap(name, pieces) {
    const json = JSON.stringify([cleanName(name), cleanPieces(pieces).map(p => [TYPE_IDX[p.t], p.x, p.z, Math.round(p.y / ELEV), p.r])]);
    return CODE_PFX + btoa(unescape(encodeURIComponent(json)));
  }
  function decodeMap(code) {
    let s = String(code || '').replace(/\s+/g, '');
    if (s.startsWith(CODE_PFX)) s = s.slice(CODE_PFX.length);
    const arr = JSON.parse(decodeURIComponent(escape(atob(s))));
    if (!Array.isArray(arr) || !Array.isArray(arr[1])) throw new Error('bad code');
    const pieces = arr[1].map(q => Array.isArray(q) && DEFS[q[0]] ? { t: DEFS[q[0]].t, x: +q[1], z: +q[2], y: (+q[3] || 0) * ELEV, r: q[4] | 0 } : null).filter(Boolean);
    return { name: cleanName(arr[0]), pieces: cleanPieces(pieces) };
  }

  // ---------------------------------------------------------------- Raster
  function footprint(def, r) { return r % 2 ? { fw: def.d, fd: def.w } : { fw: def.w, fd: def.d }; }
  function snapAxis(v, D) {
    const n = Math.max(1, Math.round(D / GRID));
    const c = n % 2 ? Math.floor(v / GRID) * GRID + GRID / 2 : Math.round(v / GRID) * GRID;
    return clamp(c, -HALF + D / 2, HALF - D / 2);
  }
  function snapXZ(def, r, x, z) { const f = footprint(def, r); return { x: snapAxis(x, f.fw), z: snapAxis(z, f.fd) }; }

  // ---------------------------------------------------------------- Zustand
  const S = {
    open: false, ready: false, el: {}, renderer: null, scene: null, camera: null, root: null, ghost: null, ghostKey: '', raf: 0, lastT: 0,
    tool: 0, rot: 0, lv: 0, pieces: [], undo: [], mapId: '', name: 'UNTITLED ARENA', hover: null, valid: false,
    cam: { tx: 0, tz: 0, yaw: 0.75, pitch: 0.95, dist: 74 }, drag: null, keys: {}, saveT: 0, saveFailed: false, confirm: '', confirmT: 0, toastT: 0, mats: null, geos: null,
    mobile: false, mode: 'place', pts: new Map(), tap: null, pinch: null, // v0.16: Touch-Zustand (pts = aktive Finger nach pointerId)
    wire: null, uiNav: false, disc: false, discUI: null, cell: '', play: null // v0.18: Pad-Cursor, Menü-Fokus, DISCOVER, aktive Community-Map (nur Sitzung)
  };

  // ---------------------------------------------------------------- Prozedurale Texturen (Canvas, gecacht)
  function canvasTex(w, h, draw) {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    draw(cv.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(cv); if (THREE.sRGBEncoding) t.encoding = THREE.sRGBEncoding;
    return t;
  }
  function initAssets() {
    if (S.mats) return;
    const cover = canvasTex(128, 128, (x, w, h) => { // weißer Beton + Signalrot-Chevrons (FLEXSTAX-Deckung)
      x.fillStyle = '#e6e9ee'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(0,0,0,${Math.random() * .05})`; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
      x.fillStyle = '#ff2424'; x.fillRect(0, h - 26, w, 26);
      x.fillStyle = '#e6e9ee'; for (let k = -2; k < 10; k++) { x.beginPath(); x.moveTo(k * 18, h); x.lineTo(k * 18 + 9, h); x.lineTo(k * 18 + 21, h - 26); x.lineTo(k * 18 + 12, h - 26); x.fill(); }
    });
    const safe = canvasTex(512, 112, (x) => {
      x.fillStyle = '#0b0d12'; x.fillRect(0, 0, 512, 112); x.fillStyle = '#38e8ff'; x.fillRect(0, 0, 512, 7); x.fillRect(0, 105, 512, 7);
      x.fillStyle = '#f5f7fa'; x.font = '900 italic 52px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SAFE ZONE // 07', 256, 50);
      x.fillStyle = '#38e8ff'; x.font = '800 18px Arial, sans-serif'; x.fillText('HOUNDS // NO ENTRY', 256, 88);
    });
    const L = o => new THREE.MeshLambertMaterial(o);
    S.mats = {
      cover: L({ map: cover }), wall: L({ color: 0x1b1e25 }), deck: L({ color: 0x3a4150 }), stair: L({ color: 0x4a5160 }), steel: L({ color: 0x2a2f38 }),
      yellow: new THREE.MeshBasicMaterial({ color: 0xfcee09 }), red: new THREE.MeshBasicMaterial({ color: 0xff2424 }), white: new THREE.MeshBasicMaterial({ color: 0xf5f7fa }),
      orange: new THREE.MeshBasicMaterial({ color: 0xffa23a }), cyan: new THREE.MeshBasicMaterial({ color: 0x38e8ff }), gold: new THREE.MeshBasicMaterial({ color: 0xffc21a }),
      cyanGlass: new THREE.MeshBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false }),
      sign: new THREE.MeshBasicMaterial({ map: safe, side: THREE.DoubleSide }),
      ghostOk: new THREE.MeshBasicMaterial({ color: 0x39ff88, transparent: true, opacity: .42, depthWrite: false }),
      ghostPad: new THREE.MeshBasicMaterial({ color: 0xf5f7fa, transparent: true, opacity: .34, depthWrite: false }),
      ghostBad: new THREE.MeshBasicMaterial({ color: 0xff2424, transparent: true, opacity: .42, depthWrite: false }),
      sel: new THREE.MeshBasicMaterial({ color: 0xff2424, transparent: true, opacity: .55, depthWrite: false })
    };
    const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
    S.geos = {
      block: B(2, 2.4, 2), wallX: B(8, 6, .8), deck: B(6, 2.4, 6), unit: B(1, 1, 1),
      padBase: new THREE.CylinderGeometry(1.45, 1.85, .28, 8), padRing: new THREE.TorusGeometry(1.22, .09, 6, 20), arrow: new THREE.ConeGeometry(.45, .9, 4),
      pole: new THREE.CylinderGeometry(.09, .12, 1, 6), knot: new THREE.OctahedronGeometry(.22, 0), hound: new THREE.OctahedronGeometry(.5, 0), eye: new THREE.SphereGeometry(.14, 8, 6),
      ring: new THREE.RingGeometry(1.5, 1.85, 28), disc: new THREE.RingGeometry(.55, .75, 24), crate: B(1.25, .85, .85), body: new THREE.CylinderGeometry(.32, .32, 1.7, 10),
      sign: new THREE.PlaneGeometry(4.6, 1.0)
    };
  }

  // ---------------------------------------------------------------- Bausteine (Editor-Ansicht)
  function mesh(geo, mat, x, y, z, sx, sy, sz) {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (sx !== undefined) m.scale.set(sx, sy, sz); return m;
  }
  function buildPiece(p) {
    const g = new THREE.Group(), M = S.mats, G = S.geos, f = DIR[p.r], swap = p.r % 2 === 1, y = p.y;
    g.position.set(p.x, 0, p.z);
    if (p.t === 'block') g.add(mesh(G.block, M.cover, 0, y + 1.2, 0));
    else if (p.t === 'wall') {
      const w = mesh(G.wallX, M.wall, 0, y + 3, 0); if (swap) w.rotation.y = Math.PI / 2; g.add(w);
      [-1, 1].forEach(s => [[1, .12], [3, .05], [5.2, .12]].forEach(([ly, th]) => g.add(mesh(G.unit, M.yellow, swap ? s * .43 : 0, y + ly, swap ? 0 : s * .43, swap ? .06 : 7.4, th, swap ? 7.4 : .06))));
    } else if (p.t === 'ramp') {
      g.add(mesh(G.deck, M.deck, -f[0] * 3, y + 1.2, -f[1] * 3));
      for (let i = 0; i < 8; i++) { const sh = 2.4 / 8 * (i + 1), off = 6 - .75 * (i + .5); g.add(mesh(G.unit, M.stair, f[0] * off, y + sh / 2, f[1] * off, f[0] ? .83 : 6, sh, f[1] ? .83 : 6)); }
      g.add(mesh(G.unit, M.red, -f[0] * 3, y + 2.42, -f[1] * 3, f[0] ? .12 : 6, .04, f[1] ? .12 : 6));
    } else if (p.t === 'pad') {
      g.add(mesh(G.padBase, M.steel, 0, y + .14, 0));
      const r = mesh(G.padRing, M.red, 0, y + .42, 0); r.rotation.x = Math.PI / 2; g.add(r);
      g.add(mesh(G.arrow, M.red, 0, y + 1.3, 0));
    } else if (p.t === 'zip') {
      const bx = clamp(f[0] * 16, -HALF - p.x, HALF - p.x), bz = clamp(f[1] * 16, -HALF - p.z, HALF - p.z), ay = y + 2.4, by = y + 8.4;
      g.add(mesh(G.pole, M.steel, 0, (y + ay) / 2, 0, 1, ay - y, 1), mesh(G.pole, M.steel, bx, (y + by) / 2, bz, 1, by - y, 1));
      g.add(mesh(G.knot, M.red, 0, ay, 0), mesh(G.knot, M.red, bx, by, bz));
      const a = new THREE.Vector3(0, ay, 0), b = new THREE.Vector3(bx, by, bz), d = b.clone().sub(a);
      const c = mesh(G.pole, M.orange, 0, 0, 0, .4, d.length(), .4); c.position.copy(a).addScaledVector(d, .5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); g.add(c);
    } else if (p.t === 'safe') {
      const h = 3.4, T = .4;
      if (f[1] !== -1) g.add(mesh(G.unit, M.steel, 0, h / 2, -3 - T / 2, 6 + 2 * T, h, T));
      if (f[1] !== 1) g.add(mesh(G.unit, M.steel, 0, h / 2, 3 + T / 2, 6 + 2 * T, h, T));
      if (f[0] !== -1) g.add(mesh(G.unit, M.steel, -3 - T / 2, h / 2, 0, T, h, 6));
      if (f[0] !== 1) g.add(mesh(G.unit, M.steel, 3 + T / 2, h / 2, 0, T, h, 6));
      g.add(mesh(G.unit, M.cyanGlass, 0, h + .2, 0, 6 + 2 * T, .4, 6 + 2 * T));
      g.add(mesh(G.unit, M.cyanGlass, 0, .03, 0, 5.8, .04, 5.8));
      g.add(mesh(G.unit, M.white, f[0] * 3, .04, f[1] * 3, f[0] ? .32 : 6, .05, f[1] ? .32 : 6)); // weiße Schwelle an der Öffnung
      const sign = mesh(G.sign, M.sign, f[0] * 3.05, h - .85, f[1] * 3.05); sign.rotation.y = Math.atan2(f[0], f[1]); g.add(sign);
    } else if (p.t === 'hound') {
      g.add(mesh(G.hound, M.steel, 0, .58, 0, 1.05, .5, 1.45));
      const e = mesh(G.eye, M.red, f[0] * .75, .7, f[1] * .75); g.add(e);
      const r = mesh(G.disc, M.red, 0, .04, 0, 1.6, 1.6, 1); r.rotation.x = -Math.PI / 2; g.add(r);
    } else if (p.t === 'vault') {
      const r = mesh(G.ring, M.gold, 0, .05, 0); r.rotation.x = -Math.PI / 2; g.add(r);
      g.add(mesh(G.crate, M.steel, 0, .45, 0), mesh(G.unit, M.gold, 0, .55, 0, 1.29, .12, .89));
    } else if (p.t === 'spawn') {
      const r = mesh(G.disc, M.white, 0, y + .05, 0); r.rotation.x = -Math.PI / 2; g.add(r);
      g.add(mesh(G.body, M.cyanGlass, 0, y + .9, 0));
      const a = mesh(G.arrow, M.red, f[0] * .8, y + .12, f[1] * .8, .6, .7, .6); a.rotation.set(f[1] ? (f[1] > 0 ? Math.PI / 2 : -Math.PI / 2) : 0, 0, f[0] ? (f[0] > 0 ? -Math.PI / 2 : Math.PI / 2) : 0); g.add(a);
    }
    return g;
  }
  function rebuildAll() {
    if (!S.root) return;
    while (S.root.children.length) S.root.remove(S.root.children[0]);
    S.pieces.forEach((p, i) => { const g = buildPiece(p); g.userData.idx = i; g.traverse(o => { o.userData.idx = i; }); S.root.add(g); });
    updateStatus();
  }

  // ---------------------------------------------------------------- Szene
  function initScene() {
    initAssets();
    const cv = document.createElement('canvas'); cv.className = 'ms-cv'; S.el.stage.appendChild(cv); S.el.cv = cv;
    const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1));
    if (THREE.sRGBEncoding) r.outputEncoding = THREE.sRGBEncoding;
    r.setClearColor(0x0e1014, 1);
    S.renderer = r;
    const sc = new THREE.Scene(); sc.fog = new THREE.Fog(0x0e1014, 120, 260); S.scene = sc;
    S.camera = new THREE.PerspectiveCamera(50, 1, .3, 500);
    sc.add(new THREE.HemisphereLight(0xe8eef8, 0x1a1d24, 1.05));
    const sun = new THREE.DirectionalLight(0xffffff, .9); sun.position.set(30, 60, 24); sc.add(sun);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(92, 92), new THREE.MeshLambertMaterial({ color: 0x2b3038 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -.01; sc.add(floor);
    const grid = new THREE.GridHelper(HALF * 2, HALF, 0x4a5160, 0x2a2f3a); grid.position.y = .01; sc.add(grid);
    const major = new THREE.GridHelper(HALF * 2, 6, 0x6f7787, 0x6f7787); major.position.y = .015; major.material.transparent = true; major.material.opacity = .45; sc.add(major);
    // Arena-Grenze: rote Linie + halbtransparente Außenwände (±44)
    const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(HALF * 2, .02, HALF * 2)), new THREE.LineBasicMaterial({ color: 0xff2424 })); edge.position.y = .03; sc.add(edge);
    const bw = new THREE.MeshBasicMaterial({ color: 0x9aa3b2, transparent: true, opacity: .07, side: THREE.DoubleSide, depthWrite: false });
    [[0, -44, 90, 0], [0, 44, 90, 0], [-44, 0, 90, 1], [44, 0, 90, 1]].forEach(([x, z, w, rot]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 6), bw); m.position.set(x, 3, z); if (rot) m.rotation.y = Math.PI / 2; sc.add(m); });
    // Mitte + Team-Hälften (blau = +Z, rot = −Z)
    const half = (z, col) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(84, .25), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .5 })); m.rotation.x = -Math.PI / 2; m.position.set(0, .02, z); sc.add(m); };
    half(41.6, 0x38bdf8); half(-41.6, 0xff2424);
    S.elevPlane = new THREE.Mesh(new THREE.PlaneGeometry(84, 84), new THREE.MeshBasicMaterial({ color: 0xf5f7fa, transparent: true, opacity: .035, depthWrite: false, side: THREE.DoubleSide }));
    S.elevPlane.rotation.x = -Math.PI / 2; S.elevPlane.visible = false; sc.add(S.elevPlane);
    S.root = new THREE.Group(); sc.add(S.root);
    S.ray = new THREE.Raycaster(); S.ndc = new THREE.Vector2(); S.plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0); S.hit = new THREE.Vector3();
    S.ready = true;
    bindCanvas(cv);
    resize();
  }
  function disposeScene() {
    if (!S.ready) return;
    cancelAnimationFrame(S.raf); S.raf = 0;
    try {
      S.scene.traverse(o => { if (o.geometry && !Object.values(S.geos).includes(o.geometry)) o.geometry.dispose(); });
      S.renderer.dispose(); if (S.renderer.forceContextLoss) S.renderer.forceContextLoss();
    } catch (e) {}
    if (S.el.cv && S.el.cv.parentNode) S.el.cv.parentNode.removeChild(S.el.cv);
    S.renderer = null; S.scene = null; S.root = null; S.ghost = null; S.ghostKey = ''; S.wire = null; S.ready = false;
  }
  function resize() {
    if (!S.ready) return;
    const w = S.el.stage.clientWidth || innerWidth, h = S.el.stage.clientHeight || innerHeight;
    S.renderer.setSize(w, h, false); S.camera.aspect = w / Math.max(1, h); S.camera.updateProjectionMatrix();
  }
  function placeCamera() {
    const c = S.cam, cp = Math.cos(c.pitch);
    S.camera.position.set(c.tx + Math.sin(c.yaw) * cp * c.dist, Math.sin(c.pitch) * c.dist, c.tz + Math.cos(c.yaw) * cp * c.dist);
    S.camera.lookAt(c.tx, S.lv * ELEV * .5, c.tz);
  }

  // ---------------------------------------------------------------- Ghost & Validierung
  function curDef() { return DEFS[S.tool]; }
  function lvFor(def) { return def.elev ? S.lv : 0; }
  function pieceAt(x, z) { // Bildschirmpunkt -> platzierbare Position auf der aktuellen Ebene
    const def = curDef(), y = lvFor(def) * ELEV;
    S.plane.constant = -y;
    if (!S.ray.ray.intersectPlane(S.plane, S.hit)) return null;
    if (Math.abs(S.hit.x) > HALF + 6 || Math.abs(S.hit.z) > HALF + 6) return null;
    const s = snapXZ(def, S.rot, S.hit.x, S.hit.z);
    return { t: def.t, x: s.x, z: s.z, y: +(y).toFixed(2), r: S.rot };
  }
  // Touch: Tipp auf eine Oberseite stapelt direkt darauf (solange keine Ebene per Y+ gewählt ist), sonst Rasterebene
  function hoverPiece() {
    const def = curDef();
    if (S.mobile && def.elev && S.lv === 0 && S.root) {
      S.root.updateMatrixWorld(true);
      const h = S.ray.intersectObjects(S.root.children, true).find(q => q.face && q.object.isMesh);
      if (h && h.face.normal.clone().transformDirection(h.object.matrixWorld).y > .6) {
        const s = snapXZ(def, S.rot, h.point.x, h.point.z), lv = clamp(Math.round(h.point.y / ELEV), 0, MAX_LV);
        return { t: def.t, x: s.x, z: s.z, y: +(lv * ELEV).toFixed(2), r: S.rot };
      }
    }
    return pieceAt();
  }
  function validate(p) {
    if (!p) return 'OUT OF BOUNDS';
    if (S.pieces.length >= MAX_PIECES) return `PIECE LIMIT ${MAX_PIECES}`;
    const def = curDef();
    if (def.max && S.pieces.filter(q => q.t === def.t).length >= def.max) return `MAX ${def.max} ${def.name}S`;
    if (S.pieces.some(q => q.t === p.t && q.x === p.x && q.z === p.z && q.y === p.y)) return 'ALREADY PLACED';
    return '';
  }
  function updateGhost() {
    if (!S.ready) return;
    const p = S.hover, key = p ? `${p.t}|${p.r}|${p.y}` : '';
    if (key !== S.ghostKey) {
      if (S.ghost) { S.scene.remove(S.ghost); S.ghost = null; }
      S.ghostKey = key;
      if (p) {
        S.ghost = buildPiece(Object.assign({}, p, { x: 0, z: 0 }));
        S.ghost.traverse(o => { if (o.isMesh) { o.material = S.mats.ghostOk; o.renderOrder = 5; } });
        if (p.y > 0) { const ln = mesh(S.geos.unit, S.mats.ghostOk, 0, p.y / 2, 0, .05, p.y, .05); S.ghost.add(ln); }
        S.scene.add(S.ghost);
      }
    }
    if (S.ghost && p) {
      S.ghost.position.set(p.x, 0, p.z);
      const bad = !!S.invalid, m = bad ? S.mats.ghostBad : (PAD.on ? S.mats.ghostPad : S.mats.ghostOk);
      S.ghost.traverse(o => { if (o.isMesh) o.material = m; });
    }
    const cell = p ? p.x + '|' + p.z : '';
    if (cell && S.cell && cell !== S.cell) tick(1150, .22, 45); // dezenter Raster-Klick
    S.cell = cell;
    S.elevPlane.visible = curDef().elev && S.lv > 0;
    S.elevPlane.position.y = S.lv * ELEV;
  }
  function pickIndex() { // vorhandener Baustein unter dem Cursor
    if (!S.root) return -1;
    const hits = S.ray.intersectObjects(S.root.children, true);
    for (let i = 0; i < hits.length; i++) { const ix = hits[i].object.userData.idx; if (typeof ix === 'number') return ix; }
    return -1;
  }

  // ---------------------------------------------------------------- Bearbeiten
  function pushUndo() { S.undo.push(JSON.stringify(S.pieces)); if (S.undo.length > 80) S.undo.shift(); }
  function changed() { rebuildAll(); S.hoverDirty = true; scheduleSave(); }
  function placeAtCursor() {
    const p = S.hover, err = validate(p);
    if (err) { toast(err, true); tick(180); return; }
    pushUndo(); S.pieces.push(p); changed(); tick(620);
  }
  function deleteAtCursor() {
    let ix = PAD.on ? padTarget() : pickIndex();
    if (ix < 0 && !PAD.on && S.hover) ix = S.pieces.findIndex(q => Math.abs(q.x - S.hover.x) < 1.01 && Math.abs(q.z - S.hover.z) < 1.01);
    if (ix < 0) return;
    pushUndo(); S.pieces.splice(ix, 1); changed(); tick(300);
  }
  function undo() {
    if (!S.undo.length) { toast('NOTHING TO UNDO'); return; }
    try { S.pieces = cleanPieces(JSON.parse(S.undo.pop())); } catch (e) {}
    changed(); toast('UNDO');
  }
  function confirmStep(key, label) { // 2-Klick-Bestätigung für destruktive Aktionen
    const now = performance.now();
    if (S.confirm === key && now - S.confirmT < 2200) { S.confirm = ''; return true; }
    S.confirm = key; S.confirmT = now; toast(label + (S.mobile ? localText(' — TAP AGAIN TO CONFIRM', ' — ZUM BESTÄTIGEN ERNEUT TIPPEN') : localText(' — CLICK AGAIN TO CONFIRM', ' — ZUM BESTÄTIGEN ERNEUT KLICKEN')), true);
    return false;
  }
  function clearMap() {
    if (!S.pieces.length) return;
    if (!confirmStep('clear', localText('CLEAR MAP', 'MAP LEEREN'))) return;
    pushUndo(); S.pieces = []; changed(); toast(S.mobile ? localText('MAP CLEARED — UNDO TO RESTORE', 'MAP GELEERT — MIT RÜCKGÄNGIG WIEDERHERSTELLEN') : localText('MAP CLEARED — CTRL+Z TO RESTORE', 'MAP GELEERT — MIT STRG+Z WIEDERHERSTELLEN'));
  }
  function scheduleSave() { S.saveT = 0.6; if (S.confirm === 'discard') S.confirm = ''; }
  function saveNow(silent) {
    S.saveT = 0;
    S.name = cleanName(S.el.name ? S.el.name.value : S.name);
    const row = upsertMap({ id: S.mapId || uid(), name: S.name, pieces: S.pieces });
    S.saveFailed = !row;
    if (!row) return false;
    S.mapId = row.id;
    const active = setActive(row.id);
    renderMaps();
    if (!active) {
      toast(localText('COULD NOT ACTIVATE MAP', 'MAP KONNTE NICHT AKTIVIERT WERDEN'), true);
      return false;
    }
    if (!silent) toast(localText('SAVED', 'GESPEICHERT') + ' // ' + mapSummary(row));
    return true;
  }
  function mapSummary(m) {
    return `${m.name} • ${m.pieces.length} ${localText('PIECES', 'BAUTEILE')}`;
  }
  function flushDraft() {
    if (S.saveT > 0 || S.saveFailed || (!S.mapId && S.pieces.length)) return saveNow(true);
    return true;
  }
  function showDraft(m) {
    S.saveT = 0; S.saveFailed = false; S.confirm = '';
    S.mapId = m.id; S.name = cleanName(m.name); S.pieces = cleanPieces(m.pieces); S.undo = [];
    if (S.el.name) S.el.name.value = S.name;
    if (m.id) setActive(m.id);
    rebuildAll(); S.hoverDirty = true; renderMaps();
  }
  function loadMap(id) {
    if (!flushDraft()) return;
    const m = loadAll().find(q => q.id === id);
    if (!m) return;
    showDraft(m);
    toast(localText('LOADED', 'GELADEN') + ' // ' + S.name);
  }
  function newMap() {
    if (!flushDraft()) return;
    const n = loadAll().length + 1;
    showDraft({ id: '', name: `ARENA ${String(n).padStart(2, '0')}`, pieces: [] });
    toast(localText('NEW MAP — START BUILDING', 'NEUE MAP — JETZT BAUEN'));
  }
  function deleteMap(id) {
    if (!confirmStep('del' + id, localText('DELETE MAP', 'MAP LÖSCHEN'))) return;
    const list = loadAll(true);
    if (!list) return;
    const remaining = list.filter(m => m.id !== id);
    if (!saveAll(remaining)) {
      toast(localText('DELETE FAILED', 'LÖSCHEN FEHLGESCHLAGEN'), true);
      return;
    }
    if (S.mapId === id) {
      if (!remaining.length) setActive('');
      showDraft(remaining[0] || { id: '', name: 'ARENA 01', pieces: [] });
    } else {
      if (getActiveId() === id) setActive(remaining.length ? remaining[0].id : '');
      renderMaps();
    }
    toast(localText('MAP DELETED', 'MAP GELÖSCHT'));
  }
  function copyCode() {
    const code = encodeMap(S.el.name.value, S.pieces);
    const done = () => toast(`SHARE CODE COPIED • ${code.length} CHARS`);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, () => openDialog('copy', code));
      else openDialog('copy', code);
    } catch (e) { openDialog('copy', code); }
  }
  function shareDiscord() {
    copyCode(); // zuerst kopieren, solange das Fenster den Fokus hat
    if (window.FX07 && window.FX07.discordClick) window.FX07.discordClick();
  }
  function importCode(txt) {
    let m;
    try { m = decodeMap(txt); } catch (e) { toast('INVALID SHARE CODE', true); return false; }
    if (!flushDraft()) return false;
    const row = upsertMap({ id: uid(), name: m.name, pieces: m.pieces });
    if (!row) return false;
    showDraft(row);
    toast(localText('IMPORTED', 'IMPORTIERT') + ' // ' + mapSummary(row));
    return true;
  }
  function testPlay() {
    if (!saveNow(true)) return;
    if (!window.FX07 || !window.FX07.testPlay) { toast('GAME NOT READY', true); return; }
    S.play = null; close(true);
    if (!window.FX07.testPlay()) { open(); toast('ENTER A CALLSIGN IN THE MAIN MENU FIRST', true); }
  }

  // ---------------------------------------------------------------- UI
  function h(tag, cls, txt) { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; }
  function btn(txt, cls, fn, title) { const b = h('button', 'ms-btn ' + (cls || ''), txt); b.type = 'button'; if (title) b.title = title; b.onclick = e => { e.stopPropagation(); fn(); }; return b; }
  // Match applyI18n's data-de convention for controls created after startup.
  function translated(el, de, title) {
    el.dataset.en = el.textContent; el.dataset.de = de;
    el.textContent = localText(el.dataset.en, de);
    if (title) {
      el.dataset.enTitle = el.title; el.dataset.deTitle = title;
      el.title = localText(el.title, title);
    }
    return el;
  }
  function discordBtn() { // v0.13: kompakter Share-Button mit Inline-Icon; URL & +10-♦-Belohnung liegen in game.js (FX07.discordClick)
    const b = btn('', 'discord', shareDiscord, 'Copy the share code and open the Discord crew');
    b.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7.5 6.5c1.4-.7 2.9-1 4.5-1s3.1.3 4.5 1c1.6 2.4 2.4 5 2.3 8-1.4 1.1-2.9 1.8-4.5 2.2l-.9-1.6M7.5 6.5C5.9 8.9 5.1 11.5 5.2 14.5c1.4 1.1 2.9 1.8 4.5 2.2l.9-1.6M8.2 14.2c2.5 1.1 5.1 1.1 7.6 0"/><circle cx="9.6" cy="11.4" r="1.1"/><circle cx="14.4" cy="11.4" r="1.1"/></svg><span>SHARE ON DISCORD</span>';
    return b;
  }
  function buildUI() {
    if (S.el.root) return;
    const root = h('div', 'ms07 hidden'); root.id = 'ms07'; root.setAttribute('aria-label', 'MAP STUDIO // 07');
    const stage = h('div', 'ms-stage'); root.appendChild(stage); S.el.stage = stage;
    // Kopfzeile
    const top = h('header', 'ms-top');
    const brand = h('div', 'ms-brand'); brand.innerHTML = '<b>MAP STUDIO <i>//</i> 07</b><span>FLEXSTAX//07 · CUSTOM ARENA BUILDER</span>';
    const name = h('input', 'ms-name'); name.type = 'text'; name.maxLength = 22; name.spellcheck = false; name.placeholder = 'ARENA NAME…';
    name.oninput = () => scheduleSave(); name.onchange = () => { name.value = cleanName(name.value); scheduleSave(); };
    S.el.name = name;
    const acts = h('div', 'ms-acts');
    acts.append(
      btn('DISCOVER', 'disc', () => { toggleDiscover(true); tick(700); }, 'Community maps: play, remix, save'),
      translated(btn('NEW', '', newMap, 'New empty map'), 'NEU', 'Neue leere Map'),
      translated(btn('SAVE', '', () => saveNow(false), 'Save locally'), 'SPEICHERN', 'Lokal speichern'),
      btn('UNDO', '', undo, 'Ctrl+Z'),
      translated(btn('CLEAR MAP', 'warn', clearMap), 'MAP LEEREN'),
      btn('COPY CODE', '', copyCode, 'Copy the map code without publishing'),
      btn('IMPORT CODE', '', () => openDialog('import')),
      btn('PUBLISH / SHARE', '', publishMap, 'Add to your community feed, copy the code, share on Discord'),
      btn('PLAY TEST ▶', 'primary', testPlay, 'Live Quick Match vs bots on this map'),
      btn('✕', 'close', () => close(false), 'Close (Esc)')
    );
    top.append(brand, name, acts); root.appendChild(top);
    // Bausteine
    const pal = h('aside', 'ms-pal'); pal.appendChild(h('div', 'ms-h', 'PIECES'));
    S.el.tools = DEFS.map((d, i) => {
      const b = h('button', 'ms-tool'); b.type = 'button';
      b.innerHTML = `<kbd>${i + 1}</kbd><span><b></b><small></small></span>`;
      b.querySelector('b').textContent = d.name; b.querySelector('small').textContent = d.sub;
      b.onclick = e => { e.stopPropagation(); setTool(i); };
      pal.appendChild(b); return b;
    });
    root.appendChild(pal);
    // Gespeicherte Maps
    const side = h('aside', 'ms-maps'); side.appendChild(translated(h('div', 'ms-h', 'SAVED MAPS'), 'GESPEICHERTE MAPS'));
    const list = h('div', 'ms-list'); side.appendChild(list); S.el.list = list;
    side.appendChild(translated(h('div', 'ms-note', 'Saved maps appear in the lobby under CHANGE ARENA → CUSTOM.'), 'Gespeicherte Maps findest du in der Lobby unter Arena wechseln → CUSTOM.'));
    root.appendChild(side); S.el.side = side;
    // Statuszeile
    const st = h('footer', 'ms-status');
    const info = h('div', 'ms-info'); S.el.info = info;
    const help = h('div', 'ms-help');
    help.innerHTML = '<span><kbd>LMB</kbd> PLACE</span><span><kbd>RMB</kbd>/<kbd>X</kbd> DELETE</span><span><kbd>RMB</kbd> DRAG ORBIT</span><span><kbd>WASD</kbd>/<kbd>MMB</kbd> PAN</span><span><kbd>WHEEL</kbd> ZOOM</span><span><kbd>R</kbd> ROTATE 90°</span><span><kbd>Q</kbd>/<kbd>E</kbd> RAISE / LOWER</span><span><kbd>CTRL+Z</kbd> UNDO</span><span><kbd>1–9</kbd> PIECE</span>';
    st.append(info, help); root.appendChild(st);
    buildMobileUI(root, side);
    const pb = h('div', 'ms-padbar'); pb.setAttribute('aria-hidden', 'true'); root.appendChild(pb); S.el.padbar = pb; // v0.18: nur bei aktivem Controller sichtbar
    // v0.18: DISCOVER-Overlay
    const disc = h('section', 'ms-disc hidden'), dhd = h('div', 'ms-disc-h'), dbox = h('div'); disc.setAttribute('aria-label', 'Community maps');
    const dt = h('b'); dt.innerHTML = 'COMMUNITY MAPS <i>//</i> DISCOVER';
    dhd.append(dt, btn('BACK TO BUILDER', '', () => { toggleDiscover(false); tick(420); }));
    disc.append(dhd, dbox); root.appendChild(disc); S.el.disc = disc; S.el.discBox = dbox;
    const tst = h('div', 'ms-toast'); root.appendChild(tst); S.el.toast = tst;
    // Dialog (Import / Code anzeigen)
    const dlg = h('div', 'ms-dlg hidden'), card = h('div', 'ms-card');
    const dh = h('b', 'ms-dh'), ta = h('textarea', 'ms-ta'); ta.spellcheck = false;
    const row = h('div', 'ms-row');
    const ok = btn('IMPORT', 'primary', () => { if (S.dlgMode === 'import') { if (importCode((/FX07M1:[A-Za-z0-9+/=]+/.exec(ta.value) || [ta.value])[0])) closeDialog(); } else closeDialog(); tick(520); });
    const dd = btn('DROP IT IN DISCORD', 'discord', () => { const c = S.el.ta.value; try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(c).catch(() => {}); } catch (e) {} if (window.FX07 && window.FX07.discordClick) window.FX07.discordClick(); else window.open(DISCORD_URL, '_blank', 'noopener,noreferrer'); }, 'Copy the code and open the Discord');
    const no = btn('CANCEL', '', closeDialog); S.el.ddc = dd; S.el.dno = no;
    row.append(ok, dd, no);
    card.append(dh, ta, row); dlg.appendChild(card); root.appendChild(dlg);
    S.el.dlg = dlg; S.el.dh = dh; S.el.ta = ta; S.el.dok = ok;
    document.body.appendChild(root); S.el.root = root; S.el.top = top; S.el.acts = acts;
    addEventListener('resize', () => { if (S.open) { syncLayout(); resize(); } });
    // Einmalige Fenster-Listener (pro Öffnen neu gebunden würden alte Canvas-Listener den Mausklick verschlucken)
    // v0.18: Nichts aus dem Studio erreicht die Fenster-Handler des Spiels. Eigene Fenster-Listener laufen deshalb in der Capture-Phase.
    ['pointerdown', 'pointerup', 'pointermove', 'pointercancel', 'pointerover', 'pointerout', 'mousedown', 'mouseup', 'mousemove', 'click', 'dblclick', 'auxclick', 'contextmenu', 'wheel', 'touchstart', 'touchmove', 'touchend', 'touchcancel', 'keydown', 'keyup', 'selectstart', 'dragstart']
      .forEach(t => root.addEventListener(t, e => e.stopPropagation(), { passive: true }));
    root.addEventListener('mousemove', e => { if (PAD.on && Math.abs(e.movementX) + Math.abs(e.movementY) > 2) setPad(false); }, true); // Maus übernimmt wieder
    root.addEventListener('pointerdown', e => { if (PAD.on && e.isTrusted) setPad(false); }, true);
    addEventListener('mouseup', onMouseUp, true);
    addEventListener('blur', clearTouch);
    document.addEventListener('visibilitychange', () => { if (document.hidden) clearTouch(); });
    ['touchend', 'touchcancel'].forEach(t => addEventListener(t, e => { if (e.touches && !e.touches.length) clearTouch(); }, { passive: true, capture: true }));
  }

  // ---------------------------------------------------------------- v0.16: Handy-/Tablet-Oberfläche
  const IC = {
    rot: '<path d="M19.5 12a7.5 7.5 0 1 1-2.4-5.500"/><path d="M19.800 3v5h-5"/>',
    up: '<path d="M4 18.500h16M12 14.500V4M7.500 8.500L12 4l4.500 4.500"/>',
    down: '<path d="M4 18.500h16M12 4v10.500M7.500 10L12 14.500l4.500-4.500"/>',
    undo: '<path d="M8.500 5L4 9.500 8.500 14"/><path d="M4 9.500h10a5.500 5.500 0 0 1 0 11H9"/>'
  };
  function fab(ic, label, fn) {
    const b = btn('', 'msm-fab', fn); b.setAttribute('aria-label', label);
    b.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="square" aria-hidden="true">${IC[ic]}</svg>`; return b;
  }
  function rotate() { S.rot = (S.rot + 1) % 4; S.hoverDirty = true; updateStatus(); tick(700); }
  function layer(d) { S.lv = clamp(S.lv + d, 0, MAX_LV); S.hoverDirty = true; updateStatus(); tick(d > 0 ? 760 : 460); }
  function buildMobileUI(root, side) {
    const bar = h('div', 'msm-bar');
    bar.append(btn('UNDO', '', undo), btn('PLAY TEST', 'primary', testPlay), btn('CODE / SHARE', '', () => toggleSheet()), btn('EXIT', '', () => close(false)));
    const info = h('div', 'msm-info'); S.el.minfo = info;
    const fabs = h('div', 'msm-fabs');
    fabs.append(fab('rot', 'Rotate 90 degrees', rotate), fab('up', 'Layer up', () => layer(1)), fab('down', 'Layer down', () => layer(-1)), fab('undo', 'Undo', undo));
    const foot = h('div', 'msm-foot'), pill = h('div', 'msm-modes');
    S.el.modes = ['place', 'orbit', 'delete'].map(m => { const b = btn(m.toUpperCase(), '', () => setMode(m)); b.dataset.m = m; pill.appendChild(b); return b; });
    S.el.blocks = btn('BLOCKS', 'msm-blocks', () => toggleTray());
    foot.append(pill, S.el.blocks);
    // CODE / SHARE: vorhandene Kartenliste + Aktionen als ein Blatt
    const sh = h('div', 'msm-sheet'), row = h('div', 'msm-acts');
    row.append(btn('DISCOVER MAPS', 'primary', () => { toggleSheet(false); toggleDiscover(true); tick(700); }), btn('PUBLISH / SHARE', '', publishMap), btn('COPY SHARE CODE', '', copyCode), btn('IMPORT CODE', '', () => openDialog('import')), translated(btn('SAVE', '', () => saveNow(false)), 'SPEICHERN'), translated(btn('NEW', '', newMap), 'NEU'), translated(btn('CLEAR MAP', 'warn', clearMap), 'MAP LEEREN'), discordBtn());
    const x = btn('✕', 'msm-x', () => toggleSheet(false)); x.setAttribute('aria-label', 'Close');
    sh.append(x, h('div', 'ms-h', 'ARENA NAME'), row); side.insertBefore(sh, side.firstChild); S.el.sheet = sh; S.el.sheetRow = row;
    S.el.mbar = bar; root.append(bar, info, fabs, foot);
  }
  function syncLayout() {
    let m = false;
    try { m = window.matchMedia('(max-width:900px),(pointer:coarse)').matches; } catch (e) { m = innerWidth <= 900; }
    S.mobile = m; S.el.root.classList.toggle('ms-m', m);
    if (m) S.el.sheet.insertBefore(S.el.name, S.el.sheetRow); else { S.el.top.insertBefore(S.el.name, S.el.acts); toggleTray(false); toggleSheet(false); }
    clearTouch(); setMode(S.mode);
  }
  function toggleTray(on) { const c = S.el.root.classList; c.toggle('msm-tray', on === undefined ? !c.contains('msm-tray') : on); }
  function toggleSheet(on) { const c = S.el.root.classList; c.toggle('msm-share', on === undefined ? !c.contains('msm-share') : on); if (c.contains('msm-share')) renderMaps(); }
  function setMode(m) {
    S.mode = m; S.el.modes.forEach(b => { b.classList.toggle('on', b.dataset.m === m); b.setAttribute('aria-pressed', b.dataset.m === m ? 'true' : 'false'); });
    if (S.mobile) { S.hover = null; S.mouse = null; updateGhost(); updateStatus(); }
  }
  function openDialog(mode, text) {
    S.dlgMode = mode;
    const pub = mode === 'publish'; S.el.ddc.classList.toggle('hidden', !pub); S.el.dno.classList.toggle('hidden', mode !== 'import');
    S.el.dh.textContent = pub ? `PUBLISHED // ${S.name} — COPY THE CODE BELOW` : mode === 'import' ? 'IMPORT CODE // PASTE A FX07M1 SHARE CODE' : 'SHARE CODE // COPY MANUALLY';
    S.el.ta.value = text || ''; S.el.ta.readOnly = mode !== 'import';
    S.el.dok.textContent = mode === 'import' ? 'IMPORT' : 'DONE';
    S.el.dlg.classList.remove('hidden');
    setTimeout(() => { try { S.el.ta.focus(); if (mode !== 'import') S.el.ta.select(); } catch (e) {} }, 0);
  }
  function closeDialog() { S.el.dlg.classList.add('hidden'); S.dlgMode = ''; }
  function setTool(i) {
    S.tool = clamp(i, 0, DEFS.length - 1);
    S.el.tools.forEach((b, k) => b.classList.toggle('on', k === S.tool));
    if (S.mobile) { S.el.blocks.textContent = 'BLOCKS · ' + curDef().name; toggleTray(false); if (S.mode !== 'place') setMode('place'); }
    S.hoverDirty = true; updateStatus(); tick(520);
  }
  function renderMaps() {
    if (!S.el.list) return;
    const list = loadAll(), act = getActiveId();
    S.el.list.innerHTML = '';
    if (!list.length) S.el.list.appendChild(translated(h('div', 'ms-empty', 'NO SAVED MAPS YET'), 'NOCH KEINE MAPS GESPEICHERT'));
    list.forEach(m => {
      const row = h('div', 'ms-map' + (m.id === S.mapId ? ' cur' : ''));
      const nm = h('button', 'ms-mapn'); nm.type = 'button';
      nm.innerHTML = '<b></b><small></small>';
      nm.querySelector('b').textContent = m.name;
      const count = nm.querySelector('small');
      count.textContent = `${m.pieces.length} PIECES` + (m.id === act ? ' • ACTIVE' : '');
      translated(count, `${m.pieces.length} BAUTEILE` + (m.id === act ? ' • AKTIV' : ''));
      nm.onclick = e => { e.stopPropagation(); loadMap(m.id); };
      const del = translated(btn('DEL', 'warn sm', () => deleteMap(m.id), 'Delete'), 'LÖSCHEN', 'Löschen');
      row.append(nm, del); S.el.list.appendChild(row);
    });
  }
  function updateStatus() {
    if (!S.el.info) return;
    const d = curDef(), p = S.hover;
    const counts = { spawn: 0, hound: 0 }; S.pieces.forEach(q => { if (q.t in counts) counts[q.t]++; });
    S.el.info.innerHTML = '';
    const add = (k, v, cls) => { const s = h('span', cls || ''); s.innerHTML = `<i>${k}</i>`; s.appendChild(h('b', '', v)); S.el.info.appendChild(s); };
    add('PIECE', d.name, 'hl');
    add('ROT', `${S.rot * 90}°`);
    add('ELEV', d.elev ? `${(S.lv * ELEV).toFixed(1)} M` : 'GROUND');
    add('POS', p ? `${p.x} / ${p.z}` : '—');
    add('PIECES', `${S.pieces.length}/${MAX_PIECES}`);
    add('SPAWNS', String(counts.spawn), counts.spawn ? '' : 'dim');
    add('HOUNDS', `${counts.hound}/6`);
    if (S.invalid && p) add('!', S.invalid, 'bad');
    if (S.el.minfo) S.el.minfo.textContent = `${S.rot * 90}° · Y ${d.elev ? (S.lv * ELEV).toFixed(1) + ' M' : 'GROUND'} · ${S.pieces.length}/${MAX_PIECES}`;
  }
  let toastTimer = 0;
  function toast(msg, bad) {
    const t = S.el.toast; if (!t) return;
    t.textContent = msg; t.className = 'ms-toast on' + (bad ? ' bad' : '');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.className = 'ms-toast'; }, 1900);
  }
  let actx = null, tickT = 0;
  function tick(freq, vol, gap) { // kurzer UI-Klick (eigener, winziger AudioContext; scheitert still)
    try {
      const now = performance.now(), F = window.FX07, mv = F && F.uiVol ? F.uiVol() : 1; // v0.18: Master, SFX-Regler und Mute des Spielers
      if (!(mv > .001) || now - tickT < (gap || 0)) return; tickT = now;
      const lvl = .035 * mv * (vol || 1);
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume().catch(() => {});
      const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
      o.type = 'triangle'; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(freq * 1.6, t + .06);
      g.gain.setValueAtTime(Math.max(.0002, lvl), t); g.gain.exponentialRampToValueAtTime(.0001, t + .09);
      o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + .1);
    } catch (e) {}
  }

  // ---------------------------------------------------------------- Eingabe
  function setRay(e) {
    const r = S.el.cv.getBoundingClientRect();
    S.ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    S.mouse = { x: e.clientX, y: e.clientY };
    placeCamera(); S.ray.setFromCamera(S.ndc, S.camera);
  }
  function refreshHover() {
    if (PAD.on && S.ready) { S.hover = padPiece(); S.invalid = validate(S.hover); S.hoverDirty = false; updateGhost(); updateStatus(); return; }
    if (!S.mouse || !S.ready) { S.hoverDirty = false; return; }
    setRay({ clientX: S.mouse.x, clientY: S.mouse.y });
    S.hover = S.mobile && S.mode !== 'place' ? null : hoverPiece();
    S.invalid = S.hover ? validate(S.hover) : '';
    S.hoverDirty = false;
    updateGhost(); updateStatus();
  }
  function bindCanvas(cv) {
    cv.addEventListener('contextmenu', e => e.preventDefault());
    cv.addEventListener('mousedown', e => {
      e.preventDefault();
      S.drag = { b: e.button, x: e.clientX, y: e.clientY, moved: 0, shift: e.shiftKey };
    });
    cv.addEventListener('mousemove', e => {
      if (PAD.on) return; // Controller führt gerade den Cursor
      const d = S.drag;
      if (d) {
        const dx = e.clientX - d.x, dy = e.clientY - d.y; d.moved += Math.abs(dx) + Math.abs(dy); d.x = e.clientX; d.y = e.clientY;
        if (d.b === 2 && d.moved > 4) { S.cam.yaw -= dx * .0065; S.cam.pitch = clamp(S.cam.pitch + dy * .005, .22, 1.48); }
        else if (d.b === 1 || (d.b === 0 && d.shift)) pan(-dx * S.cam.dist * .0016, -dy * S.cam.dist * .0016);
      }
      setRay(e); S.hover = pieceAt(); S.invalid = S.hover ? validate(S.hover) : ''; updateGhost(); updateStatus();
    });
    cv.addEventListener('pointerdown', touchDown); cv.addEventListener('pointermove', touchMove);
    cv.addEventListener('pointerup', e => touchUp(e, false)); cv.addEventListener('pointercancel', e => touchUp(e, true));
    cv.addEventListener('touchstart', e => { if (e.cancelable) e.preventDefault(); }, { passive: false }); // keine nachgereichten Maus-Events
    cv.addEventListener('mouseleave', () => { if (PAD.on) return; S.hover = null; updateGhost(); });
    cv.addEventListener('wheel', e => { e.preventDefault(); S.cam.dist = clamp(S.cam.dist * (e.deltaY > 0 ? 1.1 : 1 / 1.1), 10, 140); S.hoverDirty = true; }, { passive: false });
  }
  function onMouseUp(e) {
    const d = S.drag; S.drag = null;
    if (!S.open || !d || e.target !== S.el.cv) return;
    if (d.b === 0 && !d.shift && d.moved < 6) { setRay(e); S.hover = pieceAt(); placeAtCursor(); refreshHover(); }
    else if (d.b === 2 && d.moved < 6) { setRay(e); deleteAtCursor(); refreshHover(); }
  }
  // --- Touch: 1 Finger = aktives Werkzeug, 2 Finger = immer Zoom + Verschieben. Jeder Finger wird über pointerId geführt.
  function clearTouch() { S.pts.clear(); S.tap = null; S.pinch = null; }
  function dropGhost() { S.hover = null; S.mouse = null; updateGhost(); }
  function pinchState() { const [a, b] = [...S.pts.values()]; return { d: Math.max(12, Math.hypot(a.x - b.x, a.y - b.y)), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }
  function touchDown(e) {
    if (e.pointerType === 'mouse') return;
    e.preventDefault(); try { S.el.cv.setPointerCapture(e.pointerId); } catch (x) {}
    if (document.activeElement === S.el.name) S.el.name.blur();
    S.pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (S.pts.size === 1) {
      S.tap = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0, multi: false };
      if (S.mode === 'place') { S.mouse = { x: e.clientX, y: e.clientY }; refreshHover(); } else dropGhost();
    } else { if (S.tap) S.tap.multi = true; dropGhost(); S.pinch = S.pts.size === 2 ? pinchState() : null; }
  }
  function touchMove(e) {
    const p = S.pts.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (S.pts.size === 2 && S.pinch) {
      const n = pinchState(), k = S.cam.dist * .0016;
      S.cam.dist = clamp(S.cam.dist * S.pinch.d / n.d, 10, 140); pan(-(n.x - S.pinch.x) * k, -(n.y - S.pinch.y) * k); S.pinch = n; return;
    }
    const t = S.tap; if (!t || t.multi || S.pts.size !== 1) return;
    t.moved = Math.max(t.moved, Math.hypot(e.clientX - t.x, e.clientY - t.y));
    if (S.mode === 'orbit') { S.cam.yaw -= dx * .0065; S.cam.pitch = clamp(S.cam.pitch + dy * .005, .22, 1.48); }
    else if (S.mode === 'place') { S.mouse = { x: e.clientX, y: e.clientY }; S.hoverDirty = true; }
  }
  function touchUp(e, cancelled) {
    if (!S.pts.delete(e.pointerId)) return;
    S.pinch = null; // nach einer 2-Finger-Geste bleibt der letzte Finger wirkungslos, bis alle abgehoben sind
    if (S.pts.size) { if (S.pts.size === 2) S.pinch = pinchState(); return; }
    const t = S.tap; S.tap = null;
    if (cancelled || !t || t.multi || t.moved > 12) return;
    setRay(e);
    if (S.mode === 'place') { S.hover = hoverPiece(); placeAtCursor(); dropGhost(); updateStatus(); }
    else if (S.mode === 'delete') { S.hover = pieceAt(); deleteAtCursor(); dropGhost(); updateStatus(); }
  }
  function pan(dx, dz) { // Bildschirm-Richtung -> Boden
    const c = S.cam, s = Math.sin(c.yaw), co = Math.cos(c.yaw);
    c.tx = clamp(c.tx + co * dx + s * dz, -HALF - 8, HALF + 8);
    c.tz = clamp(c.tz - s * dx + co * dz, -HALF - 8, HALF + 8);
    S.hoverDirty = true;
  }
  function onKey(e) {
    if (!S.open) return;
    e.stopImmediatePropagation(); // Spiel bekommt keine Tasten, solange MAP STUDIO offen ist
    if (e.type === 'keyup') { S.keys[e.code] = false; return; }
    const typing = e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName);
    if (e.code === 'Escape') { e.preventDefault(); if (e.repeat && S.confirm === 'discard') return; if (S.dlgMode) closeDialog(); else if (S.disc) toggleDiscover(false); else if (typing) e.target.blur(); else close(false); return; }
    if (typing || S.dlgMode || S.disc) return;
    if (PAD.on) { if (e.code === 'Tab' || e.code === 'Enter' || e.code === 'Space') return; setPad(false); }
    if ((e.ctrlKey || e.metaKey) && e.code === 'KeyZ') { e.preventDefault(); undo(); return; }
    if ((e.ctrlKey || e.metaKey) && e.code === 'KeyS') { e.preventDefault(); saveNow(false); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    S.keys[e.code] = true;
    const dg = /^(?:Digit|Numpad)([1-9])$/.exec(e.code);
    if (dg) { setTool(+dg[1] - 1); return; }
    if (e.repeat && e.code !== 'KeyQ' && e.code !== 'KeyE') return;
    if (e.code === 'KeyR') { S.rot = (S.rot + (e.shiftKey ? 3 : 1)) % 4; S.hoverDirty = true; tick(700); }
    else if (e.code === 'KeyQ') { S.lv = Math.min(MAX_LV, S.lv + 1); S.hoverDirty = true; tick(760); }
    else if (e.code === 'KeyE') { S.lv = Math.max(0, S.lv - 1); S.hoverDirty = true; tick(460); }
    else if (e.code === 'KeyX' || e.code === 'Delete' || e.code === 'Backspace') { e.preventDefault(); refreshHover(); deleteAtCursor(); refreshHover(); }
    else if (e.code === 'KeyF') { S.cam.tx = 0; S.cam.tz = 0; S.cam.dist = 74; S.hoverDirty = true; }
  }
  addEventListener('keydown', onKey, true);
  addEventListener('keyup', onKey, true);

  // ---------------------------------------------------------------- v0.18: CONTROLLER (eigener Poll – game.js fragt das Pad im Studio nicht ab)
  const PAD_DZ = .18, PIECE_H = { block: 2.4, wall: 6, ramp: 2.4, pad: 1.2, zip: 2.4, safe: 3.4, hound: 1.2, vault: 1.2, spawn: 1.8 };
  const PAD = { on: false, idx: -1, ps: null, held: [], rep: [], x: 0, z: 0, del: 0, nav: 0, navDir: '', cell: '' };
  function stick(x, y) { // radiale Deadzone, danach wieder auf 0..1 gestreckt
    const m = Math.hypot(x, y); if (m < PAD_DZ) return [0, 0];
    const k = Math.pow(Math.min(1, (m - PAD_DZ) / (1 - PAD_DZ)), 1.4) / m; return [x * k, y * k];
  }
  function padReset() { PAD.held.fill(true); for (let i = 0; i < 20; i++) { PAD.held[i] = true; PAD.rep[i] = Infinity; } PAD.navDir = ''; } // beim Öffnen gehaltene Tasten lösen nichts aus
  function setPad(on) {
    if (PAD.on === on) return;
    PAD.on = on; S.el.root.classList.toggle('ms-pad', on);
    if (on) {
      S.drag = null; S.mouse = null;
      if (S.hover) { PAD.x = S.hover.x; PAD.z = S.hover.z; } else { PAD.x = clamp(S.cam.tx, -HALF, HALF); PAD.z = clamp(S.cam.tz, -HALF, HALF); }
    } else { S.hover = null; S.uiNav = false; if (S.ready) updateGhost(); updateStatus(); }
    S.hoverDirty = true;
  }
  function padHints(id) {
    const ps = /playstation|dualshock|dualsense|ps4|ps5|sony|054c/i.test(id); if (PAD.ps === ps) return; PAD.ps = ps;
    const L = ps ? { a: '✕/R2', x: '□/L2', b: '○', y: '△', lr: 'L1/R1', st: 'OPTIONS', v: 'SHARE' } : { a: 'A/RT', x: 'X/LT', b: 'B', y: 'Y', lr: 'LB/RB', st: 'START', v: 'VIEW' };
    S.el.padbar.textContent = '';
    [['LS', 'Move'], ['RS', 'Orbit'], [L.a, 'Place'], [L.x, 'Delete'], [L.b, 'Rotate'], [L.lr, 'Block'], ['D-PAD', 'Layer/Zoom'], [L.y, 'Undo'], [L.st, 'Test'], [L.v, 'Menu']].forEach(([k, t]) => { const s = h('span'); s.append(h('kbd', '', k), document.createTextNode(' ' + t)); S.el.padbar.appendChild(s); });
  }
  function padPiece() {
    const def = curDef(), s = snapXZ(def, S.rot, PAD.x, PAD.z);
    return { t: def.t, x: s.x, z: s.z, y: +(lvFor(def) * ELEV).toFixed(2), r: S.rot };
  }
  function padTarget() { // Baustein, der die Cursor-Zelle auf der aktuellen Ebene belegt (kleinster Footprint gewinnt)
    const p = S.hover; if (!p) return -1;
    const y = S.lv * ELEV; let best = -1, bs = 1e9;
    S.pieces.forEach((q, i) => {
      const d = DEFS[TYPE_IDX[q.t]], f = footprint(d, q.r), dx = Math.abs(q.x - p.x), dz = Math.abs(q.z - p.z);
      if (dx > f.fw / 2 + .01 || dz > f.fd / 2 + .01 || y < q.y - .01 || y > q.y + PIECE_H[q.t] - .01) return;
      const sc = f.fw * f.fd + dx + dz + (q.t === p.t ? -.5 : 0); if (sc < bs) { bs = sc; best = i; }
    });
    return best;
  }
  function updateWire() {
    if (!S.ready) return;
    if (!S.wire) {
      const geo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1));
      const ln = op => new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xf5f7fa, transparent: true, opacity: op, depthTest: false, depthWrite: false }));
      S.wire = new THREE.Group(); S.wire.add(ln(1), ln(.4)); S.wire.children.forEach(c => { c.renderOrder = 9; }); S.scene.add(S.wire);
    }
    const p = S.hover; S.wire.visible = PAD.on && !!p && !padScope(); if (!S.wire.visible) return;
    const ix = padTarget(), red = ix >= 0 || PAD.del > 0, q = ix >= 0 ? S.pieces[ix] : p, f = footprint(DEFS[TYPE_IDX[q.t]], q.r), hh = PIECE_H[q.t];
    const glow = .18 + .08 * Math.sin(performance.now() * .006);
    S.wire.position.set(q.x, q.y + hh / 2, q.z);
    S.wire.children[0].scale.set(f.fw + .08, hh + .08, f.fd + .08); S.wire.children[1].scale.set(f.fw + glow * 2, hh + glow * 2, f.fd + glow * 2);
    S.wire.children.forEach(c => c.material.color.setHex(red ? 0xff2424 : 0xf5f7fa));
  }
  // --- Menü-Navigation: Dialog > Discover > (VIEW) Kopfzeile + gespeicherte Maps
  function padScope() {
    if (S.dlgMode) return [S.el.dlg];
    if (S.disc) return [S.el.disc];
    if (S.el.root.classList.contains('msm-share')) return [S.el.side];
    if (S.uiNav) return S.mobile ? [S.el.mbar] : [S.el.top, S.el.side];
    return null;
  }
  function padItems(scope) {
    const out = []; scope.forEach(r => r.querySelectorAll('button,input,textarea').forEach(e => { if (!e.disabled && e.getClientRects().length) out.push(e); })); return out;
  }
  function padFocus(e) { if (!e) return; try { e.focus({ preventScroll: true }); e.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (x) {} }
  function padMove(scope, dx, dy) {
    const items = padItems(scope), cur = document.activeElement;
    if (!items.includes(cur)) { padFocus(items.find(e => e.classList.contains('cm-play') || e.classList.contains('primary')) || items[0]); return; }
    const a = cur.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2; let best = null, bs = 1e9;
    items.forEach(e => {
      if (e === cur) return;
      const r = e.getBoundingClientRect(), vx = r.left + r.width / 2 - ax, vy = r.top + r.height / 2 - ay, m = vx * dx + vy * dy; if (m < 6) return;
      const sc = m + Math.abs(vx * dy + vy * dx) * 2.2; if (sc < bs) { bs = sc; best = e; }
    });
    if (best) { padFocus(best); tick(900, .4); }
  }
  function padBack() { if (S.dlgMode) closeDialog(); else if (S.disc) toggleDiscover(false); else if (S.el.root.classList.contains('msm-share')) toggleSheet(false); else S.uiNav = false; if (document.activeElement) document.activeElement.blur(); tick(420); }
  function pollPad(dt) {
    if (!navigator.getGamepads) return;
    let pads = []; try { pads = navigator.getGamepads() || []; } catch (e) { return; }
    let gp = null;
    for (let i = 0; i < pads.length; i++) {
      const q = pads[i]; if (!q || !q.connected) continue;
      if (!gp || q.index === PAD.idx) gp = q; // bisheriges Pad behalten …
      if (q.index !== PAD.idx && q.buttons.some(b => b.pressed)) { gp = q; break; } // … außer auf einem anderen wird gedrückt
    }
    if (!gp) { if (PAD.on) setPad(false); PAD.idx = -1; return; }
    if (gp.index !== PAD.idx) { PAD.idx = gp.index; padReset(); padHints(gp.id || ''); }
    const now = performance.now(), raw = i => !!gp.buttons[i] && (gp.buttons[i].pressed || gp.buttons[i].value > .5);
    const edge = [], rept = []; let any = false;
    for (let i = 0; i < 17; i++) { // Flanke + Wiederholung nach 320 ms, danach alle 130 ms
      const d = raw(i); any = any || d;
      edge[i] = d && !PAD.held[i]; rept[i] = edge[i];
      if (edge[i]) PAD.rep[i] = now + 320; else if (d && now >= PAD.rep[i]) { rept[i] = true; PAD.rep[i] = now + 130; }
      PAD.held[i] = d;
    }
    const ax = i => +gp.axes[i] || 0;
    if (any || Math.hypot(ax(0), ax(1)) > .35 || Math.hypot(ax(2), ax(3)) > .35) setPad(true);
    if (!PAD.on) return;
    const [lx, ly] = stick(ax(0), ax(1)), [rx, ry] = stick(ax(2), ax(3)), scope = padScope();
    if (PAD.del > 0) PAD.del -= dt;
    if (scope) {
      const dir = rept[12] ? 'U' : rept[13] ? 'D' : rept[14] ? 'L' : rept[15] ? 'R' : '';
      const sd = Math.hypot(lx, ly) > .4 ? (Math.abs(lx) > Math.abs(ly) ? (lx > 0 ? 'R' : 'L') : (ly > 0 ? 'D' : 'U')) : '';
      let mv = dir; if (!mv && sd && (sd !== PAD.navDir || now >= PAD.nav)) { mv = sd; PAD.nav = now + (sd !== PAD.navDir ? 320 : 130); } PAD.navDir = sd;
      if (mv) padMove(scope, mv === 'R' ? 1 : mv === 'L' ? -1 : 0, mv === 'D' ? 1 : mv === 'U' ? -1 : 0);
      else if (!padItems(scope).includes(document.activeElement)) padMove(scope, 0, 0);
      if (S.disc && !S.dlgMode && S.discUI) { if (edge[4]) S.discUI.cycle(-1); if (edge[5]) S.discUI.cycle(1); if (ry) S.el.disc.scrollTop += ry * 900 * dt; }
      if (edge[0]) { const el = document.activeElement; if (padItems(scope).includes(el) && el.tagName === 'BUTTON') el.click(); }
      else if (edge[1] || edge[8]) padBack();
      return;
    }
    // Kamera + Cursor
    if (rx || ry) { S.cam.yaw -= rx * 2.4 * dt; S.cam.pitch = clamp(S.cam.pitch + ry * 1.5 * dt, .22, 1.48); }
    if (lx || ly) {
      const sp = 22 * clamp(S.cam.dist / 60, .5, 1.6) * dt, s = Math.sin(S.cam.yaw), c = Math.cos(S.cam.yaw);
      PAD.x = clamp(PAD.x + (c * lx + s * ly) * sp, -HALF, HALF); PAD.z = clamp(PAD.z + (c * ly - s * lx) * sp, -HALF, HALF); PAD.move = true; S.hoverDirty = true;
    } else if (PAD.move) { PAD.move = false; if (S.hover) { PAD.x = S.hover.x; PAD.z = S.hover.z; } } // losgelassen: auf der Zelle einrasten
    const fk = Math.min(1, dt * 7); S.cam.tx += (PAD.x - S.cam.tx) * fk; S.cam.tz += (PAD.z - S.cam.tz) * fk;
    if (PAD.held[14]) S.cam.dist = clamp(S.cam.dist * (1 + 1.3 * dt), 10, 140);
    if (PAD.held[15]) S.cam.dist = clamp(S.cam.dist / (1 + 1.3 * dt), 10, 140);
    if (rept[12]) layer(1);
    if (rept[13]) layer(-1);
    if (rept[4] || rept[5]) setTool((S.tool + (rept[5] ? 1 : DEFS.length - 1)) % DEFS.length);
    if (edge[1]) rotate();
    if (rept[3]) undo();
    refreshHover();
    const pl = rept[0] || rept[7], rm = rept[2] || rept[6];
    if (pl && (edge[0] || edge[7] || !validate(S.hover))) { placeAtCursor(); refreshHover(); } // gehalten: nur noch gültige Zellen
    else if (rm && (edge[2] || edge[6] || padTarget() >= 0)) { if (padTarget() >= 0) PAD.del = .18; deleteAtCursor(); refreshHover(); }
    if (edge[8]) { S.uiNav = true; tick(700); return; }
    if (edge[9]) testPlay();
  }

  // ---------------------------------------------------------------- v0.18: COMMUNITY MAPS // DISCOVER – Daten
  const LS_COMM = 'flexstax07_community_v1', MAX_FEED = 40, MAX_CODE = 24000, SHOW_N = 6, DISCORD_URL = 'https://discord.gg/vUu4vYNVBH';
  // Bauzeilen [typ, x, z, ebene, rot] im nativen Format; Symmetrie-Helfer halten beide Team-Hälften fair
  const cmPt = rows => rows.concat(rows.map(([t, x, z, l, r]) => [t, -x || 0, -z || 0, l, (r + 2) % 4])); // Punktspiegelung
  const cmMz = rows => rows.concat(rows.map(([t, x, z, l, r]) => [t, x, -z || 0, l, r % 2 ? r : 2 - r])); // Spiegelung an Z = 0
  const cmR4 = rows => { let a = rows, out = rows; for (let i = 0; i < 3; i++) { a = a.map(([t, x, z, l, r]) => [t, -z || 0, x, l, (r + 1) % 4]); out = out.concat(a); } return out; };
  const cmLine = (t, xs, zs, l, r) => { const o = []; xs.forEach(x => zs.forEach(z => o.push([t, x, z, l, r]))); return o; };
  const cmH = (x, z, l) => [-3, -1, 1, 3].map(d => ['block', x + d, z, l, 0]); // Container quer (8 × 2 m)
  const cmV = (x, z, l) => [-3, -1, 1, 3].map(d => ['block', x, z + d, l, 0]); // Container längs
  const cmSpawn = (xs, z) => xs.map(x => ['spawn', x, z, 0, 0]);
  const COMMUNITY_SEED = [
    { id: 'aim-lab', name: 'MIRROR AIM LAB', by: 'VELVET_AIM', tag: '1V1', plays: 18420, likes: 2310, rows: () => [
      ...cmLine('wall', [-17, 17], [-16, -8, 0, 8, 16], 0, 1), ...cmLine('wall', [-12, -4, 4, 12], [-21, 21], 0, 0), ...cmLine('block', [-17, 17], [-21, 21], 0, 0),
      ...cmLine('block', [-1, 1], [-1, 1], 0, 0), ...cmLine('block', [-9, 9], [-7, 7], 0, 0), ...cmLine('block', [-3, 3], [-11, 11], 0, 0), ...cmLine('block', [-13, 13], [-1, 1], 0, 0),
      ...cmMz(cmSpawn([-11, -5, 5, 11], 17))] },
    { id: 'cqb-alley', name: 'NEON CQB ALLEY', by: 'KAI_07', tag: 'CQB', plays: 12780, likes: 1645, rows: () => [
      ...cmLine('wall', [-17, 17], [-24, -16, -8, 0, 8, 16, 24], 0, 1), ...cmLine('wall', [-12, -4, 4, 12], [-29, 29], 0, 0), ...cmLine('block', [-17, 17], [-29, 29], 0, 0),
      ...cmLine('wall', [-5, 5], [-18, -6, 6, 18], 0, 1),
      ...cmPt([['wall', 12, -5, 0, 0], ['wall', 12, 13, 0, 0], ['block', -1, -11, 0, 0], ['block', 3, -5, 0, 0], ['block', -3, -17, 0, 0], ['block', 9, 1, 0, 0], ['block', 9, 7, 0, 0], ['block', -9, 19, 0, 0], ['pad', 13, 9, 0, 0]]),
      ...cmMz(cmSpawn([-13, -7, -1, 5, 11], 25))] },
    { id: 'twin-towers', name: 'TWIN SNIPER TOWERS', by: 'SHARD_99', tag: 'ARENA', plays: 21960, likes: 3120, rows: () => cmPt([
      ['ramp', -10, 33, 0, 3], ['ramp', -4, 33, 2, 3], ['block', -3, 31, 4, 0], ['block', 1, 31, 4, 0], ['zip', 15, 33, 0, 3],
      ['ramp', 8, 5, 0, 1], ['block', 3, 7, 2, 0], ['wall', -20, 13, 0, 0], ['wall', -4, 17, 0, 0], ['wall', 16, 19, 0, 0], ['wall', 25, 2, 0, 1],
      ...cmH(-14, 5, 0), ...cmH(28, 13, 0), ['block', 7, 23, 0, 0], ['block', -19, 23, 0, 0], ['block', -31, 25, 0, 0], ['pad', 31, 5, 0, 0], ['pad', -27, 19, 0, 0],
      ...cmSpawn([-27, -17, 9, 19, 27], 39)]) },
    { id: 'glass-atrium', name: 'GLASS ATRIUM', by: 'NORA_BUILD', tag: 'ARENA', plays: 9340, likes: 1418, rows: () => [
      ...cmR4([['ramp', 15, 2, 0, 2], ['ramp', 15, -4, 2, 2], ...cmLine('block', [11, 9, 7, 5, 3, 1, -1, -3, -5], [-7], 2, 0), ['wall', 25, -12, 0, 1], ['block', 25, 5, 0, 0], ['block', 21, 21, 0, 0], ['block', 1, -3, 0, 0]]),
      ...cmPt([['pad', 3, 3, 0, 0], ...cmH(20, 29, 0), ...cmH(-8, 29, 0)]),
      ...cmMz(cmSpawn([-25, -13, -1, 11, 25], 37))] },
    { id: 'container-yard', name: 'CONTAINER YARD', by: 'DOCK_RAT', tag: 'ARENA', plays: 15210, likes: 1987, rows: () => cmPt([
      ...cmV(-29, 12, 0), ...cmV(-21, 12, 0), ...cmV(-21, 12, 2), ...cmV(-13, 22, 0), ...cmH(0, 25, 0), ['ramp', 10, 25, 0, 1], ...cmH(0, 25, 2),
      ...cmH(-6, 13, 0), ...cmH(6, 13, 0), ...cmV(15, 12, 0), ...cmV(23, 18, 0), ...cmV(23, 18, 2), ...cmH(30, 9, 0), ...cmV(5, 4, 0), ...cmV(-29, 0, 0), ['block', -13, 5, 0, 0], ['block', 11, 3, 0, 0], ['pad', -17, 5, 0, 0], ['pad', 27, 23, 0, 0],
      ...cmSpawn([-27, -17, -5, 7, 17, 29], 35)]) },
    { id: 'bridge-rush', name: 'BRIDGE RUSH', by: 'RIVET_ROSE', tag: 'ARENA', plays: 11050, likes: 1522, rows: () => [
      ...cmMz([...[-13, 13].flatMap(x => [['ramp', x, 18, 0, 2], ['ramp', x, 12, 2, 2], ...cmLine('block', [x - 2, x, x + 2], [1, 3, 5], 2, 0)]),
        ...cmLine('block', [-9, -7, -5, -3, -1, 1, 3, 5, 7, 9], [1], 2, 0), ['wall', 0, 13, 0, 0], ['wall', -24, 9, 0, 0], ['wall', 24, 9, 0, 0], ['block', -3, 21, 0, 0], ['block', 3, 21, 0, 0], ['block', -25, 21, 0, 0], ['block', 25, 21, 0, 0], ['pad', 1, 7, 0, 0],
        ...cmSpawn([-27, -13, -1, 13, 27], 35)]), ...cmLine('block', [-5, 5], [-1, 1], 0, 0), ...cmLine('wall', [-23, 23], [0], 0, 1)] },
    { id: 'vertical-bunker', name: 'VERTICAL BUNKER', by: 'SUBLEVEL_M', tag: 'VERTICAL', plays: 8675, likes: 1204, rows: () => [
      ['ramp', 0, 3, 0, 1], ['ramp', -3, 0, 2, 2], ['ramp', 0, -3, 4, 3], ['ramp', 3, 0, 6, 0],
      ...cmPt([['ramp', -22, -3, 0, 3], ['zip', -19, -3, 2, 1], ['block', -17, -5, 2, 0], ['wall', -16, 11, 0, 0], ['wall', -8, -15, 0, 0], ['wall', 11, 10, 0, 1], ['block', 1, 13, 0, 0], ['block', -25, 15, 0, 0], ['block', 21, 19, 0, 0], ['block', 5, 21, 0, 0], ['wall', -10, 25, 0, 0], ['pad', -9, 3, 0, 0], ...cmV(31, 4, 0),
        ...cmSpawn([-25, -13, -1, 13, 25], 35)])] },
    { id: 'parkour-court', name: 'PARKOUR COURTYARD', by: 'JUMPCUT', tag: 'VERTICAL', plays: 13890, likes: 2076, rows: () => [
      ...cmLine('block', [-1, 1], [-1, 1], 4, 0),
      ...cmPt([['ramp', -21, 22, 0, 2], ['block', -21, 13, 1, 0], ['block', -21, 9, 2, 0], ['block', -17, 7, 3, 0], ['block', -13, 7, 4, 0], ['block', -9, 7, 4, 0], ['block', -5, 5, 4, 0],
        ['wall', -29, 0, 0, 1], ['wall', -29, 8, 0, 1], ['wall', 12, 19, 0, 0], ['wall', 20, 19, 0, 0], ['wall', 8, 9, 0, 0], ['block', 13, 5, 1, 0], ['block', 13, 1, 2, 0], ['block', 9, -1, 3, 0], ['pad', 5, 3, 0, 0], ['pad', -33, 17, 0, 0], ['zip', 25, 29, 0, 0],
        ['block', -5, 19, 0, 0], ['block', -9, 27, 0, 0], ['block', 3, 25, 0, 0], ['block', -13, 17, 0, 0],
        ...cmSpawn([-29, -17, -3, 9, 19, 33], 35)])] }
  ];
  const COMMUNITY_MAP_REGISTRY = COMMUNITY_SEED.map(m => ({
    id: m.id, name: m.name, by: m.by, tag: m.tag, plays: m.plays, likes: m.likes, src: 'featured',
    code: encodeMap(m.name, m.rows().map(([t, x, z, l, r]) => ({ t, x, z, y: l * ELEV, r }))) // gleicher Code wie COPY / IMPORT
  }));
  const cleanBy = s => String(s || '').replace(/^@/, '').replace(/[^\w]/g, '_').slice(0, 14).toUpperCase() || 'ANON';
  const codeId = code => { let a = 5381; for (let i = 0; i < code.length; i++) a = (a * 33 ^ code.charCodeAt(i)) >>> 0; return 'c_' + a.toString(36); };
  let commC = null;
  function comm() {
    if (commC) return commC;
    let d = null; try { d = JSON.parse(localStorage.getItem(LS_COMM) || 'null'); } catch (e) {}
    const obj = o => o && typeof o === 'object' && !Array.isArray(o) ? o : {};
    d = obj(d);
    return (commC = { fav: obj(d.fav), plays: obj(d.plays), feed: (Array.isArray(d.feed) ? d.feed : []).filter(f => f && typeof f.id === 'string' && typeof f.code === 'string') });
  }
  function commSave() { try { localStorage.setItem(LS_COMM, JSON.stringify(commC)); return true; } catch (e) { return false; } }
  const decCache = new Map();
  function itemMap(it) { let m = decCache.get(it.code); if (!m) { m = decodeMap(it.code); if (decCache.size > 80) decCache.clear(); decCache.set(it.code, m); } return m; }
  function autoTag(pieces) {
    if (pieces.filter(p => p.y >= 4.7).length >= 3) return 'VERTICAL';
    const b = pieces.filter(p => p.t !== 'spawn'), span = k => b.length ? Math.max(...b.map(p => p[k])) - Math.min(...b.map(p => p[k])) : 0;
    return Math.max(span('x'), span('z')) <= 46 ? '1V1' : 'ARENA';
  }
  function feedAdd(rec) { // vorne einfügen; bei vollem Feed weichen zuerst gesammelte Online-Maps
    const c = comm(); c.feed = c.feed.filter(f => f.id !== rec.id); c.feed.unshift(rec);
    while (c.feed.length > MAX_FEED) {
      let i = -1; for (let k = c.feed.length - 1; k > 0; k--) if (c.feed[k].src === 'match' && !c.fav[c.feed[k].id]) { i = k; break; }
      c.feed.splice(i > 0 ? i : c.feed.length - 1, 1);
    }
    return commSave();
  }
  // Fremdcode prüfen: findet den Code auch in einer ganzen Discord-Nachricht; liefert {name, pieces, code} oder null
  function readCode(txt) {
    try {
      const s = String(txt || ''), hit = /FX07M1:[A-Za-z0-9+/=]+/.exec(s), raw = hit ? hit[0] : s.trim();
      if (!raw || raw.length > MAX_CODE) return null;
      const m = decodeMap(raw);
      return m.pieces.length ? { name: m.name, pieces: m.pieces, code: encodeMap(m.name, m.pieces) } : null;
    } catch (e) { return null; }
  }
  function commImport(txt, src, by) {
    const m = readCode(txt); if (!m) return null;
    const known = COMMUNITY_MAP_REGISTRY.concat(comm().feed).find(f => f.code === m.code); if (known) return known;
    const rec = { id: codeId(m.code), name: m.name, by: cleanBy(by), tag: autoTag(m.pieces), code: m.code, src, ts: Date.now() };
    return feedAdd(rec) ? rec : null;
  }
  const commAll = () => comm().feed.concat(COMMUNITY_MAP_REGISTRY);

  // ---------------------------------------------------------------- v0.18: Vorschau (2D-Canvas, Draufsicht)
  function drawTopDown(cv, pieces) {
    const g = cv.getContext('2d'), W = cv.width, H = cv.height;
    let R = 12; pieces.forEach(p => { R = Math.max(R, Math.abs(p.x) + 4, Math.abs(p.z) + 4); }); R = Math.min(R, HALF);
    const k = H * .94 / (2 * R), X = x => W / 2 + x * k, Y = z => H / 2 + z * k;
    g.fillStyle = '#0E1014'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#1b1f27'; g.fillRect(X(-R), Y(-R), 2 * R * k, 2 * R * k);
    g.strokeStyle = 'rgba(245,247,250,.07)'; g.lineWidth = 1; g.beginPath();
    for (let v = -Math.floor(R / 6) * 6; v <= R; v += 6) { g.moveTo(X(v), Y(-R)); g.lineTo(X(v), Y(R)); g.moveTo(X(-R), Y(v)); g.lineTo(X(R), Y(v)); }
    g.stroke();
    g.fillStyle = '#38bdf8'; g.fillRect(X(-R), Y(R) - 2, 2 * R * k, 2); g.fillStyle = '#FF2424'; g.fillRect(X(-R), Y(-R), 2 * R * k, 2);
    const box = (x, z, w, d, col) => { g.fillStyle = col; g.fillRect(X(x - w / 2), Y(z - d / 2), Math.max(1.5, w * k), Math.max(1.5, d * k)); };
    const shade = top => { const v = Math.round(Math.min(245, 92 + top * 17)); return `rgb(${v},${v + 3},${v + 8})`; };
    const order = p => p.t === 'spawn' || p.t === 'hound' || p.t === 'vault' || p.t === 'pad' || p.t === 'zip' ? 99 : p.y;
    pieces.slice().sort((a, b) => order(a) - order(b)).forEach(p => {
      const f = DIR[p.r], sw = p.r % 2;
      if (p.t === 'block') { box(p.x, p.z, 2, 2, shade(p.y + 2.4)); box(p.x, p.z, 1, 1, 'rgba(255,36,36,.75)'); }
      else if (p.t === 'wall') box(p.x, p.z, sw ? .9 : 8, sw ? 8 : .9, '#FCEE09');
      else if (p.t === 'ramp') {
        for (let i = 0; i < 4; i++) box(p.x + f[0] * (5.25 - i * 1.5), p.z + f[1] * (5.25 - i * 1.5), f[0] ? 1.5 : 6, f[1] ? 1.5 : 6, shade(p.y + .6 * (i + 1)));
        box(p.x - f[0] * 3, p.z - f[1] * 3, 6, 6, shade(p.y + 2.4));
      } else if (p.t === 'safe') { box(p.x, p.z, 6.8, 6.8, '#38e8ff'); box(p.x, p.z, 5.6, 5.6, '#12313a'); }
      else if (p.t === 'zip') { g.strokeStyle = '#ffa23a'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X(p.x), Y(p.z)); g.lineTo(X(clamp(p.x + f[0] * 16, -HALF, HALF)), Y(clamp(p.z + f[1] * 16, -HALF, HALF))); g.stroke(); box(p.x, p.z, 1.4, 1.4, '#ffa23a'); }
      else if (p.t === 'spawn') { g.fillStyle = p.z >= 0 ? '#38bdf8' : '#FF2424'; g.beginPath(); g.arc(X(p.x), Y(p.z), Math.max(2, k * .9), 0, 6.283); g.fill(); }
      else { g.fillStyle = p.t === 'vault' ? '#ffc21a' : '#FF2424'; g.beginPath(); g.arc(X(p.x), Y(p.z), Math.max(2.5, k * 1.3), 0, 6.283); g.fill(); }
    });
  }

  // ---------------------------------------------------------------- v0.18: DISCOVER-Ansicht (Lobby-Tab und Studio-Overlay teilen sich dieselbe Komponente)
  const TAGS = ['ALL', '1V1', 'ARENA', 'VERTICAL', 'SAVED'];
  const tagMatch = (it, t) => t === 'ALL' || (t === 'SAVED' ? !!comm().fav[it.id] : it.tag === t || (t === 'ARENA' && it.tag === 'CQB'));
  const num = n => n >= 1000 ? (n / 1000).toFixed(1).replace('.0', '') + 'K' : String(n);
  function shuffled(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function mountDiscover(box) {
    let D = box._disc;
    if (!D) {
      D = box._disc = { box, tag: 'ALL', last: [], pin: '' };
      box.classList.add('cm-root');
      const form = h('form', 'cm-imp'), inp = h('input', 'cm-in'), err = h('div', 'cm-err'); err.setAttribute('role', 'status');
      inp.type = 'text'; inp.placeholder = '+ IMPORT MAP CODE // PASTE FX07M1…'; inp.spellcheck = false; inp.autocomplete = 'off'; inp.setAttribute('aria-label', 'Import map code');
      const go = quiet => {
        const it = commImport(inp.value, 'import', '');
        if (!it) { if (!quiet) { err.textContent = inp.value.trim() ? 'INVALID MAP CODE' : 'PASTE A MAP CODE FIRST'; err.className = 'cm-err bad'; tick(180); } return; }
        inp.value = ''; D.tag = 'ALL'; D.pin = it.id; D.render(true); tick(620);
        err.textContent = `ADDED // ${it.name}`; err.className = 'cm-err ok';
      };
      form.onsubmit = e => { e.preventDefault(); go(false); };
      inp.onpaste = () => setTimeout(() => go(false), 0);
      inp.addEventListener('keydown', e => { if (e.code !== 'Escape') e.stopPropagation(); });
      const add = h('button', 'cm-btn', 'ADD MAP'); add.type = 'submit'; form.append(inp, add);
      const bar = h('div', 'cm-bar'), tabs = h('div', 'cm-tags'); tabs.setAttribute('role', 'tablist');
      D.tabs = TAGS.map(t => { const b = h('button', 'cm-tag', t); b.type = 'button'; b.setAttribute('role', 'tab'); b.onclick = () => { D.setTag(t); tick(520); }; tabs.appendChild(b); return b; });
      const shuf = h('button', 'cm-btn cm-shuf', 'SHUFFLE / RANDOM'); shuf.type = 'button'; shuf.onclick = () => { D.pin = ''; D.render(true); tick(760); };
      D.count = h('span', 'cm-count'); bar.append(tabs, D.count, shuf);
      D.grid = h('div', 'cm-grid');
      box.append(form, err, bar, D.grid);
      D.setTag = t => { D.tag = t; D.pin = ''; D.render(true); };
      D.cycle = d => { D.setTag(TAGS[(TAGS.indexOf(D.tag) + d + TAGS.length) % TAGS.length]); };
      D.render = reshuffle => {
        D.tabs.forEach((b, i) => { const on = TAGS[i] === D.tag; b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
        const pool = commAll().filter(it => tagMatch(it, D.tag));
        if (reshuffle || !D.last.length) {
          let l = shuffled(pool); const n = D.tag === 'ALL' ? SHOW_N : 24;
          if (l.length > n) l = l.filter(it => !D.last.includes(it.id)).concat(l.filter(it => D.last.includes(it.id))); // zuerst Maps, die gerade nicht zu sehen waren
          const p = D.pin && pool.find(it => it.id === D.pin); if (p) l = [p].concat(l.filter(it => it !== p));
          D.last = l.slice(0, n).map(it => it.id);
        }
        const show = D.last.map(id => pool.find(it => it.id === id)).filter(Boolean);
        D.count.textContent = `${show.length} / ${pool.length} MAPS`;
        D.grid.textContent = '';
        if (!show.length) D.grid.appendChild(h('div', 'cm-empty', D.tag === 'SAVED' ? 'NO SAVED MAPS YET — TAP ★ ON A MAP.' : 'NO MAPS WITH THIS TAG YET.'));
        show.forEach(it => { try { D.grid.appendChild(mapCard(it, D)); } catch (e) {} });
      };
    }
    D.pin = ''; D.render(true);
    return D;
  }
  function mapCard(it, D) {
    const m = itemMap(it), c = comm(), el = h('article', 'cm-card' + (D.pin === it.id ? ' new' : ''));
    const cv = h('canvas', 'cm-thumb'); cv.width = 320; cv.height = 180; drawTopDown(cv, m.pieces);
    const tg = h('span', 'cm-mode', it.tag), top = h('div', 'cm-top'); top.append(cv, tg);
    if (it.src !== 'featured') top.appendChild(h('span', 'cm-src', it.src === 'mine' ? 'PUBLISHED BY YOU' : (it.src === 'match' ? 'FROM A MATCH' : 'IMPORTED')));
    const inf = h('div', 'cm-inf'), st = h('span', 'cm-st');
    const stats = () => { const f = c.fav[it.id] ? 1 : 0; st.textContent = `▶ ${num((it.plays || 0) + (c.plays[it.id] || 0))}   ★ ${num((it.likes || 0) + f)}   ${m.pieces.length} PIECES`; };
    stats(); inf.append(h('b', '', it.name), h('span', 'cm-by', '@' + it.by), st);
    const act = h('div', 'cm-act');
    const b = (txt, cls, fn, label) => { const q = h('button', 'cm-btn ' + cls, txt); q.type = 'button'; if (label) { q.title = label; q.setAttribute('aria-label', label); } q.onclick = e => { e.stopPropagation(); fn(q); }; return q; };
    const star = q => { const on = !!c.fav[it.id]; q.classList.toggle('on', on); q.setAttribute('aria-pressed', on ? 'true' : 'false'); };
    const fav = b('★', 'cm-fav', q => { if (c.fav[it.id]) delete c.fav[it.id]; else c.fav[it.id] = 1; commSave(); star(q); stats(); tick(c.fav[it.id] ? 820 : 420); }, 'Like / save ' + it.name); star(fav);
    act.append(b('PLAY NOW', 'cm-play', () => playCommunity(it)), b('REMIX IN STUDIO', '', () => remixCommunity(it)), fav);
    if (it.src !== 'featured') act.appendChild(b('✕', 'cm-del', () => { c.feed = c.feed.filter(f => f.id !== it.id); delete c.fav[it.id]; delete c.plays[it.id]; commSave(); D.render(false); tick(300); }, 'Remove ' + it.name));
    el.append(top, inf, act);
    return el;
  }
  function playCommunity(it) {
    const F = window.FX07; if (!F || !F.playCommunity) { toast('GAME NOT READY', true); return; }
    const m = itemMap(it), wasOpen = S.open, prev = S.play;
    if (wasOpen) { toggleDiscover(false); if (close(true) === false) return; }
    S.play = { id: it.id, name: it.name, pieces: m.pieces }; // aktive Map nur für diese Sitzung – eigene Maps bleiben unberührt
    if (F.playCommunity(it.tag === '1V1' ? 1 : (it.tag === 'CQB' ? 2 : 0))) { const c = comm(); c.plays[it.id] = (c.plays[it.id] || 0) + 1; commSave(); return; }
    S.play = prev;
    if (wasOpen) { open(); toast('ENTER A CALLSIGN IN THE MAIN MENU FIRST', true); }
  }
  function remixCommunity(it) {
    if (!S.open && !(window.FX07 && window.FX07.openStudio && window.FX07.openStudio())) return;
    if (!S.open) return;
    if (!flushDraft()) return;
    const m = itemMap(it);
    const row = upsertMap({ id: uid(), name: it.name.slice(0, 18) + ' RMX', pieces: m.pieces });
    if (!row) return;
    showDraft(row); toggleDiscover(false); toggleSheet(false);
    toast('REMIX // ' + mapSummary(row));
  }
  function publishMap() {
    if (!S.pieces.length) { toast('BUILD SOMETHING FIRST', true); tick(180); return; }
    if (!saveNow(true)) return;
    const code = encodeMap(S.name, S.pieces), by = cleanBy(window.FX07 && window.FX07.callsign && window.FX07.callsign());
    if (code.length > MAX_CODE || !feedAdd({ id: 'me_' + S.mapId, name: S.name, by, tag: autoTag(S.pieces), code, src: 'mine', ts: Date.now() })) { toast('PUBLISH FAILED — STORAGE FULL', true); return; }
    openDialog('publish', code); tick(820);
    try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(() => { toast('PUBLISHED • MAP CODE COPIED'); S.el.dh.textContent = `PUBLISHED // ${S.name} • CODE COPIED`; }, () => {}); } catch (e) {}
  }
  function toggleDiscover(on) {
    if (!S.el.disc) return;
    S.disc = !!on; S.el.disc.classList.toggle('hidden', !on);
    if (on) { S.discUI = mountDiscover(S.el.discBox); S.uiNav = false; toggleTray(false); }
  }

  // ---------------------------------------------------------------- Loop
  function frame(now) {
    if (!S.open || !S.ready) return;
    S.raf = requestAnimationFrame(frame);
    const dt = Math.min(.05, Math.max(0, (now - (S.lastT || now)) / 1000)); S.lastT = now;
    pollPad(dt); if (!S.open || !S.ready) return; // START kann das Studio gerade geschlossen haben
    const k = S.keys, sp = S.cam.dist * .9 * dt;
    let px = 0, pz = 0;
    if (k.KeyW || k.ArrowUp) pz -= sp; if (k.KeyS || k.ArrowDown) pz += sp;
    if (k.KeyA || k.ArrowLeft) px -= sp; if (k.KeyD || k.ArrowRight) px += sp;
    if (px || pz) pan(px, pz);
    if (S.hoverDirty) refreshHover();
    updateWire();
    if (S.saveT > 0) { S.saveT -= dt; if (S.saveT <= 0) saveNow(true); }
    placeCamera();
    S.renderer.render(S.scene, S.camera);
  }

  // ---------------------------------------------------------------- Öffnen / Schließen
  // v0.18: Einziger Schalter zwischen Editor und Spiel – alle Handler, der Ton und die Schleife in game.js fragen window.isMapEditorActive ab
  function handover(on) { window.isMapEditorActive = on; if (window.FX07 && window.FX07.studio) window.FX07.studio(on); }
  function open() {
    buildUI();
    if (S.open) return;
    S.open = true; S.keys = {}; S.cell = '';
    S.el.root.querySelectorAll('[data-de-title]').forEach(el => {
      el.title = localText(el.dataset.enTitle, el.dataset.deTitle);
    });
    handover(true); padReset();
    S.el.root.classList.remove('hidden');
    document.body.classList.add('ms07-open');
    syncLayout();
    if (!S.ready) {
      try { initScene(); } catch (e) { console.warn('[MAP STUDIO]', e); disposeScene(); S.open = false; S.el.root.classList.add('hidden'); document.body.classList.remove('ms07-open'); handover(false); return; }
    }
    resize();
    // Aktive (oder zuletzt bearbeitete) Map laden, sonst neue
    const list = loadAll(), want = S.mapId || getActiveId(), m = list.find(q => q.id === want) || list[0];
    if (m) { S.mapId = m.id; S.name = cleanName(m.name); S.pieces = cleanPieces(m.pieces); }
    else { S.mapId = ''; S.name = 'ARENA 01'; S.pieces = []; }
    S.undo = []; S.el.name.value = S.name;
    setTool(S.tool); rebuildAll(); renderMaps();
    S.lastT = 0; cancelAnimationFrame(S.raf); S.raf = requestAnimationFrame(frame);
    toast(S.mobile ? 'TAP TO PLACE · 2 FINGERS ZOOM + PAN' : 'MAP STUDIO // 07 — BUILD, TEST, SHARE');
  }
  function close(silent) {
    if (!S.open) return;
    if (!flushDraft()) {
      // Only a second explicit exit may discard an unsaved draft, never a play request.
      if (silent || !confirmStep('discard', localText('EXIT WITHOUT SAVING?', 'OHNE SPEICHERN VERLASSEN?'))) return false;
      S.saveFailed = false;
    }
    closeDialog();
    S.open = false; S.drag = null; S.keys = {}; clearTouch(); toggleTray(false); toggleSheet(false); toggleDiscover(false); setPad(false);
    S.el.root.classList.add('hidden');
    document.body.classList.remove('ms07-open');
    disposeScene(); // WebGL-Kontext freigeben -> Spiel-Bühne läuft wieder mit voller Leistung
    handover(false);
    if (!silent && window.FX07 && window.FX07.refreshArena) window.FX07.refreshArena();
  }

  // ---------------------------------------------------------------- Öffentliche API (für game.js)
  window.MapStudio = {
    open, close: () => close(false), isOpen: () => S.open,
    listMaps: () => loadAll().map(m => ({ id: m.id, name: m.name, count: m.pieces.length })),
    getMap: id => { const m = loadAll().find(q => q.id === id); return m ? { id: m.id, name: m.name, pieces: cleanPieces(m.pieces) } : null; },
    getActiveId: () => S.play ? S.play.id : getActiveId(), setActive,
    mountDiscover, COMMUNITY_MAP_REGISTRY, drawTopDown, // v0.18
    collect: (code, by) => { const known = new Set(commAll().map(f => f.id)), it = commImport(code, 'match', by); return it && !known.has(it.id) ? it : null; },
    shareable: () => { const m = comm().feed.find(f => f.src === 'mine' && f.code.length <= 8000); return m ? { code: m.code, by: m.by } : null; },
    getActiveMap: () => { if (S.play) return { id: S.play.id, name: S.play.name, pieces: cleanPieces(S.play.pieces) }; const l = loadAll(), id = getActiveId(); const m = l.find(q => q.id === id) || l[0]; return m ? { id: m.id, name: m.name, pieces: cleanPieces(m.pieces) } : null; },
    encode: encodeMap, decode: decodeMap, DEFS: DEFS.map(d => d.t)
  };
})();
