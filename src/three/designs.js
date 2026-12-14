// Designs the player can choose: the pieces' style and material, the board (with the props' bodies) and the table.
// Marble uses the model's own textures; every other look is a material plus textures drawn here.
import * as THREE from 'three';

export const PIECE_STYLES = ['classic', 'modern'];
export const PIECE_SETS = ['marble', 'wood', 'metal', 'glass', 'plastic'];
export const BOARD_SETS = ['marble', 'wood', 'tournament', 'glass'];
export const TABLE_SETS = ['walnut', 'oak', 'felt', 'cloth', 'slate'];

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

// The table top. wood: the photo's grain and relief stay (normal and roughness maps), only its colour changes.
export function tableLook(set, img) {
  switch (set) {
    case 'oak': return once('t-oak', () => ({ map: texture(toned(img, 0x3b2717, 0xc79d6a), { repeat: 9 }), color: 0xffffff, roughness: 0.5, coat: 0.35, wood: true }));
    case 'felt': return once('t-felt', () => ({ map: texture(speckled(0x15251d, 26, 512), { repeat: 40 }), color: 0xffffff, roughness: 1, coat: 0 }));
    case 'cloth': return once('t-cloth', () => ({ map: texture(speckled(0x1b2228, 22, 512), { repeat: 40 }), color: 0xffffff, roughness: 1, coat: 0 }));
    case 'slate': return once('t-slate', () => ({ map: texture(speckled(0x141517, 14, 1024, 160), { repeat: 9 }), color: 0xffffff, roughness: 0.6, coat: 0.25 }));
    default: return null; // walnut: the photo's own dark varnished wood
  }
}

// Walnut for the analog clock's case, cut from the table photo.
export const walnut = (img) => once('walnut', () => texture(toned(img, 0x170a05, 0x6a3a1f, 512), { repeat: 1 }));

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

// Marble for the modern pieces (the classic ones bring their own photographed stone): turbulent veins, drawn once.
function marbleImage(dark, size = 512) {
  const c = canvas(size), ctx = c.getContext('2d'), img = ctx.createImageData(size, size), a = img.data, N = 32;
  let seed = dark ? 7 : 3;
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const grid = Float32Array.from({ length: N * N }, rand);
  const noise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
    const g = (i, j) => grid[(j & (N - 1)) * N + (i & (N - 1))];
    return (g(xi, yi) * (1 - su) + g(xi + 1, yi) * su) * (1 - sv) + (g(xi, yi + 1) * (1 - su) + g(xi + 1, yi + 1) * su) * sv;
  };
  const turb = (x, y) => { let t = 0, f = 1; for (let o = 0; o < 5; o++, f *= 2) t += noise(x * f, y * f) / f; return t; };
  const [base, vein] = dark ? [[30, 30, 33], [150, 150, 156]] : [[236, 226, 208], [138, 128, 116]];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * 6, v = (y / size) * 6, t = turb(u, v);
      const s = Math.abs(Math.sin(u * 1.3 + v * 0.5 + t * 4.2));
      const k = Math.pow(1 - s, 14) * 0.85 + Math.pow(1 - s, 3) * 0.12; // a sharp vein with a soft halo
      const cloud = (noise(u * 0.7 + 9, v * 0.7) - 0.5) * (dark ? 14 : 18);
      const i = (y * size + x) * 4;
      for (let j = 0; j < 3; j++) a[i + j] = base[j] + (vein[j] - base[j]) * k + cloud;
      a[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

// Samples a texture by the piece's own coordinates: one block of stone per piece, whatever its shape's UVs.
function carved(m) {
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vStone;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvStone = position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vStone;')
      .replace('#include <map_fragment>', 'diffuseColor.rgb *= texture2D(map, vec2(vStone.x * 0.55 + vStone.z * 0.3 + 0.5, vStone.y * 0.42 + 0.08)).rgb;');
  };
  m.customProgramCacheKey = () => 'carved';
  return m;
}

// One side's piece material. tex: the quality level's textures (on the classic shapes their normal and AO maps keep
// the carving on every material). style 'modern': shapes of our own, which those maps don't fit.
export function pieceMaterial(set, white, tex, q, img, style = 'classic') {
  const name = white ? 'pieces_white' : 'pieces_black', classic = style !== 'modern';
  const base = classic ? { normalMap: tex[name + '_nor_gl'], normalScale: new THREE.Vector2(1, -1), aoMap: tex[name + '_arm'] } : {};
  const make = (p, coat) => (q > 0
    ? new THREE.MeshPhysicalMaterial({ ...base, ...p, clearcoat: coat, clearcoatRoughness: 0.06 })
    : new THREE.MeshStandardMaterial({ ...base, ...p }));
  switch (set) {
    case 'wood': {
      const map = once(white ? 'p-box' : 'p-ebony', () => texture(white ? toned(img, 0xb4864e, 0xf2d8a8) : toned(img, 0x0d0705, 0x4b2a19), { repeat: 1 }));
      return grained(make({ map, roughness: white ? 0.42 : 0.34 }, 0.5));
    }
    case 'metal': return make({ color: white ? 0xe2e4e8 : 0x6a4526, metalness: 1, roughness: white ? 0.26 : 0.32 }, 0.3);
    // white: frosted, milky crystal that lets some light through · black: clear smoked glass
    case 'glass': return q > 0
      ? new THREE.MeshPhysicalMaterial(white
        ? { ...base, color: 0xf3f5f5, transmission: 0.7, thickness: 1.2, ior: 1.5, roughness: 0.32, attenuationColor: new THREE.Color(0xeef2f2), attenuationDistance: 2.5, clearcoat: 0.6, clearcoatRoughness: 0.1 }
        : { ...base, color: 0xffffff, transmission: 1, thickness: 0.5, ior: 1.5, roughness: 0.07, attenuationColor: new THREE.Color(0x9ea4ac), attenuationDistance: 0.5 })
      : new THREE.MeshStandardMaterial({ ...base, color: white ? 0xe6ebee : 0x3b3f46, roughness: white ? 0.3 : 0.08, transparent: true, opacity: white ? 0.9 : 0.62 });
    case 'plastic': return make({ color: white ? 0xebe4d0 : 0x1b1b1d, roughness: 0.45 }, 0.2);
    default: { // marble, in warm ivory instead of paper white
      if (!classic) {
        const map = once(white ? 'p-marble-w' : 'p-marble-b', () => texture(marbleImage(!white)));
        return carved(q > 0 ? new THREE.MeshPhysicalMaterial({ map, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05 }) : new THREE.MeshStandardMaterial({ map, roughness: 0.4 }));
      }
      const p = { ...base, map: tex[name + '_diff'], roughnessMap: tex[name + '_arm'], metalness: 0, ...(white ? { color: new THREE.Color('#e8d6b8') } : {}) };
      return q > 0 ? new THREE.MeshPhysicalMaterial({ ...p, clearcoat: 1, clearcoatRoughness: 0.05 }) : new THREE.MeshStandardMaterial({ ...p, roughness: 0.55 });
    }
  }
}
