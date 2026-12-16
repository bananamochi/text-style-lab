/* Food & Cooking look recipes (draft). See docs/design/03-look-recipes.md.
   Sizes are px on a 1080 x 1920 frame. A phone shows that frame about 390 pt wide, so 1 px is about 0.36 pt.
   Letter-size rule: capital letters at least 38.4 px tall (2% of the frame height). The smallest size depends on the font: see looks/caps.js.
   Text stays in x 65-1015, y 269-1249, and out of the buttons corner (x>853, y>1152).
   strokeW: outline width as a share of the font size (default .08).
   bold: thickens a single-weight font with an outline in the text's own color (share of the font size).
   pad: makes the box bigger (1 = normal, 1.5 = half again as much padding).
   fx: hollow, sticker, hard, long, glow, double, marker or wave; fxc: the effect's color role. round: 1 gives a pill-shaped box.
   Colors are roles, filled from the video:
   white, ink, cream, accent (bold color from the video), tint (soft color from the video), deep (dark version of accent).
   Each recipe has a base style, plus overrides for light and busy footage so it never goes plain or unreadable.
   LOOKS.food holds the 6 looks shown first. MORE.food holds the looks behind 'Show more looks'.
   BENCH.food holds drafts that aren't shown to creators.
   place: where the text sits by default (Food: top, so it doesn't cover the dish). */
window.LOOKS = window.LOOKS || {};
window.LOOKS.food = [
  {
    id: 'recipe-title', name: 'Recipe title', direction: 'Fine dining', alias: 'Elegant', words: ['5-minute snack plate', 'NO STOVE NEEDED'],
    title: { font: 'Playfair Display', w: 500, i: 1, px: 96, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 600, px: 54, caps: 1, track: .2, color: 'white', shadow: true },
    light: { title: { color: 'ink', shadow: false }, sub: { color: 'deep', shadow: false } }
  },
  {
    id: 'handwritten-note', name: 'Handwritten note', direction: 'Cozy kitchen', alias: 'Signature', words: ['the secret is the salt', 'trust me'],
    title: { font: 'Caveat', w: 600, px: 128, color: 'tint', shadow: true },
    sub: { font: 'Inter', w: 500, px: 56, color: 'white', shadow: true },
    light: { title: { color: 'deep', shadow: false }, sub: { color: 'ink', shadow: false } },
    busy: { title: { box: 'cream', color: 'deep', shadow: false }, sub: { box: 'cream', color: 'ink', shadow: false } }
  },
  {
    id: 'ingredient-list', name: 'Ingredient list', direction: 'Recipe card', alias: 'Classic', align: 'left', words: ["you'll need:", 'yogurt, berries, honey'],
    title: { font: 'Inter', w: 800, px: 80, caps: 1, track: .06, color: 'white', fx: 'hard', fxc: 'accent' },
    sub: { font: 'Inter', w: 500, px: 56, color: 'white', shadow: true }
  },
  {
    id: 'step-number', name: 'Step number', direction: 'Recipe card', alias: 'Directional', words: ['STEP 2', "fold, don't stir"],
    title: { font: 'Anton', w: 400, px: 150, caps: 1, track: .1, color: 'tint', stroke: 'ink', strokeW: .06 },
    sub: { font: 'Inter', w: 600, px: 54, color: 'white', shadow: true },
    light: { sub: { color: 'ink', shadow: false } }
  },
  {
    id: 'taste-test', name: 'Taste test', direction: 'Quick hack', alias: 'Strong', words: ['$3 vs $12', 'can you taste it?'],
    title: { font: 'Montserrat', w: 800, px: 104, caps: 1, color: 'white', fx: 'long', fxc: 'deep' },
    sub: { font: 'Montserrat', w: 600, px: 56, caps: 1, track: .2, color: 'tint', shadow: true }
  },
  {
    id: 'street-food', name: 'Street food', direction: 'Street food', alias: 'Poster', isNew: 1, rotate: -3, words: ['best tacos in town', '$2.50 each'],
    title: { font: 'Chela One', w: 400, px: 112, caps: 1, color: 'ink', box: 'accent' },
    sub: { font: 'Inter', w: 600, px: 54, color: 'white', box: 'ink' }
  }
];

window.BENCH = window.BENCH || {};
window.BENCH.food = [];

window.MORE = window.MORE || {};
window.MORE.food = [
  {
    id: 'typewriter-card', name: 'Typewriter recipe card', direction: 'Recipe card', alias: 'Typewriter', isNew: 1, align: 'left', words: ['banana bread', 'serves 8 · 1 hr'],
    title: { font: 'Special Elite', w: 400, px: 88, color: 'ink', box: 'cream' },
    sub: { font: 'Special Elite', w: 400, px: 57, color: 'ink', box: 'cream' },
    light: { title: { color: 'cream', box: 'ink' }, sub: { color: 'cream', box: 'ink' } }
  },
  {
    id: 'bake-shop', name: 'Bake shop', direction: 'Cozy kitchen', alias: 'Signature', isNew: 1, words: ['brown butter cookies', 'makes 12'],
    title: { font: 'Yellowtail', w: 400, px: 124, color: 'cream', shadow: true },
    sub: { font: 'Montserrat', w: 500, px: 57, caps: 1, track: .22, color: 'cream', shadow: true },
    light: { title: { color: 'deep', shadow: false }, sub: { color: 'ink', shadow: false } },
    busy: { title: { box: 'cream', color: 'deep', shadow: false }, sub: { box: 'cream', color: 'ink', shadow: false } }
  },
  {
    id: 'snack-attack', name: 'Snack attack', direction: 'Quick hack', alias: 'Bubble', isNew: 1, words: ['snack attack!', '3 ingredients'],
    title: { font: 'Fredoka', w: 700, px: 112, color: 'ink', stroke: 'tint' },
    sub: { font: 'Poppins', w: 600, px: 56, caps: 1, track: .14, color: 'tint', shadow: true }
  },
  {
    id: 'menu-board', name: 'Menu board', direction: 'Fine dining', alias: 'Poster', isNew: 1, words: ["the chef's table", '6 courses, 1 night'],
    title: { font: 'Abril Fatface', w: 400, px: 100, color: 'cream', stroke: 'ink', strokeW: .04, shadow: true },
    sub: { font: 'Inter', w: 500, px: 55, caps: 1, track: .3, color: 'tint', shadow: true },
    light: { title: { color: 'ink', stroke: null, shadow: false }, sub: { color: 'deep', shadow: false } }
  },
  {
    id: 'cozy-lowercase', name: 'Cozy lowercase', direction: 'Clean & healthy', alias: 'Modern', align: 'left', words: ['sunday batch cook', '4 lunches, done'],
    title: { font: 'Poppins', w: 400, px: 88, lower: 1, color: 'tint', shadow: true },
    sub: { font: 'Inter', w: 600, px: 54, caps: 1, track: .18, color: 'white', shadow: true },
    light: { title: { color: 'deep', shadow: false }, sub: { color: 'ink', shadow: false } }
  }
];


window.PLACE = window.PLACE || {};
window.PLACE.food = 'top';
/* stylish:start */
/* New stylish looks to review (fx: hollow, sticker, hard, long, glow, double, marker, wave; round: pill box). */
window.EXTRA = window.EXTRA || {};
window.EXTRA.food = [
  {id: "diner-sign", name: "Diner sign", direction: "Late night", alias: "Retro", isNew: 1, words: ["late night eats", "open til 2am"], title: {font: "Gorditas", w: 700, px: 120, color: "cream", fx: "hard", fxc: "accent"}, sub: {font: "Inter", w: 600, px: 56, caps: 1, track: .16, color: "tint", shadow: true}},
  {id: "so-good", name: "So good", direction: "Taste test", alias: "Sticker", isNew: 1, words: ["so good", "3 ingredients only"], title: {font: "Knewave", w: 400, px: 132, color: "deep", stroke: "white", strokeW: .1, fx: "sticker"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}, rotate: -4},
  {id: "spicy", name: "Spicy", direction: "Challenge", alias: "Neon", isNew: 1, words: ["SPICY", "level 10 of 10"], title: {font: "Danfo", w: 400, px: 130, color: "white", fx: "glow", fxc: "accent"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "noodle-night", name: "Noodle night", direction: "Quick meal", alias: "Wave", isNew: 1, words: ["noodle night", "ready in 15 minutes"], title: {font: "Lilita One", w: 400, px: 116, color: "tint", stroke: "ink", strokeW: .06, fx: "wave"}, sub: {font: "Kalam", w: 700, px: 60, color: "white", shadow: true}}
];
/* stylish:end */
