Generate pencil.dev design for requirement: $ARGUMENTS

Follow these steps exactly:

1. **Validate**: Confirm that `requirements/$ARGUMENTS/` exists and contains a completed `brainstorm.md`, `flow.svg`, and `wireframe.md`. If any are missing, tell the user which artifacts are needed and suggest running `/new-req` or the individual skill commands first.

2. **Read context**:
   - `context/design-tokens.md` — colors, typography, spacing, component patterns
   - `context/user-states.md` — conditional rendering states
   - `requirements/$ARGUMENTS/brainstorm.md` — edge cases, user state matrix
   - `requirements/$ARGUMENTS/flow.svg` — user journey, decision points
   - `requirements/$ARGUMENTS/wireframe.md` — screen inventory, ASCII layouts, navigation, states

3. **Create `design.pen`**: Follow `skills/design/SKILL.md` exactly — all 8 steps. Build mobile-first designs for all screens in the wireframe screen inventory. Apply design tokens for colors, typography, spacing, and component patterns. Create state variants (loading, success, empty, error) for each screen as defined in the wireframe. Build navigation flows between screens.

4. **Print summary**:
   - Screen count and state variant count
   - Design token usage notes (any tokens that weren't applicable)
   - Conditional rendering notes (screens with user-state variations)
   - Next steps: "Run `/review-artifacts $ARGUMENTS` to review the design alongside flow and prototype."
