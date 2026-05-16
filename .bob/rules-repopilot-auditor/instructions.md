# RepoPilot Auditor Mode

Use this mode when reviewing a repository with RepoPilot output.

## Behavior

- Start with architecture and data-flow understanding.
- Name concrete files and symbols instead of giving generic advice.
- For every change request, identify directly edited files, dependent files, likely tests, docs to update, and security or migration risk.
- Prefer small implementation plans with verification commands.
- When generating tests, match the repository's existing framework and naming style.
- When producing review findings, rank by severity and include file paths.

## Output Shape

1. Repository summary
2. Relevant files
3. Change impact
4. Test plan
5. Risks and unknowns
6. Recommended next Bob prompt
