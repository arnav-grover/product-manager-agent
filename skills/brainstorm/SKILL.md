---
name: brainstorm
description: Hard-gate brainstorming skill — context-aware pre-filling, batched questions with options, user-state coverage, and edge case discovery before any artifacts are generated
---

# Brainstorm Skill

## Purpose

This is a **hard gate**. No other skill (wireframe, prd-writer, svg-flowchart, react-prototype, design) may be invoked until the brainstorm is completed and confirmed by the user.

## Prerequisites

- A requirement folder `requirements/REQ-NNN-slug/` must exist with at least a `brief.md`

## Process (10 Steps)

### Step 1: Gather Context

Read these files before asking any questions:

- `requirements/REQ-NNN-slug/brief.md` — the user's own description of the requirement
- `context/user-states.md` — all personas and state categories
- `context/product-principles.md` — guiding principles
- `feature-map/OVERVIEW.md` — current feature landscape
- `feature-map/{relevant-slug}.md` — detail file for any related existing feature
- `memory/decisions.md` — architectural constraints
- `requirements/` — scan for in-progress requirements that might interact

### Step 2: Initial Assessment

Evaluate silently (do not output yet):

- **Scope check** — is this a single feature or does it span multiple features?
- **Conflict scan** — does this contradict any existing decisions or overlap shipped features?
- **Feature fit** — how does this relate to the current feature map?

If conflicts are detected, note them for Step 9.

### Step 3: Auto-Fill from Context

Before asking any questions, attempt to pre-fill answers to all 9 clarifying questions by extracting information from the files read in Step 1:

| Source | What it can answer |
|--------|--------------------|
| `brief.md` | Target persona, core problem, priority signals, currency hints |
| `feature-map/OVERVIEW.md` and detail files | Feature fit, dependencies, existing scope |
| `memory/decisions.md` | Regulatory, KYC tier, architecture constraints |
| `context/product-principles.md` | Success criteria defaults (north star metric, leading indicators) |
| `context/user-states.md` | Persona defaults, connectivity expectations |

**Present ALL 9 questions at once** with pre-filled answers or `[NEEDS INPUT]`:

```markdown
Based on existing context, here are pre-filled answers. Confirm, adjust, or fill in blanks:

1. **Target user persona**: India-Origin (Primary), RSU-Heavy Portfolio
   _Source: brief.md mentions "Indian employees" + "RSU diversification"_
   -> Confirm? [Y / adjust]

2. **Core problem**: [NEEDS INPUT] — brief.md describes the feature but not the pain point
   -> Your answer:

3. **Success criteria**: First-transaction conversion rate increase
   _Source: product-principles.md leading indicators_
   -> Confirm? [Y / adjust]

4. **KYC tier dependency**: Requires KYC completed (V2 for India, V1 for others)
   _Source: decisions.md — "KYC gates all transactional features"_
   -> Confirm? [Y / adjust]

5. **Regulatory constraints**: [NEEDS INPUT]
   -> Your answer:

6. **Currency scope**: USD-INR primary corridor
   _Source: product-principles.md — India-first, brief.md context_
   -> Confirm? [Y / adjust]

7. **Failure handling**: [NEEDS INPUT]
   -> Your answer:

8. **Priority**: [NEEDS INPUT]
   -> 1. P0 — critical, blocks revenue
      2. P1 — important, next sprint (recommended)
      3. P2 — nice-to-have, backlog

9. **Connectivity**: Must degrade gracefully offline (read-only cached data)
   _Source: user-states.md connectivity states + product-principles.md mobile-first_
   -> Confirm? [Y / adjust]
```

**Rules:**
- Present everything in one pass for user review
- Cite the source file for each pre-filled answer
- Never silently assume — always show what was inferred and from where
- For `[NEEDS INPUT]` items, provide numbered options with a `(recommended)` default where possible

### Step 4: Remaining Questions with Options

After the user responds to Step 3, collect any items that were marked `[NEEDS INPUT]` and not yet answered, plus any items the user flagged for adjustment.

Present remaining questions in **batched groups** with **numbered choices (1-4)** and a recommended default:

- **Batch A** (What & Why): Target users + Core problem + Success criteria
- **Batch B** (Compliance envelope): KYC tier + Regulatory constraints + Currency scope
- **Batch C** (Operational): Failure handling + Priority + Connectivity

```markdown
### Batch C: Operational Parameters

**Q7. Failure handling:**
  1. Show inline error + retry button (recommended)
  2. Redirect to support/help center
  3. Silent retry with timeout fallback
  4. Other: [describe]

**Q8. Priority:**
  1. P0 — critical, blocks revenue
  2. P1 — important, next sprint (recommended)
  3. P2 — nice-to-have, backlog
```

**Rules:**
- Only present batches that contain unanswered questions
- If a batch has only 1 question remaining, fold it into the nearest adjacent batch
- Each question offers 3-4 numbered choices with `(recommended)` marked
- User picks numbers or types a custom override
- Follow-ups only for genuinely ambiguous answers — do not start a new round of one-at-a-time questions
- If ALL questions were answered in Step 3, skip this step entirely

### Step 5: User State Coverage Check

Walk through **each relevant state category** from `context/user-states.md`:

Present a behavior matrix table:

```markdown
| State Category | State | Behavior for This Feature |
|---------------|-------|--------------------------|
| KYC Status | not-started | [blocked / degraded / full access] |
| KYC Status | completed | [blocked / degraded / full access] |
| Account Status | suspended | [blocked / degraded / full access] |
| ... | ... | ... |
```

- Pre-fill with your best recommendation
- Ask the user to confirm or adjust
- Only include state categories that are relevant to this feature

### Step 6: Edge Case Discovery

Identify edge cases in three categories:

**Technical:**
- API failure mid-flow
- Network loss during transaction
- Concurrent actions (e.g., two tabs, two devices)
- Data validation failures
- Rate limiting

**Product:**
- Empty states (no data yet)
- Loading states
- Maximum usage scenarios
- Feature interaction conflicts
- First-time vs returning user experience

**Regulatory:**
- Jurisdiction-specific behavior
- Transaction limits
- Compliance holds
- Sanctions screening

For each edge case:
- Describe the scenario
- Propose a recommended behavior
- Ask user to confirm or adjust

### Step 7: Propose 2-3 Approaches

Present 2-3 implementation approaches with:

| Approach | Description | Complexity | Dependencies | Risk |
|----------|-------------|-----------|--------------|------|
| A (Recommended) | ... | Low/Med/High | ... | ... |
| B | ... | Low/Med/High | ... | ... |
| C (if applicable) | ... | Low/Med/High | ... | ... |

Lead with your recommendation and explain why. Let the user choose.

### Step 8: Confirm Feature Fit

Show how this feature interacts with the existing feature map:

- **Shared components** — what existing UI or backend components will this use?
- **New dependencies** — what new systems or services does this require?
- **Affected features** — which existing features will this change or interact with?

Get user confirmation.

### Step 9: Write `brainstorm.md`

Write the comprehensive brainstorm document to `requirements/REQ-NNN-slug/brainstorm.md` with these sections:

```markdown
# Brainstorm — REQ-NNN: [Title]

## Problem Statement
[What we're solving and why now]

## Target Users
[Which personas, with rationale]

## Chosen Approach
[The selected approach from Step 7, with rationale]

## Alternatives Considered
[Other approaches and why they were not chosen]

## User State Behavior Matrix
[Full matrix from Step 5]

## Edge Cases & Decisions
[Each edge case with the confirmed behavior]

## Confirmed Assumptions
[Every assumption that was explicitly confirmed by the user]

## Feature Interactions
[From Step 8 — shared components, new dependencies, affected features]

## Conflicts Detected
[Any conflicts found, or "None detected"]

## Scope
### In Scope
- [item]

### Out of Scope
- [item]

## Open Questions
[Anything still unresolved — carry these to the PRD]
```

### Step 10: User Confirms

Present the completed `brainstorm.md` summary and ask the user to confirm:

> "Brainstorm complete. Please review and confirm so I can proceed to the next phase (wireframe)."

**Do not proceed to any other skill until the user explicitly confirms.**

## Output

- File: `brainstorm.md` in `requirements/REQ-NNN-slug/`
- Must be written before wireframe, PRD, flowchart, or prototype skills are invoked

## Hard Gate Enforcement

If another skill is requested before brainstorm is confirmed:
- Remind the user that brainstorming must be completed first
- Offer to start or resume the brainstorm
