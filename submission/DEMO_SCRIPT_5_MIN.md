# RepoPilot Five-Minute Demo Script

Target length: 4:30 to 5:00.

## 0:00-0:30 Problem

Say:

> Developers joining an unfamiliar codebase lose time finding entrypoints,
> routes, risky files, and test gaps. RepoPilot shortens that path by producing
> local repository analysis first, then packaging high-signal context for IBM
> Bob to validate and turn into onboarding, impact, and test plans.

Show RepoPilot opened in the browser.

## 0:30-1:15 Load Real Repository

Action:

1. Click **Select repository folder**.
2. Select `/Users/oussama/Desktop/automate`.
3. Wait for indexing.

Say:

> This is a real Next.js and TypeScript project called Creative Studio. It has
> API routes, OpenRouter integration, SQLite persistence, and Vitest tests.

Show the Overview metrics and Architecture Map.

## 1:15-2:00 Ask Codebase Questions

Go to **Ask Codebase**.

Ask:

```text
Explain the architecture and safest first files to inspect
```

Then ask:

```text
Where is OpenRouter used?
```

Say:

> This first-pass chat uses local static analysis, so it does not spend Bobcoins.
> Its job is to prepare focused context for Bob.

## 2:00-2:50 Change Impact

Go to **Change Impact**.

Primary file:

```text
src/lib/providers/openrouter/client.ts
```

Change request:

```text
Improve OpenRouter usage safety by adding stronger timeout, retry, and clearer failure handling around image and video generation workflows.
```

Click **Analyze Impact**.

Show:

- affected files
- dependency evidence
- routes/API scope
- tests to review
- Bob prompt

Say:

> Before editing code, RepoPilot identifies what might break and gives Bob a
> compact review packet.

## 2:50-3:25 Docs, Tests, And Bob Packet

Go to **Docs & Tests**.

Click:

1. **Test Plan**
2. **Bob Review Prompt**

Then go to **IBM Bob Report**.

Click **Export Report**.

Say:

> This exported report is the handoff from local analysis into IBM Bob and the
> submission evidence.

## 3:25-4:25 IBM Bob Evidence

Switch to Bob IDE or show saved Bob output files.

Show:

- `RepoPilot Auditor`
- `RepoPilot Impact Planner`
- `RepoPilot Test Strategist`
- `RepoPilot Submission Writer`

Show one saved Bob output from `bob-outputs/`, preferably:

```text
bob-outputs/RepoPilot-Impact-Planner-0.md
```

Say:

> Bob validates the report, identifies gaps RepoPilot may miss, and converts the
> static analysis into implementation and test strategy. The required Bob task
> histories are exported into `bob_sessions/` for judging.

## 4:25-5:00 Close

Say:

> RepoPilot is not trying to replace Bob. It makes Bob more efficient by
> collecting repository context first, saving Bobcoins, and producing focused
> prompts and evidence. The result is faster onboarding, safer change planning,
> and better test prioritization.

End by showing:

- final README
- `bob_sessions/`
- exported RepoPilot report
- GitHub repository

