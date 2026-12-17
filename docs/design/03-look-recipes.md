# Look recipes

> **Update: shared library.** The per-category files are replaced by one shared library, `looks/library.js`. Grouping all 185 looks by how they're built (font type, background, edge, shadow, motion, capitals, subtext style) showed only 48 distinct designs, with the biggest groups repeated across 5 to 11 categories. They are now **24 shared looks**, each the strongest approved version of its group with the box-round rules applied, plus **5 specials** that fit one niche (Menu board, Glam glow, Dark academia, Too scary, Loading).
>
> - Each category uses 9 to 12 shared looks, and gives each its own sample words, so it still feels like its own. The first 6 are its recommended set; the app still ranks them for the creator's video.
> - Boxes are a design choice: 6 of the 24 use a box or tag (Bold label, Pill tag, Sticky note) or a highlighter band. On busy footage, looks without a box get an outline and soft shadow; handwritten, hollow and thin italic lines get a small box.
> - A font swap is not a new look: other fonts for a design are offered in the app's Font tab.
> - The sections below describe how the original sets were made; the old files are in the repository history.


There is an existing set of 6 approved looks per category, 90 in total (kept outside this repo). They are the starting point for the recipe library. This doc checks them against the brief, sets out what a full recipe needs, and drafts Food & Cooking as the first category.

## How the 90 approved looks hold up

**What works**
- Real pairings with names that fit the content (Recipe title, Step number, Taste test), and caps and spacing are specified.
- They already map onto directions: Food's six cover fine dining, cozy, recipe card, quick hack and clean.

**What works against the brief**

| Finding | Numbers | Why it matters |
|---|---|---|
| **Some looks are plain** | 11 of 90 make no design move at all (see the test below). 7 of them are the same Poppins Regular + Poppins Regular + Shadow look. | That's exactly the plain text we want to stop. Overlap across categories is fine; plain isn't. |
| **Mostly shadow** | Shadow 50, Background 26, Outline 14. No reverse outline or reverse background. | White text with a soft shadow is the closest to "plain" text, and it fails on light footage, like the cream wall. |
| **Same font for title and subtext** | 22 of 90, e.g. Poppins/Poppins and Caveat/Caveat in the same weight | Weak hierarchy; the subtext doesn't read as secondary. Caveat at subtext size is hard to read. |
| **Missing information** | No color role, size ratio, layout, or which footage it suits | The code has to guess, which is how the garish suggestions happened. |
| **The extra lab fonts aren't in any look** | e.g. Yellowtail, Abril Fatface, Fredoka, Chela One | They're only reachable by picking by hand, so they're never recommended. |

## The plain-text test

Every look needs **at least 2 of these design moves**:

1. **A font with character.** Not a neutral sans like Inter or Poppins in a regular weight.
2. **Clear hierarchy.** The title and subtext differ in font, weight, size or case, so the subtext reads as secondary.
3. **A real treatment.** Background, reverse background, outline or reverse outline. A soft shadow alone doesn't count, because it's there for readability, not style.
4. **Case or spacing.** All caps, spaced-out letters, or deliberate lowercase paired with something else.
5. **Color with intent.** Taken from the video or a chosen tint, not white by default.
6. **A deliberate layout.** For example left-aligned, a small label above a big title, or a big number with small text.

**Title only.** Many videos have only one line of text, with no subtext. Every recipe must also pass the test **as title only**, where move 2 (hierarchy) doesn't count. A title-only look needs 2 moves from 1, 3, 4, 5 and 6, so "Inter with a soft shadow, no subtext" can never pass.

**Approved looks that make no move at all (11):**

| Category | Look | Title / subtext | Style |
|---|---|---|---|
| Gardening, Food, Pets, Work, Fitness, Beauty, Lifestyle | Quiet / Cozy / Soft lowercase, Breath cue, Clean minimal | Poppins Regular / Poppins Regular | Shadow |
| Technology & AI | Clean UI | Inter SemiBold / Inter Regular | Shadow |
| Technology & AI | Minimal light | Inter Regular / Inter Regular | Shadow |
| Work, Business & Careers | Checklist | Inter SemiBold / Inter SemiBold | Shadow |
| Money & Personal Finance | Clean list | Inter SemiBold / Inter Regular | Shadow |

**18 more make only one move**, for example Caveat + Caveat with a shadow, or Inter on a white box. These pass once they gain a second move, such as a plain subtext under a handwritten title, or left alignment and a video-tinted box for the Inter list looks.

The calm looks can stay calm. "Quiet lowercase" can keep its soft feel and still pass: keep the lowercase title, add a small spaced-caps subtext, and use a soft tint from the video instead of white.

## What a recipe needs

Each look gets these fields. The first four already exist; the rest are new.

| Field | Example (Food · Recipe title) |
|---|---|
| Name | Recipe title |
| Title font | Playfair Display Medium Italic |
| Subtext font | Inter SemiBold, all caps, spaced |
| Style | Shadow |
| **Direction** | Fine dining |
| **App-style name** | Elegant |
| **Color role** | Title: white or soft tint from the video. Subtext: white. |
| **Size ratio** | Subtext about 45% of title size |
| **Layout** | Centered, title above subtext |
| **Footage fit** | Dark or mid footage. On light footage: switch to ink text with no shadow. |
| **Words** | Best with 2 to 6 words |
| **Title only** | Works without subtext: yes. (Recipes that need a subtext to pass the plain test say what they add when it's missing.) |

The **light-footage switch** fixes the main readability problem: every shadow look says what it turns into on bright backgrounds, instead of producing white text on a cream wall.

## Draft: Food & Cooking (10 recipes)

The 6 approved looks, with small fixes, plus 4 new ones to cover the missing directions and use the extra lab fonts.

| # | Look | Direction | Title font | Subtext font | Style | Change |
|---|---|---|---|---|---|---|
| 1 | Recipe title | Fine dining | Playfair Display Medium Italic | Inter SemiBold, caps, spaced | Shadow; ink text on light footage | Adds the light-footage switch |
| 2 | Handwritten note | Cozy kitchen | Caveat SemiBold | **Inter Regular** | Shadow | Subtext was Caveat; plain is easier to read |
| 3 | Ingredient list | Recipe card | Inter SemiBold | Inter Regular | Background, white | **Left aligned**, subtext reads like a list |
| 4 | Taste test | Quick hack | Montserrat ExtraBold | **Montserrat Medium** | Background, peach or a video tint | Subtext was ExtraBold too |
| 5 | Step number | Recipe card | Anton | Inter SemiBold | Outline | Number shown big, step text smaller |
| 6 | Cozy lowercase | Clean & healthy | Poppins Regular, lowercase | Inter Regular, smaller | Shadow; ink on light footage | Left aligned, so it isn't the same as the other 6 categories' Poppins look |
| 7 | **Street food** (new) | Street food | Chela One, caps | Inter SemiBold | **Reverse background** in a bold video color | New direction |
| 8 | **Bake shop** (new) | Cozy kitchen | Yellowtail (Signature style) | Montserrat Medium, caps, spaced | Shadow; ink on light footage | For baking and desserts |
| 9 | **Menu board** (new) | Fine dining | Abril Fatface (Poster style) | Inter Regular | **Reverse background** in ink or cream | For cafés and restaurant visits |
| 10 | **Snack attack** (new) | Quick hack | Fredoka Bold (Bubble style) | Poppins Regular | **Reverse outline** in a soft tint | Fun snacks, kids, treats |

Style mix: 4 shadow, 2 background, 1 outline, 2 reverse background, 1 reverse outline. That's more varied than the current 3 shadow, 2 background, 1 outline.

## Decision: 6 looks first, more behind a button

Each category shows creators **6 looks** first. More looks sit behind **Show more looks**. Drafts nobody has approved stay on a bench. Visuals are approved on the review board (`design/look-review.html?cat=food`) before any look is built for DaVinci.

Food, all 11 approved:
- Shown first: Recipe title, Handwritten note, Ingredient list, Step number, Taste test, Street food.
- Show more looks: Typewriter recipe card (new, from the research; uses Special Elite), Bake shop, Snack attack, Menu board, Cozy lowercase.

Changes from the research:
- Food text sits near the **top** by default, so it doesn't cover the dish.
- Street food title is now **ink** on the bold box. White on orange was 2.6:1.

## Batch 2: Beauty, Pets, Fitness, Home (draft)

Each has 6 looks shown first and 2 or 3 more. Fonts come from each category's approved list, and the looks avoid repeating Food's (for example, Beauty's handwritten look is a tilted sticky note, not Food's shadowed note). Files: `looks/beauty.js`, `looks/pets.js`, `looks/fitness.js`, `looks/home.js`.

Default placement follows where the subject usually is: Beauty near the bottom (the face is high), Pets and Fitness near the top (the pet or body is low), Home in the middle.

**Automatic light and busy versions.** A look can give its own light and busy versions. If it doesn't, a line with no box or outline turns dark with no shadow on light footage, and sits on an ink box on busy footage. The review board and the lab both follow this rule.

## Batch 3: Books, Gardening, DIY, Travel (draft)

Each has 6 looks shown first and 2 more. Files: `looks/books.js`, `looks/gardening.js`, `looks/diy.js`, `looks/outdoor.js`. The audit's thin or scribbly fonts stay out (Barrio, Akronim, Poiret One, Dr Sugiyama), except Creepster in one horror look, with a heavy outline.

Default placement: near the top for all four (the book, plant, project or landscape usually fills the middle and bottom).

## Batch 4: Tech, Education, Work, Money, Relationships, Lifestyle (draft)

Each has 6 looks shown first and 2 more. Text starts near the top in all six.

**Symbols.** Sample words avoid arrows, check marks, stars and emoji. None of the fonts include them, so the browser borrows them from another font and DaVinci may show an empty box.

## Stylish looks: 4 more per category (draft)

The approved looks stay as they are. Out of 125 looks, almost every title used one of three treatments: a box (62), a soft drop shadow (51) or an outline (12). Each category now gets 4 extra looks that push those classics further, listed under **New: stylish looks to review** on the board. Each category's 4 use 4 different treatments. Once approved, they move behind Show more looks.

New recipe fields (title or subtext):

| Field | What it does | Light footage | Busy footage |
|---|---|---|---|
| `fx: 'hollow'` | Outline only, no fill, in the text color | Light colors turn deep | Sits on an ink box |
| `fx: 'sticker'` | Thick outline (`stroke`, usually white) plus a soft drop shadow; often tilted | Unchanged | Unchanged |
| `fx: 'hard'` | Solid offset shadow, no blur, in `fxc` | Ink text, accent shadow | Ink box, shadow kept |
| `fx: 'long'` | Stepped diagonal shadow in `fxc` | Ink text, accent shadow | Ink box, shadow kept |
| `fx: 'glow'` | Colored glow in `fxc` | Becomes a hard shadow (a glow vanishes on light footage) | Ink box, glow kept |
| `fx: 'double'` | Outline (`stroke`) plus a second outer outline in `fxc` | Unchanged | Unchanged |
| `fx: 'marker'` | Highlighter band in `fxc` behind most of the letters | Ink text on a tint band | Becomes a tint box with ink text |
| `fx: 'wave'` | Each letter moves up or down along a curve; the box stays straight | As the box | As the box |
| `round: 1` | A fully rounded box (a pill tag) | Unchanged | Unchanged |

**Reverse outline** needs no new field: dark text (`ink` or `deep`) with a light `stroke`, the opposite of the usual light text with a dark edge.

New fonts, all free on Google Fonts: Knewave, Climate Crisis, Kalam, Gorditas, Danfo, Freckle Face, Fruktur, Doto, Lilita One, Shrikhand, Righteous, Rubik Mono One. Their letter heights are in `looks/caps.js`. Frijole and Hanalei Fill are measured but unused: they are hard to read, so keep them for one or two big words.

Review round 1 (Beauty, Pets, Fitness, Books, DIY, Travel, Tech, Work, Relationships, Lifestyle): most approved. On light footage, deep text with an accent shadow blurred together, so shadowed and glowing looks now use ink text there. Dark academia now uses a hard shadow instead of a glow. Beach day is a wavy outline with no box. Road trip and Before have thicker outlines. First date and Reset use Fredoka. Forever gets bigger boxes on busy footage.

Fixes made while drafting:
- Sticker fills use the deep color. The bright accent fell below 3:1 against the white edge.
- The subtext sits further below outlined titles, so it clears the thick edge.
- Highlighters with dark text get a taller band, so the tops of the letters don't fall onto dark footage.

**In DaVinci (free version):** all of these can be built in Text+. Use shading elements for the outline, second outline and shadow (softness 0 for a hard shadow; a blurred colored shadow for a glow), and turn the fill off for hollow. Use the line background with full rounding for the pill, an offset background for the highlighter, and the Follower modifier for the wave (per-letter offsets on a sine curve, still or moving).

## Next

1. Build each approved look as a DaVinci title, then test it in Resolve.
2. Do the other 14 categories the same way: 6 looks first plus more, reducing repeats across categories.

## Update: locked pairings and busy footage

- **Script fonts are locked out of** All caps, Spaced out, Outline, Reverse outline and Hollow. Their letters join up, so these make them hard to read. The renderer ignores caps and spacing on a script font, the app drops those settings when you switch to one, and the controls show as locked with the reason.
- **On busy footage only heavy fonts get the automatic outline** (display fonts such as Anton or Bebas Neue, or weight 700+ upright). Thinner or elegant letters (serifs, italics, light weights) get a soft dark halo instead, which looks cleaner and still wraps every letter. The halo counts toward the contrast check. Before and after: `busy-before-after.png`.

## Update: color pairs (replaced by color presets, below)

Colors taken only from the video can make the text blend in. Customize now offers **Color pairs**: two colors that work together and stand out from the footage. They are built on the color wheel from the video's main color: **Opposite** (a tint of the video's color with its opposite), **Pop** (the bright opposite with ink), **Split**, **Triad**, and a neutral **Classic** (cream with ink). The first color goes to the title. The second goes to the look's box, highlighter, outline, shadow or glow, or to the subtext if the look has none. Pairs are checked before they're offered: 4.5:1 against a box or highlighter, 3:1 against an outline or shadow, and 3:1 against the footage unless a box, outline or dark halo wraps the letters. On light footage the roles flip to dark text.

Picking a pair shows it on every look card and carries it to the next look you pick, re-checked for that look's own box, outline or shadow. Looks where no version of the pair is readable keep their own colors. Tap the pair again, pick your own title color, or Reset look to turn it off.

## Update: readability measured on the video

The contrast check used to estimate readability from a few footage colors, and gave a soft halo full credit, as if it were a solid outline. Thin letters with a faint halo on a light, busy wall could pass while being hard to read. Now, once a video is loaded, the app draws the finished text (box, outline, shadow or glow included) on five frames from the video, and compares each letter's color with the pixels just outside its edges. The check passes when 80% of the letter edges reach 3:1 on every frame. Before a video is loaded, the old estimate is used.

## Six distinct looks per category

Each category recommends 6 looks, and no two are the same kind of treatment. The kinds are box or label, highlighter, outline, heavy caps, serif, typewriter, handwritten, and soft or fun (see `KIND` and `SIX` in `looks/library.js`). The app orders those six for the creator's video. The rest of the category's list is its library, behind "More from the library".

A look that is a near-copy of one of the six is sidelined: it stays in the shared library but leaves that category (see `SIMILAR`). The newer handwritten look replaces the older handwritten note everywhere.

Any look can put its subtext above or below the title (Customize, Subtext). A look can set its own line gap (`gap`, in px; negative pulls the lines together).

## Color presets

Color pairs are replaced by **color presets**, the way template tools offer a few color sets per design. Each look shows up to 5:

- **Original**: the look as designed.
- **Your video**: built from the video's main color (once a video is loaded).
- **Three designed sets** for the kind of look: box looks (Orange, Yellow, Pine), highlighter (Butter, Mint, Blush), outlines (Navy, Sunny, Plum), bold caps (Clean, Sunny, Ember), serif and handwritten (Cream, Blush, Gold), soft (Peach, Lilac, Sunny). See `PRESETS` in `index.html`.

Each preset sets the title color, the look's second color (box, highlighter, outline, shadow, glow or panel) and a quiet subtext color. Before it is offered it is checked on the footage: the second color shifts lighter or darker until the text reaches 4.5:1 on a box or highlighter or 3:1 against an outline; bare text must reach 3:1 against the footage (4.5:1 for thin letters). If it can't, the title shifts darker (light footage) or a soft dark halo is added; if neither works the preset is not shown. A preset changes only the look you are on.

**Matching:** the single colors sit open on the Style tab. Change the title color and the box, outline or shadow shifts to stay readable against it; change the second color and the title shifts instead. The subtext follows as a pale tint of the title's hue, or white or ink, until you pick a subtext color yourself. "Reset to preset" puts the preset back.

### Category colors

The three designed presets come from the category's own colors (`CATCOL` in `index.html`): bright and athletic for fitness (Volt, Electric, Blaze), warm for food (Tomato, Butter, Basil), soft for beauty (Blush, Berry, Champagne), and so on for all 15 categories. `fromCat()` turns one color into a full preset for the kind of look: the fill on a box, a pale fill with dark letters on a highlighter, the letters with a dark shade as the outline on outline looks, the title on bold caps, and a softened version on thin serif or handwritten letters. Very dark colors (Navy, Pine, Burgundy) flip to cream letters with the dark color behind or around them. If the footage rules a category color out, a designed set for the kind of look fills the gap.

The preview frame is exactly 9:16 inside: its outline is drawn outside the video area.

## Simplified: 4 looks per category (approved)

From the screenshot study (`08-screenshot-study.md`), each category now recommends 4 looks built from 7 styles:
Serif + script word, Lead-in + big word, Heavy rounded, Condensed caps, Marker handwriting, Caption box and
Highlight one word. The earlier six move to the front of the category's library.

New recipe fields:

- A line break in the words (`\n`) starts a new line; `lh` sets the line height.
- `acc`: the accent word or phrase, `{ text, color, font, w, i, scale, hl }`. `hl` turns it into a highlight
  (dark letters on that color). On light footage a light accent turns to the video's deep color.
- `perLine` (with `box`): one rounded background per line that hugs the words, instead of one block.

In the app the accent starts on the last line of the creator's title (or its last word), as a yellow script.
Customize puts the words first (title, then subtext with its Above/Below switch, which only shows once there is a
subtext), then one Accent row: tap a word to make it the accent, "+ next word" to widen it, "No accent" to drop
it, and Script, Same font or Highlight. The accent choice is kept across looks like the words, and the look
cards show it. Its color comes from the presets, or Accent color, right under the accent word on the Text tab. Box looks have no accent. The recommended looks get simple
color presets: White + yellow, White, Cream and a pastel from the category (on light footage: Ink + gold, Ink
and a deep category color; on the caption look the presets change the background). Library looks keep the
earlier presets.

In Resolve: Enter starts a new line in Text+; the accent uses Character Level Styling (font, color, size of the
selected letters); a highlight is a Solid Color with a rectangle mask behind the word; the caption look is
Element 4 Background at Level Line.

### At most 2 fonts per video

A video uses at most 2 fonts across the title, the accent and the subtext. The styles with a script accent set
their subtext in the title's font (Serif + script word: Instrument Serif caps; Heavy rounded: Poppins 600;
Condensed caps: Anton; Marker handwriting: Caveat Brush), sized so its capitals stay at least 50 px.
`library.js` throws if a style uses 3. In the app, when the script accent would add a third font to any look
(library looks included), the subtext switches to the title's font (`TSL.twoFonts`) and Customize swaps the
subtext font picker for a note: pick Same font or Highlight for the accent to choose a subtext font again.

### Retired

Neon glow (its display font was hard to read on video), Poster tag, Label card, Magazine, Sticker, and the
category glow looks (Glam glow for Beauty, Loading for Tech), and Butter panel (Food takes Pill tag). Their places in
the library go to looks of the same kind: Outdoor takes Retro shadow and Bold label; Beauty takes Editorial
serif; Home, Gardening, Work and Daily take Pill tag; DIY, Education and Money take Bold label.
Sticker's places go to Comic outline (Food, Gardening) and Reverse outline (Relationships). Customize no
longer offers the Sticker and Glow effects. The renderer still supports both fields, and the soft dark halo
(a readability fix) still uses a dark glow behind the letters.

### Trimmed for fewer choices

Rare effects (Hollow, Double outline, Long shadow, Wave, Bold outline, Reverse outline) and one-offs (Sticky
note, Typewriter, Warm slab, Menu board, Dark academia, Too scary) are out of the library (`TRIMMED` in
`library.js`). Each category's library now holds 6 to 9 looks after its 4 recommended ones, 16 looks in all.
Customize drops the effects no remaining look uses: Reverse outline and Hollow. Wave is off for now:
Resolve can only take it letter by letter, which makes the words hard to edit there (the drawing code is kept). Long shadow stays
(Strong caps uses it).

## On-screen text (text partway through the video)

The Text library has two tabs, **Titles** and **On-screen text**, each with a one-line description and a
"+ Add ... at <playhead time>" button. On-screen text is quiet context at a moment in the video, not a hook.
(The code still calls it a note: `tm:'note'`.)

- Texts go on two tracks at most, V2 and V3 (enough for a title plus on-screen text at once). Adding one puts it at the
  playhead on V2, else on V3, else right after the clip under the playhead, shortened to fit the gap if needed (with no room, a message says to shorten a text). It selects it, opens Customize's Text tab with
  the cursor in the words box, and shows a short confirmation. Customize's header says "Edit title" or
  "Edit on-screen text"; the words box shows the style's sample words as its placeholder.
- A library tab for a kind the video has none of shows an empty state that says how to add one. Choosing a tab
  for a kind it has selects the nearest one to the playhead.
- Words: one box, "Your on-screen text". No subtext. Long text wraps onto balanced lines (up to 4) instead of
  shrinking; Enter still breaks lines by hand.
- Styles: Plain text (white, soft shadow), Caption box (one white box per line) and Highlight one word. All use the
  title look's font and weight, so the video stays at 2 fonts. Size: capitals about 50 px (never under 38.4 px).
  Default position: lower middle (y 860), inside the safe zone.
- Every text keeps its own words, look, accent, edits, position and time.
- Timing: placed at the playhead; it lasts about 1 second per 3 words plus 1 (never under 2), long enough to read
  twice. Drag or trim its clip on the timeline to change it.
- The player shows every text on a visible track at the playhead, not only the selected one; click another text
  in the player to select it.
- The styles live in `library.js` (`window.noteLooks`), shared by the app and the review board's On-screen text
  tab, which shows them in each of the 7 styles' fonts.
- The "Looks plain" check is skipped for on-screen text. Export adds the start time and length, and a Resolve step
  to place the Text+ clip there.

## Resolve title files (.setting)

Export's **Download title + fonts** zips the title file with the font files it uses (from `fonts/`, static TTFs
so Resolve finds each weight by its style name; families without typographic names get them added) and a
"How to install.txt". **Copy title** puts the same file on the clipboard to paste on Resolve's Fusion page. The title file works like Resolve's own titles (format tested in Resolve 21, free): a
macro with one Text+ for the title (and one for the subtext), so the words can be retyped in the Inspector and still
wrap. The accent word is styled inside the text with Character Level Styling, written as Resolve saves it: entries
`{ code, first, last, ... }` with 0-based character positions (line breaks counted), codes 100 font, 109 style,
102 size, 2401-2403 color, 2000 element on/off, 2010 and 2300 for a word's background; `Index` picks the element
(0 fill, 1 outline, 2 shadow, 3 background). A script accent on an outlined title drops the outline and gets a dark
glow, as in the preview; a highlighted accent gets a background behind the word. Text+ sizes a font by its line
height (hhea ascent - descent), not its em, so each Size allows for the font's line height (`LINEH`,
`tools/font-lineheights.py`). The Inspector has Text (words, font, color, size, tracking, line spacing; subtext
words, font, color), Layout (position, tilt) and Shading (outline, shadow, box). Shading uses controls of the title's
own that drive Elements 2-4, since Resolve shows an element's controls only while it is selected. Size, Position
and Tilt are one Transform after the text, so the accent and subtext scale with the title. `resolve-presets/` holds the generated pack (every
category's 4 looks, and the 3 on-screen text styles in each style's font) with install steps in its README.txt. Not yet checked
inside Resolve itself: open one file there before sharing the pack widely.
