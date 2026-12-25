// The 3D scene: renderer, studio lighting, mirror-glossy marble board, pieces, highlights, camera, animations.
// Renders on demand only (camera moved, animation running, something changed) to keep weak PCs cool and quiet.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { loadAssets, makeTextures, PIECE_RADIUS } from './assets.js';
import { boardLook, tableLook, pieceMaterial, PROP_LOOK } from './designs.js';
import { modernPieces } from './modern.js';
import { BLACK, KNIGHT, BISHOP, ROOK, QUEEN } from '../engine/chess.js';

export const sqToWorld = (sq, v = new THREE.Vector3()) => v.set((sq & 7) - 3.5, 0, (sq >> 4) - 3.5);
export const worldToSq = (x, z) => {
  const f = Math.floor(x + 4), r = Math.floor(z + 4);
  return f >= 0 && f < 8 && r >= 0 && r < 8 ? r * 16 + f : -1;
};

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const BG = 0x060607;
// The rooms the table can stand in (settings). The studio is darkness with a softbox over the table that turns with the
// seat; the others are pictures all around (scripts/rooms.py) that light the table and stand behind it, out of focus by
// `blur`. light, back: how brightly a picture lights and looks; key: the lamp's colour, strength and place.
export const ROOMS = {
  studio: { light: 1, key: [0xfff0dc, 1.3, [-4, 10, 6]] },
  fireside: { light: 1.7, back: 1, blur: 0.1, key: [0xffb27a, 2, [2.5, 6, -8]] },
  cafe: { light: 1.8, back: 1, blur: 0.12, key: [0xffe2bd, 1.4, [-4, 10, 5]] },
  garden: { light: 1.5, back: 0.9, blur: 0.12, key: [0xfff2dc, 2.4, [-6, 10, 4]] },
};
export const TABLE_Y = -0.3; // the board is 0.3 thick and its playing surface is y = 0

// Board UVs straight from above (x, z → u, v), for the drawn board designs.
function planar(geo) {
  const g = geo.clone(), p = g.attributes.position, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { uv[2 * i] = (p.getX(i) + 4.8) / 9.6; uv[2 * i + 1] = (p.getZ(i) + 4.8) / 9.6; }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

function canvasTexture(w, h, draw, srgb = true) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export class Stage {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.scene = new THREE.Scene();
    this.dark = new THREE.Color(BG);
    this.camera = new THREE.PerspectiveCamera(36, 1, 0.1, 120);
    this.target = new THREE.Vector3(0, 0, 0.4);
    this.controls = new OrbitControls(this.camera, canvas);
    Object.assign(this.controls, {
      enableDamping: true, dampingFactor: 0.09, enablePan: false, rotateSpeed: 0.55, zoomSpeed: 0.8,
      minDistance: 7, maxDistance: 30, minPolarAngle: 0.12, maxPolarAngle: 1.36,
      mouseButtons: { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: null }, // the right one draws: with Shift or Ctrl it would turn the view
    });
    this.controls.target.copy(this.target);
    this.controls.addEventListener('change', () => this.invalidate());
    canvas.style.cursor = ''; // the controls set 'auto' inline, which would hide the custom cursors from the stylesheet

    this.tweens = [];
    this.pieces = new Map(); // sq -> piece group on the board
    this.captured = []; // piece groups at the side
    this.dirty = true;
    this.listeners = [];
    this.orbiting = false;
    this.design = { style: 'classic', pieces: 'marble', board: 'marble', table: 'walnut' };
    // shared by the chess clock's and the clipboard's bodies, recoloured with the board design
    this.propMat = new THREE.MeshPhysicalMaterial({ color: 0x0b0b0c, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05 });

    this.buildTable();
    this.buildOverlays();
    this.viewColor = 0;
    this.resize();
    this.setView(0, false);
    window.addEventListener('resize', () => this.resize());
    // the marble set, its textures and the studio light load asynchronously; main.js awaits this
    this.ready = loadAssets().then(async (a) => {
      this.assets = a;
      this.buildEnvironment(a.hdr);
      await this.buildBoard(a.board);
    });
    this.renderer.setAnimationLoop((t) => this.frame(t));
  }

  invalidate() { this.dirty = true; }
  onFrame(fn) { this.listeners.push(fn); }

  // ---------- environment & lighting ----------
  buildEnvironment(hdr) {
    this.roomLights = { studio: this.blurs(hdr) };
    // key light for real shadows (medium/high), a touch warm, like a lamp over the table; the room's picture does the rest
    this.key = new THREE.DirectionalLight();
    Object.assign(this.key.shadow.camera, { left: -10, right: 10, top: 9, bottom: -9, near: 2, far: 30 });
    this.key.shadow.bias = -0.0004;
    this.key.shadow.normalBias = 0.02;
    this.key.shadow.radius = 4;
    this.scene.add(this.key);
    this.room = ROOMS.studio;
    this.furnish(this.roomLights.studio);
  }

  // A picture all around as the light it gives: sharp for polished things, ever softer for rougher ones and the background.
  blurs(hdr) {
    const pm = new THREE.PMREMGenerator(this.renderer), env = pm.fromEquirectangular(hdr).texture;
    pm.dispose();
    hdr.dispose();
    return env;
  }

  async setRoom(name) {
    const room = this.room = ROOMS[name];
    const env = await (this.roomLights[name] ??= new HDRLoader().loadAsync(`./models/rooms/${name}.hdr`).then((hdr) => {
      hdr.mapping = THREE.EquirectangularReflectionMapping;
      return this.blurs(hdr);
    }));
    if (this.room !== room) return; // another one was chosen meanwhile
    this.furnish(env);
    this.applyDesign(); // the table fades out differently
  }

  furnish(env) {
    const { light, back, blur, key: [color, strength] } = this.room, s = this.scene;
    s.environment = env;
    s.environmentIntensity = light;
    s.background = blur ? env : this.dark;
    s.backgroundBlurriness = blur ?? 0;
    s.backgroundIntensity = back ?? 1;
    s.fog = blur ? null : new THREE.Fog(BG, 22, 46);
    this.key.color.setHex(color);
    this.key.intensity = strength;
    this.aimLight(this.viewColor === BLACK ? Math.PI : 0);
  }

  // The studio light turns with the seat, so black's side of the table gets the same look as white's; a room stands still.
  aimLight(a) {
    this.lightAngle = a;
    if (!this.key) return;
    const { blur, key: [,, [x, y, z]] } = this.room, b = blur ? 0 : a;
    this.scene.environmentRotation.y = b;
    this.key.position.set(x * Math.cos(b) + z * Math.sin(b), y, -x * Math.sin(b) + z * Math.cos(b));
    this.invalidate();
  }

  // ---------- board ----------
  async buildBoard(geo) {
    this.boardGeo = geo;
    this.board = new THREE.Mesh(geo);
    this.board.receiveShadow = true;
    this.scene.add(this.board);
    await document.fonts.load('600 64px "Cormorant Garamond"').catch(() => {});
    this.drawLabels('rgba(232,226,214,0.78)');
  }

  // Coordinates printed on the frame (white's side upright, black's side turned).
  drawLabels(color) {
    if (this.labels && this.labels.userData.color === color) return;
    const W = 9.6;
    const labels = canvasTexture(2048, 2048, (ctx, w) => {
      const px = w / W, line = (W / 2 - 4.43) * px;
      ctx.fillStyle = color;
      ctx.font = `600 ${0.3 * px}px "Cormorant Garamond", Georgia, serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const text = (t, x, y, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillText(t, 0, 0); ctx.restore(); };
      for (let i = 0; i < 8; i++) {
        const c = (W / 2 - 4 + i + 0.5) * px, file = 'abcdefgh'[i], rank = String(8 - i);
        text(file, c, w - line, 0); text(rank, line, c, 0);
        text(file, c, line, Math.PI); text(rank, w - line, c, Math.PI);
      }
    });
    if (this.labels) { this.labels.material.map.dispose(); this.labels.material.map = labels; this.labels.material.needsUpdate = true; }
    else {
      const lm = new THREE.MeshBasicMaterial({ map: labels, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
      this.labels = new THREE.Mesh(new THREE.PlaneGeometry(W, W).rotateX(-Math.PI / 2), lm);
      this.labels.position.y = 0.001;
      this.labels.renderOrder = 1;
      this.scene.add(this.labels);
    }
    this.labels.userData.color = color;
    this.invalidate();
  }

  buildTable() {
    // dark varnished wood once the textures are in (see makeMaterials)
    this.table = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshStandardMaterial({ color: 0x0d0b0a, roughness: 0.5 }));
    this.table.rotation.x = -Math.PI / 2;
    this.table.position.y = TABLE_Y;
    this.table.receiveShadow = true;
    this.scene.add(this.table);
    this.shadowTex = canvasTexture(128, 128, (ctx, w) => {
      const g = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
      g.addColorStop(0, 'rgba(0,0,0,0.75)'); g.addColorStop(0.45, 'rgba(0,0,0,0.45)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, w);
    });
    this.shadowMat = new THREE.MeshBasicMaterial({ map: this.shadowTex, transparent: true, depthWrite: false, opacity: 0.85 });
    this.shadowGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  }

  // A soft blob shadow mesh: contact shadow under pieces and props.
  blobShadow(w, d = w) {
    const m = new THREE.Mesh(this.shadowGeo, this.shadowMat);
    m.scale.set(w, 1, d);
    m.renderOrder = 1;
    return m;
  }

  // ---------- quality ----------
  // 0 low: no mirror, no shadows, 1k textures · 1 medium: half-res mirror, soft shadows · 2 high: full-res MSAA mirror, 2k shadows
  // · 3 ultra: as high, but drawn at 1.5 × the screen's pixels and scaled down (supersampling), 4k shadows, sharper textures
  async setQuality(q) {
    this.quality = q;
    const r = this.renderer, dpr = window.devicePixelRatio || 1;
    r.setPixelRatio(q > 2 ? Math.min(3, dpr * 1.5) : Math.min(dpr, [1, 1.5, 2][q]));
    r.transmissionResolutionScale = q > 1 ? 1 : 0.5; // what glass pieces see through them
    r.shadowMap.enabled = q > 0;
    this.key.castShadow = q > 0;
    this.key.shadow.mapSize.setScalar([1024, 1024, 2048, 4096][q]);
    this.key.shadow.map?.dispose();
    this.key.shadow.map = null;
    if (this.reflector) { this.scene.remove(this.reflector); this.reflector.dispose(); this.reflector = null; }
    if (q > 0) this.reflector = this.makeReflector(q);
    const size = q === 0 ? 1024 : 2048;
    this.texCache ??= {};
    for (const k of Object.keys(this.texCache)) {
      if (+k !== size) { this.texCache[k].then((t) => Object.values(t).forEach((x) => x.dispose())); delete this.texCache[k]; }
    }
    const tex = await (this.texCache[size] ??= makeTextures(this.assets.images, size));
    if (this.quality !== q) return; // a newer call took over
    const aniso = q > 2 ? 16 : 8;
    for (const x of Object.values(tex)) if (x.anisotropy !== aniso) { x.anisotropy = aniso; x.needsUpdate = true; }
    this.tex = tex;
    this.applyDesign();
    this.shadowMat.opacity = q > 0 ? 0.5 : 0.85; // real shadows take over from medium up
    // shadows on/off changes every lit material's shader
    this.scene.traverse((o) => { if (o.material) [].concat(o.material).forEach((m) => { m.needsUpdate = true; }); });
    this.resize();
  }

  // d: { style, pieces, board, table } names from designs.js
  setDesign(d) {
    this.design = { ...this.design, ...d };
    this.applyDesign();
  }

  // Materials for the chosen designs at the current quality, put on the board, table, pieces and props.
  applyDesign() {
    if (!this.tex) return;
    const old = this.mats;
    this.mats = this.makeMaterials(this.tex, this.quality);
    this.board.material = this.mats.board;
    this.board.geometry = this.design.board === 'marble' ? this.boardGeo : (this.boardFlat ??= planar(this.boardGeo));
    this.table.material = this.mats.table;
    for (const g of [...this.pieces.values(), ...this.captured]) this.dressPiece(g);
    if (old) Object.values(old).forEach((m) => m.dispose());
    const p = PROP_LOOK[this.design.board] || PROP_LOOK.marble;
    this.propMat.color.setHex(p.color);
    Object.assign(this.propMat, { roughness: p.roughness, metalness: p.metalness, clearcoat: p.coat });
    this.drawLabels(boardLook(this.design.board, this.assets.images.table_diff)?.labels || 'rgba(232,226,214,0.78)');
    this.invalidate();
  }

  // An invisible mirror that renders the reflected scene; the board material blends it in.
  makeReflector(q) {
    const rf = new Reflector(new THREE.PlaneGeometry(9.6, 9.6), { multisample: q > 1 ? 4 : 0, textureWidth: 512, textureHeight: 512 });
    rf.rotation.x = -Math.PI / 2;
    rf.material.colorWrite = false;
    rf.material.depthWrite = false;
    rf.renderOrder = -1; // must render (and update its image) before the board samples it
    this.reflMatrix ??= new THREE.Matrix4();
    const inv = new THREE.Matrix4(), base = rf.onBeforeRender;
    rf.onBeforeRender = (...args) => {
      // the board is not in its own mirror; drawing it there would also sample the image being drawn
      // and neither is the room: the board's polish reflects that one already, twice would wash the squares out
      const shown = this.board.visible, behind = this.scene.background;
      this.board.visible = false;
      this.scene.background = this.dark;
      base.apply(rf, args);
      this.board.visible = shown;
      this.scene.background = behind;
      this.reflMatrix.copy(rf.material.uniforms.textureMatrix.value).multiply(inv.copy(rf.matrixWorld).invert());
    };
    this.scene.add(rf);
    return rf;
  }

  makeMaterials(tex, q) {
    const img = this.assets.images.table_diff, look = boardLook(this.design.board, img), tl = tableLook(this.design.table, img);
    const mk = (name, extra = {}) => {
      const p = {
        map: tex[name + '_diff'], normalMap: tex[name + '_nor_gl'], normalScale: new THREE.Vector2(1, -1),
        aoMap: tex[name + '_arm'], roughnessMap: tex[name + '_arm'], metalness: 0, ...extra,
      };
      return q > 0
        ? new THREE.MeshPhysicalMaterial({ ...p, clearcoat: 1, clearcoatRoughness: 0.05 })
        : new THREE.MeshStandardMaterial({ ...p, roughness: 0.55 });
    };
    // marble: light squares a touch darker than the white pieces, so the pieces stand out
    const board = !look ? mk('board', { color: new THREE.Color(0.76, 0.75, 0.73) })
      : q > 0 ? new THREE.MeshPhysicalMaterial({ map: look.map, roughness: look.roughness, clearcoat: look.coat, clearcoatRoughness: 0.08 })
        : new THREE.MeshStandardMaterial({ map: look.map, roughness: look.roughness });
    // a full coat mirrors the bright studio over the whole board when seen low across it, and the squares wash out;
    // the planar mirror below keeps the polished look from above
    if (board.isMeshPhysicalMaterial) Object.assign(board, { clearcoat: Math.min(board.clearcoat, 0.35), specularIntensity: 0.3 });
    if (this.reflector) {
      const tReflect = this.reflector.getRenderTarget().texture, reflMatrix = this.reflMatrix, mirror = look ? look.mirror : 0.32;
      board.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, { tReflect: { value: tReflect }, reflMatrix: { value: reflMatrix }, mirror: { value: mirror } });
        sh.vertexShader = sh.vertexShader
          .replace('#include <common>', '#include <common>\nuniform mat4 reflMatrix;\nvarying vec4 vReflUv;\nvarying float vUp;')
          .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvReflUv = reflMatrix * modelMatrix * vec4(transformed, 1.0);\nvUp = normalize(mat3(modelMatrix) * objectNormal).y;');
        sh.fragmentShader = sh.fragmentShader
          .replace('#include <common>', '#include <common>\nuniform sampler2D tReflect;\nuniform float mirror;\nvarying vec4 vReflUv;\nvarying float vUp;')
          .replace('#include <opaque_fragment>', `
            // planar mirror on the polished top: strong on dark marble, faint on light
            float lum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
            outgoingLight += texture2DProj(tReflect, vReflUv).rgb * mirror * mix(1.0, 0.3, lum) * smoothstep(0.9, 0.99, vUp);
            #include <opaque_fragment>`);
      };
    }
    // the table, tiled; the fog fades it into the background. Wood keeps the photo's relief and varnish wear.
    const tile = (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(9, 9); return t; };
    const relief = { normalMap: tile(tex.table_nor_gl), roughnessMap: tile(tex.table_arm) };
    const tp = tl ? { map: tl.map, color: new THREE.Color(tl.color), roughness: tl.roughness, envMapIntensity: 0.6, ...(tl.wood ? relief : tl.relief ? { normalMap: tl.relief } : {}) }
      : { map: tile(tex.table_diff), ...relief, color: new THREE.Color(0x7d7470), envMapIntensity: 0.6 };
    const coat = tl ? tl.coat : 0.55;
    const table = q > 0 && coat ? new THREE.MeshPhysicalMaterial({ ...tp, clearcoat: coat, clearcoatRoughness: 0.2 }) : new THREE.MeshStandardMaterial(tp);
    // in a room it fades into the picture behind it instead
    if (this.room.blur) table.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, { roomBlur: { value: this.room.blur }, roomBack: { value: this.room.back } });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;')
        .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvAt = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float roomBlur, roomBack;\nvarying vec3 vAt;')
        .replace('#include <tonemapping_fragment>', `
          #ifdef ENVMAP_TYPE_PMREM
            vec3 ray = vAt - cameraPosition;
            gl_FragColor.rgb = mix(gl_FragColor.rgb, textureLod(envMap, envMapRotation * normalize(ray), roughnessToMip(roomBlur)).rgb * roomBack, smoothstep(20.0, 44.0, length(ray)));
          #endif
          #include <tonemapping_fragment>`);
    };
    const { pieces: set, style } = this.design;
    return { white: pieceMaterial(set, true, tex, q, img, style), black: pieceMaterial(set, false, tex, q, img, style), board, table };
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth, h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    if (this.reflector) {
      const pr = this.renderer.getPixelRatio() * (this.quality > 1 ? 1 : 0.5);
      this.reflector.getRenderTarget().setSize(Math.round(w * pr), Math.round(h * pr));
    }
    this.fitView();
  }

  // A side panel takes the right `inset` px (insetNow while it slides): frame and centre the scene in the rest.
  fitView() {
    const w = this.canvas.clientWidth || window.innerWidth, h = this.canvas.clientHeight || window.innerHeight;
    const inset = Math.min(Math.abs(this.insetNow || 0), w * 0.45);
    this.camera.aspect = (w - inset) / h;
    if (inset) this.camera.setViewOffset(w - inset, h, this.insetNow < 0 ? -inset : 0, 0, w, h);
    else this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
    // keep the board framed when the window shape changes
    const fit = this.fitFactor();
    if (this.fit && this.controls && !this.held) { // held: the library places the camera itself
      const off = new THREE.Vector3().subVectors(this.camera.position, this.controls.target).multiplyScalar(fit / this.fit);
      this.camera.position.copy(this.controls.target).add(off);
    }
    this.fit = fit;
    this.invalidate();
  }

  // ---------- pieces ----------
  // The chosen style's shapes and foot radii by piece type.
  shape() {
    if (this.design.style !== 'modern') return { geometries: this.assets.geometries, radius: PIECE_RADIUS };
    return (this.modern ??= modernPieces());
  }

  makePiece(p) {
    const g = new THREE.Group();
    g.userData.piece = p;
    const mesh = new THREE.Mesh();
    mesh.castShadow = mesh.receiveShadow = true;
    g.add(mesh);
    const shadow = this.blobShadow(1);
    shadow.position.y = 0.004;
    g.add(shadow);
    g.userData.mesh = mesh; g.userData.shadow = shadow;
    this.dressPiece(g);
    g.visible = !this.blind;
    this.scene.add(g);
    return g;
  }
  // Blindfold chess: the pieces stand where they are but are not drawn, and cannot be felt for with the mouse (pickPiece).
  setBlind(on) {
    this.blind = on;
    for (const g of [...this.pieces.values(), ...this.captured]) g.visible = !on;
    this.invalidate();
  }

  dressPiece(g) {
    const p = g.userData.piece, type = p & 7, black = p & BLACK;
    const mesh = g.userData.mesh, shape = this.shape();
    mesh.geometry = shape.geometries[type];
    mesh.material = black ? this.mats.black : this.mats.white;
    // the model faces each piece towards the opponent; knights are turned a little so their
    // profile shows from the players' seats
    mesh.rotation.y = (black ? 0 : Math.PI) + (type === KNIGHT ? (black ? -0.6 : 0.6) : 0);
    g.userData.shadow.scale.setScalar(shape.radius[type] * 2.7);
    this.invalidate();
  }

  // Place all pieces without animation. capturedList: piece codes in capture order.
  setPosition(board, capturedList = []) {
    this.cancelTweens();
    this.hidePromotion();
    for (const g of [...this.pieces.values(), ...this.captured]) this.scene.remove(g);
    this.pieces.clear();
    this.captured = [];
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 0x88) { sq += 7; continue; }
      if (!board[sq]) continue;
      const g = this.makePiece(board[sq]);
      sqToWorld(sq, g.position);
      g.userData.sq = sq;
      this.pieces.set(sq, g);
    }
    for (const p of capturedList) {
      const g = this.makePiece(p);
      g.position.copy(this.captureSlot(p));
      this.captured.push(g);
    }
    this.invalidate();
  }

  // Captured pieces stand beside the board: black ones on white's right, white ones on black's right.
  captureSlot(p) {
    const black = p & BLACK;
    const i = this.captured.filter((g) => (g.userData.piece & BLACK) === black).length;
    const col = i < 8 ? 0 : 1, row = i % 8;
    const x = (5.2 + col * 0.76) * (black ? 1 : -1);
    // black pieces line up from white's end; white pieces from black's end. The outer column always
    // starts at the front, away from the clock and the score sheet at the back corners.
    const z = col === 1 ? 3.45 - row * 0.8 : (black ? 3.45 - row * 0.8 : -3.45 + row * 0.8);
    return new THREE.Vector3(x, TABLE_Y, z);
  }

  // ---------- animation ----------
  tween(dur, fn) {
    return new Promise((resolve) => {
      this.tweens.push({ t0: performance.now(), dur, fn, resolve });
      this.invalidate();
    });
  }

  cancelTweens() {
    const t = this.tweens;
    this.tweens = [];
    for (const tw of t) { tw.fn(1); tw.resolve(); }
  }

  // Slide/hop a piece group to a world position with an arc.
  hop(g, to, dur, arc) {
    const from = g.position.clone(), shadow = g.userData.shadow;
    const baseY = Math.min(from.y, to.y);
    return this.tween(dur, (t) => {
      const e = ease(t);
      g.position.lerpVectors(from, to, e);
      const lift = Math.sin(Math.PI * e) * arc;
      g.position.y += lift;
      shadow.position.y = baseY - g.position.y + 0.004;
      shadow.scale.setScalar(this.shape().radius[g.userData.piece & 7] * 2.7 * (1 + lift * 0.35));
    });
  }

  // Animate a move record from Game.play(). Resolves when the moving piece lands. speed < 1: a quicker move, one of
  // several played through at once; it waits for a captured piece too.
  async animateMove(rec, { fast = false, speed = 1 } = {}) {
    const g = this.pieces.get(rec.from), rg = rec.rook && this.pieces.get(rec.rook[0]);
    if (!g) return;
    // take both castling pieces off their squares before setting them down: in Chess960 they may swap
    this.pieces.delete(rec.from);
    if (rg) this.pieces.delete(rec.rook[0]);
    let victim = null;
    if (rec.captured) { victim = this.pieces.get(rec.capSq); this.pieces.delete(rec.capSq); }
    this.pieces.set(rec.to, g);
    g.userData.sq = rec.to;
    const to = sqToWorld(rec.to);
    const dist = g.position.distanceTo(to);
    const knight = (g.userData.piece & 7) === KNIGHT;
    const dur = (fast ? 0.55 : 1) * speed * Math.min(520, 260 + dist * 45);
    const jobs = [this.hop(g, to, dur, knight ? 0.75 : 0.12 + dist * 0.03)];
    if (rg) {
      this.pieces.set(rec.rook[1], rg);
      rg.userData.sq = rec.rook[1];
      jobs.push(this.hop(rg, sqToWorld(rec.rook[1]), dur, 0.7));
    }
    if (victim) {
      const slot = this.captureSlot(victim.userData.piece);
      this.captured.push(victim);
      // the victim leaves just before the attacker lands
      const off = new Promise((r) => setTimeout(r, dur * 0.55)).then(() => this.hop(victim, slot, (fast ? 380 : 620) * speed, 1.1));
      if (speed < 1) jobs.push(off);
    }
    await Promise.all(jobs);
    if (rec.promo) await this.promote(g, (g.userData.piece & BLACK) | rec.promo);
  }

  // A move taken back: the piece goes home, a castling rook too, a captured piece comes back from beside the board and
  // a promoted piece turns into its pawn again.
  async unmove(rec, { speed = 1 } = {}) {
    const g = this.pieces.get(rec.to), rg = rec.rook && this.pieces.get(rec.rook[1]);
    if (!g) return;
    this.pieces.delete(rec.to);
    if (rg) this.pieces.delete(rec.rook[1]);
    this.pieces.set(rec.from, g);
    g.userData.sq = rec.from;
    if (rg) { this.pieces.set(rec.rook[0], rg); rg.userData.sq = rec.rook[0]; }
    if (rec.promo) { g.userData.piece = rec.piece; this.dressPiece(g); }
    const home = sqToWorld(rec.from), dist = g.position.distanceTo(home);
    const dur = 0.55 * speed * Math.min(520, 260 + dist * 45);
    const jobs = [this.hop(g, home, dur, (rec.piece & 7) === KNIGHT ? 0.75 : 0.12 + dist * 0.03)];
    if (rg) jobs.push(this.hop(rg, sqToWorld(rec.rook[0]), dur, 0.7));
    const i = rec.captured ? this.captured.findLastIndex((x) => x.userData.piece === rec.captured) : -1;
    if (i >= 0) {
      const [v] = this.captured.splice(i, 1);
      this.pieces.set(rec.capSq, v);
      v.userData.sq = rec.capSq;
      jobs.push(this.hop(v, sqToWorld(rec.capSq), dur * 1.2, 1.1));
    }
    await Promise.all(jobs);
  }

  // After moves played through one by one: puts the pieces right if anything went astray.
  syncTo(board, capturedList) {
    const off = this.captured.length !== capturedList.length || [...this.pieces].some(([sq, g]) => board[sq] !== g.userData.piece);
    let n = 0;
    for (let sq = 0; sq < 128; sq++) { if (sq & 0x88) { sq += 7; continue; } if (board[sq]) n++; }
    if (off || n !== this.pieces.size) this.setPosition(board, capturedList);
  }

  async promote(g, piece) {
    const mesh = g.userData.mesh;
    await this.tween(140, (t) => mesh.scale.set(1 - t * 0.8, 1 - t * 0.9, 1 - t * 0.8));
    g.userData.piece = piece;
    this.dressPiece(g);
    await this.tween(260, (t) => {
      const s = 0.1 + 0.9 * t + Math.sin(t * Math.PI) * 0.12;
      mesh.scale.set(s, s, s);
    });
    mesh.scale.set(1, 1, 1);
  }

  // The defeated king tips over onto a free neighbouring square (straight or diagonal), never off the board.
  // If it is boxed in, it only leans.
  topple(sq) {
    const g = this.pieces.get(sq);
    if (!g) return Promise.resolve();
    const mesh = g.userData.mesh, R = this.shape().radius[g.userData.piece & 7];
    const f = sq & 7, r = sq >> 4, home = g.userData.piece & BLACK ? -1 : 1;
    const off = (ff, rr) => ff < 0 || ff > 7 || rr < 0 || rr > 7;
    const busy = (ff, rr) => off(ff, rr) || this.pieces.has(rr * 16 + ff);
    let best = null;
    // first match wins on ties: towards its own side, sideways, then diagonals
    for (const [df, dr] of [[0, home], [-1, 0], [1, 0], [-1, home], [1, home], [-1, -home], [1, -home], [0, -home]]) {
      const score = (off(f + df, r + dr) ? -10 : 0) + (busy(f + df, r + dr) ? 0 : 4) + (busy(f + 2 * df, r + 2 * dr) ? 0 : 1);
      if (!best || score > best.score) best = { df, dr, score };
    }
    const max = best.score >= 4 ? 1.66 : 0.3;
    // the group's local -x axis points along the fall direction; the tilt is applied after the piece's own turn
    g.rotation.y = Math.atan2(best.dr, -best.df);
    mesh.rotation.order = 'ZYX';
    return this.tween(850, (t) => {
      const th = max * Math.min(1, t * t * 1.15) - Math.sin(Math.max(0, t - 0.87) / 0.13 * Math.PI) * 0.06 * (max / 1.66);
      mesh.rotation.z = th;
      // rotate about the rim of the base, so it rolls over its edge instead of sinking into the board
      mesh.position.set(-R + R * Math.cos(th), R * Math.sin(th), 0);
    });
  }

  // ---------- promotion choice: the four pieces float above the pawn ----------
  showPromotion(sq, color) {
    this.hidePromotion();
    const group = new THREE.Group();
    const at = sqToWorld(sq);
    const right = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 0).setY(0).normalize();
    // a little towards the viewer, so a row over the far rank doesn't crowd the top of the screen
    const toViewer = new THREE.Vector3().subVectors(this.camera.position, at).setY(0).normalize();
    [QUEEN, ROOK, BISHOP, KNIGHT].forEach((type, i) => {
      const m = new THREE.Mesh(this.shape().geometries[type], color ? this.mats.black : this.mats.white);
      m.userData.type = type;
      m.userData.base = at.clone().addScaledVector(right, (i - 1.5) * 0.92).addScaledVector(toViewer, 0.8).setY(1.35);
      m.position.copy(m.userData.base);
      m.rotation.y = Math.atan2(this.camera.position.x - m.position.x, this.camera.position.z - m.position.z) + (type === KNIGHT ? -0.9 : 0);
      group.add(m);
    });
    const glow = new THREE.Mesh(this.overlayGeo, this.overlayMat('glow', 0xf3e2b8, 0.5));
    glow.scale.setScalar(4.2);
    glow.position.copy(at).setY(0.008);
    group.add(glow);
    this.promo = { group, hover: null, t0: performance.now() };
    this.scene.add(group);
    this.invalidate();
  }

  promotionAt(clientX, clientY) {
    if (!this.promo) return null;
    const ray = new THREE.Raycaster();
    ray.setFromCamera(this.ndc(clientX, clientY), this.camera);
    const hit = ray.intersectObjects(this.promo.group.children.filter((m) => m.userData.type), false)[0];
    return hit ? hit.object.userData.type : null;
  }

  hoverPromotion(type) {
    if (this.promo && this.promo.hover !== type) { this.promo.hover = type; this.invalidate(); }
  }

  hidePromotion() {
    if (!this.promo) return;
    this.scene.remove(this.promo.group);
    this.promo = null;
    this.invalidate();
  }

  // Generic picking for props (e.g. the score sheet): the nearest object hit, or null.
  hit(clientX, clientY, objects) {
    const ray = new THREE.Raycaster();
    ray.setFromCamera(this.ndc(clientX, clientY), this.camera);
    return ray.intersectObjects(objects, false)[0]?.object ?? null;
  }
  hits(clientX, clientY, objects) { return !!this.hit(clientX, clientY, objects); }

  // Fly the camera to look at `target` from `pos`, arcing up a little on the way.
  flyTo(pos, target, dur = 950) {
    const p0 = this.camera.position.clone(), t0 = this.controls.target.clone();
    const lift = Math.min(2.5, p0.distanceTo(pos) * 0.12);
    return this.tween(dur, (t) => {
      const e = ease(t);
      this.controls.target.lerpVectors(t0, target, e);
      this.camera.position.lerpVectors(p0, pos, e);
      this.camera.position.y += Math.sin(Math.PI * e) * lift;
      this.camera.lookAt(this.controls.target);
    });
  }

  // Dragging: piece follows the pointer, lifted.
  dragTo(g, x, z) {
    g.position.set(x, 0.45, z);
    g.userData.shadow.position.y = -0.45 + 0.004;
    this.invalidate();
  }

  dropBack(g) { return this.hop(g, sqToWorld(g.userData.sq), 160, 0); }

  // ---------- highlights ----------
  buildOverlays() {
    const soft = canvasTexture(128, 128, (ctx, w) => {
      const g = ctx.createRadialGradient(w / 2, w / 2, w * 0.2, w / 2, w / 2, w * 0.72);
      g.addColorStop(0, 'rgba(255,255,255,0.85)'); g.addColorStop(1, 'rgba(255,255,255,0.15)');
      ctx.fillStyle = g; ctx.fillRect(2, 2, w - 4, w - 4);
    });
    const dot = canvasTexture(128, 128, (ctx, w) => {
      const g = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w * 0.17);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.75, 'rgba(255,255,255,0.95)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, w);
    });
    const ring = canvasTexture(128, 128, (ctx, w) => {
      ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = w * 0.07;
      ctx.beginPath(); ctx.arc(w / 2, w / 2, w * 0.42, 0, Math.PI * 2); ctx.stroke();
    });
    const glow = canvasTexture(128, 128, (ctx, w) => {
      const g = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.5, 'rgba(255,255,255,0.5)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, w);
    });
    const frame = canvasTexture(128, 128, (ctx, w) => {
      ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = w * 0.045;
      ctx.strokeRect(w * 0.06, w * 0.06, w * 0.88, w * 0.88);
    });
    this.overlayTex = { soft, dot, ring, glow, frame };
    this.overlayGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    this.overlays = new THREE.Group();
    this.scene.add(this.overlays);
    this.overlayMats = new Map();
  }

  overlayMat(tex, color, opacity) {
    const key = tex + color + opacity;
    if (!this.overlayMats.has(key)) {
      this.overlayMats.set(key, new THREE.MeshBasicMaterial({
        map: this.overlayTex[tex], color, opacity, transparent: true, depthWrite: false, toneMapped: false,
        polygonOffset: true, polygonOffsetFactor: -2,
      }));
    }
    return this.overlayMats.get(key);
  }

  // marks: [{ sq, kind: 'last'|'select'|'move'|'capture'|'check'|'hint'|'hover'|'pre'|'premove' }]
  // (pre: the move made ahead, premove: where it can go)
  setMarks(marks) {
    this.overlays.clear();
    const style = {
      last: ['soft', 0xe0a83c, 0.34, 1],
      select: ['soft', 0xf2c14e, 0.62, 1],
      move: ['dot', 0xf2c14e, 0.85, 1],
      capture: ['ring', 0xf2c14e, 0.9, 1],
      check: ['glow', 0xff2a2a, 0.95, 1.5],
      hill: ['frame', 0xffc75a, 0.9, 1], // king of the hill: the squares to reach
      hint: ['soft', 0x48b8ff, 0.6, 1],
      hover: ['soft', 0xffffff, 0.22, 1],
      right: ['soft', 0x63c46b, 0.75, 1], // coordinate training: the square asked for, or another one
      wrong: ['soft', 0xe0392b, 0.75, 1],
      pre: ['soft', 0xd2483a, 0.55, 1],
      premove: ['dot', 0xd2483a, 0.75, 1],
      hanging: ['glow', 0xff9416, 0.9, 1.35], // a piece of the player's the opponent wins by taking it (main.js: hangingNow)
    };
    for (const m of marks) {
      const [tex, color, opacity, size] = style[m.kind];
      const o = new THREE.Mesh(this.overlayGeo, this.overlayMat(tex, color, opacity));
      sqToWorld(m.sq, o.position).y = 0.006 + this.overlays.children.length * 0.0005;
      o.scale.setScalar(size * 0.98);
      o.renderOrder = 2;
      this.overlays.add(o);
    }
    this.invalidate();
  }

  // The chess school's stars: gold ones swaying over these squares, turned to White's seat. One that is gone from the
  // list was collected.
  setStars(squares = []) {
    this.stars ??= new Map();
    for (const [sq, m] of this.stars) {
      if (squares.includes(sq)) continue;
      this.stars.delete(sq);
      this.tween(480, (t) => { m.position.y = 0.4 + t * 0.9; m.rotation.y += 0.25; m.scale.setScalar(1 - t * t); }).then(() => this.scene.remove(m));
    }
    for (const sq of squares) {
      if (this.stars.has(sq)) continue;
      this.starGeo ??= new THREE.ExtrudeGeometry(new THREE.Shape(Array.from({ length: 10 }, (_, i) => {
        const r = i % 2 ? 0.125 : 0.3, a = i * Math.PI / 5;
        return new THREE.Vector2(Math.sin(a) * r, Math.cos(a) * r);
      })), { depth: 0.05, bevelThickness: 0.035, bevelSize: 0.03, bevelSegments: 3 }).center();
      this.starMat ??= new THREE.MeshPhysicalMaterial({ color: 0xffb52e, metalness: 1, roughness: 0.22, emissive: 0x6b3a00, emissiveIntensity: 0.6 });
      const m = new THREE.Mesh(this.starGeo, this.starMat);
      m.castShadow = true;
      m.rotation.order = 'YXZ';
      m.rotation.x = -0.8;
      sqToWorld(sq, m.position).y = 0.4;
      this.stars.set(sq, m);
      this.scene.add(m);
    }
    this.invalidate();
  }

  // The view slides along with the panel; the framing distance (fitFactor) already follows the final width, so a
  // camera move started at the same time ends right.
  // The view frames the board in what is left beside a panel this wide: at the right edge, or (below zero) at the left one.
  setInset(px) {
    if (px === (this.inset || 0)) return;
    this.inset = px;
    const from = this.insetNow || 0, id = (this.insetId = (this.insetId || 0) + 1);
    this.tween(420, (k) => {
      if (id !== this.insetId) return; // a newer slide took over
      this.insetNow = from + (px - from) * k * k * (3 - 2 * k);
      this.fitView();
    });
  }

  // Moves as flat arrows on the board: [{ from, to, color, style: 'solid'|'dashed'|'dotted'|'pulse' }] (the analysis's
  // better and next move, what the player draws), from a square to itself a circle around it; none removes them.
  setArrows(list = []) {
    const key = JSON.stringify(list);
    if (key === this.arrowKey) return; // refresh() asks on every hover
    this.arrowKey = key;
    for (const m of this.arrows ?? []) { this.scene.remove(m); m.geometry.dispose(); m.material.dispose(); m.children[0].material.dispose(); }
    const V = (x, y) => new THREE.Vector2(x, y), w = 0.095, hw = 0.27, hl = 0.44, l0 = 0.12;
    const bar = (a, b) => new THREE.Shape([V(a, -w), V(b, -w), V(b, w), V(a, w)]);
    this.arrows = list.map((a, i) => {
      const p = sqToWorld(a.from), q = sqToWorld(a.to), dx = q.x - p.x, dz = q.z - p.z, len = Math.hypot(dx, dz), end = len - hl;
      let shapes;
      if (!len) {
        const [n, fill] = { dashed: [9, 0.62], dotted: [18, 0] }[a.style] ?? [1, 1], step = Math.PI * 2 / n, r = 0.42, rw = 0.04;
        shapes = Array.from({ length: n }, (_, k) => (fill
          ? new THREE.Shape().absarc(0, 0, r + rw, k * step, (k + fill) * step, false).absarc(0, 0, r - rw, (k + fill) * step, k * step, true)
          : new THREE.Shape().absarc(Math.cos(k * step) * r, Math.sin(k * step) * r, 0.045, 0, Math.PI * 2)));
      } else {
        shapes = [new THREE.Shape([V(end, -hw), V(len - 0.1, 0), V(end, hw)])];
        if (a.style === 'dashed') for (let x = l0; x < end - 0.06; x += 0.32) shapes.push(bar(x, Math.min(x + 0.19, end)));
        else if (a.style === 'dotted') for (let x = l0 + 0.07; x < end - 0.05; x += 0.2) shapes.push(new THREE.Shape().absarc(x, 0, 0.068, 0, Math.PI * 2));
        else shapes.push(bar(l0, end));
      }
      const m = new THREE.Mesh(new THREE.ShapeGeometry(shapes, len ? 12 : 40).rotateX(-Math.PI / 2),
        new THREE.MeshBasicMaterial({ color: a.color, transparent: true, opacity: a.faint ? 0.34 : 0.82, depthWrite: false, toneMapped: false }));
      // a faint copy drawn through the pieces: a short arrow mostly hides under its own piece otherwise
      const ghost = new THREE.Mesh(m.geometry, new THREE.MeshBasicMaterial({ color: a.color, transparent: true, opacity: a.faint ? 0.1 : 0.26, depthTest: false, depthWrite: false, toneMapped: false }));
      ghost.renderOrder = 4;
      m.add(ghost);
      m.position.set(p.x, 0.02 + i * 0.002, p.z);
      m.rotation.y = -Math.atan2(dz, dx);
      m.renderOrder = 3;
      m.userData.pulse = a.style === 'pulse' && (a.faint ? 0.4 : 1);
      this.scene.add(m);
      return m;
    });
    this.invalidate();
  }

  // The class of the move just played as a round badge at the top of its piece, { sq, canvas } (the UI draws it); null
  // removes it. It stays visible through the pieces, the way a sticker on the screen would.
  setBadge(b) {
    if (this.badge) { this.scene.remove(this.badge); this.badge.material.map.dispose(); this.badge.material.dispose(); this.badge = null; }
    if (b) {
      const tex = new THREE.CanvasTexture(b.canvas), g = this.pieces.get(b.sq);
      tex.colorSpace = THREE.SRGBColorSpace;
      const s = this.badge = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true, toneMapped: false }));
      sqToWorld(b.sq, s.position).y = g ? new THREE.Box3().setFromObject(g).max.y : 0.4;
      s.center.set(-0.05, -0.05); // up and to the right of that point on screen, whichever way the board is seen
      s.scale.set(0.52, 0.52, 1);
      s.renderOrder = 5;
      this.scene.add(s);
    }
    this.invalidate();
  }

  // ---------- camera ----------
  // Default seat for a colour; distance adapts to the window's aspect ratio.
  // keeps clock and sheet in frame on 16:10 and 4:3 too, and beside the panel
  fitFactor() {
    const w = this.canvas.clientWidth || window.innerWidth, h = this.canvas.clientHeight || window.innerHeight;
    return Math.max(1, (1.8 * h) / (w - Math.min(Math.abs(this.inset || 0), w * 0.45)));
  }

  seat(color) {
    // ~52° above the table: dramatic enough to show the gloss, steep enough that back-rank pieces don't hide the ones behind
    const dist = 16.2 * this.fitFactor();
    const phi = 0.66, theta = color === BLACK ? Math.PI : 0;
    return { dist, phi, theta };
  }

  setView(color, animate = true, dur = 900) {
    this.viewColor = color;
    const s = this.seat(color);
    const off = new THREE.Vector3().subVectors(this.camera.position, this.controls.target);
    const cur = new THREE.Spherical().setFromVector3(off);
    const l0 = this.lightAngle || 0, dl = Math.atan2(Math.sin(s.theta - l0), Math.cos(s.theta - l0));
    const target = this.target.clone().multiplyScalar(color === BLACK ? -1 : 1); // aim a bit towards the seat's own side
    if (!animate || cur.radius < 0.1) {
      this.aimLight(s.theta);
      this.camera.position.setFromSpherical(new THREE.Spherical(s.dist, s.phi, s.theta)).add(target);
      this.controls.target.copy(target);
      this.camera.lookAt(target);
      this.controls.update();
      this.invalidate();
      return Promise.resolve();
    }
    let dTheta = s.theta - cur.theta;
    dTheta = Math.atan2(Math.sin(dTheta), Math.cos(dTheta));
    const start = { r: cur.radius, phi: cur.phi, theta: cur.theta };
    const tgt0 = this.controls.target.clone();
    return this.tween(dur, (t) => {
      const e = ease(t);
      const sph = new THREE.Spherical(start.r + (s.dist - start.r) * e, start.phi + (s.phi - start.phi) * e, start.theta + dTheta * e);
      this.controls.target.lerpVectors(tgt0, target, e);
      this.camera.position.setFromSpherical(sph).add(this.controls.target);
      this.camera.lookAt(this.controls.target);
      this.aimLight(l0 + dl * e);
    });
  }

  // ---------- picking ----------
  ndc(clientX, clientY) {
    const r = this.canvas.getBoundingClientRect();
    return new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
  }

  // Precise: tests the real piece shapes, so a click on visible board between pieces is not stolen.
  pickPiece(clientX, clientY) {
    if (this.blind) return null;
    const ray = new THREE.Raycaster();
    ray.setFromCamera(this.ndc(clientX, clientY), this.camera);
    const hit = ray.intersectObjects([...this.pieces.values()].map((g) => g.userData.mesh), false)[0];
    return hit ? hit.object.parent : null;
  }

  pickBoard(clientX, clientY, height = 0) {
    const ray = new THREE.Raycaster();
    ray.setFromCamera(this.ndc(clientX, clientY), this.camera);
    const p = new THREE.Vector3();
    if (!ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -height), p)) return null;
    return { x: p.x, z: p.z, sq: worldToSq(p.x, p.z) };
  }

  // Screen position of a square centre (used by tests and tooltips).
  squareToScreen(sq, y = 0, dx = 0) {
    const v = sqToWorld(sq).add(new THREE.Vector3(dx, y, 0)).project(this.camera);
    const r = this.canvas.getBoundingClientRect();
    return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height };
  }

  // ---------- loop ----------
  frame(now) {
    const dt = this.lastFrame ? Math.min(0.1, (now - this.lastFrame) / 1000) : 0;
    this.lastFrame = now;
    if (this.orbiting) {
      const off = new THREE.Vector3().subVectors(this.camera.position, this.controls.target);
      off.applyAxisAngle(new THREE.Vector3(0, 1, 0), dt * 0.07);
      this.camera.position.copy(this.controls.target).add(off);
      this.camera.lookAt(this.controls.target);
      this.dirty = true;
    }
    for (const fn of this.listeners) fn(now, dt);
    for (const m of this.arrows ?? []) {
      if (!m.userData.pulse) continue;
      m.material.opacity = (0.5 + 0.38 * Math.sin(now / 260)) * m.userData.pulse;
      m.children[0].material.opacity = m.material.opacity * 0.32;
      this.dirty = true;
    }
    if (this.stars?.size) {
      for (const [sq, m] of this.stars) m.rotation.y = Math.sin(now / 800 + sq) * 0.6;
      this.dirty = true;
    }
    if (this.promo) {
      const k = (now - this.promo.t0) / 1000;
      this.promo.group.children.forEach((m, i) => {
        if (!m.userData.type) return;
        const on = this.promo.hover === m.userData.type;
        m.position.copy(m.userData.base).y += Math.sin(k * 2.2 + i * 0.9) * 0.06 + (on ? 0.18 : 0) + Math.min(0, (k - 0.35) * 3);
        m.scale.setScalar(on ? 1.06 : 0.86);
      });
      this.dirty = true;
    }
    if (this.tweens.length) {
      const t = this.tweens;
      this.tweens = [];
      for (const tw of t) {
        const k = Math.min(1, (now - tw.t0) / tw.dur);
        tw.fn(Math.max(0, k));
        if (k >= 1) tw.resolve(); else this.tweens.push(tw);
      }
      this.dirty = true;
    }
    if (this.controls.enabled && this.controls.update()) this.dirty = true;
    if (this.photo) { this.photo.frame(dt); return; }
    if (!this.dirty || this.covered?.()) return; // nothing new, or hidden behind a full-screen page
    this.dirty = false;
    const t0 = performance.now();
    // no bloom pass: at low angles the varnish mirrors the studio light and a bloom spread it over the whole view
    this.renderer.render(this.scene, this.camera);
    this.post?.(); // the library's pages follow the camera (library.js)
    this.stats = { ms: performance.now() - t0, calls: this.renderer.info.render.calls, tris: this.renderer.info.render.triangles };
    this.frames = (this.frames || 0) + 1;
  }
}
