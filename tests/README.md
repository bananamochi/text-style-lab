# Tests

The tests open the app in a headless browser and check what a creator would see and get.

## Run them

```
npm install
npx playwright install chromium
npm test
```

`npm test` runs everything. To run some of them, name them: `node tests/run.js timeline export`.

`npm run test:full` also exports every look in every category, not only the first look of each (about 3 minutes).

Two tools are optional:
- **ffmpeg** makes the test videos. Without it the Video tests are skipped.
- **lua5.1** checks that the titles and the placement script are valid. Without it those checks are skipped.

## What they cover

| File | Checks |
| --- | --- |
| `timeline.test.js` | Tracks V3, V2 and V1; where new texts go; no clips overlap after adding or dragging; a growing title stops at the next text |
| `reading.test.js` | The too-quick-to-read tip and its fix; the split-into-two-lines tip; long titles split on the style cards |
| `styles.test.js` | 4 style cards that stay the same on reload and vary between videos; accent fonts that suit the title font; accent colors that stand out; the on-screen text font; the recent-styles memory |
| `video.test.js` | Frame rate read from the video (24, 29.97, 25, 60); the progress bar moving during playback; Clear video; landscape videos |
| `layout.test.js` | No page scrolling; no empty space under the timeline; nothing moves while dragging |
| `export.test.js` | The zip; every title is valid and names only fonts in the zip; at most 2 fonts; no images; the installers; the markers file; the placement script, run against a stand-in for Resolve (`fixtures/resolve-mock.lua`); the Mac installer, run with a stand-in home folder |

What these can't check: how it looks in Resolve itself. After changing the export, try one zip in the free DaVinci Resolve.
