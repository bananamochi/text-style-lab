# Text style lab

A browser-only tool for creators of short vertical videos. It has two steps. **Pick a look**: load your 9:16 video, pick your category, choose a look and type your words in Customize (every look card shows them). The preview starts with the app buttons on, as a viewer sees it. The **Text library** has two tabs: **Titles** (the big text that opens your video) and **On-screen text** (short text partway through, in 3 quiet styles in your title's font). Each tab's **+ Add** button puts one at the playhead; the player shows every text at the playhead, and clicking one selects it. From 760 px wide the app is one screen with no page scrolling, laid out like a desktop editor: panels sit edge to edge, with looks on the left, the player in the middle, Customize on the right (in tabs: Text, Style, Place & time) and the timeline docked along the bottom; Export opens as a panel. The **timeline** works like an editor's: a timecode ruler from 01:00:00:00, the video on V1 and your texts on two tracks above it, V2 and V3, so a title and on-screen text can show at once (texts on one track never overlap: a text with no set length grows with its words but stops where the next text on its track starts; a dragged clip stops at its neighbours or moves between V2 and V3, and adding one puts it at the playhead on V2, else V3, else right after the clip there). Add a title or on-screen text at the playhead, drag clips to move them, drag their edges to trim, Delete removes one; click a clip to edit it in Customize. Its toolbar has undo and redo, split at the playhead, zoom and snapping, and each text track can be locked or hidden (a hidden track is left out of the download). **Clear video**, next to the file name at the top, removes the video and goes back to sample footage; your texts stay. Shortcuts: Ctrl or Command + Z, Shift + Z, B, plus and minus; N for snapping. **Guidance while editing**: when a text's clip is shorter than its words need (6 words a second), a tip under the words says so and offers to lengthen it as far as the next text allows, and the clip is outlined on the timeline; style cards show a long one-line title on 2 balanced lines instead of shrinking it, and picking such a card applies the split; on-screen text uses the title's font only when it reads well small, otherwise the look's subtext font or Inter (still 2 fonts per video); a video that isn't 9:16 is labelled, since the preview shows its middle. **Export accuracy**: each title is one editable text in Resolve, like Resolve's own titles: retype the words in the Inspector and they wrap and keep the accent word's own font, size and color (character styling); the Inspector also has font, color, size, tracking, line spacing, position, tilt, outline, shadow and box; font sizes allow for how Resolve measures each font; tilted looks are turned by one Transform about the text's center; shadows keep the preview's offset (soft, retro, long as a single hard step, glow with no offset); the frame rate is read from your video (by timing a few frames) for the marker file, and can be changed in the by-hand steps. **Export**: download one .zip with a Resolve title file (`.setting`) of your look, the free fonts it uses and the install steps, then follow the numbered steps (with several texts, the zip also has one title file per text and a Resolve marker file, Text markers.edl, that puts a marker where each text goes) (or paste the title into one video, or build it by hand). `fonts/` holds those fonts as static TTFs with their licenses (rebuild with `python3 tools/fetch-fonts.py`). `resolve-presets/` holds ready-made title files for every category's 4 looks and the on-screen text styles (rebuild them with `node tools/make-resolve-presets.js`). Each category recommends 4 simple looks drawn from a study of real creator titles (text straight on the video with a soft shadow, white plus one accent, one word in a script or color, a short lead-in above a big word, a caption background per line, a highlighted word). Titles can run over several lines, and any word or phrase can be the accent: in a color, a script or a highlight. For variety across videos, the 4 cards are drawn from the category's whole set (the 4 recommended looks plus its library), weighted toward looks that suit the footage. Looks that suit it badly are left out, and the 4 never share a font or have more than 2 boxes. The draw is tied to the video, so the cards stay put while you work and change with the next video, and styles this browser downloaded recently (the last 8) come up less often. Each card shows that look's own accent treatment on your accent word (a script, a color or a highlight), so the cards stay distinct; the accent style you pick applies to the look in use. A script accent is matched to the title font: a formal script (Great Vibes) for high-contrast serifs, an elegant one (Parisienne) for light serifs, a thick brush (Caveat Brush) for heavy display and comic fonts, a casual hand (Caveat) for light sans, and Yellowtail for bold sans and condensed caps; a look designed with its own script accent keeps it. When a one-line title is long or had to shrink, a tip under it offers to split it into 2 balanced lines. A library behind them has the rest: outlines, boxes, pills, stickers, retro and long shadows, and glows. Each look takes its colors from your footage, switches to a readable version when the footage behind it is light or busy, and stays inside the safe zone (clear of the top 13%, the right 17.5%, the bottom 20% and the left 4.6% of the frame) with letters big enough to read. Customize the words, the accent word, colors (simple presets for the 4 recommended looks: white plus an accent, cream and a category pastel; up to 5 presets for library looks, each checked for readability on the video; change one color and the others adjust to match), font and size, subtext font, single colors and effects, all open on the Style tab (no dropdown); the accent color sits with the accent word on the Text tab. Some pairings are locked, such as script fonts in all caps. Then get the settings and a reference image to rebuild the look in Resolve.

Everything runs locally in the browser; videos are never uploaded.

## Run it

Open `index.html` in a browser (Chrome works best). It loads the files in `looks/`, so keep the folder together. Fonts load from Google Fonts, so you need an internet connection for them. Every look uses only the client-approved fonts: DM Sans, Manrope, Albert Sans, Poppins, Quicksand, Outfit, Oswald, Smooch Sans, Alumni Sans, Crimson Text, Merriweather, Balthazar, Slabo 27px, Ultra, Kalam, Pangolin, Knewave, Pacifico, Parisienne, Lobster, Kode Mono and VT323. Each look keeps to one type family (Creator-Quality Content 3.3): its lines differ by weight, slant, case, yellow or a highlight, never by a second font. Text is centered on the frame (x 540) with lines narrow enough to stay inside the safe zone. `node tests/run.js guidelines` checks all 28 looks against these rules.

## Tests

`npm install`, `npx playwright install chromium`, then `npm test`. See [tests/README.md](tests/README.md) for what they cover.

## Files

- `index.html`: the app. The `TUNING` object at the top of its script holds the numbers that decide how it behaves.
- `looks/library.js`: the shared look library (24 looks reused across categories, plus a few one-niche specials) and which looks each category uses, with its own sample words. Each category's 4 recommended looks are built from the 7 simplified styles (`STYLES`, `SIMPLE_CATS`); everything else is its library.
- `looks/render.js`: draws a look; shared by the app and the review board.
- `looks/caps.js`: each font's capital height, for the letter-size rule.
- `looks/categories.js`: category names and the stand-in footage used without a video.
- `design/look-review.html`: the review board for approving looks.
- `davinci/`: DaVinci Resolve presets and the safe-zone guide.
- `docs/design/`: the brief, audit, look recipes and research.

**Player:** an editor-style transport under the preview: a progress bar that follows playback (and can be dragged to scrub), timecode, jump to the previous or next text edge, step one frame,
play or pause (Space), loop and sound. With no video yet it plays the sample timeline, so texts come and go at their times.

**Reading time:** a text stays on screen at least 0.5 seconds to notice plus 1 second for every 3 words, and never under 1.5 seconds. Trims, the length
box and splits stop there, and a check warns when new words make a clip too quick to read.

**Look:** a calm theme with a neutral grey background, white panels, thin borders, soft shadows, and black for primary
buttons and selections. Lime is used only for title clips on the timeline.

**Layout:** one editor layout at every window size (category at the top of the library, then the text kinds and their
styles). Below 1024 px wide the window scrolls sideways rather than rearranging, and a note recommends a full-screen window.
Warnings (too small, too quick to read, outside the safe zone) show as plain lines in Customize; readability and
"looks plain" are measured for ranking but not shown as warnings.

**Words:** the Text tab has Line 1, Line 2 and Line 3 (the subtitle, optional), and an accent choice: Line 1, Line 2
or None. The accent is a whole line, so in Resolve every line is its own text that keeps its style when retyped.

**Export to your editor (DaVinci Resolve, free, or Premiere Pro):** the app is where creators try looks, colors and
fonts; they rebuild the result in their editor. There is no file per video.
1. **Install once:** the pack (`resolve-presets/text-style-lab-resolve-pack.zip`, built by
   `node tools/make-resolve-pack.js`) has every font (`1 Fonts`) and every look as a DaVinci title
   (`2 Titles for Resolve/Design Lab`), with installers for Windows and Mac. They put the fonts in the user's own
   fonts folder (no admin rights) and the titles in Resolve's Titles folder (on Mac, also the App Store version's).
2. **Per video:** Export lists each text in time order with its start and end timecode, its look and its settings.
   For DaVinci the settings use the pack title's own Inspector controls (Line 1 Font, Line 1 Color, Line 1 Size,
   Line 1 Outline, Shadow, Box, Position, Tilt), so a creator drags the named title in at its time, types each line
   and changes those controls to match their version. For Premiere they are text layer settings (font, size,
   tracking, fill, stroke, background, shadow, position). *Copy the list* puts it all on the clipboard.

**Variety:** each video gets its own draw of 4 looks from the category, and looks a creator exported recently come
up less often and say so on their card, so the same style doesn't repeat across many videos.

The template format was checked in Resolve 21 (free). Both systems warn before running a downloaded installer;
the steps say how to allow it, and the folders can be copied by hand.

