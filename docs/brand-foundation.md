# Janaki Reference Laboratory — Brand Foundation

Status: approved foundation for future website work. This document defines the visual system only; it does not define page layouts.

## Brand identity

- Public name: Janaki Reference Laboratory
- Legal/display name: JRL - Janaki Reference Laboratory Pvt. Ltd.
- Short name: JRL
- Primary logo: `assets/brand/jrl-logo-high-quality.png`
- Brand character: trustworthy, precise, hygienic, approachable, and locally rooted
- Visual direction: modern clinical clarity with confident red and blue accents

## Logo rules

- Use the approved logo without a tagline.
- Keep a clear area around the logo equal to at least the width of the pipette barrel.
- Use it on white or very pale neutral backgrounds whenever possible.
- Do not stretch, recolor, rotate, add effects, or place it over visually busy imagery.
- For small navigation contexts, a simplified mark should be prepared separately rather than shrinking the full logo until details disappear.

## Color system

The palette is based on the approved logo. Blue carries trust and navigation; red carries emphasis and important clinical actions. Red should not dominate large surfaces.

| Role | Token | Hex | Typical use |
| --- | --- | --- | --- |
| Primary blue | `--color-primary-700` | `#0755A6` | Primary buttons, headings, active navigation |
| Deep blue | `--color-primary-900` | `#063B73` | High-contrast text and dark sections |
| Mid blue | `--color-primary-600` | `#0B67C2` | Links, icons, interactive states |
| Pale blue | `--color-primary-50` | `#EEF6FF` | Soft clinical section backgrounds |
| Brand red | `--color-accent-600` | `#D80D18` | Important highlights and selected actions |
| Deep red | `--color-accent-800` | `#9F0710` | Accessible red text and pressed states |
| Pale red | `--color-accent-50` | `#FFF1F2` | Alerts and subtle promotional backgrounds |
| Ink | `--color-neutral-950` | `#102033` | Main text |
| Muted ink | `--color-neutral-600` | `#526173` | Supporting copy |
| Border | `--color-neutral-200` | `#DCE3EA` | Dividers and input borders |
| Surface | `--color-neutral-50` | `#F7F9FB` | Alternate sections and cards |
| White | `--color-white` | `#FFFFFF` | Main background |

Use the semantic success, warning, and error colors for status meaning. Do not use brand red as a generic error color when it would create ambiguity.

## Typography

- Primary family: `Inter`, with system sans-serif fallbacks
- Devanagari family: `Noto Sans Devanagari`
- Body text: minimum 16px with a 1.6 line height
- Headings: 700 weight, compact line height, dark blue or ink
- Labels and controls: minimum 14px; use 600 weight where emphasis is needed
- Avoid condensed typefaces for clinical information and test instructions.

## Interface principles

- Prioritize clarity, reassurance, and fast access to reports, tests, appointments, contact details, and directions.
- Use generous white space and clear grouping instead of dense dashboard styling.
- Use blue for normal interaction and reserve red for emphasis.
- Every interactive element must have visible hover, focus, active, and disabled states.
- Meet WCAG 2.2 AA contrast requirements and support keyboard navigation.
- Never communicate status through color alone.

## Layout foundation

- Content width: 1200px maximum
- Standard page gutter: 24px desktop, 20px tablet, 16px mobile
- Spacing unit: 4px, composed primarily in 8px increments
- Card radius: 6px
- Panel radius: 8px maximum
- Control radius: 4px
- Use fully rounded shapes only for intentional badges, status chips, and circular icon controls
- Minimum interactive target: 44 × 44px
- Prefer subtle borders over heavy shadows in clinical content areas.

The approved reference establishes restrained, near-square geometry. JRL should preserve that disciplined character while improving spacing, accessibility, responsiveness, and visual polish. Avoid the oversized rounded-card style common in generic templates.

## Pending brand assets

- Transparent-background logo
- Compact emblem for header and mobile use
- Monochrome logo for documents and stamps
- Browser favicon and application icons

