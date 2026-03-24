---
name: svg-flowchart
description: Generate dark-themed SVG flowcharts with consistent styling and semantic shapes
---

# SVG Flowchart Skill

## Dark Theme Conventions

All colors reference `context/design-tokens.md` SVG Palette section. Default values if tokens not yet defined:

| Token | Default |
|-------|---------|
| step-fill | #1e293b |
| decision-fill | #312e81 |
| user-fill | #064e3b |
| arrow-stroke | #94a3b8 |
| label-text | #f1f5f9 |

Background: transparent (rendered on dark canvas)

## Shape Meanings

| Shape | Meaning | SVG Element |
|-------|---------|-------------|
| Rounded rectangle | User action | `<rect rx="12">` |
| Rectangle | System step | `<rect rx="4">` |
| Diamond | Decision point | `<polygon>` rotated 45° |
| Sharp rectangle | API / external call | `<rect rx="0">` with dashed stroke |

## Arrow Marker Definition

Include this `<defs>` block in every SVG:

```xml
<defs>
  <marker id="arrow" viewBox="0 0 10 7" refX="10" refY="3.5"
    markerWidth="10" markerHeight="7" orient="auto-start-reverse">
    <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8"/>
  </marker>
</defs>
```

## ViewBox Sizes

| Layout | ViewBox | Use When |
|--------|---------|----------|
| Wide | `0 0 900 480` | Linear flows, 4-8 steps |
| Tall | `0 0 600 800` | Vertical flows, many branches |
| Very Wide | `0 0 1200 600` | Complex flows, 8-12 nodes |

## Rules

- **Font:** `font-family="Inter, system-ui, sans-serif"`
- **Decision labels:** Place Yes/No labels on arrows, not inside diamonds
- **Max nodes:** 12 per diagram — split into multiple SVGs if more needed
- **Start node:** Rounded rectangle with "Start" label, slightly different shade
- **End node:** Rounded rectangle with "End" label, slightly different shade
- **Text size:** 14px for labels, 12px for arrow annotations
- **Spacing:** Minimum 40px between nodes, 20px padding inside nodes
