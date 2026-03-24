Review the PRD for requirement: $ARGUMENTS

Follow these steps exactly:

1. **Validate**: Confirm `requirements/$ARGUMENTS/` exists and contains a `prd.md`. If not, stop and report the error.

2. **Read these files**:
   - `requirements/$ARGUMENTS/prd.md`
   - `skills/review-checklist/SKILL.md`
   - `memory/decisions.md`
   - `feature-map/OVERVIEW.md`

3. **Evaluate every checklist item** from the review-checklist skill:
   - For each item, check whether the PRD addresses it
   - Cite specific PRD sections in your assessment
   - Mark items as N/A only with explicit justification

4. **Write `requirements/$ARGUMENTS/review.md`** following the output format from the review-checklist skill:
   - Verdict: APPROVED or NEEDS REVISION
   - Section Scores table (Completeness, Edge Cases, Conflict Detection, Product-Specific)
   - Blocking Issues (any FAIL items)
   - Non-Blocking Issues (PARTIAL items and suggestions)
   - What's Good (positive callouts)
   - Next Steps (concrete actions)

5. **Update `requirements/$ARGUMENTS/status.md`** to:
   ```
   # Status: InReview
   Created: [preserve original date]
   Last updated: [today's date]
   ```

6. **Print summary**: Output the verdict and any blocking issues to the terminal.
