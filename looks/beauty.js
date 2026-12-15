/* Beauty, Fashion & Style look recipes (draft). Same fields as looks/food.js.
   Lines with a shadow switch automatically on light footage (dark text, no shadow) and busy footage (on a box),
   unless the look gives its own light or busy version. */
window.LOOKS = window.LOOKS || {}; window.MORE = window.MORE || {}; window.BENCH = window.BENCH || {}; window.PLACE = window.PLACE || {};
window.PLACE.beauty = 'bottom'; /* the face is usually in the top half */
window.LOOKS.beauty = [
  {
    id: 'editorial', name: 'Editorial', direction: 'Magazine', alias: 'Elegant', words: ['GET READY', 'with me'],
    title: { font: 'Aboreto', w: 400, px: 96, caps: 1, track: .16, bold: .045, color: 'white', shadow: true },
    sub: { font: 'Playfair Display', w: 500, i: 1, px: 72, color: 'white', shadow: true }
  },
  {
    id: 'signature-script', name: 'Signature script', direction: 'Soft glam', alias: 'Signature', words: ['so glowy', 'BERRY TINT · $8'],
    title: { font: 'Great Vibes', w: 400, px: 136, color: 'tint', shadow: true },
    sub: { font: 'Montserrat', w: 500, px: 57, caps: 1, track: .2, color: 'white', shadow: true }
  },
  {
    id: 'swatch-label', name: 'Swatch label', direction: 'Product', alias: 'Strong', words: ['$8 vs $38', 'can you tell which?'],
    title: { font: 'Montserrat', w: 800, px: 104, caps: 1, color: 'white', box: 'deep' },
    sub: { font: 'Inter', w: 600, px: 54, color: 'ink', box: 'white' }
  },
  {
    id: 'soft-note', name: 'Soft note', direction: 'Routine', alias: 'Modern', align: 'left', words: ['no-heat curls', 'overnight, 3 pins'],
    title: { font: 'Poppins', w: 500, px: 92, lower: 1, color: 'ink', box: 'cream' },
    sub: { font: 'Caveat', w: 600, px: 80, color: 'deep', box: 'cream' }
  },
  {
    id: 'outfit-check', name: 'Outfit check', direction: 'Fashion', alias: 'Classic', words: ['OUTFIT CHECK', 'thrifted, all of it'],
    title: { font: 'Playfair Display', w: 600, px: 96, caps: 1, track: .08, color: 'ink', box: 'white' },
    sub: { font: 'Poppins', w: 400, px: 57, color: 'white', box: 'ink' }
  },
  {
    id: 'sticky-note', name: 'Sticky note', direction: 'Honest review', alias: 'Handwritten', rotate: -4, words: ['shade: everything', '(I bought two)'],
    title: { font: 'Caveat', w: 600, px: 112, color: 'ink', box: 'tint' },
    sub: { font: 'Inter', w: 600, px: 54, color: 'ink', box: 'white' }
  }
];
window.MORE.beauty = [
  {
    id: 'date-night', name: 'Date night', direction: 'Soft glam', alias: 'Petit Formal', isNew: 1, words: ['date night look', 'soft glam in 10 min'],
    title: { font: 'Petit Formal Script', w: 400, px: 116, color: 'white', shadow: true },
    sub: { font: 'Playfair Display', w: 500, i: 1, px: 62, color: 'white', shadow: true }
  },
  {
    id: 'grwm-stack', name: 'GRWM stack', direction: 'Routine', alias: 'Elegant', isNew: 1, words: ['get ready', 'WITH ME'],
    title: { font: 'Playfair Display', w: 500, i: 1, px: 136, lower: 1, color: 'white', shadow: true },
    sub: { font: 'Montserrat', w: 800, px: 60, caps: 1, track: .3, color: 'white', box: 'deep' }
  },
  {
    id: 'three-steps', name: 'Three steps', direction: 'Routine', alias: 'Classic', isNew: 1, align: 'left', words: ['my 3-step routine', 'cleanse · tone · glow'],
    title: { font: 'Montserrat', w: 800, px: 84, color: 'ink', box: 'white' },
    sub: { font: 'Poppins', w: 400, px: 57, color: 'ink', box: 'tint' }
  }
];
/* stylish:start */
/* New stylish looks to review (fx: hollow, sticker, hard, long, glow, double, marker, wave; round: pill box). */
window.EXTRA = window.EXTRA || {};
window.EXTRA.beauty = [
  {id: "glass-skin", name: "Glass skin", direction: "Routine", alias: "Pill", isNew: 1, words: ["GLASS SKIN", "my 4-step routine"], title: {font: "Montserrat", w: 800, px: 86, color: "ink", box: "tint", round: 1}, sub: {font: "Kalam", w: 700, px: 60, color: "white", shadow: true}},
  {id: "cherry-red", name: "Cherry red", direction: "Swatch", alias: "Reverse outline", isNew: 1, words: ["cherry red", "on 3 skin tones"], title: {font: "Shrikhand", w: 400, px: 116, color: "deep", stroke: "cream", strokeW: .06}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "glam-glow", name: "Glam glow", direction: "Night out", alias: "Neon script", isNew: 1, words: ["night out glam", "a 15 minute look"], title: {font: "Yellowtail", w: 400, px: 124, color: "white", fx: "glow", fxc: "accent"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "holy-grail", name: "Holy grail", direction: "Favorite", alias: "Highlighter", isNew: 1, words: ["my holy grail", "no, really"], title: {font: "Kalam", w: 700, px: 100, color: "white", fx: "marker", fxc: "accent"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}}
];
/* stylish:end */
