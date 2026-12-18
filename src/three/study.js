// The study: the player's statistics as things in a corner across the table from the library. A walnut wall unit
// holds the trophies (a gold cup for every strength beaten, Chess960 on a shelf of its own), the newest certificate
// in a gilt frame, the calendar and the balance of white against black; on the desk in front of it lie the passport,
// the cross table on a clipboard, the report card, the opening notebook and the certificate folder, under a banker's
// lamp. Paper is HTML (ui.statsThings), laid onto the things with CSS 3D transforms as the library lays its pages:
// sharp, and clickable up close. A thing from the desk is taken to the free place in front of the chair and looked
// at from above (a booklet opens there); the camera walks up to a thing on the wall.
import * as THREE from 'three';
import { CSS3DRenderer, CSS3DObject } from 'three/addons/renderers/CSS3DRenderer.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { TABLE_Y } from './stage.js';
import { walnut } from './designs.js';
import { texCanvas, boxUV } from './props.js';
import { Book, fly } from './library.js';
import { KING, BLACK } from '../engine/chess.js';
import { LEVEL_ELO } from '../engine/search.js';

const FX = 18, DEPTH = 1.5, HALF = 6, TOP = 7.5; // the wall unit: its front, depth, half its width, its top
const BOARD = 0.26, COUNTER = 1.9, SHELF = 4.55; // boards' thickness; the counter over the drawers; the trophy shelf
const BACK = FX + DEPTH - 0.08; // the back panel's face
const SPOT = new THREE.Vector3(14.1, TABLE_Y, 0); // the free place in front of the chair
const UP = new THREE.Vector3(0, 1, 0), AWAY = new THREE.Vector3(1, 0, 0); // from straight above: tops away from the chair
const Q_DESK = new THREE.Quaternion().setFromAxisAngle(UP, -Math.PI / 2); // a thing's top (its -z) away from the chair
const CQH = 10; // the HTML is laid out on a 1000 px high container: its sizes in cqh are tenths of that
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const gold = () => new THREE.MeshPhysicalMaterial({ color: 0xe7b54a, metalness: 1, roughness: 0.2, clearcoat: 0.4, clearcoatRoughness: 0.12, envMapIntensity: 1.2 });
const shadowy = (m) => { m.castShadow = m.receiveShadow = true; return m; };
const mesh = (geo, mat, x = 0, y = 0, z = 0) => { const m = shadowy(new THREE.Mesh(geo, mat)); m.position.set(x, y, z); return m; };

// A brass plate, w × h px on a canvas, worldW table units wide; engrave() writes on it.
function plate(w, h, worldW) {
  const { c, tex } = texCanvas(w, h);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(worldW, (worldW * h) / w), new THREE.MeshStandardMaterial({ map: tex, metalness: 0.5, roughness: 0.38, envMapIntensity: 0.8 }));
  m.userData.canvas = c;
  return m;
}
// lines of [text, size in px, weight], one under the other
function engrave(m, lines) {
  const c = m.userData.canvas, ctx = c.getContext('2d'), w = c.width, h = c.height;
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#f3dc9c'); g.addColorStop(0.45, '#c39a4e'); g.addColorStop(1, '#8a6630');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(70, 44, 10, 0.55)'; ctx.lineWidth = 3; ctx.strokeRect(5, 5, w - 10, h - 10);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const shown = lines.filter(([text]) => text), step = h / (shown.length + 1);
  shown.forEach(([text, size, weight = 600], i) => {
    ctx.font = `${weight} ${size}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillStyle = 'rgba(255, 246, 214, 0.55)'; ctx.fillText(text, w / 2, step * (i + 1) + 1.5);
    ctx.fillStyle = '#2f2210'; ctx.fillText(text, w / 2, step * (i + 1));
  });
  m.material.map.needsUpdate = true;
}

// The cup's profile, turned: foot, stem, knop and the open bowl (outside up, inside down); its height is 1.
const CUP = [[0.001, 0], [0.25, 0], [0.25, 0.05], [0.19, 0.075], [0.18, 0.11], [0.08, 0.15], [0.05, 0.2], [0.042, 0.32], [0.07, 0.36],
  [0.075, 0.4], [0.11, 0.42], [0.19, 0.47], [0.25, 0.55], [0.285, 0.66], [0.305, 0.79], [0.325, 0.92], [0.35, 0.975], [0.335, 0.995],
  [0.31, 0.955], [0.285, 0.8], [0.26, 0.66], [0.2, 0.54], [0.08, 0.48], [0.001, 0.47]].map(([x, y]) => new THREE.Vector2(x, y));
let cupGeo;
function cup(mat) {
  const handle = (k) => new THREE.TorusGeometry(0.13, 0.024, 10, 24, Math.PI).scale(1, 1.25, 1).rotateZ(-k * Math.PI / 2).translate(k * 0.3, 0.73, 0);
  cupGeo ??= mergeGeometries([new THREE.LatheGeometry(CUP, 48), handle(1), handle(-1)]); // bowl and handles: one draw
  return mesh(cupGeo, mat);
}

// HTML laid on a thing: a container `w` px wide and 1000 px high (the sizes in cqh refer to it) holding `el` in its
// middle, `worldW` table units wide. Clickable only while the thing is in hand (.live).
function face(w, worldW) {
  const el = document.createElement('div');
  el.className = 'sx3d';
  el.style.width = `${w}px`;
  const o = new CSS3DObject(el);
  el.style.pointerEvents = ''; // three.js lets every CSS3D element take clicks: the paper on the desk would swallow them
  o.scale.setScalar(worldW / w);
  return o;
}

export class Study {
  constructor(stage) {
    this.stage = stage;
    this.group = new THREE.Group();
    this.group.visible = false;
    stage.scene.add(this.group);
    this.things = {}; // key -> { key, root, hits, face, book, home, desk, pose() }
    this.hovered = null;
    this.held = null;
    this.zoom = { k: 1, off: new THREE.Vector3() }; // the thing in hand looked at k times nearer, off: the view moved
    this.buildUnit();
    this.buildDesk();
    // a warm light from above and the lamp's on the desk; dark outside the study
    this.sun = new THREE.SpotLight(0xffe6c4, 0, 40, 0.62, 0.55, 1);
    this.sun.position.set(11.5, 15, 0);
    this.sun.target.position.set(16.2, 1.5, 0);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.03;
    this.sun.visible = false;
    stage.scene.add(this.sun, this.sun.target);
    // the HTML in a layer of its own over the canvas, transformed with the camera
    this.css = new CSS3DRenderer();
    this.css.domElement.id = 'study3d';
    stage.canvas.after(this.css.domElement);
    const size = () => this.css.setSize(stage.canvas.clientWidth || innerWidth, stage.canvas.clientHeight || innerHeight);
    size();
    window.addEventListener('resize', size);
    const post = stage.post;
    stage.post = () => { post?.(); if (this.group.visible) this.css.render(stage.scene, stage.camera); };
    stage.onFrame((now, dt) => this.frame(dt));
  }

  // ---------- building ----------
  thing(key, root, desk, pose) {
    const t = { key, root, desk, pose, hits: [], lift: 0, home: { pos: root.position.clone(), quat: root.quaternion.clone() } };
    root.traverse((m) => { if (m.isMesh) t.hits.push(m); });
    this.things[key] = t;
    this.group.add(root);
    return t;
  }

  buildUnit() {
    const img = this.stage.assets.images.table_diff;
    const wood = new THREE.MeshPhysicalMaterial({ map: walnut(img), color: 0xa89a90, roughness: 0.55, clearcoat: 0.2, clearcoatRoughness: 0.45, specularIntensity: 0.3, envMapIntensity: 0.3 }); // weak specular: inner boards seen edge-on would mirror the light-grey room
    const boards = []; // all of walnut, merged into one mesh below: a draw for the whole unit
    const box = (dx, dy, dz, x, y, z) => {
      const geo = new THREE.BoxGeometry(dx, dy, dz).translate(x, y, z);
      boxUV(geo, 0.22);
      boards.push(geo);
    };
    const cx = FX + DEPTH / 2, low = TABLE_Y + 0.42;
    // the back: dark green cloth with a faint stripe, lighter where the lamp's light falls
    const { c, ctx, tex } = texCanvas(1024, 640);
    const g = ctx.createRadialGradient(512, 120, 40, 512, 300, 700);
    g.addColorStop(0, '#2c3c31'); g.addColorStop(1, '#141c17');
    ctx.fillStyle = g; ctx.fillRect(0, 0, c.width, c.height);
    for (let x = 0; x < c.width; x += 18) { ctx.fillStyle = 'rgba(255, 240, 210, 0.035)'; ctx.fillRect(x, 0, 3, c.height); }
    tex.needsUpdate = true;
    const cloth = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, envMapIntensity: 0.3 });
    const inner = 2 * HALF - 2 * BOARD;
    box(DEPTH - 0.25, low - TABLE_Y, 2 * HALF - 0.25, cx + 0.06, (TABLE_Y + low) / 2, 0); // plinth, set back
    box(DEPTH, BOARD, 2 * HALF, cx, low + BOARD / 2, 0); // bottom
    box(DEPTH, TOP - low, BOARD, cx, (low + TOP) / 2, HALF - BOARD / 2); // sides
    box(DEPTH, TOP - low, BOARD, cx, (low + TOP) / 2, -HALF + BOARD / 2);
    box(DEPTH + 0.12, BOARD, 2 * HALF + 0.24, cx - 0.03, TOP + BOARD / 2, 0); // top and its moulding
    box(DEPTH + 0.3, 0.16, 2 * HALF + 0.56, cx - 0.06, TOP + BOARD + 0.08, 0);
    box(DEPTH + 0.06, BOARD, 2 * HALF - 0.1, cx - 0.03, COUNTER - BOARD / 2, 0); // the counter
    box(DEPTH - 0.1, BOARD, HALF - BOARD - 0.13, cx + 0.05, SHELF - BOARD / 2, -(HALF - BOARD + 0.13) / 2 - 0.065); // the trophy shelf
    box(DEPTH - 0.1, TOP - COUNTER, 0.2, cx + 0.05, (COUNTER + TOP) / 2, 0); // the divider
    const back = new THREE.BoxGeometry(0.06, TOP - low, inner).translate(BACK + 0.03, (low + TOP) / 2, 0);
    boxUV(back, 0.22);
    this.group.add(mesh(back, cloth));
    // two drawers under the counter, with brass knobs
    const brass = new THREE.MeshStandardMaterial({ color: 0xc9a04e, metalness: 1, roughness: 0.3 });
    const knobs = [];
    for (const z of [-HALF / 2 + 0.05, HALF / 2 - 0.05]) {
      box(0.12, COUNTER - BOARD - low - BOARD - 0.12, HALF - BOARD - 0.16, FX + 0.02, (low + BOARD + COUNTER - BOARD) / 2, z);
      knobs.push(new THREE.SphereGeometry(0.11, 16, 12).translate(FX - 0.08, (low + BOARD + COUNTER - BOARD) / 2, z));
    }
    this.group.add(mesh(mergeGeometries(boards), wood), mesh(mergeGeometries(knobs), brass));
    // the trophies: a cup for every strength beaten (gold), an outline for the others; the brass plate says which
    this.cupMat = gold();
    this.ghostMat = new THREE.MeshStandardMaterial({ color: 0xf2ead8, transparent: true, opacity: 0.09, depthWrite: false, roughness: 0.2, metalness: 0.2 });
    const plinthMat = new THREE.MeshStandardMaterial({ color: 0x17130f, roughness: 0.35, envMapIntensity: 0.6 });
    const shelves = new THREE.Group();
    this.cups = { classic: [], c960: [] };
    const n = LEVEL_ELO.length - 1, z0 = -HALF + BOARD + 0.4, step = (HALF - BOARD - 0.13 - 0.8) / (n - 1);
    const baseGeo = new RoundedBoxGeometry(0.38, 0.2, 0.38, 2, 0.03), bases = []; // the plinths: one mesh, one draw
    for (const [kind, y] of [['classic', SHELF], ['c960', COUNTER]]) {
      for (let i = 0; i < n; i++) {
        const s = 0.6 + i * 0.036, g = new THREE.Group();
        g.position.set(FX + DEPTH * 0.55, y, z0 + i * step);
        bases.push(baseGeo.clone().translate(g.position.x, y + 0.1, g.position.z));
        const c1 = cup(this.cupMat);
        c1.scale.setScalar(s);
        c1.position.y = 0.2;
        const tag = plate(160, 72, 0.34);
        tag.position.set(-0.212, 0.1, 0);
        tag.rotation.y = -Math.PI / 2;
        g.add(c1, tag);
        shelves.add(g);
        this.cups[kind].push({ cup: c1, tag, elo: null });
      }
      const label = plate(512, 64, 1.6);
      label.position.set(y === COUNTER ? FX - 0.08 : FX + 0.09, y - BOARD / 2, -(HALF - BOARD + 0.13) / 2 - 0.065); // on the board's front edge
      label.rotation.y = -Math.PI / 2;
      shelves.add(label);
      this.cups[kind].label = label;
    }
    shelves.add(mesh(mergeGeometries(bases), plinthMat));
    // framed at the front edge, where the labels are (the back wall is further and smaller)
    this.trophies = this.thing('trophies', shelves, false, () => this.wallPose(new THREE.Vector3(FX, (COUNTER - 0.25 + SHELF + 1.2) / 2, -(HALF - BOARD + 0.13) / 2 - 0.065), HALF - BOARD + 0.6, SHELF + 1.2 - COUNTER + 0.65));
    // the newest certificate in a gilt frame
    const frame = new THREE.Group(), fw = 2.6, fh = 2.05, bar = 0.2, fz = 1.95, fy = 5.6;
    frame.position.set(BACK - 0.02, fy, fz);
    const gilt = new THREE.MeshPhysicalMaterial({ color: 0xd3a54a, metalness: 1, roughness: 0.32, clearcoat: 0.3, envMapIntensity: 1 });
    for (const [w, h, y, z] of [[fw + bar, bar, fh / 2, 0], [fw + bar, bar, -fh / 2, 0], [bar, fh - bar, 0, fw / 2], [bar, fh - bar, 0, -fw / 2]]) {
      frame.add(mesh(new RoundedBoxGeometry(0.14, h, w, 2, 0.04), gilt, -0.07, y, z));
    }
    frame.add(mesh(new THREE.BoxGeometry(0.02, fh - bar, fw - bar), new THREE.MeshStandardMaterial({ color: 0xe9dfc8, roughness: 0.9 }), -0.01, 0, 0));
    const cert = face(400, fw - bar - 0.36);
    cert.position.set(-0.025, 0, 0);
    cert.rotation.y = -Math.PI / 2;
    frame.add(cert);
    this.certFrame = this.thing('cert', frame, false, () => this.wallPose(new THREE.Vector3(BACK, fy, fz), fw + 0.6, fh + 0.6));
    this.certFrame.face = cert;
    // the calendar on its nail, and a note beside it for the games of the day picked
    const cal = new THREE.Group(), cz = 4.62, cy = 4.95;
    cal.position.set(BACK - 0.012, cy, cz);
    const sheet = mesh(new THREE.BoxGeometry(0.012, 2.48, 2.02), new THREE.MeshStandardMaterial({ color: 0xf6f0e2, roughness: 0.9 }), 0, 0, 0);
    const nail = mesh(new THREE.SphereGeometry(0.05, 12, 8), new THREE.MeshStandardMaterial({ color: 0x8c8c8c, metalness: 1, roughness: 0.35 }), -0.03, 1.32, 0);
    const calFace = face(640, 2.0);
    calFace.position.set(-0.012, 0, 0);
    calFace.rotation.y = -Math.PI / 2;
    cal.add(sheet, nail, calFace);
    // with a day picked, its note hangs under the calendar and the camera steps back to show both
    this.calendar = this.thing('calendar', cal, false, () => (this.o?.dayPicked() ? this.wallPose(new THREE.Vector3(BACK, cy - 0.35, cz), 3.2, 3.9) : this.wallPose(new THREE.Vector3(BACK, cy, cz), 3.2, 3.0)));
    this.calendar.face = calFace;
    this.calendar.hits = [sheet];
    // the balance on the counter: white's king in the left pan, black's in the right, the beam towards the better
    const bal = new THREE.Group(), bz = 2.35;
    bal.position.set(FX + DEPTH * 0.5, COUNTER, bz);
    bal.rotation.y = -Math.PI / 2;
    const steel = new THREE.MeshStandardMaterial({ color: 0xb9925a, metalness: 1, roughness: 0.28, envMapIntensity: 1 });
    bal.add(mesh(new THREE.CylinderGeometry(0.36, 0.46, 0.14, 40), plinthMat, 0, 0.07, 0), mesh(new THREE.CylinderGeometry(0.045, 0.06, 1.9, 16), steel, 0, 1.04, 0),
      mesh(new THREE.SphereGeometry(0.09, 16, 12), steel, 0, 2.0, 0));
    this.beam = new THREE.Group();
    this.beam.position.y = 1.95;
    this.beam.add(mesh(new THREE.BoxGeometry(2.1, 0.05, 0.06), steel, 0, 0, 0));
    this.pans = [-1, 1].map((k) => {
      const hang = new THREE.Group();
      hang.position.x = k * 1.0;
      // three cords from the hook down to the pan's rim
      for (const a of [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3]) {
        const rim = new THREE.Vector3(Math.cos(a) * 0.278, -0.89, Math.sin(a) * 0.278);
        const ch = mesh(new THREE.CylinderGeometry(0.008, 0.008, rim.length(), 5), steel, rim.x / 2, rim.y / 2, rim.z / 2);
        ch.quaternion.setFromUnitVectors(UP, rim.clone().normalize());
        hang.add(ch);
      }
      hang.add(mesh(new THREE.SphereGeometry(0.3, 32, 12, 0, Math.PI * 2, Math.PI * 0.62, Math.PI * 0.38), steel, 0, -0.78, 0));
      hang.children.at(-1).material = steel.clone();
      hang.children.at(-1).material.side = THREE.DoubleSide;
      this.beam.add(hang);
      return hang;
    });
    bal.add(this.beam);
    this.balance = this.thing('balance', bal, false, () => {
      const c = new THREE.Vector3(FX + DEPTH * 0.5, COUNTER + 1.2, bz), d = 4.6;
      return { pos: c.clone().add(new THREE.Vector3(-d * 0.92, d * 0.22, -d * 0.3)), target: c, up: UP };
    });
    this.balance.hides = ['calendar', 'cert']; // seen from the side, its pans would be behind their paper
  }

  buildDesk() {
    // a leather blotter in front of the chair
    const blot = mesh(new RoundedBoxGeometry(3.6, 0.03, 5.6, 2, 0.012), new THREE.MeshStandardMaterial({ color: 0x1f3326, roughness: 0.7, envMapIntensity: 0.4 }), SPOT.x + 0.15, TABLE_Y + 0.015, 0);
    blot.receiveShadow = true;
    this.group.add(blot);
    const paperMat = new THREE.MeshStandardMaterial({ color: 0xf5efe0, roughness: 0.92 });
    // the booklets: closed where they lie, open in front of the chair (their pages are HTML, mounted there)
    const booklet = (key, spec, pos, turn, px) => {
      const b = new Book(this.stage, spec);
      if (b.tail) { b.root.remove(b.tail); b.tail = null; } // no ribbon
      const root = new THREE.Group();
      root.position.copy(pos);
      root.quaternion.copy(Q_DESK).multiply(new THREE.Quaternion().setFromAxisAngle(UP, turn));
      root.add(b.root);
      const t = this.thing(key, root, true, () => this.deskPose(2 * b.W, b.L));
      Object.assign(t, { book: b, px });
      return t;
    };
    this.passport = booklet('passport', { height: 1.75, thick: 0.1, color: 0x4a0f0d, glyph: 'K', aspect: 620 / 780 }, new THREE.Vector3(17.0, TABLE_Y, -5.15), 0.1, [1240, 780]);
    this.notebook = booklet('openings', { height: 2.3, thick: 0.16, color: 0x163259, glyph: 'N', aspect: 600 / 800 }, new THREE.Vector3(15.1, TABLE_Y, 3.35), -0.12, [1200, 800]);
    this.folder = booklet('certs', { height: 2.5, thick: 0.12, color: 0x1f2c20, glyph: 'Q', aspect: 840 / 900 }, new THREE.Vector3(14.45, TABLE_Y, -5.6), -0.05, [1680, 900]);
    // the cross table on a clipboard
    const clip = new THREE.Group();
    clip.position.set(16.75, TABLE_Y, -1.55);
    clip.quaternion.copy(Q_DESK).multiply(new THREE.Quaternion().setFromAxisAngle(UP, 0.04));
    const cw = 3.5, ch = 2.62;
    clip.add(mesh(new RoundedBoxGeometry(cw, 0.07, ch, 2, 0.03), this.stage.propMat, 0, 0.035, 0));
    const metal = new THREE.MeshStandardMaterial({ color: 0xc8c8cc, metalness: 1, roughness: 0.25 });
    clip.add(mesh(new RoundedBoxGeometry(1.2, 0.09, 0.34, 2, 0.04), metal, 0, 0.115, -ch / 2 + 0.24), mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.3, 12).rotateZ(Math.PI / 2), metal, 0, 0.12, -ch / 2 + 0.07));
    clip.add(mesh(new THREE.BoxGeometry(cw - 0.22, 0.008, ch - 0.26), paperMat, 0, 0.074, 0.06));
    const crossFace = face(1160, cw - 0.22);
    crossFace.position.set(0, 0.08, 0.06);
    crossFace.rotation.x = -Math.PI / 2;
    clip.add(crossFace);
    this.cross = this.thing('cross', clip, true, () => this.deskPose(cw, ch));
    this.cross.face = crossFace;
    // the report card
    const rep = new THREE.Group();
    rep.position.set(16.55, TABLE_Y, 1.55);
    rep.quaternion.copy(Q_DESK).multiply(new THREE.Quaternion().setFromAxisAngle(UP, -0.07));
    const rw = 1.92, rh = 2.7;
    rep.add(mesh(new THREE.BoxGeometry(rw, 0.012, rh), paperMat, 0, 0.006, 0));
    const repFace = face(640, rw);
    repFace.position.set(0, 0.014, 0);
    repFace.rotation.x = -Math.PI / 2;
    rep.add(repFace);
    this.report = this.thing('report', rep, true, () => this.deskPose(rw, rh));
    this.report.face = repFace;
    // a pencil, and the lamp at the back of the desk
    const pencil = mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.5, 6).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x2b4a7a, roughness: 0.5 }), 15.6, TABLE_Y + 0.035, 0.1);
    pencil.rotation.y = 0.5;
    this.group.add(pencil);
    const lamp = new THREE.Group();
    lamp.position.set(17.2, TABLE_Y, 5.2);
    const brass = new THREE.MeshStandardMaterial({ color: 0xc69b4c, metalness: 1, roughness: 0.25, envMapIntensity: 1 });
    const glass = new THREE.MeshPhysicalMaterial({ color: 0x0e5a34, roughness: 0.18, clearcoat: 1, metalness: 0.1, side: THREE.DoubleSide, emissive: 0x0b3a20, emissiveIntensity: 0.35 });
    lamp.add(mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.16, 40), brass, 0, 0.08, 0), mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.1, 12), brass, 0, 1.2, 0));
    const shade = mesh(new THREE.CylinderGeometry(0.6, 0.6, 1.7, 40, 1, true, 0, Math.PI).rotateZ(Math.PI / 2), glass, -0.25, 2.25, 0);
    shade.rotation.y = Math.PI / 2;
    shade.scale.set(1, 1, 0.55);
    lamp.add(shade, mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 8), brass, 0, 2.2, 0));
    this.bulb = new THREE.PointLight(0xffd59a, 0, 9, 1.4);
    this.bulb.position.set(-0.25, 2.0, 0);
    lamp.add(this.bulb);
    this.group.add(lamp);
  }

  // ---------- the contents ----------
  // o: ui.statsThings(): renderers of the HTML on the things, and the data the trophies and the balance show
  set(o) {
    this.o = o;
    for (const [kind, list] of Object.entries(this.cups)) {
      list.forEach((c, i) => {
        const b = o.trophies[kind][i + 1], won = b.white || b.black;
        c.cup.traverse((m) => { if (m.isMesh) { m.material = won ? this.cupMat : this.ghostMat; m.castShadow = won; } });
        const key = `${o.elo[i + 1]}${+b.white}${+b.black}`;
        if (c.key !== key) {
          c.key = key;
          engrave(c.tag, [[String(o.elo[i + 1]), 30], [won ? '★'.repeat(+b.white + +b.black) + '☆'.repeat(2 - b.white - b.black) : '', 22, 400]]);
        }
      });
      if (list.text !== o.shelf[kind]) { list.text = o.shelf[kind]; engrave(list.label, [[o.shelf[kind].toUpperCase(), 34]]); }
    }
    for (const t of [this.passport, this.notebook, this.folder]) {
      if (t.titled !== o.titles[t.key]) { t.titled = o.titles[t.key]; t.book.setTitle(o.titles[t.key]); }
    }
    const a = Math.max(-0.28, Math.min(0.28, -o.balance.lean * 0.8));
    this.beam.rotation.z = a;
    for (const p of this.pans) p.rotation.z = -a;
    this.shade();
    this.refresh();
  }

  // the HTML again (a month turned, a day picked, a game analysed)
  refresh() {
    const o = this.o;
    if (!o) return;
    for (const t of [this.certFrame, this.calendar, this.cross, this.report]) t.face.element.replaceChildren(o[t.key]());
    if (this.held?.spread) this.held.spread.element.replaceChildren(o[this.held.key]());
  }

  // the kings in the pans, in the set on the board
  dress() {
    const st = this.stage, shape = st.shape();
    for (const [i, p] of this.pans.entries()) {
      p.userData.king?.removeFromParent();
      const k = mesh(shape.geometries[KING], i ? st.mats.black : st.mats.white, 0, -0.98, 0);
      k.scale.setScalar(0.42);
      p.add(k);
      p.userData.king = k;
    }
    this.shade();
  }

  // ---------- showing ----------
  show(on) {
    const sm = this.stage.renderer.shadowMap;
    sm.autoUpdate = !on; // in the study the shadows are drawn again only when something moves (shade)
    sm.needsUpdate = true;
    this.group.visible = on;
    this.sun.visible = on;
    this.sun.intensity = on ? 120 : 0;
    this.bulb.intensity = on ? 9 : 0;
    if (on) this.dress(); else { this.fade(false); this.restore(); }
    this.stage.invalidate();
  }
  shade() { this.stage.renderer.shadowMap.needsUpdate = true; }
  // the paper appears once the camera is there, and goes before it leaves
  fade(on) { this.css.domElement.classList.toggle('on', on); }
  fly(pose, dur) { return fly(this.stage, pose, dur); }

  frame(dt) {
    if (!this.group.visible) return;
    for (const t of Object.values(this.things)) {
      if (t === this.held) continue;
      const goal = t === this.hovered ? 1 : 0;
      if (Math.abs(t.lift - goal) < 1e-3) continue;
      t.lift += (goal - t.lift) * Math.min(1, dt * 14);
      if (Math.abs(t.lift - goal) < 1e-3) t.lift = goal;
      t.root.position.copy(t.home.pos);
      if (t.desk) t.root.position.y += t.lift * 0.12; else t.root.position.x -= t.lift * 0.06;
      this.shade();
      this.stage.invalidate();
    }
  }

  // ---------- the camera ----------
  overview() { return { pos: new THREE.Vector3(1.2, 12.3, 0), target: new THREE.Vector3(16.0, 3.0, 0), up: UP }; }

  // how far away a w × h thing fills the screen, the bar below left free
  distance(w, h) {
    const cam = this.stage.camera, H = this.stage.canvas.clientHeight || innerHeight, tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    return Math.max(h / (2 * tan * ((H - 130) / H)), w / (2 * tan * cam.aspect * 0.94));
  }
  shift(d) { const H = this.stage.canvas.clientHeight || innerHeight; return (2 * d * Math.tan(THREE.MathUtils.degToRad(this.stage.camera.fov / 2)) * 44) / H; }
  deskPose(w, h) {
    const d = this.distance(w, h), top = SPOT.clone().setY(TABLE_Y + 0.3), s = this.shift(d);
    return { pos: top.clone().add(new THREE.Vector3(-s, d, 0)), target: top.clone().add(new THREE.Vector3(-s, 0, 0)), up: AWAY };
  }
  wallPose(c, w, h) {
    const d = this.distance(w, h), s = this.shift(d), cam = this.stage.camera;
    const half = d * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.aspect, z = half < HALF ? THREE.MathUtils.clamp(c.z, half - HALF, HALF - half) : 0; // never past the cabinet's sides
    return { pos: new THREE.Vector3(c.x - d, c.y - s, z), target: new THREE.Vector3(c.x, c.y - s, z), up: UP };
  }

  // ---------- looking closer ----------
  // The thing in hand k times nearer (the mouse wheel, the close-up), the view moved by `off` on the plane its pose
  // looks at, never past what the pose itself shows.
  get zoomed() { return this.zoom.k > 1; }
  frameOf(base) {
    const dir = base.target.clone().sub(base.pos), d = dir.length();
    dir.normalize();
    const right = new THREE.Vector3().crossVectors(dir, base.up).normalize(), up = new THREE.Vector3().crossVectors(right, dir);
    return { dir, d, right, up, tan: Math.tan(THREE.MathUtils.degToRad(this.stage.camera.fov / 2)) };
  }
  zoomPose() {
    const base = this.held.pose(), { k, off } = this.zoom;
    if (k === 1) return base;
    const target = base.target.clone().add(off);
    return { pos: target.clone().sub(base.target.clone().sub(base.pos).divideScalar(k)), target, up: base.up };
  }
  clampZoom(base) {
    const z = this.zoom;
    if (z.k <= 1) { z.k = 1; z.off.set(0, 0, 0); return; }
    const f = this.frameOf(base), hy = f.d * f.tan * (1 - 1 / z.k), hx = hy * this.stage.camera.aspect;
    const a = THREE.MathUtils.clamp(z.off.dot(f.right), -hx, hx), b = THREE.MathUtils.clamp(z.off.dot(f.up), -hy, hy);
    z.off.copy(f.right).multiplyScalar(a).addScaledVector(f.up, b);
  }
  // to k (1 to 4), the point under the pointer (x, y) staying where it is; without a pointer, the middle. Nearly back
  // out it snaps to 1, but only on the way out: a touchpad zooms in by many small steps.
  zoomTo(k, x, y) {
    if (!this.held) return null;
    const base = this.held.pose(), z = this.zoom, T = base.target.clone().add(z.off);
    let k1 = THREE.MathUtils.clamp(k, 1, 4);
    if (k1 < z.k && k1 < 1.03) k1 = 1;
    let P = T;
    if (x != null) {
      const ray = new THREE.Raycaster();
      ray.setFromCamera(this.stage.ndc(x, y), this.stage.camera);
      P = ray.ray.intersectPlane(new THREE.Plane().setFromNormalAndCoplanarPoint(this.frameOf(base).dir, base.target), new THREE.Vector3()) ?? T;
    }
    z.off.copy(P).sub(P.clone().sub(T).multiplyScalar(z.k / k1)).sub(base.target);
    z.k = k1;
    this.clampZoom(base);
    return this.fly(this.zoomPose(), 260);
  }
  // dragged by (dx, dy) screen pixels: the paper follows the pointer
  pan(dx, dy) {
    if (!this.held || !this.zoomed) return;
    const base = this.held.pose(), f = this.frameOf(base), H = this.stage.canvas.clientHeight || innerHeight;
    const s = (2 * (f.d / this.zoom.k) * f.tan) / H;
    this.zoom.off.addScaledVector(f.right, -dx * s).addScaledVector(f.up, dy * s);
    this.clampZoom(base);
    this.fly(this.zoomPose(), 1);
  }
  unzoom() { this.zoom.k = 1; this.zoom.off.set(0, 0, 0); }

  // ---------- things in hand ----------
  // the thing under the pointer: the nearest of the boxes around them (their triangles, some 60000 in the cups alone,
  // would be tested at every move of the mouse)
  thingAt(x, y) {
    if (!this.group.visible) return null;
    const ray = new THREE.Raycaster(), box = new THREE.Box3(), p = new THREE.Vector3();
    ray.setFromCamera(this.stage.ndc(x, y), this.stage.camera);
    let best = null, near = Infinity;
    for (const t of Object.values(this.things)) {
      box.makeEmpty();
      for (const m of t.hits) box.expandByObject(m);
      if (!ray.ray.intersectBox(box, p)) continue;
      const d = p.distanceTo(ray.ray.origin);
      if (d < near) { near = d; best = t; }
    }
    return best;
  }

  hover(t) {
    if (t === this.hovered) return;
    this.hovered = t;
    this.stage.invalidate();
  }

  // HTML lies over the picture: while a thing is in hand, the paper that could cover it fades (on the desk: all the other paper)
  away(t, on) {
    const keys = t.desk ? Object.values(this.things).filter((o) => o.desk && o !== t && o.face).map((o) => o.key) : (t.hides ?? []);
    for (const k of keys) this.things[k].face.element.classList.toggle('away', on);
  }

  // A thing from the desk to the place in front of the chair (a booklet opens there), or the camera to one on the wall.
  async take(key) {
    const t = this.things[key];
    this.unzoom();
    this.hovered = null;
    this.held = t;
    this.away(t, true);
    if (!t.desk) {
      await fly(this.stage, t.pose(), 1100);
      t.face?.element.classList.add('live');
      return;
    }
    const r = t.root, p0 = r.position.clone(), q0 = r.quaternion.clone(), p1 = SPOT.clone().setY(TABLE_Y + 0.04);
    const q1 = Q_DESK.clone();
    fly(this.stage, t.pose(), 1300);
    await this.stage.tween(1100, (k) => {
      const m = ease(k);
      r.position.lerpVectors(p0, p1, m);
      r.position.y += Math.sin(Math.PI * m) * 0.9;
      r.quaternion.slerpQuaternions(q0, q1, m);
      this.shade();
    });
    if (t.book) {
      await this.stage.tween(800, (k) => { t.book.setAngle(-Math.PI * (1 - ease(k))); this.shade(); });
      const [w] = t.px, o = face(w, 2 * (t.book.Wp + t.book.g) - 0.02);
      o.position.set(0, t.book.h0 + 0.004, 0);
      o.rotation.x = -Math.PI / 2;
      o.element.classList.add('spread');
      o.element.replaceChildren(this.o[key]());
      t.book.root.add(o);
      t.spread = o;
      this.stage.invalidate();
      requestAnimationFrame(() => requestAnimationFrame(() => o.element.classList.add('live', 'open')));
    } else t.face.element.classList.add('live');
  }

  // back where it lay (closed), the camera to the whole study
  async putBack() {
    const t = this.held;
    if (!t) return;
    this.unzoom();
    t.face?.element.classList.remove('live');
    this.away(t, false);
    if (!t.desk) { this.held = null; await fly(this.stage, this.overview(), 1100); return; }
    if (t.spread) {
      t.spread.element.classList.remove('open', 'live');
      await new Promise((res) => setTimeout(res, 200));
      t.spread.removeFromParent();
      t.spread = null;
      await this.stage.tween(650, (k) => { t.book.setAngle(-Math.PI * ease(k)); this.shade(); });
    }
    const r = t.root, p0 = r.position.clone(), q0 = r.quaternion.clone();
    fly(this.stage, this.overview(), 1300);
    await this.stage.tween(1000, (k) => {
      const m = ease(k);
      r.position.lerpVectors(p0, t.home.pos, m);
      r.position.y += Math.sin(Math.PI * m) * 0.7;
      r.quaternion.slerpQuaternions(q0, t.home.quat, m);
      this.shade();
    });
    t.lift = 0;
    this.held = null;
  }

  // everything back in its place at once (leaving the study)
  restore() {
    this.unzoom();
    const t = this.held;
    this.held = null;
    this.hovered = null;
    if (!t) return;
    t.face?.element.classList.remove('live');
    this.away(t, false);
    t.spread?.removeFromParent();
    t.spread = null;
    t.book?.setAngle(-Math.PI);
    t.root.position.copy(t.home.pos);
    t.root.quaternion.copy(t.home.quat);
    t.lift = 0;
    this.shade();
  }
}
