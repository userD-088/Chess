// The library: a walnut bookcase beside the table with the books of src/book.js. A book is pulled out, laid on the
// table and opened there. Its pages are the book's own HTML pages, laid on the paper with CSS 3D transforms
// (CSS3DRenderer), so they stay sharp and clickable and turn like paper, from the chair and up close.
import * as THREE from 'three';
import { CSS3DRenderer, CSS3DObject } from 'three/addons/renderers/CSS3DRenderer.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TABLE_Y } from './stage.js';
import { walnut } from './designs.js';
import { texCanvas, boxUV } from './props.js';
import { GLYPHS, PLINTH } from '../book/markup.js';

export const SPREAD_W = 1040, SPREAD_H = 740; // the open pages as book.js lays them out, in CSS pixels
const PAGE = SPREAD_W / 2 / SPREAD_H; // a page's width : height
const SX = -18; // the bookcase's front, facing the board
const CASE_W = 10.6, CASE_D = 3.1, BOARD = 0.28;
const LOW_Y = TABLE_Y + 0.5 + BOARD, SHELF_Y = 5.25, TOP_Y = 9.75; // the shelves' tops and the top board's underside
const SPOT = new THREE.Vector3(-13.6, TABLE_Y, 0); // where a book lies open on the table
const UP = new THREE.Vector3(0, 1, 0), DOWN_UP = new THREE.Vector3(-1, 0, 0); // straight down, page tops away
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (t) => t * t * (3 - 2 * t);
// standing on the shelf: spine to the room, top up; lying on the table: front cover up, top away from the reader
const Q_SHELF = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, -1, 0)));
const Q_TABLE = new THREE.Quaternion().setFromAxisAngle(UP, Math.PI / 2);

const hex = (c) => '#' + c.toString(16).padStart(6, '0');
const shade = (c, k) => { const x = new THREE.Color(c); return hex((k < 0 ? x.multiplyScalar(1 + k) : x.lerp(new THREE.Color(0xffffff), k)).getHex()); };
function rng(seed) { return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// Paper seen from the side: fine lines of the leaves, shared by every book.
let paperMats;
function papers() {
  if (paperMats) return paperMats;
  const edge = texCanvas(8, 256);
  for (let y = 0; y < 256; y++) { edge.ctx.fillStyle = y % 3 ? '#ece3cf' : '#d2c6ab'; edge.ctx.fillRect(0, y, 8, 1); }
  edge.tex.wrapT = THREE.RepeatWrapping;
  const side = new THREE.MeshStandardMaterial({ map: edge.tex, roughness: 0.95 });
  const top = new THREE.MeshStandardMaterial({ color: 0xf1e9d6, roughness: 0.92 });
  return (paperMats = { side, top, block: [side, side, top, top, side, side] });
}

// Gilt words on leather: the title along the spine (top to bottom), bands, rules and the book's piece.
// `turned`: the spine's texture lies upside down on its box (a book's spine, unlike a filler's).
function drawSpine(img, gilt, w, h, spec, title, turned = false) {
  const soft = spec.soft, ink = soft ? '#2b2219' : '#e4c372';
  img.save(); gilt.save();
  if (turned) for (const c of [img, gilt]) { c.translate(w, h); c.rotate(Math.PI); }
  const g = img.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, shade(spec.color, -0.45)); g.addColorStop(0.3, shade(spec.color, 0.1)); g.addColorStop(0.55, hex(spec.color)); g.addColorStop(1, shade(spec.color, -0.5));
  img.fillStyle = g; img.fillRect(0, 0, w, h);
  const r = rng(spec.title?.length ?? 7);
  for (let i = 0; i < w * h / 60; i++) { img.fillStyle = `rgba(0,0,0,${0.05 + r() * 0.07})`; img.fillRect(r() * w, r() * h, 1 + r() * 2, 1); }
  gilt.clearRect(0, 0, w, h);
  const both = (fn) => { fn(img, ink); if (!soft) fn(gilt, '#ffffff'); };
  if (!soft) {
    // raised bands with a gilt rule on each side
    for (const y of [0.075, 0.135, 0.865, 0.925]) {
      const by = y * h;
      img.fillStyle = 'rgba(0,0,0,0.35)'; img.fillRect(0, by + 5, w, 4);
      img.fillStyle = 'rgba(255,235,200,0.16)'; img.fillRect(0, by - 2, w, 4);
      both((c, col) => { c.fillStyle = col; c.fillRect(0, by - 8, w, 2); c.fillRect(0, by + 11, w, 2); });
    }
  } else {
    both((c, col) => { c.fillStyle = col; c.fillRect(0, h * 0.06, w, 3); c.fillRect(0, h * 0.94, w, 3); });
  }
  // the title as large as the spine allows
  const room = h * (soft ? 0.62 : 0.56);
  let size = Math.min(w * 0.5, 72);
  img.font = `600 ${size}px "Cormorant Garamond", Georgia, serif`;
  const tw = img.measureText(title).width;
  if (tw > room) size *= room / tw;
  both((c, col) => {
    c.save();
    c.translate(w / 2, h * (soft ? 0.47 : 0.5));
    c.rotate(Math.PI / 2);
    c.font = `600 ${size}px "Cormorant Garamond", Georgia, serif`;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col;
    c.fillText(title, 0, size * 0.06);
    c.restore();
  });
  // the book's piece near the foot
  const gw = Math.min(w * 0.62, 60);
  both((c, col) => {
    c.save();
    c.translate(w / 2 - gw / 2, h * (soft ? 0.84 : 0.765) - gw / 2);
    c.scale(gw / 100, gw / 100);
    c.fillStyle = col;
    for (const p of [...GLYPHS[spec.glyph].parts, PLINTH]) c.fill(new Path2D(p.startsWith('<') ? circlePath(p) : p));
    c.restore();
  });
  img.restore(); gilt.restore();
}
// "<circle cx cy r/>" from the glyph table as a path
const circlePath = (s) => { const [cx, cy, r] = ['cx', 'cy', 'r'].map((k) => +new RegExp(`${k}="([\\d.]+)"`).exec(s)[1]); return `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`; };

// The front cover's gilding (transparent around it): a double frame, the book's piece and the title.
function drawCover(ctx, W, H, spec, title) {
  ctx.clearRect(0, 0, W, H);
  const col = spec.soft ? '#2b2219' : '#e4c372';
  const stamp = (draw) => {
    if (!spec.soft) { ctx.save(); ctx.translate(2, 3); ctx.fillStyle = ctx.strokeStyle = 'rgba(40, 24, 8, 0.6)'; draw(); ctx.restore(); }
    ctx.fillStyle = ctx.strokeStyle = col; draw();
  };
  stamp(() => { ctx.lineWidth = 5; ctx.strokeRect(30, 30, W - 60, H - 60); ctx.lineWidth = 2; ctx.strokeRect(44, 44, W - 88, H - 88); });
  stamp(() => {
    ctx.save(); ctx.translate(W / 2 - 50, H * 0.17); ctx.scale(1, 1);
    for (const p of [...GLYPHS[spec.glyph].parts, PLINTH]) ctx.fill(new Path2D(p.startsWith('<') ? circlePath(p) : p));
    ctx.restore();
  });
  ctx.font = '600 58px "Cormorant Garamond", Georgia, serif';
  ctx.textAlign = 'center';
  const lines = [];
  for (const word of title.split(' ')) {
    const l = lines.length ? `${lines.at(-1)} ${word}` : word;
    if (lines.length && ctx.measureText(l).width <= W - 140) lines[lines.length - 1] = l; else lines.push(word);
  }
  const y0 = H * 0.56 - (lines.length - 1) * 32;
  stamp(() => {
    lines.forEach((l, i) => ctx.fillText(l, W / 2, y0 + i * 64));
    ctx.fillRect(W / 2 - 40, y0 + (lines.length - 1) * 64 + 42, 80, 3);
  });
}

let silk;
// One book. Its frame: the binding along z at x = 0, the closed book lying on x > 0 with its top towards -z; the
// front half turns over the binding (open() and close()). Sizes in table units: page height `height`, all the
// leaves together `thick`; a page's width : height `aspect` (the study's booklets have their own).
export class Book {
  constructor(stage, spec) {
    this.stage = stage;
    this.spec = spec;
    const { height: Hp, thick: T, soft } = spec;
    const g = 0.015, o = soft ? 0.006 : 0.055, b = soft ? 0.01 : 0.045;
    const Wp = Hp * (spec.aspect ?? PAGE) - g, W = g + Wp + o, L = Hp + 2 * o, tp = T / 2, h0 = b + tp;
    Object.assign(this, { Wp, W, L, b, h0, g, pull: 0, angle: -Math.PI });
    this.root = new THREE.Group();
    this.root.userData.book = this;
    const leather = new THREE.MeshStandardMaterial({ color: spec.color, roughness: soft ? 0.85 : 0.55, envMapIntensity: 0.6 });
    const board = soft ? new THREE.BoxGeometry(W, b, L) : new RoundedBoxGeometry(W, b, L, 2, 0.018);
    const { block } = papers();
    const blockGeo = new THREE.BoxGeometry(Wp, tp, Hp);
    const mesh = (geo, mat, x, y) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, 0); m.castShadow = m.receiveShadow = true; return m; };
    // the back half stays; the front half turns on a hinge in the middle of the closed book's thickness
    this.root.add(mesh(board, leather, W / 2, b / 2), mesh(blockGeo, block, g + Wp / 2, b + tp / 2));
    this.front = new THREE.Group();
    this.front.position.set(0, h0, 0);
    this.front.add(mesh(board, leather, -W / 2, -h0 + b / 2), mesh(blockGeo, block, -g - Wp / 2, -h0 + b + tp / 2));
    this.cover = texCanvas(512, Math.round(512 * L / W));
    this.coverGilt = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.03, L - 0.03).rotateX(Math.PI / 2).rotateY(Math.PI), new THREE.MeshStandardMaterial({
      map: this.cover.tex, emissiveMap: soft ? null : this.cover.tex, emissive: soft ? 0x000000 : 0x6b5326, transparent: true, alphaTest: 0.25,
      metalness: soft ? 0 : 0.55, roughness: soft ? 0.8 : 0.32 }));
    this.coverGilt.position.set(-W / 2, -h0 - 0.0012, 0);
    this.front.add(this.coverGilt);
    this.root.add(this.front);
    // the spine stands at the binding while closed and slides under it as the book opens
    const sw = Math.max(8, Math.round(2 * h0 * 420)), sh = Math.round(L * 420);
    this.spineImg = texCanvas(sw, sh);
    this.spineGilt = texCanvas(sw, sh);
    const spineMat = new THREE.MeshStandardMaterial({ map: this.spineImg.tex, emissiveMap: soft ? null : this.spineGilt.tex, emissive: soft ? 0x000000 : 0x6b5326, roughness: soft ? 0.8 : 0.5, metalness: 0, envMapIntensity: 0.6 });
    this.spineHinge = new THREE.Group();
    this.spineHinge.position.set(0, h0, 0);
    this.spine = new THREE.Mesh(new THREE.BoxGeometry(2 * h0, b, L), [leather, leather, leather, spineMat, leather, leather]);
    this.spine.castShadow = true;
    this.spineHinge.add(this.spine);
    this.root.add(this.spineHinge);
    // the ribbon's end: out of the fold at the foot of the pages and down onto the table, while the book lies open
    if (!soft) {
      silk ??= new THREE.MeshStandardMaterial({ color: 0x8e2b21, roughness: 0.45 });
      const fall = h0 + 0.004, run = 0.22, foot = Hp / 2;
      const slope = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.006, Math.hypot(fall, run)), silk);
      slope.position.set(0.02, fall / 2, foot + run / 2);
      slope.rotation.x = Math.atan2(fall, run);
      const end = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.006, 0.3), silk);
      end.position.set(0.02, 0.004, foot + run + 0.15);
      end.rotation.y = 0.12;
      this.tail = new THREE.Group();
      this.tail.add(slope, end);
      this.tail.visible = false;
      this.root.add(this.tail);
    }
    this.hits = [];
    this.root.traverse((m) => { if (m.isMesh && m.parent !== this.tail) this.hits.push(m); });
    this.setAngle(-Math.PI);
  }

  // -π closed, 0 lying open
  setAngle(a) {
    this.angle = a;
    this.front.rotation.z = a;
    const k = -a / Math.PI;
    this.spineHinge.rotation.z = a / 2;
    this.spine.position.set(0, -this.b / 2 - (1 - k) * this.h0, 0);
    if (this.tail) this.tail.visible = a > -0.05;
    this.stage.invalidate();
  }

  setTitle(title) {
    const { c, ctx, tex } = this.cover;
    drawCover(ctx, c.width, c.height, this.spec, title);
    tex.needsUpdate = true;
    drawSpine(this.spineImg.ctx, this.spineGilt.ctx, this.spineImg.c.width, this.spineImg.c.height, this.spec, title, true);
    this.spineImg.tex.needsUpdate = this.spineGilt.tex.needsUpdate = true;
    this.stage.invalidate();
  }

  // on the shelf, `pull` out towards the room
  shelve() {
    this.root.quaternion.copy(Q_SHELF);
    this.root.position.set(SX - 0.1 - this.b + this.pull, SHELF_Y + this.L / 2, this.slot);
  }
}

// A shadow painted on a plane: `draw(ctx, w, h)` in black with alpha; w × h table units, upright facing +z before `rot`.
function dusk(w, h, draw, pos, rot) {
  const { c, ctx, tex } = texCanvas(256, Math.max(16, Math.round(256 * h / w)));
  draw(ctx, c.width, c.height);
  tex.needsUpdate = true;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  m.position.copy(pos);
  m.rotation.copy(rot);
  m.renderOrder = 2;
  return m;
}

// Old volumes that only fill the shelves: one box each, its spine painted.
let stained;
function filler(spec, w, h, d) {
  const img = texCanvas(Math.max(8, Math.round(w * 300)), Math.round(h * 300)), gilt = texCanvas(img.c.width, img.c.height);
  drawSpine(img.ctx, gilt.ctx, img.c.width, img.c.height, spec, spec.title);
  const leather = new THREE.MeshStandardMaterial({ color: spec.color, roughness: 0.6, envMapIntensity: 0.5 });
  const face = new THREE.MeshStandardMaterial({ map: img.tex, emissiveMap: gilt.tex, emissive: 0x4a3a1c, roughness: 0.55, envMapIntensity: 0.5 });
  const { side } = papers();
  stained ??= new THREE.MeshStandardMaterial({ color: 0x4a3326, roughness: 0.8, envMapIntensity: 0.4 }); // old volumes' tinted top edges
  // box: x the depth into the shelf, y the height, z the thickness; the spine faces +x
  const m = new THREE.Mesh(new THREE.BoxGeometry(d, h, w), [face, side, stained, stained, leather, leather]);
  m.castShadow = m.receiveShadow = true;
  return m;
}

// The camera to `pos`, looking at `target` with `up` (the library's and the study's moves); a newer flight takes over.
let flight = 0;
export function fly(stage, { pos, target, up = UP }, dur = 1000) {
  const cam = stage.camera, p0 = cam.position.clone(), t0 = stage.controls.target.clone(), u0 = cam.up.clone(), id = ++flight;
  return stage.tween(dur, (k) => {
    if (id !== flight) return;
    const e = ease(k);
    cam.position.lerpVectors(p0, pos, e);
    stage.controls.target.lerpVectors(t0, target, e);
    cam.up.lerpVectors(u0, up, e).normalize();
    cam.lookAt(stage.controls.target);
  });
}

export class Library {
  constructor(stage, specs) {
    this.stage = stage;
    this.group = new THREE.Group();
    this.group.visible = false;
    stage.scene.add(this.group);
    this.buildCase();
    this.books = specs.map((s) => new Book(stage, s));
    // the books stand from the left of the upper shelf; fillers lie at its right end and fill the lower one
    let z = CASE_W / 2 - BOARD - 0.55;
    for (const b of this.books) { b.slot = z; z -= 2 * b.h0 + 0.035; b.shelve(); this.group.add(b.root); }
    this.span = [CASE_W / 2 - BOARD - 0.55, z];
    this.fill(z);
    // a warm lamp over the bookcase and the reading place; dark (and out of reach of the board) outside the library
    this.lamp = new THREE.PointLight(0xffe2bc, 0, 15, 1.3);
    this.lamp.position.set(SX + 6.5, 9.6, 0);
    stage.scene.add(this.lamp);
    // the pages: HTML in a layer over the canvas, transformed with the camera
    this.css = new CSS3DRenderer();
    this.css.domElement.id = 'pages3d';
    stage.canvas.after(this.css.domElement);
    const size = () => this.css.setSize(stage.canvas.clientWidth || innerWidth, stage.canvas.clientHeight || innerHeight);
    size();
    window.addEventListener('resize', size);
    stage.post = () => { if (this.page) this.css.render(stage.scene, stage.camera); };
    stage.onFrame((now, dt) => this.frame(dt));
    this.hovered = null;
    this.out = null;
  }

  buildCase() {
    const img = this.stage.assets.images.table_diff;
    const wood = new THREE.MeshPhysicalMaterial({ map: walnut(img), color: 0xa89a90, roughness: 0.5, clearcoat: 0.4, clearcoatRoughness: 0.3, envMapIntensity: 0.45 });
    const back = new THREE.MeshStandardMaterial({ map: walnut(img), color: 0x5e5048, roughness: 0.75, envMapIntensity: 0.25 });
    const box = (dx, dy, dz, x, y, z, mat = wood) => {
      const geo = new THREE.BoxGeometry(dx, dy, dz).translate(x, y, z);
      boxUV(geo, 0.22);
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = m.receiveShadow = true;
      return m;
    };
    const cx = SX - CASE_D / 2, hw = CASE_W / 2, side = TOP_Y + BOARD - LOW_Y + BOARD;
    this.group.add(
      box(CASE_D - 0.3, 0.5, CASE_W - 0.3, cx - 0.12, TABLE_Y + 0.25, 0), // plinth, set back
      box(CASE_D, BOARD, CASE_W, cx, LOW_Y - BOARD / 2, 0), // bottom
      box(CASE_D - 0.06, BOARD, CASE_W - 2 * BOARD, cx - 0.03, SHELF_Y - BOARD / 2, 0), // the shelf
      box(CASE_D + 0.1, BOARD, CASE_W + 0.2, cx + 0.03, TOP_Y + BOARD / 2, 0), // top
      box(CASE_D + 0.24, 0.16, CASE_W + 0.48, cx + 0.06, TOP_Y + BOARD + 0.08, 0), // its moulding
      box(CASE_D, side, BOARD, cx, LOW_Y - BOARD + side / 2, hw - BOARD / 2), // sides
      box(CASE_D, side, BOARD, cx, LOW_Y - BOARD + side / 2, -hw + BOARD / 2),
      box(0.06, TOP_Y - LOW_Y, CASE_W - 2 * BOARD, SX - CASE_D + 0.03, (TOP_Y + LOW_Y) / 2, 0, back), // back panel
    );
    // the light reaches less far into the case: darker towards the back, under each board and along the sides
    const inner = CASE_W - 2 * BOARD, deep = CASE_D - 0.1;
    for (const [y0, y1] of [[LOW_Y, SHELF_Y - BOARD], [SHELF_Y, TOP_Y]]) {
      const h = y1 - y0;
      this.group.add(
        dusk(inner, h, (ctx, w, hh) => {
          const v = ctx.createLinearGradient(0, 0, 0, hh);
          v.addColorStop(0, 'rgba(0,0,0,0.72)'); v.addColorStop(0.35, 'rgba(0,0,0,0.3)'); v.addColorStop(0.8, 'rgba(0,0,0,0.35)'); v.addColorStop(1, 'rgba(0,0,0,0.6)');
          ctx.fillStyle = v; ctx.fillRect(0, 0, w, hh);
          for (const [x0, x1] of [[0, w * 0.12], [w, w * 0.88]]) {
            const g = ctx.createLinearGradient(x0, 0, x1, 0);
            g.addColorStop(0, 'rgba(0,0,0,0.45)'); g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = g; ctx.fillRect(Math.min(x0, x1), 0, w * 0.12, hh);
          }
        }, new THREE.Vector3(SX - CASE_D + 0.07, (y0 + y1) / 2, 0), new THREE.Euler(0, Math.PI / 2, 0)),
        // floor and ceiling: dark at the back, clear at the front
        ...[[y0 + 0.003, -1], [y1 - 0.003, 1]].map(([y, k]) => dusk(inner, deep, (ctx, w, hh) => {
          const g = ctx.createLinearGradient(0, 0, 0, hh);
          g.addColorStop(0, 'rgba(0,0,0,0.6)'); g.addColorStop(0.75, 'rgba(0,0,0,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g; ctx.fillRect(0, 0, w, hh);
        }, new THREE.Vector3(SX - deep / 2, y, 0), new THREE.Euler((k * Math.PI) / 2, (-k * Math.PI) / 2, 0, 'YXZ'))),
      );
    }
  }

  fill(z) {
    const r = rng(1858), colors = [0x2c3a2a, 0x4a2a1c, 0x2a2d3d, 0x5a3a22, 0x1d1d1f, 0x47231f, 0x34404a];
    // three lying at the right end of the upper shelf
    let y = SHELF_Y;
    const right = -CASE_W / 2 + BOARD;
    for (let i = 0; i < 3; i++) {
      const w = 2.6 - i * 0.25, h = 0.32 + r() * 0.12, d = 2.0 - i * 0.15;
      const m = filler({ color: colors[i + 2], glyph: 'P', soft: false, title: '' }, h, w, d);
      m.rotation.x = Math.PI / 2; // lying on its back cover: the box's thickness now upright
      m.rotation.z = (r() - 0.5) * 0.1;
      m.position.set(SX - 0.25 - d / 2, y + h / 2, (z + right) / 2 + 0.1 - i * 0.05);
      y += h;
      this.group.add(m);
    }
    // a run of annuals on the lower shelf, then a few odd volumes
    let zz = CASE_W / 2 - BOARD - 0.2;
    for (let i = 0; i < 12; i++) {
      const w = 0.46, h = 3.7, d = 2.5;
      const m = filler({ color: i % 2 ? 0x3a1d18 : 0x40211b, glyph: 'R', soft: false, title: String(1950 + i) }, w, h, d);
      m.position.set(SX - 0.15 - d / 2, LOW_Y + h / 2, zz - w / 2);
      zz -= w + 0.012;
      this.group.add(m);
    }
    zz -= 0.25;
    for (let i = 0; i < 6 && zz > right + 0.6; i++) {
      const w = 0.3 + r() * 0.35, h = 3 + r() * 1.1, d = 2.1 + r() * 0.5;
      const m = filler({ color: colors[Math.floor(r() * colors.length)], glyph: 'N', soft: false, title: '' }, w, h, d);
      m.position.set(SX - 0.15 - d / 2, LOW_Y + h / 2, zz - w / 2);
      zz -= w + 0.02;
      this.group.add(m);
    }
  }

  setTitles(titles) {
    document.fonts.load('600 60px "Cormorant Garamond"').catch(() => {}).then(() => { for (const b of this.books) b.setTitle(titles[b.spec.id] ?? ''); });
  }

  frame(dt) {
    if (!this.group.visible) return;
    for (const b of this.books) {
      if (b === this.out) continue;
      const goal = b === this.hovered ? 0.42 : 0;
      if (Math.abs(b.pull - goal) < 1e-3) continue;
      b.pull += (goal - b.pull) * Math.min(1, dt * 14);
      if (Math.abs(b.pull - goal) < 1e-3) b.pull = goal;
      b.shelve();
      this.stage.invalidate();
    }
  }

  show(on) {
    this.group.visible = on;
    this.lamp.intensity = on ? 24 : 0;
    this.stage.invalidate();
  }

  // ---------- camera ----------
  poses() {
    const zc = (this.span[0] + this.span[1]) / 2;
    return {
      shelf: { pos: new THREE.Vector3(SX + 8.6, SHELF_Y + 2.3, zc - 0.4), target: new THREE.Vector3(SX - 0.8, SHELF_Y + 1.75, zc - 0.4), up: UP },
      table: { pos: new THREE.Vector3(SPOT.x + 5.7, 6.6, 0), target: new THREE.Vector3(SPOT.x - 0.3, TABLE_Y, 0), up: UP },
    };
  }

  // Straight above the open book, so close that its pages show as large as the reader before 1.10 drew them.
  closePose() {
    const b = this.out, cam = this.stage.camera, h = this.stage.canvas.clientHeight || innerHeight, w = this.stage.canvas.clientWidth || innerWidth;
    const s = Math.min((w - 40) / 1140, (h - 96) / 800, 1.7), worldW = 2 * PAGE * b.spec.height;
    const px = (s * SPREAD_W) / worldW; // screen pixels per table unit
    const d = h / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * px);
    const top = SPOT.clone().setY(SPOT.y + b.h0);
    // the bar below takes some room: the pages sit a little above the middle
    const shift = (24 / px);
    return { pos: top.clone().add(new THREE.Vector3(shift, d, 0)), target: top.clone().add(new THREE.Vector3(shift, 0, 0)), up: DOWN_UP };
  }

  fly(pose, dur) { return fly(this.stage, pose, dur); }

  // ---------- the books ----------
  bookAt(x, y) {
    if (!this.group.visible) return null;
    const hit = this.stage.hit(x, y, this.books.filter((b) => b !== this.out).flatMap((b) => b.hits));
    for (let o = hit; o; o = o.parent) if (o.userData.book) return o.userData.book;
    return null;
  }

  hover(b) {
    if (b === this.hovered) return;
    this.hovered = b;
    this.stage.invalidate();
  }

  // Out of the shelf, down onto the table, open. The camera follows to the reading place.
  async takeOut(b) {
    this.out = b;
    this.hovered = null;
    const r = b.root, p0 = r.position.clone(), q0 = r.quaternion.clone();
    const p1 = p0.clone().setX(SX + b.W + 0.5), p2 = SPOT.clone();
    this.fly(this.poses().table, 1600);
    await this.stage.tween(1500, (k) => {
      if (k < 0.3) { r.position.lerpVectors(p0, p1, smooth(k / 0.3)); return; }
      const m = ease((k - 0.3) / 0.7);
      r.position.lerpVectors(p1, p2, m);
      r.position.y += Math.sin(Math.PI * m) * 0.9;
      r.quaternion.slerpQuaternions(q0, Q_TABLE, m);
    });
    await this.stage.tween(900, (k) => b.setAngle(-Math.PI * (1 - ease(k))));
  }

  // Closed again and back into its gap on the shelf.
  async putBack() {
    const b = this.out;
    if (!b) return;
    await this.unmount();
    await this.stage.tween(750, (k) => b.setAngle(-Math.PI * ease(k)));
    const r = b.root, p0 = r.position.clone(), q0 = r.quaternion.clone();
    b.pull = 0;
    b.shelve();
    const p2 = r.position.clone(), p1 = p2.clone().setX(SX + b.W + 0.5);
    r.position.copy(p0); r.quaternion.copy(q0);
    this.fly(this.poses().shelf, 1500);
    await this.stage.tween(1400, (k) => {
      if (k < 0.7) {
        const m = ease(k / 0.7);
        r.position.lerpVectors(p0, p1, m);
        r.position.y += Math.sin(Math.PI * m) * 0.9;
        r.quaternion.slerpQuaternions(q0, Q_SHELF, m);
      } else r.position.lerpVectors(p1, p2, smooth((k - 0.7) / 0.3));
    });
    b.shelve();
    this.out = null;
  }

  // At once, without the walk: the book open on the table (coming back from the board), or back in its gap (going to it).
  lay(b) {
    this.restore();
    this.out = b;
    b.pull = 0;
    b.root.position.copy(SPOT);
    b.root.quaternion.copy(Q_TABLE);
    b.setAngle(0);
  }
  restore() {
    this.page?.removeFromParent();
    this.page = null;
    const b = this.out;
    if (!b) return;
    b.pull = 0;
    b.setAngle(-Math.PI);
    b.shelve();
    this.out = null;
  }

  // The pages (book.js's spread element) laid on the open book's paper.
  mount(el) {
    const b = this.out, wrap = document.createElement('div');
    wrap.className = 'bk3d';
    wrap.append(el);
    this.page = new CSS3DObject(wrap);
    this.page.position.set(0, b.h0 + 0.002, 0);
    this.page.rotation.x = -Math.PI / 2;
    this.page.scale.setScalar((2 * PAGE * b.spec.height) / SPREAD_W);
    b.root.add(this.page);
    this.stage.invalidate();
    requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.add('on')));
  }

  unmount() {
    const p = this.page;
    if (!p) return Promise.resolve();
    p.element.classList.remove('on');
    return new Promise((res) => setTimeout(() => {
      p.removeFromParent(); // CSS3DObject takes its element out of the layer on removal
      if (this.page === p) this.page = null;
      res();
    }, 260));
  }
}
