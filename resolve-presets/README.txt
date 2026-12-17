Text style lab for DaVinci Resolve (free version)

Install once:
   Windows: right-click the zip, choose Extract All, open the extracted folder and double-click "Install on Windows.bat".
     If Windows protected your PC appears, click More info, then Run anyway.
   Mac: open the zip, then double-click "Install on Mac.command".
     If macOS says it can't check the file, open System Settings > Privacy & Security, scroll down and click Open Anyway.
   Then restart Resolve.

Or by hand:
1. Install the fonts in "1 Fonts" (Mac: double-click each, then Install Font. Windows: right-click each, then Install).
2. Copy the folder inside "2 Titles for Resolve" into Resolve's Titles folder:
   Mac: ~/Library/Application Support/Blackmagic Design/DaVinci Resolve/Fusion/Templates/Edit/Titles
   Windows: %AppData%\Blackmagic Design\DaVinci Resolve\Support\Fusion\Templates\Edit\Titles
3. Copy "Text style lab - fill titles.lua" from "3 Script for Resolve" into Resolve's Scripts folder (Fusion/Scripts/Utility, next to Templates).
4. Restart Resolve.

For each video:
1. In Text style lab, choose Export, then Download your texts. It saves "Text style lab texts.txt" in Downloads; leave it there.
2. In Resolve, open the timeline with your video (1080 x 1920) and choose Workspace, Scripts, Text style lab - fill titles.
   It adds a marker for each text, named for its look.
3. On the Edit page, open Effects, then Titles. Drag each look onto a track above your video at its marker and trim it to the marker.
4. Run the script again. It fills every title with your words, fonts, colors, sizes, places and effects.
   Each line is its own text: retype it in the Inspector and it keeps its style.
