Review the artifacts (flow diagram, prototype, and design) for requirement: $ARGUMENTS

Follow these steps exactly:

0. **Check prerequisites**:
   - Verify `requirements/$ARGUMENTS/flow.svg` exists. If missing, tell the user: "Run `/new-req` first to create the requirement (including flow diagram), or regenerate the flow diagram, then re-run this review."
   - Verify `requirements/$ARGUMENTS/prototype.jsx` exists. If missing, tell the user: "Run `/prototype $ARGUMENTS` first to generate the prototype, then re-run this review."
   - Check if `requirements/$ARGUMENTS/design.pen` exists. This is **optional** — if missing, skip the design review and note it in the output.

1. **Read these files**:
   - `requirements/$ARGUMENTS/flow.svg`
   - `requirements/$ARGUMENTS/prototype.jsx`
   - `requirements/$ARGUMENTS/prd.md`
   - `requirements/$ARGUMENTS/wireframe.md`
   - `skills/svg-flowchart/SKILL.md`
   - `skills/react-prototype/SKILL.md`
   - If design.pen exists: `skills/design/SKILL.md`

2. **Check flow.svg** against the SVG flowchart skill and PRD:
   - Does the flow match the user flow described in the PRD?
   - Are decision branches labeled with Yes/No on arrows?
   - Are error/failure paths shown?
   - Are correct shape meanings used (rounded rect = user, rect = system, diamond = decision)?
   - Are colors from the design tokens / SVG palette applied?
   - Is the viewBox size appropriate for the diagram complexity?
   - Is the arrow marker `<defs>` block present?

3. **Check prototype.jsx** against the React prototype skill and PRD:
   - Are all four states implemented (Loading, Error, Success, Empty)?
   - Is the root component named `App`?
   - Are design tokens used as CSS custom properties?
   - Is the layout mobile-first (max-width 400px)?
   - Is mock data defined in a `MOCK_DATA` constant?
   - Is the file under 200 lines?
   - Does the prototype reflect the PRD's core user flow?

4. **Check design.pen** (if exists) against the design skill and wireframe:
   - Do frame names match wireframe screen IDs (S-01, S-02, etc.)?
   - Are design tokens from `context/design-tokens.md` applied consistently (colors, typography, spacing)?
   - Are state variants present for each screen as defined in wireframe Section 5?
   - Is the viewport 390x844?
   - Do navigation flows match flow.svg and wireframe Section 4?
   - Are touch targets minimum 44pt?
   - Are primary CTAs in the thumb zone (bottom third)?
   - Use `get_screenshot` on key screens to visually verify

5. **Write `requirements/$ARGUMENTS/artifacts-review.md`** with:
   - **Flow Diagram Verdict**: PASS / NEEDS REVISION
   - Flow issues and suggestions
   - **Prototype Verdict**: PASS / NEEDS REVISION
   - Prototype issues and suggestions
   - **Design Verdict**: PASS / NEEDS REVISION / NOT PRESENT
   - Design issues and suggestions (if applicable)
   - Overall recommendations

6. **Print summary**: Output all verdicts and any critical issues.
