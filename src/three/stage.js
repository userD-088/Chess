// The 3D scene: renderer, studio lighting, mirror-glossy marble board, pieces, highlights, camera, animations.
// Renders on demand only (camera moved, animation running, something changed) to keep weak PCs cool and quiet.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { buildPieceGeometries, PIECE_HEIGHT, PIECE_RADIUS } from './pieces.js';
import { BLACK, KNIGHT, PAWN } from '../engine/chess.js';

export const sqToWorld = (sq, v = new THREE.Vector3()) => v.set((sq & 7) - 3.5, 0, (sq >> 4) - 3.5);
export const worldToSq = (x, z) => {
  const f = Math.floor(x + 4), r = Math.floor(z + 4);
  return f >= 0 && f < 8 && r >= 0 && r < 8 ? r * 16 + f : -1;
};

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const BG = 0x060607;

function canvasTexture(w, h, draw, srgb = true) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// Value-noise marble: soft veins over a base colour. Returns ImageData-sized RGB array.
function marble(size, seed, base, vein, strength) {
  const G = 16, grid = new Float32Array((G + 1) * (G + 1));
  let s = seed;
  const rand = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < grid.length; i++) grid[i] = rand();
  const noise = (x, y) => {
    x = ((x % G) + G) % G; y = ((y % G) + G) % G;
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const g = (a, b) => grid[(b % G) * (G + 1) + (a % G)];
    return (g(xi, yi) * (1 - u) + g(xi + 1, yi) * u) * (1 - v) + (g(xi, yi + 1) * (1 - u) + g(xi + 1, yi + 1) * u) * v;
  };
  const img = new ImageData(size, size);
  const angle = rand() * Math.PI;
  const ca = Math.cos(angle), sa = Math.sin(angle);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x / size) * 4, ny = (y / size) * 4;
      let f = 0, amp = 0.5, fr = 1;
      for (let o = 0; o < 5; o++) { f += noise(nx * fr, ny * fr) * amp; amp *= 0.5; fr *= 2; }
      const t = Math.abs(Math.sin((nx * ca + ny * sa) * 2.2 + f * 7));
      const veinAmt = Math.pow(1 - t, 10) * strength + (f - 0.5) * 0.12;
      const i = (y * size + x) * 4;
      for (let c = 0; c < 3; c++) img.data[i + c] = Math.max(0, Math.min(255, base[c] + (vein[c] - base[c]) * veinAmt));
      img.data[i + 3] = 255;
    }
  }
  return img;
}

const BOARD_SHADER = {
  name: 'GlossBoard',
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: new THREE.Matrix4() },
    tSquares: { value: null },
    uReflect: { value: new THREE.Vector2(0.55, 0.22) },
    uHasRefl: { value: 1 },
    uGlare: { value: 0.22 },
  },
  vertexShader: /* glsl */`
    uniform mat4 textureMatrix;
    varying vec4 vUvRefl;
    varying vec2 vUv;
    varying vec3 vWorld;
    void main() {
      vUv = uv;
      vUvRefl = textureMatrix * vec4(position, 1.0);
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorld = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform sampler2D tSquares;
    uniform vec2 uReflect;
    uniform float uHasRefl;
    uniform float uGlare;
    varying vec4 vUvRefl;
    varying vec2 vUv;
    varying vec3 vWorld;
    void main() {
      vec2 cell = floor(vUv * 8.0);
      float isDark = 1.0 - mod(cell.x + cell.y, 2.0);
      vec3 base = texture2D(tSquares, vUv).rgb;
      vec3 refl = uHasRefl > 0.5 ? texture2DProj(tDiffuse, vUvRefl).rgb : vec3(0.0);
      vec3 V = normalize(cameraPosition - vWorld);
      float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 4.0);
      float k = mix(uReflect.y, uReflect.x, isDark) + fres * 0.3;
      vec3 R = reflect(-V, vec3(0.0, 1.0, 0.0));
      float glare = exp(-14.0 * (1.0 - max(dot(R, normalize(vec3(0.0, 0.38, -1.0))), 0.0)))
                  + 0.6 * exp(-30.0 * (1.0 - max(dot(R, normalize(vec3(-0.9, 0.5, 0.2))), 0.0)));
      vec3 col = base * (1.0 - k * 0.45) + refl * k + vec3(glare) * uGlare * (0.25 + fres) * mix(0.5, 1.0, isDark);
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
};

export class Stage {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(BG);
    this.scene.fog = new THREE.Fog(BG, 22, 46);
    this.camera = new THREE.PerspectiveCamera(36, 1, 0.1, 120);
    this.target = new THREE.Vector3(0, 0, 0.4);
    this.controls = new OrbitControls(this.camera, canvas);
    Object.assign(this.controls, {
      enableDamping: true, dampingFactor: 0.09, enablePan: false, rotateSpeed: 0.55, zoomSpeed: 0.8,
      minDistance: 7, maxDistance: 30, minPolarAngle: 0.12, maxPolarAngle: 1.36,
    });
    this.controls.target.copy(this.target);
    this.controls.addEventListener('change', () => this.invalidate());

    this.tweens = [];
    this.pieces = new Map(); // sq -> piece group on the board
    this.captured = []; // piece groups at the side
    this.dirty = true;
    this.listeners = [];
    this.orbiting = false;

    this.buildEnvironment();
    this.buildBoard();
    this.buildTable();
    this.buildOverlays();
    this.viewColor = 0;
    this.resize();
    this.setView(0, false);
    window.addEventListener('resize', () => this.resize());
    this.renderer.setAnimationLoop((t) => this.frame(t));
  }

  invalidate() { this.dirty = true; }
  onFrame(fn) { this.listeners.push(fn); }

  // ---------- environment & lighting ----------
  buildEnvironment() {
    const env = new THREE.Scene();
    env.background = new THREE.Color(0x020203);
    const geo = new THREE.PlaneGeometry(1, 1);
    const panel = (w, h, pos, intensity, tint = 0xffffff) => {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: new THREE.Color(tint).multiplyScalar(intensity), side: THREE.DoubleSide }));
      m.scale.set(w, h, 1);
      m.position.set(...pos);
      m.lookAt(0, 0, 0);
      env.add(m);
    };
    panel(9, 4, [0, 12, 1], 5); // top softbox
    panel(2.2, 12, [-11, 5, 4], 3.2); // tall strip left
    panel(2.2, 12, [11, 5, -2], 2.6); // tall strip right
    panel(14, 3, [0, 4, -13], 1.4, 0xdfe6ff); // cool back fill
    panel(10, 2, [0, 2, 13], 0.5); // faint front bounce
    const pm = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pm.fromScene(env, 0.03).texture;
    pm.dispose();
    const key = new THREE.DirectionalLight(0xfff6ea, 1.7);
    key.position.set(-4, 10, 6);
    this.scene.add(key);
  }

  // ---------- board ----------
  buildBoard() {
    // squares texture: glossy black and white marble
    const light = marble(256, 7, [212, 209, 203], [140, 137, 132], 0.55);
    const dark = marble(256, 11, [14, 14, 16], [70, 70, 76], 0.5);
    this.squaresTex = canvasTexture(1024, 1024, (ctx) => {
      const tmp = document.createElement('canvas'); tmp.width = tmp.height = 256;
      const tctx = tmp.getContext('2d');
      let seed = 3;
      const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          const isDark = (row + col) % 2 === 1; // canvas row 0 = rank 8; a8 is light
          tctx.putImageData(isDark ? dark : light, 0, 0);
          ctx.save();
          ctx.translate(col * 128 + 64, row * 128 + 64);
          ctx.rotate(Math.floor(r() * 4) * Math.PI / 2);
          ctx.drawImage(tmp, r() * 128, r() * 128, 128, 128, -64, -64, 128, 128);
          ctx.restore();
        }
      }
    });
    this.boardMaterialPlain = new THREE.ShaderMaterial({
      ...BOARD_SHADER,
      uniforms: THREE.UniformsUtils.clone(BOARD_SHADER.uniforms),
    });
    this.boardMaterialPlain.uniforms.tSquares.value = this.squaresTex;
    this.boardMaterialPlain.uniforms.uHasRefl.value = 0;
    this.boardPlain = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), this.boardMaterialPlain);
    this.boardPlain.rotation.x = -Math.PI / 2;
    this.scene.add(this.boardPlain);

    // frame with coordinates
    const W = 9.5, half = W / 2;
    const shape = new THREE.Shape();
    const rr = 0.18;
    shape.moveTo(-half + rr, -half);
    shape.lineTo(half - rr, -half); shape.quadraticCurveTo(half, -half, half, -half + rr);
    shape.lineTo(half, half - rr); shape.quadraticCurveTo(half, half, half - rr, half);
    shape.lineTo(-half + rr, half); shape.quadraticCurveTo(-half, half, -half, half - rr);
    shape.lineTo(-half, -half + rr); shape.quadraticCurveTo(-half, -half, -half + rr, -half);
    const hole = new THREE.Path();
    hole.moveTo(-4, -4); hole.lineTo(-4, 4); hole.lineTo(4, 4); hole.lineTo(4, -4); hole.lineTo(-4, -4);
    shape.holes.push(hole);
    const depth = 0.3;
    const frameGeo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 6 });
    frameGeo.translate(0, 0, -depth - 0.03 + 0.012);
    frameGeo.rotateX(-Math.PI / 2);
    const labels = canvasTexture(2048, 2048, (ctx, w) => {
      const px = w / W; // pixels per unit
      ctx.fillStyle = '#0c0c0e';
      ctx.fillRect(0, 0, w, w);
      ctx.strokeStyle = '#9b8a64';
      ctx.lineWidth = 0.035 * px;
      const inset = (half - 4 - 0.11) * px;
      ctx.strokeRect(inset, inset, w - 2 * inset, w - 2 * inset);
      ctx.fillStyle = '#b9b2a6';
      ctx.font = `600 ${0.3 * px}px Georgia, 'Times New Roman', serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const mid = (half + 4) / 2 * px; // distance from edge to the label line
      for (let i = 0; i < 8; i++) {
        const c = (half - 4 + i + 0.5) * px;
        const file = 'abcdefgh'[i], rank = String(8 - i);
        ctx.fillText(file, c, w - (half - 4) * px / 2);
        ctx.fillText(rank, (half - 4) * px / 2, c);
        ctx.save(); ctx.translate(c, (half - 4) * px / 2); ctx.rotate(Math.PI); ctx.fillText(file, 0, 0); ctx.restore();
        ctx.save(); ctx.translate(w - (half - 4) * px / 2, c); ctx.rotate(Math.PI); ctx.fillText(rank, 0, 0); ctx.restore();
      }
      void mid;
    });
    labels.wrapS = labels.wrapT = THREE.ClampToEdgeWrapping;
    labels.repeat.set(1 / W, 1 / W);
    labels.offset.set(0.5, 0.5);
    const lacquer = { roughness: 0.14, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06 };
    this.frameTop = new THREE.MeshPhysicalMaterial({ ...lacquer, color: 0xffffff, map: labels });
    this.frameSide = new THREE.MeshPhysicalMaterial({ ...lacquer, color: 0x0c0c0e });
    this.frameMesh = new THREE.Mesh(frameGeo, [this.frameTop, this.frameSide]);
    this.scene.add(this.frameMesh);
  }

  buildTable() {
    const tex = canvasTexture(512, 512, (ctx, w) => {
      ctx.fillStyle = '#111114'; ctx.fillRect(0, 0, w, w);
      // faint brushed grain
      for (let i = 0; i < 1400; i++) {
        const y = Math.random() * w, l = 40 + Math.random() * 200, x = Math.random() * w;
        ctx.strokeStyle = `rgba(${Math.random() < 0.5 ? '255,255,255' : '0,0,0'},${0.015 + Math.random() * 0.03})`;
        ctx.lineWidth = 1 + Math.random() * 2;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + l, y + (Math.random() - 0.5) * 4); ctx.stroke();
      }
    });
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(10, 10);
    const table = new THREE.Mesh(new THREE.PlaneGeometry(90, 90),
      new THREE.MeshStandardMaterial({ color: 0x9a9aa2, map: tex, roughness: 0.42, metalness: 0.0, envMapIntensity: 0.6 }));
    table.rotation.x = -Math.PI / 2;
    table.position.y = -0.33;
    this.scene.add(table);
    this.shadowTex = canvasTexture(128, 128, (ctx, w) => {
      const g = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
      g.addColorStop(0, 'rgba(0,0,0,0.75)'); g.addColorStop(0.45, 'rgba(0,0,0,0.45)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, w);
    });
    this.shadowMat = new THREE.MeshBasicMaterial({ map: this.shadowTex, transparent: true, depthWrite: false, opacity: 0.85 });
    this.shadowGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  }

  // A soft blob shadow mesh (cheap stand-in for real shadows).
  blobShadow(w, d = w) {
    const m = new THREE.Mesh(this.shadowGeo, this.shadowMat);
    m.scale.set(w, 1, d);
    m.renderOrder = 1;
    return m;
  }

  // ---------- quality ----------
  setQuality(q) {
    this.quality = q;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, [1, 1.5, 2][q]));
    const physical = q > 0;
    const mk = (color, rough) => physical
      ? new THREE.MeshPhysicalMaterial({ color, roughness: rough, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.04 })
      : new THREE.MeshStandardMaterial({ color, roughness: rough * 0.7, metalness: 0 });
    this.matWhite?.dispose(); this.matBlack?.dispose();
    this.matWhite = mk(0xf3f0ea, 0.13);
    this.matBlack = mk(0x0a0a0b, 0.16);
    this.matWhite.envMapIntensity = 1.35;
    const geos = buildPieceGeometries(q);
    if (this.geos) Object.values(this.geos).forEach((g) => g.dispose());
    this.geos = geos;
    for (const g of [...this.pieces.values(), ...this.captured]) this.dressPiece(g);
    // mirror reflections only from medium up
    if (this.reflector) { this.scene.remove(this.reflector); this.reflector.dispose(); this.reflector = null; }
    if (q > 0) {
      this.reflector = new Reflector(new THREE.PlaneGeometry(8, 8), { shader: BOARD_SHADER, multisample: q > 1 ? 4 : 0, textureWidth: 512, textureHeight: 512 });
      this.reflector.material.uniforms.tSquares.value = this.squaresTex;
      this.reflector.rotation.x = -Math.PI / 2;
      this.scene.add(this.reflector);
    }
    this.boardPlain.visible = q === 0;
    this.resize();
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth, h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    // keep the board framed when the window shape changes
    const fit = this.fitFactor();
    if (this.fit && this.controls) {
      const off = new THREE.Vector3().subVectors(this.camera.position, this.controls.target).multiplyScalar(fit / this.fit);
      this.camera.position.copy(this.controls.target).add(off);
    }
    this.fit = fit;
    if (this.reflector) {
      const pr = this.renderer.getPixelRatio() * (this.quality > 1 ? 1 : 0.5);
      this.reflector.getRenderTarget().setSize(Math.round(w * pr), Math.round(h * pr));
    }
    this.invalidate();
  }

  // ---------- pieces ----------
  makePiece(p) {
    const g = new THREE.Group();
    g.userData.piece = p;
    const type = p & 7;
    const mesh = new THREE.Mesh();
    g.add(mesh);
    const r = PIECE_RADIUS[type];
    const shadow = this.blobShadow(r * 3.1);
    shadow.position.y = 0.004;
    g.add(shadow);
    g.userData.mesh = mesh; g.userData.shadow = shadow;
    this.dressPiece(g);
    this.scene.add(g);
    return g;
  }

  dressPiece(g) {
    const p = g.userData.piece, type = p & 7, black = p & BLACK;
    const mesh = g.userData.mesh;
    mesh.geometry = this.geos[type];
    mesh.material = black ? this.matBlack : this.matWhite;
    // knights look sideways so their profile is visible from the players' seats
    // (the head model faces +x; white knights look to their left, slightly toward the opponent)
    mesh.rotation.y = type === KNIGHT ? (black ? -0.35 : Math.PI - 0.35) : 0;
    this.invalidate();
  }

  // Place all pieces without animation. capturedList: piece codes in capture order.
  setPosition(board, capturedList = []) {
    this.cancelTweens();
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
    return new THREE.Vector3(x, -0.33, z);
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
      shadow.material.opacity = 0.85;
      shadow.scale.setScalar(PIECE_RADIUS[g.userData.piece & 7] * 3.1 * (1 + lift * 0.35));
    });
  }

  // Animate a move record from Game.play(). Resolves when the moving piece lands.
  async animateMove(rec, { fast = false } = {}) {
    const g = this.pieces.get(rec.from);
    if (!g) return;
    this.pieces.delete(rec.from);
    let victim = null;
    if (rec.captured) { victim = this.pieces.get(rec.capSq); this.pieces.delete(rec.capSq); }
    this.pieces.set(rec.to, g);
    g.userData.sq = rec.to;
    const to = sqToWorld(rec.to);
    const dist = g.position.distanceTo(to);
    const knight = (g.userData.piece & 7) === KNIGHT;
    const dur = (fast ? 0.55 : 1) * Math.min(520, 260 + dist * 45);
    const jobs = [this.hop(g, to, dur, knight ? 0.75 : 0.12 + dist * 0.03)];
    if (rec.rook) {
      const rg = this.pieces.get(rec.rook[0]);
      this.pieces.delete(rec.rook[0]);
      this.pieces.set(rec.rook[1], rg);
      rg.userData.sq = rec.rook[1];
      jobs.push(this.hop(rg, sqToWorld(rec.rook[1]), dur, 0.7));
    }
    if (victim) {
      const slot = this.captureSlot(victim.userData.piece);
      this.captured.push(victim);
      // the victim leaves just before the attacker lands
      setTimeout(() => this.hop(victim, slot, fast ? 380 : 620, 1.1), dur * 0.55);
    }
    await Promise.all(jobs);
    if (rec.promo) await this.promote(g, (g.userData.piece & BLACK) | rec.promo);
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

  // The defeated king tips over, preferably towards its own side or onto a free neighbour square.
  topple(sq) {
    const g = this.pieces.get(sq);
    if (!g) return Promise.resolve();
    const mesh = g.userData.mesh, R = PIECE_RADIUS[g.userData.piece & 7];
    const home = g.userData.piece & BLACK ? -16 : 16; // towards its own back rank (0x88 row step)
    const steps = [home, -1, 1, -home];
    const free = (d) => { const t = sq + d; return (t & 0x88) || !this.pieces.has(t); };
    const step = steps.find(free) ?? home;
    // rotate the whole piece so that its local -x axis points along the chosen direction
    g.rotation.y = Math.atan2(step === 16 ? 1 : step === -16 ? -1 : 0, -(step === 1 ? 1 : step === -1 ? -1 : 0));
    const dir = 1, max = 1.66;
    return this.tween(850, (t) => {
      const th = dir * max * Math.min(1, t * t * 1.15) - dir * Math.sin(Math.max(0, t - 0.87) / 0.13 * Math.PI) * 0.06;
      mesh.rotation.z = th;
      // rotate about the rim of the base, so it rolls over its edge instead of sinking into the board
      const p = -dir * R;
      mesh.position.set(p - p * Math.cos(th), -p * Math.sin(th), 0);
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
    this.overlayTex = { soft, dot, ring, glow };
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

  // marks: [{ sq, kind: 'last'|'select'|'move'|'capture'|'check'|'hint'|'hover' }]
  setMarks(marks) {
    this.overlays.clear();
    const style = {
      last: ['soft', 0xe0a83c, 0.34, 1],
      select: ['soft', 0xf2c14e, 0.62, 1],
      move: ['dot', 0xf2c14e, 0.85, 1],
      capture: ['ring', 0xf2c14e, 0.9, 1],
      check: ['glow', 0xff2a2a, 0.95, 1.5],
      hint: ['soft', 0x48b8ff, 0.6, 1],
      hover: ['soft', 0xffffff, 0.22, 1],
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

  // ---------- camera ----------
  // Default seat for a colour; distance adapts to the window's aspect ratio.
  fitFactor() { return Math.max(1, 1.72 / this.camera.aspect); }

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
    if (!animate || cur.radius < 0.1) {
      this.camera.position.setFromSpherical(new THREE.Spherical(s.dist, s.phi, s.theta)).add(this.target);
      this.controls.target.copy(this.target);
      this.camera.lookAt(this.target);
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
      this.controls.target.lerpVectors(tgt0, this.target, e);
      this.camera.position.setFromSpherical(sph).add(this.controls.target);
      this.camera.lookAt(this.controls.target);
    });
  }

  // ---------- picking ----------
  ndc(clientX, clientY) {
    const r = this.canvas.getBoundingClientRect();
    return new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
  }

  // Precise: tests the real piece shapes, so a click on visible board between pieces is not stolen.
  pickPiece(clientX, clientY) {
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
    if (!this.dirty) return;
    this.dirty = false;
    const t0 = performance.now();
    this.renderer.render(this.scene, this.camera);
    this.stats = { ms: performance.now() - t0, calls: this.renderer.info.render.calls, tris: this.renderer.info.render.triangles };
    this.frames = (this.frames || 0) + 1;
  }
}
