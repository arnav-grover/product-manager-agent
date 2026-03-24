---
name: wireframe
description: Generate markdown wireframe documents with screen inventory, ASCII layouts, navigation flows, and per-state rendering
---

# Wireframe Skill

## Purpose

Produce a pure markdown wireframe document — information architecture and ASCII layouts that bridge the brainstorm to the PRD and prototype.

## Prerequisites

- A completed and confirmed `brainstorm.md` must exist in `requirements/REQ-NNN-slug/`
- A completed `flow.svg` must exist in `requirements/REQ-NNN-slug/`
- Read `brainstorm.md` before starting — the wireframe must cover every persona, state, and edge case documented there
- Read `flow.svg` before starting — the wireframe screens must map to every node in the flow diagram. Each user action node should correspond to a screen. Each decision point should map to branching screen states.

## Mobile Design Principles

Apply these when creating wireframes. If any are unclear for this feature, ask the user before proceeding.

### Layout Rules
- **Thumb zone:** Place primary CTAs in the bottom third of the screen (natural thumb reach). Push destructive actions to harder-to-reach areas.
- **Touch targets:** All interactive elements must be at least 44pt (iOS) / 48dp (Android). Note minimum sizes in interaction descriptions.
- **No hover states:** Mobile has no cursor. Every interaction must work with tap only. If a desktop pattern relies on hover, provide a tap alternative.
- **Mobile ≠ small desktop:** Don't shrink desktop layouts. Design for vertical scrolling, single-column, one-hand use.

### Information Architecture Rules
- **Content hierarchy matters more on mobile** — users scan, not read. Lead with the most important information.
- **Progressive disclosure:** Don't show everything at once. Use expandable sections, bottom sheets, or multi-step flows to manage complexity.
- **Respect platform conventions:** iOS uses edge-swipe back + bottom sheets. Android uses system back button + dialogs. Note platform-specific navigation in the Navigation Flow section.

### Completeness Checks
- **Offline:** For each screen, define what happens without network (cached data? error? graceful degradation?). This is already in Screen States — ensure the Offline row is always filled.
- **Interruption recovery:** What happens if the user backgrounds the app mid-flow and returns? Note this in Navigation Flow for multi-step flows.

## Required Sections (7)

### 1. Screen Inventory

Table of all screens in the feature:

```markdown
| Screen ID | Name | Purpose | Entry Points | Exit Points |
|-----------|------|---------|-------------|-------------|
| S-01 | [name] | [what it does] | [how user gets here] | [where user goes next] |
| S-02 | ... | ... | ... | ... |
```

- Screen IDs use format `S-NN` (sequential)
- Every screen referenced in the brainstorm navigation must appear here
- The screen inventory should cover every user-facing node in the flow diagram
- Include error/confirmation screens as separate entries

### 2. Information Architecture

For each screen, define:

```markdown
#### S-01: [Screen Name]

**Content Hierarchy** (top to bottom):
1. [Header / nav element]
2. [Primary content]
3. [Secondary content]
4. [Actions / CTA]

**Data Requirements:**
- [field]: [source] — [format]

**User Inputs:**
- [input]: [type] — [validation rules]
```

### 3. ASCII Wireframes

For each screen, provide a mobile-first ASCII wireframe (~30 chars wide):

```
+------------------------------+
|  <- Back        Screen Title |
+------------------------------+
|                              |
|  [ Label ]                   |
|  +------------------------+  |
|  | Input field             |  |
|  +------------------------+  |
|                              |
|  [ Label ]                   |
|  +------------------------+  |
|  | Input field             |  |
|  +------------------------+  |
|                              |
|  +------------------------+  |
|  |    Primary Button       |  |
|  +------------------------+  |
|                              |
+------------------------------+
|  Tab1  |  Tab2  |  Tab3     |
+------------------------------+
```

Rules:
- Use box-drawing characters: `+`, `-`, `|`, `[ ]` for interactive elements
- Annotate regions with `<!-- comment -->` where behavior is non-obvious
- Show actual label text, not placeholder names
- Mobile-first: ~30 chars wide

### 4. Navigation Flow

ASCII flow trees showing ALL paths through the feature:

```
[Entry Point]
  |
  v
[S-01: Screen Name]
  |-- tap "Continue" --> [S-02: Next Screen]
  |-- tap "Back" --> [Previous Screen]
  |-- error: network --> [Error State on S-01]
  |-- deep link: /path --> [S-01 with params]
```

Must include:
- Happy path (primary flow)
- Error paths (API failure, validation error, network loss)
- Back navigation (every screen)
- Deep links (if applicable)
- Edge case paths from `brainstorm.md`
- The ASCII navigation flow must be consistent with `flow.svg` paths

### 5. Screen States

For each screen, define all visual states:

```markdown
#### S-01: [Screen Name]

| State | Trigger | Display |
|-------|---------|---------|
| Loading | Initial fetch / refresh | Skeleton: [describe what skeleton looks like] |
| Success | Data loaded | Full content as shown in ASCII wireframe |
| Empty | No data available | [describe empty state message and CTA] |
| Error | API failure / network loss | [describe error message and retry option] |
| Offline | No connectivity | [describe cached vs unavailable content] |
```

### 6. Interaction Descriptions

For each interactive element:

```markdown
| Screen | Element | Interaction | Behavior | Feedback |
|--------|---------|-------------|----------|----------|
| S-01 | Continue button | Tap | Validate inputs, navigate to S-02 | Button shows spinner during validation |
| S-01 | Amount input | Focus | Show numeric keyboard | Border highlight, format as currency |
| S-01 | Back arrow | Tap | Return to previous screen | Standard back transition |
```

Note: For primary interactive elements, annotate touch target sizes (min 44pt iOS / 48dp Android) in the Element column.

### 7. Conditional Rendering

Per user-state variations from `context/user-states.md`:

```markdown
| Screen | Condition | Variation |
|--------|-----------|-----------|
| S-01 | KYC: not-started | Show KYC prompt banner instead of main content |
| S-01 | KYC: completed | Full feature access |
| S-02 | Account: suspended | Show suspension message, hide action buttons |
| S-01 | Onboarding: first-transaction | Show helper tooltips |
```

Reference the behavior matrix from `brainstorm.md` — every entry there should have a corresponding rendering rule here.

## Output

- File: `wireframe.md` in `requirements/REQ-NNN-slug/`
- Must be written before PRD, flowchart, or prototype skills are invoked
- Screen IDs (S-01, S-02, etc.) should be referenced in the PRD and prototype
