/* Home Interior & Design look recipes (draft). Same fields as looks/food.js. */
window.LOOKS = window.LOOKS || {}; window.MORE = window.MORE || {}; window.BENCH = window.BENCH || {}; window.PLACE = window.PLACE || {};
window.PLACE.home = 'middle';
window.LOOKS.home = [
  {
    id: 'price-tags', name: 'Price tags', direction: 'Budget', alias: 'Mono', align: 'left', words: ['lamp: $24', 'rug: $60'],
    title: { font: 'DM Mono', w: 500, px: 80, color: 'ink', box: 'white' },
    sub: { font: 'DM Mono', w: 500, px: 64, color: 'ink', box: 'white' }
  },
  {
    id: 'cozy-serif', name: 'Cozy serif', direction: 'Makeover', alias: 'Editorial', words: ['cozy corner, finally', 'THE LAMP DID IT'],
    title: { font: 'DM Serif Display', w: 400, px: 112, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 400, px: 54, caps: 1, track: .22, color: 'white', shadow: true }
  },
  {
    id: 'gallery-label', name: 'Gallery label', direction: 'Makeover', alias: 'Aboreto', words: ['ENTRYWAY RESET', 'before and after'],
    title: { font: 'Aboreto', w: 400, px: 84, caps: 1, track: .12, color: 'ink', box: 'cream' },
    sub: { font: 'Inter', w: 600, px: 56, color: 'ink', box: 'cream' }
  },
  {
    id: 'plant-note', name: 'Plant note', direction: 'Styling', alias: 'Handwritten', words: ['plant corner', '3 POTS · 1 SHELF'],
    title: { font: 'Caveat', w: 600, px: 128, color: 'tint', shadow: true },
    sub: { font: 'DM Mono', w: 500, px: 57, color: 'white', shadow: true }
  },
  {
    id: 'quick-fix', name: 'Quick fix', direction: 'Organizing', alias: 'Bold', words: ['DONE IN 20 MIN', 'one shelf at a time'],
    title: { font: 'Anton', w: 400, px: 140, track: .03, pad: 1.6, color: 'cream', shadow: true },
    sub: { font: 'DM Mono', w: 500, px: 57, color: 'ink', box: 'cream' }
  },
  {
    id: 'sunday-reset', name: 'Sunday reset', direction: 'Slow living', alias: 'Literature', words: ['slow sunday reset', 'LIVING ROOM'],
    title: { font: 'EB Garamond', w: 400, i: 1, px: 116, color: 'white', shadow: true },
    sub: { font: 'DM Mono', w: 500, px: 57, caps: 1, track: .16, color: 'white', shadow: true }
  }
];
window.MORE.home = [
  {
    id: 'small-wins', name: 'Small wins', direction: 'Budget', alias: 'Albert Sans', isNew: 1, align: 'left', words: ['small apartment wins', 'all under $100'],
    title: { font: 'Albert Sans', w: 700, px: 88, lower: 1, color: 'ink', box: 'tint' },
    sub: { font: 'Inter', w: 400, px: 54, color: 'ink', box: 'tint' }
  },
  {
    id: 'reading-nook', name: 'Reading nook', direction: 'Makeover', alias: 'Amiri', isNew: 1, words: ['the reading nook', 'built from scrap wood'],
    title: { font: 'Amiri', w: 700, px: 112, color: 'white', shadow: true },
    sub: { font: 'Caveat', w: 600, px: 72, color: 'tint', shadow: true }
  },
  {
    id: 'move-in', name: 'Move-in day', direction: 'Milestone', alias: 'Petit Formal', isNew: 1, words: ['home sweet home', 'MOVE-IN DAY'],
    title: { font: 'Petit Formal Script', w: 400, px: 120, color: 'cream', shadow: true },
    sub: { font: 'Inter', w: 400, px: 54, caps: 1, track: .24, color: 'cream', shadow: true }
  }
];
