/* Books, Music & Entertainment look recipes (draft). Same fields as looks/food.js. */
window.LOOKS = window.LOOKS || {}; window.MORE = window.MORE || {}; window.BENCH = window.BENCH || {}; window.PLACE = window.PLACE || {};
window.PLACE.books = 'top'; /* the book, record or screen is usually in the middle */
window.LOOKS.books = [
  {
    id: 'five-stars', name: 'Five stars', direction: 'Review', alias: 'Poster', words: ['one-night read', '5 STARS · WOULD REREAD'],
    title: { font: 'Abril Fatface', w: 400, px: 112, color: 'cream', box: 'deep' },
    sub: { font: 'Inter', w: 600, px: 54, caps: 1, track: .16, color: 'white', shadow: true }
  },
  {
    id: 'hot-take', name: 'Hot take', direction: 'Opinion', alias: 'Strong', words: ['UNPOPULAR OPINION:', 'the sequel was better'],
    title: { font: 'Montserrat', w: 800, px: 80, caps: 1, color: 'ink', box: 'white' },
    sub: { font: 'EB Garamond', w: 400, i: 1, px: 80, color: 'white', shadow: true }
  },
  {
    id: 'top-five', name: 'Top five', direction: 'List', alias: 'Modern', words: ['TOP 5 ALBUMS', '#3 surprised me'],
    title: { font: 'Bebas Neue', w: 400, px: 160, track: .02, color: 'tint', shadow: true },
    sub: { font: 'Inter', w: 600, px: 56, color: 'ink', box: 'tint' }
  },
  {
    id: 'plot-twist', name: 'Plot twist', direction: 'Reaction', alias: 'Typewriter', words: ['chapter 12. I gasped.', 'no spoilers, I promise'],
    title: { font: 'Special Elite', w: 400, px: 84, color: 'white', shadow: true },
    sub: { font: 'EB Garamond', w: 400, i: 1, px: 70, color: 'white', shadow: true }
  },
  {
    id: 'on-repeat', name: 'On repeat', direction: 'Music', alias: 'Bold', align: 'left', words: ['on repeat this week', 'track 4, every time'],
    title: { font: 'Poppins', w: 600, px: 88, lower: 1, color: 'white', box: 'deep' },
    sub: { font: 'Poppins', w: 400, px: 60, color: 'ink', box: 'tint' }
  },
  {
    id: 'currently-reading', name: 'Currently reading', direction: 'Review', alias: 'Literature', words: ['currently reading', 'PAGE 112 OF 380'],
    title: { font: 'EB Garamond', w: 400, i: 1, px: 124, color: 'white', shadow: true },
    sub: { font: 'Montserrat', w: 500, px: 57, caps: 1, track: .2, color: 'tint', shadow: true }
  }
];
window.MORE.books = [
  {
    id: 'too-scary', name: 'Too scary', direction: 'Horror', alias: 'Creepster', isNew: 1, words: ['too scary to finish', '(I finished it)'],
    title: { font: 'Creepster', w: 400, px: 120, track: .04, color: 'tint', stroke: 'ink', strokeW: .07 },
    sub: { font: 'Inter', w: 600, px: 54, color: 'white', box: 'ink' }
  },
  {
    id: 'new-album', name: 'New album', direction: 'Music', alias: 'Strong', isNew: 1, rotate: -2, words: ['NEW ALBUM', 'first listen, no skips'],
    title: { font: 'Montserrat', w: 800, px: 112, caps: 1, color: 'cream', box: 'deep' },
    sub: { font: 'Poppins', w: 400, px: 57, color: 'white', shadow: true }
  }
];
/* stylish:start */
/* New stylish looks to review (fx: hollow, sticker, hard, long, glow, double, marker, wave; round: pill box). */
window.EXTRA = window.EXTRA || {};
window.EXTRA.books = [
  {id: "plot-twist", name: "Plot twist", direction: "Reaction", alias: "Hollow outline", isNew: 1, words: ["plot twist", "chapter 22 got me"], title: {font: "Abril Fatface", w: 400, px: 140, color: "cream", fx: "hollow", strokeW: .03}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "dark-academia", name: "Dark academia", direction: "List", alias: "Glow", isNew: 1, words: ["dark academia", "5 books for autumn"], title: {font: "Fruktur", w: 400, px: 112, color: "white", fx: "glow", fxc: "accent"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "five-stars", name: "Five stars", direction: "Review", alias: "Highlighter", isNew: 1, words: ["5 stars", "would read again"], title: {font: "Kalam", w: 700, px: 112, color: "white", fx: "marker", fxc: "accent"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "cozy-reads", name: "Cozy reads", direction: "Picks", alias: "Wave", isNew: 1, words: ["cozy reads", "for a rainy day"], title: {font: "Shrikhand", w: 400, px: 104, color: "ink", box: "cream", fx: "wave"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}}
];
/* stylish:end */
