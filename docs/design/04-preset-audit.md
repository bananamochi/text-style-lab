# Preset audit: type, color and line spacing

Every look (23 titles, the library included, and the 3 on-screen styles) was drawn on light, dark and busy sample
footage, with its own words and with long creator words ("My honest review of / the viral pasta bake / after cooking
it every night for a week", accent on Line 2). Line spacing was measured from pixels on a flat background (where each
line's letters, highlight or box start and end), not from font boxes.

## Fixed

| Finding | Looks | Fix |
| --- | --- | --- |
| Outlines ate into the letters, so heavy text looked thin on busy footage (and didn't match Resolve, whose outline is outside) | Heavy rounded, Strong caps and every outlined look | The outline is drawn under the fill (`paint-order: stroke fill`), outside the letters |
| A yellow accent stayed yellow on light footage (contrast under 2:1 on cream) | Serif + script word, Heavy rounded, Marker handwriting | The accent color must read on the footage (3:1) as well as differ from the title; on light footage it becomes the category's deep color |
| With the accent on the last title line, the subtext sat 4-6 px under it, closer than the title's own lines: the two read as one group | 12 looks with long words | Spacing by ink: the subtext keeps a clear gap of at least 0.28 of its size |
| A script accent's descenders touched the next line | Condensed caps ("Full body" into "30 MINUTES"), Highlighter long titles | Lines of one text keep at least 6% of the font size clear |
| A look's own sample words showed "Shrunk to fit" | 7 looks | The warning is about the creator's words, and only past an 8% shrink |

The checks run on every look in `tests/styles.test.js` (lines never touch, subtext apart, accents read on light
footage, no warning on a look's own words).

## For a decision (not changed)

1. **Long script accents lose the hierarchy.** A script is for 1 to 3 words. With a 4-word accent line the script
   shrinks to fit and ends up smaller than the lead-in (Strong caps, Big number, Retro shadow, Sport italic). Options:
   switch a long accent line to the color accent (title font, accent color), or say "Keep the accent line to 1 to 3
   words" next to the accent choice.
2. **Hard shadows on script accents.** Retro shadow and Strong caps put their offset shadow behind a script accent too,
   which muddies thin strokes. Suggest no hard shadow on a script accent (a soft one at most).
3. **Comic outline on light footage.** The white fill nearly disappears into cream; only the outline carries the
   letters. Suggest the accent color as the fill on light footage.
4. **Long subtext gets small.** A 7-word subtext drops under the 38 px cap minimum in most looks (the app warns).
   The looks with tracked caps subtext (Editorial serif, Menu serif, Script + serif caps) suffer most, because
   tracking widens the line. Suggest dropping tracking on a subtext longer than about 4 words.
5. **Lead-in looks with a long Line 3.** Lead-in + big word, Step label and Serif + mono put the subtext above the title
   as a small lead-in. A long Line 3 becomes a tiny line on top; fine for "STEP 01", not for a sentence.

## Spacing after the fixes (1080 x 1920, own words)

Gaps between ink, in px: title lines / title to subtext.

| Look | Gaps | Look | Gaps |
| --- | --- | --- | --- |
| Serif + script word | 64 / 19 | Caption box | boxes touch by design / 16 |
| Marker handwriting | 21 / 56 | Highlighter | - / 45 |
| Heavy rounded | 39 / 45 | Editorial serif | - / 19 |
| Comic outline | - / 47 | Bold label | - / 33 |
| Strong caps | - / 17 | Condensed caps | 22 / 32 |
| Lead-in + big word | subtext above / 62 | Sport italic | - / 41 |
| Menu serif | - / 35 | Big number | - / 51 |
| Handwritten | - / 26 | Playful pet | - / 37 |
| Script + serif caps | - / 67 | Step label | subtext above / 32 |
| Pill tag | - / 29 | Serif + mono | subtext above / 44 |
| Soft lowercase | - / 18 | Highlight one word | 15 / 28 |
| Retro shadow | - / 19 | | |
