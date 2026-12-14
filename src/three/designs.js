// Designs the player can choose: piece sets and board sets (board, table and the props' bodies).
// Marble uses the model's own textures; every other look is a material plus textures drawn here.
import * as THREE from 'three';

export const PIECE_SETS = ['marble', 'wood', 'metal', 'glass', 'plastic'];
export const BOARD_SETS = ['marble', 'wood', 'tournament', 'glass'];

const canvas = (w, h = w) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const rgb = (hex) => [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255];

function texture(c, { srgb = true, repeat = 0 } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); }
  t.anisotropy = 8;
  return t;
}

// The table's wood photo recoloured between two colours (a gradient map): maple, walnut, boxwood, ebony.
function toned(img, dark, light, size = 1024) {
  const c = canvas(size), ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0, size, size);
  const d = ctx.getImageData(0, 0, size, size), a = d.data;
  const lum = (i) => 0.3 * a[i] + 0.59 * a[i + 1] + 0.11 * a[i + 2];
  const sample = [];
  for (let i = 0; i < a.length; i += 4 * 97) sample.push(lum(i));
  sample.sort((x, y) => x - y);
  const lo = sample[Math.floor(sample.length * 0.02)], hi = sample[Math.floor(sample.length * 0.98)];
  const [d0, d1] = [rgb(dark), rgb(light)];
  for (let i = 0; i < a.length; i += 4) {
    const k = Math.min(1, Math.max(0, (lum(i) - lo) / (hi - lo || 1)));
    for (let j = 0; j < 3; j++) a[i + j] = d0[j] + (d1[j] - d0[j]) * k;
  }
  ctx.putImageData(d, 0, 0);
  return c;
}

// Flat colour with fine grain: felt, vinyl, slate, frosted glass.
function speckled(hex, amount, size = 512, blotches = 0) {
  const c = canvas(size), ctx = c.getContext('2d');
  ctx.fillStyle = '#' + hex.toString(16).padStart(6, '0');
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < blotches; i++) { // soft larger patches, e.g. the veins of slate
    const x = Math.random() * size, y = Math.random() * size, r = (0.04 + Math.random() * 0.12) * size;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const v = Math.random() < 0.5 ? 255 : 0;
    g.addColorStop(0, `rgba(${v},${v},${v},0.05)`); g.addColorStop(1, `rgba(${v},${v},${v},0)`);
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  const d = ctx.getImageData(0, 0, size, size), a = d.data;
  for (let i = 0; i < a.length; i += 4) {
    const n = (Math.random() - 0.5) * amount;
    a[i] += n; a[i + 1] += n; a[i + 2] += n;
  }
  ctx.putImageData(d, 0, 0);
  return c;
}

// A board image for planar UVs: the 9.6-unit-wide board with its 8×8 squares; a1 (bottom left) dark.
function boardImage({ light, dark, frame, line }, size = 2048) {
  const c = canvas(size), ctx = c.getContext('2d'), u = size / 9.6, o = 0.8 * u;
  const paint = (src, x, y, w, h, turn) => {
    if (typeof src === 'string') { ctx.fillStyle = src; ctx.fillRect(x, y, w, h); return; }
    const sx = Math.random() * (src.width - w * 0.6), sy = Math.random() * (src.height - h * 0.6);
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    if (turn) { ctx.translate(x + w / 2, y + h / 2); ctx.rotate(Math.PI / 2); ctx.translate(-(x + w / 2), -(y + h / 2)); }
    ctx.drawImage(src, sx, sy, w * 0.6, h * 0.6, x, y, w, h);
    ctx.restore();
  };
  if (typeof frame === 'string') paint(frame, 0, 0, size, size);
  else ctx.drawImage(frame, 0, 0, size, size);
  for (let f = 0; f < 8; f++) for (let r = 0; r < 8; r++) {
    const isDark = (f + r) % 2 === 1;
    paint(isDark ? dark : light, o + f * u, o + r * u, u + 1, u + 1, (f + r) % 2 === 0);
  }
  if (line) { ctx.strokeStyle = line; ctx.lineWidth = 0.035 * u; ctx.strokeRect(o - 0.06 * u, o - 0.06 * u, 8.12 * u, 8.12 * u); }
  const t = texture(c);
  t.flipY = false;
  return t;
}

// Every look except marble, made once per set and kept.
const cache = new Map();
const once = (key, make) => cache.get(key) || cache.set(key, make()).get(key);

export function boardLook(set, img) {
  switch (set) {
    case 'wood': return once('b-wood', () => ({
      map: boardImage({ light: toned(img, 0xa77c4c, 0xf0d6a4), dark: toned(img, 0x2a160c, 0x7a4a2c), frame: toned(img, 0x1d0f08, 0x5c3520), line: '#e8cf9e' }),
      roughness: 0.38, coat: 0.45, mirror: 0.1, labels: 'rgba(240,222,190,0.8)',
    }));
    case 'tournament': return once('b-tournament', () => ({
      map: boardImage({ light: '#e7e2cb', dark: '#5f8656', frame: '#ece7d2', line: 'rgba(70,96,62,0.55)' }),
      roughness: 0.72, coat: 0, mirror: 0.02, labels: 'rgba(52,60,48,0.85)',
    }));
    case 'glass': return once('b-glass', () => ({
      map: boardImage({ light: speckled(0xc9d0d5, 10, 256), dark: speckled(0x14171b, 6, 256), frame: speckled(0x0a0b0d, 4, 512), line: '#7e8790' }),
      roughness: 0.07, coat: 1, mirror: 0.5, labels: 'rgba(214,222,228,0.75)',
    }));
    default: return null; // marble: the model's textures
  }
}

export function tableLook(set) {
  switch (set) {
    case 'wood': return once('t-wood', () => ({ map: texture(speckled(0x15251d, 26, 512), { repeat: 40 }), color: 0xffffff, roughness: 1, coat: 0 }));
    case 'tournament': return once('t-tournament', () => ({ map: texture(speckled(0x1b2228, 22, 512), { repeat: 40 }), color: 0xffffff, roughness: 1, coat: 0 }));
    case 'glass': return once('t-glass', () => ({ map: texture(speckled(0x141517, 14, 1024, 160), { repeat: 9 }), color: 0xffffff, roughness: 0.6, coat: 0.25 }));
    default: return null; // marble: dark varnished wood
  }
}

// Bodies of the chess clock and the clipboard.
export const PROP_LOOK = {
  marble: { color: 0x0b0b0c, roughness: 0.2, metalness: 0, coat: 1 },
  wood: { color: 0x3a2216, roughness: 0.32, metalness: 0, coat: 0.6 },
  tournament: { color: 0x151517, roughness: 0.55, metalness: 0, coat: 0 },
  glass: { color: 0x2a2d31, roughness: 0.28, metalness: 0.7, coat: 0.8 },
};

// Wood pieces: the grain runs through each piece like through the block it was turned from.
function grained(m) {
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vGrain;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGrain = position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vGrain;')
      .replace('#include <map_fragment>', 'diffuseColor.rgb *= texture2D(map, vec2(vGrain.x * 0.45 + vGrain.z * 0.07, vGrain.y * 0.08)).rgb;');
  };
  m.customProgramCacheKey = () => 'grained';
  return m;
}

// One side's piece material. tex: the quality level's textures (normal and AO maps keep the carving on every set).
export function pieceMaterial(set, white, tex, q, img) {
  const name = white ? 'pieces_white' : 'pieces_black';
  const base = { normalMap: tex[name + '_nor_gl'], normalScale: new THREE.Vector2(1, -1), aoMap: tex[name + '_arm'] };
  const make = (p, coat) => (q > 0
    ? new THREE.MeshPhysicalMaterial({ ...base, ...p, clearcoat: coat, clearcoatRoughness: 0.06 })
    : new THREE.MeshStandardMaterial({ ...base, ...p }));
  switch (set) {
    case 'wood': {
      const map = once(white ? 'p-box' : 'p-ebony', () => texture(white ? toned(img, 0xb4864e, 0xf2d8a8) : toned(img, 0x0d0705, 0x4b2a19), { repeat: 1 }));
      return grained(make({ map, roughness: white ? 0.42 : 0.34 }, 0.5));
    }
    case 'metal': return make({ color: white ? 0xe2e4e8 : 0x6a4526, metalness: 1, roughness: white ? 0.26 : 0.32 }, 0.3);
    case 'glass': return q > 0
      ? new THREE.MeshPhysicalMaterial({
        ...base, color: white ? 0xffffff : 0x9aa1ab, transmission: 1, thickness: 0.9, ior: 1.5, roughness: white ? 0.05 : 0.16,
        attenuationColor: new THREE.Color(white ? 0xeef4f7 : 0x121418), attenuationDistance: white ? 5 : 0.45,
      })
      : new THREE.MeshStandardMaterial({ ...base, color: white ? 0xdde6ec : 0x23262c, roughness: 0.1, transparent: true, opacity: white ? 0.6 : 0.85 });
    case 'plastic': return make({ color: white ? 0xebe4d0 : 0x1b1b1d, roughness: 0.45 }, 0.2);
    default: { // marble, in warm ivory instead of paper white
      const p = { ...base, map: tex[name + '_diff'], roughnessMap: tex[name + '_arm'], metalness: 0, ...(white ? { color: new THREE.Color('#e8d6b8') } : {}) };
      return q > 0 ? new THREE.MeshPhysicalMaterial({ ...p, clearcoat: 1, clearcoatRoughness: 0.05 }) : new THREE.MeshStandardMaterial({ ...p, roughness: 0.55 });
    }
  }
}
