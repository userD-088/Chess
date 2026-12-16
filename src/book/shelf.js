// The library's books, as they stand on the shelf from left to right: page height and all the leaves together (table
// units), the cover's colour, a paper cover (soft) or boards, and the piece stamped on it. Their texts: de.js, en.js.
export const BOOKS = [
  { id: 'rules', height: 2.9, thick: 0.12, color: 0xcfd6bd, soft: true, glyph: 'P' },
  { id: 'basics', height: 3.4, thick: 0.42, color: 0x1f2f4f, glyph: 'K' },
  { id: 'tactics', height: 3.5, thick: 0.48, color: 0x5b1e1c, glyph: 'N' },
  { id: 'endgame', height: 3.2, thick: 0.26, color: 0x234b4b, glyph: 'R' },
  { id: 'openings', height: 3.9, thick: 0.62, color: 0x4a2f1d, glyph: 'B' },
  { id: 'classics', height: 3.6, thick: 0.36, color: 0x3e1f33, glyph: 'Q' },
  { id: 'history', height: 3.0, thick: 0.16, color: 0xd8c49a, soft: true, glyph: 'K' },
  { id: 'register', height: 3.3, thick: 0.22, color: 0x2e3a2c, glyph: 'B', register: true }, // every book's terms (book.js)
];
