// The pointer while a piece is held (picked up or dragged): the closed hand of cursors/grabbing.svg holding that piece,
// the flat figurine of the books. The other pointers are the files in cursors/ (style.css draws them, or the system's own).
import { GLYPHS, PLINTH } from './book/markup.js';

const INK = '#0b0b0c', IVORY = '#ece6da';
const LETTER = ' PNBRQK'; // piece type (engine numbers) → GLYPHS key
const FIST = '<rect x="9" y="10.2" width="3.7" height="8" rx="1.85"/><rect x="12.8" y="9.4" width="3.7" height="8.8" rx="1.85"/><rect x="16.6" y="9.8" width="3.7" height="8.4" rx="1.85"/>'
  + '<rect x="20.4" y="11" width="3.4" height="7.4" rx="1.7"/><rect x="6.2" y="14.6" width="3.6" height="6.6" rx="1.8" transform="rotate(-62 8 17.9)"/>'
  + '<path d="M8.7 14.5h15.1v5.6c0 4.8-3.3 8.2-7.6 8.2h-1.6c-3.4 0-5.6-2-6.9-4.9l-1.2-3.4z"/>';
const DEFS = '<filter id="s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0.7" dy="1.3" stdDeviation="0.9" flood-color="#000" flood-opacity="0.55"/></filter>';

// The piece p (engine code) standing with the middle of its foot on (x, y); s: size (1 = 100 px), tilt in degrees.
function figurine(p, x, y, s, tilt) {
  const L = LETTER[p & 7], g = GLYPHS[L], black = p & 8, fill = black ? INK : IVORY, line = black ? IVORY : INK;
  const w = (0.6 + 2.5 * s) / s; // an outline about 1 px wide
  const part = (d) => (d.startsWith('<') ? d.replace('/>', ` fill="${fill}"/>`) : `<path d="${d}" fill="${fill}"/>`);
  const detail = L === 'B' || L === 'N' ? `<path d="${g.lines}" stroke="${line}" stroke-width="${w * 0.8}" fill="none" stroke-linecap="round"/>` : '';
  return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${s}) translate(-50 -92)"><g stroke="${line}" stroke-width="${w}" stroke-linejoin="round">`
    + `${[...g.parts, PLINTH].map(part).join('')}</g>${detail}${g.eye ? `<circle cx="40" cy="31" r="3.6" fill="${line}"/>` : ''}</g>`;
}

const made = {};
// The CSS cursor of the hand holding the piece p, its hot spot between hand and piece; the system's own if it fails.
export function holdCursor(p) {
  if (!made[p]) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><defs>${DEFS}</defs><g filter="url(#s)">${figurine(p, 19.5, 31.6, 0.215, -10)}`
      + `<g transform="translate(0.5 -6.4) scale(0.8)"><g fill="${INK}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round">${FIST}</g><g fill="${IVORY}">${FIST}</g>`
      + `<path d="M12.75 12.6v4.4M16.55 12.4v4.6M20.35 13.2v3.8M10.2 18.6c2 .9 4.2 1.2 6.4.9" stroke="${INK}" stroke-width="0.8" stroke-linecap="round" fill="none"/></g></g></svg>`;
    made[p] = `url("data:image/svg+xml,${encodeURIComponent(svg)}") 15 15, grabbing`;
  }
  return made[p];
}
