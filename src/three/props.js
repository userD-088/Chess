// Props beside the board, placed like at a tournament: the chess clock on the right and the
// score sheet on its clipboard lying flat on the left, both parallel to the board at its middle.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TABLE_Y } from './stage.js';
import { drawPaper, inkSpan, struckSpan, openingSpan, trySpan, stampRect, setInk, PAPER_RATIO, pageOfPly, pageCount, ROWS } from '../paper.js';
import { walnut } from './designs.js';
import { GLYPHS, PLINTH } from '../book/markup.js';

const lacquer = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.2, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05 });
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export function texCanvas(w, h) {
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

export const CLOCK_TYPES = ['digital', 'analog', 'skeleton'];
export const PENS = ['pencil', 'ballpoint', 'fountain', 'quill', 'none'];

// The chess clock beside the board, digital or analog (setType). Both are double-faced and lie parallel to the board's
// front edge: white reads the face towards +z, black the one towards -z. White's time and button are at -x (white's
// left), black's at +x (black's left).
export class ChessClock {
  constructor(stage) {
    this.stage = stage;
    const g = this.group = new THREE.Group();
    const shadow = stage.blobShadow(2.9, 1.5);
    shadow.position.y = 0.003;
    g.add(shadow);
    g.position.set(7.7, TABLE_Y, 0);
    stage.scene.add(g);
    this.state = '';
    this.type = null;
    this.setType('digital');
  }

  set visible(v) { this.group.visible = v; this.stage.invalidate(); }

  setType(type) {
    if (type === this.type) return;
    this.type = type;
    this.kind?.group.removeFromParent();
    this.kind = (this.kinds ??= {})[type] ??= type === 'digital' ? digitalClock(this.stage) : analogClock(this.stage, type === 'skeleton');
    this.group.add(this.kind.group);
    this.state = '';
    if (this.last) this.update(...this.last);
    this.stage.invalidate();
  }

  // times: [whiteMs, blackMs]; active: 0 white, 8 black, -1 stopped
  update(times, active) {
    this.last = [times, active];
    const key = this.kind.key(times, active);
    if (key === this.state) return;
    // a clock with hands ticks once a second on the running side
    if (this.type !== 'digital' && active >= 0 && this.prev && this.prev.active === active) {
      const i = active ? 1 : 0;
      if (Math.floor(times[i] / 1000) < Math.floor(this.prev.times[i] / 1000)) this.onTick?.();
    }
    this.prev = { times: [...times], active };
    this.state = key;
    this.kind.draw(times, active);
    this.stage.invalidate();
  }
}

// A plunger or button on top: whoever just moved has theirs down.
const pressButtons = (buttons, top, active, up) => {
  const pressed = active === 0 ? 1 : active === 8 ? 0 : -1;
  buttons.forEach((b, i) => { b.position.y = top + (i === pressed ? up * 0.25 : up); });
};

// Digital: an A-frame in the board design's finish, a display with both times on each face.
function digitalClock(stage) {
  const g = new THREE.Group();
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
  const faces = [0, 1].map((i) => {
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
  const top = H + 2 * bevel;
  const buttons = [lacquer(0xece8e0), lacquer(0x161618)].map((mat, i) => {
    const b = new THREE.Mesh(capGeo, mat);
    b.castShadow = true;
    b.position.set(i === 0 ? -0.62 : 0.62, top + 0.04, 0);
    g.add(b);
    return b;
  });
  return {
    group: g,
    key: (times, active) => formatTime(times[0]) + '|' + formatTime(times[1]) + '|' + active,
    draw(times, active) {
      pressButtons(buttons, top, active, 0.04);
      // each face shows its reader's own time on the left half
      faces.forEach(({ ctx, c, tex }, f) => {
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
    },
  };
}

// Analog: a walnut case with two round dials on each face and two plungers on top. As on a real analog chess clock
// a player's time runs out when the minute hand reaches twelve with the hour hand on six: the clock shows 6:00 minus
// the time left, and the red flag is lifted in the last minutes before the hour and drops on it. skeleton: the same clock
// in black lacquer with open dials, the works running behind the hands.
function analogClock(stage, skeleton = false) {
  const g = new THREE.Group();
  const L = 2.3, B = 0.6, T = 0.34, H = 1.06, bevel = 0.05;
  const shape = new THREE.Shape();
  shape.moveTo(-B, 0); shape.lineTo(B, 0); shape.lineTo(T, H - 0.06);
  shape.quadraticCurveTo(T - 0.02, H, T - 0.12, H); shape.lineTo(-T + 0.12, H); shape.quadraticCurveTo(-T + 0.02, H, -T, H - 0.06);
  const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: L, bevelEnabled: true, bevelThickness: 0.06, bevelSize: bevel, bevelSegments: 4, curveSegments: 8 });
  bodyGeo.rotateY(-Math.PI / 2);
  bodyGeo.translate(L / 2, bevel, 0);
  boxUV(bodyGeo, 0.35);
  const body = new THREE.Mesh(bodyGeo, skeleton ? lacquer(0x0a0b0d)
    : new THREE.MeshPhysicalMaterial({ map: walnut(stage.assets.images.table_diff), roughness: 0.42, clearcoat: 0.8, clearcoatRoughness: 0.12 }));
  body.castShadow = body.receiveShadow = true;
  g.add(body);
  const brass = new THREE.MeshStandardMaterial({ color: 0xc9a25a, metalness: 1, roughness: 0.28 });
  const black = new THREE.MeshStandardMaterial({ color: 0x0d0d0e, roughness: 0.4 });
  const pale = new THREE.MeshStandardMaterial({ color: 0xfffaee, roughness: 0.5, emissive: 0xfff4dc, emissiveIntensity: skeleton ? 0.35 : 0 }); // luminous paint
  const red = new THREE.MeshStandardMaterial({ color: skeleton ? 0xe0392b : 0xb3241c, roughness: 0.45 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, transparent: true, opacity: 0.12, clearcoat: 1, depthWrite: false });
  const dialMat = skeleton ? new THREE.MeshStandardMaterial({ map: ringTexture(), roughness: 0.35, metalness: 0.5 }) : new THREE.MeshStandardMaterial({ map: dialTexture(), roughness: 0.55 });
  const R = 0.36, tilt = Math.atan2(B - T, H), n = new THREE.Vector3(0, Math.sin(tilt), Math.cos(tilt));
  const centre = new THREE.Vector3(0, H / 2 + bevel, (B + T) / 2).addScaledVector(n, bevel + 0.002);
  // Hands pointing up the dial (+y) from its centre: a broad lance with a rim of the other shade, so it stands out from
  // the numerals (or the wheels) behind it.
  const [core, rim, lift] = skeleton ? [pale, black, 0.09] : [black, pale, 0];
  const lance = (len, w, tail) => {
    const s = new THREE.Shape();
    s.moveTo(-w * 0.28, -tail); s.lineTo(w * 0.28, -tail); s.lineTo(w / 2, len * 0.62); s.lineTo(0, len); s.lineTo(-w / 2, len * 0.62);
    return new THREE.ShapeGeometry(s);
  };
  const hand = (len, w, tail, z) => {
    const m = new THREE.Group(), front = new THREE.Mesh(lance(len, w, tail), core), back = new THREE.Mesh(lance(len + 0.02, w + 0.022, tail + 0.006), rim);
    front.position.z = z + lift + 0.002; back.position.z = z + lift;
    m.add(back, front);
    return m;
  };
  const sweep = () => { // the second hand, thin with a round counterweight
    const s = new THREE.Shape();
    s.moveTo(-0.007, -0.08); s.lineTo(0.007, -0.08); s.lineTo(0.004, 0.325); s.lineTo(-0.004, 0.325);
    const m = new THREE.Group(), w = new THREE.Mesh(new THREE.CircleGeometry(0.022, 20), red);
    w.position.y = -0.085;
    m.add(new THREE.Mesh(new THREE.ShapeGeometry(s), red), w);
    m.position.z = 0.017 + lift;
    return m;
  };
  const flagShape = new THREE.Shape();
  flagShape.moveTo(-0.006, 0); flagShape.lineTo(0.006, 0); flagShape.lineTo(0.006, 0.075); flagShape.lineTo(0.05, 0.075); flagShape.lineTo(0.05, 0.115); flagShape.lineTo(-0.006, 0.115);
  const dials = []; // [face][0 own, 1 other] → { hour, minute, second, flag, color }
  for (let f = 0; f < 2; f++) {
    const face = new THREE.Group();
    face.rotation.y = f * Math.PI;
    g.add(face);
    const row = [];
    for (let k = 0; k < 2; k++) {
      const d = new THREE.Group();
      d.position.copy(centre).setX(k ? 0.56 : -0.56);
      d.rotation.x = -tilt;
      d.scale.setScalar(1.18);
      const bezel = new THREE.Mesh(new THREE.TorusGeometry(R + 0.012, 0.024, 10, 56), brass);
      bezel.position.z = lift;
      bezel.castShadow = true;
      const cover = new THREE.Mesh(new THREE.CircleGeometry(R, 48), glass);
      cover.position.z = 0.04 + lift;
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.03, 20).rotateX(Math.PI / 2), brass);
      pin.position.z = 0.02 + lift;
      const it = {
        hour: hand(0.2, 0.07, 0.03, 0.006), minute: hand(0.3, 0.05, 0.04, 0.011), second: sweep(), flag: new THREE.Mesh(new THREE.ShapeGeometry(flagShape), red),
        color: (f === 0) === (k === 0) ? 0 : 8, // own time on the reader's left
      };
      if (skeleton) {
        it.works = clockworks(brass);
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.275, R, 64), dialMat);
        ring.position.z = lift - 0.012;
        const wall = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.03, R + 0.03, lift, 56, 1, true).rotateX(Math.PI / 2), brass);
        wall.position.z = lift / 2;
        d.add(it.works.group, ring, wall);
      } else d.add(new THREE.Mesh(new THREE.CircleGeometry(R, 48), dialMat));
      it.flagPivot = new THREE.Group();
      it.flagPivot.position.set(0.05, 0.255, 0.004 + lift);
      it.flagPivot.add(it.flag);
      d.add(bezel, cover, pin, it.hour, it.minute, it.second, it.flagPivot);
      face.add(d);
      row.push(it);
    }
    dials.push(row);
  }
  // plungers: a brass stem with a turned cap, white's light and black's dark
  const top = H + 2 * bevel;
  const buttons = [0xece8e0, 0x161618].map((c, i) => {
    const b = new THREE.Group(), stem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.16, 16), brass);
    stem.position.y = 0.02;
    const cap = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [0.13, 0], [0.14, 0.02], [0.13, 0.06], [0.08, 0.085], [0, 0.09]].map(([x, y]) => new THREE.Vector2(x, y)), 32), lacquer(c));
    cap.position.y = 0.1;
    cap.castShadow = true;
    b.add(stem, cap);
    b.position.x = i === 0 ? -0.62 : 0.62;
    g.add(b);
    return b;
  });
  const shown = (ms) => 21600 - Math.max(0, ms) / 1000; // seconds past noon on the dial
  return {
    group: g,
    // the works move thirty times a second, plain hands once
    key: (times, active) => times.map((ms) => Math.floor(shown(ms) * (skeleton ? 30 : 1))) + '|' + active,
    draw(times, active) {
      pressButtons(buttons, top, active, 0.06);
      for (const row of dials) {
        for (const d of row) {
          const ms = times[d.color ? 1 : 0], s = shown(ms), m = (s % 3600) / 3600;
          d.hour.rotation.z = -((s % 43200) / 43200) * Math.PI * 2;
          d.minute.rotation.z = -m * Math.PI * 2;
          d.second.rotation.z = -(Math.floor((s % 60) * (skeleton ? 4 : 1)) / (skeleton ? 240 : 60)) * Math.PI * 2;
          d.works?.run(s, d.color === active);
          // the flag: hanging down, lifted by the minute hand in the last three minutes before the hour
          const lift = ms > 0 ? Math.max(0, (m - 0.95) / 0.05) : 0;
          d.flagPivot.rotation.z = Math.PI * 0.85 - lift * Math.PI * 0.75;
        }
      }
    },
  };
}

// The works of the skeleton clock, seen through its dials: the wheel train from the barrel over the centre, third and
// fourth wheel to the escape wheel, the lever, and the balance swinging twice a second with its hairspring; rubies in the
// bearings. Each wheel turns as fast as in a real movement. run(s, going): s seconds on the dial.
function clockworks(brass) {
  const group = new THREE.Group(), T = Math.PI * 2;
  const metal = (color, roughness = 0.3) => new THREE.MeshStandardMaterial({ color, metalness: 1, roughness });
  const steel = metal(0xc3c8d0, 0.25), rose = metal(0xd99a72), blued = metal(0x3b62c4, 0.3);
  const ruby = new THREE.MeshPhysicalMaterial({ color: 0xd01038, roughness: 0.1, clearcoat: 1, emissive: 0x8a0420, emissiveIntensity: 0.5 });
  // the plate behind it all, with Geneva stripes
  const { ctx, tex } = texCanvas(256, 256);
  for (let i = 0; i < 9; i++) {
    const g = ctx.createLinearGradient(i * 30 - 8, 0, i * 30 + 22, 0);
    g.addColorStop(0, '#15171b'); g.addColorStop(0.5, '#3c4148'); g.addColorStop(1, '#15171b');
    ctx.fillStyle = g; ctx.fillRect(i * 30 - 8, 0, 30, 256);
  }
  tex.needsUpdate = true;
  const plate = new THREE.Mesh(new THREE.CircleGeometry(0.36, 48), new THREE.MeshStandardMaterial({ map: tex, metalness: 0.7, roughness: 0.4 }));
  plate.position.z = 0.003;
  plate.rotation.z = 0.6;
  group.add(plate);
  const flat = (shape, mat, x, y, z, depth = 0.012) => {
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 20 }), mat);
    m.position.set(x, y, z);
    group.add(m);
    return m;
  };
  // a wheel: n teeth (saw: slanted, for the escape wheel), the rim cut open between its spokes
  const wheel = (x, y, z, r, n, spokes, mat, saw = false) => {
    const s = new THREE.Shape(), h = r * (saw ? 0.24 : 0.09);
    for (let i = 0; i < n; i++) for (const [a, d] of saw ? [[0, 0], [0.75, -h]] : [[0, -h], [0.25, 0], [0.5, 0], [0.75, -h]]) {
      const t = (i + a) / n * T;
      s[i || a ? 'lineTo' : 'moveTo'](Math.cos(t) * (r + d), Math.sin(t) * (r + d));
    }
    for (let i = 0; i < spokes; i++) {
      const a = (i + 0.14) / spokes * T, b = (i + 0.86) / spokes * T, hole = new THREE.Path();
      hole.absarc(0, 0, (r - h) * 0.82, a, b, false).absarc(0, 0, r * 0.26, b - 0.1, a + 0.1, true);
      s.holes.push(hole);
    }
    const jewel = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.01, 16).rotateX(Math.PI / 2), ruby);
    jewel.position.set(x, y, z + 0.02);
    group.add(jewel);
    return flat(s, mat, x, y, z);
  };
  const barrel = wheel(-0.125, 0.125, 0.008, 0.145, 60, 6, brass), centre = wheel(0, 0, 0.026, 0.12, 48, 5, rose), third = wheel(0.125, 0.125, 0.01, 0.1, 42, 5, brass);
  const fourth = wheel(0.185, -0.035, 0.03, 0.078, 36, 4, rose), escape = wheel(0.105, -0.165, 0.014, 0.062, 15, 4, steel, true);
  // the lever between escape wheel and balance
  const fork = new THREE.Shape();
  fork.moveTo(-0.075, -0.012); fork.lineTo(-0.075, 0.012); fork.lineTo(0, 0.007); fork.lineTo(0.025, 0.04); fork.lineTo(0.037, 0.034); fork.lineTo(0.014, 0); fork.lineTo(0.037, -0.034); fork.lineTo(0.025, -0.04); fork.lineTo(0, -0.007);
  const lever = flat(fork, steel, 0.018, -0.172, 0.034, 0.006);
  // the balance: a heavy rim on two arms with its screws, the hairspring below
  const bal = new THREE.Group(), rim = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.0085, 8, 48), brass);
  bal.position.set(-0.105, -0.145, 0.05);
  bal.add(rim, new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.013, 0.008), brass), new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.014, 16).rotateX(Math.PI / 2), ruby));
  for (let i = 0; i < 12; i++) {
    const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.012, 8), rose);
    screw.position.set(Math.cos(i / 12 * T) * 0.1, Math.sin(i / 12 * T) * 0.1, 0);
    screw.rotation.z = i / 12 * T - Math.PI / 2;
    bal.add(screw);
  }
  group.add(bal);
  const coil = new THREE.CatmullRomCurve3(Array.from({ length: 90 }, (_, i) => new THREE.Vector3(Math.cos(i * 0.36) * (0.014 + i * 0.00062), Math.sin(i * 0.36) * (0.014 + i * 0.00062), 0)));
  const hair = new THREE.Mesh(new THREE.TubeGeometry(coil, 260, 0.0016, 4), blued);
  hair.position.set(-0.105, -0.145, 0.04);
  group.add(hair);
  return {
    group,
    run(s, going) {
      const beat = Math.floor(s * 4), swing = going ? Math.sin(s * T * 2) : 0; // two full swings a second, four beats
      fourth.rotation.z = -beat / 240 * T;
      third.rotation.z = beat / 1800 * T;
      centre.rotation.z = -beat / 14400 * T;
      barrel.rotation.z = beat / 72000 * T;
      escape.rotation.z = beat / 30 * T;
      lever.rotation.z = beat % 2 ? 0.13 : -0.13;
      bal.rotation.z = swing * 2.1;
      hair.scale.setScalar(1 + swing * 0.07);
      hair.rotation.z = swing * 0.5;
    },
  };
}

// UVs projected along each vertex's main normal axis, so the wood grain runs straight across every face of a case.
export function boxUV(geo, scale) {
  const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    const [u, v] = ax >= ay && ax >= az ? [p.getZ(i), p.getY(i)] : ay >= az ? [p.getX(i), p.getZ(i)] : [p.getX(i), p.getY(i)];
    uv.setXY(i, u * scale, v * scale);
  }
  uv.needsUpdate = true;
}

// The dial: ivory, minute marks, serif numerals.
// The skeleton clock's chapter ring: ivory bars and numerals on dark steel (mapped over the whole dial, the middle is open).
function ringTexture() {
  const { ctx, tex } = texCanvas(512, 512), r = 256;
  ctx.fillStyle = '#14161a'; ctx.fillRect(0, 0, 512, 512);
  ctx.translate(r, r);
  for (let i = 0; i < 60; i++) {
    const five = i % 5 === 0;
    ctx.save();
    ctx.rotate(i / 60 * Math.PI * 2);
    ctx.fillStyle = i === 0 ? '#e0392b' : five ? '#f6efdc' : '#9b978c';
    ctx.fillRect(five ? -4.5 : -1.2, -(r - 8), five ? 9 : 2.4, five ? 40 : 12);
    ctx.restore();
  }
  tex.needsUpdate = true;
  return tex;
}

function dialTexture() {
  const { ctx, tex } = texCanvas(512, 512), r = 256;
  const bg = ctx.createRadialGradient(r, r * 0.8, 10, r, r, r);
  bg.addColorStop(0, '#fbf7ec'); bg.addColorStop(1, '#e7dfcc');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 512, 512);
  ctx.translate(r, r);
  ctx.strokeStyle = '#1b1814';
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, five = i % 5 === 0;
    ctx.lineWidth = five ? 7 : 2.4;
    ctx.beginPath();
    ctx.moveTo(Math.sin(a) * (r - 14), -Math.cos(a) * (r - 14));
    ctx.lineTo(Math.sin(a) * (r - (five ? 44 : 30)), -Math.cos(a) * (r - (five ? 44 : 30)));
    ctx.stroke();
  }
  ctx.fillStyle = '#6d6558'; // paler than the hands, which are what is read
  ctx.font = '600 58px "Cormorant Garamond", Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let i = 1; i <= 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.fillText(String(i), Math.sin(a) * (r - 84), -Math.cos(a) * (r - 84) + 4);
  }
  // the red mark at twelve: the flag's hour
  ctx.fillStyle = '#b3241c';
  ctx.beginPath(); ctx.moveTo(0, -(r - 10)); ctx.lineTo(9, -(r - 46)); ctx.lineTo(-9, -(r - 46)); ctx.fill();
  tex.needsUpdate = true;
  return tex;
}

const PAPER_W = 2.4, PAPER_H = PAPER_W * PAPER_RATIO, TEX_W = 1200;
const TURNED = Math.PI + 0.045; // a turned page lies over the clip, sloping down to just above the table
const SHEET = 0.0016; // paper thickness in the stack
// everything one page of the sheet shows: it is redrawn only when this changes
const pageKey = (d, i) => {
  if (d.puzzle) return JSON.stringify([d.key, d.no, d.played, d.info, d.sheet, d.stamp, d.rows]);
  const a = i * ROWS * 2, b = a + ROWS * 2;
  return JSON.stringify([i, d.white, d.black, d.date, d.info, d.opening, d.sans.slice(a, b), d.current >= a && d.current < b ? d.current : -1, d.pages ?? pageCount(d.sans.length), d.result, d.stamp, d.struck]);
};
// the pen held for writing: tip on the paper, the top leaning back towards the writer's right hand
const PEN_HELD = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0.38, 0.82, 0.45).normalize());
// at rest a pen lies under the clip; the quill stands in its inkwell beyond the clip, leaning away from the writer
const PEN_REST = { pos: new THREE.Vector3(1.125, 0.12, -PAPER_H / 2 - 0.02), quat: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI / 2) };
const INKWELL = new THREE.Vector3(0.85, 0, -PAPER_H / 2 - 0.62);
const QUILL_REST = { pos: INKWELL.clone().setY(0.09), quat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0.24, 0.88, -0.42).normalize()) };

const mesh = (geo, mat, y = 0) => { const m = new THREE.Mesh(geo, mat); m.position.y = y; m.castShadow = true; return m; };
const turned = (pts, seg = 28) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);

// One of the pens, tip at the origin, pointing down; about 1.9 long (the quill 2.3).
function makePen(type, metal) {
  const g = new THREE.Group();
  const gold = () => new THREE.MeshStandardMaterial({ color: 0xd9b25e, metalness: 1, roughness: 0.22 });
  if (type === 'pencil') {
    const paint = new THREE.MeshPhysicalMaterial({ color: 0xe0ac2a, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.2 });
    g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.42, 6), paint, 0.98),
      mesh(new THREE.CylinderGeometry(0.05, 0.012, 0.22, 6), new THREE.MeshStandardMaterial({ color: 0xd8b086, roughness: 0.85 }), 0.16),
      mesh(new THREE.ConeGeometry(0.012, 0.05, 12).rotateX(Math.PI), new THREE.MeshStandardMaterial({ color: 0x2a2a2d, metalness: 0.4, roughness: 0.45 }), 0.025),
      mesh(turned([[0, 0], [0.053, 0], [0.055, 0.02], [0.052, 0.035], [0.055, 0.05], [0.052, 0.065], [0.055, 0.08], [0.053, 0.1], [0, 0.1]], 20), metal, 1.69),
      mesh(turned([[0, 0], [0.047, 0], [0.047, 0.06], [0.035, 0.085], [0, 0.09]], 20), new THREE.MeshStandardMaterial({ color: 0xd98a84, roughness: 0.9 }), 1.79));
  } else if (type === 'fountain') {
    const lacq = lacquer(0x4c0f1c), dark = lacquer(0x0b0b0c), au = gold();
    const nib = mesh(new THREE.ConeGeometry(0.036, 0.15, 24).rotateX(Math.PI), au, 0.075);
    nib.scale.set(1.25, 1, 0.42);
    g.add(nib,
      mesh(turned([[0, 0], [0.03, 0], [0.034, 0.1], [0.044, 0.28], [0.046, 0.3], [0, 0.3]]), dark, 0.12),
      mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 28), au, 0.435),
      mesh(turned([[0, 0], [0.051, 0], [0.053, 0.4], [0.05, 0.8], [0, 0.8]]), lacq, 0.45),
      mesh(turned([[0, 0], [0.058, 0], [0.06, 0.5], [0.05, 0.58], [0.025, 0.62], [0, 0.625]]), lacq, 1.2),
      mesh(new THREE.CylinderGeometry(0.061, 0.061, 0.04, 28), au, 1.25));
    const clip = mesh(new RoundedBoxGeometry(0.022, 0.4, 0.024, 2, 0.008), au, 1.56);
    clip.position.z = 0.068;
    g.add(clip);
  } else if (type === 'quill') {
    const horn = new THREE.MeshPhysicalMaterial({ color: 0xece2c8, roughness: 0.3, clearcoat: 0.5 });
    g.add(mesh(new THREE.ConeGeometry(0.014, 0.09, 12).rotateX(Math.PI), new THREE.MeshStandardMaterial({ color: 0x2b1d12, roughness: 0.3 }), 0.045),
      mesh(new THREE.CylinderGeometry(0.004, 0.015, 2.2, 10), horn, 1.19));
    // the vane: a long feather on both sides of the shaft, curling back a little towards its tip
    const vane = new THREE.PlaneGeometry(0.36, 1.65, 4, 28), p = vane.attributes.position;
    for (let i = 0; i < p.count; i++) { const k = (p.getY(i) + 0.825) / 1.65; p.setZ(i, -0.18 * k * k + Math.abs(p.getX(i)) * 0.25); }
    vane.translate(0, 1.47, 0);
    vane.computeVertexNormals();
    const feather = new THREE.Mesh(vane, new THREE.MeshStandardMaterial({ map: featherTexture(), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.85 }));
    feather.castShadow = true;
    g.add(feather);
  } else { // ballpoint
    g.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.75, 20), lacquer(0x0b0b0c), 1.025),
      mesh(new THREE.ConeGeometry(0.045, 0.15, 20).rotateX(Math.PI), metal, 0.075),
      mesh(new THREE.CylinderGeometry(0.049, 0.049, 0.06, 20), metal, 1.42),
      mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.08, 16), metal, 1.93));
    const clip = mesh(new THREE.BoxGeometry(0.018, 0.42, 0.03), metal, 1.62);
    clip.position.z = 0.055;
    g.add(clip);
  }
  return g;
}

// White goose feather: barbs slanting up from the shaft, a few splits; transparent around its outline.
function featherTexture() {
  const { ctx, tex } = texCanvas(256, 1024), W = 256, H = 1024, mid = W / 2;
  const half = (y) => { const k = 1 - y / H; return Math.pow(Math.sin(Math.PI * Math.pow(k, 0.75)), 0.6) * (k < 0.08 ? k / 0.08 : 1) * (mid - 6); };
  ctx.clearRect(0, 0, W, H);
  ctx.beginPath();
  for (let y = 0; y <= H; y += 8) ctx.lineTo(mid - half(y), y);
  for (let y = H; y >= 0; y -= 8) ctx.lineTo(mid + half(y), y);
  ctx.fillStyle = '#f1ece1';
  ctx.fill();
  ctx.lineWidth = 1.2;
  for (let y = 4; y < H; y += 4) {
    const w = half(y);
    for (const side of [-1, 1]) {
      ctx.strokeStyle = `rgba(110,98,82,${0.1 + ((y * 7) % 11) / 60})`;
      ctx.beginPath(); ctx.moveTo(mid, y); ctx.lineTo(mid + side * w, y - w * 0.55); ctx.stroke();
    }
  }
  // splits in the vane
  ctx.globalCompositeOperation = 'destination-out';
  ctx.lineWidth = 3;
  for (const [y, side] of [[300, 1], [520, -1], [610, 1], [760, -1]]) {
    const w = half(y);
    ctx.beginPath(); ctx.moveTo(mid + side * w * 0.45, y - w * 0.25); ctx.lineTo(mid + side * (w + 4), y - w * 0.55 - 2); ctx.stroke();
  }
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#faf6ee';
  ctx.fillRect(mid - 2.5, 0, 5, H); // the shaft
  tex.needsUpdate = true;
  return tex;
}

// A squat cut-glass inkwell with a brass collar and dark ink in it.
function makeInkwell() {
  const g = new THREE.Group();
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x14241d, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.03, metalness: 0.1 });
  const body = mesh(turned([[0, 0], [0.25, 0], [0.27, 0.03], [0.27, 0.2], [0.22, 0.26], [0.12, 0.29], [0.1, 0.3], [0, 0.3]], 8), glass);
  body.receiveShadow = true;
  const collar = mesh(turned([[0.095, 0], [0.12, 0], [0.12, 0.06], [0.1, 0.07], [0.085, 0.07], [0.085, 0.01]], 32), new THREE.MeshStandardMaterial({ color: 0xc9a25a, metalness: 1, roughness: 0.3 }), 0.29);
  const ink = mesh(new THREE.CircleGeometry(0.086, 24).rotateX(-Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: 0x05070c, roughness: 0.05, clearcoat: 1 }), 0.33);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.36, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false }));
  shadow.position.y = 0.002;
  g.add(body, collar, ink, shadow);
  return g;
}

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
    this.metal = metal;
    // the pen (see setPen): its origin is the tip, the barrel runs up from there
    const pen = this.pen = new THREE.Group();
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
    this.setPen('ballpoint');
  }

  // pencil · ballpoint · fountain (pen) · quill (with its inkwell) · none: the moves just appear
  setPen(type) {
    if (type === this.penType) return;
    this.penType = type;
    this.wgen++; this.pgen++;
    clearTimeout(this.penTimer);
    for (const m of this.pen.children) m.traverse((o) => { o.geometry?.dispose(); if (o.material && o.material !== this.metal) { o.material.map?.dispose(); o.material.dispose(); } });
    this.pen.clear();
    if (type !== 'none') this.pen.add(makePen(type, this.metal));
    this.pen.visible = type !== 'none';
    const quill = type === 'quill';
    if (quill && !this.inkwell) { this.inkwell = makeInkwell(); this.inkwell.position.copy(INKWELL); this.group.add(this.inkwell); }
    if (this.inkwell) this.inkwell.visible = quill;
    this.penRest = quill ? QUILL_REST : PEN_REST;
    this.pen.position.copy(this.penRest.pos);
    this.pen.quaternion.copy(this.penRest.quat);
    setInk(type);
    this.redraw();
  }

  // Draw the printed pages again (a new ink).
  redraw() {
    for (const t of this.pool) t.drawn = '';
    this.assign();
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

  // data: { id, sheets, white, black, date, info, opening, sans, current, result, stamp, struck }. Away from reading
  // mode the open page follows the newest (or replayed) move, turning pages over as the game goes on. In a game in
  // progress the pen brings the paper up to date: it crosses out (or rubs out) moves taken back, newest first, writes
  // the new moves and the opening's name when it changed. The diff is taken against what the paper shows, so a write
  // cut short by the next move is finished by the next one. A new sheet (sheets) crumples the old one up first.
  draw(data, animate = true) {
    if (data.puzzle) return this.drawPuzzle(data, animate);
    if (this.writing && JSON.stringify(data) === JSON.stringify(this.latest)) return; // nothing new: the pen goes on
    const shown = this.latest?.puzzle ? null : this.data, ply = data.sans.length - 1;
    const live = animate && this.group.visible && !!shown && shown.id === data.id && data.current < 0 && shown.current < 0;
    const fresh = live && (shown.sheets ?? 1) !== (data.sheets ?? 1);
    let jobs = [];
    if (live && !fresh) {
      const len = (d, p) => d.struck?.[p]?.length ?? 0;
      const plies = Array.from({ length: Math.max(data.sans.length, shown.sans.length) }, (_, p) => p);
      const strikes = plies.filter((p) => len(data, p) > len(shown, p)).reverse().map((p) => ({ ply: p, strike: true }));
      const first = plies.find((p) => p < data.sans.length && data.sans[p] !== shown.sans[p]);
      const writes = first == null ? [] : plies.slice(first, data.sans.length).map((p) => ({ ply: p }));
      jobs = strikes.length > 6 || writes.length > 2 ? [] : [...strikes, ...writes];
      if (jobs.length && data.opening !== shown.opening) jobs.push({ opening: shown.opening || '' });
    }
    this.latest = data;
    this.wgen++;
    this.writing = jobs.length > 0;
    if (fresh) this.crumple(); // the ball takes the old page's print along
    // until the pen gets there the paper shows what it showed (as far as the moves still stand)
    if (jobs.length) this.data = { ...shown, result: '', stamp: '', current: -1, pages: pageCount(data.sans.length) };
    else this.data = data;
    const n = pageCount(data.sans.length);
    if (n !== this.pages.length) {
      while (this.pages.length < n) this.addPage();
      while (this.pages.length > n) { const p = this.pages.pop(); this.hinge.remove(p.front, p.back); p.geo.dispose(); }
      this.settle(Math.min(this.shown, n - 1));
    }
    const focus = data.current >= 0 ? data.current : ply;
    this.assign();
    if (!this.reading) this.go(pageOfPly(Math.max(0, focus)), animate && this.group.visible);
    if (jobs.length) this.write(data, jobs);
  }

  // What the paper shows once a job of write() is done: the move written, crossed out or the opening renamed.
  inked(data, j) {
    const d = this.data;
    if (j.opening != null) return { ...d, opening: data.opening };
    if (j.strike) return { ...d, sans: d.sans.slice(0, j.ply), struck: { ...d.struck, [j.ply]: data.struck[j.ply] } };
    return { ...d, sans: [...d.sans.slice(0, j.ply), data.sans[j.ply]] };
  }

  // The training sheet (see drawPuzzle in paper.js): one page. The pen writes each new move of the tries and crosses
  // out (rubs out) the ones taken back; a solved puzzle gets the stamp. A full sheet is crumpled up first.
  drawPuzzle(data, animate) {
    const prev = this.latest?.puzzle && this.latest.key === data.key ? this.latest : null;
    this.latest = data;
    this.wgen++;
    while (this.pages.length > 1) { const p = this.pages.pop(); this.hinge.remove(p.front, p.back); p.geo.dispose(); }
    if (!this.pages.length) this.addPage();
    if (this.shown || this.goal) this.settle(0);
    if (!prev || !animate || !this.group.visible) { this.data = data; this.assign(); return; }
    const was = new Map(prev.rows.flatMap((r) => r.entries).map((e) => [e.id, e])), all = data.rows.flatMap((r) => r.entries);
    const jobs = [
      ...all.filter((e) => e.struck && was.has(e.id) && !was.get(e.id).struck).reverse().map((e) => ({ id: e.id, strike: true })),
      ...all.filter((e) => !was.has(e.id)).map((e) => ({ id: e.id })),
      ...(data.stamp && !prev.stamp ? [{ stamp: true }] : []),
    ];
    if (data.sheet !== prev.sheet) this.crumple(); // the ball takes the old page's print along
    // until the pen gets there the sheet shows what was there before
    this.data = { ...data, stamp: prev.stamp && data.stamp, rows: data.rows.map((r) => ({ ...r, entries: r.entries.map((e) => ({ ...e, hidden: !was.has(e.id), struck: was.get(e.id)?.struck ?? false })) })) };
    this.assign();
    if (jobs.length) this.write(data, jobs);
  }

  // The open page crumpled into a ball, which drops onto the table beside the clipboard and fades away.
  crumple() {
    const t = this.pool.find((x) => x.page === this.shown);
    if (!t) return;
    const snap = document.createElement('canvas');
    snap.width = t.c.width; snap.height = t.c.height;
    snap.getContext('2d').drawImage(t.c, 0, 0);
    const tex = new THREE.CanvasTexture(snap);
    tex.colorSpace = THREE.SRGBColorSpace;
    const geo = new THREE.PlaneGeometry(PAPER_W, PAPER_H, 14, 20).rotateX(-Math.PI / 2).translate(0, 0, PAPER_H / 2);
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide, transparent: true });
    const ball = new THREE.Mesh(geo, mat);
    ball.castShadow = true;
    ball.position.y = (this.pages.length - 1) * SHEET + 0.002;
    this.hinge.add(ball);
    // every point of the sheet has its place on the ball: round about where it lay, at a jagged radius
    const pos = geo.attributes.position, n = pos.count, flat = Float32Array.from(pos.array), aim = new Float32Array(n * 3), R = 0.34;
    const c = new THREE.Vector3(0, 0.3, PAPER_H / 2), v = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      const a = (flat[i * 3] / PAPER_W + 0.5) * Math.PI * 2.6, b = (flat[i * 3 + 2] / PAPER_H) * Math.PI;
      v.set(Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a));
      v.x += Math.sin(i * 12.99) * 0.55; v.y += Math.sin(i * 78.23) * 0.55; v.z += Math.sin(i * 37.71) * 0.55;
      v.normalize().multiplyScalar(R * (0.72 + 0.28 * Math.abs(Math.sin(i * 4.7))));
      aim.set([v.x, v.y, v.z], i * 3);
    }
    this.onCrumple?.();
    const shape = (k) => {
      const e = easeInOut(k), wob = Math.sin(Math.PI * k) * 0.22;
      for (let i = 0; i < n; i++) {
        for (let d = 0; d < 3; d++) pos.array[i * 3 + d] = flat[i * 3 + d] + (c.getComponent(d) + aim[i * 3 + d] - flat[i * 3 + d]) * e + Math.sin(i * (7.3 + d) + k * 9) * wob * 0.4;
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();
      geo.computeBoundingSphere();
    };
    (async () => {
      await this.stage.tween(650, shape);
      // from here it moves as one: the ball round its own centre
      geo.translate(-c.x, -c.y, -c.z);
      ball.position.add(c);
      // it lands on the side of the clipboard away from the board (the sheet may stand turned)
      const away = new THREE.Vector3(Math.sign(this.group.position.x) || -1, 0, 0.35).normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), -this.group.rotation.y);
      const from = ball.position.clone(), to = c.clone().addScaledVector(away, 2.4).setY(-0.062 + R * 0.86);
      await this.stage.tween(520, (k) => {
        ball.position.lerpVectors(from, to, k);
        ball.position.y += Math.sin(Math.PI * k) * 0.6 * (1 - k * 0.4);
        ball.rotation.set(k * 2.2, 0, k * 3.1);
      });
      await new Promise((r) => setTimeout(r, 900));
      await this.stage.tween(600, (k) => { mat.opacity = 1 - k; });
      this.hinge.remove(ball);
      geo.dispose(); mat.dispose(); tex.dispose();
      this.stage.invalidate();
    })();
  }

  // The pen comes over from the clip (the quill from its inkwell) and goes along each job's ink in turn, which appears
  // under its tip from left to right: a move ({ ply }), the line through a move taken back ({ ply, strike }; a pencil
  // rubs it out) or the opening's new name ({ opening: the old one }). Then it lifts and, when nothing follows for a
  // while, goes back. Without a pen the ink fades in. Only what is on the open page is drawn so.
  async write(data, jobs) {
    const gen = this.wgen, page = this.goal;
    clearTimeout(this.penTimer);
    await this.turning; // a new page is turned over first
    if (gen !== this.wgen) return;
    const t = this.pool.find((x) => x.page === page);
    const finish = () => {
      if (gen !== this.wgen) return;
      this.writing = false;
      // the texture now shows the page with the move: only a result (and its stamp) is left to draw
      if (t?.page === page) t.drawn = pageKey(data.puzzle ? data : { ...data, result: '', stamp: '' }, page);
      this.data = data;
      this.assign();
      if (this.penType !== 'none') this.penTimer = setTimeout(() => this.penTo(this.penRest, 600, 0.35), 1600);
    };
    if (!t || this.shown !== page) return finish();
    const { c, ctx, tex } = t, W = c.width, H = c.height;
    // the finished page off screen; the texture takes the new ink from it a slice at a time
    const ink = this.ink ??= document.createElement('canvas');
    ink.width = W; ink.height = H;
    const ictx = ink.getContext('2d');
    drawPaper(ictx, W, H, data.puzzle ? data : { ...data, result: '', stamp: '', page });
    const spans = jobs.map((j) => ({ j, ...(j.stamp ? { stamp: stampRect(W, H), x0: 0, x1: 2 } : j.id != null ? trySpan(ictx, data, j.id, W)
      : j.opening != null ? openingSpan(ictx, data.opening || '', j.opening, W)
      : pageOfPly(j.ply) !== page ? null : j.strike ? struckSpan(ictx, j.ply, W, H, data.struck) : inkSpan(ictx, j.ply, data.sans[j.ply], W, H, data.struck)) }));
    // a game's sheet: what is done is on the paper (a draw meanwhile goes on from there); a job off this page is done at once
    const done = (j) => { if (!data.puzzle && !j.stamp) this.data = this.inked(data, j); };
    t.drawn = ''; // half written: any redraw meanwhile starts over from what was there before
    const X = (px) => -PAPER_W / 2 + (px / W) * PAPER_W, Z = (py) => 0.02 - PAPER_H / 2 + (py / H) * PAPER_H;
    const y = 0.062 + (this.pages.length - 1 - page) * SHEET + 0.004;
    const box = (sp) => { const sx = sp.x0 - sp.size * 0.25; return [sx, sp.y - sp.size * 0.95, sp.x1 + sp.size * 0.4 - sx, sp.size * 1.45]; };
    for (const sp of spans) {
      if (!(sp.x1 - sp.x0 > 1)) { done(sp.j); continue; }
      if (sp.stamp) {
        // pressed on at once, with a thud that shakes the clipboard a little
        await this.penTo(this.penRest, 500, 0.35);
        if (gen !== this.wgen) return;
        if (t.page === page) { ctx.drawImage(ink, ...sp.stamp, ...sp.stamp); tex.needsUpdate = true; }
        this.onStamp?.();
        const y0 = this.group.position.y;
        await this.stage.tween(180, (k) => { this.group.position.y = y0 - Math.sin(Math.PI * k) * 0.015; });
        this.group.position.y = y0;
        continue;
      }
      const [sx, sy, sw, sh] = box(sp), zMid = sp.y - sp.size * 0.28;
      if (this.penType === 'none') {
        // no pen: the ink fades in where it belongs
        const before = ctx.getImageData(sx, sy, sw, sh);
        await this.stage.tween(260, (k) => {
          if (gen !== this.wgen || t.page !== page) return;
          ctx.putImageData(before, sx, sy);
          ctx.globalAlpha = k;
          ctx.drawImage(ink, sx, sy, sw, sh, sx, sy, sw, sh);
          ctx.globalAlpha = 1;
          tex.needsUpdate = true;
        });
        if (gen !== this.wgen) return;
        done(sp.j);
        continue;
      }
      await this.penTo({ pos: new THREE.Vector3(X(sp.x0), y, Z(zMid)), quat: PEN_HELD }, 320, 0.3);
      if (gen !== this.wgen) return;
      const pen = this.pen, pg = this.pgen, ms = Math.min(720, 160 + 75 * sp.letters);
      this.onWrite?.(ms);
      // (pages turned while reading can take the texture over: then it just stops)
      await this.stage.tween(ms, (k) => {
        if (gen !== this.wgen || t.page !== page) return;
        const x = sp.x0 + (sp.x1 - sp.x0) * k;
        if (x > sx) { ctx.drawImage(ink, sx, sy, x + sp.size * 0.1 - sx, sh, sx, sy, x + sp.size * 0.1 - sx, sh); tex.needsUpdate = true; }
        // the tip follows the strokes: along the line and up and down through the letters
        if (pg === this.pgen) pen.position.set(X(x), y, Z(zMid + Math.sin(k * sp.letters * Math.PI * 2) * sp.size * 0.22));
      });
      if (gen !== this.wgen) return;
      if (t.page === page) { ctx.drawImage(ink, sx, sy, sw, sh, sx, sy, sw, sh); tex.needsUpdate = true; } // the last stroke
      done(sp.j);
      await this.penTo({ pos: new THREE.Vector3(X(sp.x1) + 0.05, y + 0.2, Z(zMid) + 0.05), quat: PEN_HELD }, 220);
      if (gen !== this.wgen) return;
    }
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

// The chess book (src/book.js), closed: red leather with a gilt title, a ribbon hanging out at the foot.
// setTitle() stamps the title in the language the book is read in; hitTargets open it.
export function makeBook(stage) {
  const g = new THREE.Group(), w = 2.3, d = 3.2, h = 0.5, c = 0.04, z0 = -0.18; // z0: the ribbon makes the front longer
  const leather = new THREE.MeshStandardMaterial({ color: 0x5b1e1c, roughness: 0.62 });
  const edge = texCanvas(4, 96);
  for (let y = 0; y < 96; y++) { edge.ctx.fillStyle = y % 3 ? '#ebe2cc' : '#cfc2a6'; edge.ctx.fillRect(0, y, 4, 1); }
  const pages = new THREE.MeshStandardMaterial({ map: edge.tex, roughness: 0.95 });
  const plate = new RoundedBoxGeometry(w, c, d, 2, 0.012);
  const bottom = new THREE.Mesh(plate, leather), top = new THREE.Mesh(plate, leather);
  bottom.position.set(0, c / 2, z0); top.position.set(0, h - c / 2, z0);
  const spine = new THREE.Mesh(new RoundedBoxGeometry(0.07, h, d, 2, 0.03), leather);
  spine.position.set(-w / 2 + 0.035, h / 2, z0);
  const block = new THREE.Mesh(new THREE.BoxGeometry(w - 0.12, h - 2 * c, d - 0.12), pages);
  block.position.set(0.04, h / 2, z0);
  // the ribbon leaves the pages at the foot and drops onto the table
  const silk = new THREE.MeshStandardMaterial({ color: 0x8e2b21, roughness: 0.45 });
  const foot = z0 + (d - 0.12) / 2, fall = 0.28, run = 0.26;
  const slope = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.006, Math.hypot(fall, run)), silk);
  slope.position.set(0.55, fall / 2 + 0.004, foot + run / 2);
  slope.rotation.x = Math.atan2(fall, run);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.006, 0.18), silk);
  tail.position.set(0.55, 0.0035, foot + run + 0.09);
  const cover = texCanvas(512, 712);
  const gilt = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.06, d - 0.06).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({
    map: cover.tex, emissiveMap: cover.tex, emissive: 0x6b5326, transparent: true, alphaTest: 0.25, metalness: 0.55, roughness: 0.32,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); // a glow of its own: the room's dark ceiling would make pure metal look brown
  gilt.position.set(0.02, h + 0.001, z0);
  const parts = [bottom, top, spine, block, slope, tail];
  for (const m of parts) m.castShadow = m.receiveShadow = true;
  const shadow = stage.blobShadow(3.1, 4.1);
  shadow.position.set(0, 0.003, z0);
  g.add(...parts, gilt, shadow);
  g.hitTargets = [...parts, gilt];
  g.setTitle = (title) => document.fonts.load('600 60px "Cormorant Garamond"').catch(() => {}).then(() => {
    drawCover(cover.ctx, 512, 712, title);
    cover.tex.needsUpdate = true;
    stage.invalidate();
  });
  return g;
}

// A banker's lamp: a brass foot and stem, the green glass shade over the bulb, its light falling forward (towards -x).
// light(on) switches it. With `spot` it brings its own light, which stands in the scene itself and not in the group:
// a light that came and went with the lamp would have every material's shader built again; place() moves it along.
export function makeLamp(stage, spot = false) {
  const g = new THREE.Group();
  const brass = new THREE.MeshStandardMaterial({ color: 0xc69b4c, metalness: 1, roughness: 0.25, envMapIntensity: 1 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x0e5a34, roughness: 0.18, clearcoat: 1, metalness: 0.1, side: THREE.DoubleSide, emissive: 0x0b3a20, emissiveIntensity: 0.35 });
  const part = (geo, mat, x, y) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, 0); m.castShadow = m.receiveShadow = true; return m; };
  const shade = part(new THREE.CylinderGeometry(0.6, 0.6, 1.7, 40, 1, true, 0, Math.PI).rotateZ(Math.PI / 2), glass, -0.25, 2.25);
  shade.rotation.y = Math.PI / 2;
  shade.scale.set(1, 1, 0.55);
  const parts = [part(new THREE.CylinderGeometry(0.42, 0.5, 0.16, 40), brass, 0, 0.08), part(new THREE.CylinderGeometry(0.04, 0.04, 2.1, 12), brass, 0, 1.2),
    shade, part(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 8), brass, 0, 2.2)];
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 10), new THREE.MeshStandardMaterial({ color: 0x8c8474, emissive: 0xffd59a, emissiveIntensity: 0 }));
  bulb.position.set(-0.25, 2.02, 0);
  g.add(...parts, bulb);
  g.hitTargets = parts;
  const lit = spot && new THREE.SpotLight(0xffd59a, 0, 26, 1.0, 0.9, 1);
  if (lit) {
    stage.scene.add(lit, lit.target);
    g.place = () => {
      g.updateMatrixWorld(true);
      lit.position.copy(g.localToWorld(new THREE.Vector3(-0.3, 1.95, 0)));
      lit.target.position.copy(g.localToWorld(new THREE.Vector3(-7, 0, 0)));
      lit.target.updateMatrixWorld();
      stage.invalidate();
    };
  }
  g.light = (on) => {
    glass.emissiveIntensity = on ? 0.9 : 0.12;
    bulb.material.emissiveIntensity = on ? 2.4 : 0;
    if (lit) lit.intensity = on ? 46 : 0;
    stage.invalidate();
  };
  return g;
}

// A gilt frame on a stand, leaning back a little, with the player's newest certificate in it. setCert({ head, title,
// awarded, date }) draws it (date missing: none earned yet); face(flip) turns it to a player on the other side.
export function makeFrame(stage) {
  const g = new THREE.Group(), turn = new THREE.Group(), lean = new THREE.Group(), w = 2.5, h = 1.92, d = 0.1, b = 0.17, a = 0.24;
  const gold = new THREE.MeshStandardMaterial({ color: 0xc9a04a, metalness: 0.75, roughness: 0.3, emissive: 0x4a3510 });
  const bar = (bw, bh, x, y) => { const m = new THREE.Mesh(new RoundedBoxGeometry(bw, bh, d, 2, 0.03), gold); m.position.set(x, y, 0); return m; };
  const bars = [bar(w, b, 0, b / 2), bar(w, b, 0, h - b / 2), bar(b, h, -w / 2 + b / 2, h / 2), bar(b, h, w / 2 - b / 2, h / 2)];
  const wood = new THREE.MeshStandardMaterial({ color: 0x3a2516, roughness: 0.8 });
  const back = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, h - 0.06, 0.03), wood);
  back.position.set(0, h / 2, -d / 2 + 0.015);
  const paper = texCanvas(640, 480);
  const pic = new THREE.Mesh(new THREE.PlaneGeometry(w - 2 * b + 0.02, h - 2 * b + 0.02), new THREE.MeshStandardMaterial({ map: paper.tex, roughness: 0.9 }));
  pic.position.set(0, h / 2, -d / 2 + 0.035);
  lean.add(...bars, back, pic);
  lean.rotation.x = -a; // the bottom edge stands on the table, the top leans back onto the stand
  // the stand: from the middle of the back down to the table behind
  const py = 0.6 * h, top = [py * Math.cos(a), -py * Math.sin(a) - (d / 2) * Math.cos(a)], foot = top[1] - 0.6;
  const stand = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.025, Math.hypot(top[0], top[1] - foot)), wood);
  stand.position.set(0, top[0] / 2, (top[1] + foot) / 2);
  stand.rotation.x = -Math.atan2(top[0], top[1] - foot);
  const parts = [...bars, back, stand];
  for (const m of parts) m.castShadow = m.receiveShadow = true;
  const shadow = stage.blobShadow(3, 1.6);
  shadow.position.set(0, 0.003, -0.35);
  turn.add(lean, stand, shadow);
  g.add(turn);
  g.face = (flip) => { turn.rotation.y = flip ? Math.PI : 0; stage.invalidate(); };
  let shown = '';
  g.setCert = (c) => {
    const key = JSON.stringify(c);
    if (key === shown) return;
    shown = key;
    Promise.all(['600 46px "Cormorant Garamond"', '700 30px Caveat', '500 20px Jost'].map((f) => document.fonts.load(f).catch(() => {}))).then(() => {
      if (shown !== key) return;
      drawCert(paper.ctx, 640, 480, c);
      paper.tex.needsUpdate = true;
      stage.invalidate();
    });
  };
  return g;
}

// A certificate as on the statistics wall: printed head, the milestone, the date by hand, a signature and a red seal.
function drawCert(ctx, W, H, c) {
  ctx.fillStyle = '#fbf6e8';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#b48a3c';
  ctx.lineWidth = 7; ctx.strokeRect(26, 26, W - 52, H - 52);
  ctx.lineWidth = 2; ctx.strokeRect(40, 40, W - 80, H - 80);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#8a6418';
  ctx.font = '500 22px Jost, sans-serif';
  ctx.letterSpacing = '6px';
  ctx.fillText(c.head.toUpperCase(), W / 2, 128);
  ctx.letterSpacing = '0px';
  ctx.fillStyle = '#2b2219';
  ctx.font = '600 46px "Cormorant Garamond", Georgia, serif';
  const lines = [];
  for (const word of c.title.split(' ')) {
    const l = lines.length ? `${lines.at(-1)} ${word}` : word;
    if (lines.length && ctx.measureText(l).width <= W - 150) lines[lines.length - 1] = l; else lines.push(word);
  }
  lines.forEach((l, i) => ctx.fillText(l, W / 2, 205 + (i - (lines.length - 1) / 2) * 50));
  if (!c.date) return;
  ctx.font = '500 20px Jost, sans-serif';
  ctx.fillStyle = '#6b6155';
  const lead = c.awarded + '  ', lw = ctx.measureText(lead).width;
  ctx.font = '700 32px Caveat, cursive';
  const x0 = W / 2 - (lw + ctx.measureText(c.date).width) / 2;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#1d2c5c';
  ctx.fillText(c.date, x0 + lw, 300);
  ctx.font = '500 20px Jost, sans-serif';
  ctx.fillStyle = '#6b6155';
  ctx.fillText(lead, x0, 300);
  ctx.font = '700 38px Caveat, cursive';
  ctx.fillStyle = '#1d2c5c';
  ctx.fillText('M. Chess', 84, H - 76);
  const seal = ctx.createRadialGradient(W - 112, H - 104, 4, W - 104, H - 96, 40);
  seal.addColorStop(0, '#d9584e'); seal.addColorStop(1, '#9b1f1a');
  ctx.fillStyle = seal;
  ctx.beginPath(); ctx.arc(W - 104, H - 96, 38, 0, Math.PI * 2); ctx.fill();
}

// The cover's gilding: a double frame, the book's king and the title, each with a darker edge as if stamped in.
function drawCover(ctx, W, H, title) {
  const stamp = (draw) => {
    ctx.save(); ctx.translate(2, 3); ctx.fillStyle = ctx.strokeStyle = 'rgba(92, 58, 18, 0.7)'; draw(); ctx.restore();
    ctx.fillStyle = ctx.strokeStyle = '#e4c372'; draw();
  };
  ctx.clearRect(0, 0, W, H);
  stamp(() => { ctx.lineWidth = 5; ctx.strokeRect(30, 30, W - 60, H - 60); ctx.lineWidth = 2; ctx.strokeRect(44, 44, W - 88, H - 88); });
  stamp(() => {
    ctx.save(); ctx.translate(W / 2 - 55, 120); ctx.scale(1.1, 1.1);
    for (const p of [...GLYPHS.K.parts, PLINTH]) ctx.fill(new Path2D(p));
    ctx.restore();
  });
  // the title in as few lines as fit
  ctx.font = '600 60px "Cormorant Garamond", Georgia, serif';
  ctx.textAlign = 'center';
  const lines = [];
  for (const word of title.split(' ')) {
    const l = lines.length ? `${lines.at(-1)} ${word}` : word;
    if (lines.length && ctx.measureText(l).width <= W - 150) lines[lines.length - 1] = l; else lines.push(word);
  }
  const y0 = 390 - (lines.length - 1) * 34;
  stamp(() => {
    lines.forEach((l, i) => ctx.fillText(l, W / 2, y0 + i * 68));
    ctx.fillRect(W / 2 - 40, y0 + (lines.length - 1) * 68 + 46, 80, 3);
  });
}
