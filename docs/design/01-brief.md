# Text style lab: design brief

Status: draft, agreed in conversation. Update it as decisions change.

## Problem

Creators already know how to make videos, but their on-screen text often lets the video down: default text on a grey see-through box, fonts like Papyrus or scribbly ones, or black text on dark footage that nobody can read. They need a quick way to land on a text treatment that suits their category and their footage, reads easily, looks refined, and is simple to rebuild in DaVinci Resolve.

## Users

Creators who film and edit their own short vertical videos. They already make content and have used phone and desktop editing apps. They know what an outline or a background box is, so the lab should speak that language and not teach basics.

## What success looks like

- Fewer videos sent back for plain, ugly or unreadable text.
- A viewer or reviewer would say the text fits the video and its category, and adds to the viewing experience.
- Every treatment meets a minimum contrast: no dark on dark, no white on a cream wall.
- Getting a look from the lab into DaVinci takes minutes, not a long list of fields.
- **Videos in the same category don't all look alike.** Two Food videos should get different looks, while one creator's series can stay consistent.

## Design principles

1. **Readable first, then expressive.** A look can be bold or playful, but never hard to read.
2. **Start from a recommendation, not a blank form.** Creators can still change anything.
3. **Feels familiar.** Free fonts that resemble the ones in popular editing apps, and the same style names (background, outline, reverse outline, shadow).
4. **Never covers what matters.** Text stays inside the safe zone and off faces and the key moment.
5. **Getting it into the editor is part of the product.** The take-away matters as much as the preview.
6. **Recommended looks have to look good.** Taste comes first; the code adapts a good look to the video, it doesn't invent one.
7. **Never plain.** Looks can overlap across categories, and that's fine. What's not fine is plain text: a neutral font, no treatment beyond a soft shadow, no contrast between title and subtext, white by default. Every look must pass the plain-text test in [look recipes](03-look-recipes.md#the-plain-text-test).
8. **Variety within a category, consistency within a creator.** Each video's footage and concept should steer it toward its own look, so Food videos don't all match. A creator can keep a look as their signature for a series.

## Hard rules

- Free fonts only. One approved master set, then 8 to 10 fonts per category; a font can sit in more than one category.
- Text stays inside the safe zone and off faces and focal points. Safe zone: no text in the top 14%, the bottom 35% or the outer 6% on either side (x 65–1015, y 269–1249 on 1080 x 1920), and out of the corner where the app's buttons sit (x over 853 and y over 1152).
- No letters smaller than 2% of the picture's height: capital letters at least 38.4 px tall on 1080 x 1920. The smallest font size depends on the font (`looks/caps.js`).
- Styles: none, background, reverse background, outline, reverse outline, drop shadow.
- Colors can come from the video, with a contrast check.
- Editor target: **DaVinci Resolve, free version only.**
- Everything runs in the browser. Videos are never uploaded, and nothing costs money per use.

## Target flow

Category → video → words and concept (optional) → **recommended looks** → fine-tune font, style, color and place → **export to DaVinci**
