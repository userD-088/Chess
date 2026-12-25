// Designs the player can choose: the pieces' style and material, the board (with the props' bodies) and the table.
// Marble uses the model's own textures; every other look is a material plus textures drawn here.
import * as THREE from 'three';

export const PIECE_STYLES = ['classic', 'modern'];
export const PIECE_SETS = ['marble', 'wood', 'metal', 'glass', 'plastic', 'gold', 'jade'];
export const BOARD_SETS = ['marble', 'wood', 'tournament', 'glass', 'verde', 'carbon'];
export const TABLE_SETS = ['walnut', 'oak', 'felt', 'cloth', 'slate', 'cherry', 'marble', 'leather'];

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

// Flat colour with fine grain: felt, vinyl, frosted glass.
function speckled(hex, amount, size = 512) {
  const c = canvas(size), ctx = c.getContext('2d');
  ctx.fillStyle = '#' + hex.toString(16).padStart(6, '0');
  ctx.fillRect(0, 0, size, size);
  const d = ctx.getImageData(0, 0, size, size), a = d.data;
  for (let i = 0; i < a.length; i += 4) {
    const n = (Math.random() - 0.5) * amount;
    a[i] += n; a[i + 1] += n; a[i + 2] += n;
  }
  ctx.putImageData(d, 0, 0);
  return c;
}

// Value noise that repeats after p cells, so a picture made of it tiles without an edge.
export function lattice(seed, N = 32) {
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const grid = Float32Array.from({ length: N * N }, rand);
  return (x, y, p = N) => {
    const xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
    const g = (i, j) => grid[((j % p) & (N - 1)) * N + ((i % p) & (N - 1))];
    return (g(xi, yi) * (1 - su) + g(xi + 1, yi) * su) * (1 - sv) + (g(xi, yi + 1) * (1 - su) + g(xi + 1, yi + 1) * su) * sv;
  };
}

// A table surface computed point by point, seamless: at(u, v) gives [height 0…1, r, g, b] for u, v in 0…1.
// Returns its colours and the relief (a normal map) of its heights.
function surface(size, depth, at) {
  const map = canvas(size), relief = canvas(size), heights = new Float32Array(size * size);
  const ctx = map.getContext('2d'), img = ctx.createImageData(size, size), a = img.data;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x, [h, r, g, b] = at(x / size, y / size), n = (Math.random() - 0.5) * 7;
    heights[i] = h;
    a[i * 4] = r + n; a[i * 4 + 1] = g + n; a[i * 4 + 2] = b + n; a[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const rtx = relief.getContext('2d'), out = rtx.createImageData(size, size), o = out.data;
  const h = (x, y) => heights[((y + size) % size) * size + ((x + size) % size)];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const nx = (h(x - 1, y) - h(x + 1, y)) * depth, ny = (h(x, y + 1) - h(x, y - 1)) * depth, l = Math.hypot(nx, ny, 1), i = (y * size + x) * 4;
    o[i] = (nx / l * 0.5 + 0.5) * 255; o[i + 1] = (ny / l * 0.5 + 0.5) * 255; o[i + 2] = (1 / l * 0.5 + 0.5) * 255; o[i + 3] = 255;
  }
  rtx.putImageData(out, 0, 0);
  return { map, relief };
}

// Slate: cleft layers that step down softly in flakes, with a fine rough grain and a few pale mineral bands.
function slateImage(size) {
  const noise = lattice(41);
  const fbm = (u, v, p, n) => { let t = 0, f = 1; for (let o = 0; o < n; o++, f *= 2) t += noise(u * p * f, v * p * f, p * f) / f; return t / 2; };
  return surface(size, 2.4, (u, v) => {
    const bend = fbm(u, v, 3, 5), q = bend * 8, f = Math.min(1, Math.max(0, (q % 1 - 0.3) / 0.4)), layer = Math.floor(q) + f * f * (3 - 2 * f);
    const rough = fbm(u, v, 40, 3), band = Math.max(0, 1 - Math.abs(fbm(u + 0.37, v, 4, 5) - 0.5) * 22) * 6;
    const l = 26 + bend * 14 + (layer % 3) * 3 + rough * 14 + band;
    return [layer * 0.22 + bend * 1.6 + rough * 0.5, l * 0.95, l, l * 1.1];
  });
}

// Leather: rounded pebbles with creases between them (the distance to the two nearest of the scattered points).
function leatherImage(size) {
  const noise = lattice(23), jitter = lattice(77, 128), P = 96;
  const point = (i, j, k) => jitter(((i + P) % P) + k * 13, ((j + P) % P) + k * 29, 128);
  return surface(size, 1.3, (u, v) => {
    const x = (u * P + noise(u * 24, v * 24, 24) * 0.9 + P) % P, y = (v * P + noise(u * 24 + 7, v * 24 + 5, 24) * 0.9 + P) % P;
    const xi = Math.floor(x), yi = Math.floor(y);
    let a = 9, b = 9;
    for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) {
      const dx = xi + i + point(xi + i, yi + j, 0) - x, dy = yi + j + point(xi + i, yi + j, 1) - y, d = Math.sqrt(dx * dx + dy * dy);
      if (d < a) { b = a; a = d; } else if (d < b) b = d;
    }
    const e = Math.min(1, (b - a) * 2.4), h = e * (2 - e), tone = 0.94 + 0.12 * noise(u * 5, v * 5, 5);
    const l = (0.38 + 0.62 * h) * tone;
    return [h, 74 * l, 29 * l, 22 * l];
  });
}

// Carbon fibre: a 2/2 twill of tows, n across, each lit along its fibres.
function weave(size, n) {
  const c = canvas(size), ctx = c.getContext('2d'), w = size / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const across = (i + j) % 4 < 2, x = i * w, y = j * w;
    const g = across ? ctx.createLinearGradient(x, y, x, y + w) : ctx.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, '#08090a'); g.addColorStop(0.5, across ? '#34383e' : '#24272c'); g.addColorStop(1, '#08090a');
    ctx.fillStyle = g; ctx.fillRect(x, y, w + 0.5, w + 0.5);
  }
  return c;
}

// Brushed metal: fine streaks one way.
function brushed(hex, size) {
  const c = speckled(hex, 6, size), ctx = c.getContext('2d');
  for (let i = 0; i < size * 3; i++) {
    const y = Math.random() * size, v = Math.random() < 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},${0.03 + Math.random() * 0.05})`;
    ctx.fillRect(0, y, size, 0.6 + Math.random());
  }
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
    // verde antico: cream marble and green, framed in the green
    case 'verde': return once('b-verde', () => ({
      map: boardImage({ light: marbleImage(CREAM, 256), dark: marbleImage(VERDE, 256), frame: marbleImage({ ...VERDE, seed: 11 }, 1024), line: '#d9c9a0' }),
      roughness: 0.16, coat: 1, mirror: 0.3, labels: 'rgba(232,224,200,0.8)',
    }));
    // brushed aluminium and carbon fibre
    case 'carbon': return once('b-carbon', () => ({
      map: boardImage({ light: brushed(0xb9bdc2, 256), dark: weave(256, 16), frame: weave(1024, 80), line: '#9aa0a8' }),
      roughness: 0.3, coat: 1, mirror: 0.25, labels: 'rgba(210,214,220,0.75)',
    }));
    default: return null; // marble: the model's textures
  }
}

const tiled = ({ map, relief }, repeat) => ({ map: texture(map, { repeat }), relief: texture(relief, { srgb: false, repeat }) });

// The table top. wood: the photo's grain and relief stay (normal and roughness maps), only its colour changes.
export function tableLook(set, img) {
  switch (set) {
    case 'oak': return once('t-oak', () => ({ map: texture(toned(img, 0x3b2717, 0xc79d6a), { repeat: 9 }), color: 0xffffff, roughness: 0.5, coat: 0.35, wood: true }));
    case 'felt': return once('t-felt', () => ({ map: texture(speckled(0x15251d, 26, 512), { repeat: 40 }), color: 0xffffff, roughness: 1, coat: 0 }));
    case 'cloth': return once('t-cloth', () => ({ map: texture(speckled(0x1b2228, 22, 512), { repeat: 40 }), color: 0xffffff, roughness: 1, coat: 0 }));
    case 'slate': return once('t-slate', () => ({ ...tiled(slateImage(1024), 6), color: 0xffffff, roughness: 0.62, coat: 0.2 }));
    case 'cherry': return once('t-cherry', () => ({ map: texture(toned(img, 0x2a0d06, 0xb45a3a), { repeat: 9 }), color: 0xffffff, roughness: 0.45, coat: 0.45, wood: true }));
    case 'marble': return once('t-marble', () => ({ map: texture(marbleImage({ ...NERO, vein: [84, 84, 88], seed: 5, tile: true }, 1024), { repeat: 3 }), color: 0xffffff, roughness: 0.22, coat: 0.7 }));
    case 'leather': return once('t-leather', () => ({ ...tiled(leatherImage(1024), 11), color: 0xffffff, roughness: 0.6, coat: 0.15 }));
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
  verde: { color: 0x0f2a1f, roughness: 0.2, metalness: 0, coat: 1 },
  carbon: { color: 0x16181b, roughness: 0.3, metalness: 0.4, coat: 1 },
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

// Marble: turbulent veins, drawn once. For the modern pieces (the classic ones bring their own photographed stone), jade,
// and the verde board and black marble table. base, vein: colours; cloud: how much the ground varies.
const WHITE = { base: [236, 226, 208], vein: [138, 128, 116], cloud: 18, seed: 3 }, NERO = { base: [30, 30, 33], vein: [150, 150, 156], cloud: 14, seed: 7 };
const CREAM = { base: [232, 222, 196], vein: [170, 150, 118], cloud: 16, seed: 13 }, VERDE = { base: [18, 64, 44], vein: [150, 196, 168], cloud: 16, seed: 9 };
const JADE_W = { base: [208, 226, 196], vein: [150, 186, 150], cloud: 26, seed: 17 }, JADE_B = { base: [22, 74, 50], vein: [86, 150, 108], cloud: 22, seed: 19 };
function marbleImage({ base, vein, cloud: cl, seed, tile }, size = 512) {
  const c = canvas(size), ctx = c.getContext('2d'), img = ctx.createImageData(size, size), a = img.data, noise = lattice(seed);
  const turb = (x, y) => { let t = 0, f = 1; for (let o = 0; o < 5; o++, f *= 2) t += noise(x * f, y * f, tile ? 6 * f : 32) / f; return t; };
  const [wu, wv, wc] = tile ? [Math.PI / 2, Math.PI / 3, 4 / 6] : [1.3, 0.5, 0.7]; // a tile holds whole waves
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * 6, v = (y / size) * 6, t = turb(u, v);
      const s = Math.abs(Math.sin(u * wu + v * wv + t * 4.2));
      const k = Math.pow(1 - s, 14) * 0.85 + Math.pow(1 - s, 3) * 0.12; // a sharp vein with a soft halo
      const cloud = (noise(u * wc + 9, v * wc, tile ? 4 : 32) - 0.5) * cl;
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
    // one polished glass for both sides: white is clear crystal with a faint cool tint, black is smoked glass
    case 'glass': {
      const glass = { ...base, transmission: 1, thickness: 1, ior: 1.5, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.03 };
      return q > 0
        ? new THREE.MeshPhysicalMaterial(white
          ? { ...glass, color: 0xf6f8f8, attenuationColor: new THREE.Color(0xe4eaee), attenuationDistance: 2.5 }
          : { ...glass, color: 0xd0d4da, attenuationColor: new THREE.Color(0x3a3f46), attenuationDistance: 2 })
        : new THREE.MeshStandardMaterial({ ...base, color: white ? 0xe8eef0 : 0x2c3036, roughness: 0.08, transparent: true, opacity: 0.85 });
    }
    case 'plastic': return make({ color: white ? 0xebe4d0 : 0x1b1b1d, roughness: 0.45 }, 0.2);
    case 'gold': return make({ color: white ? 0xf0c76c : 0x2c2e33, metalness: 1, roughness: white ? 0.22 : 0.28 }, 0.3); // gold and black chrome
    case 'jade': {
      const map = once(white ? 'p-jade-w' : 'p-jade-b', () => texture(marbleImage(white ? JADE_W : JADE_B)));
      return carved(make({ map, roughness: 0.24 }, 1));
    }
    default: { // marble, in warm ivory instead of paper white
      if (!classic) {
        const map = once(white ? 'p-marble-w' : 'p-marble-b', () => texture(marbleImage(white ? WHITE : NERO)));
        return carved(q > 0 ? new THREE.MeshPhysicalMaterial({ map, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05 }) : new THREE.MeshStandardMaterial({ map, roughness: 0.4 }));
      }
      const p = { ...base, map: tex[name + '_diff'], roughnessMap: tex[name + '_arm'], metalness: 0, ...(white ? { color: new THREE.Color('#e8d6b8') } : {}) };
      return q > 0 ? new THREE.MeshPhysicalMaterial({ ...p, clearcoat: 1, clearcoatRoughness: 0.05 }) : new THREE.MeshStandardMaterial({ ...p, roughness: 0.55 });
    }
  }
}
