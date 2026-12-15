/* Fitness, Health, Sports & Wellness look recipes (draft). Same fields as looks/food.js. */
window.LOOKS = window.LOOKS || {}; window.MORE = window.MORE || {}; window.BENCH = window.BENCH || {}; window.PLACE = window.PLACE || {};
window.PLACE.fitness = 'top'; /* the body fills the frame below */
window.LOOKS.fitness = [
  {
    id: 'big-number', name: 'Big number', direction: 'Challenge', alias: 'Bold', words: ['100 PUSH-UPS', 'DAY 12 OF 30'],
    title: { font: 'Anton', w: 400, px: 160, track: .01, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 600, px: 54, caps: 1, track: .18, color: 'ink', box: 'tint' }
  },
  {
    id: 'scoreboard', name: 'Scoreboard', direction: 'Results', alias: 'Modern', words: ['5K · 34:12', 'new personal best'],
    title: { font: 'Bebas Neue', w: 400, px: 150, track: .02, color: 'tint', box: 'ink' },
    sub: { font: 'Inter', w: 600, px: 54, color: 'white', box: 'ink' }
  },
  {
    id: 'round-timer', name: 'Round timer', direction: 'Workout', alias: 'Strong', words: ['ROUND 3 · 0:45', 'keep your back flat'],
    title: { font: 'Archivo Black', w: 400, px: 88, track: .07, color: 'white', stroke: 'ink', strokeW: .085 },
    sub: { font: 'Inter', w: 600, px: 54, color: 'ink', box: 'white' }
  },
  {
    id: 'form-cue', name: 'Form cue', direction: 'How-to', alias: 'Directional', words: ['KNEES OVER TOES', 'not past them'],
    title: { font: 'Barlow Condensed', w: 700, px: 120, caps: 1, track: .03, color: 'white', box: 'ink' },
    sub: { font: 'Inter', w: 600, px: 54, color: 'ink', box: 'tint' }
  },
  {
    id: 'breathe', name: 'Breathe', direction: 'Wellness', alias: 'Literature', words: ['breathe in', 'hold for 4'],
    title: { font: 'EB Garamond', w: 400, i: 1, px: 128, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 400, px: 54, caps: 1, track: .24, color: 'white', shadow: true }
  },
  {
    id: 'new-pr', name: 'New PR', direction: 'Results', alias: 'Bowlby', rotate: -3, words: ['NEW PR!', 'deadlift · 120 kg'],
    title: { font: 'Bowlby One', w: 400, px: 120, track: .1, color: 'tint', stroke: 'ink', strokeW: .085 },
    sub: { font: 'Montserrat', w: 500, px: 57, color: 'white', box: 'ink' }
  }
];
window.MORE.fitness = [
  {
    id: 'leg-day', name: 'Leg day', direction: 'Workout', alias: 'Alumni Sans Black', isNew: 1, words: ['LEG DAY', 'no skipping'],
    title: { font: 'Alumni Sans', w: 900, px: 190, track: .02, color: 'white', shadow: true },
    sub: { font: 'Inter', w: 600, px: 54, caps: 1, track: .2, color: 'tint', shadow: true }
  },
  {
    id: 'stretch-label', name: 'Stretch label', direction: 'Wellness', alias: 'Modern', isNew: 1, words: ['10-MIN STRETCH', 'no equipment'],
    title: { font: 'Oswald', w: 600, px: 112, caps: 1, track: .02, color: 'white', box: 'deep' },
    sub: { font: 'Poppins', w: 400, px: 57, color: 'white', shadow: true }
  }
];
/* stylish:start */
/* New stylish looks to review (fx: hollow, sticker, hard, long, glow, double, marker, wave; round: pill box). */
window.EXTRA = window.EXTRA || {};
window.EXTRA.fitness = [
  {id: "hollow-legs", name: "Hollow", direction: "Workout", alias: "Hollow outline", isNew: 1, words: ["LEG DAY", "5 sets, no excuses"], title: {font: "Climate Crisis", w: 400, px: 100, color: "white", fx: "hollow"}, sub: {font: "Inter", w: 600, px: 56, color: "ink", shadow: false, box: "tint"}},
  {id: "pr-day", name: "PR day", direction: "Milestone", alias: "Long shadow", isNew: 1, words: ["PR DAY", "140 kg deadlift"], title: {font: "Rubik Mono One", w: 400, px: 104, color: "tint", fx: "long", fxc: "deep"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "no-days-off", name: "No days off", direction: "Motivation", alias: "Reverse outline", isNew: 1, words: ["NO DAYS OFF", "week 12 of 12"], title: {font: "Anton", w: 400, px: 150, color: "ink", stroke: "white", strokeW: .05, track: .04}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}},
  {id: "five-am", name: "5 AM club", direction: "Routine", alias: "Neon", isNew: 1, words: ["5 AM CLUB", "the morning routine"], title: {font: "Danfo", w: 400, px: 116, color: "white", fx: "glow", fxc: "accent"}, sub: {font: "Inter", w: 600, px: 56, color: "white", shadow: true}}
];
/* stylish:end */
