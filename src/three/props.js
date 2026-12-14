// Props beside the board, placed like at a tournament: the chess clock on the right and the
// score sheet on its clipboard lying flat on the left, both parallel to the board at its middle.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TABLE_Y } from './stage.js';
import { drawPaper, inkSpan, PAPER_RATIO, pageOfPly, pageCount, ROWS } from '../paper.js';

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
  return JSON.stringify([i, d.white, d.black, d.date, d.info, d.sans.slice(a, b), d.current >= a && d.current < b ? d.current : -1, d.pages ?? pageCount(d.sans.length), d.result, d.stamp]);
};
// the pen held for writing: tip on the paper, the top leaning back towards the writer's right hand
const PEN_HELD = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0.38, 0.82, 0.45).normalize());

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
    // the pen: its origin is the tip, the barrel runs up from there; at rest it lies under the clip
    const pen = this.pen = new THREE.Group();
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.75, 20), lacquer(0x0b0b0c));
    barrel.position.y = 1.025;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.15, 20), metal);
    tip.rotation.x = Math.PI; // point down
    tip.position.y = 0.075;
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.049, 0.049, 0.06, 20), metal);
    ring.position.y = 1.42;
    const clipBar = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.42, 0.03), metal);
    clipBar.position.set(0, 1.62, 0.055);
    pen.add(barrel, tip, ring, clipBar);
    this.penRest = { pos: new THREE.Vector3(1.125, 0.12, -PAPER_H / 2 - 0.02), quat: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI / 2) };
    pen.position.copy(this.penRest.pos);
    pen.quaternion.copy(this.penRest.quat);
    barrel.castShadow = true;
    this.wgen = 0; // bumped to stop a move being written
    this.pgen = 0; // bumped to take the pen over from a movement in progress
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
  // baseRot: the sheet's own turn on the table (the player's arrangement).
  face(color, animate = true) {
    const from = this.group.rotation.y, to = (this.baseRot || 0) + (color === 8 ? Math.PI : 0);
    const d = Math.atan2(Math.sin(to - from), Math.cos(to - from)); // the short way round
    if (!animate) { this.group.rotation.y = to; this.stage.invalidate(); return; }
    this.stage.tween(900, (t) => { this.group.rotation.y = from + d * easeInOut(t); });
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
  // follows the newest (or replayed) move, turning pages over as the game goes on. A move added to a game in
  // progress is written by the pen; until then the page shows the moves before it.
  draw(data, animate = true) {
    const prev = this.latest, ply = data.sans.length - 1;
    const write = animate && this.group.visible && !!prev && data.current < 0 && prev.current < 0 &&
      ply === prev.sans.length && data.sans.slice(0, -1).join() === prev.sans.join();
    this.latest = data;
    this.wgen++;
    this.data = write ? { ...data, sans: data.sans.slice(0, -1), result: '', stamp: '', pages: pageCount(data.sans.length) } : data;
    const n = pageCount(data.sans.length);
    if (n !== this.pages.length) {
      while (this.pages.length < n) this.addPage();
      while (this.pages.length > n) { const p = this.pages.pop(); this.hinge.remove(p.front, p.back); p.geo.dispose(); }
      this.settle(Math.min(this.shown, n - 1));
    }
    const focus = data.current >= 0 ? data.current : data.sans.length - 1;
    this.assign();
    if (!this.reading) this.go(pageOfPly(Math.max(0, focus)), animate && this.group.visible);
    if (write) this.write(data, ply);
  }

  // The pen comes over from the clip, the move's letters appear under its tip from left to right, then it lifts and,
  // when no move follows for a while, goes back under the clip.
  async write(data, ply) {
    const gen = this.wgen, page = pageOfPly(ply);
    clearTimeout(this.penTimer);
    await this.turning; // a new page is turned over first
    if (gen !== this.wgen) return;
    const t = this.pool.find((x) => x.page === page);
    const finish = () => {
      if (gen !== this.wgen) return;
      // the texture now shows the page with the move: only a result (and its stamp) is left to draw
      if (t?.page === page) t.drawn = pageKey({ ...data, result: '', stamp: '' }, page);
      this.data = data;
      this.assign();
      this.penTimer = setTimeout(() => this.penTo(this.penRest, 600, 0.35), 1600);
    };
    if (!t || this.shown !== page) return finish();
    const { c, ctx, tex } = t, W = c.width, H = c.height;
    // the finished page off screen; the texture takes its new move from it a slice at a time
    const ink = this.ink ??= document.createElement('canvas');
    ink.width = W; ink.height = H;
    const ictx = ink.getContext('2d');
    drawPaper(ictx, W, H, { ...data, result: '', stamp: '', page });
    const sp = inkSpan(ictx, ply, data.sans[ply], W, H);
    t.drawn = ''; // half written: any redraw meanwhile starts over from the moves before
    const X = (px) => -PAPER_W / 2 + (px / W) * PAPER_W, Z = (py) => 0.02 - PAPER_H / 2 + (py / H) * PAPER_H;
    const y = 0.062 + (this.pages.length - 1 - page) * SHEET + 0.004, zMid = sp.y - sp.size * 0.28;
    await this.penTo({ pos: new THREE.Vector3(X(sp.x0), y, Z(zMid)), quat: PEN_HELD }, 320, 0.3);
    if (gen !== this.wgen) return;
    const sx = sp.x0 - sp.size * 0.25, sy = sp.y - sp.size * 0.95, sh = sp.size * 1.45, pen = this.pen, pg = this.pgen;
    // (pages turned while reading can take the texture over: then it just stops)
    await this.stage.tween(Math.min(720, 160 + 75 * sp.letters), (k) => {
      if (gen !== this.wgen || t.page !== page) return;
      const x = sp.x0 + (sp.x1 - sp.x0) * k;
      if (x > sx) { ctx.drawImage(ink, sx, sy, x + sp.size * 0.1 - sx, sh, sx, sy, x + sp.size * 0.1 - sx, sh); tex.needsUpdate = true; }
      // the tip follows the strokes: along the line and up and down through the letters
      if (pg === this.pgen) pen.position.set(X(x), y, Z(zMid + Math.sin(k * sp.letters * Math.PI * 2) * sp.size * 0.22));
    });
    if (gen !== this.wgen) return;
    if (t.page === page) { ctx.drawImage(ink, sx, sy, sp.x1 + sp.size * 0.4 - sx, sh, sx, sy, sp.x1 + sp.size * 0.4 - sx, sh); tex.needsUpdate = true; } // the last stroke
    this.penTo({ pos: new THREE.Vector3(X(sp.x1) + 0.05, y + 0.2, Z(zMid) + 0.05), quat: PEN_HELD }, 220);
    finish();
  }

  // Move the pen to { pos, quat } in the sheet's frame, lifted by `arc` on the way.
  penTo(to, ms, arc = 0) {
    const p = this.pen, pg = ++this.pgen, pos = p.position.clone(), quat = p.quaternion.clone();
    return this.stage.tween(ms, (k) => {
      if (pg !== this.pgen) return;
      const e = easeInOut(k);
      p.position.lerpVectors(pos, to.pos, e);
      p.position.y += Math.sin(Math.PI * e) * arc;
      p.quaternion.slerpQuaternions(quat, to.quat, e);
    });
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

// ---------- things that may stand on the table besides the clock and the sheet ----------
// A cup of coffee on its saucer.
export function makeCup(stage) {
  const g = new THREE.Group();
  const china = new THREE.MeshPhysicalMaterial({ color: 0xf3efe6, roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.08, side: THREE.DoubleSide });
  const lathe = (pts) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 48);
  const saucer = new THREE.Mesh(lathe([[0, 0], [0.62, 0], [0.7, 0.03], [1.1, 0.1], [1.15, 0.14], [1.12, 0.15], [0.68, 0.08], [0, 0.08]]), china);
  const cup = new THREE.Mesh(lathe([[0, 0.08], [0.34, 0.08], [0.38, 0.12], [0.5, 0.45], [0.62, 1.1], [0.64, 1.14], [0.6, 1.14], [0.55, 0.9], [0.44, 0.35], [0, 0.18]]), china);
  const coffee = new THREE.Mesh(new THREE.CircleGeometry(0.565, 40).rotateX(-Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: 0x24150b, roughness: 0.12, clearcoat: 1 }));
  coffee.position.y = 0.98;
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.055, 12, 24, Math.PI * 1.25), china);
  handle.rotation.z = -Math.PI * 0.62;
  handle.position.set(0.64, 0.68, 0);
  saucer.castShadow = cup.castShadow = handle.castShadow = true;
  saucer.receiveShadow = true;
  const shadow = stage.blobShadow(2.5);
  shadow.position.y = 0.003;
  g.add(saucer, cup, coffee, handle, shadow);
  return g;
}

// Three books, the biggest at the bottom, not quite square on each other.
export function makeBooks(stage) {
  const g = new THREE.Group();
  const pages = new THREE.MeshStandardMaterial({ color: 0xe8dfc9, roughness: 0.95 });
  let y = 0;
  [[3.2, 2.2, 0.42, 0x5b1e1c, 0.04], [3.0, 2.05, 0.34, 0x1f3a2e, -0.09], [2.8, 1.9, 0.3, 0x1c2742, 0.12]].forEach(([w, d, h, color, rot]) => {
    const book = new THREE.Group(), cover = new THREE.MeshStandardMaterial({ color, roughness: 0.6 }), c = 0.035;
    const plate = new RoundedBoxGeometry(w, c, d, 2, 0.012);
    const bottom = new THREE.Mesh(plate, cover), top = new THREE.Mesh(plate, cover);
    bottom.position.y = c / 2; top.position.y = h - c / 2;
    const spine = new THREE.Mesh(new RoundedBoxGeometry(w, h, 0.05, 2, 0.02), cover);
    spine.position.set(0, h / 2, -d / 2 + 0.025);
    const block = new THREE.Mesh(new THREE.BoxGeometry(w - 0.1, h - 2 * c, d - 0.1), pages);
    block.position.set(0, h / 2, 0.02);
    book.add(bottom, top, spine, block);
    book.traverse((m) => { m.castShadow = m.receiveShadow = true; });
    book.position.y = y;
    book.rotation.y = rot;
    y += h;
    g.add(book);
  });
  const shadow = stage.blobShadow(3.9, 2.9);
  shadow.position.y = 0.003;
  g.add(shadow);
  return g;
}
