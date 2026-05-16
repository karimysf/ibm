# RepoPilot

RepoPilot is a browser-only first version for the IBM Bob hackathon. It helps a developer onboard into an existing codebase, ask repository questions, plan change impact, generate documentation and test plans, and export an IBM Bob submission packet.

## Run

Open `index.html` in a browser. No build step is required.

For the best folder-upload experience, use Chrome, Edge, or another browser that supports `webkitdirectory` file inputs.

For complete usage instructions, see `USER_GUIDE.md`.

For IBM Bob workflows, modes, commands, and submission usage, see `BOB_PLAYBOOK.md`.

For optional watsonx.ai Prompt Lab usage, see `WATSONX_PLAYBOOK.md`.

## Product Scope

- Local repository folder ingestion.
- Architecture map generated from manifests, entrypoints, imports, routes, docs, tests, and config files.
- Local code Q&A with matching files, symbols, and line-level evidence snippets.
- Change impact report with inbound/outbound imports, API routes, environment variables, tests, docs, and risk level.
- README onboarding, test plan, and IBM Bob review prompt generation based on detected repository signals.
- IBM Bob report export for hackathon evidence.

## IBM Bob Workflow

The app does not embed Bob directly because the public docs describe Bob as an IDE/Shell workflow rather than a browser SDK. RepoPilot instead exports Bob-ready prompts and includes a repeatable custom mode under `.bob/`.

Use Bob in the IDE to:

1. Open this repository.
2. Select the `RepoPilot Auditor` project mode.
3. Load the generated RepoPilot report.
4. Run the generated prompts against the target repository.
5. Save the Bob output as the final hackathon activity report.
