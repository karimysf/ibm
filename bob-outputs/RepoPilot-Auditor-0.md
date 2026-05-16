# RepoPilot Report Validation: Creative Studio (automate)

## Repository Summary

**Validated:** ✅ Repository name is "creative-studio" (not "automate" as reported)  
**Stack:** React, Next.js 15.3.2, TypeScript - CONFIRMED  
**Runtime model:** Next.js App Router with server/client components - CONFIRMED  
**Database:** SQLite via Drizzle ORM + better-sqlite3 - CONFIRMED  
**Main entrypoints:** CONFIRMED with corrections below

## Validation Findings

### ✅ CONFIRMED: Core Architecture

- **Package.json:** [`/Users/oussama/Desktop/automate/package.json`](package.json:1) correctly identified
- **Next.config:** [`/Users/oussama/Desktop/automate/next.config.ts`](next.config.ts:1) confirmed (15 lines, not 16)
- **Test setup:** Vitest configured, 5 test files, 14 passing tests
- **Commands:** `npm run dev`, `npm run build`, `npm run start`, `npm run test` all verified

### ✅ CONFIRMED: API Routes (19 total)

All reported API routes exist and match the report:
- `/api/assets` and `/api/assets/[id]`
- `/api/image/*` (extract-style, build-prompt, generate)
- `/api/video/jobs/*` (create, poll, cancel, retry)
- `/api/settings` and `/api/settings/model-selection`
- `/api/models`, `/api/outputs/[id]/review`, `/api/recipes/[id]/branch`
- `/api/saved-looks`, `/api/content-packs`, `/api/creative-sessions`

### ✅ CONFIRMED: Client-Side API Calls

Validated calls in [`image-studio-client.tsx`](src/components/studio/image-studio-client.tsx:128):
- Line 128: `/api/assets`
- Line 404: `/api/image/extract-style`
- Line 448: `/api/image/build-prompt`
- Line 490: `/api/settings/model-selection`
- Line 514: `/api/image/generate`

### ✅ CONFIRMED: Database Schema

[`src/lib/db/schema.ts`](src/lib/db/schema.ts:1) defines 12 tables:
- projects, assets, creative_sessions, prompt_templates, prompt_versions
- generation_recipes, generation_jobs, outputs, saved_looks
- content_packs, content_pack_items, user_preferences, usage_events

[`src/lib/db/client.ts`](src/lib/db/client.ts:1) handles initialization, migrations, and WAL mode.

### ⚠️ GAPS IDENTIFIED

#### 1. Missing Entrypoint
**Report lists:** [`src/lib/db/maintenance.ts`](src/lib/db/maintenance.ts:1) as entrypoint  
**Reality:** This is a utility module with one export [`cleanupHistoricalStuckJobs()`](src/lib/db/maintenance.ts:10), not a primary entrypoint. Should be categorized under "Core" or "Backend utilities."

#### 2. Missing Critical Files from Report

**Not mentioned but essential:**
- [`src/lib/db/repositories.ts`](src/lib/db/repositories.ts:1) - Core data access layer
- [`src/lib/prompt-engine/prompt-engine.ts`](src/lib/prompt-engine/prompt-engine.ts:1) - Prompt building logic
- [`src/components/studio/app-shell.tsx`](src/components/studio/app-shell.tsx:1) - Main UI shell (578 lines)
- [`app/(studio)/dashboard/page.tsx`](app/(studio)/dashboard/page.tsx:1) - Dashboard implementation

#### 3. External API Dependency Not Highlighted

**OpenRouter integration:** [`src/lib/providers/openrouter/client.ts`](src/lib/providers/openrouter/client.ts:5)
- Base URL: `https://openrouter.ai/api/v1`
- Requires `OPENROUTER_API_KEY` environment variable
- Calls: `/models`, `/videos/models`, `/chat/completions`, `/videos`, `/videos/:id`, `/videos/:id/content`

**Risk:** App is non-functional without valid OpenRouter API key.

#### 4. Test Coverage Gaps

**Tested modules (5 files, 14 tests):**
- cost-guard, image-compatibility, prompt-engine, openrouter adapter, structured-output

**Missing test coverage:**
- Database repositories (CRUD operations)
- API route handlers (all 19 routes)
- Client components (image-studio-client, video-studio-client, settings-client)
- Filesystem operations
- Video job polling logic

## Highest-Risk Areas

### 🔴 Critical

1. **[`src/lib/db/client.ts`](src/lib/db/client.ts:21)** - Database initialization, schema migrations, WAL mode
   - Risk: Schema upgrade logic at line 227 uses `ALTER TABLE` without transaction safety
   - Risk: Concurrent access during initialization (line 246-363)

2. **[`src/lib/providers/openrouter/client.ts`](src/lib/providers/openrouter/client.ts:1)** - External API gateway
   - Risk: No retry logic, no rate limiting, no circuit breaker
   - Risk: API key exposed in headers without rotation mechanism

3. **[`src/components/studio/image-studio-client.tsx`](src/components/studio/image-studio-client.tsx:1)** - 650+ line client component
   - Risk: Complex state management, multiple async workflows
   - Risk: File upload without size/type validation client-side

### 🟡 High

4. **[`src/lib/db/repositories.ts`](src/lib/db/repositories.ts:1)** - Data access layer
   - Risk: No test coverage for CRUD operations
   - Risk: JSON serialization/deserialization without validation

5. **[`src/lib/ai-orchestrator/orchestrator.ts`](src/lib/ai-orchestrator/orchestrator.ts:1)** - AI workflow coordination
   - Risk: Cost guard enforcement depends on external model pricing data
   - Risk: No timeout handling for long-running AI operations

6. **Video job polling** - Async video generation workflow
   - Risk: Polling logic in [`video-studio-client.tsx`](src/components/studio/video-studio-client.tsx:337) line 337
   - Risk: No exponential backoff, fixed polling interval

### 🟢 Medium

7. **[`src/lib/db/maintenance.ts`](src/lib/db/maintenance.ts:10)** - Cleanup utility
   - Risk: Marks stuck jobs as failed without notification
   - Risk: Cutoff time hardcoded to 1 hour

8. **[`src/lib/db/schema.ts`](src/lib/db/schema.ts:1)** - Schema definitions
   - Risk: No foreign key constraints defined
   - Risk: Text-based timestamps instead of INTEGER

## Evidence

**Repository location:** `/Users/oussama/Desktop/automate`  
**Actual name:** "creative-studio" (per [`package.json`](package.json:2) line 2)  
**Test execution:** All 14 tests passing in 765ms  
**API routes verified:** 19 route handlers confirmed via filesystem scan  
**Database file:** `data/creative-studio.db` (SQLite with WAL mode)

## Recommended Next Steps

1. **Add integration tests** for API routes and database repositories
2. **Implement retry/timeout logic** for OpenRouter client
3. **Add foreign key constraints** to database schema
4. **Document video polling behavior** and failure recovery
5. **Add client-side validation** for file uploads
6. **Review schema migration safety** in production scenarios

## Next Bob Prompt

```
Review the OpenRouter client integration at src/lib/providers/openrouter/client.ts and the video polling logic in src/components/studio/video-studio-client.tsx. Identify retry, timeout, and error-handling gaps. Propose concrete improvements with file paths and implementation examples.
```