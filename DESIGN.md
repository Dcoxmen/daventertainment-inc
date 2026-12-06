---
name: Daventertainment Inc
description: Portfolio and studio site of David Cox. A gold-rimmed seal on a navy night, where code meets craft.
colors:
  background: "#0b1326"
  surface-container-lowest: "#060e20"
  surface-container-low: "#131b2e"
  surface-container: "#171f33"
  surface-container-high: "#222a3d"
  surface-container-highest: "#2d3449"
  surface-bright: "#31394d"
  primary: "#d4b06a"
  primary-fixed: "#e8cc9a"
  primary-container: "#9a7840"
  on-primary: "#1a0d00"
  secondary: "#6d9cf0"
  secondary-fixed: "#b8d4ff"
  secondary-container: "#2855c8"
  on-secondary: "#001233"
  tertiary: "#e57888"
  tertiary-container: "#8c1a2e"
  on-tertiary: "#330010"
  on-surface: "#dae2fd"
  on-surface-variant: "#c8bfcc"
  outline: "#8a8898"
  outline-variant: "#444054"
  error: "#ffb4ab"
typography:
  display:
    fontFamily: "Sora, sans-serif"
    fontSize: "64px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline-lg:
    fontFamily: "Sora, sans-serif"
    fontSize: "40px"
    fontWeight: 700
    lineHeight: 1.2
  app-title:
    fontFamily: "Sora, sans-serif"
    fontSize: "48px"
    fontWeight: 800
    lineHeight: 1.1
  app-title-mobile:
    fontFamily: "Sora, sans-serif"
    fontSize: "36px"
    fontWeight: 800
    lineHeight: 1.1
  headline-lg-mobile:
    fontFamily: "Sora, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.2
  headline-md:
    fontFamily: "Sora, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.3
  body-lg:
    fontFamily: "Inter, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: "Inter, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.05em"
  label-sm:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
  button:
    fontFamily: "Sora, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1
rounded:
  md: "6px"
  lg: "8px"
  xl: "12px"
  art: "14px"
  2xl: "16px"
  full: "9999px"
spacing:
  gutter: "24px"
  margin-mobile: "16px"
  margin-desktop: "48px"
  section-gap: "120px"
  container-max: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    padding: "14px 24px"
  button-outline:
    textColor: "{colors.on-surface}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    padding: "14px 24px"
  button-outline-hover:
    textColor: "{colors.primary}"
  button-pill-gold:
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: "12px 20px"
  button-pill-gold-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  card-glass:
    rounded: "{rounded.xl}"
    padding: "24px"
  input-glass:
    backgroundColor: "{colors.surface-container-lowest}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "14px 16px"
  tag:
    backgroundColor: "{colors.surface-container-high}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "4px 12px"
  nav-link:
    textColor: "{colors.on-surface}"
    typography: "{typography.label}"
  nav-link-active:
    textColor: "{colors.primary}"
---

# Design System: Daventertainment Inc

## Overview

**Creative North Star: "The Midnight Seal"**

The whole site grows out of the Daventertainment seal: a round badge with a gold rim and a blue and crimson face, set on a deep navy night. Gold is the seal's metal. It marks what is genuine and what to act on, and it is the voice of the call to action. Blue and crimson are the two halves of the face, used as signals, never as surfaces. Everything else is night: layered navy surfaces, frosted glass, and faint gold and blue light at the edges.

The home page is ceremonial. The 3D seal turns, flips, stamps and transforms through the story, and the interface steps back so it can perform. Plain pages are calm and fast. They are generous dark space, a mono label, a heavy Sora headline and quiet glass cards, and the work itself (app covers, artworks, video) supplies the colour. Components should feel tactile and alive. They respond to the hand with lift, glow and light, as the art tiles already do, but they never compete with the seal or the work.

The site is dark only. There is no light theme.

**Key Characteristics:**
- Navy night base (#0b1326) with tonal navy layers instead of grey
- Gold as the single action colour; blue and crimson as signal accents
- Sora 800 headlines, tight tracking; JetBrains Mono uppercase labels as the "stamp" voice
- Frosted glass cards with hairline white borders
- Tactile response: tilt, glare, gold glow, gold hairline underline on hover
- Motion with expo-out easing; everything has a reduced-motion fallback

## Colors

A night palette taken straight from the seal: navy ground, gold metal, a blue and crimson face.

### Primary
- **Seal Gold** (#d4b06a): the call to action and the mark of quality. Filled buttons (Hire Me, Send Message, Visit), active nav items, eyebrow labels above headlines, metric values, link hovers, focus borders and the View cursor. Text on gold is always **Deep Umber** (#1a0d00).
- **Pale Seal Gold** (#e8cc9a) and **Old Brass** (#9a7840): lighter and darker steps of the gold, for highlights and pressed or container states.

### Secondary
- **Royal Signal Blue** (#6d9cf0): the informational accent. Client names on work cards, back links, one of the chapter accent colours on the home story, and the blue half of the background glow.
- **Ice Blue** (#b8d4ff) and **Deep Royal** (#2855c8): its light and container steps.

### Tertiary
- **Crimson Ember** (#e57888): the warm counter-accent, used sparingly as a chapter accent and in seal artwork. **Oxblood** (#8c1a2e) is its container step.

### Neutral
- **Midnight Navy** (#0b1326): page background and base surface.
- **Abyss** (#060e20): the deepest layer: input fields, the art reveal curtain, image shading.
- **Navy Layers** (#131b2e, #171f33, #222a3d, #2d3449): image wells, tags and raised panels, lightest on top.
- **Moonlight** (#dae2fd): primary text, a blue-tinted white rather than pure white.
- **Mist** (#c8bfcc): secondary text, intros, descriptions, footer.
- **Pewter** (#8a8898): outline buttons and dividers. **Dusk Line** (#444054): quieter outlines.
- **Coral Alert** (#ffb4ab): error text only.

### Named Rules
**The Seal Gold Rule.** Gold is the only colour of action. One filled gold button per view; everything else is outline, glass or text. If two things on a screen are filled gold, one of them is wrong.

**The Signal Rule.** Blue and crimson are signals, not surfaces. They colour text, thin rules, dots and glows, never large fills or card backgrounds.

**The Night Rule.** No pure black (#000) and no pure white (#fff) in UI. Darks are navy, lights are Moonlight.

## Typography

**Display Font:** Sora (sans-serif fallback)
**Body Font:** Inter (sans-serif fallback)
**Label/Mono Font:** JetBrains Mono (monospace fallback)

All three are self-hosted via `next/font/local` from `src/app/fonts/`. Never load them from Google Fonts at build time.

**Character:** Sora is geometric and confident, set heavy and tight for headlines. Inter carries the reading quietly. JetBrains Mono is the stamp on the seal: small, uppercase and spaced, it labels sections, nav items, tags and metadata, and tells visitors this is an engineer's site.

### Hierarchy
- **Display** (800, 40px on phones → 64px desktop, 1.08–1.1, -0.02em tracking): page H1s via `PageIntro`, one per page.
- **App title** (800, 36px → 48px, 1.1): H1 on individual work pages.
- **Headline Large** (700, 32px → 40px, 1.2): section headings.
- **Headline Medium** (600, 24px, 1.3): card titles, mobile menu items, metric lines.
- **Body Large / Body** (400, 18px desktop / 16px phones, 1.6): intros and descriptions in Mist, max width about 48rem (`max-w-3xl`).
- **Label** (500, 13–14px, 0.05em, often uppercase): eyebrows in Seal Gold above every page title, nav links, tags, form labels, footer.
- **Button** (600, 16px, line-height 1): Sora, sentence case.

### Named Rules
**The Stamp Rule.** Every page title gets a JetBrains Mono uppercase eyebrow in Seal Gold directly above it. The eyebrow names the section ("Featured work", "Contact"); the headline makes the claim.

**The One Display Rule.** One display-size headline per page. Everything below it steps down to headline sizes.

## Layout

- **Container:** centred, max 1280px, side padding 16px on phones and 48px from 768px. Plain pages start below the fixed header (112px top padding on phones, 144px desktop) and end with 80px bottom padding.
- **Background:** every plain page sits on the mesh gradient: a faint gold glow from the top left and a faint blue glow from the top right (8% opacity each) over Midnight Navy.
- **Grids:** work cards in two columns from 768px with a 24px gap; contact is a two-column split from 1024px (intro and channels left, form right); the art gallery is a grid of square tiles.
- **Rhythm:** page intro to content 48px (64px desktop); stacked paragraphs 16px apart; button groups gap 12px.
- **Home story:** three layouts, all of which must be checked for every change. Phone portrait (text at the top, 3D below), wide (768px+ or any phone sideways: text left, 3D right), and short (max height 500px: compact text, no tags). Custom variants `wide`, `short`, `tiny` and `compact` live in `globals.css`, in that order.
- **Navigation:** fixed header; transparent over the home story, solid navy glass on plain pages. Full nav from 1024px, a menu button below.

## Elevation & Depth

Depth comes from tonal navy layers, frosted glass and light rather than drop shadows. Surfaces are flat at rest. Shadows and glows appear on interaction and on objects that float (the art viewer, the creator buttons, the View cursor).

### Shadow Vocabulary
- **Glass** (`background: rgba(255,255,255,0.03); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.1)`): cards, contact channels, the form panel.
- **Gold aura** (`box-shadow: 0 0 25px color-mix(in srgb, #d4b06a 15%, transparent)`): a soft halo for featured gold elements.
- **Lifted tile** (`box-shadow: 0 40px 70px -30px rgb(0 0 0 / 0.8), 0 0 50px -12px rgb(212 176 106 / 0.35)`): art tiles on hover, a deep drop plus a gold rim glow.
- **Viewer** (`box-shadow: 0 50px 120px -40px rgb(0 0 0 / 0.9)`): the full-screen art viewer image.
- **Input focus** (`box-shadow: 0 4px 20px -10px color-mix(in srgb, #d4b06a 30%, transparent)`): a gold underglow on focused fields.
- **Floating button** (`box-shadow: 0 6px 20px rgba(0,0,0,0.45)`): the bobbing creator buttons on phones.

### Named Rules
**The Light-Not-Shadow Rule.** Elevation on dark navy is shown with light: glass, a hairline border and a gold glow. Never use grey drop shadows at rest.

## Shapes

Gently rounded rectangles for content, full circles for anything that echoes the seal.

- **Small** (6px): small controls.
- **Default** (8px): buttons, inputs, tags, the menu button.
- **Card** (12px): work cards, contact channels, app images.
- **Art frame** (14px): gallery tiles.
- **Panel** (16px): the contact form panel.
- **Round** (full): the seal, creator buttons, the radio dial, play controls, viewer arrows, pill buttons, dots and progress ticks.
- **Borders:** hairlines in white at 5–20% opacity (10% is the default). Hover turns a border to Seal Gold at 50%.

## Components

### Buttons
Confident and tactile. Gold means go.
- **Shape:** gently rounded (8px); pill (full) for media and dial controls.
- **Primary:** Seal Gold fill, Deep Umber text, Sora 600 16px, 14px × 24px padding (Hire Me in the header is compact at 10px × 16px, 14px text).
- **Outline:** Pewter 1px border, Moonlight text. Hover: border and text turn Seal Gold.
- **Gold pill:** gold border at 50%, gold text, fully rounded. Hover: fills Seal Gold with Deep Umber text.
- **Viewer and media controls:** round, white 15% border, fill Seal Gold on hover and focus.
- **Current hover:** primary buttons fade to 85% opacity. **Direction:** new buttons should respond more physically (a small lift, a gold glow, a slight press on click), in step with the art tiles.

### Tags
- **Style:** Navy Layer (#222a3d) fill, white 10% hairline, JetBrains Mono 13px, 8px radius, 4px × 12px padding. Used for an app's tools and the home story's skills. Static, not clickable.

### Cards / Containers
- **Corner Style:** 12px (16px for the form panel).
- **Background:** glass over the mesh gradient; image wells in #131b2e.
- **Shadow Strategy:** none at rest (see Elevation & Depth).
- **Border:** white 10% hairline; Seal Gold 50% on hover, and the card title turns gold.
- **Internal Padding:** 24px (20px for contact channels; 24px → 40px for the form).

### Inputs / Fields
- **Style:** Abyss at 60% fill, a faint lavender-grey hairline, 8px radius, 14px × 16px padding, Moonlight text. Labels in JetBrains Mono, Mist.
- **Focus:** border turns Seal Gold with a soft gold underglow; no browser outline.
- **Error:** a Coral Alert message below the form with `role="alert"`.

### Navigation
- **Style:** JetBrains Mono 14px links in Moonlight, 28px apart; hover and current page in Seal Gold. Logo (40px seal) and wordmark in Sora at the left, gold Hire Me button at the right.
- **Mobile:** a 40px menu button with two bars that cross into an X; the menu opens below as a list of Sora 24px links.

### Art Tile (signature)
The reference for "tactile and alive". A square frame with a 14px radius that tilts toward the cursor in 3D, with a warm glare following the pointer and the image drifting in parallax and zooming to 112%. The border turns gold and the lifted-tile shadow appears. A gold hairline draws under the title, the other tiles dim to 40% and desaturate, and a round gold "View" cursor trails the mouse. On scroll, tiles rise in while a navy curtain lifts off the image. Reduced motion turns off tilt, cursor and entrances. Under the frame, a mono line gives the number and kind ("01 · Brand identity") above the title. Pieces on a pure white or black ground get an inset navy mat (`.art-matte`, `matte: true` in `ART`) so they don't punch holes in the grid. In the viewer, the kind replaces a generic byline and a one-line note sits under the title; dark shades behind the top and bottom bars keep text readable over light artwork; each piece has its own address (`/visuals#<file-name>`), and Back closes the viewer.

### The Seal (signature)
The 3D badge on the home page: the logo face (`public/badge-face.webp`) inside a gold rim, rendered with React Three Fiber. It changes form per chapter (windows, coin, stamp, sales app, particle lens, creator badges, app frame). It is the visual centre of the brand and is never replaced by a flat logo on the home page.

### Radio Dial (signature)
The circular station dial on `/music`: 12 stations placed like a clock, dragged, tapped or keyed to tune, with a visualizer ring and a round play button: a gold outline disc while the radio is off, filled gold with a soft gold glow while it plays (so Hire Me stays the only filled gold button at rest). The play button is a sibling of the `role="slider"` element, never inside it, so screen readers can reach it.

## Do's and Don'ts

### Do:
- **Do** keep Seal Gold (#d4b06a) for action and emphasis: one filled gold button per view, with Deep Umber (#1a0d00) text.
- **Do** put a JetBrains Mono uppercase eyebrow in Seal Gold above every page title.
- **Do** build depth with glass, hairline white borders (10%) and gold glow, on navy layers.
- **Do** make interactive elements respond physically: lift, tilt, glow or a gold hairline, using expo-out easing (`cubic-bezier(0.22, 1, 0.36, 1)`).
- **Do** give every motion a `prefers-reduced-motion` fallback, and check the home story in its phone, wide and short layouts.
- **Do** use circles for anything that echoes the seal: dial, play controls, creator buttons, cursor.

### Don't:
- **Don't** add a light theme; the site is dark only.
- **Don't** use blue or crimson as card or button fills; they are signals.
- **Don't** use pure black or pure white, or grey drop shadows at rest.
- **Don't** load fonts from Google Fonts at build time; they are self-hosted.
- **Don't** replace the 3D seal on the home page with a flat logo, or put cannabis or print-on-demand art anywhere on the site.
