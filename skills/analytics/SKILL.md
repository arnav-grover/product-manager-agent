---
name: analytics
description: Create an analytics instrumentation plan mapping PRD success metrics to Amplitude events, funnels, and dashboards
---

# Analytics Planning Skill

## Prerequisites

- A completed `prd.md` must exist in `requirements/REQ-NNN-slug/` with a Success Metrics section
- `brainstorm.md` should exist (used for user states and edge cases)

## Process

### Step 1: Read Context

Read these files before generating the plan:

- `context/amplitude-events.md` — existing event taxonomy and naming conventions
- `requirements/REQ-NNN-slug/prd.md` — success metrics, user flow, product constraints
- `requirements/REQ-NNN-slug/brainstorm.md` — user states, edge cases, confirmed assumptions

### Step 2: Map Metrics to Measurements

For each success metric in the PRD, define:

| Metric | Formula | Numerator | Denominator | Time Window |
|--------|---------|-----------|-------------|-------------|
| e.g., Conversion rate | completions / starts | transfer_completed count | transfer_initiated count | 7-day rolling |

### Step 3: Define Events Needed

For each measurement from Step 2, list the required events:

1. Check against existing event catalog in `amplitude-events.md`
2. Reuse existing events where possible — note which are already instrumented
3. Flag new events that need to be created

### Step 4: New Event Definitions

For each new event, define:

```markdown
### [Event Name]

- **Category**: [from taxonomy categories]
- **Trigger**: [exact user action or system event that fires this]
- **Properties**:

| Property | Type | Description | Required |
|----------|------|-------------|----------|
| ... | ... | ... | yes/no |

- **Sample Payload**:
```json
{
  "event_type": "event_name",
  "event_properties": { ... }
}
```
```

Follow the naming conventions from `amplitude-events.md`.

### Step 5: User/Group Property Additions

List any new user properties or group properties needed:

| Property | Type | Description | Source | Reason |
|----------|------|-------------|--------|--------|
| ... | ... | ... | set once / updated | Why this metric needs it |

### Step 6: Database Requirements

List any new data that needs to be stored to support metric calculation:

- New fields on existing tables/collections
- New tables/aggregations needed
- Data retention requirements

This is **not** schema design — just what data needs to exist. Engineers own the implementation.

### Step 7: Funnel Definitions

If success metrics involve conversion, define funnel steps as ordered event sequences:

```markdown
### [Funnel Name]

1. `event_a` — [description]
2. `event_b` — [description]
3. `event_c` — [description]

- **Conversion window**: [e.g., 24 hours]
- **Target conversion rate**: [from PRD success metrics]
```

### Step 8: Dashboard Sketch

Define which charts/metrics belong on a monitoring dashboard:

| Chart | Type | Metric | Grouping | Time Range |
|-------|------|--------|----------|------------|
| e.g., Daily active users | Line | unique users firing feature_viewed | daily | 30 days |

## Output

- Filename: `analytics-plan.md` in `requirements/REQ-NNN-slug/`
- Include all sections from Steps 2-8
- Reference existing events by name, new events with `[NEW]` prefix
- Use `[NEEDS MORE DETAIL]` markers for anything requiring product or engineering input
