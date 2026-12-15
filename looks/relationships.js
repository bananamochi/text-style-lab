/* Relationships, Social & Events look recipes (draft). Same fields as looks/food.js. */
window.LOOKS = window.LOOKS || {}; window.MORE = window.MORE || {}; window.BENCH = window.BENCH || {}; window.PLACE = window.PLACE || {};
window.PLACE.relationships = 'top'; /* people are usually in the middle */
window.LOOKS.relationships = [
  {
    id: 'the-setup', name: 'The setup', direction: 'Event', alias: 'Script', words: ['the setup', 'SATURDAY · 7 PM'],
    title: { font: 'Great Vibes', w: 400, px: 150, color: 'white', shadow: true },
    sub: { font: 'Montserrat', w: 500, px: 57, caps: 1, track: .25, color: 'white', shadow: true }
  },
  {
    id: 'game-night', name: 'Game night', direction: 'Hangout', alias: 'Luckiest', words: ['GAME NIGHT!', '6 friends, 1 winner'],
    title: { font: 'Luckiest Guy', w: 400, px: 116, track: .06, color: 'tint', stroke: 'ink', strokeW: .08 },
    sub: { font: 'Poppins', w: 400, px: 57, color: 'white', box: 'ink' }
  },
  {
    id: 'big-day', name: 'Big day', direction: 'Milestone', alias: 'Elegant', words: ["my sister's big day", '(she cried)'],
    title: { font: 'Playfair Display', w: 500, px: 100, i: 1, color: 'cream', box: 'deep' },
    sub: { font: 'Caveat', w: 600, px: 80, color: 'tint', shadow: true }
  },
  {
    id: 'countdown', name: 'Countdown', direction: 'Event', alias: 'Modern', words: ['3 HOURS TO GO', 'still no tablecloth'],
    title: { font: 'Bebas Neue', w: 400, px: 150, track: .03, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 600, px: 56, color: 'ink', box: 'tint' }
  },
  {
    id: 'surprise', name: 'Surprise', direction: 'Moment', alias: 'Bubble', rotate: -4, words: ['SURPRISE!', 'she had no idea'],
    title: { font: 'Fredoka', w: 700, px: 130, color: 'ink', box: 'tint' },
    sub: { font: 'Inter', w: 400, px: 56, color: 'white', shadow: true }
  },
  {
    id: 'bestie', name: 'Bestie', direction: 'Friendship', alias: 'Modern', align: 'left', words: ['telling my bestie', 'she had notes'],
    title: { font: 'Poppins', w: 400, px: 88, lower: 1, color: 'ink', box: 'white' },
    sub: { font: 'Caveat', w: 600, px: 76, color: 'ink', box: 'tint' }
  }
];
window.MORE.relationships = [
  {
    id: 'forever', name: 'Forever', direction: 'Wedding', alias: 'Aguafina Script', isNew: 1, words: ['forever & always', 'OUR WEDDING DAY'],
    title: { font: 'Aguafina Script', w: 400, px: 136, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 400, px: 54, caps: 1, track: .24, color: 'white', shadow: true },
    busy: { title: { color: 'white', box: 'ink', shadow: false, pad: 1.6 }, sub: { color: 'white', box: 'ink', shadow: false, pad: 1.6 } }
  },
  {
    id: 'party-time', name: 'Party time', direction: 'Event', alias: 'Bigshot One', isNew: 1, words: ['PARTY TIME', 'bring snacks'],
    title: { font: 'Bigshot One', w: 400, px: 108, color: 'cream', box: 'deep' },
    sub: { font: 'Poppins', w: 400, px: 57, color: 'white', shadow: true }
  }
];
/* stylish:start */
/* New stylish looks to review (fx: hollow, sticker, hard, long, glow, double, marker, wave; round: pill box). */
window.EXTRA = window.EXTRA || {};
window.EXTRA.relationships = [
  {id: "date-glow", name: "Date glow", direction: "Date night", alias: "Neon", isNew: 1, words: ["date night", "our 5th anniversary"], title: {font: "Shrikhand", w: 400, px: 112, color: "white", fx: "glow", fxc: "accent"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "how-we-met", name: "How we met", direction: "Story", alias: "Sticker", isNew: 1, words: ["how we met", "a long story"], title: {font: "Knewave", w: 400, px: 116, color: "deep", stroke: "white", strokeW: .1, fx: "sticker"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}, rotate: -4},
  {id: "first-date", name: "First date", direction: "Story", alias: "Wave", isNew: 1, words: ["first date", "a picnic in the park"], title: {font: "Fredoka", w: 600, px: 112, color: "ink", box: "white", fx: "wave"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "bestie-test", name: "Bestie test", direction: "Game", alias: "Reverse outline", isNew: 1, words: ["bestie test", "who knows me better?"], title: {font: "Abril Fatface", w: 400, px: 124, color: "deep", stroke: "cream", strokeW: .06}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}}
];
/* stylish:end */
