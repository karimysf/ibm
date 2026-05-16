# RepoPilot IBM Bob Playbook

This playbook explains how to use IBM Bob with RepoPilot without changing the
runtime app. RepoPilot's Bob integration is based on project modes, rules,
slash commands, ignored context, and exported markdown reports.

## Bob Assets In This Repository

| Path | Purpose |
| --- | --- |
| `.bob/custom_modes.yaml` | Project modes for audit, impact planning, test strategy, and submission writing. |
| `.bob/rules/` | Global RepoPilot rules that apply across Bob work. |
| `.bob/rules-repopilot-auditor/` | Rules for repository onboarding and architecture review. |
| `.bob/rules-repopilot-impact-planner/` | Rules for change-impact planning. |
| `.bob/rules-repopilot-test-strategist/` | Rules for test-plan work. |
| `.bob/rules-repopilot-submission-writer/` | Rules for hackathon submission material. |
| `.bob/commands/` | Reusable Bob slash-command prompts. |
| `.bobignore` | Keeps generated, dependency, binary, and secret files out of Bob context. |
| `AGENTS.md` | Persistent project context for Bob and other coding agents. |

## Recommended Bob Workflow

1. Open this repository in IBM Bob.
2. Let Bob read `AGENTS.md`, `.bob/custom_modes.yaml`, and this playbook.
3. Use RepoPilot in the browser to load a target repository folder.
4. Export the RepoPilot report from the **IBM Bob Report** tab.
5. Paste or attach the exported report in Bob.
6. Pick the project mode that matches the task.
7. Run the relevant `.bob/commands/*.md` prompt.
8. Save Bob's final output as hackathon evidence.

## Project Modes

### RepoPilot Auditor

Use for:

- architecture review
- first-read onboarding
- finding entrypoints
- identifying risky areas
- checking whether RepoPilot's static analysis missed important context

Best command:

```text
/repopilot-onboard
```

### RepoPilot Impact Planner

Use for:

- feature planning
- bug-fix planning
- migration planning
- refactor planning
- converting a RepoPilot impact report into implementation steps

Best command:

```text
/repopilot-impact
```

### RepoPilot Test Strategist

Use for:

- test coverage review
- generating a test plan
- prioritizing tests for risky areas
- validating detected test commands

Best command:

```text
/repopilot-tests
```

### RepoPilot Submission Writer

Use for:

- final hackathon write-up
- activity report
- demo script
- README polish
- judging narrative

Best command:

```text
/repopilot-submission
```

## Evidence Rules

When using Bob with RepoPilot, keep evidence attached to claims:

- For architecture claims, cite files and symbols.
- For setup claims, cite manifests and scripts.
- For route claims, cite route files and line references when available.
- For test claims, cite existing test files and commands.
- For business-value claims, connect the claim to the actual RepoPilot workflow.

## Submission Checklist

- RepoPilot app loads locally.
- A real repository was selected, not a sample repository.
- Overview tab shows detected repository signals.
- At least one codebase question was asked.
- One change-impact report was generated.
- One README or test-plan artifact was generated.
- IBM Bob report was exported.
- Bob reviewed the exported report using a RepoPilot mode.
- Final submission includes both product value and Bob usage evidence.

## Avoid

- Do not say RepoPilot embeds Bob directly.
- Do not claim runtime AI features that are not implemented.
- Do not invent benchmark numbers.
- Do not include secrets, `.env` values, or private repository content in a
  public submission.
