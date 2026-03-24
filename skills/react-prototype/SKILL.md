---
name: react-prototype
description: Single-file React prototypes with design tokens, mock data, and four required states
---

# React Prototype Skill

## Constraints

- **No imports** — React, ReactDOM, and Babel are provided via CDN in the sandbox
- **Root component** must be named `App`
- **Tailwind CSS** is available via CDN
- **CSS custom properties** from `context/design-tokens.md` are injected as CSS vars
- **Mobile-first** — max-width 400px, centered on screen
- **Single file** — everything in one `.jsx` file
- **Under 200 lines** — keep it focused on the core flow

## Required States

Every prototype must implement these four states with a debug toggle bar:

1. **Loading** — skeleton or spinner shown while "data loads"
2. **Error** — error message with retry option
3. **Success** — primary happy-path UI
4. **Empty** — zero-data state with appropriate messaging

### Debug Toggle Bar

Add a fixed bar at the top of the prototype with buttons to switch between states:

```jsx
const [viewState, setViewState] = useState('success');
// Render a bar with buttons: Loading | Error | Success | Empty
```

## Mock Data Rules

- Define all mock data in a `const MOCK_DATA` object at the top of the file
- **No real API calls** — simulate delays with `setTimeout`
- Use **realistic data** — real-looking names, amounts, dates (not "Lorem ipsum")
- Currency amounts should use proper formatting

## Mobile UI Guidelines

- **Touch targets:** All buttons and interactive elements must have min height/width of 44px. Use `min-h-[44px]` or `p-3` at minimum.
- **Thumb zone layout:** Place primary actions (CTAs, submit buttons) at the bottom of the screen, not the top. Use `flex flex-col justify-end` or sticky bottom patterns.
- **No hover effects:** Do not use `:hover` for any essential interaction. Use `:active` or tap feedback (opacity change, scale) instead.
- **Single column:** All layouts should be single-column. No side-by-side panels or multi-column grids.
- **Bottom sheets over modals:** For secondary actions or confirmations, prefer bottom-anchored sheets over centered modals.
- **Realistic spacing:** Use the spacing tokens from design-tokens.md. Don't pack elements tightly — mobile needs breathing room for fat fingers.

## Output

- Filename: `prototype.jsx`
- Single file, self-contained
- Must render correctly in the sandbox at `/sandbox/:reqId`
