/* Technology & AI look recipes (draft). Same fields as looks/food.js. */
window.LOOKS = window.LOOKS || {}; window.MORE = window.MORE || {}; window.BENCH = window.BENCH || {}; window.PLACE = window.PLACE || {};
window.PLACE.tech = 'top'; /* the device is usually in the middle */
window.LOOKS.tech = [
  {
    id: 'spec-line', name: 'Spec line', direction: 'Review', alias: 'Modern', words: ['4K · 60 FPS', 'on a $200 phone'],
    title: { font: 'Bebas Neue', w: 400, px: 156, track: .03, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 600, px: 56, color: 'ink', box: 'tint' }
  },
  {
    id: 'setup-steps', name: 'Setup steps', direction: 'How-to', alias: 'Clean', words: ['setup in 3 steps', 'no extra apps needed'],
    title: { font: 'Inter', w: 600, px: 88, color: 'white', box: 'deep' },
    sub: { font: 'Inter', w: 400, px: 56, color: 'ink', box: 'tint' }
  },
  {
    id: 'versus', name: 'Versus', direction: 'Comparison', alias: 'Airone', words: ['$15 VS $200', 'which tripod wins?'],
    title: { font: 'Bungee', w: 400, px: 100, color: 'tint', box: 'ink' },
    sub: { font: 'Inter', w: 600, px: 54, color: 'white', shadow: true }
  },
  {
    id: 'battery-test', name: 'Battery test', direction: 'Review', alias: 'Chivo', words: ['battery: 14 hrs', 'FULL WORKDAY TEST'],
    title: { font: 'Chivo', w: 700, px: 100, color: 'white', shadow: true },
    sub: { font: 'Montserrat', w: 500, px: 57, caps: 1, track: .2, color: 'tint', shadow: true }
  },
  {
    id: 'terminal', name: 'Terminal', direction: 'Setup', alias: 'Editor', align: 'left', words: ['> my desk, no cables', "here's how"],
    title: { font: 'Courier Prime', w: 700, px: 80, color: 'tint', box: 'ink' },
    sub: { font: 'Inter', w: 600, px: 56, color: 'ink', box: 'white' }
  },
  {
    id: 'unboxing', name: 'Unboxing', direction: 'First look', alias: 'Albert Sans', words: ['UNBOXING', 'the first 10 minutes'],
    title: { font: 'Albert Sans', w: 700, px: 124, caps: 1, track: .06, color: 'ink', box: 'tint' },
    sub: { font: 'Inter', w: 400, px: 54, color: 'white', shadow: true }
  }
];
window.MORE.tech = [
  {
    id: 'ai-chat', name: 'AI chat', direction: 'AI', alias: 'Clean', isNew: 1, align: 'left', words: ['me: make it shorter', 'AI: here are 9 paragraphs'],
    title: { font: 'Inter', w: 600, px: 76, color: 'ink', box: 'white' },
    sub: { font: 'Inter', w: 400, px: 56, color: 'white', box: 'deep' }
  },
  {
    id: 'worth-it', name: 'Worth it?', direction: 'Review', alias: 'Strong', isNew: 1, words: ['WORTH IT?', '3 months later'],
    title: { font: 'Montserrat', w: 800, px: 128, caps: 1, color: 'tint', shadow: true },
    sub: { font: 'Inter', w: 600, px: 56, color: 'ink', box: 'tint' }
  }
];
/* stylish:start */
/* New stylish looks to review (fx: hollow, sticker, hard, long, glow, double, marker, wave; round: pill box). */
window.EXTRA = window.EXTRA || {};
window.EXTRA.tech = [
  {id: "loading", name: "Loading", direction: "Setup", alias: "Pixel glow", isNew: 1, words: ["LOADING", "new desk setup tour"], title: {font: "Doto", w: 900, px: 116, color: "white", fx: "glow", fxc: "accent"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "honest-review", name: "Honest review", direction: "Review", alias: "Pill", isNew: 1, words: ["HONEST REVIEW", "after 30 days"], title: {font: "Montserrat", w: 800, px: 78, color: "ink", box: "tint", round: 1}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "upgrade", name: "Upgrade", direction: "Comparison", alias: "Hollow outline", isNew: 1, words: ["UPGRADE", "was it worth it?"], title: {font: "Rubik Mono One", w: 400, px: 100, color: "white", fx: "hollow"}, sub: {font: "Inter", w: 600, px: 56, color: "ink", shadow: false, box: "tint"}},
  {id: "hidden-feature", name: "Hidden feature", direction: "Tip", alias: "Reverse outline", isNew: 1, words: ["hidden feature", "turn this on now"], title: {font: "Righteous", w: 400, px: 112, color: "ink", stroke: "white", strokeW: .06}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}}
];
/* stylish:end */
