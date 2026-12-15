# DaVinci test: one look as a preset

**Version 4.** Same idea as Resolve's own Lift title: the Text color, Box color and Box corners controls are the title's real settings, shown on the Text page. There are no custom controls in between any more.

**Version 3.** All the title's controls are now on the Inspector's main Text page, where the Edit page shows them. Version 2 put the new color and corner controls on a page the Edit page doesn't show.

**Version 2.** The text is bigger (Size 0.11, made for 1080 x 1920), the lines have more space between them, and the title now has its own **Text color**, **Box color** and **Box corners** controls.

To update from an earlier version: replace the old file in the Titles folder with this one, then restart Resolve. Delete any copy of the title that is already on your timeline and drag in a new one, because clips already on the timeline keep the old settings.

Goal: find out whether a look from the lab can go into **free DaVinci Resolve** already styled, so nobody has to type settings in by hand.

File: `TSL Ingredient list.setting`. It is the "Ingredient list" look: dark Inter SemiBold text on a white rounded box behind **each line**. That's the hardest style, so if it works, the others will too.

Before you start, install the free font **Inter** from Google Fonts, then restart Resolve. Use a vertical 1080 x 1920 timeline.

## Test A: install it as a title (the "text pack" way)

1. Copy the file into the titles folder:
   - Mac: `~/Library/Application Support/Blackmagic Design/DaVinci Resolve/Fusion/Templates/Edit/Titles/`
   - Windows: `%APPDATA%\Blackmagic Design\DaVinci Resolve\Support\Fusion\Templates\Edit\Titles\`
2. Restart Resolve.
3. On the Edit page, open Effects, then Titles. Look for **TSL Ingredient list**.
4. Drag it onto the track above your clip.
5. In the Inspector, change the text.

## Test B: paste it (the "one exact look per video" way)

1. Open the file in a text editor (TextEdit, Notepad), select all and copy.
2. In Resolve, add a Fusion Composition to the timeline (Effects, Effects, Fusion Composition) and open it on the Fusion page.
3. Click in the empty node area and paste. A node called TSL_IngredientList appears.
4. Connect its output to MediaOut1.

## What to tell me

For each test:

- Did it show up or paste at all?
- Is the font Inter SemiBold, and is the text dark?
- Is there a **white rounded box behind each line separately**, not one big box?
- Is the size about right? On a 1080 x 1920 timeline, the longest line should fill most of the width but stay inside the edges.
- In the Inspector, can you see **Text color**, **Box color** and **Box corners**? Change each one. Does the text, the box color or the box roundness change straight away?
- A screenshot helps a lot.

If something is off, say what you see. The box padding and size are guesses until we see them in Resolve.
