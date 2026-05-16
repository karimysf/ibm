# RepoPilot Agent Context

## Project

RepoPilot is a local-first browser app for codebase onboarding, change-impact
planning, documentation/test-plan generation, and IBM Bob report preparation.

The runtime app is intentionally static:

- `index.html`
- `styles.css`
- `app.js`

There is no backend, no build step, and no external AI/API dependency in the
current product.

## Non-Goals For Bob Work

- Do not add demo repositories, sample repository loaders, or fake analysis
  paths.
- Do not change runtime app behavior unless the user explicitly asks.
- Do not introduce a backend or package manager unless requested.
- Do not claim direct embedded Bob SDK functionality. RepoPilot integrates with
  Bob through project modes, rules, commands, prompts, and exported reports.

## Bob-Side Assets

- `.bob/custom_modes.yaml` defines project modes.
- `.bob/rules-*` directories define mode-specific instructions.
- `.bob/commands/*.md` define reusable slash commands.
- `.bobignore` keeps generated, dependency, binary, and secret files out of Bob
  context.
- `BOB_PLAYBOOK.md` explains how to use RepoPilot with IBM Bob.

## Preferred Review Style

When reviewing RepoPilot, prioritize:

1. broken browser runtime behavior
2. incorrect repository analysis
3. stale Bob-side prompts or claims
4. missing verification steps
5. documentation gaps

Use concrete file paths and line-level evidence where possible.
