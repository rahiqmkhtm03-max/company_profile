---
name: Corporate Tech Modernist
colors:
  surface: '#f9f9ff'
  surface-dim: '#d0daf1'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3f9'
  on-surface: '#111c2c'
  on-surface-variant: '#414750'
  inverse-surface: '#263142'
  inverse-on-surface: '#ebf1ff'
  outline: '#727781'
  outline-variant: '#c1c7d2'
  surface-tint: '#1261a3'
  primary: '#004275'
  on-primary: '#ffffff'
  primary-container: '#005a9c'
  on-primary-container: '#afd1ff'
  inverse-primary: '#a1c9ff'
  secondary: '#465f88'
  on-secondary: '#ffffff'
  secondary-container: '#b6d0ff'
  on-secondary-container: '#3f5881'
  tertiary: '#00475a'
  on-tertiary: '#ffffff'
  tertiary-container: '#006079'
  on-tertiary-container: '#7edbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d2e4ff'
  primary-fixed-dim: '#a1c9ff'
  on-primary-fixed: '#001c37'
  on-primary-fixed-variant: '#00487f'
  secondary-fixed: '#d6e3ff'
  secondary-fixed-dim: '#aec7f7'
  on-secondary-fixed: '#001b3d'
  on-secondary-fixed-variant: '#2e476f'
  tertiary-fixed: '#baeaff'
  tertiary-fixed-dim: '#73d2f7'
  on-tertiary-fixed: '#001f29'
  on-tertiary-fixed-variant: '#004d62'
  background: '#f9f9ff'
  on-background: '#111c2c'
  surface-variant: '#d8e3f9'
  sky-tint: '#A0E0EF'
  surface-subtle: '#F6F9FC'
  surface-card: '#FFFFFF'
  border-hairline: '#E2E8F0'
typography:
  display-hero:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.04em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system expresses a forward-looking, reliable, and enterprise-grade aesthetic tailored for an IT solutions and digital transformation consultancy targeting institutional, corporate, and government-tier clients across Southeast Asia. 

The personality balances deep institutional trust with digital agility. Visuals rely on generous whitespace, high structural clarity, and architectural grid discipline. The aesthetic avoids loud decorative flourishes in favor of precision: razor-clean hairline borders, restrained maritime-to-cyan blue accents, crisp typography, and disciplined structural framing. The overall tone conveys stability, strategic technological rigor, and modern operational competence.

## Colors

The palette establishes an authoritative corporate presence driven by oceanic and electric blues against luminous white backdrops:

- **Primary (`#005A9C`):** Vibrant enterprise cobalt. Serves as the primary operational color for key action triggers, interactive highlights, and focused indicators.
- **Secondary (`#1B365D`):** Deep maritime navy. Functions as the foundational anchor for hero typography, dominant headlines, key containers, and authoritative structural blocks.
- **Tertiary (`#60C1E5`):** High-clarity cyan. Used sparingly to draw eye travel—specifically for metric highlights, badges, and active state indicators.
- **Neutral (`#0F1A2A`):** Obsidian slate. Governs primary body text, iconography, and high-contrast structural text layers.
- **Named Accents:**
  - `sky-tint` (`#A0E0EF`): Provides airy, low-opacity fills behind pill badges and decorative background wash geometry.
  - `surface-subtle` (`#F6F9FC`): Sets non-distracting alternating section backgrounds to break grid fatigue without introducing contrast loss.
  - `border-hairline` (`#E2E8F0`): Delivers crisp architectural boundaries on white surfaces.

## Typography

The typographic hierarchy pairs two clean modernist sans serifs:

- **Headlines & Display (Plus Jakarta Sans):** Selected for its contemporary geometry and confident character. It adds warmth and forward momentum to executive summaries, landing section titles, and value proposition hooks. Tighter tracking (`-0.02em` to `-0.03em`) maintains cohesion across high sizes.
- **Body & Operational Labels (Inter):** Leveraged for maximum technical legibility, dense business summaries, feature lists, and tabular data displays. Neutral metrics guarantee clean vertical rhythm across prolonged corporate documentation.

## Layout & Spacing

The layout is anchored by a structured 12-column fluid grid system restricted to a maximum container width of `1280px` on desktop viewports.

- **Breakpoints:**
  - Mobile (`< 768px`): 4-column layout, outer margin of `1.25rem` (`20px`), gutter of `1rem` (`16px`).
  - Tablet (`768px – 1023px`): 8-column layout, outer margin of `2rem` (`32px`), gutter of `1.5rem` (`24px`).
  - Desktop (`≥ 1024px`): 12-column layout, maximum width centered at `1280px`, gutter of `1.5rem` (`24px`).
- **Whitespace Philosophy:** Vertical section rhythms leverage ample breathing room (`5rem` to `7.5rem` on desktop) to communicate high-end corporate presence and ease scanning for enterprise decision-makers. Micro spacing follows a strict 4px/8px mathematical base scale.

## Elevation & Depth

This system avoids heavy drop shadows, relying on tonal surface boundaries and ambient, low-opacity tinting:

- **Flat Architectural Baseline:** Default panels and card layouts sit directly on `surface-subtle` (`#F6F9FC`) or pure white, outlined by razor-thin `1px` borders using `#E2E8F0`.
- **Level 1 (Interactive Rest):** Crisp border combined with ultra-diffuse ambient elevation: `0 2px 4px rgba(27, 54, 93, 0.04), 0 8px 16px rgba(27, 54, 93, 0.04)`.
- **Level 2 (Hover / Elevated Modals):** Accentuated hover shift with soft navy-tinted dissipation: `0 8px 24px rgba(27, 54, 93, 0.08), 0 2px 6px rgba(0, 90, 156, 0.04)`.
- **Active Navigation / Fixed App Header:** Flat glassmorphism achieved via `#FFFFFF` with 85% opacity paired with `backdrop-filter: blur(12px)` and a clean bottom border of `1px solid #E2E8F0`.

## Shapes

The geometric form language is restrained and architectural, using **Soft (Level 1)** rounding throughout. Standard interactive containers, input fields, cards, and dialogue frames utilize a precise `4px` (`0.25rem`) corner radius. Larger parent surfaces and structural feature callouts step up to `8px` (`0.5rem`).

Pill radiuses (`9999px`) are reserved strictly for compact category labels and status indicators, contrasting against the clean rectangular geometry of the surrounding interface elements.

## Components

### Buttons
- **Primary:** Background `#005A9C`, text `#FFFFFF`, font weight `600`, radius `4px`, padding `12px 24px`. On hover: `#1B365D` with subtle translation (`transform: translateY(-1px)`).
- **Secondary / Outline:** Background transparent, border `1px solid #005A9C`, text `#005A9C`, font weight `600`, radius `4px`. On hover: background `rgba(0, 90, 156, 0.06)`.
- **Tertiary / Text:** Background transparent, text `#005A9C` with an accompanying trailing arrow icon for "Learn More" links.

### Input Fields
- Single-line inputs and text areas use `surface-card` backgrounds, enclosed by `1px solid #E2E8F0`, with `4px` border radius and `12px 16px` padding.
- Focused state transitions border to `#005A9C` accompanied by an ambient focus ring: `box-shadow: 0 0 0 3px rgba(0, 90, 156, 0.15)`.

### Cards & Service Tiles
- Crisp white surfaces bordered by `1px solid #E2E8F0`.
- Padding set to `24px` or `32px`.
- Feature icons are housed inside a `44x44px` soft square with `rgba(0, 90, 156, 0.08)` fill and primary `#005A9C` vector rendering.
- On hover, borders transition to `#60C1E5` alongside Level 2 elevation.

### Status Chips & Badges
- Pill-shaped (`rounded-full`), height `24px`, padding `2px 10px`, font size `12px` (`label-sm`).
- Standard business badges leverage `#A0E0EF` at 20% opacity with deep text color `#1B365D`.

### Checkboxes & Radios
- Square (`checkbox`, radius `3px`) and circular (`radio`) controls sized at `18x18px`.
- Default state: border `1.5px solid #CBD5E1`. Checked state: background `#005A9C` with white checkmark glyph.

### Enterprise Metric Counters
- Big-number indicators use `headline-lg` in `#1B365D`, paired with a thin top border of `2px solid #60C1E5` and supporting labels in `body-sm`.