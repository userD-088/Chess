// Props beside the board: a two-faced 3D chess clock and a score sheet on a reading stand.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const TABLE_Y = -0.33;
const lacquer = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.16, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05 });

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
    const body = new THREE.Mesh(new RoundedBoxGeometry(2.3, 0.72, 0.9, 4, 0.12), lacquer(0x0d0d0f));
    body.position.y = 0.36;
    g.add(body);
    // displays (front faces white's seat, back faces black's seat)
    this.front = texCanvas(1024, 320);
    this.back = texCanvas(1024, 320);
    const dispGeo = new THREE.PlaneGeometry(1.95, 0.6);
    for (const [d, side] of [[this.front, 1], [this.back, -1]]) {
      const m = new THREE.Mesh(dispGeo, new THREE.MeshBasicMaterial({ map: d.tex, toneMapped: false }));
      m.position.set(0, 0.37, side * 0.452);
      if (side < 0) m.rotation.y = Math.PI;
      g.add(m);
      const glass = new THREE.Mesh(dispGeo, new THREE.MeshPhysicalMaterial({
        color: 0x000000, roughness: 0.02, metalness: 0, transparent: true, opacity: 0.18, clearcoat: 1,
      }));
      glass.position.copy(m.position).z += side * 0.004;
      glass.rotation.y = m.rotation.y;
      g.add(glass);
    }
    // rocker buttons: white's on the left (from white's seat), black's on the right
    const capGeo = new THREE.CylinderGeometry(0.17, 0.19, 0.16, 32);
    const stemGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.2, 16);
    const chrome = new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 1, roughness: 0.18 });
    this.buttons = [lacquer(0xf1ede6), lacquer(0x0b0b0c)].map((mat, i) => {
      const b = new THREE.Group();
      const cap = new THREE.Mesh(capGeo, mat);
      const stem = new THREE.Mesh(stemGeo, chrome);
      stem.position.y = -0.1;
      b.add(cap, stem);
      b.position.set(i === 0 ? -0.62 : 0.62, 0.8, 0);
      g.add(b);
      return b;
    });
    const shadow = stage.blobShadow(3.0, 1.6);
    shadow.position.y = 0.003;
    g.add(shadow);
    g.position.set(7.15, TABLE_Y, -2.6);
    g.rotation.y = -0.42;
    stage.scene.add(g);
    this.state = '';
  }

  set visible(v) { this.group.visible = v; this.stage.invalidate(); }

  // times: [whiteMs, blackMs]; active: 0 white, 8 black, -1 stopped
  update(times, active) {
    const key = formatTime(times[0]) + '|' + formatTime(times[1]) + '|' + active;
    if (key === this.state) return;
    const pressed = active === 0 ? 1 : active === 8 ? 0 : -1; // the player who just moved has their button down
    this.buttons.forEach((b, i) => { b.position.y = i === pressed ? 0.73 : 0.8; });
    this.state = key;
    this.draw(this.front, [0, 8], times, active);
    this.draw(this.back, [8, 0], times, active);
    this.stage.invalidate();
  }

  draw({ ctx, c, tex }, order, times, active) {
    const w = c.width, h = c.height;
    ctx.fillStyle = '#050605';
    ctx.fillRect(0, 0, w, h);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(255,255,255,0.05)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1a1c1a'; ctx.fillRect(w / 2 - 2, 30, 4, h - 60);
    order.forEach((color, i) => {
      const cx = w / 4 + (i * w) / 2;
      const ms = times[color === 0 ? 0 : 1];
      const on = active === color;
      const low = ms < 20000;
      // colour marker
      ctx.beginPath(); ctx.arc(cx, 58, 17, 0, Math.PI * 2);
      ctx.fillStyle = color === 0 ? '#f2efe8' : '#0a0a0a'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = '#8d8a83'; ctx.stroke();
      ctx.font = '700 150px "Segoe UI", "DejaVu Sans", Arial, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.shadowColor = on ? (low ? '#ff3b2e' : '#ffd27a') : 'transparent';
      ctx.shadowBlur = on ? 28 : 0;
      ctx.fillStyle = on ? (low ? '#ff5a4a' : '#fff4dc') : (ms <= 0 ? '#a33' : '#5b5a56');
      ctx.fillText(formatTime(ms), cx, 195);
      ctx.shadowBlur = 0;
    });
    tex.needsUpdate = true;
  }
}

const HAND = '"Ink Free", "Segoe Print", "Bradley Hand", "Comic Sans MS", "Segoe Script", cursive';
const FIGURINE = { K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘' };
export const figurine = (san) => san.replace(/^[KQRBN]/, (c) => FIGURINE[c]).replace(/=([QRBN])/, (_, c) => '=' + FIGURINE[c]);

export class ScoreSheet {
  constructor(stage) {
    this.stage = stage;
    const g = this.group = new THREE.Group();
    // a small reading stand holding a clipboard, tilted towards the player
    const board = new THREE.Group();
    const clip = new THREE.Mesh(new RoundedBoxGeometry(2.85, 3.8, 0.08, 2, 0.03), lacquer(0x15100c));
    board.add(clip);
    this.paper = texCanvas(900, 1166);
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(2.64, 3.42),
      new THREE.MeshStandardMaterial({ map: this.paper.tex, roughness: 0.92, metalness: 0, envMapIntensity: 0.45 }));
    paper.position.set(0, -0.12, 0.045);
    board.add(paper);
    const metal = new THREE.MeshStandardMaterial({ color: 0xcfcfcf, metalness: 1, roughness: 0.22 });
    const clamp = new THREE.Mesh(new RoundedBoxGeometry(1.0, 0.26, 0.09, 2, 0.03), metal);
    clamp.position.set(0, 1.68, 0.06);
    board.add(clamp);
    const pen = new THREE.Group();
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.9, 16), lacquer(0x0b0b0c));
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.16, 16), metal);
    tip.position.y = -1.03;
    pen.add(barrel, tip);
    pen.rotation.z = 0.25;
    pen.position.set(1.52, -0.3, 0.08);
    board.add(pen);
    board.rotation.x = -1.02; // lean back
    board.position.y = 1.62;
    const stand = new THREE.Mesh(new RoundedBoxGeometry(2.6, 0.12, 0.5, 2, 0.04), lacquer(0x15100c));
    stand.position.set(0, 0.06, 1.0);
    g.add(board, stand);
    const shadow = stage.blobShadow(3.4, 3.1);
    shadow.position.y = 0.003;
    g.add(shadow);
    g.position.set(-7.25, TABLE_Y, -2.0);
    this.baseRotation = 0.42;
    g.rotation.y = this.baseRotation;
    stage.scene.add(g);
    this.rows = 10;
  }

  // Turn the stand to face the player whose seat the camera is at.
  face(color, animate = true) {
    const target = color === 8 ? this.baseRotation + Math.PI : this.baseRotation;
    const from = this.group.rotation.y;
    if (!animate) { this.group.rotation.y = target; this.stage.invalidate(); return; }
    this.stage.tween(900, (t) => {
      const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      this.group.rotation.y = from + (target - from) * e;
    });
  }

  // header: { white, black, date }, sans: SAN list, current: highlighted ply index (replay) or -1
  draw(header, sans, current = -1) {
    const { ctx, c, tex } = this.paper;
    const w = c.width, h = c.height;
    ctx.fillStyle = '#f3efe4'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(120,100,60,0.035)';
    for (let i = 0; i < 300; i++) ctx.fillRect((i * 7919) % w, (i * 104729) % h, 2, 2);
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    ctx.font = '600 26px Georgia, "Times New Roman", serif';
    ctx.fillStyle = '#3a3a3a';
    ctx.fillText('MARBLE CHESS', 36, 54);
    ctx.textAlign = 'right';
    ctx.font = '24px Georgia, serif';
    ctx.fillStyle = '#666';
    ctx.fillText(header.date || '', w - 36, 54);
    ctx.textAlign = 'left';
    ctx.font = `40px ${HAND}`;
    ctx.fillStyle = '#1c2f6b';
    ctx.fillText('○ ' + header.white, 36, 112, w / 2 - 50);
    ctx.fillText('● ' + header.black, w / 2 + 10, 112, w / 2 - 46);
    const top = 150, rowH = (h - top - 46) / this.rows;
    ctx.strokeStyle = 'rgba(70,90,130,0.35)'; ctx.lineWidth = 2;
    for (let r = 0; r <= this.rows; r++) { ctx.beginPath(); ctx.moveTo(24, top + r * rowH); ctx.lineTo(w - 24, top + r * rowH); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(190,60,60,0.45)';
    ctx.beginPath(); ctx.moveTo(100, top - 8); ctx.lineTo(100, h - 20); ctx.stroke();
    ctx.strokeStyle = 'rgba(70,90,130,0.25)';
    ctx.beginPath(); ctx.moveTo(w / 2 + 40, top); ctx.lineTo(w / 2 + 40, top + this.rows * rowH); ctx.stroke();
    // show the page that holds the newest (or highlighted) move
    const focus = current >= 0 ? current : sans.length - 1;
    const page = Math.floor(Math.max(0, focus) / 2 / this.rows);
    const first = page * this.rows;
    for (let r = 0; r < this.rows; r++) {
      const n = first + r;
      const y = top + r * rowH + rowH * 0.7;
      ctx.font = '30px Georgia, serif'; ctx.fillStyle = '#7a7a7a'; ctx.textAlign = 'right';
      ctx.fillText(String(n + 1), 84, y);
      ctx.textAlign = 'left';
      for (let k = 0; k < 2; k++) {
        const ply = n * 2 + k;
        if (ply >= sans.length) continue;
        const x = k === 0 ? 124 : w / 2 + 64;
        if (ply === current) { ctx.fillStyle = 'rgba(240,190,70,0.5)'; ctx.fillRect(x - 14, top + r * rowH + 5, w / 2 - 96, rowH - 10); }
        ctx.font = `64px ${HAND}`;
        ctx.fillStyle = ply === sans.length - 1 && current < 0 ? '#0d1f57' : '#1d2e66';
        ctx.fillText(figurine(sans[ply]), x, y + 6, w / 2 - 100);
      }
    }
    if (page > 0) {
      ctx.font = '22px Georgia, serif'; ctx.fillStyle = '#777'; ctx.textAlign = 'right';
      ctx.fillText('— ' + (page + 1) + ' —', w - 30, h - 14);
    }
    tex.needsUpdate = true;
    this.stage.invalidate();
  }
}
