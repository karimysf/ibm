# Test Strategy: Creative Studio (automate)

## Current Test Setup

**Framework:** Vitest 3.1.4  
**Config:** [`vitest.config.ts`](vitest.config.ts:1)  
**Pattern:** `src/**/*.test.ts`  
**Environment:** Node.js  
**Alias:** `@/` → `./src/`  
**Command:** `npm run test`

**Current Coverage (5 files, 14 tests):**
- [`cost-guard.test.ts`](src/lib/ai-orchestrator/cost-guard.test.ts:1) - 2 tests (live_guarded vs live_full)
- [`image-compatibility.test.ts`](src/lib/ai-orchestrator/image-compatibility.test.ts:1) - 3 tests (text-to-image, edit, reference modes)
- [`prompt-engine.test.ts`](src/lib/prompt-engine/prompt-engine.test.ts:1) - 2 tests (style merge, prompt artifact)
- [`adapter.test.ts`](src/lib/providers/openrouter/adapter.test.ts:1) - 3 tests (message content builder)
- [`structured-output.test.ts`](src/lib/providers/openrouter/structured-output.test.ts:1) - 4 tests (JSON parsing, repair)

## Coverage Risks

### 🔴 Critical Gaps (No Tests)

1. **OpenRouter Client** - [`src/lib/providers/openrouter/client.ts`](src/lib/providers/openrouter/client.ts:19)
   - No timeout handling tests
   - No retry logic tests
   - No rate limit (429) handling tests
   - No network failure tests

2. **Database Repositories** - [`src/lib/db/repositories.ts`](src/lib/db/repositories.ts:1)
   - No CRUD operation tests
   - No transaction safety tests
   - No JSON serialization tests
   - No concurrent access tests

3. **AI Orchestrator Workflows** - [`src/lib/ai-orchestrator/orchestrator.ts`](src/lib/ai-orchestrator/orchestrator.ts:155)
   - No [`extractStyleRecipeWorkflow()`](src/lib/ai-orchestrator/orchestrator.ts:155) tests
   - No [`generateImageWorkflow()`](src/lib/ai-orchestrator/orchestrator.ts:1) tests
   - No [`submitVideoJobWorkflow()`](src/lib/ai-orchestrator/orchestrator.ts:1) tests
   - No error propagation tests

4. **Provider Router** - [`src/lib/ai-orchestrator/provider-router.ts`](src/lib/ai-orchestrator/provider-router.ts:6)
   - No API key validation tests
   - No adapter initialization tests

### 🟡 High-Risk Paths (Partial Coverage)

5. **Cost Guard** - [`src/lib/ai-orchestrator/cost-guard.ts`](src/lib/ai-orchestrator/cost-guard.ts:11)
   - ✅ Mode clamping tested
   - ❌ Edge cases missing (negative values, invalid modes)

6. **Image Compatibility** - [`src/lib/ai-orchestrator/image-compatibility.ts`](src/lib/ai-orchestrator/image-compatibility.ts:1)
   - ✅ Basic compatibility tested
   - ❌ Missing transport fallback tests
   - ❌ Missing modality validation tests

7. **Prompt Engine** - [`src/lib/prompt-engine/prompt-engine.ts`](src/lib/prompt-engine/prompt-engine.ts:1)
   - ✅ Basic artifact building tested
   - ❌ Missing schema validation tests
   - ❌ Missing edge case tests (empty inputs, special characters)

## Must-Have Tests

### Priority 1: OpenRouter Client Reliability

**File:** `src/lib/providers/openrouter/client.test.ts` (NEW)

```typescript
describe("OpenRouterClient", () => {
  // Timeout handling
  it("throws timeout error after 30s for chat completions")
  it("throws timeout error after 60s for video jobs")
  it("cleans up AbortController on timeout")
  
  // Retry logic
  it("retries 3 times on 429 rate limit with exponential backoff")
  it("retries on 500/502/503/504 server errors")
  it("does not retry on 400/401/403 client errors")
  it("includes retry count in error details")
  
  // Error handling
  it("throws structured error with status code and message")
  it("preserves original error message in details")
  it("marks 429 errors as retryable with retry-after")
})
```

**Evidence:** [`client.ts:19`](src/lib/providers/openrouter/client.ts:19) has no error handling beyond basic fetch failure

### Priority 2: Database Repository Safety

**File:** `src/lib/db/repositories.test.ts` (NEW)

```typescript
describe("Database Repositories", () => {
  // CRUD operations
  it("creates generation job with valid settings")
  it("updates job status from processing to completed")
  it("updates job status from processing to failed with error message")
  it("retrieves job by ID")
  
  // JSON serialization
  it("safely parses valid JSON from database")
  it("returns default value for invalid JSON")
  it("normalizes workflow preferences on read")
  
  // Concurrent access
  it("handles concurrent job updates without corruption")
  it("initializes database only once despite parallel calls")
})
```

**Evidence:** [`repositories.ts:108`](src/lib/db/repositories.ts:108) has no test coverage for JSON parsing or concurrent access

### Priority 3: Orchestrator Error Propagation

**File:** `src/lib/ai-orchestrator/orchestrator.test.ts` (NEW)

```typescript
describe("AI Orchestrator Workflows", () => {
  // Style extraction
  it("marks job as failed when OpenRouter times out")
  it("marks job as failed when reference asset not found")
  it("tracks event on successful extraction")
  
  // Image generation
  it("validates model compatibility before generation")
  it("enforces cost guard in live_guarded mode")
  it("creates output records for each generated image")
  it("marks job as failed on provider error")
  
  // Video submission
  it("validates required fields before submission")
  it("stores job immediately with processing status")
  it("handles provider rejection gracefully")
})
```

**Evidence:** [`orchestrator.ts:184`](src/lib/ai-orchestrator/orchestrator.ts:184) wraps adapter calls but has no failure tests

### Priority 4: Provider Router Validation

**File:** `src/lib/ai-orchestrator/provider-router.test.ts` (NEW)

```typescript
describe("Provider Router", () => {
  it("throws clear error when OPENROUTER_API_KEY is missing")
  it("throws clear error when API key format is invalid")
  it("accepts valid sk-or-v1- prefixed keys")
  it("warns when key looks like placeholder")
  it("creates OpenRouterAdapter with validated client")
})
```

**Evidence:** [`provider-router.ts:7`](src/lib/ai-orchestrator/provider-router.ts:7) only checks presence, not format

## Nice-To-Have Tests

### Enhancement 1: Cost Guard Edge Cases

**File:** `src/lib/ai-orchestrator/cost-guard.test.ts` (EXTEND)

```typescript
it("handles negative output count gracefully")
it("handles zero duration gracefully")
it("handles invalid mode string gracefully")
it("preserves valid settings in unknown mode")
```

### Enhancement 2: Image Compatibility Transport Fallback

**File:** `src/lib/ai-orchestrator/image-compatibility.test.ts` (EXTEND)

```typescript
it("falls back to chat_completions when no transport specified")
it("rejects models with no compatible transport")
it("validates input modalities match image mode requirements")
```

### Enhancement 3: Prompt Engine Schema Validation

**File:** `src/lib/prompt-engine/prompt-engine.test.ts` (EXTEND)

```typescript
it("validates style recipe against schema")
it("handles empty style recipe gracefully")
it("escapes special characters in prompts")
it("truncates overly long prompts")
```

### Enhancement 4: Database Migration Safety

**File:** `src/lib/db/client.test.ts` (NEW)

```typescript
it("runs schema upgrades idempotently")
it("adds missing columns without data loss")
it("normalizes preferences on first read after upgrade")
```

### Enhancement 5: Filesystem Operations

**File:** `src/lib/filesystem.test.ts` (NEW)

```typescript
it("stores file with unique ID")
it("generates preview for supported image types")
it("validates file size before storage")
it("cleans up temp files on error")
```

## Suggested Test Files

### New Test Files (Priority Order)

1. **`src/lib/providers/openrouter/client.test.ts`** - 11 tests (timeout, retry, errors)
2. **`src/lib/db/repositories.test.ts`** - 9 tests (CRUD, JSON, concurrency)
3. **`src/lib/ai-orchestrator/orchestrator.test.ts`** - 9 tests (workflows, errors)
4. **`src/lib/ai-orchestrator/provider-router.test.ts`** - 5 tests (validation)

### Extended Test Files (Lower Priority)

5. **`src/lib/ai-orchestrator/cost-guard.test.ts`** - Add 4 edge case tests
6. **`src/lib/ai-orchestrator/image-compatibility.test.ts`** - Add 3 transport tests
7. **`src/lib/prompt-engine/prompt-engine.test.ts`** - Add 4 validation tests
8. **`src/lib/db/client.test.ts`** - Add 3 migration tests (NEW)
9. **`src/lib/filesystem.test.ts`** - Add 4 storage tests (NEW)

## Verification Commands

### Run All Tests
```bash
cd /Users/oussama/Desktop/automate && npm run test
```

### Run Specific Test File
```bash
cd /Users/oussama/Desktop/automate && npm run test src/lib/providers/openrouter/client.test.ts
```

### Run Tests in Watch Mode
```bash
cd /Users/oussama/Desktop/automate && npm run test:watch
```

### Type Check Before Testing
```bash
cd /Users/oussama/Desktop/automate && npm run typecheck
```

### Coverage Report (if configured)
```bash
cd /Users/oussama/Desktop/automate && npm run test -- --coverage
```

## Bob Implementation Prompt

```
I need to add comprehensive tests for the OpenRouter client and AI orchestrator workflows in the Creative Studio repository.

Priority 1: Create src/lib/providers/openrouter/client.test.ts with tests for:
- Timeout handling (30s chat, 60s video)
- Retry logic (3 attempts, exponential backoff, 429/5xx only)
- Error handling (structured errors, retry count, retryable flag)

Priority 2: Create src/lib/ai-orchestrator/orchestrator.test.ts with tests for:
- extractStyleRecipeWorkflow error propagation
- generateImageWorkflow model validation and cost guard
- submitVideoJobWorkflow field validation and job status

Priority 3: Create src/lib/db/repositories.test.ts with tests for:
- createGenerationJob and updateGenerationJob
- JSON serialization safety (safeJsonParse)
- Concurrent database initialization

Use Vitest framework matching existing test style in:
- src/lib/ai-orchestrator/cost-guard.test.ts
- src/lib/providers/openrouter/adapter.test.ts

Mock external dependencies (fetch, database, filesystem) and focus on error paths and edge cases.
```