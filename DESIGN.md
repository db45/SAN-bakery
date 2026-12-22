---
name: SAN Home Pastries
description: Custom celebration cakes, made to order and delivered, ordered on WhatsApp.
colors:
  ground: "#fff8f5"
  petal: "#fbe6ec"
  petal-2: "#f6d3dd"
  cocoa: "#3b2622"
  cocoa-2: "#6b4a43"
  berry: "#b0285a"
  berry-deep: "#8c1c45"
  gold: "#c19a4b"
  line: "#efd9d7"
  white: "#ffffff"
typography:
  display:
    fontFamily: "'Young Serif', Georgia, serif"
    fontSize: "clamp(2.6rem, 4.6vw, 4.2rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Young Serif', Georgia, serif"
    fontSize: "clamp(2.1rem, 3.8vw, 3.2rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  title:
    fontFamily: "'Young Serif', Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  card-title:
    fontFamily: "'Young Serif', Georgia, serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.25
  body:
    fontFamily: "'Figtree Variable', system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "'Figtree Variable', system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Figtree Variable', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 650
    lineHeight: 1
  table-head:
    fontFamily: "'Figtree Variable', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 650
    letterSpacing: "0.08em"
rounded:
  pill: "999px"
  lg: "32px"
  md: "20px"
  caption: "18px"
  stage: "14px"
  field: "12px"
spacing:
  section: "clamp(72px, 9vw, 128px)"
  gutter: "24px"
  grid-gap: "20px"
  head-gap: "40px"
components:
  button-primary:
    backgroundColor: "{colors.berry}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.berry-deep}"
  button-ghost:
    backgroundColor: "rgba(255, 255, 255, 0.55)"
    textColor: "{colors.cocoa}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-ghost-hover:
    backgroundColor: "{colors.white}"
  button-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.berry-deep}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "56px"
  button-light-hover:
    backgroundColor: "{colors.petal}"
  button-round:
    backgroundColor: "{colors.white}"
    textColor: "{colors.cocoa}"
    rounded: "{rounded.pill}"
    size: "48px"
  chip-occasion:
    backgroundColor: "{colors.white}"
    textColor: "{colors.cocoa}"
    rounded: "{rounded.pill}"
    padding: "6px 18px 6px 6px"
  chip-occasion-active:
    backgroundColor: "{colors.cocoa}"
    textColor: "{colors.white}"
  cake-tile:
    backgroundColor: "{colors.white}"
    textColor: "{colors.cocoa}"
    typography: "{typography.card-title}"
    rounded: "{rounded.md}"
  input-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.cocoa}"
    rounded: "{rounded.field}"
    padding: "0 14px"
    height: "48px"
---

# Design System: SAN Home Pastries

## Overview

**Creative North Star: "The Cake Table"**

The page is a table in a pastel cake shop: each real bake stands on the same softly lit studio stage, with a contact shadow where it meets the surface. This is the category standard for a celebration-cake shop, chosen on purpose and executed at full craft. The cakes are the heroes; type, colour and chrome step back so the bakery's own work carries the trust a customer would otherwise get at a counter.

Every cake image is a real SAN Home Pastries photo, background-removed and lightly retouched, never a stock or generated cake. Depth comes from these cutouts: they float over colour fields, turn gently in 3D, and drop a soft shadow. The page refuses the flat stock-photo slider and the quirky-concept route alike.

Motion has one authored moment, the hero turntable, and everything else is quiet: a slow drifting rail and short rises as content scrolls in.

**Key Characteristics:**
- Blush ground, one warm studio backdrop for every cutout (tinted fields only in the hero), warm cocoa text, a single berry accent for actions.
- A friendly rounded serif (Young Serif) for display over a clean humanist sans (Figtree).
- Real-photo cutouts graded as one set, in one 4:5 frame, with soft contact shadows; generous white space.
- Pill buttons, large soft radii, no hard edges.
- Unconfirmed facts (city, WhatsApp number, prices, story, reviews) shown as clearly marked placeholders.

## Colors

A warm pastel palette: blush and petal fields, cocoa ink, one saturated berry, gold only as a hairline.

### Primary
- **Berry** (#b0285a): Every action. Primary buttons, link underlines on hover, focus rings, tile calls to action, the active slider-dot fill, the closing call band.
- **Berry Deep** (#8c1c45): Primary hover, the wordmark, text on the light button, step numbers.

### Secondary
- **Cake-board Gold** (#c19a4b): Thin detail only, mixed toward transparent: the hairline ring around the hero disc and the inner edge of the next-slide peek.

### Neutral
- **Blush Ground** (#fff8f5): Page background and theme colour.
- **Petal** (#fbe6ec): Default cake stage, price band, occasion thumbnails, step-number discs.
- **Petal Deep** (#f6d3dd): Text selection, dashed placeholder borders.
- **Cocoa** (#3b2622): All body text and headings; the pressed state of chips and segmented choices. Shadows are cocoa at low alpha, never black.
- **Cocoa Soft** (#6b4a43): Ledes, supporting copy, captions, table headers, placeholder text.
- **Line** (#efd9d7): Hairline borders, table rules, chip and field outlines.
- **White** (#ffffff): Cards, tiles, dialog, fields.

Hero `field`/`disc` pairs live in `src/data/cakes.ts`. Every other cake stage uses `--studio`: `radial-gradient(130% 90% at 50% 16%, #fffdfb 0%, #fbf3f0 52%, #f3e4e0 100%)`.

### Named Rules
**The One Berry Rule.** Berry is the only saturated colour on the page and it always means "order". If something berry is not an action or an action's state, it is wrong.

**The Studio Stage Rule.** A cake never sits on bare white or bare ground. In the hero it stands on its slide's field and disc; everywhere else (gallery tiles, cupcake cards, story picture, order dialog) it stands on the one shared studio backdrop, `--studio`, a warm off-white radial sweep, with a soft ellipse contact shadow at its foot. Every cutout ships in the same 4:5 frame (1000x1250 master, 480/960 WebP) at the same scale and baseline, with the same grade, so tiles read as one photo shoot.

**The Gold Hairline Rule.** Gold appears as a thin line, never as a fill or as text.

## Typography

**Display Font:** Young Serif 400 (fallback Georgia, serif), self-hosted via @fontsource. A soft, round, friendly serif that reads as handmade without being cute. Used at one weight only.
**Body Font:** Figtree Variable (fallback system-ui), self-hosted via @fontsource-variable, optical sizing on. Weights in use: 400 body, 500 field text, 600 nav links and chips, 650 buttons and labels.

### Hierarchy
- **Display** (400, clamp(2.6rem, 4.6vw, 4.2rem), 1.08, -0.02em): The hero headline only.
- **Headline** (400, clamp(2.1rem, 3.8vw, 3.2rem), 1.08, -0.01em): Section heads; the closing band runs slightly larger (up to 3.6rem).
- **Title** (400, 1.5rem to 1.6rem): Step titles, fixed-item names, reviews heading, the lead tile.
- **Card Title** (400, 1.1875rem, 1.25): Gallery tile names, hero slide captions (1.125rem).
- **Body** (400, 1.0625rem, 1.6): Running text; ledes at 1.1875rem in Cocoa Soft, held to about 34ch.
- **Label** (650, 1rem, 1): Buttons, form legends and field labels (0.9375rem).
- **Table Head** (650, 0.8125rem, uppercase, 0.08em): Price-chart column headers only. Prices use tabular numerals.

Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.

## Layout

A single centred column, `min(1240px, 100% - 48px)` (32px gutters total on phones). Sections are separated by one fluid rhythm (`clamp(72px, 9vw, 128px)`); full-bleed tinted bands (prices on Petal, ordering steps on White) break the ground between them. Section heads sit at most 640px wide with 40px below.

The hero is a rounded stage split 5 : 8, copy left and cake scene right, at `min(640px, 100svh - 190px)`. The gallery is an auto-fill grid of `minmax(230px, 1fr)` tiles with a 20px gap and one double-span lead tile; on phones it becomes two columns at 12px and collapses after eight tiles behind a "Show all" button. Two-column splits (prices, story at 5 : 7) gap at `clamp(32px, 6vw, 96px)`.

Breakpoints: 1000px (splits stack), 760px (phone: nav collapses to a menu, hero stacks cake above copy, occasion chips scroll horizontally).

## Elevation & Depth

Lifted, ambient and warm. Depth comes from cake cutouts and soft cocoa-tinted shadows, never hard offsets or black.

**Shadow Vocabulary:**
- `drop-shadow(0 26px 22px rgba(59, 38, 34, 0.25))`: Contact shadow under large cutouts (hero, story, dialog); scaled down to `0 16px 12px / 0.22` on tiles and `0 14px 12px / 0.2` on the rail.
- `0 1px 0 var(--line), 0 14px 30px -26px rgba(59, 38, 34, 0.5)`: Resting tile; lifts to `0 24px 40px -26px / 0.55` on hover.
- `0 24px 40px -32px rgba(59, 38, 34, 0.55)`: Price-chart card.
- `0 10px 22px -12px rgba(140, 28, 69, 0.7)`: Berry glow under the primary button.
- `0 40px 80px -30px rgba(59, 38, 34, 0.5)`: Order dialog.
- Nav once scrolled: translucent ground with `blur(12px)` and a 1px Line rule.

**The Contact Shadow Rule.** Every cake cutout casts a CSS `drop-shadow` that follows its silhouette, as if standing on a table; rectangles of box-shadow never stand in for it.

## Shapes

Soft and rounded throughout. Pills (999px) for every button and chip; 32px for large stages (hero stage, fixed cards, story picture, closing band, dialog); 20px for tiles and the chart card; 18px for floating captions and the phone menu; 14px for inner tile stages and notes; 12px for fields and segmented choices. Circles for round buttons, occasion thumbnails, step numbers and the hero colour disc. Borders are 1.5px, in Line or low-alpha Cocoa. Placeholders use a 1.5px dashed Petal Deep border.

Icons are stroke icons on one 24px grid at 1.75 stroke (after Lucide), inline SVG in currentColor.

## Components

### Buttons
Friendly, solid pills that say "order".
- **Primary:** Berry fill, white 650 label, 48px tall (56px large), berry glow shadow; hover Berry Deep. Usually leads with a chat icon.
- **Ghost:** Translucent white with a 1.5px cocoa/22% border; hover solid white with a Cocoa border. Disabled at 55% opacity with `not-allowed` (used for "Online payment soon").
- **Light:** White pill with Berry Deep text, only on the Berry closing band; hover Petal.
- **Round:** 48px white circle, 1.5px cocoa/20% border; hover Cocoa border. Slider prev/next and dialog close.
- All press to `scale(0.97)` (round: 0.94) over 160ms. Focus is a 3px Berry outline offset 3px.

### Occasion chips
A pill holding a 52px circular cake thumbnail on Petal, then a 600 label. Line border, hover Cocoa Soft border; pressed state inverts to Cocoa with white text and a near-white thumbnail.

### Cake tiles
White 20px card with an inset 14px 4:5 studio stage (`--studio`) and the cutout filling it at the shared scale, a soft ellipse shadow at its foot, then a Young Serif name and a Berry "Order this design" link with an arrow. Hover lifts the card 4px and turns the cake `rotateY(-10deg) translateZ(30px) scale(1.04)` inside an 800px perspective.

### Inputs and segmented choice
48px fields, 12px radius, 1.5px Line border, Berry caret; focus swaps to a Berry border plus a 3px berry/15% halo. Segmented radios are 48px tiles that fill Cocoa when checked.

### Navigation
Sticky 76px bar (64px phone), transparent over the hero and translucent ground with blur once scrolled. Wordmark in Young Serif, "SAN" in Berry Deep. Links underline in a 2px Berry bar that grows from the left. The WhatsApp order button sits at right; phones show a short "Order" label and a menu that drops a white rounded panel.

### Signature: Hero turntable
A rounded stage whose field colour and disc colour change per slide (900ms crossfade). The cutout stands over a radial-gradient disc ringed in a gold hairline, with a blurred floor shadow beneath. The cake sways on an 11s `rotateY(±7deg)` loop, tilts toward a fine pointer (eased, up to 14deg Y and 6deg X), and slides change with a 3D swing (`translate3d(±32%, 0, -160px) rotateY(∓38deg)` with blur, 1000ms). A caption card floats at `translateZ(60px)`; the next slide's colour peeks at the right edge. Progress dots fill over 6s; autoplay pauses on hover, focus and hidden tab; arrows, dots, keys and swipe all work.

### Order dialog
A native modal split into a studio stage (`--studio`) with a swaying cake, and a form that builds the WhatsApp message live. Rises in over 420ms.

### Placeholder note
A dashed Petal Deep panel on translucent white with Cocoa Soft text, labelled "Placeholder", for any fact the bakery has not supplied.

## Do's and Don'ts

### Do:
- **Do** use only real SAN Home Pastries photos, background-removed and retouched, as cake imagery.
- **Do** stand every cutout on the studio backdrop (or its hero field) with a soft contact shadow, in the shared 4:5 frame and grade.
- **Do** keep Berry (#b0285a) for actions and their states, with Berry Deep (#8c1c45) on hover.
- **Do** keep character and celebrity-likeness cakes (flagged `character: true`) in the gallery only, never in hero slides.
- **Do** show unconfirmed facts (city, WhatsApp number, prices as "₹ —", story, reviews) as marked placeholders.
- **Do** give every motion a reduced-motion fallback: no autoplay, sway, drift, tilt or reveal transforms; slides crossfade over 400ms; the rail becomes scrollable.
- **Do** animate transform (and opacity on the hero and dialog only), easing with `cubic-bezier(0.16, 1, 0.3, 1)`; content stays visible before JS reveals it.
- **Do** pause any looping motion on hover and focus (the rail, the hero).

### Don't:
- **Don't** use AI-generated, stock or illustrated cakes.
- **Don't** invent prices, reviews, ratings, order counts, awards or press.
- **Don't** add a second saturated accent or use gold as a fill or text colour.
- **Don't** use black or grey shadows; shadows are Cocoa at low alpha.
- **Don't** add a second authored motion moment; the hero turntable is the one.
- **Don't** put a cutout on a bare white rectangle, give one cake its own tint or crop, or add a new photo without running it through the same grade.
