---
name: review-checklist
description: Structured PRD review with four scoring sections and product-specific checks
---

# Review Checklist Skill

## 1. Completeness

- [ ] Problem statement is clear and specific
- [ ] Goals are measurable with targets
- [ ] Non-goals are explicitly listed
- [ ] User flow covers happy path and key branches
- [ ] Technical design addresses architecture and dependencies
- [ ] Success metrics have measurement methods
- [ ] Open questions are documented (not silently skipped)
- [ ] Risks have mitigations identified

## 2. Edge Cases

- [ ] API failure handling defined
- [ ] Network connectivity loss behavior specified
- [ ] App close / background behavior addressed
- [ ] Empty states designed
- [ ] Loading states designed
- [ ] Regulatory edge cases considered (jurisdiction, limits)

## 3. Conflict Detection

- [ ] No contradictions with `memory/decisions.md`
- [ ] Does not silently modify behavior of shipped features
- [ ] Fee/FX handling aligns with existing patterns
- [ ] No overlap with in-progress requirements

## 4. Product-Specific

- [ ] Primary currency handling defined where applicable
- [ ] KYC gate behavior defined (what happens pre/post KYC)
- [ ] Mobile-first design (touch targets, viewport, gestures)
- [ ] Push notification triggers documented
- [ ] Offline / degraded network behavior specified

## Scoring

Each section receives a score:

| Score | Meaning |
|-------|---------|
| PASS | All items checked or N/A with justification |
| PARTIAL | Some items missing but no blockers |
| FAIL | Critical items missing, blocks approval |

## Verdict

- **APPROVED** — All sections PASS or PARTIAL with no blockers
- **NEEDS REVISION** — Any section is FAIL, or multiple PARTIAL with blockers

## Output Format (`review.md`)

```markdown
# PRD Review — REQ-NNN

## Verdict: [APPROVED / NEEDS REVISION]

## Section Scores

| Section | Score | Notes |
|---------|-------|-------|
| Completeness | | |
| Edge Cases | | |
| Conflict Detection | | |
| Product-Specific | | |

## Blocking Issues

- [list any FAIL items]

## Non-Blocking Issues

- [list PARTIAL items and suggestions]

## What's Good

- [positive callouts]

## Next Steps

- [concrete actions to resolve issues]
```
