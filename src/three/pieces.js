// Staunton-style piece geometry: lathe profiles for the round pieces, an extruded, rounded horse head for the knight.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING } from '../engine/chess.js';

// Profile builder in (radius, height) space. Corners sharper than ~35° keep hard shading.
class Profile {
  constructor() { this.path = new THREE.Path(); this.path.moveTo(0, 0); }
  line(r, y) { this.path.lineTo(r, y); return this; }
  curve(cr, cy, r, y) { this.path.quadraticCurveTo(cr, cy, r, y); return this; }
  bez(c1r, c1y, c2r, c2y, r, y) { this.path.bezierCurveTo(c1r, c1y, c2r, c2y, r, y); return this; }
  // circular arc around (0, cy) from the current point's angle up to the top of the circle
  ball(cy, rad) {
    const cur = this.path.currentPoint;
    this.path.absarc(0, cy, rad, Math.atan2(cur.y - cy, cur.x), Math.PI / 2, false);
    return this;
  }
  // a rounded ring (torus bead) bulging out to radius r between heights y0..y1
  bead(r, y0, y1) {
    const cur = this.path.currentPoint, mid = (y0 + y1) / 2;
    this.path.lineTo(cur.x, y0);
    this.path.quadraticCurveTo(r, y0, r, mid);
    this.path.quadraticCurveTo(r, y1, cur.x * 0.98, y1);
    return this;
  }
  geometry(segments, divisions) {
    let pts = this.path.getPoints(divisions);
    pts = pts.filter((p, i) => i === 0 || p.distanceTo(pts[i - 1]) > 1e-5);
    const last = pts[pts.length - 1];
    if (last.x > 1e-4) pts.push(new THREE.Vector2(0, last.y));
    // duplicate hard corners so LatheGeometry does not smooth across them
    const out = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
      const a = pts[i].clone().sub(pts[i - 1]).normalize(), b = pts[i + 1].clone().sub(pts[i]).normalize();
      out.push(pts[i]);
      if (a.dot(b) < 0.82) out.push(pts[i].clone());
    }
    out.push(pts[pts.length - 1]);
    return new THREE.LatheGeometry(out, segments);
  }
}

// Shared weighted base: rim, bead and a cove leading into the stem.
function base(p, R) {
  return p.line(R - 0.02, 0).curve(R, 0, R, 0.02).line(R, 0.055)
    .curve(R, 0.085, R - 0.035, 0.09).line(R - 0.05, 0.095)
    .bead(R - 0.025, 0.095, 0.145).line(R - 0.08, 0.15);
}

function pawn(q) {
  const p = base(new Profile(), 0.3)
    .bez(0.18, 0.17, 0.115, 0.3, 0.105, 0.43)
    .line(0.115, 0.445).curve(0.2, 0.445, 0.2, 0.475).curve(0.2, 0.505, 0.115, 0.51)
    .line(0.085, 0.535).ball(0.68, 0.165);
  return p.geometry(q.seg, q.div);
}

function rook(q) {
  const p = base(new Profile(), 0.35)
    .bez(0.27, 0.17, 0.215, 0.3, 0.21, 0.5)
    .line(0.21, 0.6).curve(0.21, 0.66, 0.25, 0.68).bead(0.275, 0.68, 0.73)
    .bez(0.235, 0.75, 0.24, 0.8, 0.27, 0.84).line(0.27, 0.92)
    .line(0.175, 0.92).line(0.175, 0.86);
  const body = p.geometry(q.seg, q.div);
  const parts = [body];
  // crenellations: five rounded merlons on the rim
  const n = 5, gap = 0.42;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2 + gap / 2 * (Math.PI * 2 / n), a1 = ((i + 1) / n) * Math.PI * 2 - gap / 2 * (Math.PI * 2 / n);
    const s = new THREE.Shape();
    s.absarc(0, 0, 0.255, a0, a1, false);
    s.absarc(0, 0, 0.19, a1, a0, true);
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.09, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: q.bevel, curveSegments: Math.max(4, q.seg / 8),
    });
    g.rotateX(-Math.PI / 2);
    g.translate(0, 0.92, 0);
    parts.push(smooth(g));
  }
  return merge(parts);
}

function knight(q) {
  const p = base(new Profile(), 0.35)
    .bez(0.27, 0.17, 0.23, 0.22, 0.22, 0.26).bead(0.27, 0.26, 0.31).line(0.2, 0.32).line(0, 0.32);
  const parts = [p.geometry(q.seg, q.div)];
  // horse head profile: x = facing direction, y = up
  const s = new THREE.Shape();
  const pts = [
    [-0.25, 0.0], [-0.29, 0.14], [-0.28, 0.3], [-0.22, 0.47], [-0.13, 0.62], [-0.06, 0.72],
    [-0.04, 0.8], [0.0, 0.86], [0.04, 0.79], [0.1, 0.75], [0.2, 0.67], [0.3, 0.54], [0.37, 0.44],
    [0.4, 0.37], [0.38, 0.31], [0.31, 0.29], [0.22, 0.33], [0.13, 0.35], [0.1, 0.3], [0.13, 0.2],
    [0.2, 0.08], [0.24, 0.0],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  s.moveTo(pts[0].x, pts[0].y);
  s.splineThru(pts.slice(1));
  s.closePath();
  const depth = 0.2;
  const head = new THREE.ExtrudeGeometry(s, {
    depth, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.05, bevelSegments: q.bevel + 2, curveSegments: q.div * 2,
  });
  head.translate(0, 0, -depth / 2);
  // taper: muzzle and ears slimmer than the neck, so it reads as a head, not a cut-out
  const pos = head.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const k = 1 - 0.35 * THREE.MathUtils.smoothstep(x + y * 0.4, 0.2, 0.6) - 0.25 * THREE.MathUtils.smoothstep(y, 0.7, 0.9);
    pos.setZ(i, z * k);
  }
  head.translate(0, 0.3, 0);
  parts.push(smooth(head));
  return merge(parts);
}

function bishop(q) {
  const p = base(new Profile(), 0.33)
    .bez(0.22, 0.17, 0.13, 0.35, 0.11, 0.66)
    .line(0.12, 0.68).curve(0.2, 0.68, 0.2, 0.71).curve(0.2, 0.74, 0.13, 0.745)
    .line(0.14, 0.76).curve(0.17, 0.76, 0.17, 0.78).curve(0.17, 0.8, 0.11, 0.805)
    .line(0.09, 0.82)
    .bez(0.2, 0.88, 0.19, 1.02, 0.1, 1.12).curve(0.06, 1.16, 0.035, 1.17)
    .line(0.03, 1.18).ball(1.215, 0.045);
  return p.geometry(q.seg, q.div);
}

function queen(q) {
  const p = base(new Profile(), 0.36)
    .bez(0.25, 0.17, 0.14, 0.4, 0.125, 0.82)
    .line(0.13, 0.85).curve(0.24, 0.85, 0.24, 0.885).curve(0.24, 0.92, 0.14, 0.925)
    .line(0.15, 0.94).curve(0.2, 0.94, 0.2, 0.965).curve(0.2, 0.99, 0.13, 0.995)
    .bez(0.16, 1.08, 0.22, 1.16, 0.235, 1.24)
    .curve(0.24, 1.27, 0.2, 1.27).bez(0.17, 1.26, 0.13, 1.3, 0.09, 1.33)
    .line(0.05, 1.34).ball(1.39, 0.065);
  const parts = [p.geometry(q.seg, q.div)];
  const bead = new THREE.SphereGeometry(0.034, Math.max(8, q.seg / 4), Math.max(6, q.seg / 6));
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    parts.push(bead.clone().translate(Math.cos(a) * 0.215, 1.285, Math.sin(a) * 0.215));
  }
  return merge(parts);
}

function king(q) {
  const p = base(new Profile(), 0.37)
    .bez(0.26, 0.17, 0.145, 0.42, 0.13, 0.9)
    .line(0.135, 0.93).curve(0.25, 0.93, 0.25, 0.965).curve(0.25, 1.0, 0.145, 1.005)
    .line(0.155, 1.02).curve(0.21, 1.02, 0.21, 1.045).curve(0.21, 1.07, 0.135, 1.075)
    .bez(0.17, 1.17, 0.235, 1.25, 0.24, 1.33)
    .curve(0.245, 1.36, 0.2, 1.36).bez(0.15, 1.37, 0.12, 1.42, 0.06, 1.43).line(0.045, 1.44).line(0.045, 1.46);
  const parts = [p.geometry(q.seg, q.div)];
  const v = new RoundedBoxGeometry(0.075, 0.27, 0.075, 2, 0.02).translate(0, 1.58, 0);
  const h = new RoundedBoxGeometry(0.2, 0.075, 0.075, 2, 0.02).translate(0, 1.62, 0);
  parts.push(v, h);
  return merge(parts);
}

// Extrusions come with flat (faceted) normals; weld vertices so the gloss flows smoothly.
function smooth(g) {
  g.deleteAttribute('uv');
  g.deleteAttribute('normal');
  g = mergeVertices(g, 1e-4);
  g.computeVertexNormals();
  return g;
}

function merge(parts) {
  const geos = parts.map((g) => {
    const n = g.index ? g.toNonIndexed() : g;
    n.clearGroups();
    for (const name of Object.keys(n.attributes)) if (!['position', 'normal'].includes(name)) n.deleteAttribute(name);
    return n;
  });
  return mergeGeometries(geos, false);
}

const BUILDERS = { [PAWN]: pawn, [KNIGHT]: knight, [BISHOP]: bishop, [ROOK]: rook, [QUEEN]: queen, [KING]: king };
export const PIECE_HEIGHT = { [PAWN]: 0.86, [KNIGHT]: 1.2, [BISHOP]: 1.27, [ROOK]: 1.03, [QUEEN]: 1.46, [KING]: 1.66 };
export const PIECE_RADIUS = { [PAWN]: 0.3, [KNIGHT]: 0.35, [BISHOP]: 0.33, [ROOK]: 0.35, [QUEEN]: 0.36, [KING]: 0.37 };

// quality: 0 low, 1 medium, 2 high
export function buildPieceGeometries(quality) {
  const q = [{ seg: 24, div: 5, bevel: 2 }, { seg: 40, div: 8, bevel: 3 }, { seg: 64, div: 12, bevel: 4 }][quality];
  const out = {};
  for (const [type, fn] of Object.entries(BUILDERS)) {
    const g = fn(q);
    g.computeBoundingSphere();
    out[type] = g;
  }
  return out;
}
