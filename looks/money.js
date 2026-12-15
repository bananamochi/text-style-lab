/* Money & Personal Finance look recipes (draft). Same fields as looks/food.js. */
window.LOOKS = window.LOOKS || {}; window.MORE = window.MORE || {}; window.BENCH = window.BENCH || {}; window.PLACE = window.PLACE || {};
window.PLACE.money = 'top'; /* the person or the screen is usually in the middle */
window.LOOKS.money = [
  {
    id: 'saved', name: 'Saved', direction: 'Results', alias: 'Bold', words: ['$1,200 SAVED', 'in 3 months, no side hustle'],
    title: { font: 'Anton', w: 400, px: 160, track: .02, color: 'tint', shadow: true },
    sub: { font: 'Inter', w: 400, px: 56, color: 'ink', box: 'white' }
  },
  {
    id: 'price-drop', name: 'Price drop', direction: 'Budget', alias: 'Mono', words: ['was $410, now $260', 'same essentials, new plan'],
    title: { font: 'DM Mono', w: 500, px: 100, color: 'white', box: 'ink' },
    sub: { font: 'Inter', w: 400, px: 56, color: 'ink', box: 'tint' }
  },
  {
    id: 'money-diary', name: 'Money diary', direction: 'Diary', alias: 'Literature', words: ['money diary, week 2', 'WHAT I SPENT'],
    title: { font: 'EB Garamond', w: 400, px: 120, i: 1, color: 'white', shadow: true },
    sub: { font: 'Montserrat', w: 500, px: 57, caps: 1, track: .18, color: 'tint', shadow: true }
  },
  {
    id: 'rule-card', name: 'Rule card', direction: 'Explainer', alias: 'Strong', words: ['THE 50/30/20 RULE', 'in one minute'],
    title: { font: 'Archivo Black', w: 400, px: 88, color: 'ink', box: 'tint' },
    sub: { font: 'Inter', w: 400, px: 56, color: 'white', shadow: true }
  },
  {
    id: 'receipt', name: 'Receipt', direction: 'Budget', alias: 'Editor', align: 'left', words: ['apps: $45 to $15', 'the math on cutting two'],
    title: { font: 'Courier Prime', w: 700, px: 88, color: 'ink', box: 'white' },
    sub: { font: 'Inter', w: 400, px: 56, color: 'ink', box: 'white' }
  },
  {
    id: 'my-budget', name: 'My budget', direction: 'Explainer', alias: 'Bowlby', rotate: -2, words: ['MY BUDGET', 'what I cut, what I kept'],
    title: { font: 'Bowlby One', w: 400, px: 116, track: .06, color: 'cream', stroke: 'deep', strokeW: .08 },
    sub: { font: 'Montserrat', w: 500, px: 57, color: 'white', box: 'ink' }
  }
];
window.MORE.money = [
  {
    id: 'no-spend', name: 'No-spend week', direction: 'Challenge', alias: 'Alumni Sans Black', isNew: 1, words: ['NO-SPEND WEEK', 'DAY 4 OF 7'],
    title: { font: 'Alumni Sans', w: 900, px: 180, track: .02, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 600, px: 54, caps: 1, track: .2, color: 'tint', shadow: true }
  },
  {
    id: 'net-worth', name: 'Net worth', direction: 'Progress', alias: 'Chivo', isNew: 1, words: ['net worth update', 'month 6'],
    title: { font: 'Chivo', w: 700, px: 96, color: 'ink', box: 'white' },
    sub: { font: 'Montserrat', w: 500, px: 57, color: 'ink', box: 'tint' }
  }
];
/* stylish:start */
/* New stylish looks to review (fx: hollow, sticker, hard, long, glow, double, marker, wave; round: pill box). */
window.EXTRA = window.EXTRA || {};
window.EXTRA.money = [
  {id: "saved-5k", name: "Saved 5k", direction: "Milestone", alias: "Retro", isNew: 1, words: ["saved $5,000", "in 6 months"], title: {font: "Gorditas", w: 700, px: 112, color: "cream", fx: "hard", fxc: "accent"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "no-spend", name: "No spend", direction: "Challenge", alias: "Neon", isNew: 1, words: ["NO SPEND", "month 2, day 18"], title: {font: "Danfo", w: 400, px: 120, color: "white", fx: "glow", fxc: "accent"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "budget-win", name: "Budget win", direction: "Tip", alias: "Sticker", isNew: 1, words: ["budget win", "groceries for $50"], title: {font: "Knewave", w: 400, px: 120, color: "deep", stroke: "white", strokeW: .1, fx: "sticker"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}, rotate: -3},
  {id: "paid-off", name: "Paid off", direction: "Milestone", alias: "Double outline", isNew: 1, words: ["PAID OFF", "the last loan payment"], title: {font: "Lilita One", w: 400, px: 136, color: "white", stroke: "ink", strokeW: .05, fx: "double", fxc: "accent"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}}
];
/* stylish:end */
