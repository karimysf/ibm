# RepoPilot Global Bob Rules

These rules apply to all Bob work in this repository.

## Scope

- Treat RepoPilot as a static browser application unless the user asks for a
  runtime architecture change.
- Do not add fake repositories, mock loaders, or sample analysis paths.
- Do not change `index.html`, `styles.css`, or `app.js` when the task is only
  about Bob-side assets.
- Keep Bob-side improvements inside `.bob/`, `AGENTS.md`, `BOB_PLAYBOOK.md`,
  `USER_GUIDE.md`, or other documentation unless explicitly instructed.

## Evidence Standard

- Prefer file paths, symbols, commands, and report sections over generic
  statements.
- Call out uncertainty explicitly.
- Do not invent test results. If tests were not run, say so.
- Do not claim direct embedded IBM Bob SDK integration.

## Output Standard

For reviews and plans, use this shape unless the user asks otherwise:

1. Findings or key answer
2. Evidence
3. Recommended next steps
4. Verification commands
5. Bob follow-up prompt
