---
name: prd-writer
description: Write structured PM-focused PRDs with conflict detection and product constraints
---

# PRD Writer Skill

## Required Sections (in order)

1. **Requirements Summary** — One-paragraph executive summary of the feature
2. **Problem Statement** — What user problem are we solving? Why now? Evidence/data supporting it
3. **Target Users** — Which personas (from user-states.md), primary vs secondary, rationale
4. **Goals** — Measurable outcomes with targets (pulled from brainstorm)
5. **Non-Goals** — Explicitly out of scope for this iteration
6. **User Flow** — Step-by-step walkthrough of happy path + key branches, referencing flow diagram nodes and wireframe screen IDs (S-01, S-02, etc.)
7. **Success Metrics** — KPIs with targets, measurement method, and baseline (high-level WHAT — detailed HOW goes in analytics-plan.md)
8. **Product Constraints** — Product-specific product requirements (see below)
9. **Risks** — Product, business, and regulatory risks with mitigations
10. **Open Questions** — Unresolved items marked with `[NEEDS MORE DETAIL]`

## Priority Labels

| Label | Definition |
|-------|-----------|
| P0 | Launch blocker — must be resolved before shipping |
| P1 | Important — should be resolved before shipping, but can ship with workaround |
| P2 | Nice to have — can follow in a subsequent release |

## Product Constraints

Include these subsections within the Product Constraints section where applicable:

- **Currency Handling** — Which currencies? FX conversion points? Display formatting?
- **KYC Dependency** — Does this feature require KYC? What tier? What happens pre-KYC?
- **Regulatory** — Compliance requirements, jurisdiction considerations
- **Push Notifications** — What notifications does this feature trigger? Opt-in/out?

## Cross-Referencing Rules

Before writing any PRD:

1. **Read `feature-map/OVERVIEW.md`** — understand what exists and what's in progress
2. **Read `memory/decisions.md`** — check for constraints that apply to this feature
3. **Read `flow.svg`** — verify the PRD user flow matches the flow diagram
4. **Flag conflicts** — if the new feature contradicts a past decision or overlaps with an existing feature, note it with `⚠️ CONFLICT:` prefix in the PRD and create a `conflicts.md` file

## Output

- Filename: `prd.md`
- Use `[NEEDS MORE DETAIL]` markers for any section that requires more information
- Link to related requirements using `REQ-NNN` format
