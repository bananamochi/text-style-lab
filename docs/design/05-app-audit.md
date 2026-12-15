# App audit: heuristics and design principles

An audit of the rebuilt app (`index.html`) against Nielsen's 10 usability heuristics, the 8 design principles in the [brief](01-brief.md#design-principles), accessibility (WCAG 2.2 AA) and phone use.

**Short answer:** the app meets most of them, but not all. The flow, the safety checks and the readable versions are strong. The biggest gaps are that the recommendations don't change with the video, faces aren't checked, and tweaks can be lost without warning.

Severity scale: **3** fix before sharing widely · **2** fix soon · **1** polish · **0** strength to keep.

## What works (keep these)

- **A clear 4-stage flow** (Set up → Pick a look → Fine-tune → Export) with the stage nav always showing where you are.
- **The preview never leaves the screen** on a laptop: the phone frame, the safe zone, the new app-buttons overlay and the live checks stay beside every stage.
- **Guardrails instead of error messages:** text is kept inside the safe zone, letters never drop under the 2% size rule, and long lines shrink to fit.
- **Readable versions:** on light or busy footage a look switches to its readable version on its own, and the creator can override it.
- **Previews on the creator's own video,** processed on their computer; nothing is uploaded.
- **Export in the creator's terms:** the DaVinci steps, font links and a reference image.

## Nielsen's 10 heuristics

| # | Heuristic | Verdict | Findings | Sev. |
|---|---|---|---|---|
| 1 | Visibility of system status | Mostly meets | Live checks, stage nav and the "readable version" note show status well. Nothing shows while fonts load, so card text flashes in a fallback font. The checks list is read out by screen readers on every drag step. | 1 |
| 2 | Match with the real world | Partly meets | Style names match editing apps (background, outline, reverse outline, shadow). But "design moves", contrast ratios like "13.0:1" and "Footage behind the text: Light / Dark / Busy" are our words, not a creator's. Card aliases and Style tab names don't always match. "Lower" in Place vs. "bottom" in the copy. | 2 |
| 3 | User control and freedom | Partly meets | Back, Reset and Show more looks are good. **Picking another look or category throws away tweaks with no undo.** Saving a signature look replaces the old one without asking. No undo for a drag. | **3** |
| 4 | Consistency and standards | Mostly meets | Tabs, chips and toggles behave the same everywhere. Tabs have arrow keys but no `aria-controls` or roving tabindex. | 1 |
| 5 | Error prevention | Partly meets | Safe-zone lock and size minimums prevent the worst errors. **Fine-tune has no guardrails:** a script font can get an outline, a color can be picked that fails contrast; swatches that would fail aren't dimmed (the wireframe said they would be). The lenient "Readable with its shadow" passes at 2:1, which conflicts with the 3:1 rule. | **3** |
| 6 | Recognition rather than recall | Meets | Looks are shown as previews, not names. Filters are labeled by what you see (Boxes & labels, Outlines…). The export step lists every setting so nothing has to be remembered. | 0 |
| 7 | Flexibility and efficiency | Partly meets | Signature look and drag/arrow keys help repeat users. No way to export several videos' titles at once, no keyboard shortcut for Next, and no DaVinci preset file yet (settings are typed in by hand). | 2 |
| 8 | Aesthetic and minimalist design | Mostly meets | Stages keep each screen focused. Stage 4 is long: font links, 4 steps, signature, all settings and a note. "Show all settings" is collapsed while step 2 tells the creator to use it. | 2 |
| 9 | Help users recover from errors | Meets | Failed checks say what to do ("Try Box or Outline, or set Footage behind the text to Busy"). | 0 |
| 10 | Help and documentation | Partly meets | Inline hints exist. No short first-use explanation of what the safe zone or the checks mean, and no help for "my font looks different in DaVinci". | 1 |

## The brief's 8 design principles

| Principle | Verdict | Notes |
|---|---|---|
| 1. Readable first, then expressive | **Meets**, with one gap | Contrast checks, readable versions and the light-footage fixes from review round 1. The 2:1 "readable with its shadow" exception should go or be tightened. |
| 2. Start from a recommendation | **Meets** | Stage 2 opens on 6 recommended looks. |
| 3. Feels familiar | **Mostly meets** | Familiar style names and free look-alike fonts. Some of our own words still leak in (see heuristic 2). |
| 4. Never covers what matters | **Partly meets** | Safe zone: yes, and the new App buttons overlay makes it visible. **Faces and the key moment: not checked yet**, although the wireframe lists "Not covering a face". |
| 5. Getting it into the editor is part of the product | **Partly meets** | Steps, reference image and font links are there. No preset file, and a few Text+ values (tracking, long shadow, wave) haven't been checked in DaVinci yet. |
| 6. Recommended looks have to look good | **Meets** for reviewed looks | The new stylish looks for Food, Home, Gardening, Education and Money are visible in the app but **haven't been reviewed yet**. |
| 7. Never plain | **Meets** | Every look passes the plain-text test, and the "Not plain" check guards tweaks. |
| 8. Variety within a category | **Does not meet yet** | **The first 6 looks are the same for every video in a category.** The video only changes colors and versions; the concept only adds a "Fits your concept" badge. Two Food creators will see the same first row. Consistency within a creator (signature look) does work. |

## Accessibility (WCAG 2.2 AA)

| Finding | Criterion | Sev. |
|---|---|---|
| Focus isn't moved to the new stage's heading when Next/Back is pressed, so keyboard and screen-reader users lose their place. | 2.4.3 Focus order | 2 |
| The checks list (`aria-live`) announces on every drag step and keypress. Announce only when a check changes. | 4.1.3 Status messages | 2 |
| Color swatches are 36 px. That passes the 24 px minimum, but each needs a text name (e.g. "Ink", "Cream") for screen readers and color-blind users. | 1.1.1, 1.4.1 | 1 |
| Tabs lack `aria-controls` / `aria-selected` sync and roving tabindex. | 4.1.2 | 1 |
| The text on the phone can be moved with arrow keys, which is good (2.5.7 dragging alternative). | 2.5.7 | 0 |
| The overlay is drawn in SVG with `aria-hidden`, so it doesn't add noise. | — | 0 |

## Phones

- Under 820 px the preview is no longer sticky, so **while fine-tuning, the preview scrolls out of view**. A small floating preview, or tabs above the preview, would fix this. (Sev. 2)
- No sideways overflow at 390 px. (Strength)
- Dragging text with a finger also scrolls the page on some phones; `touch-action: none` on the text fixes it. (Sev. 1)

## Other risks

- **Only 5 frames are sampled** to judge the footage. A short flash of white can be missed. Sampling ~12 frames, plus the frames around where the title shows, is cheap. (Sev. 1)
- Saved looks and the signature live only in this browser. Clearing site data loses them. Fine for a sample app; worth saying in the UI. (Sev. 1)

## Prioritized fix list

**Before sharing widely (severity 3):**

1. **Make the recommendations depend on the video.** Rank all looks for the category by the footage (light/dark/busy, colors, where the empty space is) and the concept, and show the top 6. That makes principle 8 true.
2. **Don't lose tweaks.** Keep tweaks per look, or ask before throwing them away; ask before replacing a saved signature look.
3. **Guardrails in Fine-tune.** Dim colors that would fail contrast on this video. Warn on outlines over script fonts. Drop the 2:1 shadow exception, or require 3:1 against the shadow color.

**Soon (severity 2):**

4. Plain words: "Footage behind the text" → "Video behind the text: Light / Dark / Busy (lots going on)"; hide the ratio behind "Details"; "design moves" → "style choices"; one name per style everywhere.
5. Face check: a free, on-device face detector (no cost, no AI model calls) that warns when text covers a face.
6. Move focus to the stage heading on Next/Back, and announce checks only when they change.
7. Phone layout: keep a small preview in view while fine-tuning.
8. Open "Show all settings" by default on the export step, or move the steps into it.
9. DaVinci preset file, starting with 3 test looks.

**Polish (severity 1):** font-loading state on cards, swatch names, tab ARIA, more frames sampled, touch-action on the text, a one-line first-use hint, a note that saved looks stay in this browser.

**Also:** review the new stylish looks for Food, Home, Gardening, Education and Money, or hide them until they're approved.

## Changes made after this audit

- **Effects you can stack.** The Style tab is now **Effects**, in four groups: Background (Box, Pill, Highlighter), Edge (Outline, Reverse outline, Hollow, Sticker), Shadow (Soft, Retro, Long, Glow) and Motion (Wave). Pick one per group, or None. Wave works alone or on top of a box. Sticker has its own shadow, so it doesn't stack with another shadow (DaVinci has one shadow element).
- **Controls sit under the effect** (the pattern most design tools use): each effect's color and a strength slider (box size, outline thickness, shadow distance, glow size, wave height) show right under its group, so there's no hopping to the Color tab. This fixes much of the confusion under heuristics 6 and 8.
- **Your own colors.** Every color row has app colors, colors from the video, then **+** (color picker), a hex code field and, in browsers that support it, an eyedropper. Subtext color can be changed too.
- **App buttons overlay** on the preview, to see what the app's buttons and caption cover.
- Because None is now allowed in every group, plain text is possible again; the **Not plain** check flags it.

### Top 3 fixes (done)

1. **Recommendations follow the video.** All looks in the category are ranked by what sits behind the text where each look goes (light, dark or busy), the calmest part of the frame, colors taken from the video and words in the concept. Picks are spread out so the top 6 don't share a font or the same effects. Each card says why it was picked. Switching the sample footage reorders the looks too.
2. **Edits are never lost.** Edits are kept per look, so you can try another look and come back ("Your edits kept"). Saving a signature look asks before replacing the old one. Once you type your words, every look shows the same words.
3. **Guardrails.** Color swatches that would be hard to read are dimmed and crossed out, including your own colors. The 2:1 "readable with its shadow" exception is gone: only a glow or outer outline that wraps every letter counts. A warning shows when an outline is put on a handwritten font.
- **What you see is what you tweak.** The Effects tab shows the version on screen (including the readable version on light or busy footage), and once you change something your choice is kept as is.
