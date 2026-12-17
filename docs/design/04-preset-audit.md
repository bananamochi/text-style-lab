# Preset audit: type, color and line spacing

Every look (23 titles, the library included, and the 3 on-screen styles) was drawn on light, dark and busy sample
footage, with its own words and with long creator words ("My honest review of / the viral pasta bake / after cooking
it every night for a week", accent on Line 2). Line spacing was measured from pixels on a flat background (where each
line's letters, highlight or box start and end), not from font boxes.

## Fixed

| Finding | Looks | Fix |
| --- | --- | --- |
| Outlines ate into the letters, so heavy text looked thin on busy footage (and didn't match Resolve, whose outline is outside) | Heavy rounded, Strong caps and every outlined look | The outline is drawn under the fill (`paint-order: stroke fill`), outside the letters |
| With the accent on the last title line, the subtext sat 4-6 px under it, closer than the title's own lines: the two read as one group | 12 looks with long words | Spacing by ink: the subtext keeps a clear gap of at least 0.28 of its size |
| A script accent's descenders touched the next line | Condensed caps ("Full body" into "30 MINUTES"), Highlighter long titles, Comic outline (outlines) | Lines of one text keep at least 7% of the font size clear, outlines included, measured along a tilted text's own lines |
| A look's own sample words showed "Shrunk to fit" | 7 looks | The warning is about the creator's words, and only past an 8% shrink |

The checks run on every look in `tests/styles.test.js` (lines never touch, subtext apart, accents read on light
footage, no warning on a look's own words).

## Design calls (made)

Yellow accents stay yellow on every footage (a choice: they are the house accent).

1. **Long script accents keep the hierarchy.** A script is for 1 to 3 words; an accent line longer than 3 words or 18
   letters keeps its accent color in the title's font instead (the accent panel says so), on every look.
2. **No hard shadow behind a script accent.** Retro shadow and other hard or long shadows give a script accent a soft
   shadow instead, in the preview and in Resolve.
3. **Looks stay as designed on any footage.** The app no longer swaps in light or busy versions (dark text on light
   footage, outlines on busy footage). The creator decides: the footage still ranks the looks (a look with a box,
   outline or dark letters ranks higher on light footage) and the contrast check still warns, but the look itself and
   its colors only change when the creator changes them. The screenshot research found white and yellow most of all.
4. **Long tracked subtext.** Wide letter spacing drops to 0.02 em on a subtext longer than 4 words.
5. **Lead-in looks** (Lead-in + big word, Step label, Serif + mono) show a tip under Line 3 when it runs past 4 words:
   keep it short, like "STEP 01".

## House colors and the screenshot rule

Every look follows the screenshot study (08-screenshot-study.md):

- Colors no longer come from the footage. Accent and tint are one butter yellow (#ffd84d); deep is a warm charcoal.
- Shadows, glows and hard shadows are dark. No colored glows.
- Boxes and tags are white with black text. The highlighter is yellow, behind the accent line only (one highlight
  per title); the rest of the title is white.
- A serif subtext under a serif title becomes clean sans capitals when no script accent is showing.
- Title lines sit tight (about 9% of the font size apart), and the subtext sits further off than the title's lines.
- Colors saved before this change are cleared once on load.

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

## Review board round 1 (looks over real scenes)

- Small and thin subtitles get a firm shadow: tighter and darker (85%, softness 1 in Resolve). It barely shows on dark footage, so dark scenes look the same, and it holds the text on bright scenes.
- Small yellow capitals are one weight heavier (Big number, Soft lowercase, Strong caps).
- Pill tag: more room at each end of the pill (0.7 × text size).
- Comic outline: the subtitle is a small white caption box with black capitals.
- Sport italic: the subtitle sits on a yellow band.
- Script + serif caps: the serif subtitle is white and bolder.
- Highlight one word now highlights a whole line, because Resolve carries line-level highlights more reliably than single words.
