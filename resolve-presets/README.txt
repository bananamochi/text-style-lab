Text style lab: title presets for DaVinci Resolve (free version)
=================================================================

What's inside
- Titles/<category>/: each category's 4 recommended looks, with sample words.
- On-screen text/<style> font/: 3 quiet styles (Plain text, Caption box, Highlight one word)
  in each title style's font, for text partway through a video. Use the ones that match
  your title's style, so the video stays at 2 fonts.

1. Install the fonts in the Fonts folder (all free; licenses in Fonts/licenses):
   Mac: double-click each font, then click Install Font.
   Windows: right-click each font and choose Install.

2. Copy the Titles and On-screen text folders into Resolve's Titles folder:
   Mac:     ~/Library/Application Support/Blackmagic Design/DaVinci Resolve/Fusion/Templates/Edit/Titles
   Windows: %AppData%\Blackmagic Design\DaVinci Resolve\Support\Fusion\Templates\Edit\Titles
   Linux:   ~/.local/share/DaVinciResolve/Fusion/Templates/Edit/Titles
   Restart Resolve.

3. Set your timeline to 1080 x 1920 (vertical). The presets are laid out for it.

4. On the Edit page, open Effects, Titles. The presets are under Fusion Titles.
   Drag one onto a track above your video.

5. Change the words in the Inspector: each line is its own field (the accent word has its
   own field, so it keeps its font and color). If a new word is much longer or shorter,
   open it on the Fusion page and nudge that line's Center.

Good to know
- Shadows and outlines are close to the app's preview but not pixel exact; adjust them on
  the Fusion page (Shading tab: Element 2 outline, 3 shadow, 4 background) if you like.
- For your own words and colors, use the app: Export, then "Download Resolve title (.setting)".
