---
name: design
description: Generate pencil.dev design files from wireframes — translates screen inventory, flow diagrams, and design tokens into visual .pen designs using MCP tools
---

# Design Skill (Pencil.Dev)

## Purpose

Generate a `.pen` design file that translates the wireframe screen inventory and flow diagram into visual mobile designs within pencil.dev, applying your design tokens for consistent styling.

## Prerequisites

- A completed `wireframe.md` must exist in `requirements/REQ-NNN-slug/`
- A completed `flow.svg` must exist in `requirements/REQ-NNN-slug/`
- A completed `brainstorm.md` must exist in `requirements/REQ-NNN-slug/`
- If any prerequisite is missing, stop and tell the user which artifacts need to be created first

## MCP Tool Availability

This skill requires pencil.dev MCP tools. If tools are unavailable, display:

> "Pencil.dev tools are not connected. Connect pencil.dev MCP and retry."

## Process (8 Steps)

### Step 1: Read Inputs

Read these files before designing:

- `requirements/REQ-NNN-slug/wireframe.md` — screen inventory (S-01, S-02...), ASCII layouts, navigation flows, screen states, interaction descriptions, conditional rendering
- `requirements/REQ-NNN-slug/flow.svg` — user journey, decision points, error paths
- `requirements/REQ-NNN-slug/brainstorm.md` — edge cases, user state behavior matrix, chosen approach
- `context/design-tokens.md` — colors, typography, spacing, border radius, component patterns
- `context/user-states.md` — conditional rendering states

### Step 2: Get Design Context from Pencil

Use pencil MCP tools to prepare:

1. Call `get_editor_state` to check current editor state
2. Call `get_guidelines(topic="mobile-app")` to get mobile app design guidelines
3. Call `get_style_guide_tags` to discover available style categories
4. Call `get_style_guide` with relevant tags (e.g., buttons, inputs, typography, cards, navigation) for design inspiration

Review the guidelines and style guide to understand pencil.dev's design patterns before proceeding.

### Step 3: Plan Screen Inventory

Map the wireframe screen inventory to design frames:

1. **Screen list** — For each Screen ID in wireframe.md Section 1 (S-01, S-02, ...), plan a corresponding frame
2. **State variants** — For each screen, plan state variant sub-frames based on wireframe.md Section 5 (Screen States):
   - Only create variants that are explicitly defined (e.g., loading, success, empty, error, offline)
   - Not every screen needs all variants — follow the wireframe's definitions
3. **Navigation map** — Plan connections between frames matching wireframe.md Section 4 (Navigation Flow) and flow.svg paths
4. **Conditional rendering** — Note per-screen variations from wireframe.md Section 7 for user-state-specific designs

Present the screen plan to the user for confirmation before designing:

```markdown
Screen Plan:
- S-01-screen-name: 4 states (loading, success, empty, error)
- S-02-screen-name: 3 states (loading, success, error)
- S-03-screen-name: 2 states (success, empty)
Total: X screens, Y state variants
```

### Step 4: Set Design Variables

Use `set_variables` to establish design tokens as pencil.dev variables:

**Colors** (from design-tokens.md Color Palette):
- Brand: brand-navy, dark-blue, primary-teal, gold, gold-dark
- Neutrals: white, max-primary, gray-50 through gray-900, surface
- Borders: border-default, border-brand-blue
- Status: success-text/bg/accent, warning-text/bg/accent, error-text/bg/accent

**Typography** (from design-tokens.md Type Scale):
- Font families: Manrope (primary), PP Editorial New (display)
- Scale: text-hero (26px) through text-badge (12px)

**Spacing** (from design-tokens.md Spacing Scale):
- spacing-xs (6px) through spacing-xl (28px)

**Border Radius** (from design-tokens.md):
- radius-sm (8px) through radius-pill (28px)

### Step 5: Create Design File and Frames

1. Use `open_document` to create a new .pen file (or open existing)
2. Use `find_empty_space_on_canvas` to determine placement
3. Use `batch_design` to create the top-level frames:

**Frame conventions:**
- **Viewport**: 390x844 (iPhone 14 dimensions)
- **Frame naming**: `S-01-screen-name`, `S-02-screen-name` — matching wireframe Screen IDs, lowercase, hyphenated
- **Auto layout**: Enable on all frames — vertical direction, appropriate padding and gap
- **Background**: white (#FFFFFF) for content screens, brand-navy (#141B28) for dark screens

Create all screen frames first, then build content in Step 6.

### Step 6: Build Screen Content

For each screen, translate the wireframe ASCII layout into design elements:

**Process per screen:**
1. Read the ASCII wireframe from wireframe.md Section 3
2. Read the Information Architecture from wireframe.md Section 2 (content hierarchy, data requirements, user inputs)
3. Read the Interaction Descriptions from wireframe.md Section 6 (element types, behaviors, touch targets)
4. Use `batch_design` with insert operations to build the screen

**Design rules:**
- **Auto layout**: Use auto layout for all containers — avoid absolute positioning unless necessary for overlapping elements
- **Component patterns**: Follow design-tokens.md Component Patterns:
  - Primary Button: dark-blue bg, white text, Manrope-Semibold 16px, 28px radius (pill), 12px/20px padding
  - Input Field: white bg, border-default, 10px radius, 48px height, 12px horizontal padding
  - Amount Display: Manrope-Bold 16px with inline currency symbol
  - Status Badges: 4px radius, 6px/12px padding, Manrope-Bold 12px, 0.3px letter-spacing
- **Touch targets**: Minimum 44pt height for interactive elements (buttons, inputs, tappable rows)
- **Thumb zone**: Place primary CTAs (submit, confirm, continue) in the bottom third of the screen
- **Typography hierarchy**: Use the type scale from design-tokens.md — hero for screen titles, title for sections, body for content, label for secondary text
- **Spacing**: Use spacing tokens — spacing-md (16px) for standard gaps, spacing-lg (20px) for section separation, spacing-xl (28px) for major sections

**State variants:**
- Build each state variant as a separate sub-frame within the screen frame
- **Loading**: Skeleton placeholders matching the content layout — use gray-200 (#F6F6F6) for skeleton shapes
- **Success**: Full content with real-looking mock data
- **Empty**: Centered illustration placeholder + descriptive text + CTA
- **Error**: Error message with error-text color + retry button

**Conditional rendering:**
- For screens with user-state variations (from wireframe.md Section 7), create additional variant frames showing the different states (e.g., `S-01-screen-name/kyc-blocked`, `S-01-screen-name/kyc-completed`)

### Step 7: Build Navigation Flows

Connect screens according to the wireframe Navigation Flow (Section 4) and flow.svg:

1. Ensure all paths from flow.svg are represented — happy path, error paths, back navigation, deep links
2. Use descriptive annotations on connections where the navigation trigger isn't obvious
3. Verify decision points from flow.svg have corresponding branching in the design

### Step 8: Verify and Screenshot

Use pencil MCP tools to verify the design:

1. Call `snapshot_layout` to check the overall layout structure
2. Call `get_screenshot` for each major screen (success state) to verify visual output
3. Verify:
   - All wireframe screens are represented (compare against Screen Inventory table)
   - Design tokens are applied consistently (no arbitrary colors, fonts, or spacing)
   - Auto layout is working correctly (no overlapping or misaligned elements)
   - Touch targets meet minimum 44pt
   - Primary CTAs are in the thumb zone (bottom third)
   - State variants are complete per wireframe Section 5
4. Present screenshots to the user for confirmation

> "Design complete. Here are the screen previews. Please review and confirm, or flag any screens that need adjustment."

## Output

- **File**: `design.pen` in `requirements/REQ-NNN-slug/`
- **Frame naming**: `S-01-screen-name`, `S-02-screen-name` (matching wireframe Screen IDs)
- **State variants**: `S-01-screen-name/loading`, `S-01-screen-name/success`, etc.
- **Mobile viewport**: 390x844

## Constraints

- **Wireframe is source of truth** — wireframe.md defines the layout, content, and screens. Never invent screens not in the wireframe screen inventory.
- **Design tokens are mandatory** — all colors, fonts, spacing, and radii must come from `context/design-tokens.md`. No arbitrary values.
- **Auto layout required** — use auto layout on all frames and containers for proper responsive structure. Only use absolute positioning for intentional overlapping elements (e.g., floating buttons, badges on avatars).
- **Mobile-first principles**:
  - Thumb zone: primary CTAs in bottom third
  - Touch targets: minimum 44pt
  - Single column layouts
  - No hover states — design for tap interactions only
  - Progressive disclosure — don't overwhelm with information
- **Naming consistency** — frame names must match wireframe Screen IDs exactly (S-01, S-02...) for traceability between artifacts
- **Max operations per batch** — aim for maximum 25 operations per `batch_design` call. Split across multiple calls for complex screens.
