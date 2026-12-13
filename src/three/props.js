// Props beside the board, placed like at a tournament: the chess clock on the right and the
// score sheet lying flat on the left, both parallel to the board at its middle.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TABLE_Y } from './stage.js';
import { drawPaper, PAPER_RATIO, pageOfPly } from '../paper.js';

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
    const body = new THREE.Mesh(bodyGeo, lacquer(0x0b0b0c));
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

const PAPER_W = 2.4, PAPER_H = PAPER_W * PAPER_RATIO;

export class ScoreSheet {
  constructor(stage) {
    this.stage = stage;
    const g = this.group = new THREE.Group();
    const board = new THREE.Mesh(new RoundedBoxGeometry(PAPER_W + 0.14, 0.06, PAPER_H + 0.42, 2, 0.025), lacquer(0x120f0d));
    board.position.set(0, 0.03, -0.09);
    board.castShadow = board.receiveShadow = true;
    this.paper = texCanvas(1024, Math.round(1024 * PAPER_RATIO));
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(PAPER_W, PAPER_H),
      new THREE.MeshStandardMaterial({ map: this.paper.tex, roughness: 0.9, metalness: 0, envMapIntensity: 0.55 }));
    paper.rotation.x = -Math.PI / 2;
    paper.position.set(0, 0.062, 0.02);
    paper.receiveShadow = true;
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
    g.add(board, paper, clip, pen);
    const shadow = stage.blobShadow(PAPER_W + 0.8, PAPER_H + 1);
    shadow.position.y = 0.003;
    g.add(shadow);
    g.position.set(-7.65, TABLE_Y, 0); // clear of the second column of captured pieces
    stage.scene.add(g);
    this.hitTargets = [board, paper];
    this.data = null;
  }

  set visible(v) { this.group.visible = v; this.stage.invalidate(); }

  // Turn the sheet so its writing faces the player whose seat the camera is at.
  face(color, animate = true) {
    const target = color === 8 ? Math.PI : 0;
    const from = this.group.rotation.y;
    if (!animate) { this.group.rotation.y = target; this.stage.invalidate(); return; }
    this.stage.tween(900, (t) => { this.group.rotation.y = from + (target - from) * easeInOut(t); });
  }

  // data: { white, black, date, info, sans, current, result, stamp }; shows the page with the newest (or current) move
  draw(data) {
    this.data = data;
    const { ctx, c, tex } = this.paper;
    const focus = data.current >= 0 ? data.current : data.sans.length - 1;
    drawPaper(ctx, c.width, c.height, { ...data, page: pageOfPly(focus) });
    tex.needsUpdate = true;
    this.stage.invalidate();
  }
}
