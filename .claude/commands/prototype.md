Generate interactive prototype for requirement: $ARGUMENTS

Follow these steps exactly:

1. **Validate**: Confirm that `requirements/$ARGUMENTS/` exists and contains a completed `brainstorm.md`, `flow.svg`, and `wireframe.md`. If any are missing, tell the user: "Run `/new-req` first to create the requirement (brainstorm, flow diagram, and wireframe), then run `/prototype $ARGUMENTS`."

2. **Read context**:
   - `context/design-tokens.md`
   - `context/tech-stack.md`
   - `requirements/$ARGUMENTS/brainstorm.md`
   - `requirements/$ARGUMENTS/flow.svg`
   - `requirements/$ARGUMENTS/wireframe.md`

3. **Write `prototype.jsx`**: Follow `skills/react-prototype/SKILL.md` exactly. Build a mobile-first prototype of the core UI. Reference `wireframe.md` screen inventory for screen structure, `flow.svg` for navigation between screens, and `brainstorm.md` for edge cases and user state behaviors. Include all four states (Loading, Error, Success, Empty) with the debug toggle bar.

4. **Print summary**: Output the prototype screen count and any notes about design token usage.
