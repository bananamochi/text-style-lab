# Text style lab

A browser-only tool for creators of short vertical videos. It has two steps. **Pick a look**: load your 9:16 video, pick your category, choose a look and type your words. **Export**: copy the settings into free DaVinci Resolve. Looks include shadows, outlines, reverse outlines, boxes, pills, stickers, retro and long shadows, glows, highlighters and wavy text. Each look takes its colors from your footage, switches to a readable version when the footage behind it is light or busy, and stays inside the safe zone with letters big enough to read. Customize the words, colors (5 color presets per look, each checked for readability on the video; change one color and the others adjust to match), font and size (effects and placement are under More). Some pairings are locked, such as script fonts in all caps. Then get the settings and a reference image to rebuild the look in Resolve.

Everything runs locally in the browser; videos are never uploaded.

## Run it

Open `index.html` in a browser (Chrome works best). It loads the files in `looks/`, so keep the folder together. Fonts load from Google Fonts, so you need an internet connection for them.

## Files

- `index.html`: the app. The `TUNING` object at the top of its script holds the numbers that decide how it behaves.
- `looks/library.js`: the shared look library (24 looks reused across categories, plus a few one-niche specials) and which looks each category uses, with its own sample words. The first 6 per category are its recommended set.
- `looks/render.js`: draws a look; shared by the app and the review board.
- `looks/caps.js`: each font's capital height, for the letter-size rule.
- `looks/categories.js`: category names and the stand-in footage used without a video.
- `design/look-review.html`: the review board for approving looks.
- `davinci/`: DaVinci Resolve presets and the safe-zone guide.
- `docs/design/`: the brief, audit, look recipes and research.
