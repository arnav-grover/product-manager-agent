Update the feature map with approved requirement: $ARGUMENTS

Follow these steps exactly:

1. **Read `requirements/$ARGUMENTS/review.md`** — check the verdict.
   - If the verdict is **not APPROVED**, refuse to proceed and print: "Cannot update feature map: REQ $ARGUMENTS has not been approved. Current verdict: [verdict]. Run /review-prd first."

2. **Read these files**:
   - `requirements/$ARGUMENTS/prd.md`
   - `requirements/$ARGUMENTS/brief.md`
   - `feature-map/OVERVIEW.md`

3. **Update `feature-map/OVERVIEW.md`**:
   - Add or update a row in the Features table with: Feature name, Status (Approved), Owner (from PRD or "Unassigned"), Requirements link (REQ-NNN)
   - If the PRD contains architectural decisions, add them to the Key Architectural Decisions section
   - If there are cross-feature dependencies, add them to the Cross-Feature Dependencies section

4. **Create or update per-feature file** (follow Feature Map Conventions in CLAUDE.md):
   - If new feature: create `feature-map/{feature-slug}.md` with: overview, screens, user flows, data displayed, actions, edge cases, integrations. Add Details link in OVERVIEW table.
   - If updating existing feature: update the corresponding `feature-map/{feature-slug}.md` with new screens, flows, or changes from the REQ

5. **Append key decisions** to `memory/decisions.md` using the entry template. Include:
   - Date
   - Context (REQ ID)
   - Decision made
   - Rationale
   - Constraint for future work

6. **Append to `memory/sessions.md`** recording the feature map update.

7. **Update `requirements/$ARGUMENTS/status.md`** to:
   ```
   # Status: Approved
   Created: [preserve original date]
   Last updated: [today's date]
   ```

8. **Print summary**: Output what was updated in the feature map and any decisions logged.
