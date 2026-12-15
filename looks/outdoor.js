/* Travel & Local Experiences look recipes (draft). Same fields as looks/food.js. */
window.LOOKS = window.LOOKS || {}; window.MORE = window.MORE || {}; window.BENCH = window.BENCH || {}; window.PLACE = window.PLACE || {};
window.PLACE.outdoor = 'top'; /* sky or empty space is usually at the top */
window.LOOKS.outdoor = [
  {
    id: 'postcard', name: 'Postcard', direction: 'Scenic', alias: 'Script', words: ['hello, coast', 'DAY 2 · NO SIGNAL'],
    title: { font: 'Great Vibes', w: 400, px: 150, color: 'white', shadow: true },
    sub: { font: 'Montserrat', w: 500, px: 57, caps: 1, track: .22, color: 'white', shadow: true }
  },
  {
    id: 'location-tag', name: 'Location tag', direction: 'Destination', alias: 'Elegant', words: ['worth the early start', 'SEDONA, AZ'],
    title: { font: 'Playfair Display', w: 500, i: 1, px: 96, color: 'white', shadow: true },
    sub: { font: 'Montserrat', w: 500, px: 57, caps: 1, track: .25, color: 'ink', box: 'white' }
  },
  {
    id: 'trail-sign', name: 'Trail sign', direction: 'Hiking', alias: 'Modern', words: ['MILE 4 · 5,280 FT', 'the steep part'],
    title: { font: 'Bebas Neue', w: 400, px: 130, track: .03, color: 'cream', box: 'deep' },
    sub: { font: 'Inter', w: 600, px: 54, color: 'white', shadow: true }
  },
  {
    id: 'market-sign', name: 'Market sign', direction: 'Local spot', alias: 'Bigshot One', words: ['OLD TOWN MARKET', 'open til 2, cash only'],
    title: { font: 'Bigshot One', w: 400, px: 96, color: 'ink', box: 'tint' },
    sub: { font: 'Special Elite', w: 400, px: 57, color: 'ink', box: 'white' }
  },
  {
    id: 'summit', name: 'Summit', direction: 'Hiking', alias: 'Alumni Sans Black', words: ['WORTH THE CLIMB', '3 miles, 1 view'],
    title: { font: 'Alumni Sans', w: 900, px: 180, track: .02, color: 'white', shadow: true },
    sub: { font: 'Montserrat', w: 500, px: 57, color: 'ink', box: 'tint' }
  },
  {
    id: 'travel-diary', name: 'Travel diary', direction: 'Day in the life', alias: 'Signature', words: ['day 2. no signal.', 'and somehow fine'],
    title: { font: 'Yellowtail', w: 400, px: 124, color: 'tint', shadow: true },
    sub: { font: 'Special Elite', w: 400, px: 60, color: 'white', shadow: true }
  }
];
window.MORE.outdoor = [
  {
    id: 'train-ticket', name: 'Train ticket', direction: 'Getting there', alias: 'Aboreto', isNew: 1, words: ['LISBON TO PORTO', '3 hrs by train'],
    title: { font: 'Aboreto', w: 400, px: 80, caps: 1, track: .14, bold: .04, color: 'ink', box: 'white' },
    sub: { font: 'Special Elite', w: 400, px: 57, color: 'ink', box: 'white' }
  },
  {
    id: 'hidden-gem', name: 'Hidden gem', direction: 'Local spot', alias: 'Strong', isNew: 1, rotate: -2, words: ['HIDDEN GEM', 'no line, no crowd'],
    title: { font: 'Montserrat', w: 800, px: 108, caps: 1, color: 'white', box: 'deep' },
    sub: { font: 'Inter', w: 600, px: 54, color: 'white', shadow: true }
  }
];
/* stylish:start */
/* New stylish looks to review (fx: hollow, sticker, hard, long, glow, double, marker, wave; round: pill box). */
window.EXTRA = window.EXTRA || {};
window.EXTRA.outdoor = [
  {id: "greetings-from", name: "Greetings from", direction: "Destination", alias: "Retro", isNew: 1, words: ["greetings from", "the coast, day 3"], title: {font: "Shrikhand", w: 400, px: 110, color: "cream", fx: "hard", fxc: "accent"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "night-market", name: "Night market", direction: "Food trip", alias: "Neon", isNew: 1, words: ["night market", "what $20 gets you"], title: {font: "Righteous", w: 400, px: 112, color: "white", fx: "glow", fxc: "accent"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "beach-day", name: "Beach day", direction: "Day trip", alias: "Wave outline", isNew: 1, words: ["beach day", "sun, snacks, no plans"], title: {font: "Lilita One", w: 400, px: 124, color: "white", stroke: "ink", strokeW: .06, fx: "wave"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "road-trip", name: "Road trip", direction: "Route", alias: "Hollow outline", isNew: 1, words: ["ROAD TRIP", "1,200 km and 4 stops"], title: {font: "Climate Crisis", w: 400, px: 96, color: "white", fx: "hollow", strokeW: .05}, sub: {font: "Inter", w: 600, px: 56, color: "ink", shadow: false, box: "tint"}}
];
/* stylish:end */
