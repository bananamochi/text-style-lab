/* Shared look library. One design per look, reused across categories.
   Each category recommends 6 looks (SIMPLE_CATS, below), approved on real footage. Its earlier picks (CATLOOKS, with its
   own sample words) and the one-niche SPECIALS make up its library.

   Recipe fields are described in docs/design/03-look-recipes.md:
   font, w (weight), i (italic), px (size on a 1080 x 1920 frame), caps / lower, track (letter spacing, em),
   color, box, round (pill box), pad, stroke + strokeW (outline), shadow (soft shadow), bold,
   fx (several allowed, space separated: hollow, sticker, hard, long, glow, double, marker, wave),
   fxc (effect color role), align, rotate, firm (a tighter, darker shadow for small or thin text).
   Color roles: white, ink, cream, plus accent, tint and deep taken from the creator's video.
   Boxes are a design choice (a label, tag or card), not a default: 6 of the 24 shared looks use one.
   As in the screenshot study (docs/design/08-screenshot-study.md): boxes are white with black text, shadows and
   outlines are dark, and yellow is the accent and the highlighter. No colored glows. */
(() => {
  const BUTTER = '#ffd84d';
  const SUB = (o = {}) => Object.assign({ font: 'DM Sans', w: 600, px: 56, color: 'white', shadow: true, firm: 1 }, o);
  /* Small spaced capitals in yellow read thin on light footage: they are a step heavier. */
  const CAPSUB = (o = {}) => SUB(Object.assign({ caps: 1, track: .2 }, o.color === 'tint' ? { w: 700 } : {}, o));

  const LIB = [
    /* Boxes & labels */
    { id: 'label-yellow', name: 'Yellow label', direction: 'Ranking', alias: 'Label', words: ['TOP 5 ALBUMS', '#3 surprised me'],
      title: { font: 'Oswald', w: 600, px: 120, caps: 1, track: .04, color: 'ink', box: BUTTER },
      sub: { font: 'Oswald', w: 500, px: 70, color: 'white', stroke: 'ink', strokeW: .06, shadow: true } },
    /* Outlines: white capitals with a dark edge read on bright and busy footage alike. */
    { id: 'outline-caps', name: 'Outline caps', direction: 'Count', alias: 'Outline', words: ['100 PUSH-UPS', 'day 12 of 30'],
      title: { font: 'Alumni Sans', w: 700, px: 178, caps: 1, track: .01, color: 'white', stroke: 'ink', strokeW: .045, shadow: true, lh: .95 },
      sub: { font: 'Alumni Sans', w: 700, px: 88, caps: 1, track: .04, color: 'white', stroke: 'ink', strokeW: .06, shadow: true } },
    { id: 'bold-label', name: 'Bold label', direction: 'Opinion', alias: 'Strong', words: ['HOT TAKE:', 'it was worth it'],
      title: { font: 'Manrope', w: 800, px: 92, caps: 1, track: .04, color: 'ink', box: 'white' },
      sub: { font: 'Manrope', w: 600, px: 72, color: 'white', shadow: true, firm: 1 } },
    { id: 'pill-tag', name: 'Pill tag', direction: 'Tag', alias: 'Pill', words: ['GLASS SKIN', 'my 4-step routine'],
      title: { font: 'Quicksand', w: 700, px: 118, caps: 1, track: .03, color: 'white', shadow: true },
      sub: { font: 'Quicksand', w: 700, px: 69, color: 'white', shadow: true, firm: 1 } },
    { id: 'highlighter', name: 'Highlighter', direction: 'Note', alias: 'Highlighter', words: ['remember this', 'it matters later'],
      title: { font: 'Kalam', w: 700, px: 100, color: 'ink', fx: 'marker', fxc: 'tint', gap: .28 },
      sub: SUB({ font: 'Kalam', w: 400, px: 62 }) },
    { id: 'sticky-note', name: 'Sticky note', direction: 'Note', alias: 'Marker', rotate: -3, words: ['thrift flip', '$12 and one weekend'],
      title: { font: 'Knewave', w: 400, px: 116, color: 'ink', box: 'white' },
      sub: { font: 'DM Sans', w: 600, px: 54, color: 'ink', box: 'white' } },

    /* Outlines */
    { id: 'bold-outline', name: 'Bold outline', direction: 'Step', alias: 'Directional', words: ['STEP 2', "don't skip this"],
      title: { font: 'Smooch Sans', w: 800, px: 150, caps: 1, track: .1, color: 'tint', stroke: 'ink', strokeW: .06 },
      sub: SUB({ px: 54 }) },
    { id: 'comic-outline', name: 'Comic outline', direction: 'Reaction', alias: 'Comic', rotate: -2, words: ['ZOOMIES!', 'every night at 9'],
      title: { font: 'Ultra', w: 400, px: 140, track: .04, color: 'tint', stroke: 'ink', strokeW: .07 },
      sub: { font: 'Ultra', w: 400, px: 54, color: 'ink', box: 'white' } },
    { id: 'reverse-outline', name: 'Reverse outline', direction: 'Swatch', alias: 'Reverse outline', words: ['cherry red', 'on 3 skin tones'],
      title: { font: 'Lobster', w: 400, px: 116, color: 'deep', stroke: 'cream', strokeW: .06 },
      sub: SUB() },
    { id: 'hollow', name: 'Hollow', direction: 'Statement', alias: 'Hollow outline', words: ['RESET', 'sunday edition'],
      title: { font: 'Albert Sans', w: 900, px: 104, color: 'white', fx: 'hollow', strokeW: .05 },
      sub: SUB() },
    { id: 'double-outline', name: 'Double outline', direction: 'Milestone', alias: 'Double outline', words: ['DONE', '30 days, every day'],
      title: { font: 'Lobster', w: 400, px: 136, color: 'white', stroke: 'ink', strokeW: .05, fx: 'double', fxc: 'ink' },
      sub: SUB() },

    /* Shadows & glows */
    { id: 'big-number', name: 'Big number', direction: 'Count', alias: 'Bold', words: ['100 PUSH-UPS', 'day 12 of 30'],
      title: { font: 'Oswald', w: 600, px: 160, track: .02, color: 'white', shadow: true },
      sub: CAPSUB({ font: 'Oswald', w: 500, px: 60, track: .14, color: 'tint' }) },
    { id: 'strong-caps', name: 'Strong caps', direction: 'Question', alias: 'Strong', words: ['WORTH IT?', '3 months later'],
      title: { font: 'Albert Sans', w: 900, px: 120, caps: 1, track: .03, color: 'white', fx: 'long', fxc: 'deep' },
      sub: { font: 'Albert Sans', w: 700, px: 70, color: 'white', shadow: true, firm: 1 } },
    { id: 'editorial-serif', name: 'Editorial serif', direction: 'Editorial', alias: 'Elegant', words: ['5-minute snack plate', 'no stove needed'],
      title: { font: 'Crimson Text', w: 600, i: 1, px: 110, color: 'white', shadow: true },
      sub: CAPSUB({ font: 'Crimson Text', w: 700, px: 56, track: .14 }) },
    { id: 'typewriter', name: 'Typewriter', direction: 'Story', alias: 'Typewriter', words: ['chapter 12. I gasped.', 'no spoilers, I promise'],
      title: { font: 'VT323', w: 400, px: 114, color: 'white', shadow: true },
      sub: { font: 'DM Sans', w: 500, px: 70, color: 'white', shadow: true } },
    { id: 'script-signature', name: 'Script signature', direction: 'Soft', alias: 'Signature', words: ['so glowy', 'berry tint · $8'],
      title: { font: 'Parisienne', w: 400, px: 136, color: 'tint', shadow: true },
      sub: CAPSUB({ font: 'Manrope', w: 500, px: 57 }) },
    { id: 'handwritten-note', name: 'Handwritten note', direction: 'Cozy', alias: 'Handwritten', words: ['the secret is the salt', 'trust me'],
      title: { font: 'Pangolin', w: 400, px: 128, color: 'tint', shadow: true },
      sub: SUB({ w: 500 }) },
    { id: 'soft-lowercase', name: 'Soft lowercase', direction: 'Calm', alias: 'Modern', words: ['sunday batch cook', '4 lunches, done'],
      title: { font: 'Outfit', w: 500, px: 114, lower: 1, color: 'white', shadow: true },
      sub: CAPSUB({ font: 'Outfit', w: 800, px: 54, track: .18, color: 'tint' }) },
    { id: 'retro-shadow', name: 'Retro shadow', direction: 'Retro', alias: 'Retro', words: ['little treat', 'the cafe edition'],
      title: { font: 'Lobster', w: 400, px: 112, color: 'white', fx: 'hard', fxc: 'ink' },
      sub: SUB({ font: 'Lobster', w: 400, px: 72 }) },
    { id: 'long-shadow', name: 'Long shadow', direction: 'Milestone', alias: 'Long shadow', words: ['BUILD IT', 'a bench for $40'],
      title: { font: 'Ultra', w: 400, px: 108, color: 'tint', fx: 'long', fxc: 'deep' },
      sub: SUB() },

    /* Fun */
    { id: 'wave', name: 'Wave', direction: 'Playful', alias: 'Wave', words: ['good mood', 'small joys of today'],
      title: { font: 'Lobster', w: 400, px: 120, color: 'white', stroke: 'ink', strokeW: .06, fx: 'wave' },
      sub: SUB() },
    /* Approved from the review board: no-background and rounded-panel looks built on the type research. */
    { id: 'recipe-card', name: 'Handwritten', direction: 'Note', alias: 'Soft', place: 'middle', words: ['Red lentil soup', 'weeknight dinners'],
      title: { font: 'Pangolin', w: 400, px: 150, color: 'white', shadow: true },
      sub: { font: 'Pangolin', w: 400, px: 74, color: 'white', shadow: true } },
    { id: 'menu-plaque', name: 'Menu serif', direction: 'Editorial', alias: 'Elegant', place: 'middle', words: ['Five-minute', 'dinner sides'],
      title: { font: 'Slabo 27px', w: 400, px: 136, track: -.01, color: 'white', shadow: true },
      sub: { font: 'Slabo 27px', w: 400, px: 62, caps: 1, track: .12, color: 'white', shadow: true } },
    { id: 'slab-badge', name: 'Warm slab', direction: 'Recipe', alias: 'Bold', place: 'middle', subFirst: 1, words: ['GINGER SOUP', '5 recipes for'],
      title: { font: 'Ultra', w: 400, px: 130, caps: 1, track: .02, color: '#f2c9a5', shadow: true },
      sub: { font: 'Quicksand', w: 700, px: 80, color: 'white', shadow: true } },
    { id: 'mono-step', name: 'Step label', direction: 'DIY', alias: 'Guide', place: 'top', subFirst: 1, words: ['Prime the wall', 'STEP 01'],
      title: { font: 'Kode Mono', w: 700, px: 128, track: -.02, color: 'white', shadow: true },
      sub: { font: 'Kode Mono', w: 500, px: 70, caps: 1, track: .08, color: 'tint', shadow: true } },
    { id: 'serif-mono', name: 'Pixel mono', direction: 'Tech', alias: 'Editorial', place: 'middle', subFirst: 1, words: ['Prompt better', 'TECH TIP 04'],
      title: { font: 'VT323', w: 400, px: 200, color: 'white', shadow: true },
      sub: { font: 'VT323', w: 400, px: 100, caps: 1, track: .06, color: 'tint', shadow: true } },
    { id: 'playful-pet', name: 'Playful pet', direction: 'Pets', alias: 'Playful', place: 'top', words: ['Meet Biscuit', 'day one at home'],
      title: { font: 'Pacifico', w: 400, px: 170, color: BUTTER, shadow: true },
      sub: { font: 'Pacifico', w: 400, px: 74, color: 'white', shadow: true } },
    { id: 'date-script', name: 'Script', direction: 'Relationships', alias: 'Romantic', place: 'middle', words: ['Date night', 'ideas for fall'],
      title: { font: 'Parisienne', w: 400, px: 180, color: 'white', shadow: true },
      sub: { font: 'Parisienne', w: 400, px: 100, color: 'white', shadow: true, firm: 1 } },
    { id: 'sport-italic', name: 'Sport italic', direction: 'Fitness', alias: 'Sporty', place: 'top', words: ['LEG DAY', '5 moves, no gym'],
      title: { font: 'Alumni Sans', w: 800, i: 1, px: 210, caps: 1, track: .02, color: 'white', shadow: true },
      sub: { font: 'Alumni Sans', w: 700, px: 72, caps: 1, track: .08, color: 'ink', box: BUTTER } }
  ];
  /* Trimmed for fewer choices: rare effects (Hollow, Double outline, Long shadow, Wave, Bold outline, Reverse outline)
     and one-offs (Sticky note, Typewriter, Warm slab). The renderer still supports their effects. */
  const TRIMMED = ['hollow', 'double-outline', 'long-shadow', 'wave', 'bold-outline', 'reverse-outline', 'sticky-note', 'typewriter', 'slab-badge'];
  for (let k = LIB.length - 1; k >= 0; k--) if (TRIMMED.includes(LIB[k].id)) LIB.splice(k, 1);

  /* Looks that only fit one niche. */
  /* One-category looks (Menu board, Dark academia, Too scary) were trimmed for fewer choices. */
  const SPECIALS = {};

  /* Each category: the looks it uses (first 6 = recommended), with its own sample words [title, subtext]. */
  const CATLOOKS = {
    food: [['editorial-serif', '5-minute snack plate', 'no stove needed'], ['handwritten-note', 'the secret is the salt', 'trust me'],
      ['bold-outline', 'STEP 2', "fold, don't stir"], ['strong-caps', '$3 VS $12', 'can you taste it?'], ['poster-tag', 'best tacos in town', '$2.50 each'],
      ['retro-shadow', 'late night eats', 'open til 2am'], ['label-card', "you'll need:", 'yogurt, berries, honey'], ['sticker', 'so good', '3 ingredients only'],
      ['glow', 'SPICY', 'level 10 of 10'], ['wave', 'noodle night', 'ready in 15 minutes'], ['script-signature', 'brown butter cookies', 'makes 12'],
      ['soft-lowercase', 'sunday batch cook', '4 lunches, done']],
    beauty: [['script-signature', 'so glowy', 'berry tint · $8'], ['magazine', 'GET READY', 'with me'], ['bold-label', '$8 VS $38', 'can you tell which?'],
      ['soft-lowercase', 'no-heat curls', 'overnight, 3 pins'], ['highlighter', 'my holy grail', 'no, really'], ['reverse-outline', 'cherry red', 'on 3 skin tones'],
      ['sticky-note', 'shade: everything', '(I bought two)'], ['pill-tag', 'GLASS SKIN', 'my 4-step routine'], ['editorial-serif', 'date night look', 'soft glam in 10 min'],
      ['handwritten-note', 'honest review', '3 weeks in'], ['wave', 'hair day', 'no heat, no stress']],
    fitness: [['big-number', '100 PUSH-UPS', 'day 12 of 30'], ['bold-outline', 'KNEES OVER TOES', 'not past them'], ['editorial-serif', 'breathe in', 'hold for 4'],
      ['strong-caps', 'LEG DAY', 'no skipping'], ['long-shadow', 'PR DAY', '140 kg deadlift'], ['glow', '5 AM CLUB', 'the morning routine'],
      ['hollow', 'NO EXCUSES', '5 sets, then stretch'], ['reverse-outline', 'no days off', 'week 12 of 12'], ['comic-outline', 'NEW PR!', 'by 5 kg'],
      ['label-card', '5K · 34:12', 'new personal best'], ['double-outline', 'DONE', '30 days, every day'], ['pill-tag', 'REST DAY', 'stretch and walk']],
    pets: [['handwritten-note', 'pet diary', 'day 1 at home'], ['comic-outline', 'ZOOMIES!', 'every night at 9'], ['strong-caps', 'DAY 3', 'teaching Max to spin'],
      ['sticky-note', 'TRICK #1', 'sit, then wait'], ['sticker', 'good boy', 'first time off leash'], ['soft-lowercase', "adopt, don't shop", 'olive · 8 months'],
      ['double-outline', 'CHAOS', 'week one with the puppy'], ['retro-shadow', 'sofa glow-up', 'she approves'], ['pill-tag', 'MEET LUNA', '3 years old, loves socks'],
      ['wave', 'happy dance', 'dinner is ready'], ['label-card', 'vet checklist:', 'shots, chip, check-up']],
    home: [['editorial-serif', 'move-in day', 'apartment 4b'], ['label-card', 'price tags:', 'rug $40 · lamp $25'], ['big-number', 'QUICK FIX', '10 minutes, no tools'],
      ['handwritten-note', 'plant note', 'water on sundays'], ['pill-tag', 'SMALL SPACE', 'big storage ideas'], ['retro-shadow', 'cozy corner', 'under $100'],
      ['sticker', 'clean with me', '30 minutes, whole flat'], ['highlighter', 'the reveal', 'before vs after'], ['soft-lowercase', 'small apartment wins', 'all under $100'],
      ['magazine', 'GALLERY WALL', 'in 3 steps'], ['script-signature', 'sunday reset', 'clean · cook · rest']],
    books: [['editorial-serif', 'currently reading', 'page 112 of 380'], ['big-number', 'TOP 5 ALBUMS', '#3 surprised me'], ['bold-label', 'UNPOPULAR OPINION:', 'the sequel was better'],
      ['typewriter', 'chapter 12. I gasped.', 'no spoilers, I promise'], ['poster-tag', 'NEW ALBUM', 'first listen, no skips'], ['highlighter', 'five stars', 'would reread'],
      ['retro-shadow', 'cozy reads', 'for a rainy day'], ['soft-lowercase', 'on repeat this week', 'track 4, every time'], ['magazine', 'BOOK CLUB', 'the march pick']],
    gardening: [['handwritten-note', 'thriving', 'after 3 months'], ['big-number', 'GROWTH LOG', 'week 6'], ['editorial-serif', 'first harvest', 'from 2 seeds'],
      ['label-card', 'BASIL', 'sow in spring · full sun'], ['sticker', 'first tomato', 'day 64'], ['reverse-outline', 'weed wars', 'round 3'],
      ['retro-shadow', 'grow with me', 'balcony garden'], ['pill-tag', 'HARVEST DAY', 'zucchini again'], ['script-signature', 'slow repot', 'sunday morning'],
      ['wave', 'sprouted!', 'day 5'], ['soft-lowercase', 'root check', 'before repotting']],
    diy: [['label-card', "you'll need:", 'glue, clamps, 1 hour'], ['comic-outline', 'STEP 01', 'sand it smooth first'], ['editorial-serif', 'a slow sunday project', 'for the hallway'],
      ['sticky-note', 'thrift flip', '$12 and one weekend'], ['bold-label', 'BEFORE & AFTER', 'same dresser, new life'], ['long-shadow', 'BUILD IT', 'a bench for $40'],
      ['hollow', 'BEFORE', 'the after is at the end'], ['double-outline', 'it worked!', 'first try, somehow'], ['highlighter', 'tools you need', 'just these 4'],
      ['typewriter', 'measure twice', '(I measured once)'], ['big-number', 'TOTAL: $12', 'worth every minute']],
    outdoor: [['editorial-serif', 'worth the early start', 'sedona, az'], ['big-number', 'SUMMIT', '3,200 m'], ['script-signature', 'postcard from Lisbon', 'day 2'],
      ['retro-shadow', 'greetings from', 'the coast'], ['wave', 'beach day', 'sun, snacks, no plans'], ['glow', 'night market', 'best stall: #12'],
      ['hollow', 'ROAD TRIP', '800 miles, 3 states'], ['poster-tag', 'TRAIL SIGN', '2.4 miles to the lake'], ['handwritten-note', 'travel diary', 'day 4, rain again'],
      ['bold-label', 'HIDDEN GEM', 'no crowds at 7am'], ['typewriter', 'train ticket', 'platform 9, 7:40']],
    tech: [['big-number', '4K · 60 FPS', 'on a $200 phone'], ['bold-label', 'UNBOXING', 'day one impressions'], ['strong-caps', 'WORTH IT?', '3 months later'],
      ['label-card', 'setup in 3 steps', 'no extra apps needed'], ['pill-tag', 'HONEST REVIEW', 'after 30 days'], ['reverse-outline', 'hidden feature', "you've never used"],
      ['long-shadow', 'UPGRADE', 'old vs new'], ['editorial-serif', 'battery test', '12 hours later'], ['comic-outline', 'VS', 'which one wins?'],
      ['soft-lowercase', 'my desk setup', 'wfh edition']],
    education: [['label-card', 'note to self:', 'review in 24 hours'], ['comic-outline', 'MYTH VS FACT', "you don't need to memorize it"], ['handwritten-note', 'the 10-second trick', 'nobody tells you'],
      ['bold-label', "DON'T SKIP THIS", 'it changes the result'], ['big-number', 'STEP 1', 'fold the corners in'], ['highlighter', 'remember this', "it's on the test"],
      ['editorial-serif', 'why it works', 'the short version'], ['pill-tag', 'FUN FACT', 'an octopus has 3 hearts'], ['retro-shadow', 'study with me', '2 hours, no phone'],
      ['wave', 'easy mode', 'learn it in 60 seconds'], ['magazine', 'LESSON 4', 'the history part']],
    work: [['big-number', '5 MIN', 'before every meeting'], ['editorial-serif', 'how I plan my week', '15 min · every sunday'], ['soft-lowercase', 'a day in my 9-to-5', 'marketing · nyc'],
      ['label-card', 'clock in:', '9:02 am, coffee first'], ['pill-tag', 'DAY IN THE LIFE', 'remote edition'], ['long-shadow', 'PROMOTED', 'after 2 years'],
      ['highlighter', 'first raise', 'how I asked'], ['bold-label', 'OUT OF OFFICE', 'see you monday'], ['comic-outline', 'GRAD TIPS', 'what I wish I knew'],
      ['magazine', 'SMALL HABITS', 'big week'], ['script-signature', 'new job', 'first day']],
    money: [['big-number', 'NET WORTH', '+12% this year'], ['label-card', 'receipt:', '$43.17, all groceries'], ['strong-caps', 'PRICE DROP', 'now $19'],
      ['editorial-serif', 'money diary', 'week 3'], ['double-outline', 'PAID OFF', 'the last loan payment'], ['sticker', 'budget win', 'under by $80'],
      ['glow', 'NO SPEND', 'challenge day 4'], ['bold-label', 'MY BUDGET', '50 / 30 / 20'], ['retro-shadow', 'saved 5k', 'without a side hustle'],
      ['comic-outline', 'RULE #1', 'pay yourself first'], ['soft-lowercase', 'cash stuffing', 'april envelopes']],
    relationships: [['script-signature', 'the setup', 'how we met'], ['editorial-serif', "my sister's big day", '(she cried)'], ['big-number', 'COUNTDOWN', '12 days to go'],
      ['soft-lowercase', 'our first apartment', 'year one'], ['sticker', 'how we met', 'a group chat accident'], ['glow', 'date glow', 'dinner at 8'],
      ['retro-shadow', 'bestie test', 'who knows me better?'], ['comic-outline', 'GAME NIGHT', 'loser cooks'], ['pill-tag', 'SURPRISE!', 'she had no idea'],
      ['wave', 'first date', 'a year ago today'], ['reverse-outline', 'party time', '30 and thriving'], ['handwritten-note', 'love notes', 'week 4']],
    daily: [['big-number', 'A DAY IN MY LIFE', 'as a lab researcher'], ['handwritten-note', '6:30am, again', 'small wins today'], ['editorial-serif', 'romanticizing my errands', 'part 3'],
      ['label-card', '7:15 AM', 'journal, then the walk'], ['script-signature', 'a slow start', 'no plans till noon'], ['pill-tag', 'SLOW MORNING', '6 am, no phone'],
      ['retro-shadow', 'little treat', 'the cafe edition'], ['hollow', 'RESET', 'sunday edition'], ['wave', 'good mood', 'small joys of today'],
      ['soft-lowercase', '3 things that made today', '#2 was a nap'], ['typewriter', 'dear diary,', 'today was a good one']]
  };

  /* Where the approved board looks sit in each category (position in the list, then sample words). */
  const ADDED = {'food': [[1, 'recipe-card', 'Red lentil soup', 'weeknight dinners'], [2, 'butter-panel', 'PEACH GALETTE', 'how to make'], [7, 'menu-plaque', 'Five-minute', 'dinner sides'], [8, 'slab-badge', 'GINGER SOUP', '5 recipes for']], 'diy': [[1, 'mono-step', 'Prime the wall', 'STEP 01'], [7, 'slab-badge', 'BIRDHOUSE', 'build a']], 'education': [[2, 'mono-step', 'Fold the corners', 'STEP 02']], 'tech': [[1, 'serif-mono', 'Prompt better', 'TECH TIP 04']], 'work': [[2, 'serif-mono', 'Inbox zero', 'MONDAY 9:00']], 'pets': [[1, 'playful-pet', 'Meet Biscuit', 'day one at home']], 'relationships': [[1, 'date-script', 'Date night', 'IDEAS FOR FALL']], 'beauty': [[6, 'date-script', 'Soft glam', 'FOR DATE NIGHT']], 'fitness': [[1, 'sport-italic', 'HILL SPRINTS', '6 rounds, 30 sec']], 'outdoor': [[6, 'sport-italic', 'TRAIL RUN', '10 km, 400 m up']], 'home': [[2, 'menu-plaque', 'Slow mornings', 'at home'], [7, 'butter-panel', 'SHELF STYLING', 'how to do']], 'books': [[2, 'menu-plaque', 'Book club', 'the march pick']], 'gardening': [[2, 'recipe-card', 'Basil, three ways', 'from one plant']], 'daily': [[6, 'playful-pet', 'Snack break', 'the good kind']]};
  for (const c in ADDED) ADDED[c].forEach(([i, id, t, sw]) => CATLOOKS[c].splice(i, 0, [id, t, sw]));


  /* Each category shows 6 distinct treatments: at most one of each kind (box, highlighter, outline, heavy caps,
     serif, typewriter, handwritten, soft or fun). The rest of its list is its library. Looks that are near-copies of one
     of the six are sidelined for now (kept in LIB, out of the category). */
  const KIND = {
    box: ['bold-label', 'pill-tag', 'sticky-note'], marker: ['highlighter'],
    outline: ['bold-outline', 'comic-outline', 'reverse-outline', 'hollow', 'double-outline', 'wave'],
    caps: ['big-number', 'strong-caps', 'long-shadow', 'slab-badge', 'sport-italic', 'mono-step'],
    serif: ['editorial-serif', 'menu-plaque', 'serif-mono'], typed: ['typewriter'],
    hand: ['script-signature', 'handwritten-note', 'recipe-card', 'date-script'],
    soft: ['soft-lowercase', 'playful-pet', 'retro-shadow'] };
  const SIX = {
    food: ['menu-plaque', 'recipe-card', 'pill-tag', 'comic-outline', 'slab-badge', 'retro-shadow'],
    beauty: ['editorial-serif', 'date-script', 'bold-label', 'reverse-outline', 'soft-lowercase', 'highlighter'],
    fitness: ['sport-italic', 'bold-outline', 'editorial-serif', 'recipe-card', 'pill-tag', 'highlighter'],
    pets: ['playful-pet', 'recipe-card', 'comic-outline', 'strong-caps', 'sticky-note', 'highlighter'],
    home: ['menu-plaque', 'pill-tag', 'big-number', 'recipe-card', 'retro-shadow', 'highlighter'],
    books: ['editorial-serif', 'typewriter', 'big-number', 'bold-label', 'highlighter', 'retro-shadow'],
    gardening: ['recipe-card', 'big-number', 'editorial-serif', 'pill-tag', 'comic-outline', 'retro-shadow'],
    diy: ['mono-step', 'bold-label', 'comic-outline', 'editorial-serif', 'highlighter', 'retro-shadow'],
    outdoor: ['editorial-serif', 'sport-italic', 'date-script', 'wave', 'retro-shadow', 'bold-label'],
    tech: ['serif-mono', 'big-number', 'bold-label', 'reverse-outline', 'soft-lowercase', 'highlighter'],
    education: ['mono-step', 'bold-label', 'comic-outline', 'recipe-card', 'highlighter', 'editorial-serif'],
    work: ['serif-mono', 'big-number', 'soft-lowercase', 'pill-tag', 'highlighter', 'comic-outline'],
    money: ['big-number', 'bold-label', 'editorial-serif', 'double-outline', 'retro-shadow', 'highlighter'],
    relationships: ['date-script', 'editorial-serif', 'big-number', 'soft-lowercase', 'reverse-outline', 'pill-tag'],
    daily: ['big-number', 'recipe-card', 'editorial-serif', 'pill-tag', 'hollow', 'soft-lowercase'] };
  for (const c in SIX) SIX[c] = SIX[c].filter(id => !TRIMMED.includes(id));
  const SIMILAR = [['handwritten-note', 'recipe-card'], ['script-signature', 'date-script'], ['editorial-serif', 'menu-plaque']];
  CATLOOKS.money.push(['highlighter', 'budget win', 'under by $80']); CATLOOKS.fitness.push(['highlighter', 'rest day', 'stretch and walk'], ['recipe-card', 'stretch with me', '10 minutes, after the run']);
  /* Retired: Neon glow (its font was hard to read on video), Poster tag, Label card, Magazine, Sticker, the glow looks (Glam glow, Loading) and Butter panel. */
  for (const c in CATLOOKS) CATLOOKS[c] = CATLOOKS[c].filter(e => !['glow', 'poster-tag', 'label-card', 'magazine', 'sticker', 'butter-panel'].includes(e[0]) && !TRIMMED.includes(e[0]));
  CATLOOKS.food.push(['pill-tag', 'WEEKNIGHT DINNER', 'ready in 20 minutes']); CATLOOKS.food.push(['comic-outline', 'SO GOOD', '3 ingredients only']); CATLOOKS.gardening.push(['comic-outline', 'FIRST TOMATO', 'day 64']);
  /* The wave is playful: only for upbeat, casual categories. */
  ['food', 'beauty', 'gardening', 'education', 'relationships'].forEach(c => { CATLOOKS[c] = CATLOOKS[c].filter(e => e[0] !== 'wave') });
  CATLOOKS.pets.push(['highlighter', 'good boy', 'first time off leash']); CATLOOKS.diy.push(['retro-shadow', 'weekend build', 'a bench for $40']);
  CATLOOKS.tech.push(['highlighter', 'setup in 3 steps', 'no extra apps needed']);
  /* Outline caps and the yellow label, in the categories that use them, with their words. */
  [['fitness', 'outline-caps', '100 PUSH-UPS', 'day 12 of 30'], ['outdoor', 'outline-caps', 'WORTH THE CLIMB', '3 miles, 1 view'],
   ['money', 'outline-caps', '$1,200 SAVED', 'in 3 months'], ['home', 'outline-caps', 'DONE IN 20 MIN', 'one shelf at a time'],
   ['diy', 'outline-caps', 'STEP 01', 'sand it smooth first'], ['food', 'outline-caps', 'STEP 2', "fold, don't stir"],
   ['books', 'label-yellow', 'TOP 5 ALBUMS', '#3 surprised me'], ['fitness', 'label-yellow', 'ROUND 3 · 0:45', 'keep your back flat'],
   ['tech', 'label-yellow', 'UNBOXING', 'the first 10 minutes'], ['education', 'label-yellow', "DON'T SKIP THIS", 'it changes the result'],
   ['work', 'label-yellow', '5 MIN', 'before every meeting'], ['daily', 'label-yellow', '7:15 AM', 'journal, then the walk']
  ].forEach(([c, id, t, sw]) => CATLOOKS[c].push([id, t, sw]));
  const SIDELINED = {};
  for (const c in CATLOOKS) {
    /* The handwritten look replaces the older handwritten note, keeping the category's words. */
    let L = CATLOOKS[c].map(e => e[0] === 'handwritten-note' && !CATLOOKS[c].some(x => x[0] === 'recipe-card') ? ['recipe-card', e[1], e[2]] : e);
    /* Script signature is retired (hairline script, too thin for video): Script + serif caps takes its place. */
    L = L.map(e => e[0] === 'script-signature' && !L.some(x => x[0] === 'date-script') ? ['date-script', e[1], e[2]] : e).filter(e => e[0] !== 'script-signature');
    const six = (SIX[c] || L.slice(0, 6).map(e => e[0])).map(id => { const e = L.find(x => x[0] === id); if (!e) throw new Error(c + ' has no ' + id); return e });
    const near = id => SIMILAR.some(([a, b]) => (a === id && SIX[c].includes(b)) || (b === id && SIX[c].includes(a)));
    const rest = L.filter(e => !six.includes(e));
    SIDELINED[c] = rest.filter(e => near(e[0])).map(e => e[0]);
    CATLOOKS[c] = six.concat(rest.filter(e => !near(e[0])));
  }
  for (const c in SIX) { const k = SIX[c].map(id => Object.keys(KIND).find(x => KIND[x].includes(id))); if (new Set(k).size !== k.length) throw new Error(c + ' repeats a kind') }
  /* No title font twice in a category's first looks (checked once LIB is final, below). */
  const checkFonts = () => { for (const c in SIX) { const f = SIX[c].map(id => byIdAll[id].title.font); if (new Set(f).size !== f.length) throw new Error(c + ' uses a title font twice') } };

  /* Where text sits by default in each category: away from where the subject usually is
     (faces sit high in beauty videos, so text goes low; most other subjects sit in the middle or below). */
  const PLACE = { food: 'top', beauty: 'bottom', fitness: 'top', pets: 'top', home: 'middle', books: 'top', gardening: 'top', diy: 'top',
    outdoor: 'top', tech: 'top', education: 'top', work: 'top', money: 'top', relationships: 'top', daily: 'top' };

  const clone = o => JSON.parse(JSON.stringify(o));
  /* Subtext floor from the type research: capitals at least 50 px tall on a 1080 x 1920 frame. */
  const SUB_CAP = 50;
  LIB.forEach(r => { const need = Math.ceil(SUB_CAP / ((window.CAPS || {})[r.sub.font] || .7)); if (r.sub.px < need) r.sub.px = need });
  const byId = Object.fromEntries(LIB.map(r => [r.id, r]));
  /* Candidates from template research: structures common in title and cover templates (condensed caps with a
     handwritten line, color strips, paper cards and panels), rebuilt with our own words and sizes.
     They show on the review board under "New candidates" and join categories only once approved.
     panel: a solid panel behind both lines. subFirst: the subtext sits above the title. */
  const PINK = '#f4d6d0';
  const CANDIDATES = [
    { id: 'caps-script', name: 'Caps + script', direction: 'Destination', alias: 'Postcard', place: 'middle', gap: -30, words: ['WEEKEND IN', 'Porto'],
      title: { font: 'Oswald', w: 600, px: 150, caps: 1, track: .035, color: 'white' },
      sub: { font: 'Kalam', w: 400, px: 126, color: PINK } },
    { id: 'big-result', name: 'Big result', direction: 'Count', alias: 'Bold', place: 'top', subFirst: 1, words: ['STRETCH', 'after every run'],
      title: { font: 'Oswald', w: 600, px: 210, caps: 1, color: '#df4942' },
      sub: { font: 'Alumni Sans', w: 700, px: 78, caps: 1, track: .025, color: 'white' } },
    { id: 'punchline-strip', name: 'Punchline', direction: 'Challenge', alias: 'Bold', place: 'middle', subFirst: 1, words: ['15 MIN ABS', 'for busy days'],
      title: { font: 'Albert Sans', w: 900, px: 112, caps: 1, track: -.025, color: 'white', shadow: true },
      sub: { font: 'Oswald', w: 500, px: 72, caps: 1, track: .02, color: 'white', shadow: true } }
  ];
  window.CANDIDATES = CANDIDATES;
  /* Second batch: new fonts (League Spartan, Syne, Instrument Serif, Margarine, Roboto Mono, Parisienne, Fraunces).
     No backgrounds. Subtext capitals at least 50 px tall and titles about twice the subtext, per the type research. */
  const CANDIDATES2 = [
    { id: 'spartan-hook', name: 'Geometric hook', direction: 'Money', alias: 'Bold', place: 'top', gap: -20, words: ['3 MONEY HABITS', 'that actually stuck'],
      title: { font: 'Outfit', w: 800, px: 150, caps: 1, track: .03, color: 'white', shadow: true },
      sub: { font: 'DM Sans', w: 600, px: 70, color: 'white', shadow: true } },
    { id: 'syne-wide', name: 'Wide statement', direction: 'Daily', alias: 'Trendy', place: 'middle', words: ['New desk', 'a slow Sunday reset'],
      title: { font: 'Outfit', w: 800, px: 150, track: -.01, color: 'white', shadow: true },
      sub: { font: 'DM Sans', w: 600, px: 70, color: 'white', shadow: true } },
    { id: 'cozy-serif', name: 'Cozy serif', direction: 'Food', alias: 'Cozy', place: 'top', words: ['Sunday soup', 'one pot, 30 minutes'],
      title: { font: 'Merriweather', w: 900, px: 160, track: -.01, color: '#ffe3b3', shadow: true },
      sub: { font: 'Quicksand', w: 700, px: 74, color: 'white', shadow: true } }
  ];
  window.CANDIDATES2 = CANDIDATES2;

  /* Simplified set, from a study of about 125 creator title screenshots across 12+ categories:
     ~90% put text straight on the video (a soft shadow, no box), white plus one accent color (butter yellow most of all),
     one word in a script or a different color, and a short lead-in above one big word. 7 styles; each category
     recommends 4. Shown on the review board next to today's 6, and only built into the app once approved.
     acc: the accent word or phrase (its text is set per category below). A line break in the title starts a new line. */
  /* The accent word defaults to a yellow script (Highlight one word keeps its highlight: that is the look). */
  const STYLES = [
    { id: 's-serif-script', name: 'Serif + yellow word', direction: 'Statement', alias: 'Elegant', words: ['Postcards\nfrom Japan', 'day 2, Kamakura'],
      title: { font: 'Balthazar', w: 400, px: 170, color: 'white', shadow: true, lh: .98, acc: { text: 'Japan', color: BUTTER } },
      sub: { font: 'Balthazar', w: 400, px: 78, caps: 1, track: .1, color: 'white', shadow: true, firm: 1 } },
    { id: 's-lead-big', name: 'Lead-in + big word', direction: 'Reveal', alias: 'Big word', subFirst: 1, gap: -4, words: ['Porto', 'hidden gem in'],
      title: { font: 'Merriweather', w: 900, px: 250, track: -.01, color: 'white', shadow: true },
      sub: { font: 'Merriweather', w: 700, px: 72, color: 'white', shadow: true } },
    { id: 's-rounded', name: 'Heavy rounded', direction: 'List', alias: 'Bold', words: ['5 best budget\ntravel tips', 'save this for later'],
      title: { font: 'Poppins', w: 800, px: 130, track: -.015, color: 'white', shadow: true, lh: 1.02, gap: .26, acc: { text: 'travel tips', color: BUTTER } },
      sub: { font: 'Poppins', w: 600, px: 72, color: 'white', shadow: true } },
    { id: 's-condensed', name: 'Condensed caps', direction: 'Workout', alias: 'Sporty', words: ['Full body\n30 minutes', 'no equipment'],
      title: { font: 'Smooch Sans', w: 800, px: 190, caps: 1, track: .01, color: 'white', shadow: true, lh: 1, acc: { text: 'Full body', color: BUTTER } },
      sub: { font: 'Smooch Sans', w: 800, px: 64, caps: 1, track: .06, color: 'white', shadow: true } },
    { id: 's-marker', name: 'Marker handwriting', direction: 'Notes', alias: 'Handwritten', words: ['how to\nlearn faster', 'the best free resources'],
      title: { font: 'Knewave', w: 400, px: 170, color: 'white', shadow: true, lh: .98, acc: { text: 'learn faster', color: BUTTER } },
      sub: { font: 'Knewave', w: 400, px: 76, color: 'white', shadow: true } },
    { id: 's-caption', name: 'Caption box', direction: 'Talking', alias: 'Caption', words: ['All of psychology\nin 1 minute', 'part 1'],
      title: { font: 'DM Sans', w: 700, px: 92, track: -.01, color: 'ink', box: 'white', perLine: 1 },
      sub: { font: 'DM Sans', w: 600, px: 70, color: 'ink', box: 'white' } },
    { id: 's-highlight', name: 'Highlight one word', direction: 'Tip', alias: 'Highlight', words: ['smart money\nhabits', '5 signs you have them'],
      title: { font: 'Manrope', w: 800, px: 118, track: -.01, color: 'white', shadow: true, lh: 1.08, acc: { text: 'smart money', color: 'ink', hl: BUTTER } },
      sub: { font: 'Manrope', w: 600, px: 70, color: 'white', shadow: true } }
  ];
  /* Each category: its 4 styles in order, with sample words [style, title, subtext, accent word]. */
  /* Preset names: a number, then the group, then what the look shows. The same name is the card in the app, the
     title in DaVinci's Titles list (sorted by its number) and the line in Export. Looks made for two categories are
     named for them. */
  const NAMES = {
    's-caption': '01 Box - White caption', 'bold-label': '02 Box - Label with caption', 'pill-tag': '03 Bold - Rounded caps',
    'big-number': '04 Bold - Tall caps', 'strong-caps': '05 Bold - Caps with long shadow', 's-condensed': '06 Bold - Condensed with yellow line',
    's-rounded': '07 Bold - Rounded with yellow line', 's-highlight': '08 Bold - Highlighted line', 'soft-lowercase': '09 Clean - Lowercase',
    'editorial-serif': '10 Serif - Classic', 's-lead-big': '11 Serif - Big word with intro', 's-serif-script': '12 Serif - With yellow line',
    'date-script': '13 Script - Elegant', 'recipe-card': '14 Handwritten - Casual', 's-marker': '15 Handwritten - Marker',
    'highlighter': '16 Handwritten - Yellow highlighter', 'comic-outline': '17 Fun - Comic', 'retro-shadow': '18 Fun - Retro',
    'menu-plaque': '19 Food and Home - Slab serif menu', 'sport-italic': '20 Fitness and Outdoor - Sporty italic',
    'playful-pet': '21 Pets and Daily - Bubbly', 'mono-step': '22 DIY and Education - Step number', 'serif-mono': '23 Tech and Work - Pixel tech label',
    'outline-caps': '24 Bold - Outline caps', 'label-yellow': '25 Box - Yellow label'
  };
  [...LIB, ...STYLES].forEach(r => { if (NAMES[r.id]) r.name = NAMES[r.id] });
  const SIMPLE_CATS = {
    books: [['s-caption', 'the book I finished\nin one night', '5 stars · would reread'], ['editorial-serif', 'the night they\nplayed it live', ''], ['menu-plaque', 'crate digging,\nround 2', 'found 3 for $12'], ['s-highlight', 'one line I keep\nrereading', 'chapter 3'], ['recipe-card', 'learning it\nby ear', 'day 12 of practice'], ['label-yellow', 'TOP 5 SONGS', '#3 surprised me']],
    home: [['s-caption', 'bedroom reset', 'under $90'], ['s-lead-big', 'Reading nook', 'a tour of my'], ['bold-label', 'PANTRY RESET', 'before and after'], ['outline-caps', 'SAGE OR CREAM?', 'help me pick'], ['s-serif-script', 'swapped the\nknobs', '$4 each, 10 minutes'], ['soft-lowercase', 'cozy corner,\nfinally', '']],
    gardening: [['recipe-card', 'roots in\n2 weeks', ''], ['big-number', 'DAY 1 TO DAY 30', 'under grow lights'], ['pill-tag', 'MARKET HAUL', '$20, all of it'], ['editorial-serif', 'first tomato\nof the season', 'grown from seed'], ['soft-lowercase', 'pinch it here', 'it grows bushier'], ['s-serif-script', 'water the roots,\nnot the leaves', 'early morning']],
    diy: [['outline-caps', 'STEP 01', 'trace the petals first'], ['s-marker', 'carved a\ntiny bear', ''], ['comic-outline', 'BEAD NIGHT', '3 bracelets, 1 hour'], ['strong-caps', 'I MADE THIS MUG', 'first one off the wheel'], ['mono-step', 'STEP 3', 'topstitch the hem'], ['s-condensed', 'thrift chair\nmakeover', '$12 and one coat']],
    food: [['highlighter', 'iced matcha\nat home', '3 ingredients'], ['editorial-serif', 'butter-basted\nsteak', '4 minutes a side'], ['bold-label', 'YOU\'LL NEED:', 'tortillas, salsa, lime'], ['outline-caps', 'STEP 2', 'fold, don\'t stir'], ['retro-shadow', 'mash it\nby hand', 'no mixer needed'], ['s-condensed', 'low and\nslow', '']],
    pets: [['comic-outline', 'MEET MOCHI', '8 weeks, all fluff'], ['playful-pet', 'Meet Olive', 'she runs this house'], ['s-marker', '*blub blub*', 'feeding time'], ['recipe-card', 'me: one more\ntreat?', 'him: absolutely'], ['pill-tag', 'WALK TIME', 'she knows the word'], ['s-rounded', 'zoomies\nin the yard', '']],
    outdoor: [['date-script', 'hello, coast', ''], ['menu-plaque', 'night train,\nwindow seat', '6 hours to go'], ['playful-pet', 'market day', 'hidden gem in the old town'], ['big-number', 'MILE 4 · 5,280 FT', 'the steep part'], ['sport-italic', 'CREEK CROSSING', '3 miles in'], ['s-serif-script', 'worth the\nearly start', 'camp for 2, night 1']],
    tech: [['label-yellow', 'UNBOXING', 'the first 10 minutes'], ['serif-mono', 'my first\nPC build', 'parts list below'], ['s-caption', 'cable mess,\nfixed', ''], ['soft-lowercase', 'worth it after\n6 months?', 'honest review'], ['s-condensed', 'swapped\nswitches', 'blue, so loud'], ['s-lead-big', 'Drone', 'first flight with my']],
    education: [['mono-step', 'STEP 1', 'fold on the lines'], ['editorial-serif', 'why the moon\nhas phases', ''], ['s-highlight', 'color-code\nyour notes', 'one color per subject'], ['strong-caps', 'MYTH VS FACT', 'hottest place on earth'], ['label-yellow', 'DON\'T SKIP THIS', 'count by tens first'], ['recipe-card', 'look closer', 'leaves have veins too']],
    work: [['s-lead-big', 'Monday', 'how I plan my'], ['serif-mono', '11:48 PM', 'last email, I promise'], ['strong-caps', 'ORDER DAY', '40 packed by noon'], ['soft-lowercase', 'my commute\npep talk', 'day 3 of the new job'], ['label-yellow', 'HAND-STAMPED', 'every single bag'], ['s-highlight', 'first pop-up\nmarket', '']],
    money: [['s-caption', 'the cash envelope\nmethod', 'what I cut'], ['serif-mono', 'cash only\nthis month', 'week 2: $140 left'], ['outline-caps', '$62 FOR THE WEEK', 'family of 3'], ['strong-caps', 'THE 50/30/20 RULE', 'in one minute'], ['date-script', 'money diary', 'week 2: what I saved'], ['s-rounded', 'thrifted it all\nfor $40', '']],
    relationships: [['date-script', 'the ceremony', 'Saturday, 5 pm'], ['retro-shadow', 'SURPRISE!', ''], ['pill-tag', 'FESTIVAL DAY', 'food from 20 countries'], ['s-caption', 'telling my best\nfriend the plan', 'she had notes'], ['highlighter', 'for my sister\'s\nbig day', '(she cried)'], ['s-serif-script', 'our little\npicnic', '6 of us']],
    fitness: [['pill-tag', '10-MIN STRETCH', 'breathe in, hold'], ['s-condensed', 'knees over\ntoes', 'not past them'], ['comic-outline', 'GAME DAY', ''], ['sport-italic', '5K · 34:12', 'new personal best'], ['s-rounded', 'first run\nin a month', 'slow, but I went'], ['menu-plaque', 'serve practice,\nday 12', 'toss, reach, swing']],
    beauty: [['s-rounded', 'fall fits,\nday 1', 'all neutrals'], ['date-script', 'get ready\nwith me', ''], ['big-number', '$8 VS $38', 'can you tell which?'], ['s-serif-script', 'Berry Glow\nTint', ''], ['editorial-serif', 'chrome nails\nat home', 'no lamp needed'], ['s-lead-big', 'Denim', 'styling my']],
    daily: [['big-number', '6:30 AM', 'slow start, no phone'], ['retro-shadow', 'a slow\nevening', ''], ['playful-pet', 'my pin\ncollection', '42 and counting'], ['soft-lowercase', '6:30am, again', 'small wins today'], ['s-marker', '3 pages\nevery morning', 'part 3'], ['menu-plaque', 'sunday skate', '6 miles by the river']]
  };
  /* At most 2 fonts per video: title, accent and subtext together. */
  STYLES.forEach(r => { if (window.TSL.fontsOf(r.title, r.sub).length > 2) throw new Error(r.id + ' uses more than 2 fonts') });
  /* Note styles: quiet text partway through a video, in the title look's font (F: {font, w, i}) so the video
     stays at 2 fonts. Capitals about 50 px tall; placed in the lower middle. Shared by the app and the review board. */
  window.noteLooks = (F, tag) => {
    const cap = (window.CAPS || {})[F.font] || .7, px = Math.ceil(50 / cap), W = ['the step most people skip', ''], sfx = tag ? '-' + tag : '';
    const base = o => Object.assign({ font: F.font, w: F.w, i: F.i || 0, px, lh: 1.08 }, o), sub = base({ color: 'white', shadow: true });
    return [
      { id: 'n-plain' + sfx, name: '26 On-screen - Plain', direction: 'Note', alias: 'Plain', simple: 1, place: 'bottom', words: W, title: base({ color: 'white', shadow: true }), sub },
      { id: 'n-caption' + sfx, name: '27 On-screen - Box', direction: 'Note', alias: 'Caption box', simple: 1, place: 'bottom', words: W, title: base({ color: 'ink', box: 'white', perLine: 1 }), sub },
      { id: 'n-highlight' + sfx, name: '28 On-screen - Highlighted', direction: 'Note', alias: 'Highlight', simple: 1, place: 'bottom', words: W, title: base({ color: 'ink', fx: 'marker', fxc: 'tint' }), sub }];
  };
  window.STYLES = STYLES; window.SIMPLE = {};
  const styleBy = Object.fromEntries(STYLES.map(r => [r.id, r]));
  for (const c in SIMPLE_CATS) window.SIMPLE[c] = SIMPLE_CATS[c].map(([id, t, sw]) => {
    const base = styleBy[id] || byId[id]; if (!base) throw new Error(c + ' has no ' + id);
    const r = clone(base); r.words = [t, sw]; r.shared = 1; r.simple = 1;
    /* The accent is the title's second line, as in the approved samples; a one-line title has none. */
    const a = t.includes('\n') ? t.split('\n')[1] : '';
    if (r.title.acc) { if (a) r.title.acc.text = a; else delete r.title.acc }
    if (a && !t.toLowerCase().includes(a.toLowerCase())) throw new Error(c + ': accent "' + a + '" is not in the title');
    return r;
  });

  /* A category's 6 looks never share a title font. */
  for (const c in window.SIMPLE) { const f = window.SIMPLE[c].map(r => r.title.font); if (new Set(f).size !== f.length) throw new Error(c + ' recommends a title font twice') }
  const byIdAll = Object.fromEntries(LIB.map(r => [r.id, r])); checkFonts();
  [...Object.values(SPECIALS).flat(), ...CANDIDATES, ...CANDIDATES2, ...STYLES, ...Object.values(window.SIMPLE).flat()].forEach(r => { if (!r.sub) return; const need = Math.ceil(SUB_CAP / ((window.CAPS || {})[r.sub.font] || .7)); if (r.sub.px < need) r.sub.px = need });
  window.LIB = LIB; window.SPECIALS = SPECIALS; window.CATLOOKS = CATLOOKS; window.SIDELINED = SIDELINED; window.KIND = KIND;
  window.LOOKS = {}; window.MORE = {}; window.EXTRA = {}; window.BENCH = {}; window.PLACE = Object.assign(window.PLACE || {}, PLACE);
  for (const c in CATLOOKS) {
    const list = CATLOOKS[c].map(([id, t, s]) => { if (!byId[id]) throw new Error('No look ' + id); return Object.assign(clone(byId[id]), { words: [t, s], shared: 1 }) });
    window.LOOKS[c] = list.slice(0, 6);
    window.MORE[c] = list.slice(6).concat(clone(SPECIALS[c] || []));
    window.EXTRA[c] = []; window.BENCH[c] = [];
  }
  /* Approved from the footage review: each category's 6 looks are its recommended set.
     Its earlier six move to the front of its library, so nothing is lost. */
  for (const c in window.SIMPLE) { window.MORE[c] = window.LOOKS[c].concat(window.MORE[c]); window.LOOKS[c] = window.SIMPLE[c] }
})();
