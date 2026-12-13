// The marble set, the studio light and the table wood, all CC0 from polyhaven.com:
// model "Chess Set" by Riley Queen, HDRI "Monochrome Studio 02", texture "Wood Table 001".
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING } from '../engine/chess.js';

const SCALE = 1 / 0.058; // the model's squares are 58 mm, ours are 1 unit
const TYPES = { pawn: PAWN, knight: KNIGHT, bishop: BISHOP, rook: ROOK, queen: QUEEN, king: KING };
const TEXTURES = ['pieces_white', 'pieces_black', 'board', 'table'];

// Filled by loadAssets(): height and base radius per piece type, in board units.
export const PIECE_HEIGHT = {}, PIECE_RADIUS = {};

const loadImage = (url) => new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = () => reject(new Error('could not load ' + url));
  img.src = url;
});

export async function loadAssets() {
  const files = TEXTURES.flatMap((n) => ['diff', 'nor_gl', 'arm'].map((k) => `${n}_${k}`));
  const [gltf, hdr, ...imgs] = await Promise.all([
    new GLTFLoader().loadAsync('./models/chess_set.gltf'),
    new HDRLoader().loadAsync('./models/studio.hdr'),
    ...files.map((f) => loadImage(`./models/textures/${f}.jpg`)),
  ]);
  const images = Object.fromEntries(files.map((f, i) => [f, imgs[i]]));

  const geometries = {};
  let board = null;
  for (const node of gltf.scene.children) {
    const parts = [];
    node.traverse((m) => {
      if (!m.isMesh) return;
      const g = m.geometry.clone();
      if (g.attributes.uv1) g.deleteAttribute('uv1');
      parts.push(g);
    });
    const g = parts.length > 1 ? mergeGeometries(parts) : parts[0];
    g.scale(SCALE, SCALE, SCALE);
    g.computeBoundingBox();
    if (node.name === 'board') {
      g.rotateY(Math.PI); // the model has white at -z; ours sits at +z (a1 stays dark)
      g.translate(0, -g.boundingBox.max.y, 0); // playing surface at y = 0
      g.computeBoundingBox();
      board = g;
    } else {
      const type = TYPES[node.name];
      geometries[type] = g;
      PIECE_HEIGHT[type] = g.boundingBox.max.y;
      PIECE_RADIUS[type] = Math.max(g.boundingBox.max.x, -g.boundingBox.min.x);
    }
  }
  hdr.mapping = THREE.EquirectangularReflectionMapping;
  return { geometries, board, images, hdr };
}

// Textures for one quality level. Low quality gets 1k copies to spare weak GPUs' memory.
export async function makeTextures(images, size) {
  const out = {};
  await Promise.all(Object.entries(images).map(async ([name, img]) => {
    const src = size < img.width ? await createImageBitmap(img, { resizeWidth: size, resizeHeight: size, resizeQuality: 'high' }) : img;
    const t = new THREE.Texture(src);
    t.flipY = false; // glTF UV convention
    t.colorSpace = name.endsWith('_diff') ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.anisotropy = 8;
    t.needsUpdate = true;
    out[name] = t;
  }));
  return out;
}
