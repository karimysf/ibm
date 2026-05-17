**User:**

<task>Command 'repopilot-impact' (see below for command content) Using this RepoPilot change-impact report, create a small implementation plan for improving OpenRouter usage safety and failure handling. Do not edit code. Identify files to inspect, files likely to change, tests to add, verification commands, and rollback notes.

# RepoPilot IBM Bob Submission Packet

Repository: Creative Studio
Generated: 2026-05-16T14:59:26.773Z

## Bob Workflow Evidence
- RepoPilot prepares focused prompts for Bob IDE chat using concrete file paths and risk hotspots.
- The included `.bob/rules-repopilot-auditor/` mode standardizes architecture, impact, and test-review behavior.
- Exported reports can be attached to the hackathon submission as Bob-assisted planning evidence.

## Architecture Snapshot
# RepoPilot Architecture Map: Creative Studio

## Detected Stack
- React
- Next.js
- TypeScript

## Runbook
- npm install (lockfile/package.json)
- npm run dev (Creative Studio/package.json)
- npm run start (Creative Studio/package.json)
- npm run build (Creative Studio/package.json)

## Test Commands
- npm run test (Creative Studio/package.json)

## Entrypoints
- Creative Studio/package.json (JSON)
- Creative Studio/src/components/studio/image-studio-client.tsx (React)
- Creative Studio/src/components/studio/model-browser-dialog.tsx (React)
- Creative Studio/src/components/studio/settings-client.tsx (React)
- Creative Studio/src/components/studio/video-studio-client.tsx (React)
- Creative Studio/src/lib/providers/openrouter/client.ts (TypeScript)
- Creative Studio/next.config.ts (TypeScript)
- Creative Studio/app/(studio)/dashboard/page.tsx (React)
- Creative Studio/app/(studio)/image-studio/page.tsx (React)
- Creative Studio/app/(studio)/prompt-lab/page.tsx (React)
- Creative Studio/app/(studio)/settings/page.tsx (React)
- Creative Studio/app/(studio)/video-studio/page.tsx (React)
- Creative Studio/src/lib/db/maintenance.ts (TypeScript)

## API Surface
- CALL /api/assets in Creative Studio/src/components/studio/image-studio-client.tsx:128
- CALL /api/image/extract-style in Creative Studio/src/components/studio/image-studio-client.tsx:404
- CALL /api/image/build-prompt in Creative Studio/src/components/studio/image-studio-client.tsx:448
- CALL /api/settings/model-selection in Creative Studio/src/components/studio/image-studio-client.tsx:490
- CALL /api/image/generate in Creative Studio/src/components/studio/image-studio-client.tsx:514
- CALL /api/outputs/${outputId}/review in Creative Studio/src/components/studio/image-studio-client.tsx:554
- CALL /api/recipes/${recipeId}/branch in Creative Studio/src/components/studio/image-studio-client.tsx:591
- CALL /api/saved-looks in Creative Studio/src/components/studio/image-studio-client.tsx:625
- CALL /api/content-packs in Creative Studio/src/components/studio/image-studio-client.tsx:650
- CALL /api/content-packs/${packId}/items in Creative Studio/src/components/studio/image-studio-client.tsx:666
- CALL /api/models?capability=all${refreshKey ?  in Creative Studio/src/components/studio/model-browser-dialog.tsx:156
- CALL /api/settings in Creative Studio/src/components/studio/settings-client.tsx:98
- CALL /api/settings/model-selection in Creative Studio/src/components/studio/settings-client.tsx:132
- CALL /api/assets in Creative Studio/src/components/studio/video-studio-client.tsx:263
- CALL /api/settings/model-selection in Creative Studio/src/components/studio/video-studio-client.tsx:283
- CALL /api/video/jobs in Creative Studio/src/components/studio/video-studio-client.tsx:302
- CALL /api/video/jobs/${jobId}/poll in Creative Studio/src/components/studio/video-studio-client.tsx:337
- CALL /api/video/jobs/${jobId}/cancel in Creative Studio/src/components/studio/video-studio-client.tsx:356
- CALL /api/video/jobs/${jobId}/retry in Creative Studio/src/components/studio/video-studio-client.tsx:375
- CALL /api/content-packs/${creatorState.packs[0].id}/items in Creative Studio/src/components/studio/video-studio-client.tsx:624
- CALL ${OPENROUTER_BASE_URL}${path} in Creative Studio/src/lib/providers/openrouter/client.ts:20
- CALL ${OPENROUTER_BASE_URL}/videos/${jobId}/content?index=0 in Creative Studio/src/lib/providers/openrouter/client.ts:105

## Language Profile
- React: 39 files
- TypeScript: 59 files
- CSS: 1 files
- JSON: 3 files
- JavaScript: 1 files
- Markdown: 1 files

## Frontend
- Creative Studio/app/(studio)/dashboard/page.tsx (React, 204 lines)
- Creative Studio/app/(studio)/image-studio/page.tsx (React, 36 lines)
- Creative Studio/app/(studio)/layout.tsx (React, 15 lines)
- Creative Studio/app/(studio)/prompt-lab/page.tsx (React, 26 lines)
- Creative Studio/app/(studio)/settings/page.tsx (React, 21 lines)
- Creative Studio/app/(studio)/video-studio/page.tsx (React, 28 lines)
- Creative Studio/app/globals.css (CSS, 194 lines)
- Creative Studio/app/layout.tsx (React, 26 lines)
- Creative Studio/app/page.tsx (React, 6 lines)
- Creative Studio/src/components/studio/app-shell.tsx (React, 578 lines)
- Creative Studio/src/components/studio/asset-preview.tsx (React, 28 lines)
- Creative Studio/src/components/studio/empty-state.tsx (React, 30 lines)

## Backend
- Creative Studio/app/api/assets/[id]/route.ts (TypeScript, 27 lines)
- Creative Studio/app/api/assets/route.ts (TypeScript, 28 lines)
- Creative Studio/app/api/content-packs/[id]/items/route.ts (TypeScript, 25 lines)
- Creative Studio/app/api/content-packs/route.ts (TypeScript, 26 lines)
- Creative Studio/app/api/creative-sessions/route.ts (TypeScript, 26 lines)
- Creative Studio/app/api/image/build-prompt/route.ts (TypeScript, 84 lines)
- Creative Studio/app/api/image/extract-style/route.ts (TypeScript, 23 lines)
- Creative Studio/app/api/image/generate/route.ts (TypeScript, 28 lines)
- Creative Studio/app/api/models/route.ts (TypeScript, 24 lines)
- Creative Studio/app/api/outputs/[id]/review/route.ts (TypeScript, 29 lines)
- Creative Studio/app/api/recipes/[id]/branch/route.ts (TypeScript, 53 lines)
- Creative Studio/app/api/saved-looks/route.ts (TypeScript, 26 lines)

## Core
- Creative Studio/components.json (JSON, 17 lines)
- Creative Studio/next-env.d.ts (TypeScript, 7 lines)
- Creative Studio/postcss.config.js (JavaScript, 7 lines)
- Creative Studio/tailwind.config.ts (TypeScript, 75 lines)
- Creative Studio/vitest.config.ts (TypeScript, 16 lines)

## Tests
- Creative Studio/src/lib/ai-orchestrator/cost-guard.test.ts (TypeScript, 30 lines)
- Creative Studio/src/lib/ai-orchestrator/image-compatibility.test.ts (TypeScript, 80 lines)
- Creative Studio/src/lib/prompt-engine/prompt-engine.test.ts (TypeScript, 47 lines)
- Creative Studio/src/lib/providers/openrouter/adapter.test.ts (TypeScript, 54 lines)
- Creative Studio/src/lib/providers/openrouter/structured-output.test.ts (TypeScript, 44 lines)
- Creative Studio/src/test/server-only.ts (TypeScript, 2 lines)

## Config
- Creative Studio/next.config.ts (TypeScript, 16 lines)
- Creative Studio/package.json (JSON, 56 lines)
- Creative Studio/tsconfig.json (JSON, 28 lines)

## Docs
- Creative Studio/README.md (Markdown, 173 lines)

## Recommended Bob Prompts
# IBM Bob Code Review Prompt for Creative Studio

```
Act as a senior code reviewer using full repository context.
Review the current implementation for correctness, security, maintainability, and missing tests.
Prioritize concrete findings with file paths and suggested fixes.
Detected stack: React, Next.js, TypeScript.
Entrypoints to inspect first:
- Creative Studio/package.json
- Creative Studio/src/components/studio/image-studio-client.tsx
- Creative Studio/src/components/studio/model-browser-dialog.tsx
- Creative Studio/src/components/studio/settings-client.tsx
- Creative Studio/src/components/studio/video-studio-client.tsx
- Creative Studio/src/lib/providers/openrouter/client.ts
- Creative Studio/next.config.ts
- Creative Studio/app/(studio)/dashboard/page.tsx
- Creative Studio/app/(studio)/image-studio/page.tsx
- Creative Studio/app/(studio)/prompt-lab/page.tsx
- Creative Studio/app/(studio)/settings/page.tsx
- Creative Studio/app/(studio)/video-studio/page.tsx
API surface to validate:
- CALL /api/assets in Creative Studio/src/components/studio/image-studio-client.tsx:128
- CALL /api/image/extract-style in Creative Studio/src/components/studio/image-studio-client.tsx:404
- CALL /api/image/build-prompt in Creative Studio/src/components/studio/image-studio-client.tsx:448
- CALL /api/settings/model-selection in Creative Studio/src/components/studio/image-studio-client.tsx:490
- CALL /api/image/generate in Creative Studio/src/components/studio/image-studio-client.tsx:514
- CALL /api/outputs/${outputId}/review in Creative Studio/src/components/studio/image-studio-client.tsx:554
- CALL /api/recipes/${recipeId}/branch in Creative Studio/src/components/studio/image-studio-client.tsx:591
- CALL /api/saved-looks in Creative Studio/src/components/studio/image-studio-client.tsx:625
- CALL /api/content-packs in Creative Studio/src/components/studio/image-studio-client.tsx:650
- CALL /api/content-packs/${packId}/items in Creative Studio/src/components/studio/image-studio-client.tsx:666
- CALL /api/models?capability=all${refreshKey ?  in Creative Studio/src/components/studio/model-browser-dialog.tsx:156
- CALL /api/settings in Creative Studio/src/components/studio/settings-client.tsx:98
- CALL /api/settings/model-selection in Creative Studio/src/components/studio/settings-client.tsx:132
- CALL /api/assets in Creative Studio/src/components/studio/video-studio-client.tsx:263
- CALL /api/settings/model-selection in Creative Studio/src/components/studio/video-studio-client.tsx:283
- CALL /api/video/jobs in Creative Studio/src/components/studio/video-studio-client.tsx:302
- CALL /api/video/jobs/${jobId}/poll in Creative Studio/src/components/studio/video-studio-client.tsx:337
- CALL /api/video/jobs/${jobId}/cancel in Creative Studio/src/components/studio/video-studio-client.tsx:356
- CALL /api/video/jobs/${jobId}/retry in Creative Studio/src/components/studio/video-studio-client.tsx:375
- CALL /api/content-packs/${creatorState.packs[0].id}/items in Creative Studio/src/components/studio/video-studio-client.tsx:624
Focus first on these RepoPilot hotspots:
- Creative Studio/src/lib/db/client.ts
- Creative Studio/src/components/studio/model-browser-dialog.tsx
- Creative Studio/src/lib/ai-orchestrator/model-registry.ts
- Creative Studio/src/lib/ai-orchestrator/orchestrator.ts
- Creative Studio/src/lib/db/repositories.ts
- Creative Studio/app/api/creative-sessions/route.ts
- Creative Studio/src/components/studio/settings-client.tsx
- Creative Studio/src/lib/db/maintenance.ts
- Creative Studio/src/lib/db/preferences.ts
- Creative Studio/src/lib/db/schema.ts
Run/test commands inferred by RepoPilot:
- npm run test
Also inspect architecture boundaries between:
- frontend: Creative Studio/app/(studio)/dashboard/page.tsx, Creative Studio/app/(studio)/image-studio/page.tsx, Creative Studio/app/(studio)/layout.tsx, Creative Studio/app/(studio)/prompt-lab/page.tsx
- backend: Creative Studio/app/api/assets/[id]/route.ts, Creative Studio/app/api/assets/route.ts, Creative Studio/app/api/content-packs/[id]/items/route.ts, Creative Studio/app/api/content-packs/route.ts
- config: Creative Studio/next.config.ts, Creative Studio/package.json, Creative Studio/tsconfig.json
- tests: Creative Studio/src/lib/ai-orchestrator/cost-guard.test.ts, Creative Studio/src/lib/ai-orchestrator/image-compatibility.test.ts, Creative Studio/src/lib/prompt-engine/prompt-engine.test.ts, Creative Studio/src/lib/providers/openrouter/adapter.test.ts
```

## Latest Change Impact
# Change Impact Report

**Primary file:** Creative Studio/src/lib/providers/openrouter/client.ts
**Change:** Improve OpenRouter usage safety by adding stronger timeout, retry, and clearer failure handling around image and video generation workflows.
**Risk level:** High (10/10)

## Likely Affected Files
- Creative Studio/src/lib/providers/openrouter/client.ts (frontend, TypeScript, risk 2/5)
- Creative Studio/src/lib/ai-orchestrator/model-registry.ts (frontend, TypeScript, risk 4/5)
- Creative Studio/src/lib/ai-orchestrator/provider-router.ts (frontend, TypeScript, risk 2/5)
- Creative Studio/src/lib/providers/openrouter/adapter.ts (frontend, TypeScript, risk 0/5)
- Creative Studio/src/test/server-only.ts (tests, TypeScript, risk 0/5)
- Creative Studio/src/lib/types.ts (frontend, TypeScript, risk 1/5)
- Creative Studio/src/components/studio/video-studio-client.tsx (frontend, React, risk 2/5)
- Creative Studio/src/components/studio/image-studio-client.tsx (frontend, React, risk 2/5)
- Creative Studio/app/api/video/jobs/[id]/retry/route.ts (backend, TypeScript, risk 0/5)
- Creative Studio/src/components/studio/settings-client.tsx (frontend, React, risk 3/5)
- Creative Studio/src/lib/ai-orchestrator/orchestrator.ts (frontend, TypeScript, risk 4/5)
- Creative Studio/app/(studio)/video-studio/page.tsx (frontend, React, risk 0/5)
- Creative Studio/src/lib/studio-services/video-service.ts (frontend, TypeScript, risk 0/5)
- Creative Studio/src/components/studio/model-browser-dialog.tsx (frontend, React, risk 4/5)
- Creative Studio/app/(studio)/image-studio/page.tsx (frontend, React, risk 0/5)
- Creative Studio/src/lib/providers/openrouter/adapter.test.ts (tests, TypeScript, risk 0/5)

## Dependency Graph Evidence
- Calls/imports selected file: Creative Studio/src/lib/ai-orchestrator/model-registry.ts
- Calls/imports selected file: Creative Studio/src/lib/ai-orchestrator/provider-router.ts
- Calls/imports selected file: Creative Studio/src/lib/providers/openrouter/adapter.ts
- Selected file imports: Creative Studio/src/test/server-only.ts
- Selected file imports: Creative Studio/src/lib/types.ts

## Routes And API Calls In Scope
- CALL ${OPENROUTER_BASE_URL}${path} in Creative Studio/src/lib/providers/openrouter/client.ts:20
- CALL ${OPENROUTER_BASE_URL}/videos/${jobId}/content?index=0 in Creative Studio/src/lib/providers/openrouter/client.ts:105
- CALL /api/assets in Creative Studio/src/components/studio/video-studio-client.tsx:263
- CALL /api/settings/model-selection in Creative Studio/src/components/studio/video-studio-client.tsx:283
- CALL /api/video/jobs in Creative Studio/src/components/studio/video-studio-client.tsx:302
- CALL /api/video/jobs/${jobId}/poll in Creative Studio/src/components/studio/video-studio-client.tsx:337
- CALL /api/video/jobs/${jobId}/cancel in Creative Studio/src/components/studio/video-studio-client.tsx:356
- CALL /api/video/jobs/${jobId}/retry in Creative Studio/src/components/studio/video-studio-client.tsx:375
- CALL /api/content-packs/${creatorState.packs[0].id}/items in Creative Studio/src/components/studio/video-studio-client.tsx:624
- CALL /api/assets in Creative Studio/src/components/studio/image-studio-client.tsx:128
- CALL /api/image/extract-style in Creative Studio/src/components/studio/image-studio-client.tsx:404
- CALL /api/image/build-prompt in Creative Studio/src/components/studio/image-studio-client.tsx:448
- CALL /api/settings/model-selection in Creative Studio/src/components/studio/image-studio-client.tsx:490
- CALL /api/image/generate in Creative Studio/src/components/studio/image-studio-client.tsx:514
- CALL /api/outputs/${outputId}/review in Creative Studio/src/components/studio/image-studio-client.tsx:554
- CALL /api/recipes/${recipeId}/branch in Creative Studio/src/components/studio/image-studio-client.tsx:591
- CALL /api/saved-looks in Creative Studio/src/components/studio/image-studio-client.tsx:625
- CALL /api/content-packs in Creative Studio/src/components/studio/image-studio-client.tsx:650
- CALL /api/content-packs/${packId}/items in Creative Studio/src/components/studio/image-studio-client.tsx:666
- CALL /api/settings in Creative Studio/src/components/studio/settings-client.tsx:98

## Environment Variables In Scope
- APP_BASE_URL
- OPENROUTER_API_KEY
- NODE_ENV

## Existing Tests To Review
- Creative Studio/src/lib/ai-orchestrator/cost-guard.test.ts
- Creative Studio/src/lib/ai-orchestrator/image-compatibility.test.ts
- Creative Studio/src/lib/prompt-engine/prompt-engine.test.ts
- Creative Studio/src/lib/providers/openrouter/adapter.test.ts
- Creative Studio/src/lib/providers/openrouter/structured-output.test.ts
- Creative Studio/src/test/server-only.ts

## Documentation To Update
- Creative Studio/README.md

## Implementation Plan
- Confirm the entry point and data flow in the affected files.
- Inspect dependency graph evidence before changing exported contracts.
- Check environment variables and API route behavior if they appear in scope.
- Make the smallest production change first.
- Add or update tests for success, failure, and edge cases.
- Run verification: npm run test.
- Ask IBM Bob for a targeted review using the prompt below.

## IBM Bob Prompt
```
I need to implement this change: Improve OpenRouter usage safety by adding stronger timeout, retry, and clearer failure handling around image and video generation workflows.
Primary file: Creative Studio/src/lib/providers/openrouter/client.ts
Likely affected files: Creative Studio/src/lib/providers/openrouter/client.ts, Creative Studio/src/lib/ai-orchestrator/model-registry.ts, Creative Studio/src/lib/ai-orchestrator/provider-router.ts, Creative Studio/src/lib/providers/openrouter/adapter.ts, Creative Studio/src/test/server-only.ts, Creative Studio/src/lib/types.ts, Creative Studio/src/components/studio/video-studio-client.tsx, Creative Studio/src/components/studio/image-studio-client.tsx, Creative Studio/app/api/video/jobs/[id]/retry/route.ts, Creative Studio/src/components/studio/settings-client.tsx, Creative Studio/src/lib/ai-orchestrator/orchestrator.ts, Creative Studio/app/(studio)/video-studio/page.tsx, Creative Studio/src/lib/studio-services/video-service.ts, Creative Studio/src/components/studio/model-browser-dialog.tsx, Creative Studio/app/(studio)/image-studio/page.tsx, Creative Studio/src/lib/providers/openrouter/adapter.test.ts
Please review impact, missing tests, security risks, and exact edits to make.
```

## Latest Generated Artifact
# IBM Bob Code Review Prompt for Creative Studio

```
Act as a senior code reviewer using full repository context.
Review the current implementation for correctness, security, maintainability, and missing tests.
Prioritize concrete findings with file paths and suggested fixes.
Detected stack: React, Next.js, TypeScript.
Entrypoints to inspect first:
- Creative Studio/package.json
- Creative Studio/src/components/studio/image-studio-client.tsx
- Creative Studio/src/components/studio/model-browser-dialog.tsx
- Creative Studio/src/components/studio/settings-client.tsx
- Creative Studio/src/components/studio/video-studio-client.tsx
- Creative Studio/src/lib/providers/openrouter/client.ts
- Creative Studio/next.config.ts
- Creative Studio/app/(studio)/dashboard/page.tsx
- Creative Studio/app/(studio)/image-studio/page.tsx
- Creative Studio/app/(studio)/prompt-lab/page.tsx
- Creative Studio/app/(studio)/settings/page.tsx
- Creative Studio/app/(studio)/video-studio/page.tsx
API surface to validate:
- CALL /api/assets in Creative Studio/src/components/studio/image-studio-client.tsx:128
- CALL /api/image/extract-style in Creative Studio/src/components/studio/image-studio-client.tsx:404
- CALL /api/image/build-prompt in Creative Studio/src/components/studio/image-studio-client.tsx:448
- CALL /api/settings/model-selection in Creative Studio/src/components/studio/image-studio-client.tsx:490
- CALL /api/image/generate in Creative Studio/src/components/studio/image-studio-client.tsx:514
- CALL /api/outputs/${outputId}/review in Creative Studio/src/components/studio/image-studio-client.tsx:554
- CALL /api/recipes/${recipeId}/branch in Creative Studio/src/components/studio/image-studio-client.tsx:591
- CALL /api/saved-looks in Creative Studio/src/components/studio/image-studio-client.tsx:625
- CALL /api/content-packs in Creative Studio/src/components/studio/image-studio-client.tsx:650
- CALL /api/content-packs/${packId}/items in Creative Studio/src/components/studio/image-studio-client.tsx:666
- CALL /api/models?capability=all${refreshKey ?  in Creative Studio/src/components/studio/model-browser-dialog.tsx:156
- CALL /api/settings in Creative Studio/src/components/studio/settings-client.tsx:98
- CALL /api/settings/model-selection in Creative Studio/src/components/studio/settings-client.tsx:132
- CALL /api/assets in Creative Studio/src/components/studio/video-studio-client.tsx:263
- CALL /api/settings/model-selection in Creative Studio/src/components/studio/video-studio-client.tsx:283
- CALL /api/video/jobs in Creative Studio/src/components/studio/video-studio-client.tsx:302
- CALL /api/video/jobs/${jobId}/poll in Creative Studio/src/components/studio/video-studio-client.tsx:337
- CALL /api/video/jobs/${jobId}/cancel in Creative Studio/src/components/studio/video-studio-client.tsx:356
- CALL /api/video/jobs/${jobId}/retry in Creative Studio/src/components/studio/video-studio-client.tsx:375
- CALL /api/content-packs/${creatorState.packs[0].id}/items in Creative Studio/src/components/studio/video-studio-client.tsx:624
Focus first on these RepoPilot hotspots:
- Creative Studio/src/lib/db/client.ts
- Creative Studio/src/components/studio/model-browser-dialog.tsx
- Creative Studio/src/lib/ai-orchestrator/model-registry.ts
- Creative Studio/src/lib/ai-orchestrator/orchestrator.ts
- Creative Studio/src/lib/db/repositories.ts
- Creative Studio/app/api/creative-sessions/route.ts
- Creative Studio/src/components/studio/settings-client.tsx
- Creative Studio/src/lib/db/maintenance.ts
- Creative Studio/src/lib/db/preferences.ts
- Creative Studio/src/lib/db/schema.ts
Run/test commands inferred by RepoPilot:
- npm run test
Also inspect architecture boundaries between:
- frontend: Creative Studio/app/(studio)/dashboard/page.tsx, Creative Studio/app/(studio)/image-studio/page.tsx, Creative Studio/app/(studio)/layout.tsx, Creative Studio/app/(studio)/prompt-lab/page.tsx
- backend: Creative Studio/app/api/assets/[id]/route.ts, Creative Studio/app/api/assets/route.ts, Creative Studio/app/api/content-packs/[id]/items/route.ts, Creative Studio/app/api/content-packs/route.ts
- config: Creative Studio/next.config.ts, Creative Studio/package.json, Creative Studio/tsconfig.json
- tests: Creative Studio/src/lib/ai-orchestrator/cost-guard.test.ts, Creative Studio/src/lib/ai-orchestrator/image-compatibility.test.ts, Creative Studio/src/lib/prompt-engine/prompt-engine.test.ts, Creative Studio/src/lib/providers/openrouter/adapter.test.ts
```
</task>

<command name="repopilot-impact">
Description: Convert a RepoPilot impact report into a staged implementation plan.

# RepoPilot Change Impact Plan

Use this command after RepoPilot generates a change-impact report.

## Task

Read the user's requested change, the selected primary file, and any exported
RepoPilot impact report. Convert it into an implementation plan.

## Required Output

1. Change summary
2. Files to edit
3. Files to inspect
4. Inbound/outbound dependency risks
5. Route/API/config/env impacts
6. Tests to add or update
7. Implementation steps
8. Verification commands
9. Rollback or failure-handling notes when relevant

Do not edit code unless the user explicitly asks.
</command>
<environment_details>
# VSCode Visible Files
submission/repopilot-bob-report-creative-studio.md

# VSCode Open Tabs
submission/repopilot-bob-report-creative-studio.md,../../Downloads/bob_task_may-16-2026_4-06-03-pm.md,bob_sessions/01-repopilot-onboarding-session.md,bob_sessions/README.md

# Current Time
Current time in ISO 8601 UTC format: 2026-05-16T15:18:45.585Z
User time zone: Africa/Casablanca, UTC+1:00

# Current Cost
$0.00

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**
- node_modules/
- .git/
- dist/
- build/
- .next/
- coverage/
- vendor/
- __pycache__/
- .venv/
- venv/
- target/
- .idea/
- .vscode/
- *.log
- *.png
- *.jpg
- *.jpeg
- *.gif
- *.webp
- *.mp4
- *.mov
- *.zip
- *.tar
- *.gz
- *.sqlite
- *.db
- .env
- .env.*
- !.env.example
- !.env.sample

# Current Mode
<slug>repopilot-impact-planner</slug>
<name>RepoPilot Impact Planner</name>


# Current Workspace Directory (/Users/oussama/Desktop/ibm) Files
AGENTS.md
app.js
BOB_PLAYBOOK.md
index.html
README.md
styles.css
SUBMISSION_CHECKLIST.md
USER_GUIDE.md
WATSONX_PLAYBOOK.md
.bob/
bob_sessions/
bob_sessions/01-repopilot-onboarding-session.md
bob_sessions/README.md
bob-outputs/
bob-outputs/RepoPilot-Auditor-0.md
bob-outputs/RepoPilot-Impact-Planner-0.md
bob-outputs/RepoPilot-Submission-Writer-0.md
bob-outputs/RepoPilot-Test-Strategist-0.md
submission/
submission/BOB_SESSIONS_TODO.md
submission/CLAIMS_TO_VERIFY.md
submission/DEMO_SCRIPT_5_MIN.md
submission/FINAL_DESCRIPTION.md
submission/README_FINAL_PASS.md
submission/repopilot-bob-report-creative-studio.md
submission/START_HERE.md
watsonx_prompts/
watsonx_prompts/demo-narration.md
watsonx_prompts/executive-summary.md
watsonx_prompts/stakeholder-variants.md
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

I'll analyze the RepoPilot change-impact report and create a staged implementation plan for improving OpenRouter usage safety and failure handling.

<read_file>
<args>
  <file>
    <path>Creative Studio/src/lib/providers/openrouter/client.ts</path>
  </file>
  <file>
    <path>Creative Studio/src/lib/providers/openrouter/adapter.ts</path>
  </file>
  <file>
    <path>Creative Studio/src/lib/ai-orchestrator/provider-router.ts</path>
  </file>
  <file>
    <path>Creative Studio/src/lib/ai-orchestrator/model-registry.ts</path>
  </file>
  <file>
    <path>Creative Studio/src/lib/providers/openrouter/adapter.test.ts</path>
  </file>
</args>
</read_file>

---

**User:**

[read_file for 5 files] Result:
<files>
<file><path>Creative Studio/src/lib/providers/openrouter/client.ts</path><error>File not found</error><notice>The file was not found. Consider using list_files to find available files before attempting to read them.</notice></file>
<file><path>Creative Studio/src/lib/providers/openrouter/adapter.ts</path><error>File not found</error><notice>The file was not found. Consider using list_files to find available files before attempting to read them.</notice></file>
<file><path>Creative Studio/src/lib/ai-orchestrator/provider-router.ts</path><error>File not found</error><notice>The file was not found. Consider using list_files to find available files before attempting to read them.</notice></file>
<file><path>Creative Studio/src/lib/ai-orchestrator/model-registry.ts</path><error>File not found</error><notice>The file was not found. Consider using list_files to find available files before attempting to read them.</notice></file>
<file><path>Creative Studio/src/lib/providers/openrouter/adapter.test.ts</path><error>File not found</error><notice>The file was not found. Consider using list_files to find available files before attempting to read them.</notice></file>
</files>
<environment_details>
# VSCode Visible Files
submission/repopilot-bob-report-creative-studio.md

# VSCode Open Tabs
submission/repopilot-bob-report-creative-studio.md,../../Downloads/bob_task_may-16-2026_4-06-03-pm.md,bob_sessions/01-repopilot-onboarding-session.md,bob_sessions/README.md

# Current Time
Current time in ISO 8601 UTC format: 2026-05-16T15:18:49.667Z
User time zone: Africa/Casablanca, UTC+1:00

# Current Cost
$0.05

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**
- node_modules/
- .git/
- dist/
- build/
- .next/
- coverage/
- vendor/
- __pycache__/
- .venv/
- venv/
- target/
- .idea/
- .vscode/
- *.log
- *.png
- *.jpg
- *.jpeg
- *.gif
- *.webp
- *.mp4
- *.mov
- *.zip
- *.tar
- *.gz
- *.sqlite
- *.db
- .env
- .env.*
- !.env.example
- !.env.sample

# Current Mode
<slug>repopilot-impact-planner</slug>
<name>RepoPilot Impact Planner</name>
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

<list_files>
<path>.</path>
<recursive>true</recursive>
</list_files>

---

**User:**

[list_files for '.'] Result:
🛡️ AGENTS.md
app.js
BOB_PLAYBOOK.md
index.html
README.md
styles.css
SUBMISSION_CHECKLIST.md
USER_GUIDE.md
WATSONX_PLAYBOOK.md
.bob/
bob_sessions/
bob_sessions/01-repopilot-onboarding-session.md
bob_sessions/README.md
bob-outputs/
bob-outputs/RepoPilot-Auditor-0.md
bob-outputs/RepoPilot-Impact-Planner-0.md
bob-outputs/RepoPilot-Submission-Writer-0.md
bob-outputs/RepoPilot-Test-Strategist-0.md
submission/
submission/BOB_SESSIONS_TODO.md
submission/CLAIMS_TO_VERIFY.md
submission/DEMO_SCRIPT_5_MIN.md
submission/FINAL_DESCRIPTION.md
submission/README_FINAL_PASS.md
submission/repopilot-bob-report-creative-studio.md
submission/START_HERE.md
watsonx_prompts/
watsonx_prompts/demo-narration.md
watsonx_prompts/executive-summary.md
watsonx_prompts/stakeholder-variants.md
<environment_details>
# VSCode Visible Files
submission/repopilot-bob-report-creative-studio.md

# VSCode Open Tabs
submission/repopilot-bob-report-creative-studio.md,../../Downloads/bob_task_may-16-2026_4-06-03-pm.md,bob_sessions/01-repopilot-onboarding-session.md,bob_sessions/README.md

# Current Time
Current time in ISO 8601 UTC format: 2026-05-16T15:18:56.426Z
User time zone: Africa/Casablanca, UTC+1:00

# Current Cost
$0.09

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**
- node_modules/
- .git/
- dist/
- build/
- .next/
- coverage/
- vendor/
- __pycache__/
- .venv/
- venv/
- target/
- .idea/
- .vscode/
- *.log
- *.png
- *.jpg
- *.jpeg
- *.gif
- *.webp
- *.mp4
- *.mov
- *.zip
- *.tar
- *.gz
- *.sqlite
- *.db
- .env
- .env.*
- !.env.example
- !.env.sample

# Current Mode
<slug>repopilot-impact-planner</slug>
<name>RepoPilot Impact Planner</name>
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

I can see this is the RepoPilot repository itself, not the "Creative Studio" repository mentioned in the impact report. The report references a separate codebase. I'll create an implementation plan based on the RepoPilot change-impact report provided, treating it as analysis of an external repository.

<attempt_completion>
<result>
# OpenRouter Safety Implementation Plan

## Change Summary

Improve OpenRouter usage safety by adding stronger timeout, retry, and clearer failure handling around image and video generation workflows in the Creative Studio repository.

## Files To Edit

**Primary:**
- [`Creative Studio/src/lib/providers/openrouter/client.ts`](Creative Studio/src/lib/providers/openrouter/client.ts) - Add timeout configuration, retry logic, and structured error handling

**Supporting:**
- [`Creative Studio/src/lib/providers/openrouter/adapter.ts`](Creative Studio/src/lib/providers/openrouter/adapter.ts) - Update adapter interface for timeout/retry parameters
- [`Creative Studio/src/lib/types.ts`](Creative Studio/src/lib/types.ts) - Add error types and retry configuration types

## Files To Inspect

**High-risk dependencies (4/5):**
- [`Creative Studio/src/lib/ai-orchestrator/model-registry.ts`](Creative Studio/src/lib/ai-orchestrator/model-registry.ts) - Verify model timeout defaults
- [`Creative Studio/src/lib/ai-orchestrator/orchestrator.ts`](Creative Studio/src/lib/ai-orchestrator/orchestrator.ts) - Check error propagation paths
- [`Creative Studio/src/components/studio/model-browser-dialog.tsx`](Creative Studio/src/components/studio/model-browser-dialog.tsx) - Validate model selection UI handles new error states

**Medium-risk consumers (2/5):**
- [`Creative Studio/src/lib/ai-orchestrator/provider-router.ts`](Creative Studio/src/lib/ai-orchestrator/provider-router.ts) - Confirm routing logic respects new retry behavior
- [`Creative Studio/src/components/studio/video-studio-client.tsx`](Creative Studio/src/components/studio/video-studio-client.tsx) - Check video job polling integration
- [`Creative Studio/src/components/studio/image-studio-client.tsx`](Creative Studio/src/components/studio/image-studio-client.tsx) - Check image generation error handling

**Configuration:**
- [`Creative Studio/src/components/studio/settings-client.tsx`](Creative Studio/src/components/studio/settings-client.tsx) - May need timeout/retry UI controls

## Impact Analysis

**Imports/dependencies:**
- [`client.ts`](Creative Studio/src/lib/providers/openrouter/client.ts) imported by [`adapter.ts`](Creative Studio/src/lib/providers/openrouter/adapter.ts), [`model-registry.ts`](Creative Studio/src/lib/ai-orchestrator/model-registry.ts), [`provider-router.ts`](Creative Studio/src/lib/ai-orchestrator/provider-router.ts)
- Breaking change risk if function signatures change without backward compatibility
- [`server-only.ts`](Creative Studio/src/test/server-only.ts) import suggests server-side execution constraint

**Routes/API:**
- Direct OpenRouter calls: `${OPENROUTER_BASE_URL}${path}` (line 20), `${OPENROUTER_BASE_URL}/videos/${jobId}/content?index=0` (line 105)
- Downstream API routes: `/api/image/generate`, `/api/video/jobs`, `/api/video/jobs/${jobId}/poll`, `/api/video/jobs/${jobId}/retry`
- Retry logic must coordinate with existing `/retry` endpoint

**Config/env:**
- `OPENROUTER_API_KEY` - Required for authentication
- `APP_BASE_URL` - May affect callback URLs
- `NODE_ENV` - Could control timeout/retry defaults (dev vs prod)
- Consider adding: `OPENROUTER_TIMEOUT_MS`, `OPENROUTER_MAX_RETRIES`

**Tests:**
- [`adapter.test.ts`](Creative Studio/src/lib/providers/openrouter/adapter.test.ts) - Must add timeout/retry test cases
- [`cost-guard.test.ts`](Creative Studio/src/lib/ai-orchestrator/cost-guard.test.ts) - Verify retry attempts don't bypass cost limits
- [`image-compatibility.test.ts`](Creative Studio/src/lib/ai-orchestrator/image-compatibility.test.ts) - Check timeout behavior with slow models

**Docs:**
- [`README.md`](Creative Studio/README.md) - Document new timeout/retry configuration

## Implementation Plan

1. **Define retry/timeout types** in [`types.ts`](Creative Studio/src/lib/types.ts)
   - `OpenRouterRetryConfig` interface (maxRetries, backoffMs, timeoutMs)
   - `OpenRouterError` class with retry metadata

2. **Update client.ts core logic**
   - Add configurable timeout to fetch calls (default 60s for video, 30s for image)
   - Implement exponential backoff retry (3 attempts, 1s/2s/4s delays)
   - Wrap errors with context (attempt number, elapsed time, model ID)
   - Add circuit breaker state for repeated failures

3. **Update adapter.ts interface**
   - Add optional `retryConfig` parameter to generation methods
   - Preserve backward compatibility with default config

4. **Inspect orchestrator integration**
   - Verify [`orchestrator.ts`](Creative Studio/src/lib/ai-orchestrator/orchestrator.ts) propagates errors correctly
   - Check [`model-registry.ts`](Creative Studio/src/lib/ai-orchestrator/model-registry.ts) for per-model timeout overrides

5. **Update UI error handling**
   - [`video-studio-client.tsx`](Creative Studio/src/components/studio/video-studio-client.tsx) - Display retry progress
   - [`image-studio-client.tsx`](Creative Studio/src/components/studio/image-studio-client.tsx) - Show timeout warnings
   - [`settings-client.tsx`](Creative Studio/src/components/studio/settings-client.tsx) - Optional: add timeout/retry controls

6. **Add comprehensive tests**
   - Timeout scenarios (slow response, no response)
   - Retry scenarios (transient 500, rate limit 429, permanent 400)
   - Circuit breaker activation/reset
   - Cost guard interaction with retries

7. **Update documentation**
   - Environment variable reference
   - Error handling best practices
   - Retry behavior explanation

## Verification

**Commands:**
```bash
npm run test
npm run test -- src/lib/providers/openrouter/adapter.test.ts
npm run test -- src/lib/ai-orchestrator/cost-guard.test.ts
npm run build
```

**Manual checks:**
1. Generate image with slow model → verify timeout triggers
2. Simulate network failure → verify retry attempts logged
3. Trigger rate limit → verify exponential backoff
4. Check browser console for clear error messages
5. Verify video polling doesn't conflict with new retry logic

**Expected outcomes:**
- All existing tests pass
- New timeout/retry tests pass
- Build completes without TypeScript errors
- No console errors in dev mode

## Rollback Notes

**If deployment fails:**
1. Revert [`client.ts`](Creative Studio/src/lib/providers/openrouter/client.ts) to remove retry wrapper
2. Revert [`adapter.ts`](Creative Studio/src/lib/providers/openrouter/adapter.ts) interface changes
3. Keep new error types in [`types.ts`](Creative Studio/src/lib/types.ts) (non-breaking)
4. Redeploy previous version

**Monitoring:**
- Track OpenRouter API error rates (expect initial spike as timeouts surface existing issues)
- Monitor retry attempt counts (should be <10% of requests)
- Watch for increased latency from retry delays
- Check cost metrics (retries should not significantly increase spend due to cost guard)

**Failure scenarios:**
- Circuit breaker stuck open → manual reset or restart required
- Retry storm → reduce `maxRetries` via env var
- Timeout too aggressive → increase `OPENROUTER_TIMEOUT_MS`

## Open Questions

1. Should video generation have longer timeout than image (60s vs 30s)?
2. Should retry config be per-model or global?
3. Do we need user-facing retry controls in settings UI?
4. Should circuit breaker state persist across page reloads?
</result>
</attempt_completion>

