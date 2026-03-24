# Feature Map

## Product Overview

<!-- Describe your product in 2-3 sentences: what it does, who it's for, and the core value proposition -->

[Your product name] is a [type of product] built for [target users]. It helps users [core value proposition].

**Core value loop:** [Action A] → [Action B] → [Action C] → [Action D]

**Primary user base:** [Describe your primary user segment]

---

## Status Legend

| Status | Meaning |
|--------|---------|
| Draft | Initial PRD written, not yet reviewed |
| InReview | PRD under review, feedback pending |
| Approved | PRD approved, ready for implementation |
| Building | Currently in development |
| Shipped | Live in production |

## Features

<!-- Add rows as you ship features or approve requirements -->

| Feature | Status | Scope | Details |
|---------|--------|-------|---------|
| [Feature name] | [Status] | [Brief scope description] | [Details](feature-slug.md) |

## Key Architectural Decisions

<!-- Document major technical and product decisions that constrain future work -->

| Decision | Rationale |
|----------|-----------|
| [Decision] | [Why this was chosen] |

## Known Constraints

<!-- List product, technical, and regulatory constraints -->

- [Constraint 1]
- [Constraint 2]

## Cross-Feature Dependencies

<!-- Map how features depend on each other -->

```
[Feature A]
  |-- gates --> [Feature B]
  |-- gates --> [Feature C]

[Feature B]
  |-- feeds data --> [Feature D]
```
