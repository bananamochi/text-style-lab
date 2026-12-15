/* Work, Business & Careers look recipes (draft). Same fields as looks/food.js. */
window.LOOKS = window.LOOKS || {}; window.MORE = window.MORE || {}; window.BENCH = window.BENCH || {}; window.PLACE = window.PLACE || {};
window.PLACE.work = 'top'; /* the person is usually in the middle */
window.LOOKS.work = [
  {
    id: 'clock-in', name: 'Clock in', direction: 'Day in the life', alias: 'Mono', words: ['9:00 AM', 'first call of the day'],
    title: { font: 'DM Mono', w: 500, px: 120, color: 'tint', box: 'ink' },
    sub: { font: 'Inter', w: 400, px: 56, color: 'white', shadow: true }
  },
  {
    id: 'grad-tips', name: 'Grad tips', direction: 'Advice', alias: 'Strong', words: ['3 tips for new grads', '#2 took me 5 years'],
    title: { font: 'Montserrat', w: 800, px: 84, color: 'white', box: 'deep' },
    sub: { font: 'Poppins', w: 400, px: 57, color: 'ink', box: 'white' }
  },
  {
    id: 'week-plan', name: 'Week plan', direction: 'Productivity', alias: 'Editorial', words: ['how I plan my week', '15 MIN · EVERY SUNDAY'],
    title: { font: 'DM Serif Display', w: 400, px: 108, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 600, px: 54, caps: 1, track: .16, color: 'ink', box: 'tint' }
  },
  {
    id: 'checklist', name: 'Checklist', direction: 'Career', alias: 'Albert Sans', align: 'left', words: ['1. update the resume', '2. ask for the intro'],
    title: { font: 'Albert Sans', w: 700, px: 80, color: 'ink', box: 'white' },
    sub: { font: 'Inter', w: 600, px: 56, color: 'ink', box: 'tint' }
  },
  {
    id: 'time-block', name: 'Time block', direction: 'Productivity', alias: 'Modern Bold', words: ['5 MIN', 'before every meeting'],
    title: { font: 'Barlow Condensed', w: 700, px: 190, caps: 1, track: .02, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 600, px: 56, color: 'ink', box: 'white' }
  },
  {
    id: 'small-habits', name: 'Small habits', direction: 'Productivity', alias: 'Poster', words: ['small habits, big week', 'what I do every Monday'],
    title: { font: 'Abril Fatface', w: 400, px: 92, color: 'cream', box: 'deep' },
    sub: { font: 'Poppins', w: 400, px: 57, color: 'white', shadow: true }
  }
];
window.MORE.work = [
  {
    id: 'out-of-office', name: 'Out of office', direction: 'Day in the life', alias: 'Chivo', isNew: 1, words: ['OUT OF OFFICE', 'back Monday'],
    title: { font: 'Chivo', w: 700, px: 104, caps: 1, track: .04, color: 'tint', box: 'ink' },
    sub: { font: 'Inter', w: 400, px: 56, color: 'white', shadow: true }
  },
  {
    id: 'nine-to-five', name: '9-to-5', direction: 'Day in the life', alias: 'Modern', isNew: 1, words: ['a day in my 9-to-5', 'MARKETING · NYC'],
    title: { font: 'Poppins', w: 400, px: 92, lower: 1, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 600, px: 54, caps: 1, track: .18, color: 'tint', shadow: true }
  }
];
/* stylish:start */
/* New stylish looks to review (fx: hollow, sticker, hard, long, glow, double, marker, wave; round: pill box). */
window.EXTRA = window.EXTRA || {};
window.EXTRA.work = [
  {id: "day-in-life", name: "Day in the life", direction: "Vlog", alias: "Pill", isNew: 1, words: ["day in the life", "of a product designer"], title: {font: "Inter", w: 600, px: 76, color: "ink", box: "tint", round: 1}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "first-raise", name: "First raise", direction: "Story", alias: "Highlighter", isNew: 1, words: ["my first raise", "what I said"], title: {font: "Kalam", w: 700, px: 104, color: "white", fx: "marker", fxc: "accent"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "ooo", name: "Out of office", direction: "Funny", alias: "Reverse outline", isNew: 1, words: ["OUT OF OFFICE", "see you monday"], title: {font: "Archivo Black", w: 400, px: 100, color: "ink", stroke: "white", strokeW: .06}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "promoted", name: "Promoted", direction: "Milestone", alias: "Long shadow", isNew: 1, words: ["PROMOTED", "after 2 years"], title: {font: "Bungee", w: 400, px: 104, color: "tint", fx: "long", fxc: "deep"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}}
];
/* stylish:end */
