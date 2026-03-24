Create a new product requirement from this description: $ARGUMENTS

Follow these steps exactly:

1. **Assign REQ ID**: Read the `requirements/` directory, find the highest existing REQ number, and increment by 1. If no requirements exist, start at REQ-001. Format: REQ-NNN (zero-padded to 3 digits).

2. **Create slug**: Convert the description to a URL-friendly slug (lowercase, hyphens, no special chars, max 40 chars).

3. **Create directory**: `requirements/REQ-NNN-slug/` with these empty files:
   - `brief.md`
   - `brainstorm.md`
   - `flow.svg`
   - `wireframe.md`
   - `prd.md`
   - `status.md`
   - `review.md`

4. **Read context files** before writing anything:
   - `context/product-principles.md`
   - `context/user-states.md`
   - `feature-map/OVERVIEW.md`
   - `memory/decisions.md`

5. **Write `brief.md`**: Capture the user's input verbatim, then add a "Related Features" section listing any overlapping features found in the feature map.

6. **BRAINSTORM (HARD GATE)**: Follow `skills/brainstorm/SKILL.md` exactly. This is interactive — ask clarifying questions one at a time, walk through user state coverage, discover edge cases, propose approaches. Write the output to `brainstorm.md`. **Do not proceed until the user explicitly confirms the brainstorm.**

7. **FLOW DIAGRAM**: Follow `skills/svg-flowchart/SKILL.md` exactly. Create a flowchart of the user journey from the confirmed brainstorm — decision points, error branches, system steps. Write to `flow.svg`.

8. **WIREFRAME**: Follow `skills/wireframe/SKILL.md` exactly. Use the confirmed brainstorm and flow diagram as input. Write all 7 required sections to `wireframe.md`.

9. **Write `prd.md`**: Follow the `skills/prd-writer/SKILL.md` exactly. Reference `brainstorm.md` for problem statement, target users, scope, edge cases, and confirmed assumptions. Reference `flow.svg` for user journey and decision points. Reference `wireframe.md` screen IDs (S-01, S-02, etc.) in the User Flow section. Include all required sections. Use `[NEEDS MORE DETAIL]` markers for anything that needs clarification.

10. **Write `status.md`**: Set to:
   ```
   # Status: Draft
   Created: [today's date]
   Last updated: [today's date]
   ```

11. **Conflict detection**: If you found any conflicts with existing decisions or features in step 4 or during brainstorming, create a `conflicts.md` file in the requirement folder and flag each conflict with `⚠️ CONFLICT:` prefix in the PRD.

12. **Log session**: Append an entry to `memory/sessions.md` recording what was created.

13. **Print summary**: Output a summary showing:
    - REQ ID and title
    - Brainstorm approach chosen and key decisions
    - Wireframe screen count
    - Files created
    - Any conflicts detected
    - Any `[NEEDS MORE DETAIL]` markers that need attention
    - **Next steps**: "Run `/prototype REQ-NNN-slug` to generate the interactive prototype. Run `/analytics REQ-NNN-slug` to create the analytics plan."
