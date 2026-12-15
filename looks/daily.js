/* Lifestyle, Hobbies & Personal Interests look recipes (draft). Same fields as looks/food.js. */
window.LOOKS = window.LOOKS || {}; window.MORE = window.MORE || {}; window.BENCH = window.BENCH || {}; window.PLACE = window.PLACE || {};
window.PLACE.daily = 'top'; /* the person is usually in the middle */
window.LOOKS.daily = [
  {
    id: 'morning-note', name: 'Morning note', direction: 'Routine', alias: 'Handwritten', words: ['6:30am, again', 'small wins today'],
    title: { font: 'Caveat', w: 600, px: 132, color: 'white', shadow: true },
    sub: { font: 'Poppins', w: 400, px: 57, color: 'ink', box: 'tint' }
  },
  {
    id: 'timestamp', name: 'Timestamp', direction: 'Routine', alias: 'Editor', words: ['7:15 AM', 'journal, then the walk'],
    title: { font: 'Courier Prime', w: 700, px: 104, color: 'ink', box: 'white' },
    sub: { font: 'DM Serif Display', w: 400, px: 68, i: 1, color: 'white', shadow: true }
  },
  {
    id: 'romanticizing', name: 'Romanticizing', direction: 'Vlog', alias: 'Editorial', words: ['romanticizing my errands', 'PART 3'],
    title: { font: 'DM Serif Display', w: 400, px: 100, i: 1, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 400, px: 56, caps: 1, track: .24, color: 'tint', shadow: true }
  },
  {
    id: 'three-things', name: 'Three things', direction: 'Diary', alias: 'Albert Sans', align: 'left', words: ['3 things that made today', '#2 was a nap'],
    title: { font: 'Albert Sans', w: 700, px: 84, color: 'ink', box: 'white' },
    sub: { font: 'Poppins', w: 400, px: 57, color: 'ink', box: 'tint' }
  },
  {
    id: 'day-in-life', name: 'Day in my life', direction: 'Vlog', alias: 'Modern', words: ['A DAY IN MY LIFE', 'as a lab researcher'],
    title: { font: 'Bebas Neue', w: 400, px: 144, track: .03, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 400, px: 56, color: 'ink', box: 'white' }
  },
  {
    id: 'slow-start', name: 'Slow start', direction: 'Slow living', alias: 'Signature', words: ['a slow start', 'no plans till noon'],
    title: { font: 'Yellowtail', w: 400, px: 124, color: 'cream', shadow: true },
    sub: { font: 'Poppins', w: 400, px: 57, color: 'white', shadow: true }
  }
];
window.MORE.daily = [
  {
    id: 'dear-diary', name: 'Dear diary', direction: 'Diary', alias: 'Typewriter', isNew: 1, words: ['dear diary,', 'today was a good one'],
    title: { font: 'Special Elite', w: 400, px: 96, color: 'ink', box: 'cream' },
    sub: { font: 'DM Serif Display', w: 400, px: 68, i: 1, color: 'deep', box: 'cream' }
  },
  {
    id: 'sunday-list', name: 'Sunday list', direction: 'Routine', alias: 'Petit Formal', isNew: 1, words: ['sunday reset', 'CLEAN · COOK · REST'],
    title: { font: 'Petit Formal Script', w: 400, px: 120, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 400, px: 54, caps: 1, track: .24, color: 'white', shadow: true }
  }
];
/* stylish:start */
/* New stylish looks to review (fx: hollow, sticker, hard, long, glow, double, marker, wave; round: pill box). */
window.EXTRA = window.EXTRA || {};
window.EXTRA.daily = [
  {id: "slow-morning", name: "Slow morning", direction: "Routine", alias: "Pill", isNew: 1, words: ["SLOW MORNING", "6 am, no phone"], title: {font: "Montserrat", w: 800, px: 80, color: "ink", box: "tint", round: 1}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "reset", name: "Reset", direction: "Weekly", alias: "Hollow outline", isNew: 1, words: ["RESET", "sunday edition"], title: {font: "Fredoka", w: 700, px: 150, color: "white", fx: "hollow", strokeW: .045}, sub: {font: "Inter", w: 600, px: 56, color: "ink", shadow: false, box: "tint"}},
  {id: "good-mood", name: "Good mood", direction: "Vlog", alias: "Wave", isNew: 1, words: ["good mood", "small joys of today"], title: {font: "Lilita One", w: 400, px: 116, color: "ink", box: "cream", fx: "wave"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "little-treat", name: "Little treat", direction: "Treat", alias: "Retro", isNew: 1, words: ["little treat", "the cafe edition"], title: {font: "Shrikhand", w: 400, px: 112, color: "cream", fx: "hard", fxc: "accent"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}}
];
/* stylish:end */
