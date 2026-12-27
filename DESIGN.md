---
name: Pongsakorn Sornpetch Portfolio
description: A conventional developer portfolio built at product-site craft, in English, screenshots doing the persuading.
colors:
  bg: "#ffffff"
  bg-subtle: "#f5f6f8"
  surface: "#ffffff"
  ink: "#0b0d12"
  ink-soft: "#2b303b"
  muted: "#5b6270"
  line: "#e4e6eb"
  line-strong: "#cfd3da"
  accent: "#2554e8"
  accent-hover: "#1a43c9"
  accent-ink: "#ffffff"
  bg-dark: "#0b0d12"
  bg-subtle-dark: "#12151c"
  surface-dark: "#151922"
  ink-dark: "#eceef2"
  ink-soft-dark: "#c9cdd6"
  muted-dark: "#9aa1ad"
  line-dark: "#232733"
  line-strong-dark: "#323847"
  accent-dark: "#7d9bff"
  accent-hover-dark: "#a3b9ff"
  accent-ink-dark: "#0b0d12"
typography:
  display:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 3.4vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  display-case-study:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.11
    letterSpacing: "-0.025em"
  headline-sm:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.015em"
  body-lg:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
  mono:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
rounded:
  md: "6px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  3xl: "24px"
spacing:
  gutter-mobile: "16px"
  gutter: "32px"
  container: "1152px"
  section-mobile: "80px"
  section: "112px"
  card-gap-x: "32px"
  card-gap-y: "56px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "10px 16px"
  button-secondary-hover:
    backgroundColor: "{colors.bg-subtle}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "8px 12px"
  pill:
    backgroundColor: "{colors.bg-subtle}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.mono}"
    rounded: "{rounded.md}"
    padding: "4px 8px"
  media-frame:
    backgroundColor: "{colors.bg-subtle}"
    rounded: "{rounded.xl}"
  project-card-frame:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
  contact-panel:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
    rounded: "{rounded.3xl}"
    padding: "80px 56px"
  language-switch:
    backgroundColor: "{colors.bg-subtle}"
    textColor: "{colors.muted}"
    rounded: "{rounded.lg}"
    padding: "2px"
---

# Design System: Pongsakorn Sornpetch Portfolio

## Overview

**Creative North Star: "The Plain-Spoken Product Site"**

A category-standard developer portfolio, chosen on purpose and executed at the craft level of a good product site. White ground, near-black ink, one blue for actions and links, grey hairlines. The screenshots do the persuading; the chrome stays quiet so the work and the facts (role, years, contact) land in one screen. There is no theme costume: no neon terminal, no editorial serif journal.

Density is moderate and scannable. Sections alternate between the white ground and a faint grey band, separated by hairlines rather than decoration. Depth is soft and functional: media frames float on a two-layer ambient shadow and lift a little more on hover. Light is the default; dark follows the OS and inverts every role rather than introducing a new palette.

The site is English only.

**Key Characteristics:**
- White and faint-grey bands, hairline dividers, one blue accent.
- Geist set tight and semibold for headings.
- Rounded media frames (12px) with a soft ambient shadow; screenshots are the main visual material.
- Ink-filled surfaces (monogram, header CV button, closing contact panel) as the second, quieter emphasis.
- One motion grammar: groups rise into place once (hero on load, sections on first view), only when JS runs and motion is allowed.

## Colors

A cool neutral ramp from white to near-black, plus a single saturated blue. Every value has a dark-scheme twin under `prefers-color-scheme: dark`; the frontmatter lists the dark set as `*-dark` keys.

### Primary
- **Action Blue** (`accent`): primary buttons, link-style "Read case study" and "Next" calls, project title hover, focus outlines, text selection and the caret, plus one state marker: the current-job dot on the timeline. Hover deepens to **Pressed Blue** (`accent-hover`). In dark mode it lightens to a periwinkle so it stays legible on near-black.

### Neutral
- **Paper White** (`bg`, `surface`): page ground and raised frames.
- **Mist Grey** (`bg-subtle`): alternate section bands (work, case-study cover, screens), pills, the language switch track, nav and secondary button hover.
- **Near-Black Ink** (`ink`): headings and primary text; also the fill of the monogram, the header CV button and the closing contact panel.
- **Soft Ink** (`ink-soft`): body paragraphs and summaries.
- **Slate Muted** (`muted`): metadata, captions, nav links at rest, labels above values, footer.
- **Hairline** (`line`): section borders, table and list dividers, frame rings, timeline rail.
- **Strong Hairline** (`line-strong`): secondary button ring, past-job dots, the "/" separator in card metadata, scrollbar thumb.

### Named Rules
**The One Blue Rule.** Blue means "you can act here", plus focus, selection and the single current-state marker. It is never a background band, never a decorative fill, and never a second hue alongside another accent.

**The Inverted Ink Rule.** The second emphasis is ink, not a tint: an ink-filled surface with background-coloured text. In dark mode it inverts to a light panel automatically because it is built from `ink` and `bg`, never from fixed hexes.

## Typography

**Display Font:** Geist (with system-ui, sans-serif)
**Body Font:** Geist (same stack)
**Label/Mono Font:** Geist Mono (with ui-monospace, monospace)

**Character:** A single neutral grotesque, set semibold and tightly tracked for headings and plain for reading. Body text uses Geist stylistic sets `ss01` and `cv11`.

### Hierarchy
- **Display** (600, clamp(2.25rem, 3.4vw, 3rem), 1.06, -0.035em): home hero headline only, balanced wrapping.
- **Display, case study** (600, clamp(2.25rem, 5vw, 3.75rem), 1.06, -0.035em): case-study title; larger because it stands alone.
- **Headline** (600, 1.875rem to 2.25rem at `sm`, -0.025em): section titles (Selected work, About, Experience, Skills). The contact panel steps up to 2.25rem to 3rem at -0.03em.
- **Headline small** (600, 1.5rem, -0.02em): case-study subsections (Overview, What I built, Stack, Screens).
- **Title** (600, 1.25rem, -0.015em): project card titles and the "More projects" heading; job titles at 1.125rem, -0.01em.
- **Body large** (400, 1.125rem, 1.625): hero summary, section leads, About and case-study context. Measure capped near 42rem (`max-w-2xl`), pretty wrapping.
- **Body** (400, 1rem, 1.625): card summaries, highlights, timeline summaries.
- **Label** (500, 0.875rem): buttons, nav, definition terms, captions at 400 in `muted`.
- **Mono** (400, 0.75rem to 0.875rem): tech stacks, pills, and the year column and period lines in the table and timeline. Years elsewhere use tabular figures in Geist.

### Named Rules
**The Tabular Facts Rule.** Years, periods and phone numbers use tabular figures so they align in lists and tables.

## Layout

One centred container, 72rem wide (`max-w-7xl`), with 16px gutters on mobile and 32px from `sm`. Sections stack vertically at 80px padding on mobile and 112px from `sm`, separated by a top hairline or by switching to the Mist Grey band.

- **Hero:** two columns from `lg` at 2fr / 1fr: headline, name and role, summary, primary and secondary buttons, then an icon-led contact line; portrait (max 20rem) on the right. Single column below `lg`, portrait centred.
- **Work grid:** two columns from `md`, 32px column gap and 56px row gap; one column below.
- **Label-and-body sections** (About, Experience, Skills, case-study body): a 1fr / 2fr grid from `lg` with the heading left and content right, 64px gap.
- **Case study:** header block, full-width cover on a grey band, label-and-body content, screens grid (two columns from `md`), then a next-project link in a 1fr / 1.2fr grid.
- **Header:** sticky, 64px tall; section links hide below `md`, the name hides below `sm` leaving the monogram.
- Anchor jumps use smooth scroll with 5rem top padding to clear the header; smooth scroll turns off under reduced motion.

## Elevation & Depth

A hybrid: flat sections and hairlines for structure, soft ambient shadows only on media frames and a few raised controls. Shadows are two-layer, low-contrast and slightly offset downward; dark mode deepens them rather than switching to glows.

### Shadow Vocabulary
- **Card** (`--shadow`): project card frames, gallery shots, the More projects table, the primary button and the active language tab.
- **Lift** (`--shadow-lift`): the hero portrait and the case-study cover at rest; card frames on hover.

### Named Rules
**The Lift On Intent Rule.** Clickable frames rise 4px and move from Card to Lift on hover over 500ms with the expo-out curve. Static frames never animate.

## Shapes

Gentle, consistent rounding that scales with the object. Small controls (pills, nav links, language tabs) 6px; buttons, the language switch track and the monogram 8px; every media frame, the portrait included, 12px; the More projects table and project link focus areas 16px; the contact panel 24px. Borders are 1px inset rings in Hairline or Strong Hairline rather than outer borders, so frames keep their size. Timeline nodes are 9px circles with a 4px ring in the page colour, cutting the rail.

## Components

### Buttons
Compact, confident, never shouty.
- **Shape:** 8px radius, 10px by 16px padding, 14px medium label, optional 16px stroke icon with an 8px gap.
- **Primary:** Action Blue fill, white label, Card shadow; hover to Pressed Blue.
- **Secondary:** Paper White with a Strong Hairline inset ring, ink label; hover to Mist Grey.
- **Ink:** Near-Black fill with background-coloured label, 8px by 12px padding (header CV button); hover to 85% opacity.
- **On ink panel:** the email button inverts the ink button (page-colour fill, ink label, 10px by 16px; hover to 90% opacity); phone and CV are transparent with a 30% current-colour ring, hover adding a 10% current-colour fill.
- **Focus:** 2px Action Blue outline, 3px offset, on every focusable element.

### Chips (Pills)
- **Style:** Mist Grey fill, Hairline inset ring, Geist Mono 12px in Soft Ink, 6px radius, 4px by 8px padding, 6px gap, wrapping.
- **State:** static; pills label tech, they are not filters.

### Cards / Containers
- **Project card:** a 16:10 media frame (Paper White fill, Hairline ring, 12px radius, Card shadow) followed by title, domain and years line ("Industry / 2023 to 2026" with a Strong Hairline slash), summary, and a blue "Read case study" link with an arrow that nudges 2px right on hover. The whole card is one link; the title turns blue on hover.
- **More projects table:** Paper White, 16px radius, Card shadow and Hairline ring, hairline row dividers; collapses to stacked rows on mobile.
- **Contact panel:** Near-Black Ink block, 24px radius, generous padding, background-coloured text with leads at 75% opacity.

### Navigation
- **Header:** sticky, translucent page colour at 80% with a backdrop blur and an 80% Hairline bottom border. Monogram tile (ink, 8px radius, "PS") and name on the left; section links in Slate Muted turning Ink on a Mist Grey hover pill; then the language switch and the Ink CV button.
- **Language switch:** segmented control on a Mist Grey track with Hairline ring; the active locale is a Paper White tab with Card shadow, inactive locales Slate Muted. Links to the same page in the other locale.
- **Back link and next project:** muted text link with left arrow; next project pairs a large title with a 16:10 cover that lifts on hover.

### Media Frame (signature)
The single image primitive for portrait, covers, cards and gallery.
- **Slots:** `public/work/<slug>/cover.jpg` (case-study cover), optional `thumb.jpg` (card crop, falls back to cover), `shot-<n>.jpg` (gallery, 1-based), `public/me/portrait.jpg` (hero).
- **Ratios:** cards, gallery and next-project are 16:10, `object-cover` anchored left-top so dashboards show their top-left corner; the case-study cover renders at natural proportions; the portrait is 4:5 anchored at 50% / 25%.
- **Missing file:** a placeholder at the same frame size, on the frame's own fill (Paper White in cards and gallery) with a 24px image stroke icon and a "screenshot coming soon" label (the file path is printed in development only). Dropping the file in and rebuilding fills the slot.
- **Dark mode:** images dim to `brightness(0.88)` so bright screenshots do not glare.

### Experience Timeline
A 1px Hairline rail on the left with 9px nodes: Action Blue for the current role, Strong Hairline for past roles. Each entry: Geist Mono period in Slate Muted, then job title (semibold) and company (regular, muted), then a summary.

### Icons
One family: 16px grid, 1.5px round stroke, `currentColor`, decorative (`aria-hidden`). Used beside button labels and contact details, in image placeholders and as link arrows.

### Motion
**Reveal:** `RevealGroup` / `RevealItem` (src/components/motion.tsx). Items fade in and rise 18px over 750ms with `cubic-bezier(0.16, 1, 0.3, 1)`, staggered per group (80ms default; cards 100ms, highlights 60ms); `scale` items (portrait, cover, contact panel) also grow from 0.96. Played by CSS keyframes once a group enters the viewport (hero on mount). Content is visible by default: items are hidden only after the layout script adds `motion-ok` to `<html>`, which it skips under reduced motion.

**Reading progress:** case studies show a 2px Action Blue line under the header, scaled with Motion `useScroll` and a spring.

## Do's and Don'ts

### Do:
- **Do** build every colour from the role tokens (`bg`, `ink`, `accent`, `line`...) so dark mode inverts for free.
- **Do** put every screenshot in the Media Frame, at 16:10 anchored left-top in grids and at natural size as a case-study cover.
- **Do** leave a sized placeholder slot for any image not yet supplied, never collapse the layout.
- **Do** keep blue for actions and links; use an ink fill when a second emphasis is needed.
- **Do** keep visible strings in `src/content/*.ts` and `src/i18n/ui.ts`, not inline in components.
- **Do** name projects and clients only where confirmed; keep screenshots free of logos and image metadata free of source filenames.
- **Do** use Geist Mono only for tech names and the dated year and period lines in tables and timelines.

### Don't:
- **Don't** put eyebrow kickers or small uppercase labels above section headings, and don't number sections. Muted labels above values in a definition list and the period line in the timeline are data, not kickers, and stay.
- **Don't** add decorative blur, glows, gradient fills or gradient text. The sticky header's translucent backdrop blur is functional and stays.
- **Don't** introduce a second accent hue.
- **Don't** use hard offset or coloured shadows; depth is the two ambient shadow tokens only.
- **Don't** use emoji or Unicode glyphs as icons; use the stroke icon family.
- **Don't** add entrance animations outside the Reveal grammar, and never hide content in markup that only JS can reveal.
