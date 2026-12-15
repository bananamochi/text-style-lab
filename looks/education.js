/* Education & Learning look recipes (draft). Same fields as looks/food.js. */
window.LOOKS = window.LOOKS || {}; window.MORE = window.MORE || {}; window.BENCH = window.BENCH || {}; window.PLACE = window.PLACE || {};
window.PLACE.education = 'top'; /* the teacher or the work is usually in the middle */
window.LOOKS.education = [
  {
    id: 'step-card', name: 'Step card', direction: 'How-to', alias: 'Modern Bold', words: ['STEP 1', 'fold the corners in first'],
    title: { font: 'Barlow Condensed', w: 700, px: 160, caps: 1, track: .05, color: 'white', box: 'deep' },
    sub: { font: 'DM Serif Display', w: 400, px: 66, i: 1, color: 'white', shadow: true }
  },
  {
    id: 'myth-fact', name: 'Myth vs fact', direction: 'Myth busting', alias: 'Strong', words: ['MYTH VS FACT', "you don't need to memorize it"],
    title: { font: 'Archivo Black', w: 400, px: 96, track: .06, color: 'white', stroke: 'ink', strokeW: .085 },
    sub: { font: 'Inter', w: 400, px: 54, color: 'ink', box: 'white' }
  },
  {
    id: 'quick-trick', name: 'Quick trick', direction: 'Tip', alias: 'Handwritten', words: ['the 10-second trick', 'NOBODY TELLS YOU'],
    title: { font: 'Caveat', w: 600, px: 124, color: 'tint', shadow: true },
    sub: { font: 'Montserrat', w: 500, px: 57, caps: 1, track: .2, color: 'white', shadow: true }
  },
  {
    id: 'why-it-works', name: 'Why it works', direction: 'Explainer', alias: 'Editorial', words: ['why it works', 'the short version'],
    title: { font: 'DM Serif Display', w: 400, px: 116, color: 'ink', box: 'cream' },
    sub: { font: 'Inter', w: 400, px: 56, color: 'ink', box: 'cream' }
  },
  {
    id: 'dont-skip', name: 'Don\'t skip', direction: 'Warning', alias: 'Modern', words: ["DON'T SKIP THIS", 'it changes the result'],
    title: { font: 'Oswald', w: 600, px: 120, caps: 1, track: .03, color: 'ink', box: 'tint' },
    sub: { font: 'Inter', w: 400, px: 56, color: 'white', shadow: true }
  },
  {
    id: 'note-to-self', name: 'Note to self', direction: 'Study tips', alias: 'Editor', align: 'left', words: ['note to self:', 'review in 24 hours'],
    title: { font: 'Courier Prime', w: 700, px: 88, color: 'ink', box: 'white' },
    sub: { font: 'Inter', w: 400, px: 56, color: 'ink', box: 'white' }
  }
];
window.MORE.education = [
  {
    id: 'pop-quiz', name: 'Pop quiz', direction: 'Quiz', alias: 'Chivo', isNew: 1, rotate: -2, words: ['POP QUIZ', 'answer in 3 seconds'],
    title: { font: 'Chivo', w: 700, px: 120, caps: 1, track: .04, color: 'white', box: 'deep' },
    sub: { font: 'Montserrat', w: 500, px: 57, color: 'white', shadow: true }
  },
  {
    id: 'lesson-title', name: 'Lesson title', direction: 'Explainer', alias: 'Literature', isNew: 1, words: ['LESSON 4', 'the history part'],
    title: { font: 'EB Garamond', w: 400, px: 120, caps: 1, track: .12, bold: .02, color: 'white', shadow: true },
    sub: { font: 'DM Serif Display', w: 400, px: 68, i: 1, color: 'tint', shadow: true }
  }
];
