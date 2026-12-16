# Font pairing audit and color pairing rules

An audit of the 33 shared looks, as a product designer would review them. It checks each title + subtext pair against the type research (sizes measured at 1080 x 1920, cap height = font size x the font's cap ratio in `looks/caps.js`).

## What the audit checked

| Check | Rule | Why |
|---|---|---|
| Subtext size | Subtext capitals at least 50 px tall | Read on a phone at arm's length while the video moves |
| Hierarchy | Title capitals at least 2x the subtext (1.5x at the very least) | Below 1.5x the two lines compete |
| Roles | One display face plus one plain workhorse face | Two display faces fight; two plain faces are flat |
| Contrast between faces | Different classification, or the same family at least 300 weight apart, or a change of case | Two near-identical faces look like a mistake |
| Script | Script fonts only on the title or a short lead-in, 1 to 3 words, never all caps, never spaced out | Joined letters break apart |
| Caps spacing | All-caps titles +2 to +6%, small all-caps lines +6 to +15% | Caps set tight clump together at a glance |
| Weight on video | Bare titles at a real weight; thin faces only with a halo, box or panel | Thin strokes disappear on moving footage |
| Variety in a category | No title font twice in a category's six | Six options should look like six options |

## Biggest findings

1. **Subtext is too small almost everywhere.** 24 of 33 looks have subtext capitals between 39 and 46 px. Only the newest looks plus Bold label and Magazine clear 50 px. Fix: raise every subtext to at least 50 px capitals (for Inter that is 69 px type), letting long lines shrink to fit as they do now.
2. **Five looks have flat hierarchy (1.2x to 1.3x):** Label card, Bold label, Pill tag, Magazine, Typewriter, plus Butter panel. Label card is meant to be even (a label), the others are not.
3. **Inter is the subtext in 17 looks.** That is fine as a workhorse, but Money's six all use Inter, and Gardening, DIY and Work use it five times. Variety comes from the titles, so this is low priority.
4. **Two script problems.** Pill tag uses a handwritten subtext under bold caps. Script signature uses a hairline script (too thin for video) and it is still in Outdoor's six.
5. **Same title font twice in a six:** Food (Anton in Butter panel and Bold outline), Gardening (Shrikhand in Reverse outline and Retro shadow).
6. **Tight caps:** Bold label, Pill tag, Strong caps, Poster tag (0) and Warm slab (-2%).

## Look by look

Keep = no change needed. Tune = small fix. Rework = the pairing itself needs to change. Sizes are capital heights in px.

| Look | Title + subtext | Title / sub | Verdict | Fix |
|---|---|---|---|---|
| Label card | Courier Prime 700 + Inter 400 | 52 / 41 | Tune | Subtext to 50; keep the even, label-like sizes |
| Bold label | Montserrat 800 caps + EB Garamond 400 | 65 / 52 | Tune | Title +4% spacing; subtext EB Garamond italic 500 so it reads as a voice, not a second headline |
| Pill tag | Montserrat 800 caps + Kalam 700 | 60 / 45 | Rework | Subtext to Inter 600 at 50 (handwriting under a pill reads as a mistake); title +4% spacing |
| Highlighter | Kalam 700 + Inter 600 | 75 / 41 | Tune | Subtext to 50 |
| Poster tag | Chela One caps + Inter 600 | 81 / 40 | Tune | Title +3% spacing; subtext to 50 |
| Sticky note | Permanent Marker + Inter 600 | 87 / 40 | Tune | Subtext to 50 |
| Bold outline | Anton caps + Inter 600 | 129 / 40 | Tune | Subtext to 50 |
| Comic outline | Bangers + Inter 600 | 105 / 41 | Tune | Subtext to 50 |
| Reverse outline | Shrikhand + Inter 600 | 78 / 41 | Tune | Subtext to 50; never in the same six as Retro shadow |
| Hollow | Climate Crisis + Inter 600 | 78 / 41 | Tune | Subtext to 50 |
| Sticker | Knewave + Inter 600 | 102 / 41 | Tune | Subtext to 50 |
| Double outline | Lilita One + Inter 600 | 96 / 41 | Tune | Subtext to 50 |
| Big number | Bebas Neue + Inter 600 caps | 112 / 40 | Tune | Subtext to 50 with +8% spacing |
| Strong caps | Montserrat 800 caps + Montserrat 600 caps | 84 / 39 | Rework | Same family only 200 apart and both caps: subtext to Montserrat 500 sentence case at 50; title +3% spacing |
| Editorial serif | Playfair 500 italic + Inter 600 caps | 69 / 40 | Tune | Title to 600 (500 italic is thin on video); subtext to 50 |
| Magazine | Aboreto caps + Playfair 500 | 67 / 52 | Rework | Two display faces at nearly the same size, and Aboreto is thin. Title bigger (90+) with Inter 500 caps subtext, or retire in favor of Menu serif |
| Typewriter | Special Elite + EB Garamond 400 | 62 / 46 | Rework | Two "old paper" faces at the same size. Subtext to Inter 500 at 50, title up to 80 |
| Script signature | Great Vibes + Montserrat 500 caps | 111 / 40 | Retire | Hairline script; Script + serif caps does this job better. Replace it in Outdoor's six |
| Soft lowercase | Poppins 400 + Inter 600 caps | 65 / 40 | Tune | Title to Poppins 500 at 80+; subtext to 50 |
| Retro shadow | Shrikhand + Inter 600 | 75 / 41 | Tune | Subtext to 50 |
| Long shadow | Bungee + Inter 600 | 79 / 41 | Tune | Subtext to 50 |
| Neon glow | Danfo + Inter 600 | 89 / 41 | Tune | Subtext to 50 |
| Wave | Lilita One + Inter 600 | 84 / 41 | Tune | Subtext to 50 |
| Handwritten | Caveat 600 + Montserrat 600 caps | 108 / 41 | Tune | Subtext to 50 |
| Butter panel | Anton caps + Caveat 500 lead-in | 89 / 72 | Tune | Lead-in down to about 60 so the title leads; title +3% spacing |
| Menu serif | Playfair 700 + Montserrat 500 caps | 86 / 41 | Tune | Subtext to 50 |
| Warm slab | Roboto Slab 900 caps + Nunito 800 | 85 / 58 | Tune | Title +2% spacing and up to about 100 for 1.7x |
| Step label | League Spartan 800 + Roboto Mono caps | 101 / 50 | Keep | |
| Serif + mono | Instrument Serif italic + Roboto Mono caps | 132 / 50 | Keep | Thin title: keep the halo on bright or busy footage |
| Playful pet | Margarine + Nunito 800 | 125 / 53 | Keep | |
| Script + serif caps | Parisienne + Playfair 600 caps | 135 / 50 | Keep | Thin script: keep the halo on bright or busy footage |
| Sport italic | Barlow Condensed 800 italic caps + Barlow Condensed 600 caps | 148 / 56 | Keep | |

Summary: 5 keep, 22 tune, 4 rework, 1 retire (plus the older Handwritten note, already sidelined).

**Status: applied.** Every subtext is raised to at least 50 px capitals (a floor in `looks/library.js`), the tune and rework fixes above are in, Script signature is retired in favor of Script + serif caps, and Food and Gardening no longer repeat a title font (Sticker replaces Bold outline and Reverse outline there). A load-time check now fails if a category's six repeat a title font.

## Color pairing rules

(These rules now drive the color presets: each designed preset follows them, and the matching behavior keeps a creator's own changes inside them. See "Color presets" in 03-look-recipes.md.)

A color pair is two colors: the **title color** and a **second color** that goes wherever the look needs one (box, highlighter, outline, halo, shadow, glow, or the subtext when the look has none of those).

### Contrast (hard rules, checked in code)

1. Text on a box or highlighter: at least 4.5:1.
2. Text against its outline, halo or shadow: at least 3:1.
3. Bare text against the footage: at least 3:1 against the worst 10% of pixels under the letters, not the average (the pixel check).
4. If no color can pass on bare footage (bright and dark parts behind the text), don't hide the colors: offer the soft dark halo, then judge colors against the halo.

### Balance (design rules)

5. **Light against dark first, hue second.** The two colors must differ clearly in lightness. Two mid-tones never pair, even if their hues are opposite.
6. **One loud color per look.** At most one saturated color; the other is a neutral (white, cream, ink) or a light tint or dark shade.
7. **Saturated colors go in fills, not thin letters.** A bright color works as a box, strip, highlighter or large heavy title. Thin or script letters get a neutral or a pale tint.
8. **No vibrating edges.** Never put two saturated opposites of similar lightness edge to edge (red letters with a green outline, blue on orange).
9. **Colors from the video are for accents.** Use them for fills, outlines and highlighters, or for bare text only when it has a halo, box or outline. Bare text in the video's own color blends into the video.
10. **Subtext stays quiet.** It is a neutral or a lighter shade of the title's hue. It only takes the accent when the title is neutral.
11. **Don't rely on hue alone.** A pair must still read in grayscale (rule 5 covers this), so red and green never carry meaning by themselves.

### Light, dark and busy footage

12. Light footage: dark text, or a box. White bare text is not offered.
13. Dark footage: light text; glows are fine.
14. Busy or mixed footage: a halo, box or outline first, then color.

### How many pairs to show

15. Pairs live in a dropdown, so all of them fit without crowding the panel. Order: No pair, then Contrast, Pop and Classic, then the 3 hand-picked pairs, then Soft contrast and Playful. Each row says whether it comes from the video or is a classic pair.
16. Every row previews the pair on the look ("Aa" in the title color with the second color used the way the look uses it), and the note under the chips says where the second color goes.
17. Hand-picked pairs can be weighted by category: warm pairs (Black & orange, Pine & cream) first for food, home and outdoor; Black & yellow first for fitness, money and tech.
