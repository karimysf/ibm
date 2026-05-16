# Implementation Plan: OpenRouter Usage Safety & Failure Handling

## Change Summary

Improve OpenRouter integration safety by adding timeout handling, retry logic with exponential backoff, structured error responses, and request validation to [`src/lib/providers/openrouter/client.ts`](src/lib/providers/openrouter/client.ts:19) and [`src/lib/ai-orchestrator/orchestrator.ts`](src/lib/ai-orchestrator/orchestrator.ts:1).

## Files To Edit

### Primary Changes
1. **[`src/lib/providers/openrouter/client.ts`](src/lib/providers/openrouter/client.ts:19)** - Add timeout, retry logic, structured errors
2. **[`src/lib/ai-orchestrator/provider-router.ts`](src/lib/ai-orchestrator/provider-router.ts:6)** - Validate API key format and presence
3. **[`src/lib/api/studio-error.ts`](src/lib/api/studio-error.ts:1)** - Add error codes for OpenRouter failures

### Secondary Changes
4. **[`src/lib/ai-orchestrator/orchestrator.ts`](src/lib/ai-orchestrator/orchestrator.ts:155)** - Wrap OpenRouter calls with timeout guards
5. **[`src/lib/providers/openrouter/adapter.ts`](src/lib/providers/openrouter/adapter.ts:64)** - Handle adapter-level failures gracefully

## Files To Inspect

**Before editing:**
- [`src/lib/providers/openrouter/client.ts`](src/lib/providers/openrouter/client.ts:1) lines 19-42 (request method)
- [`src/lib/ai-orchestrator/orchestrator.ts`](src/lib/ai-orchestrator/orchestrator.ts:155) lines 155-210 (extractStyleRecipeWorkflow)
- [`src/lib/ai-orchestrator/orchestrator.ts`](src/lib/ai-orchestrator/orchestrator.ts:1) lines 250-350 (generateImageWorkflow)
- [`src/lib/ai-orchestrator/orchestrator.ts`](src/lib/ai-orchestrator/orchestrator.ts:1) lines 400-500 (submitVideoJobWorkflow)
- [`src/lib/providers/openrouter/adapter.ts`](src/lib/providers/openrouter/adapter.ts:67) lines 67-90 (repairStructuredJson)

**Dependency check:**
- [`src/lib/studio-services/image-service.ts`](src/lib/studio-services/image-service.ts:26) line 26 (extractStyleFromAsset)
- [`src/lib/studio-services/video-service.ts`](src/lib/studio-services/video-service.ts:39) line 39 (submitVideoJob)

## Impact Analysis

### Imports/Dependencies
- **Inbound:** [`image-service.ts`](src/lib/studio-services/image-service.ts:5), [`video-service.ts`](src/lib/studio-services/video-service.ts:3), [`settings-service.ts`](src/lib/studio-services/settings-service.ts:1) call orchestrator
- **Outbound:** [`orchestrator.ts`](src/lib/ai-orchestrator/orchestrator.ts:15) imports [`provider-router.ts`](src/lib/ai-orchestrator/provider-router.ts:6) which creates [`OpenRouterClient`](src/lib/providers/openrouter/client.ts:16)
- **Risk:** Changing error signatures in [`StudioError`](src/lib/api/studio-error.ts:1) may affect API route handlers

### Routes/API
- No direct route changes
- API handlers at [`app/api/image/*`](app/api/image/generate/route.ts:1) and [`app/api/video/*`](app/api/video/jobs/route.ts:1) consume orchestrator errors
- Client components expect error shape from [`StudioError`](src/lib/api/studio-error.ts:1)

### Config/Env
- **[`OPENROUTER_API_KEY`](.env.example:1)** - Add validation for format (sk-or-v1-...)
- **[`APP_BASE_URL`](.env.example:2)** - Used in OpenRouter headers, validate presence
- **[`NODE_ENV`](src/lib/ai-orchestrator/orchestrator.ts:110)** - Controls debug output

### Tests
- **Existing:** [`openrouter/adapter.test.ts`](src/lib/providers/openrouter/adapter.test.ts:1), [`cost-guard.test.ts`](src/lib/ai-orchestrator/cost-guard.test.ts:1)
- **Missing:** No tests for [`OpenRouterClient`](src/lib/providers/openrouter/client.ts:16) timeout/retry behavior
- **Missing:** No tests for orchestrator error propagation

### Docs
- **[`README.md`](README.md:94)** lines 94-99 - Document new error codes and retry behavior

## Implementation Plan

### Step 1: Add Timeout & Retry to OpenRouterClient
**File:** [`src/lib/providers/openrouter/client.ts`](src/lib/providers/openrouter/client.ts:19)

**Changes:**
- Add `timeout` parameter (default 30s for chat, 60s for video)
- Add `maxRetries` parameter (default 3)
- Implement exponential backoff (1s, 2s, 4s)
- Wrap fetch with `AbortController` for timeout
- Retry on 429, 500, 502, 503, 504
- Throw structured errors with retry count

**Assumptions:**
- Timeout should be configurable per request type
- Retry only on transient errors, not 4xx client errors
- Preserve original error message in structured response

### Step 2: Validate API Key Format
**File:** [`src/lib/ai-orchestrator/provider-router.ts`](src/lib/ai-orchestrator/provider-router.ts:7)

**Changes:**
- Check `OPENROUTER_API_KEY` starts with `sk-or-v1-`
- Throw clear error if format invalid
- Add warning if key looks like placeholder

**Assumptions:**
- OpenRouter keys follow `sk-or-v1-` prefix pattern
- Invalid key should fail fast before any API call

### Step 3: Add Error Codes to StudioError
**File:** [`src/lib/api/studio-error.ts`](src/lib/api/studio-error.ts:1)

**Changes:**
- Add `code` field (e.g., `OPENROUTER_TIMEOUT`, `OPENROUTER_RATE_LIMIT`)
- Add `retryable` boolean flag
- Add `retryAfter` number (seconds) for 429 responses

**Assumptions:**
- Client components can use `retryable` flag for UI feedback
- API routes can return `Retry-After` header from `retryAfter`

### Step 4: Wrap Orchestrator Calls with Timeout Guards
**File:** [`src/lib/ai-orchestrator/orchestrator.ts`](src/lib/ai-orchestrator/orchestrator.ts:184)

**Changes:**
- Wrap [`adapter.extractStyleRecipe()`](src/lib/ai-orchestrator/orchestrator.ts:185) in try-catch
- Wrap [`adapter.generateImage()`](src/lib/ai-orchestrator/orchestrator.ts:1) in try-catch
- Wrap [`adapter.submitVideoJob()`](src/lib/ai-orchestrator/orchestrator.ts:1) in try-catch
- Update job status to `failed` with clear error message
- Log structured error for debugging

**Assumptions:**
- Job records should capture failure reason for user visibility
- Failed jobs should not block subsequent operations

### Step 5: Add Graceful Degradation to Adapter
**File:** [`src/lib/providers/openrouter/adapter.ts`](src/lib/providers/openrouter/adapter.ts:67)

**Changes:**
- Add fallback for [`repairStructuredJson()`](src/lib/providers/openrouter/adapter.ts:67) failures
- Return partial result with warning if repair fails
- Log repair attempts for monitoring

**Assumptions:**
- Structured output repair is best-effort, not critical
- Partial results better than complete failure

## Verification

### Commands
```bash
# Run existing tests
cd /Users/oussama/Desktop/automate && npm run test

# Type check
cd /Users/oussama/Desktop/automate && npm run typecheck

# Build check
cd /Users/oussama/Desktop/automate && npm run build
```

### Manual Checks
1. **Timeout behavior:** Set `OPENROUTER_API_KEY` to valid key, trigger long-running request, verify timeout after 30s
2. **Retry behavior:** Simulate 429 response, verify 3 retries with exponential backoff
3. **Invalid API key:** Set malformed key, verify clear error message before API call
4. **Error propagation:** Trigger OpenRouter failure, verify job status updates to `failed` with reason

### Expected Outcomes
- All 14 existing tests pass
- No TypeScript errors
- Build completes successfully
- Error messages include actionable context (e.g., "OpenRouter timeout after 30s, retried 3 times")

## Open Questions

1. **Timeout values:** Should image generation have longer timeout than text completion? (Proposed: 30s text, 60s image, 120s video)
2. **Retry strategy:** Should retry count be configurable per operation mode (live_guarded vs live_full)?
3. **Rate limiting:** Should we implement client-side rate limiting to prevent 429 errors?
4. **Monitoring:** Should we track retry metrics for OpenRouter reliability analysis?

## Rollback Notes

**If errors increase after deployment:**
1. Revert [`src/lib/providers/openrouter/client.ts`](src/lib/providers/openrouter/client.ts:1) to remove retry logic
2. Keep timeout implementation (safer default)
3. Monitor error logs for root cause

**Safe rollback order:**
1. Revert Step 5 (adapter graceful degradation) - lowest risk
2. Revert Step 4 (orchestrator timeout guards) - medium risk
3. Revert Step 1 (client timeout/retry) - highest impact
4. Keep Steps 2-3 (validation & error codes) - no runtime risk

**Verification after rollback:**
```bash
cd /Users/oussama/Desktop/automate && npm run test && npm run build
```

## Next Bob Prompt

```
Review the OpenRouter client timeout and retry implementation in src/lib/providers/openrouter/client.ts. Verify:
1. Timeout values are appropriate for each operation type
2. Retry logic only triggers on transient errors (429, 5xx)
3. Exponential backoff prevents thundering herd
4. Error messages include retry count and timeout duration
5. AbortController cleanup prevents memory leaks

Also check orchestrator error handling in src/lib/ai-orchestrator/orchestrator.ts lines 184-210 for proper job status updates on failure.
```