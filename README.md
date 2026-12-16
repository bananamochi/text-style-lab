# Text style lab

A browser-only tool for creators of short vertical videos. It has two steps. **Pick a look**: load your 9:16 video, pick your category, choose a look and type your words in Customize (every look card shows them). The preview starts with the app buttons on, as a viewer sees it. Switch **Adding a** to **Note** for text partway through the video: 3 quiet styles in your title's font, with when it shows and for how long. A **timeline** docked at the bottom works like an editor's: a timecode ruler from 01:00:00:00, the video on V1 and your texts on V2 and up. Add a title or note at the playhead, drag clips to move them (or to another track), drag their edges to trim, Delete removes one; click a clip to edit it in Customize. **Export**: download one .zip with a Resolve title file (`.setting`) of your look, the free fonts it uses and the install steps, then follow the numbered steps (with several texts, the zip also has one title file per text and a Resolve marker file, Text markers.edl, that puts a marker where each text goes) (or paste the title into one video, or build it by hand). `fonts/` holds those fonts as static TTFs with their licenses (rebuild with `python3 tools/fetch-fonts.py`). `resolve-presets/` holds ready-made title files for every category's 4 looks and the note styles (rebuild them with `node tools/make-resolve-presets.js`). Each category recommends 4 simple looks drawn from a study of real creator titles (text straight on the video with a soft shadow, white plus one accent, one word in a script or color, a short lead-in above a big word, a caption background per line, a highlighted word). Titles can run over several lines, and any word or phrase can be the accent: in a color, a script or a highlight. A library behind them has the rest: outlines, boxes, pills, stickers, retro and long shadows, glows and wavy text. Each look takes its colors from your footage, switches to a readable version when the footage behind it is light or busy, and stays inside the safe zone with letters big enough to read. Customize the words, the accent word, colors (simple presets for the 4 recommended looks: white plus an accent, cream and a category pastel; up to 5 presets for library looks, each checked for readability on the video; change one color and the others adjust to match), font and size (effects and placement are under More). Some pairings are locked, such as script fonts in all caps. Then get the settings and a reference image to rebuild the look in Resolve.

Everything runs locally in the browser; videos are never uploaded.

## Run it

Open `index.html` in a browser (Chrome works best). It loads the files in `looks/`, so keep the folder together. Fonts load from Google Fonts, so you need an internet connection for them.

## Files

- `index.html`: the app. The `TUNING` object at the top of its script holds the numbers that decide how it behaves.
- `looks/library.js`: the shared look library (24 looks reused across categories, plus a few one-niche specials) and which looks each category uses, with its own sample words. Each category's 4 recommended looks are built from the 7 simplified styles (`STYLES`, `SIMPLE_CATS`); everything else is its library.
- `looks/render.js`: draws a look; shared by the app and the review board.
- `looks/caps.js`: each font's capital height, for the letter-size rule.
- `looks/categories.js`: category names and the stand-in footage used without a video.
- `design/look-review.html`: the review board for approving looks.
- `davinci/`: DaVinci Resolve presets and the safe-zone guide.
- `docs/design/`: the brief, audit, look recipes and research.
