/* DIY, Crafts & Making look recipes (draft). Same fields as looks/food.js. */
window.LOOKS = window.LOOKS || {}; window.MORE = window.MORE || {}; window.BENCH = window.BENCH || {}; window.PLACE = window.PLACE || {};
window.PLACE.diy = 'top'; /* hands and the project are usually in the middle and below */
window.LOOKS.diy = [
  {
    id: 'thrift-flip', name: 'Thrift flip', direction: 'Makeover', alias: 'Atomic Marker', rotate: 3, words: ['thrift flip', '$12 and one weekend'],
    title: { font: 'Permanent Marker', w: 400, px: 124, color: 'ink', box: 'tint' },
    sub: { font: 'Inter', w: 600, px: 54, color: 'ink', box: 'white' }
  },
  {
    id: 'supply-list', name: 'Supply list', direction: 'How-to', alias: 'Editor', align: 'left', words: ["you'll need:", 'glue, clamps, 1 hour'],
    title: { font: 'Courier Prime', w: 700, px: 84, color: 'ink', box: 'white' },
    sub: { font: 'Inter', w: 400, px: 56, color: 'ink', box: 'white' }
  },
  {
    id: 'step-one', name: 'Step one', direction: 'How-to', alias: 'Strong', words: ['01', 'sand it smooth first'],
    title: { font: 'Archivo Black', w: 400, px: 190, track: .06, color: 'tint', stroke: 'ink', strokeW: .07 },
    sub: { font: 'Inter', w: 600, px: 56, color: 'white', box: 'ink' }
  },
  {
    id: 'project-time', name: 'Project time', direction: 'Planning', alias: 'Bold', words: ['PROJECT TIME: 2 HRS', 'drying not included'],
    title: { font: 'Anton', w: 400, px: 112, track: .03, color: 'white', box: 'ink' },
    sub: { font: 'Caveat', w: 600, px: 76, color: 'tint', shadow: true }
  },
  {
    id: 'total-cost', name: 'Total cost', direction: 'Budget', alias: 'Bowlby', words: ['TOTAL: $12', 'worth every minute'],
    title: { font: 'Bowlby One', w: 400, px: 116, track: .06, color: 'cream', box: 'deep' },
    sub: { font: 'Inter', w: 600, px: 54, color: 'white', shadow: true }
  },
  {
    id: 'slow-project', name: 'Slow project', direction: 'Slow making', alias: 'Editorial', words: ['a slow sunday project', 'FOR THE HALLWAY'],
    title: { font: 'DM Serif Display', w: 400, i: 1, px: 104, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 400, px: 54, caps: 1, track: .22, color: 'white', shadow: true }
  }
];
window.MORE.diy = [
  {
    id: 'measure-twice', name: 'Measure twice', direction: 'Funny', alias: 'Typewriter', isNew: 1, words: ['measure twice', '(I measured once)'],
    title: { font: 'Special Elite', w: 400, px: 96, color: 'ink', box: 'cream' },
    sub: { font: 'Caveat', w: 600, px: 76, color: 'deep', box: 'cream' }
  },
  {
    id: 'before-after', name: 'Before & after', direction: 'Makeover', alias: 'Strong', isNew: 1, words: ['BEFORE & AFTER', 'same dresser, new life'],
    title: { font: 'Montserrat', w: 800, px: 92, caps: 1, color: 'ink', box: 'tint' },
    sub: { font: 'Inter', w: 600, px: 54, color: 'white', shadow: true }
  }
];
