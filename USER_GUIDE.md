# RepoPilot User Guide

RepoPilot is a local browser app for understanding an existing codebase, planning changes, generating documentation/test plans, and preparing IBM Bob prompts and reports.

The app does not upload repository files anywhere. Repository analysis runs in your browser from the folder you select.

## 1. Open The App

Open `index.html` in a browser.

Recommended browsers:

- Chrome
- Edge
- Any Chromium-based browser that supports folder upload

No install, build step, backend server, or API key is required for the local analysis features.

## 2. Load A Repository

1. Click **Select repository folder** in the left sidebar.
2. Choose the root folder of the repository you want to analyze.
3. Wait for RepoPilot to index supported source files.

RepoPilot ignores heavy/generated folders such as:

- `node_modules`
- `.git`
- `dist`
- `build`
- `.next`
- `coverage`
- virtual environments

It also skips very large files and unsupported binary files.

After indexing, the sidebar shows the repository name and number of indexed files.

## 3. Understand The Overview Tab

The **Overview** tab gives the first read of the repository.

It shows:

- indexed file count
- total code lines
- detected languages
- risk hotspot count

The **Architecture Map** is generated from real repository signals:

- detected stack/frameworks
- setup and run commands from manifests
- test commands
- likely entrypoints
- API routes and client calls
- frontend/backend/core/test/config/docs file groups

Use this tab first when onboarding into an unfamiliar project.

Useful actions:

- Click **Copy** in the Architecture Map panel to copy the generated architecture summary.
- Use the **File Explorer** filter to find files by path.

## 4. Ask Codebase Questions

Open the **Ask Codebase** tab.

Ask questions such as:

- `Where is authentication implemented?`
- `What are the API routes?`
- `How do I run this project?`
- `What test command should I use?`
- `Where are environment variables used?`
- `What files should I inspect first?`
- `Are there TODOs or FIXME markers?`

RepoPilot answers using the local index. When possible, it includes:

- relevant files
- detected symbols
- route references
- line-level evidence snippets
- an IBM Bob prompt you can copy for deeper repo-aware analysis

Use **Try architecture question** to generate a quick onboarding answer.

## 5. Run Change Impact Analysis

Open the **Change Impact** tab.

1. Select the primary file you expect to change.
2. Describe the feature, bug fix, migration, or refactor.
3. Click **Analyze Impact**.

The report includes:

- risk level
- likely affected files
- inbound import evidence
- outbound import evidence
- routes/API calls in scope
- environment variables in scope
- existing tests to review
- documentation to update
- implementation plan
- IBM Bob prompt for targeted review

Use this before editing code. It is especially useful for changes touching:

- authentication
- sessions
- payments
- database logic
- API routes
- shared utilities
- configuration

Click **Copy** to copy the impact report.

## 6. Generate Docs And Test Plans

Open the **Docs & Tests** tab.

There are three generators.

### README Onboarding

Generates a repository onboarding guide with:

- detected stack
- install/run commands
- test commands
- entrypoints
- API surface
- first files to inspect
- hotspots
- environment variables
- architecture detail

Use this as a draft for project onboarding documentation.

### Test Plan

Generates a test plan based on:

- existing test files
- detected test commands
- high-risk files
- API routes
- environment variables
- frontend/backend signals

Use this to decide which tests to add before or after a change.

### Bob Review Prompt

Generates a structured IBM Bob prompt using the repository profile.

It includes:

- detected stack
- entrypoints
- API surface
- hotspots
- inferred test commands
- architecture boundaries

Use this prompt inside IBM Bob for a deeper code review.

## 7. Export The IBM Bob Report

Open the **IBM Bob Report** tab.

RepoPilot prepares a submission packet containing:

- repository metadata
- Bob workflow evidence
- architecture snapshot
- recommended Bob prompts
- latest change-impact report
- latest generated docs/test artifact

Click **Export Report** in the top-right corner to download a markdown file.

Suggested filename format:

```text
repopilot-bob-report-<repository-name>.md
```

Attach or reference this report in your hackathon submission.

## 8. Use RepoPilot With IBM Bob

RepoPilot includes a project-level Bob custom mode:

```text
.bob/custom_modes.yaml
.bob/rules-repopilot-auditor/instructions.md
```

Recommended workflow:

1. Open this RepoPilot project in the IBM Bob IDE.
2. Select the `RepoPilot Auditor` project mode.
3. Open the repository you want Bob to reason about, or paste the RepoPilot report into Bob chat.
4. Use the generated Bob prompts from RepoPilot.
5. Ask Bob to validate the architecture, impact report, tests, and missing documentation.
6. Save Bob's final output as your hackathon activity evidence.

## 9. Functional Workflow For A Real Change

Use this flow when implementing an actual feature:

1. Load the target repository folder.
2. Read the **Overview** tab.
3. Ask: `Explain the architecture and safest first files to inspect`.
4. Ask feature-specific questions, such as `Where is billing handled?`.
5. Open **Change Impact**.
6. Select the main file involved in the change.
7. Describe the change.
8. Generate and copy the impact report.
9. Open **Docs & Tests**.
10. Generate a test plan.
11. Open **IBM Bob Report**.
12. Export the report.
13. Use the generated Bob prompts inside IBM Bob for review and implementation assistance.

## 10. Current Limitations

RepoPilot is static and local-first. It does not execute code, run tests, clone repositories, or call external AI APIs.

The analysis is based on static file scanning. It can miss behavior that depends on:

- dynamic imports
- generated code
- runtime dependency injection
- framework-specific conventions not represented in file names or simple route patterns
- files skipped because they are too large or unsupported

Use RepoPilot as a fast planning and onboarding assistant, then use IBM Bob and the project's real test suite for deeper validation.

## 11. Troubleshooting

If no files are indexed:

- Make sure you selected the repository root folder.
- Check that the folder contains supported text/source files.
- Avoid selecting only generated output folders.
- Use Chrome or Edge for folder upload support.

If Copy buttons do not work:

- Some browsers restrict clipboard access on local files.
- RepoPilot includes a fallback copy path, but browser settings may still block clipboard operations.
- Select the visible generated text manually if needed.

If routes are missing:

- RepoPilot detects common static patterns such as Express, FastAPI, Flask, `fetch`, `apiClient`, and Axios calls.
- Dynamic route registration may need IBM Bob review.

If dependency or script detection is incomplete:

- Check whether the repository has a supported manifest such as `package.json`, `requirements.txt`, `go.mod`, or `Cargo.toml`.
- Ask IBM Bob to inspect the exported report and fill missing setup details.

