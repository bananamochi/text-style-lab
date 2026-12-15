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
