# Design Tokens

## Color Palette

### Brand Colors

<!-- Define your brand's primary colors -->

| Token | Value | Usage |
|-------|-------|-------|
| brand-primary | #000000 | Primary brand color, headers |
| brand-secondary | #000000 | Secondary accent, links |
| brand-accent | #000000 | Highlight color, CTAs |

### Neutrals

| Token | Value | Usage |
|-------|-------|-------|
| white | #FFFFFF | Page background |
| black | #000000 | Shadow base |
| gray-50 | #F7F7F7 | Light backgrounds |
| gray-200 | #E5E5E5 | Borders, dividers |
| gray-500 | #737373 | Placeholder text |
| gray-700 | #404040 | Body text |
| gray-900 | #171717 | Headings |

### Status Colors

| Token | Value | Usage |
|-------|-------|-------|
| success-text | #166534 | Success status text |
| success-bg | #E3F7E8 | Success badge background |
| warning-text | #B45309 | Warning/pending status text |
| warning-bg | #FFF5D8 | Warning badge background |
| error-text | #B91C1C | Error/failed status text |
| error-bg | #FFD9DA | Error badge background |

## Typography

### Font Families

| Token | Value | Usage |
|-------|-------|-------|
| font-primary | [Your font] | All UI text |
| font-display | [Your font] | Display/hero text |

### Type Scale

| Token | Size | Weight | Usage |
|-------|------|--------|-------|
| text-hero | 26px | Semibold | Screen titles |
| text-title | 20px | Semibold | Section titles |
| text-body | 16px | Regular | Body text |
| text-label | 14px | Medium | Labels, subtitles |
| text-caption | 13px | Regular | Captions |
| text-badge | 12px | Bold | Status badges |

## Spacing Scale

| Token | Value |
|-------|-------|
| spacing-xs | 4px |
| spacing-sm | 8px |
| spacing-md | 16px |
| spacing-lg | 24px |
| spacing-xl | 32px |

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| radius-sm | 4px | Small elements |
| radius-md | 8px | Cards, containers |
| radius-lg | 16px | Large cards, modals |
| radius-pill | 28px | Buttons (pill shape) |

## Component Patterns

### Primary Button

- Background: [your primary color]
- Text: white, [font]-Semibold 16px
- Padding: 12px vertical, 20px horizontal
- Border radius: pill (28px)
- Disabled: overlay with reduced opacity

### Input Field

- Background: white
- Border: 1px solid [border color]
- Border radius: 8px
- Height: 48px
- Padding: 12px horizontal

### Status Badges

- Border radius: 4px
- Padding: 6px vertical, 12px horizontal
- Font: Bold 12px

## SVG Palette

| Token | Purpose | Value |
|-------|---------|-------|
| step-fill | System step background | #1e293b |
| decision-fill | Decision diamond background | #312e81 |
| user-fill | User action background | #064e3b |
| arrow-stroke | Arrow/connector color | #94a3b8 |
| label-text | Text label color | #f1f5f9 |
