// Props beside the board, placed like at a tournament: the chess clock on the right and the
// score sheet on its clipboard lying flat on the left, both parallel to the board at its middle.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TABLE_Y } from './stage.js';
import { drawPaper, PAPER_RATIO, pageOfPly, pageCount, ROWS } from '../paper.js';

const lacquer = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.2, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05 });
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function texCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return { c, ctx: c.getContext('2d'), tex };
}

export function formatTime(ms) {
  ms = Math.max(0, ms);
  if (ms < 20000) return (Math.floor(ms / 100) / 10).toFixed(1);
  const s = Math.ceil(ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}` : `${m}:${String(sec).padStart(2, '0')}`;
}

export class ChessClock {
  constructor(stage) {
    this.stage = stage;
    const g = this.group = new THREE.Group();
    // double-faced A-frame lying parallel to the board's front edge: white reads the face towards +z,
    // black the one towards -z. White's half and button are at -x (white's left), black's at +x (black's left).
    const L = 2.3, B = 0.55, T = 0.17, H = 0.62, bevel = 0.04;
    const shape = new THREE.Shape([new THREE.Vector2(-B, 0), new THREE.Vector2(B, 0), new THREE.Vector2(T, H), new THREE.Vector2(-T, H)]);
    const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: L, bevelEnabled: true, bevelThickness: 0.05, bevelSize: bevel, bevelSegments: 4 });
    bodyGeo.rotateY(-Math.PI / 2); // profile x → z, extrusion → x
    bodyGeo.translate(L / 2, bevel, 0);
    const body = new THREE.Mesh(bodyGeo, stage.propMat); // takes the board design's finish
    body.castShadow = true;
    g.add(body);
    const tilt = Math.atan2(B - T, H), n = new THREE.Vector3(0, Math.sin(tilt), Math.cos(tilt));
    const centre = new THREE.Vector3(0, H / 2 + bevel, (B + T) / 2).addScaledVector(n, bevel + 0.004);
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0.03, transparent: true, opacity: 0.2, clearcoat: 1 });
    this.faces = [0, 1].map((i) => {
      const d = texCanvas(1024, 256);
      const disp = new THREE.Mesh(new THREE.PlaneGeometry(1.96, 0.49), new THREE.MeshBasicMaterial({ map: d.tex, toneMapped: false }));
      disp.position.copy(centre);
      disp.rotation.x = -tilt;
      const glass = new THREE.Mesh(disp.geometry, glassMat);
      glass.position.copy(centre).addScaledVector(n, 0.006);
      glass.rotation.x = -tilt;
      const face = new THREE.Group();
      face.add(disp, glass);
      face.rotation.y = i * Math.PI;
      g.add(face);
      return d;
    });
    const capGeo = new RoundedBoxGeometry(0.62, 0.1, 0.3, 3, 0.04);
    this.buttons = [lacquer(0xece8e0), lacquer(0x161618)].map((mat, i) => {
      const b = new THREE.Mesh(capGeo, mat);
      b.castShadow = true;
      b.position.set(i === 0 ? -0.62 : 0.62, H + 2 * bevel + 0.04, 0);
      g.add(b);
      return b;
    });
    this.top = H + 2 * bevel;
    const shadow = stage.blobShadow(2.9, 1.5);
    shadow.position.y = 0.003;
    g.add(shadow);
    g.position.set(7.7, TABLE_Y, 0);
    stage.scene.add(g);
    this.state = '';
  }

  set visible(v) { this.group.visible = v; this.stage.invalidate(); }

  // times: [whiteMs, blackMs]; active: 0 white, 8 black, -1 stopped
  update(times, active) {
    const key = formatTime(times[0]) + '|' + formatTime(times[1]) + '|' + active;
    if (key === this.state) return;
    const pressed = active === 0 ? 1 : active === 8 ? 0 : -1; // whoever just moved has their button down
    this.buttons.forEach((b, i) => { b.position.y = this.top + (i === pressed ? -0.01 : 0.04); });
    this.state = key;
    // each face shows its reader's own time on the left half
    this.faces.forEach(({ ctx, c, tex }, f) => {
      const w = c.width, h = c.height;
      ctx.fillStyle = '#040405';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#17171a';
      ctx.fillRect(w / 2 - 1, 34, 2, h - 68);
      (f === 0 ? [[0, 0], [8, 1]] : [[8, 1], [0, 0]]).forEach(([color, ti], i) => {
        const cx = w / 4 + (i * w) / 2, ms = times[ti], on = active === color, low = ms < 20000;
        ctx.beginPath(); ctx.arc(cx - 168, h / 2, 13, 0, Math.PI * 2);
        ctx.fillStyle = color === 0 ? '#ece8e0' : '#040405'; ctx.fill();
        ctx.lineWidth = 3; ctx.strokeStyle = '#6d6a64'; ctx.stroke();
        ctx.font = '300 118px Jost, "Segoe UI", sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.shadowColor = on ? (low ? '#ff3b2e' : 'rgba(255,240,215,0.8)') : 'transparent';
        ctx.shadowBlur = on ? 24 : 0;
        ctx.fillStyle = on ? (low ? '#ff6a5a' : '#f6f1e8') : (ms <= 0 ? '#a33' : '#55534f');
        ctx.fillText(formatTime(ms), cx + 22, h / 2 + 6);
        ctx.shadowBlur = 0;
      });
      tex.needsUpdate = true;
    });
    this.stage.invalidate();
  }
}

const PAPER_W = 2.4, PAPER_H = PAPER_W * PAPER_RATIO, TEX_W = 1200;
const TURNED = Math.PI + 0.045; // a turned page lies over the clip, sloping down to just above the table
const SHEET = 0.0016; // paper thickness in the stack
// everything one page of the sheet shows: it is redrawn only when this changes
const pageKey = (d, i) => {
  const a = i * ROWS * 2, b = a + ROWS * 2;
  return JSON.stringify([i, d.white, d.black, d.date, d.info, d.sans.slice(a, b), d.current >= a && d.current < b ? d.current : -1, pageCount(d.sans.length), d.result, d.stamp]);
};

// A clipboard with a stack of score-sheet pages. A full page is turned over the clip like on a real
// clipboard; reading mode (camera above it) turns pages back and forth.
export class ScoreSheet {
  constructor(stage) {
    this.stage = stage;
    const g = this.group = new THREE.Group();
    const board = this.clipboard = new THREE.Mesh(new RoundedBoxGeometry(PAPER_W + 0.14, 0.06, PAPER_H + 0.42, 2, 0.025), stage.propMat);
    board.position.set(0, 0.03, -0.09);
    board.castShadow = board.receiveShadow = true;
    const metal = new THREE.MeshStandardMaterial({ color: 0xcfccc6, metalness: 1, roughness: 0.25 });
    const clip = new THREE.Mesh(new RoundedBoxGeometry(0.95, 0.07, 0.3, 2, 0.03), metal);
    clip.position.set(0, 0.09, -PAPER_H / 2 - 0.12);
    clip.castShadow = true;
    // pen held under the clip
    const pen = new THREE.Group();
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.75, 20), lacquer(0x0b0b0c));
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.15, 20), metal);
    tip.position.y = -0.95;
    pen.add(barrel, tip);
    pen.rotation.z = Math.PI / 2;
    pen.position.set(0.1, 0.12, -PAPER_H / 2 - 0.02);
    barrel.castShadow = true;
    // pages turn about their top edge, just under the clip
    this.hinge = new THREE.Group();
    this.hinge.position.set(0, 0.062, 0.02 - PAPER_H / 2);
    g.add(board, this.hinge, clip, pen);
    const shadow = stage.blobShadow(PAPER_W + 0.8, PAPER_H + 1);
    shadow.position.y = 0.003;
    g.add(shadow);
    g.position.set(-7.65, TABLE_Y, 0); // clear of the second column of captured pieces
    stage.scene.add(g);

    const paperMat = (extra) => new THREE.MeshStandardMaterial({ color: 0xf2ede3, roughness: 0.9, metalness: 0, envMapIntensity: 0.55, ...extra });
    this.blankMat = paperMat();
    this.backMat = paperMat({ color: 0xe6e0d3, side: THREE.BackSide });
    // only the open page, the one under it and the last turned one ever show print: three textures go round
    this.pool = [0, 1, 2].map(() => {
      const t = texCanvas(TEX_W, Math.round(TEX_W * PAPER_RATIO));
      return { ...t, mat: paperMat({ color: 0xffffff, map: t.tex }), page: -1, drawn: '' };
    });
    this.pages = [];
    this.shown = 0; // index of the open page; the ones before it are turned over
    this.goal = 0;
    this.gen = 0; // bumped to stop a page turn in progress
    this.reading = false;
    this.data = null;
  }

  set visible(v) { this.group.visible = v; this.stage.invalidate(); }

  get hitTargets() { return [this.clipboard, ...this.pages.flatMap((p) => [p.front, p.back])]; }

  // Turn the sheet so its writing faces the player whose seat the camera is at.
  face(color, animate = true) {
    const target = color === 8 ? Math.PI : 0;
    const from = this.group.rotation.y;
    if (!animate) { this.group.rotation.y = target; this.stage.invalidate(); return; }
    this.stage.tween(900, (t) => { this.group.rotation.y = from + (target - from) * easeInOut(t); });
  }

  addPage() {
    const geo = new THREE.PlaneGeometry(PAPER_W, PAPER_H, 1, 40).rotateX(-Math.PI / 2).translate(0, 0, PAPER_H / 2);
    const pos = geo.attributes.position;
    const p = { geo, s: Float32Array.from({ length: pos.count }, (_, i) => pos.getZ(i)), angle: 0, index: this.pages.length };
    p.front = new THREE.Mesh(geo, this.blankMat);
    p.back = new THREE.Mesh(geo, this.backMat);
    p.front.castShadow = true;
    p.front.receiveShadow = p.back.receiveShadow = true;
    this.hinge.add(p.front, p.back);
    this.pages.push(p);
  }

  // Bend a page around the hinge: it wraps round a small cylinder there, then runs on in a gentle arc
  // whose free end trails behind while it moves (p.dir ±1), like paper in the air. angle 0 lies flat,
  // TURNED lies over the clip; mid-turn the curl is wider.
  bend(p) {
    const n = this.pages.length, th = p.angle, pos = p.geo.attributes.position, lift = Math.sin(Math.min(th, Math.PI));
    const base = (n - 1 - p.index) * SHEET;
    const r = 0.06 + p.index * SHEET + 0.45 * lift;
    const k = (-0.4 * (p.dir || 0) * lift) / Math.max(0.1, PAPER_H - r * th); // curvature of the trailing arc
    for (let i = 0; i < pos.count; i++) {
      const s = p.s[i], a = Math.min(s / r, th), d = Math.max(0, s - r * th);
      const dz = Math.abs(k) > 1e-4 ? (Math.sin(th + k * d) - Math.sin(th)) / k : d * Math.cos(th);
      const dy = Math.abs(k) > 1e-4 ? (Math.cos(th) - Math.cos(th + k * d)) / k : d * Math.sin(th);
      pos.setY(i, base + r * (1 - Math.cos(a)) + dy);
      pos.setZ(i, r * Math.sin(a) + dz);
    }
    pos.needsUpdate = true;
    p.geo.computeVertexNormals();
    p.geo.computeBoundingSphere();
  }

  // Hand the three printed textures to the pages around the open one and draw what changed.
  assign() {
    const want = [this.shown - 1, this.shown, this.shown + 1].filter((i) => i >= 0 && i < this.pages.length);
    for (const t of this.pool) if (!want.includes(t.page)) t.page = -1;
    for (const p of this.pages) {
      if (!want.includes(p.index)) { p.front.material = this.blankMat; continue; }
      let t = this.pool.find((x) => x.page === p.index);
      if (!t) { t = this.pool.find((x) => x.page < 0); t.page = p.index; t.drawn = ''; }
      p.front.material = t.mat;
      const key = this.data && pageKey(this.data, p.index);
      if (key && t.drawn !== key) {
        drawPaper(t.ctx, t.c.width, t.c.height, { ...this.data, page: p.index });
        t.tex.needsUpdate = true;
        t.drawn = key;
      }
    }
    this.stage.invalidate();
  }

  // data: { white, black, date, info, sans, current, result, stamp }. Away from reading mode the open page
  // follows the newest (or replayed) move, turning pages over as the game goes on.
  draw(data, animate = true) {
    this.data = data;
    const n = pageCount(data.sans.length);
    if (n !== this.pages.length) {
      while (this.pages.length < n) this.addPage();
      while (this.pages.length > n) { const p = this.pages.pop(); this.hinge.remove(p.front, p.back); p.geo.dispose(); }
      this.settle(Math.min(this.shown, n - 1));
    }
    const focus = data.current >= 0 ? data.current : data.sans.length - 1;
    this.assign();
    if (!this.reading) this.go(pageOfPly(Math.max(0, focus)), animate && this.group.visible);
  }

  // Stop any turn and lay the pages down with `page` open.
  settle(page) {
    this.gen++;
    this.turning = null;
    this.shown = this.goal = page;
    this.pages.forEach((p) => { p.angle = p.index < page ? TURNED : 0; this.bend(p); });
    this.assign();
  }

  // Turn pages one by one until `page` is open (onTurn is called for each). A newer call takes over the goal.
  go(page, animate = true) {
    page = Math.max(0, Math.min(this.pages.length - 1, page));
    if (!animate) return this.settle(page);
    this.goal = page;
    // nothing to turn: starting the loop anyway would finish synchronously and leave `turning` set for good
    if (this.turning || this.shown === page) return;
    const gen = this.gen;
    this.turning = (async () => {
      while (this.shown !== this.goal && this.gen === gen) {
        const d = Math.sign(this.goal - this.shown);
        const p = this.pages[d > 0 ? this.shown : this.shown - 1];
        this.assign();
        this.onTurn?.();
        const from = p.angle, to = d > 0 ? TURNED : 0;
        p.dir = d;
        await this.stage.tween(640, (t) => { if (this.gen === gen) { p.angle = from + (to - from) * easeInOut(t); this.bend(p); } });
        p.dir = 0;
        if (this.gen === gen) this.shown += d;
      }
      if (this.gen === gen) { this.turning = null; this.assign(); }
    })();
  }

  turn(d) { return this.go(this.goal + d); }

  // Camera pose for reading the open page: right above it, tilted a little towards the player.
  readPose(aspect) {
    const fov = THREE.MathUtils.degToRad(this.stage.camera.fov / 2), tilt = 0.2;
    const d = Math.max((PAPER_H / 2 + 0.5) / Math.tan(fov), (PAPER_W / 2 + 0.4) / (Math.tan(fov) * aspect)); // room for the HUD above and below
    const centre = new THREE.Vector3(0, 0.07, 0.02);
    this.group.updateMatrixWorld();
    return {
      pos: this.group.localToWorld(new THREE.Vector3(0, centre.y + d * Math.cos(tilt), centre.z + d * Math.sin(tilt))),
      target: this.group.localToWorld(centre),
    };
  }

  // While reading, what is under the pointer: 'open' (the open page), 'turned' (the pile over the clip),
  // 'clipboard' or null.
  partAt(clientX, clientY) {
    const hit = this.stage.hit(clientX, clientY, this.hitTargets);
    if (!hit) return null;
    const i = this.pages.findIndex((p) => p.front === hit || p.back === hit);
    return i < 0 ? 'clipboard' : i < this.goal ? 'turned' : 'open';
  }
}
