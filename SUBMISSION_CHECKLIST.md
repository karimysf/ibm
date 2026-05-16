# RepoPilot Submission Checklist

Use this checklist before submitting RepoPilot to the IBM Bob hackathon.

## Required

- [ ] Public GitHub repository is available.
- [ ] Repo includes the working RepoPilot app:
  - [ ] `index.html`
  - [ ] `styles.css`
  - [ ] `app.js`
- [ ] Repo includes user documentation:
  - [ ] `README.md`
  - [ ] `USER_GUIDE.md`
  - [ ] `BOB_PLAYBOOK.md`
- [ ] Repo includes Bob assets:
  - [ ] `.bob/custom_modes.yaml`
  - [ ] `.bob/commands/`
  - [ ] `.bob/rules/`
  - [ ] `.bob/rules-repopilot-*`
  - [ ] `.bobignore`
  - [ ] `AGENTS.md`
- [ ] Repo includes `bob_sessions/`.
- [ ] `bob_sessions/` contains exported Bob IDE task history markdown files.
- [ ] `bob_sessions/` contains Bob task session consumption screenshots.
- [ ] Exported RepoPilot report is included.
- [ ] No secrets, `.env` values, API keys, IBM Cloud credentials, or private data are present.
- [ ] Demo video is under 5 minutes.
- [ ] Slide deck is prepared.
- [ ] Application URL or demo platform field is filled.

## Recommended Bob Sessions To Export

- [ ] RepoPilot onboarding validation with `RepoPilot Auditor`.
- [ ] Change-impact planning with `RepoPilot Impact Planner`.
- [ ] Test strategy review with `RepoPilot Test Strategist`.
- [ ] Submission draft with `RepoPilot Submission Writer`.

## Optional watsonx.ai Evidence

- [ ] watsonx.ai Prompt Lab was used only for low-risk summarization/polish.
- [ ] Prompt Lab session or exported asset was saved.
- [ ] No watsonx.ai API key is committed.
- [ ] No out-of-scope model was used.

## Claims To Verify Before Submission

- [ ] Number of API routes in the demo repository.
- [ ] Number of test files.
- [ ] Number of tests.
- [ ] Whether tests actually pass.
- [ ] Exact high-risk files and line numbers.
- [ ] Exact Bob modes and commands present in this repository.

## Suggested Final Artifacts

```text
bob_sessions/
submission/repopilot-bob-report-automate.md
submission/slides.pdf
submission/demo-video-link.txt
watsonx_prompts/
```
