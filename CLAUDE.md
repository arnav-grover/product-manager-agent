# AI Product Workspace

## Session Start Protocol

At the beginning of every session, read these files to establish context:

1. `context/product-principles.md` — guiding principles
2. `context/user-states.md` — user personas and state definitions
3. `feature-map/OVERVIEW.md` — current feature landscape
4. `memory/decisions.md` — architectural constraints
5. `memory/sessions.md` — last 3 entries for recent context

## Session End Protocol

Before ending any session:

1. **Append to `memory/sessions.md`** — date, what was produced, decisions made, outcome
2. **If decisions were made** → append to `memory/decisions.md` using the entry template
3. **If reusable patterns were found** → append to `memory/patterns.md`
4. **If an approved REQ is pending** → remind the user to run `/update-feature-map`

## Skill Lookup

Before performing any task, check `skills/` for a matching skill file:

- Brainstorming → `skills/brainstorm/SKILL.md`
- Wireframing → `skills/wireframe/SKILL.md`
- PRD writing → `skills/prd-writer/SKILL.md`
- Analytics planning → `skills/analytics/SKILL.md`
- Flowchart creation → `skills/svg-flowchart/SKILL.md`
- React prototype → `skills/react-prototype/SKILL.md`
- Pencil.dev design → `skills/design/SKILL.md`
- PRD review → `skills/review-checklist/SKILL.md`

Always follow the skill file exactly when one applies.

## REQ ID Assignment

- Format: `REQ-NNN` (zero-padded to 3 digits)
- Sequential integers, never reuse
- To assign: read `requirements/` directory, find highest number, increment by 1
- If no requirements exist, start at `REQ-001`

## Conflict Detection Protocol

When writing or reviewing PRDs:

1. Check `memory/decisions.md` for contradicting past decisions
2. Check `feature-map/OVERVIEW.md` for overlapping features
3. Check `requirements/` for in-progress requirements that might conflict
4. If conflicts found:
   - Write a `conflicts.md` in the requirement folder
   - Surface with `CONFLICT:` prefix in the PRD
   - **Never silently resolve conflicts** — always flag them

## Status State Machine

```
Draft → InReview → Approved → Building → Shipped
              ↓
        NEEDS REVISION → Draft (loop back)
```

Status is tracked in `requirements/REQ-NNN-slug/status.md`.

## Artifact Generation Rules

- **Brainstorms**: Follow `skills/brainstorm/SKILL.md` — hard gate, context-aware pre-filling, batched questions with options, user-state coverage
- **Wireframes**: Follow `skills/wireframe/SKILL.md` — screen inventory, ASCII layouts, all navigation paths
- **PRDs**: Follow `skills/prd-writer/SKILL.md` — all required sections, `[NEEDS MORE DETAIL]` markers
- **Analytics plans**: Follow `skills/analytics/SKILL.md` — metrics mapping, event definitions, funnels, dashboard sketch
- **SVG flowcharts**: Follow `skills/svg-flowchart/SKILL.md` — dark theme, semantic shapes, max 12 nodes (generated during `/new-req`)
- **JSX prototypes**: Follow `skills/react-prototype/SKILL.md` — single file, 4 states, mobile-first, under 200 lines (via `/prototype`)
- **Designs**: Follow `skills/design/SKILL.md` — pencil.dev .pen file, design tokens applied, screen states, mobile viewport 390x844 (via `/design`)

## File Organization

```
product-manager/
├── context/           — Design tokens, tech stack, product principles
├── feature-map/       — Feature overview and per-feature details
├── requirements/      — REQ-NNN-slug folders (brainstorm, wireframe, design, PRD, flow, prototype, status, review)
├── memory/            — Decisions, patterns, session log (append-only)
├── skills/            — Skill definitions (how to do things)
├── .claude/commands/  — Slash commands (new-req, brainstorm, wireframe, design, review-prd, review-artifacts, analytics, prototype, update-feature-map)
├── server/            — Express API + WebSocket server
└── canvas/            — Vite + React UI for browsing artifacts
```

## Feature Map Conventions

The feature map has two levels:
1. **`feature-map/OVERVIEW.md`** — Master index with product overview, feature table (with Details links), architectural decisions, constraints, and dependency graph
2. **`feature-map/{feature-slug}.md`** — Per-feature detail files with screens, flows, states, edge cases, and integrations

### When updating the feature map:
- **New feature (from approved REQ):** Add a row to the OVERVIEW table + create a new `{feature-slug}.md` file with Details link
- **Existing feature update (from approved REQ):** Update the existing row in OVERVIEW + update the corresponding `{feature-slug}.md` with new screens, flows, or changes
- **Never delete shipped features** — mark them as deprecated if replaced
- **Feature slug naming:** lowercase, hyphenated (e.g., `wallet-funding.md`, `rsu-insights.md`)
- **Detail level:** Enough for a PM agent to write PRDs and prototypes — screens, user flows, data displayed, actions, edge cases, integrations. Not implementation details.
- **When writing PRDs:** Always read the relevant `feature-map/{feature-slug}.md` to understand what already exists before proposing new features or changes

## Slash Commands

- `/new-req [description]` — Create requirement through PRD (brainstorm → flow → wireframe → PRD)
- `/brainstorm [REQ-ID]` — Run brainstorming for a requirement
- `/wireframe [REQ-ID]` — Generate wireframe for a requirement
- `/design [REQ-ID]` — Generate pencil.dev design from wireframe
- `/review-prd [REQ-ID]` — Review a PRD against the checklist
- `/prototype [REQ-ID]` — Generate interactive prototype for a requirement
- `/analytics [REQ-ID]` — Create analytics instrumentation plan for a requirement
- `/review-artifacts [REQ-ID]` — Review flow diagram and prototype
- `/update-feature-map [REQ-ID]` — Promote approved REQ to feature map
