Create an analytics instrumentation plan for requirement: $ARGUMENTS

Follow these steps exactly:

1. **Validate**: Confirm that `requirements/$ARGUMENTS/` exists and contains a completed `prd.md` with a Success Metrics section. If not, tell the user: "Run `/new-req` first to create the requirement through PRD, then run `/analytics $ARGUMENTS`."

2. **Read context**:
   - `context/amplitude-events.md`
   - `requirements/$ARGUMENTS/prd.md`
   - `requirements/$ARGUMENTS/brainstorm.md`

3. **Follow `skills/analytics/SKILL.md` exactly.** Walk through all 8 steps: map metrics to measurements, define events needed, create new event definitions, identify user/group property additions, list database requirements, define funnels, and sketch the dashboard.

4. **Write `requirements/$ARGUMENTS/analytics-plan.md`** with all sections from the skill.

5. **Print summary**: Output the number of existing events reused, new events proposed, funnels defined, and any `[NEEDS MORE DETAIL]` markers.
