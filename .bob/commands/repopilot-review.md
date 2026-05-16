---
description: Review code using RepoPilot architecture, hotspot, and impact context.
argument-hint: <optional-file-branch-or-report>
---

# RepoPilot Review

Use this command for a Bob code review grounded in RepoPilot output.

## Task

Review the repository or selected files using RepoPilot's exported architecture,
hotspots, impact report, and generated test plan as context.

## Required Output

Lead with findings ordered by severity.

For each finding include:

- severity
- file path
- evidence
- why it matters
- concrete fix
- test coverage needed

If there are no findings, say that clearly and list residual risks or test gaps.
