Run brainstorming for requirement: $ARGUMENTS

Follow these steps exactly:

1. **Validate**: Check that `requirements/$ARGUMENTS/` exists. If not, list available requirement folders and ask the user to specify.

2. **Read existing context**: Read `requirements/$ARGUMENTS/brief.md` and check if `requirements/$ARGUMENTS/brainstorm.md` already exists (resume if partial).

3. **Follow skill**: Execute `skills/brainstorm/SKILL.md` exactly — all 9 steps, one clarifying question at a time, hard gate enforcement.

4. **Write output**: Save the completed brainstorm to `requirements/$ARGUMENTS/brainstorm.md`.

5. **Confirm**: Ask the user to confirm the brainstorm before any other artifacts are generated.
