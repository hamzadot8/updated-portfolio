---
name: Muhammad Hamza
description: A professional portfolio drawn in a sketchbook, with pen-drawn outlines and doodles that move a little.
colors:
  paper: "#fbfaf7"
  paper-deep: "#f3f0e9"
  card-white: "#ffffff"
  ink: "#1f1d1a"
  graphite: "#57534c"
  pen: "#2b4fc9"
  coral: "#e0603f"
  peach: "#ffd8c8"
  sky: "#d9e3ff"
typography:
  display:
    fontFamily: "Shantell Sans, Figtree, cursive"
    fontSize: "clamp(3.25rem, 9vw, 5.5rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "'INFM' 60"
  headline:
    fontFamily: "Shantell Sans, Figtree, cursive"
    fontSize: "clamp(2.25rem, 5.5vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
    fontVariation: "'INFM' 60"
  title:
    fontFamily: "Shantell Sans, Figtree, cursive"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.25
    fontVariation: "'INFM' 60"
  figure:
    fontFamily: "Shantell Sans, Figtree, cursive"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1
    fontVariation: "'INFM' 60"
  note:
    fontFamily: "Shantell Sans, Figtree, cursive"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 2
    fontVariation: "'INFM' 60"
  lead:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.33
  body:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
rounded:
  sketch: "18px 6px 22px 8px / 8px 22px 6px 18px"
  focus: "6px"
spacing:
  gutter: "20px"
  gutter-md: "32px"
  container: "72rem"
  card: "24px"
  card-md: "32px"
  section: "96px"
  section-md: "128px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.note}"
    rounded: "{rounded.sketch}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.pen}"
    textColor: "{colors.paper}"
  button-sketch:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sketch}"
    padding: "4px 12px"
  button-sketch-hover:
    backgroundColor: "{colors.peach}"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.graphite}"
    typography: "{typography.label}"
    rounded: "{rounded.sketch}"
    padding: "4px 12px"
  index-card:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sketch}"
    padding: "24px 24px 24px 64px"
  photo-frame:
    backgroundColor: "{colors.card-white}"
    rounded: "{rounded.sketch}"
    padding: "10px 10px 12px"
  note-card:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sketch}"
    padding: "{spacing.card-md}"
---

# Design System: Muhammad Hamza

## Overview

**Creative North Star: "The Engineer's Sketchbook"**

The site is a page from a working sketchbook: warm off-white paper, ink and graphite text, a blue ballpoint for notes, coral for doodles, a peach highlighter behind the phrases that matter. Every outline is a plain CSS box whose border runs through an SVG turbulence filter, so it wobbles like a pen line while the content inside stays crisp. Doodles are authored line SVGs drawn for this site, and they move a little: strokes draw themselves, sparkles twinkle, the paper plane floats, and every continuously animated doodle "boils" by cycling the roughen seed like frames of hand-drawn animation.

Professional first, playful second. The handwriting face carries names, headings, figures and margin notes; a clean sans carries everything a recruiter reads through. Containers rest slightly tilted and straighten under the pointer, photos are held on with washi tape, and proof figures are circled in pen. Density is generous: wide section spacing, one column of reading at prose width, and a 12-column grid that splits into 7/5 or 4/8 at desktop.

The world refuses the dark dev-portfolio, the brutalist grid, and the earlier truck-art look. No green and no yellow appear anywhere.

**Key Characteristics:**
- Pen-drawn outlines: CSS boxes roughened by an SVG `feTurbulence` + `feDisplacementMap` filter (`#rough`, with `#rough-2` and `#rough-3` as alternate seeds).
- Two hands: Shantell Sans (informal axis 60) for what a person would write, Figtree for what a person reads through.
- Two pens: blue ballpoint for notes, icons and hover; coral for underlines, loops and doodles.
- Paper props instead of shadows: tilt, washi tape, white card stock, ruled index cards, highlighter.
- Small, looping doodle motion, all of it off under reduced motion.

## Colors

A warm paper-and-ink palette with two pen colors and two pale props; neutrals do almost all the work.

### Primary
- **Ballpoint Blue** (pen): margin notes, doodle icons, ticks, the "that's me" arrow, the focus ring, and the hover color for links, nav and the primary button.

### Secondary
- **Doodle Coral** (coral): the swoosh under the name, section squiggles, proof loops (alternating with blue), list arrows, wavy link underlines, and the index card's margin line. Graphics only, never running text.

### Tertiary
- **Highlighter Peach** (peach): the marker band behind the headline and key metrics, the text-selection color, washi tape on screenshots, and the copy button's hover fill.
- **Washi Sky** (sky): tape on the portrait, the alternate marker for "App" project labels, and the fill of the education note card.

### Neutral
- **Sketchbook Paper** (paper): page background and the browser theme color.
- **Paper Shade** (paper-deep): scrollbar track.
- **Card Stock White** (card-white): fill behind photos, index cards and the certifications card, so props sit on the page like pasted paper.
- **Ink** (ink): body and heading text, sketch outlines by default, and the primary button fill.
- **Graphite** (graphite): metadata, periods, captions, tag text and tag outlines (at 45% mix), and the scrollbar thumb.

### Named Rules
**The Two Pens Rule.** Blue is the note-taking pen (icons, annotations, hover); coral is the doodling pen (underlines, loops, squiggles). Neither colors a paragraph.

**The No Green, No Yellow Rule.** The palette never adds a green or a yellow, including as a status or success color. This is a brand commitment.

**The Highlighter Rule.** Peach (or sky) sits behind a phrase as a band 0.62em tall at 88% of the line, clipped per line when it wraps. It is never a full block fill behind text.

## Typography

**Display Font:** Shantell Sans, informal axis (`INFM` 60), with Figtree and cursive as fallbacks
**Body Font:** Figtree, with ui-sans-serif and system-ui as fallbacks

**Character:** Shantell reads as a confident felt-tip hand; Figtree is a friendly geometric sans that keeps long reading calm and professional.

### Hierarchy
- **Display** (600, clamp(3.25rem, 9vw, 5.5rem), 1): the name in the hero, "Let's talk" in the contact section, and the 404 numeral (which goes to 700 and up to 14rem).
- **Headline** (600, clamp(2.25rem, 5.5vw, 3.75rem), 1.25): section titles, each with a coral squiggle drawn beneath.
- **Title** (600, 1.875rem rising to 2.25rem at md, 1.25): case-study names; company and project names use the 1.5rem step.
- **Figure** (700, 3rem rising to 3.75rem, 1): proof stats circled in pen; case-study metrics run larger (clamp(3.5rem, 8vw, 5rem)) under a highlighter band.
- **Note** (400 to 600, 1.125rem to 1.25rem): handwritten asides, index-card module lists on a 2rem ruled line, buttons and the mobile menu.
- **Lead** (600, 1.25rem rising to 1.5rem): the highlighted headline under the name.
- **Body** (400, 1.125rem, 1.625): intros and case-study summaries, held to 54ch in the hero and `max-w-prose` elsewhere.
- **Label** (500, 0.875rem): tag and project-kind labels.

### Named Rules
**The Two Hands Rule.** Anything a person would write by hand (names, headings, figures, notes, button labels) is Shantell; anything a person reads through (paragraphs, metadata, tags, nav links) is Figtree. Shantell always comes with its informal axis set to 60.

## Layout

A centered column of 72rem with a 20px gutter on phones and 32px from md up. Sections stack vertically with wide breaks (96px above section headings, 128px from md) and a hand-drawn rule between list rows. Desktop content sits on a 12-column grid: the hero and case studies split 7/5, experience splits 4/8, education and certifications split 5/7. Below md everything collapses to one column; side projects become a horizontal snap-scrolling row of cards at 80% width with a handwritten "Swipe for more" note. The header is sticky at 64px on 95% paper, and in-page anchors land 5rem below it. Reading copy stays at prose width even when the grid is wide.

## Elevation & Depth

There are no box-shadows. Depth comes from paper props: white card stock on the paper ground, a 1 to 2 degree resting tilt, washi tape strips at the top edge, and ruled index-card lines. Hover answers by straightening the tilt (and lifting a project card 4px), not by casting a shadow.

### Named Rules
**The Pasted-Paper Rule.** A container gains presence by being a different paper (white, sky, ruled) and by sitting at an angle, never by a drop shadow.

## Shapes

Every container and button outline is drawn on a `::before` pseudo-element: a 2px border in ink (or graphite, or a 45% graphite mix for quiet tags) with an uneven elliptical radius (18px 6px 22px 8px / 8px 22px 6px 18px), filtered through `#rough` so the edge wobbles. The fill rides on the same pseudo-element, so filling and outlining a box is one move. Rules between rows are a hand-pathed SVG line at 1.75px, roughened the same way. Tape strips are plain rectangles at 80 to 90% opacity, rotated a few degrees and roughened. Doodles share one stroke grammar: 2.25 stroke width, round caps and joins, `currentColor`, roughened. The focus ring is a 2px dashed blue outline 4px off the element with a 6px radius.

### Named Rules
**The Drawn Edge Rule.** A container's edge is always the roughened sketch outline. A crisp CSS border on a card, button or tag breaks the world.

**The Resting Tilt Rule.** Cards and frames rest at -1, 1 or 0.5 degrees (the portrait at 2) and straighten to 0 under the pointer.

## Components

### Buttons
Tactile and inked, like a filled-in box on the page.
- **Shape:** the sketch outline and uneven radius (see Shapes).
- **Primary ("Connect on LinkedIn"):** ink fill and ink outline, paper text in Shantell 600, 14px by 24px (16px by 32px and 1.25rem to 1.5rem type in the contact section), with a pen arrow pointing up-right.
- **Hover / Focus:** fill and outline turn ballpoint blue, the button tips -1 degree, and the arrow nudges up and right; pressing scales to 0.97. Focus uses the global dashed blue ring.
- **Sketch (secondary):** transparent fill with an ink sketch outline, 4px by 12px. "Copy email" fills peach on hover and announces "Copied" politely; the mobile "Menu" toggle is the same shape in Shantell.

### Links
- **Scribble link:** a coral wavy underline (1.5px, 5px offset) that straightens to solid and turns the text blue on hover. Used for inline calls like "See the work", the email and GitHub.

### Chips
- **Tag:** transparent, graphite text at 0.875rem, outlined with a 45% graphite sketch line (full graphite for the stack list in the proof section).
- **Project kind:** "Client" sits on a peach highlighter band, "App" on a sky band, "Concept" in a graphite sketch outline.

### Cards / Containers
- **Index card (case studies):** white card stock with a coral margin line at 3rem and pale blue ruling every 2rem, an ink sketch outline, 24px padding with 64px on the left to clear the margin, a wiggling and boiling blue doodle at the top, then either ticked modules in Shantell or a highlighted metric. Alternating -1 / 1 degree tilt, straightening on hover.
- **Photo frame:** white card stock with 10px padding, a tape strip at the top center (sky for the portrait, peach for project screenshots), tilted and straightening on hover.
- **Note card:** sky fill (education) or white fill (certifications), ink sketch outline, 24px padding rising to 32px.

### Navigation
- **Desktop:** Figtree 500 links; the current section (and hover) sweeps a peach highlighter band in from the left over 200ms; hover text turns blue. The name at left is in Shantell 600.
- **Mobile:** a sketch "Menu" button opens a full-width list of Shantell 1.875rem links on paper, closed by Escape or by choosing a link.

### Doodles (signature)
Authored line SVGs (swoosh, loop, squiggle, sparkle, curvy arrow, tick, arrow, paper plane, and one subject doodle per case study). Motion vocabulary, all inside `prefers-reduced-motion: no-preference`:
- **Draw:** strokes with `pathLength=1` draw in over 900ms on the house ease-out; below the fold they draw as they scroll into view where scroll timelines exist.
- **Boil:** cycling `#rough`, `#rough-2`, `#rough-3` every 150ms (450ms loop, stepped) makes a still doodle shimmer.
- **Twinkle, float, wiggle:** sparkles scale and turn over 2.6s, the paper plane drifts over 3.6s, subject doodles wiggle once (500ms) when their card is hovered with a fine pointer.
- **Marker-in:** the hero headline's highlighter sweeps in over 700ms after a 700ms delay.

### Named Rules
**The Boil Rule.** A doodle that moves continuously also boils; the shimmer is what makes motion read as hand-drawn animation rather than a sliding graphic.

## Do's and Don'ts

### Do:
- **Do** outline every card, button and tag with the roughened sketch outline, and set fill and outline color through the sketch color and fill variables.
- **Do** draw new icons as line SVGs on the shared doodle grammar (2.25 stroke, round caps and joins, `currentColor`, `#rough` filter), drawn for this site.
- **Do** keep Shantell for names, headings, figures and notes, and Figtree for reading copy (The Two Hands Rule).
- **Do** rest cards at a small tilt and straighten them on hover; use tape, white card stock and ruling for depth.
- **Do** gate every animation behind `prefers-reduced-motion: no-preference`, and use the ease-out curve `cubic-bezier(0.23, 1, 0.32, 1)` for state changes.

### Don't:
- **Don't** add green or yellow anywhere in the palette.
- **Don't** use box-shadows; depth is paper, tilt and tape.
- **Don't** put a crisp CSS border on a container or button, or use icon fonts, emoji or stock icon packs in place of doodles.
- **Don't** fill a text block with peach or sky; the highlighter is a 0.62em band behind a phrase.
- **Don't** drift toward the dark dev-portfolio, the brutalist grid, or the truck-art look.
- **Don't** copy doodles from thedoodlelibrary.com; it is inspiration only.
