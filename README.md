# RepoPilot

RepoPilot is a local-first browser app that helps developers understand an existing codebase, plan changes, generate test/documentation strategies, and package high-signal context for IBM Bob.

## Short Summary

RepoPilot turns a real repository into an architecture map, codebase Q&A context, change-impact report, test strategy, and IBM Bob-ready review packet. It is designed to reduce the time developers spend manually exploring unfamiliar code before they can make safe, well-tested changes.

## Problem

Developers joining a new codebase or preparing a risky change often need to answer the same questions before they can move:

- Where are the main entrypoints?
- What framework and runtime patterns does the project use?
- Which files are likely affected by this change?
- Which API routes, environment variables, and tests are in scope?
- What should IBM Bob inspect first?

Manual exploration is slow, easy to repeat, and often produces stale documentation. Generic chat prompts also waste Bobcoins when they lack focused repository context.

## Solution

RepoPilot performs local static analysis in the browser and generates practical development artifacts:

- architecture snapshots from manifests, entrypoints, imports, routes, docs, tests, and config files
- codebase Q&A answers with matching files, symbols, and line-level evidence snippets
- change-impact reports with inbound/outbound dependency evidence, route scope, environment variables, tests, docs, and risk level
- README onboarding drafts, test plans, and IBM Bob review prompts
- exportable IBM Bob submission packets

RepoPilot does not replace IBM Bob. It prepares compact, evidence-backed context so Bob can validate architecture, plan changes, review risks, and produce stronger implementation/test guidance.

## How To Run

Open `index.html` in Chrome or Edge.

No backend, build step, API key, or install command is required for RepoPilot itself.

Recommended workflow:

1. Open `index.html`.
2. Click **Select repository folder**.
3. Choose a real repository folder.
4. Use the Overview, Ask Codebase, Change Impact, Docs & Tests, and IBM Bob Report tabs.
5. Export the IBM Bob report packet.

For detailed usage, see `USER_GUIDE.md`.

## Demo Scenario

The demo analyzes the Creative Studio repository at:

```text
/Users/oussama/Desktop/automate
```

Creative Studio is a Next.js and TypeScript app with OpenRouter integration, SQLite persistence, API routes, and Vitest tests.

The demo scenario is:

```text
Improve OpenRouter usage safety by adding stronger timeout, retry, and clearer failure handling around image and video generation workflows.
```

Verified demo-repository facts:

- API route files: `19`
- test files: `5`
- tests passing: `14`
- test command: `npm run test`

## How IBM Bob Was Used

IBM Bob is the required development partner for this hackathon project. RepoPilot integrates with Bob through project-level IDE assets and exported reports:

- Custom modes in `.bob/custom_modes.yaml`
- Rules in `.bob/rules*`
- Slash commands in `.bob/commands`
- Exported Bob task sessions in `bob_sessions/`
- Bob-generated audit, impact, test, and submission outputs

The Bob workflow is:

1. RepoPilot generates a repository report.
2. Bob validates the report with `RepoPilot Auditor`.
3. Bob creates a change plan with `RepoPilot Impact Planner`.
4. Bob prioritizes tests with `RepoPilot Test Strategist`.
5. Bob helps draft submission material with `RepoPilot Submission Writer`.
6. Bob task histories and consumption screenshots are exported for judging.

For Bob-specific usage, see `BOB_PLAYBOOK.md`.

## Repository Structure

```text
.
├── index.html
├── styles.css
├── app.js
├── README.md
├── USER_GUIDE.md
├── BOB_PLAYBOOK.md
├── SUBMISSION_CHECKLIST.md
├── AGENTS.md
├── .bob/
│   ├── custom_modes.yaml
│   ├── commands/
│   ├── rules/
│   └── rules-repopilot-*/
├── bob_sessions/
├── bob-outputs/
└── submission/
```

## Submission Artifacts

The final hackathon submission should include:

- working RepoPilot app source
- public GitHub repository
- exported RepoPilot report for the Creative Studio demo
- Bob IDE task history markdown exports in `bob_sessions/`
- Bob task session consumption screenshots in `bob_sessions/`
- Bob-generated outputs in `bob-outputs/`
- demo video under 5 minutes
- slide deck

## Limitations

- RepoPilot currently uses static local analysis only.
- The in-app Q&A is local index matching, not an embedded LLM.
- RepoPilot does not execute code, run tests, clone repositories, or call external AI APIs.
- IBM Bob is used through IDE modes, rules, commands, and exported reports, not through an embedded Bob SDK.
- Runtime behavior, implementation plans, and final changes should still be validated with IBM Bob and the target repository test suite.

## Security Notes

Do not commit credentials or private data.

Before publishing, verify the repository does not contain:

- `.env` or `.env.local`
- IBM Cloud credentials
- Bob credentials
- OpenRouter API keys
- access tokens
- SQLite database files from the analyzed demo repository
- `node_modules`
- generated build output
