Generate wireframe for requirement: $ARGUMENTS

Follow these steps exactly:

1. **Validate**: Check that `requirements/$ARGUMENTS/` exists. If not, list available requirement folders and ask the user to specify.

2. **Check prerequisite**: Verify that `requirements/$ARGUMENTS/brainstorm.md` exists and is complete. If not, inform the user that brainstorming must be completed first and offer to run `/brainstorm $ARGUMENTS`.

3. **Read context**: Read `requirements/$ARGUMENTS/brainstorm.md` and `context/user-states.md`.

4. **Follow skill**: Execute `skills/wireframe/SKILL.md` exactly — all 7 required sections.

5. **Write output**: Save the completed wireframe to `requirements/$ARGUMENTS/wireframe.md`.
