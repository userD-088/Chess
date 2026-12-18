// The mouse pointers. style.css draws them from its --cur-* properties: the normal set from the files in cursors/, the
// system's own by name. The two chess sets are made here, every kind of pointer around one piece: the flat figurine of the
// books (chess) or the 3D piece of the set in play, a picture the stage renders (3d).
import { GLYPHS, PLINTH } from './book/markup.js';

export const CURSOR_KINDS = ['arrow', 'point', 'grab', 'grabbing', 'zoom', 'text', 'no', 'wait'];
const INK = '#0b0b0c', IVORY = '#ece6da', RED = '#c8463a', LIGHT = '#f3ede2', GOLD = '#e2b45a';
const LETTER = ' PNBRQK'; // piece type (engine numbers) → GLYPHS key

// A white figurine standing with the middle of its foot on (x, y); s: size (1 = 100 px), tilt in degrees.
export function figurine(type) {
  const g = GLYPHS[LETTER[type]];
  return (x, y, s, tilt = 0) => {
    const w = (0.6 + 2.5 * s) / s; // the outline: 1.3 px on a big piece, under 1 px on a small one, which it would cover
    const part = (p) => (p.startsWith('<') ? p.replace('/>', ` fill="${IVORY}"/>`) : `<path d="${p}" fill="${IVORY}"/>`);
    const detail = LETTER[type] === 'B' || LETTER[type] === 'N' ? `<path d="${g.lines}" stroke="${INK}" stroke-width="${w * 0.8}" fill="none" stroke-linecap="round"/>` : '';
    return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${s}) translate(-50 -92)"><g stroke="${INK}" stroke-width="${w}" stroke-linejoin="round">`
      + `${[...g.parts, PLINTH].map(part).join('')}</g>${detail}${g.eye ? `<circle cx="40" cy="31" r="3.6" fill="${INK}"/>` : ''}</g>`;
  };
}

// The same for a rendered piece: a square picture with the piece's foot at the middle of its lower edge, outlined dark;
// a little bigger, the turned pieces being slimmer than the figurines.
export function sprite(href) {
  return (x, y, s, tilt = 0) => `<g transform="rotate(${tilt} ${x} ${y})" filter="url(#o)"><image href="${href}" x="${x - 56 * s}" y="${y - 112 * s}" width="${112 * s}" height="${112 * s}"/></g>`;
}

const ARROW = 'M4 3v19.6l4.9-4.6 3.5 7.9 3.2-1.4-3.4-7.7h6.7z';
const arrow = (fill, line) => `<path d="${ARROW}" fill="${fill}" stroke="${line}" stroke-width="1.25" stroke-linejoin="round"/>`;
const two = (d, w, inner = IVORY) => `<path d="${d}" stroke="${INK}" stroke-width="${w + 2.4}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${inner}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
// kind: [drawing around the piece p, hot spot x, y, the system's own if the picture fails]
const LOOK = {
  arrow: [(p) => arrow(IVORY, INK) + p(23.5, 30.6, 0.19), 4, 3, 'default'],
  point: [(p) => arrow(RED, LIGHT) + p(23.5, 30.6, 0.19), 4, 3, 'pointer'],
  grab: [(p) => `<ellipse cx="16" cy="28.4" rx="9" ry="2.6" fill="${GOLD}" opacity="0.8"/>` + p(16, 29, 0.28), 16, 16, 'grab'],
  grabbing: [(p) => `<ellipse cx="17.5" cy="29.4" rx="6.5" ry="1.8" fill="#000" opacity="0.4"/>` + p(15.5, 24.5, 0.26, -14), 16, 17, 'grabbing'],
  zoom: [(p) => two('M18.2 18.2l7.6 7.6', 3.4) + `<circle cx="12.5" cy="12.5" r="8.2" fill="${IVORY}" fill-opacity="0.22"/>` + p(12.5, 18.7, 0.14)
    + `<circle cx="12.5" cy="12.5" r="8.2" stroke="${INK}" stroke-width="4.4" fill="none"/><circle cx="12.5" cy="12.5" r="8.2" stroke="${IVORY}" stroke-width="2" fill="none"/>`, 12, 12, 'zoom-in'],
  text: [(p) => two('M12.6 5.4c2.2 0 3.4.7 3.4 2.3 0-1.6 1.2-2.3 3.4-2.3M16 7.7v16.6M12.6 26.6c2.2 0 3.4-.7 3.4-2.3 0 1.6 1.2 2.3 3.4 2.3', 1.5) + p(25.5, 30.6, 0.15), 16, 16, 'text'],
  no: [(p) => p(16, 27.5, 0.24) + `<circle cx="16" cy="16" r="10.6" stroke="${LIGHT}" stroke-width="5" fill="none"/><path d="M8.5 8.5l15 15" stroke="${LIGHT}" stroke-width="5"/>`
    + `<circle cx="16" cy="16" r="10.6" stroke="${RED}" stroke-width="2.6" fill="none"/><path d="M8.5 8.5l15 15" stroke="${RED}" stroke-width="2.6"/>`, 16, 16, 'not-allowed'],
  // a chess clock, one button down
  wait: [() => `<path d="M8 10.5h5v-2.2H8zM19 10.5h5V7h-5z" fill="#c9a24a" stroke="${INK}" stroke-width="1.1"/><path d="M3.5 12.5q0-2 2-2h21q2 0 2 2l-1 13q-.2 2-2.2 2H6.7q-2 0-2.2-2z" fill="#4a3424" stroke="${INK}" stroke-width="1.25"/>`
    + `<circle cx="10.5" cy="19" r="5.2" fill="${IVORY}" stroke="${INK}" stroke-width="1.1"/><circle cx="21.5" cy="19" r="5.2" fill="${IVORY}" stroke="${INK}" stroke-width="1.1"/>`
    + `<path d="M10.5 19v-3.4M10.5 19l2.2 1.3M21.5 19v-3.6M21.5 19l-1.6 2" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/><path d="M24.6 14.2l1.1-1.2" stroke="${RED}" stroke-width="1.2" stroke-linecap="round"/>`, 16, 16, 'wait'],
};
const DEFS = '<filter id="s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0.7" dy="1.3" stdDeviation="0.9" flood-color="#000" flood-opacity="0.55"/></filter>'
  + `<filter id="o" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="0.7" result="d"/><feFlood flood-color="${INK}"/><feComposite in2="d" operator="in"/>`
  + '<feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>';

// kind → the SVG of each pointer around the piece p (figurine or sprite)
export function cursorSvgs(p) {
  return Object.fromEntries(CURSOR_KINDS.map((k) => [k, `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><defs>${DEFS}</defs><g filter="url(#s)">${LOOK[k][0](p)}</g></svg>`]));
}

// Put a chess set on the root (p: figurine or sprite), or take it off again (p null: the stylesheet's set by data-cursors).
export function applyCursors(root, p) {
  const svgs = p && cursorSvgs(p);
  for (const k of CURSOR_KINDS) {
    if (!svgs) { root.style.removeProperty('--cur-' + k); continue; }
    const [, x, y, own] = LOOK[k];
    root.style.setProperty('--cur-' + k, `url("data:image/svg+xml,${encodeURIComponent(svgs[k])}") ${x} ${y}, ${own}`);
  }
}
