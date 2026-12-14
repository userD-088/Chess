// The "modern" piece style: turned shapes of our own (lathe profiles), a horse head cut from a thick board for the
// knight. Same footprint and roughly the same heights as the classic set, so shadows, toppling and the promotion
// picker work unchanged. Sizes are board units (a square is 1).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING } from '../engine/chess.js';

const SEG = 56;
const lathe = (pts) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), SEG);
// points on a circle in the profile plane, angles in degrees (0 = outwards, 90 = up)
const arc = (cy, r, a0, a1, n = 14) => Array.from({ length: n + 1 }, (_, i) => {
  const a = THREE.MathUtils.degToRad(a0 + ((a1 - a0) * i) / n);
  return [Math.max(0, Math.cos(a) * r), cy + Math.sin(a) * r];
});
// the shared foot: a rounded disc of radius R with a cove leading up into the body
const foot = (R) => [[0, 0], [R - 0.025, 0], [R - 0.008, 0.008], [R, 0.026], [R, 0.072], [R - 0.008, 0.09], [R - 0.03, 0.1], [R - 0.07, 0.106], [R * 0.7, 0.125]];
// a thin ring where the body meets the head
const collar = (y, r, inner) => [[r - 0.02, y - 0.015], [r, y], [r, y + 0.02], [r - 0.02, y + 0.035], [inner, y + 0.05]];

function merge(parts) {
  const g = mergeGeometries(parts.map((p) => (p.index ? p.toNonIndexed() : p)));
  parts.forEach((p) => p.dispose());
  return g;
}

function pawn() {
  return lathe([...foot(0.25), [0.135, 0.16], [0.112, 0.24], [0.097, 0.42], ...collar(0.47, 0.155, 0.085), [0.078, 0.545], ...arc(0.725, 0.18, -64, 90, 18)]);
}

function rook() {
  const body = lathe([...foot(0.317), [0.205, 0.17], [0.19, 0.3], [0.18, 0.5], [0.186, 0.66], [0.215, 0.73], [0.25, 0.77], [0.258, 0.8],
    [0.258, 0.93], [0.248, 0.945], [0.172, 0.945], [0.166, 0.93], [0.166, 0.885], [0, 0.885]]);
  // six merlons around the rim
  const merlons = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6, m = new RoundedBoxGeometry(0.135, 0.1, 0.084, 2, 0.018);
    m.translate(0, 0.99, 0.212);
    m.rotateY(a);
    return m;
  });
  return merge([body, ...merlons]);
}

function bishop() {
  // a slim drop for the head, a small bead on its tip
  const drop = Array.from({ length: 21 }, (_, i) => {
    const t = 0.06 + (0.94 * i) / 20;
    return [Math.max(0.03, 0.158 * Math.pow(Math.sin(Math.PI * t), 0.85) * (1 - 0.3 * t)), 0.79 + 0.5 * t];
  });
  return lathe([...foot(0.278), [0.15, 0.17], [0.128, 0.26], [0.104, 0.46], [0.091, 0.64], ...collar(0.69, 0.15, 0.08), ...drop,
    [0.024, 1.3], ...arc(1.36, 0.062, -68, 90, 12)]);
}

function queen() {
  const body = lathe([...foot(0.35), [0.205, 0.18], [0.168, 0.35], [0.126, 0.6], [0.11, 0.8], ...collar(0.85, 0.18, 0.1),
    [0.11, 0.95], [0.15, 1.08], [0.208, 1.22], [0.236, 1.27], [0.232, 1.292], [0.19, 1.284], [0.1, 1.305], [0.045, 1.31], [0.04, 1.36], [0, 1.36]]);
  const beads = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2, b = new THREE.SphereGeometry(0.042, 14, 10);
    b.translate(Math.sin(a) * 0.212, 1.3, Math.cos(a) * 0.212);
    return b;
  });
  const top = new THREE.SphereGeometry(0.085, 24, 16);
  top.translate(0, 1.43, 0);
  return merge([body, ...beads, top]);
}

function king() {
  const body = lathe([...foot(0.359), [0.215, 0.18], [0.18, 0.35], [0.136, 0.62], [0.121, 0.85], ...collar(0.9, 0.19, 0.11),
    [0.122, 1.0], [0.17, 1.17], [0.206, 1.25], [0.206, 1.28], [0.17, 1.302], [0.08, 1.322], [0, 1.326]]);
  const upright = new RoundedBoxGeometry(0.078, 0.31, 0.078, 2, 0.02);
  upright.translate(0, 1.465, 0);
  const bar = new RoundedBoxGeometry(0.225, 0.072, 0.078, 2, 0.02);
  bar.translate(0, 1.52, 0);
  return merge([body, upright, bar]);
}

// The knight's head faces +z, like the classic model's.
function knight() {
  const plinth = lathe([...foot(0.334), [0.225, 0.16], [0.22, 0.2], [0, 0.2]]);
  const s = new THREE.Shape();
  s.moveTo(-0.16, 0.2);
  s.bezierCurveTo(-0.27, 0.5, -0.25, 0.86, -0.1, 1.11); // the mane along the back of the neck
  s.lineTo(-0.025, 1.2);
  s.lineTo(0.005, 1.29); // ear
  s.lineTo(0.06, 1.17);
  s.quadraticCurveTo(0.14, 1.14, 0.2, 1.06); // forehead
  s.lineTo(0.33, 0.87); // nose
  s.quadraticCurveTo(0.38, 0.8, 0.335, 0.745); // muzzle
  s.lineTo(0.24, 0.715);
  s.quadraticCurveTo(0.1, 0.695, 0.1, 0.56); // jaw back to the throat
  s.bezierCurveTo(0.12, 0.42, 0.2, 0.34, 0.17, 0.2); // chest
  s.lineTo(-0.16, 0.2);
  const depth = 0.2;
  let head = new THREE.ExtrudeGeometry(s, { depth, curveSegments: 18, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.055, bevelSegments: 6 });
  head.translate(0, 0, -depth / 2);
  head.rotateY(-Math.PI / 2); // shape x → board z (forwards), extrusion → board x (sideways)
  // narrower towards the muzzle and the ear, so it reads as a carved head rather than a cut-out board
  const p = head.attributes.position, sm = THREE.MathUtils.smoothstep;
  for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 - 0.4 * sm(p.getZ(i), 0, 0.36)) * (1 - 0.3 * sm(p.getY(i), 1.05, 1.3)));
  // one smooth surface over the rounded edges (the modern materials texture by position, so no UVs are needed)
  head.deleteAttribute('uv');
  head.deleteAttribute('normal');
  head = mergeVertices(head, 1e-4);
  head.computeVertexNormals();
  plinth.deleteAttribute('uv');
  return merge([plinth, head]);
}

export function modernPieces() {
  const geometries = { [PAWN]: pawn(), [KNIGHT]: knight(), [BISHOP]: bishop(), [ROOK]: rook(), [QUEEN]: queen(), [KING]: king() };
  for (const g of Object.values(geometries)) { g.computeBoundingBox(); g.computeBoundingSphere(); }
  // the foot's radius: shadows and the toppling king roll over this rim
  const radius = { [PAWN]: 0.25, [KNIGHT]: 0.334, [BISHOP]: 0.278, [ROOK]: 0.317, [QUEEN]: 0.35, [KING]: 0.359 };
  return { geometries, radius };
}
