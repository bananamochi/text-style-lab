/* Gardening & Plants look recipes (draft). Same fields as looks/food.js. */
window.LOOKS = window.LOOKS || {}; window.MORE = window.MORE || {}; window.BENCH = window.BENCH || {}; window.PLACE = window.PLACE || {};
window.PLACE.gardening = 'top'; /* plants usually sit low in the frame */
window.LOOKS.gardening = [
  {
    id: 'growth-log', name: 'Growth log', direction: 'Progress', alias: 'Modern', words: ['DAY 1 VS DAY 30', 'same pothos, same window'],
    title: { font: 'Bebas Neue', w: 400, px: 150, track: .03, color: 'white', shadow: true },
    sub: { font: 'Poppins', w: 400, px: 57, color: 'ink', box: 'tint' }
  },
  {
    id: 'plant-label', name: 'Plant label', direction: 'Plant ID', alias: 'Elegant', words: ['Monstera deliciosa', 'the swiss cheese plant'],
    title: { font: 'Playfair Display', w: 500, i: 1, px: 96, color: 'ink', box: 'cream' },
    sub: { font: 'Inter', w: 400, px: 54, color: 'ink', box: 'cream' }
  },
  {
    id: 'care-card', name: 'Care card', direction: 'Care tips', alias: 'Bubble', words: ['WATER ONCE A WEEK', 'bright, indirect light'],
    title: { font: 'Fredoka', w: 700, px: 92, color: 'ink', box: 'tint' },
    sub: { font: 'Poppins', w: 400, px: 57, color: 'ink', box: 'white' }
  },
  {
    id: 'thriving', name: 'Thriving', direction: 'Progress', alias: 'Handwritten', words: ["she's thriving now", 'week 6 after repotting'],
    title: { font: 'Caveat', w: 600, px: 128, color: 'tint', shadow: true },
    sub: { font: 'Playfair Display', w: 600, px: 60, color: 'white', shadow: true }
  },
  {
    id: 'root-check', name: 'Root check', direction: 'Care tips', alias: 'Amiri', words: ['root-bound?', 'SPOT IT BEFORE IT STALLS'],
    title: { font: 'Amiri', w: 700, px: 128, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 400, px: 54, caps: 1, track: .14, color: 'ink', box: 'tint' }
  },
  {
    id: 'slow-repot', name: 'Slow repot', direction: 'Slow living', alias: 'Signature', words: ['slow sunday repot', 'soil, roots, done'],
    title: { font: 'Yellowtail', w: 400, px: 124, color: 'cream', shadow: true },
    sub: { font: 'Poppins', w: 400, px: 57, color: 'white', shadow: true }
  }
];
window.MORE.gardening = [
  {
    id: 'first-harvest', name: 'First harvest', direction: 'Harvest', alias: 'Editorial', isNew: 1, words: ['first harvest', 'from 2 seeds'],
    title: { font: 'DM Serif Display', w: 400, px: 120, color: 'cream', box: 'deep' },
    sub: { font: 'Poppins', w: 400, px: 57, color: 'white', shadow: true }
  },
  {
    id: 'seed-packet', name: 'Seed packet', direction: 'Plant ID', alias: 'Aboreto', isNew: 1, words: ['BASIL', 'sow in spring · full sun'],
    title: { font: 'Aboreto', w: 400, px: 120, caps: 1, track: .2, bold: .04, color: 'ink', box: 'cream' },
    sub: { font: 'Inter', w: 400, px: 54, color: 'ink', box: 'cream' }
  }
];
