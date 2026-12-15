/* Pets & Animals look recipes (draft). Same fields as looks/food.js. */
window.LOOKS = window.LOOKS || {}; window.MORE = window.MORE || {}; window.BENCH = window.BENCH || {}; window.PLACE = window.PLACE || {};
window.PLACE.pets = 'top'; /* pets are usually low in the frame */
window.LOOKS.pets = [
  {
    id: 'pet-voice', name: 'Pet voice', direction: 'Inner monologue', alias: 'Bubble', align: 'left', words: ['me: one more treat?', 'her: absolutely not'],
    title: { font: 'Fredoka', w: 600, px: 88, color: 'ink', box: 'white' },
    sub: { font: 'Fredoka', w: 600, px: 76, color: 'ink', box: 'tint' }
  },
  {
    id: 'comic-shout', name: 'Comic shout', direction: 'Funny', alias: 'Bangers', rotate: -4, words: ['*SNIFF SNIFF*', 'every single bush'],
    title: { font: 'Bangers', w: 400, px: 140, track: .04, color: 'tint', stroke: 'ink', strokeW: .06 },
    sub: { font: 'Inter', w: 600, px: 54, color: 'white', box: 'ink' }
  },
  {
    id: 'meet-tag', name: 'Meet tag', direction: 'Introduction', alias: 'Bold', words: ['MEET OLIVE', '8 months, all ears'],
    title: { font: 'Luckiest Guy', w: 400, px: 130, track: .07, color: 'cream', stroke: 'deep', strokeW: .07 },
    sub: { font: 'Poppins', w: 400, px: 57, color: 'white', shadow: true }
  },
  {
    id: 'training-tape', name: 'Training tape', direction: 'Training', alias: 'Atomic Marker', rotate: -2, words: ['TRICK #1', 'sit, then wait'],
    title: { font: 'Permanent Marker', w: 400, px: 112, color: 'ink', box: 'white' },
    sub: { font: 'Inter', w: 600, px: 54, color: 'ink', box: 'white' }
  },
  {
    id: 'pet-diary', name: 'Pet diary', direction: 'Day in the life', alias: 'Handwritten', words: ['first snow day', 'she was not sure'],
    title: { font: 'Caveat', w: 600, px: 124, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 600, px: 54, color: 'white', shadow: true }
  },
  {
    id: 'day-count', name: 'Day count', direction: 'Training', alias: 'Strong', words: ['DAY 3', 'teaching Max to spin'],
    title: { font: 'Montserrat', w: 800, px: 150, caps: 1, color: 'tint', shadow: true },
    sub: { font: 'Fredoka', w: 600, px: 60, color: 'ink', box: 'tint' }
  }
];
window.MORE.pets = [
  {
    id: 'zoomies', name: 'Zoomies', direction: 'Funny', alias: 'Cherry', isNew: 1, words: ["zoomies o'clock", 'every night, 9 pm'],
    title: { font: 'Cherry Bomb One', w: 400, px: 112, color: 'tint', stroke: 'ink', strokeW: .06 },
    sub: { font: 'Poppins', w: 400, px: 57, color: 'white', box: 'ink' }
  },
  {
    id: 'adoption-card', name: 'Adoption card', direction: 'Introduction', alias: 'Modern', isNew: 1, align: 'left', words: ['adopt, don\'t shop', 'OLIVE · 8 MONTHS'],
    title: { font: 'Poppins', w: 400, px: 92, lower: 1, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 600, px: 54, caps: 1, track: .18, color: 'tint', shadow: true }
  }
];
/* stylish:start */
/* New stylish looks to review (fx: hollow, sticker, hard, long, glow, double, marker, wave; round: pill box). */
window.EXTRA = window.EXTRA || {};
window.EXTRA.pets = [
  {id: "good-boy", name: "Good boy", direction: "Birthday", alias: "Sticker", isNew: 1, words: ["good boy", "8 years old today"], title: {font: "Knewave", w: 400, px: 132, color: "deep", stroke: "white", strokeW: .1, fx: "sticker"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}, rotate: 5},
  {id: "zoomies-wave", name: "Zoomies wave", direction: "Funny", alias: "Wave", isNew: 1, words: ["zoomies", "every night at 9pm"], title: {font: "Freckle Face", w: 400, px: 124, color: "ink", box: "white", fx: "wave"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "chaos", name: "Chaos", direction: "New puppy", alias: "Double outline", isNew: 1, words: ["CHAOS", "week one with the puppy"], title: {font: "Lilita One", w: 400, px: 140, color: "white", stroke: "ink", strokeW: .05, fx: "double", fxc: "accent"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "sofa-glow-up", name: "Sofa glow-up", direction: "Rescue story", alias: "Retro", isNew: 1, words: ["shelter to sofa", "one year later"], title: {font: "Righteous", w: 400, px: 112, color: "cream", fx: "hard", fxc: "deep"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}}
];
/* stylish:end */
