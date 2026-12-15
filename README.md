# Text style lab

A browser-only tool for video creators. Load your own 9:16 video, pick your video category, and mix the approved fonts for that category with text styles (outline, reverse outline, background, reverse background, shadow) and colors pulled from the video. Text always stays inside the safe zone, and the page lists the settings to rebuild it in DaVinci Resolve or Premiere Pro.

Everything runs locally in the browser; videos are never uploaded.

## Run it

It's a single file: open `index.html` in a browser (Chrome works best). Fonts load from Google Fonts, so you need an internet connection for them.

## Tuning

The `TUNING` object and the `CATS` list at the top of the script in `index.html` hold the numbers and category data (fonts, sample words, highlight colors) that decide how the lab behaves.
