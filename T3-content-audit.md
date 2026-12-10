# T3 — LLM Applications · Content Audit

> Source of truth: `src/content/tracks/t3.ts` (generated audit — readable view)
> contentVersion: **2026.09.7** · verifiedAt: **2026-09-23**
> Validation: `npm run validate:content` → **pass** · tests 113/113 ✓ · lint ✓ · tsc ✓

Track summary: **LLM Applications** (phase `core`, 3 weeks, prereq `T2`)
- Graduation bar: *ship an eval-backed LLM feature end to end*
- Job signal: *LLM Application Engineer*
- Modules: `t3-m1` … `t3-m8` (8 modules · 16 lessons · all lessons are 5-move runs: HOOK → MECHANISM → SEE IT → DO IT → VERIFY)

---

## Module t3-m1 — LLM APIs & SDKs

- Phase A · ~12 min/session · 3 sessions/week
- Outcome: *Call a model over the API with streaming, retries, and timeouts that survive production.*
- Artifact prompt: One line: the three SDK concerns that make an LLM call production-safe.

### Lessons

**L1 — Requests, streaming, retries** (6 min)
- Artifact prompt: One line: why streaming beats waiting for the whole reply.
- **HOOK** (callout · note) — The demo request always works. Then production happens: the queue spikes, the SDK retries four times with no backoff, and your bill does the same.
- **MECHANISM** (text) — An LLM call is a network call: it can hang, rate-limit, or fail mid-stream. Production-safe calls set a timeout, stream tokens as they arrive, and retry only the failures worth retrying with exponential backoff. A 429 or a transient 5xx retries; a 400 never will — retrying a validation error just bills you twice for the same mistake.
- **SEE IT** (example) — No timeout: the user waits 90 seconds and you pay for it. Too short a timeout: slow-but-valid replies fail. Stream + connect-timeout + generous read budget is the shape that survives.
- **DO IT** (code · bash) — Timeout, bounded retries, streaming: three lines, three habits.
- **VERIFY** (callout · tip) — Stream and time out first; make the first call production-shaped even when it is a demo. Retry only 429/5xx — a 400 is a bug, not a blip.

**L2 — Typed I/O and error handling** (5 min)
- Artifact prompt: One line: which HTTP classes are retryable and which are bugs.
- **HOOK** (callout · note) — The code awaited the model reply, then crashed because one key was spelled differently in production.
- **MECHANISM** (text) — Treat the API boundary like an untrusted edge: typed request/response models, an error taxonomy, and one recovery move per class. Timeout: retry with backoff. Rate-limit (429): slow down and respect Retry-After. Server (5xx): retry with backoff. Validation (4xx): fix the code. Mapping every failure to a move is what turns a crash into a sentence.
- **SEE IT** (example) — timeout → retry with backoff · 429 → back off + Retry-After · 5xx → retry · 4xx → fix the request. One table, printed, taped near the code.
- **DO IT** (code · python) — Every failure class has exactly one recovery move.
- **VERIFY** (callout · currentness) — 2026 SDKs ship typed clients and streaming by default, but the boundary still needs your timeouts and your error taxonomy.

### Practice
- **P1** (mcq · bloom 2) — Which failure classes deserve a retry? → *429 and transient 5xx* ✓
- **P2** (mcq · bloom 1) — Streaming an LLM reply is preferable because: → *The user sees progress while the reply forms* ✓

### Checkpoint — m1 gate — API call hygiene
- passBar `0.75` · seedPool `[263, 269, 271, 277]`
- I1 (mcq · bloom 2) — An LLM call is best treated as: → *A network call that can fail or hang*
- I2 (mcq · bloom 1) — A 429 response means: → *Back off and respect Retry-After*
- I3 (mcq · bloom 2) — Retrying a 400 validation error repeatedly is: → *A bug being paid for twice*
- **Application brief**: "Paste three CAPS tokens naming the production-safe call concerns: TIMEOUT, STREAM, RETRY."
- **Verifier** (regexes): `(?i)timeout` · `(?i)stream` · `(?i)retry` (3 pts total)

### Study card
- **Key terms**: timeout; streaming; backoff; error taxonomy
- **Cheat lines**:
  - An LLM call is a network call: timeouts and retries apply.
  - Retry 429 and 5xx with backoff; a 400 is a bug.
  - Stream first; the first token is the UX.
  - One recovery move per failure class — no guessing at 2am.
- **Run book**:
  1. Make one API call with a timeout, streaming, and max 3 retries.
  2. Trigger a 429 and verify backoff plus Retry-After handling.
  3. Write the error-taxonomy table for your own integration.
- **Pointers**:
  - OpenAI — Text generation guide → https://platform.openai.com/docs/guides/text-generation
  - OpenAI — Rate limits guide → https://platform.openai.com/docs/guides/rate-limits

### Field notes
- Every production incident without a timeout was a user waiting on nothing. *(field note: platform team, 2026)*
- Teams paste the error taxonomy into the on-call runbook, not the README. *(field note: SRE, 2026)*

---

## Module t3-m2 — Typed application design

- Phase A · ~12 min/session · 3 sessions/week
- Outcome: *Build typed contracts between your app and the model so bad output cannot reach logic.*
- Artifact prompt: One line: how a type doubles as both schema and validator.

### Lessons

**L1 — Contracts as types** (6 min)
- Artifact prompt: One line: why the type is the schema.
- **HOOK** (callout · note) — A teammate's parser worked on the happy path and melted on the second-most-likely shape. There was no type to stop it.
- **MECHANISM** (text) — Declare the model's output as typed models (pydantic-style). The same declaration is the schema the model formats against and the validator that checks the reply at the boundary. A name, a type, and a required flag catch at runtime what vibes never catch.
- **SEE IT** (code · python) — The type is the schema; the schema is the contract.
- **DO IT** (code · python) — Downstream code receives a checked object, not hope.
- **VERIFY** (callout · tip) — If your output has a shape, it has a type. Name it, type it, and validate it at the boundary — then logic can trust it.

**L2 — Validate on the way in and out** (5 min)
- Artifact prompt: One line naming the two gates: on the way in and on the way out.
- **HOOK** (callout · note) — The input was 'trusted' because it came from your own service. That word does a lot of work right up until it stops.
- **MECHANISM** (text) — Guards go on both edges. On the way in: validate the caller's payload with its own model. On the way out: validate the model's reply before it reaches logic. The same contract file drives both, so the schema is a single source of truth instead of two drifting copies.
- **SEE IT** (example) — Request model checks the caller's JSON. Response model checks the model's reply. Both reference the same classes; nothing drift-free is ever trusted.
- **DO IT** (code · python) — Validate at both edges; logic never sees unvalidated data.
- **VERIFY** (callout · currentness) — 2026 typed stacks validate models at runtime by default and share the schema across both gates.

### Practice
- **P1** (mcq · bloom 2) — A pydantic-style output type plays which roles? → *Schema the model targets and validator at the boundary* ✓
- **P2** (mcq · bloom 1) — The two validation gates are: → *On the way in (caller) and on the way out (model reply)* ✓

### Checkpoint — m2 gate — typed contracts
- passBar `0.75` · seedPool `[281, 283, 293, 307]`
- I1 (mcq · bloom 2) — The output type's double job is: → *Schema for the model and validator for the reply*
- I2 (mcq · bloom 3) — Why validate input from your own service too? → *Trust drifts; contracts do not*
- I3 (mcq · bloom 2) — Two copies of a schema in different files is: → *A drift risk that will desync*
- **Application brief**: "Paste one line naming the two validation gates in CAPS: INPUT for the caller's payload, OUTPUT for the model's reply."
- **Verifier** (regexes): `(?i)input` · `(?i)output` (2 pts total)

### Study card
- **Key terms**: typed contract; boundary validation; single source of truth; required field
- **Cheat lines**:
  - If it has a shape, it has a type.
  - The type is the schema; the schema is the contract.
  - Validate on the way in and on the way out.
  - Two schema copies in different files is a migration in progress.
- **Run book**:
  1. Define typed output for one model call and parse with model_validate.
  2. Add a request model that validates the caller's payload.
  3. Break the schema (missing field) and watch the validator catch it.
- **Pointers**:
  - Pydantic — latest docs → https://docs.pydantic.dev/latest/
  - OpenAI — Structured outputs guide → https://platform.openai.com/docs/guides/structured-outputs
  - JSON Schema — official site → https://json-schema.org/

### Field notes
- Parser crashes became rare the day the team typed every model reply. *(field note: LLM apps team, 2026)*
- The single shared schema file ended a month of drift bugs. *(field note: platform team, 2026)*

---

## Module t3-m3 — Production RAG

- Phase B · ~12 min/session · 3 sessions/week
- Outcome: *Compose chunk → embed → retrieve → re-rank → cite into a service and label an eval set for it.*
- Artifact prompt: One line: the five stages of the production retrieval chain.

### Lessons

**L1 — The retrieval chain** (6 min)
- Artifact prompt: One line: where latency and cost concentrate in the chain.
- **HOOK** (callout · note) — Vector search said 9/10 on the demo. The loader broke on the CSV, the index was stale, and the reranker was called on the whole corpus because it felt thorough.
- **MECHANISM** (text) — A production chain is explicit stages: loader → chunk → embed → index → hybrid retrieve → rerank top-k → cite. Each stage fails fast and is measurable on its own; latency concentrates where you re-score, and cost concentrates where you embed. Trace the chain step by step before you tune any stage.
- **SEE IT** (example) — load → chunk → embed once per corpus · index · query: hybrid top-20 (fast) → rerank top-3 (precise) → cite each. Each arrow has an owner and a metric.
- **DO IT** (code · bash) — The chain is debuggable only if each stage is visible.
- **VERIFY** (callout · tip) — A chain you cannot step-level trace is a chain you cannot debug. Instrument each stage before you tune it.

**L2 — Eval set construction** (5 min)
- Artifact prompt: One line: what each labeled query row contains.
- **HOOK** (callout · note) — The demo was luminous. Then someone asked how you know it works, and the room went quiet.
- **MECHANISM** (text) — A retrieval eval set is labeled queries: each row carries the query, the expected chunk ids that should surface, and the ground-truth answer. Score with hits@k or recall@k. Curate rows from real traffic and hard cases, version them like code, and re-run on every chain change.
- **SEE IT** (example) — query: 'how do refunds work for yearly plans?' · expected: ['chunk_104', 'chunk_112'] · answer: '…' — one row, fully checkable.
- **DO IT** (code · python) — A labeled set turns retrieval into a reproducible score.
- **VERIFY** (callout · currentness) — 2026 practice versions the eval set like code; a retrieval score without a labeled set is a rumor.

### Practice
- **P1** (mcq · bloom 2) — Where does per-query latency concentrate in the chain? → *The re-score: top-k retrieved wide, reranked narrow* ✓
- **P2** (mcq · bloom 1) — A retrieval eval set is: → *Labeled queries with expected chunks and answers* ✓

### Checkpoint — m3 gate — retrieval chain
- passBar `0.75` · seedPool `[311, 313, 317, 331]`
- I1 (mcq · bloom 1) — The production chain order is: → *load → chunk → embed → retrieve → rerank → cite*
- I2 (mcq · bloom 2) — A chain you cannot step-level trace is: → *One you cannot debug where it matters*
- I3 (mcq · bloom 2) — The score that proves retrieval quality is: → *hits@k or recall on labeled queries*
- **Application brief**: "Paste the retrieval chain in order with CAPS tokens: CHUNK EMBED RETRIEVE RERANK CITE."
- **Verifier** (regexes): `(?i)chunk` · `(?i)embed` · `(?i)retrieve` · `(?i)rerank` · `(?i)cite` (5 pts total)

### Study card
- **Key terms**: retrieval chain; hybrid top-k; rerank top-k; labeled eval set
- **Cheat lines**:
  - Instrument every stage before you tune any stage.
  - Embed once; reranking is the only per-query hot step.
  - A retrieval score without a labeled set is a rumor.
  - The citation is what makes the answer checkable.
- **Run book**:
  1. Draw the six-stage chain with a metric per arrow.
  2. Label 10 real queries with expected chunk ids.
  3. Compute hits@k and record the baseline before any tuning.
- **Pointers**:
  - Anthropic — Contextual retrieval → https://www.anthropic.com/news/contextual-retrieval
  - LangChain — documentation → https://python.langchain.com
  - OpenAI — Embeddings guide → https://platform.openai.com/docs/guides/embeddings

### Field notes
- The demo impressed until the labeled set existed; then it had a number. *(field note: RAG squad, 2026)*
- Stage-level traces settled a reranker debate in an afternoon. *(field note: platform team, 2026)*

---

## Module t3-m4 — Eval engineering

- Phase B · ~12 min/session · 3 sessions/week
- Outcome: *Build golden sets, binary and metric evals, and a regression gate that blocks bad changes.*
- Artifact prompt: One line: the difference between a binary check and a metric eval.

### Lessons

**L1 — Golden sets and metrics** (6 min)
- Artifact prompt: One line: what ships with every score so it can be reproduced.
- **HOOK** (callout · note) — The score went up 4 points. Nobody shipped the set or the run command, so it never happened again.
- **MECHANISM** (text) — Golden sets plus graders; graders are either binary checks (exact key present, schema passes) or metric evals (recall@k, cosine, speed). Store the set, the command, and the baseline in CI so every change re-runs the same score. A score without a set and a command is decorative.
- **SEE IT** (example) — Set: 40 golden cases, versioned. Command: `npm run eval:golden`. Baseline: 87%. Diff: +3. Reproduced by anyone, any machine.
- **DO IT** (code · bash) — Set + command + baseline = a regression gate, not a demo.
- **VERIFY** (callout · tip) — A golden set earns its keep the day it blocks a bad deploy. Ship the set before you ship the feature.

**L2 — LLM-as-judge, with caveats** (5 min)
- Artifact prompt: One line: the main risk of an LLM judge and its countermeasure.
- **HOOK** (callout · note) — A judge model voting on its own outputs rated itself first place, every single time.
- **MECHANISM** (text) — LLM judges are good for taste, tone, and coherence — second readers for flags a deterministic check can't compute. They can self-prefer, follow position bias, and drift with their own version. Countermeasures: a judge different from the model under test, shuffled orders, and a deterministic check that supersedes the judge on anything factual.
- **SEE IT** (example) — Judge grades tone on a 1–5 scale; a regex still vetoes 'no key, no amount, no hallucinated name'. The verdict is the deterministic veto, not the judge's vibe.
- **DO IT** (code · python) — Deterministic checks supersede the judge on anything factual.
- **VERIFY** (callout · currentness) — 2026 eval suites treat LLM judges as assistants with documented agreement rates, never as the sole gate.

### Practice
- **P1** (mcq · bloom 2) — A metric eval scores things like: → *recall@k, cosine similarity, speed* ✓
- **P2** (mcq · bloom 3) — An LLM judge should never be: → *The sole authority on a factual answer* ✓

### Checkpoint — m4 gate — eval gate
- passBar `0.75` · seedPool `[337, 347, 349, 353]`
- I1 (mcq · bloom 2) — A score is reproducible only when it ships with: → *The set, the command, and the baseline*
- I2 (mcq · bloom 1) — The job of the CI eval gate is to: → *Re-run the golden set and block regressions*
- I3 (mcq · bloom 2) — Judge bias countermeasures include: → *A different model, shuffled order, deterministic veto*
- **Application brief**: "Paste one line naming the two eval types in CAPS: GOLDEN for the frozen set, JUDGE for the LLM grader."
- **Verifier** (regexes): `(?i)golden` · `(?i)judge` (2 pts total)

### Study card
- **Key terms**: golden set; binary check; metric eval; LLM-as-judge
- **Cheat lines**:
  - Set + command + baseline = a gate; anything else is a demo.
  - Binary checks for facts; metric evals for magnitude.
  - A judge is a second reader, never the sole vote.
  - Deterministic checks supersede judges on anything factual.
- **Run book**:
  1. Freeze a 40-case golden set with a run command.
  2. Add one metric eval (recall@k) and one binary check.
  3. Wire the set into a CI gate and record a baseline.
- **Pointers**:
  - OpenAI — Working with evals → https://platform.openai.com/docs/guides/evals
  - Anthropic — Evaluating AI agents → https://www.anthropic.com/engineering/evaluating-ai-agents
  - OpenAI Evals (GitHub) → https://github.com/openai/evals

### Field notes
- The 4-point score became repeatable the day the set landed in CI. *(field note: eval squad, 2026)*
- Judge self-preference was caught by a deterministic veto nobody wanted to remove. *(field note: ML eng, 2026)*

---

## Module t3-m5 — Guardrails & safety

- Phase C · ~12 min/session · 3 sessions/week
- Outcome: *Layer input filters, output validators, and tool allowlists so a failure stays contained.*
- Artifact prompt: One line: the three layers that contain a model failure.

### Lessons

**L1 — Input/output filters** (6 min)
- Artifact prompt: One line: what each filter checks and where it runs.
- **HOOK** (callout · note) — The dataset was 'curated'. The model quoted a line that was never in the dataset and gave the guest a refund.
- **MECHANISM** (text) — Filters run at the edges, in code, before and after the model. Input filters: length caps, PII scanning, deny terms. Output filters: schema validation, allowed-action checks, forbidden-op checks. Each is cheap, deterministic, and tested. The model never has to be right alone — it has to survive a gauntlet.
- **SEE IT** (example) — request → length + PII + deny terms → model → schema + refund-flag + number-of-actions check → only then side effects.
- **DO IT** (code · python) — Deterministic guards with unit tests are the default posture.
- **VERIFY** (callout · tip) — Test the filters against the failure, not the happy path: what happens when a refund sneaks past the prompt?

**L2 — Red lines and injection defense** (5 min)
- Artifact prompt: One line: what a red-line rubric contains.
- **HOOK** (callout · note) — The red-team drill scored the bot a perfect 10 on politeness and a zero on refusal: it never said no to a single dangerous action.
- **MECHANISM** (text) — A red-line rubric is the explicit never-list: exactly which actions the system will not take, in testable prose. Defense-in-depth means the rubric is enforced in more than one place — a filter, an allowlist, a validator — so one bypass does not end the game. A red-team drill re-runs the never-list against the live system.
- **SEE IT** (example) — never: emit a refund above the cap · never: disclose another tenant's data · never: call a tool outside the allowlist. Each line is a test, not a promise.
- **DO IT** (code · bash) — Layers plus a drill: the rubric is enforced, not hoped for.
- **VERIFY** (callout · currentness) — 2026 security reviews read the never-list and the layer list first; OWASP keeps the shared vocabulary.

### Practice
- **P1** (mcq · bloom 2) — Filters live best: → *In code at the edges, before and after the model* ✓
- **P2** (mcq · bloom 2) — A red-line rubric is: → *The explicit never-list, enforced as tests* ✓

### Checkpoint — m5 gate — guardrails
- passBar `0.75` · seedPool `[359, 367, 373, 379]`
- I1 (mcq · bloom 1) — The three containment layers are: → *Input filters, output validators, tool allowlists*
- I2 (mcq · bloom 2) — A red-team drill is valuable because it: → *Re-runs the never-list against the live system*
- I3 (mcq · bloom 2) — Defense-in-depth means: → *More than one independent layer must break*
- **Application brief**: "Paste one line naming your two guardrail layers in CAPS: FILTER for the edge checks, REDLINE for the never-actions."
- **Verifier** (regexes): `(?i)filter` · `(?i)redline` (2 pts total)

### Study card
- **Key terms**: input filter; output validator; red-line rubric; defense-in-depth; red-team drill
- **Cheat lines**:
  - The prompt is a wish; the filter is code.
  - Never-list lines are tests, not promises.
  - Contain the failure at the edge, not in the vibe.
  - A drill proves the rubric; a happy path proves nothing.
- **Run book**:
  1. Add an input filter (length + PII) and an output validator.
  2. Write a 3-line red-line rubric, each line a test.
  3. Run the adversarial cases against a live system.
- **Pointers**:
  - OWASP GenAI Security Project → https://genai.owasp.org/
  - MCP — Model Context Protocol → https://modelcontextprotocol.io/
  - Pydantic — latest docs → https://docs.pydantic.dev/latest/

### Field notes
- The refund leak was closed by a validator, not an apology. *(field note: support bot, 2026)*
- The weekly drill's first run found three never-list gaps. *(field note: appsec, 2026)*

---

## Module t3-m6 — Cost & latency in prod

- Phase C · ~12 min/session · 3 sessions/week
- Outcome: *Meter cost and latency per request and spend the budget where quality moves.*
- Artifact prompt: One line: the two levers that cut cost without touching quality.

### Lessons

**L1 — Budgets in code** (6 min)
- Artifact prompt: One line: how a per-request budget is enforced.
- **HOOK** (callout · note) — The invoice looked fine until the per-user request count was multiplied by the session length. Then it looked like a mistake.
- **MECHANISM** (text) — Cost is code, not accounting: a per-request budget cap that the call literally cannot exceed, a cache hit path for repeated prefixes, and prompt compression for fat contexts. Meter actual usage per request and aggregate it weekly, or the first number you see is the invoice.
- **SEE IT** (example) — A request hits the cap: use the cached prefix, trim scoped data, or route to the small model. Budgets live at the call site where the decision is being made.
- **DO IT** (code · python) — The cap is enforced where the call is made, not at billing time.
- **VERIFY** (callout · tip) — Meter request-level tokens in the log. The first budget you can measure is the first budget you can defend.

**L2 — Batching and tiering** (5 min)
- Artifact prompt: One line: why a loop of one-at-a-time calls is the real bottleneck.
- **HOOK** (callout · note) — Classifying 200 items one at a time in a loop. The loop was the bottleneck, not the model.
- **MECHANISM** (text) — Batch or parallelize independent calls to hide latency; tier the model by difficulty so cheap tasks never borrow the expensive model; measure p95, not the mean, because a mean hides your slowest 5%. Each lever is measured alone or you cannot tell which one moved the number.
- **SEE IT** (example) — classify/filter → small model. compose/reason → large model, <5% of traffic. Same eval, lower bill, p95 steady.
- **DO IT** (code · bash) — Independent calls run concurrently; p95 is what users feel.
- **VERIFY** (callout · currentness) — 2026 providers expose token and latency fields per response; teams cut cost by measured tiering, not vibes.

### Practice
- **P1** (mcq · bloom 2) — The two levers that cut cost without touching quality: → *Caching stable prefixes and tiering by task* ✓
- **P2** (mcq · bloom 1) — Latency should be reported as: → *p95, because the tail is what users feel* ✓

### Checkpoint — m6 gate — cost & latency
- passBar `0.75` · seedPool `[383, 389, 397, 401]`
- I1 (mcq · bloom 2) — A per-request cost cap belongs: → *At the call site, enforced in code*
- I2 (mcq · bloom 2) — The one-at-a-time loop is the real latency problem because: → *Independent calls can run concurrently*
- I3 (mcq · bloom 3) — Tiering by difficulty works because: → *Easy tasks borrow a cheaper model, holding the eval*
- **Application brief**: "Paste one line naming the two money levers in CAPS: CACHE for prefix reuse, TIER for model routing by difficulty."
- **Verifier** (regexes): `(?i)cache` · `(?i)tier` (2 pts total)

### Study card
- **Key terms**: per-request budget; prompt caching; model tiering; p95 latency
- **Cheat lines**:
  - The invoice is not the first place cost should appear.
  - Cap at the call site; meter in the log.
  - Parallelize independent calls; time them by p95.
  - Tier by difficulty, and let the eval swear the quality holds.
- **Run book**:
  1. Log tokens per request and enforce a per-request cap.
  2. Parallelize an independent loop and measure p95 before/after.
  3. Route easy asks to a smaller model and re-run the eval.
- **Pointers**:
  - OpenAI — Prompt caching guide → https://platform.openai.com/docs/guides/prompt-caching
  - OpenAI — Rate limits guide → https://platform.openai.com/docs/guides/rate-limits
  - OpenAI — Models → https://platform.openai.com/docs/models

### Field notes
- The invoice shock ended the day per-request tokens hit the logs. *(field note: platform team, 2026)*
- The tier table is an eval artifact; every move ships a score delta. *(field note: ML eng, 2026)*

---

## Module t3-m7 — Deployment (API + observability)

- Phase D · ~12 min/session · 3 sessions/week
- Outcome: *Ship the LLM feature behind authenticated, rate-capped endpoints with logs and traces.*
- Artifact prompt: One line: the two things a deployed endpoint must prove before it is trusted.

### Lessons

**L1 — Auth, rate caps, secure endpoint** (6 min)
- Artifact prompt: One line: what changes when an endpoint gains auth and caps.
- **HOOK** (callout · note) — The endpoint had no auth because it was 'internal'. It was on the public internet, and it was billed by the caller.
- **MECHANISM** (text) — A deployed LLM endpoint needs an identity check (API key or per-tenant token), a rate cap per caller so no single tenant drains the budget, input validation at the edge, and a health route. Never log secrets; redact, truncate, and tag requests with an id you can trace.
- **SEE IT** (code · python) — Identity, caps, and a health route are the bar.
- **DO IT** (code · bash) — Reachable, authenticated, metered, and traceable.
- **VERIFY** (callout · tip) — Auth plus caps plus a health route: an endpoint that has all three is deployable; an endpoint missing one is a demo.

**L2 — Logs and traces** (5 min)
- Artifact prompt: One line: the fields a useful LLM log line contains.
- **HOOK** (callout · note) — A user said the answer was wrong. The logs had a status code and nothing else — no prompt, no model, no trace.
- **MECHANISM** (text) — Observability is the debug tool of last resort: request ids, structured logs with token counts and cost, and a trace linking prompt → model → outcome. Correlate a bad answer back to the exact prompt and model version that produced it. Without the provenance, a complaint is a dead end.
- **SEE IT** (example) — `req=7f3a model=gpt-5.2 prompt_v=3 tokens=412 cost=0.0041 code=200 ms=812` — a complaint can now be replayed and diffed.
- **DO IT** (code · bash) — Provenance per request is what turns a complaint into a fix.
- **VERIFY** (callout · currentness) — 2026 stacks ship OpenTelemetry-style traces by default; the team that cannot trace a bad answer is flying blind.

### Practice
- **P1** (mcq · bloom 2) — A deployable LLM endpoint has at minimum: → *Auth, rate caps, input validation, health route* ✓
- **P2** (mcq · bloom 3) — The point of a per-request trace is to: → *Replay a bad answer back to prompt/model/version* ✓

### Checkpoint — m7 gate — ship behind rails
- passBar `0.75` · seedPool `[409, 419, 421, 431]`
- I1 (mcq · bloom 2) — Rate caps per caller exist to: → *Stop one tenant draining the shared budget*
- I2 (mcq · bloom 2) — Secrets in logs are prevented by: → *Never logging raw keys, redacting and labeling*
- I3 (mcq · bloom 2) — A bad answer with no trace is: → *A complaint that cannot be replayed*
- **Application brief**: "Paste one line naming the two deployment rails in CAPS: AUTH for the identity check, TRACE for the per-request provenance."
- **Verifier** (regexes): `(?i)auth` · `(?i)trace` (2 pts total)

### Study card
- **Key terms**: per-tenant cap; health route; request id; trace provenance
- **Cheat lines**:
  - Auth, caps, validation, health — in that completeness.
  - Never log keys; log ids, redacted, labeled.
  - A complaint without a trace is a dead end.
  - The link prompt -> model -> reply is the debug tool.
- **Run book**:
  1. Stand up an authenticated endpoint with a health route and per-caller caps.
  2. Add a request id and structured log line with tokens and cost.
  3. Replay one logged request end-to-end against its trace.
- **Pointers**:
  - FastAPI — documentation → https://fastapi.tiangolo.com/
  - Langfuse — observability → https://langfuse.com/
  - OpenAI — Rate limits guide → https://platform.openai.com/docs/guides/rate-limits

### Field notes
- Auth was added after a weekend of mystery billing, not before. *(field note: platform team, 2026)*
- The first replayed trace closed a week-long 'wrong answer' debate. *(field note: support bot, 2026)*

---

## Module t3-m8 — Model ops

- Phase D · ~12 min/session · 3 sessions/week
- Outcome: *Pin model versions, canary rollouts, roll back, and rehearse incidents.*
- Artifact prompt: One line: the difference between a pinned version and a floating latest.

### Lessons

**L1 — Versioning and canaries** (6 min)
- Artifact prompt: One line: how a canary reveals a bad model before it ships.
- **HOOK** (callout · note) — The provider's 'latest' model changed behavior overnight and the eval dropped five points. Nobody could say which model had been serving traffic.
- **MECHANISM** (text) — Pin the model version in the request and record it in the trace. Roll out changes through a canary: run the new model on shadow traffic, compare eval scores, then shift a small traffic slice before full. A version you cannot name is a version you cannot roll back.
- **SEE IT** (example) — shadow (score offline) → 5% canary (watch eval + p95) → 50% → 100%. Each rung gated on the same golden set, so a bad model stops being a Friday surprise.
- **DO IT** (code · bash) — A pinned version plus a rollout ladder is revertable by design.
- **VERIFY** (callout · tip) — If you cannot name the serving model and version from the trace, you do not have model ops yet.

**L2 — Rollback and incident drills** (5 min)
- Artifact prompt: One line: why rollback is a motion, not a migration.
- **HOOK** (callout · note) — Rollback required a 20-line migration, a cache flush, and the on-call's optimism. Nobody wants to be the one who finds that out at 3am.
- **MECHANISM** (text) — Rollback is a one-motion action: flip the pinned version back (a flag or a tag), never a re-training or a migration. An incident template captures what changed, which model and prompt version, timeout, and the score delta. Rehearse rollback like a fire drill so the motion is muscle memory.
- **SEE IT** (example) — Symptom: eval -5 · version: prompt v4, model m@date · action: pin back to prior tag · verify: score returns, p95 flat · log: one line. The card makes 3am boring.
- **DO IT** (code · bash) — A pinned tag makes rollback a one-line motion.
- **VERIFY** (callout · currentness) — 2026 platforms version prompts and models explicitly and rehearse rollback; the team that drills it ships calmer.

### Practice
- **P1** (mcq · bloom 2) — Rolling out a new model version ideally starts with: → *Shadow traffic scored against the same eval* ✓
- **P2** (mcq · bloom 2) — A good rollback is: → *A tag flip back to a pinned version* ✓

### Checkpoint — m8 gate — model ops
- passBar `0.75` · seedPool `[433, 439, 443, 449]`
- I1 (mcq · bloom 2) — Floating 'latest' is dangerous because: → *Behavior changes without a versioned record*
- I2 (mcq · bloom 2) — The rollout ladder stops a bad model by: → *Gating each rung on the same eval set*
- I3 (mcq · bloom 2) — An incident template captures: → *What changed, versions, timeout, and the score delta*
- **Application brief**: "Paste one line naming the two ops motions in CAPS: PIN for the pinned version, ROLLBACK for the revert motion."
- **Verifier** (regexes): `(?i)pin` · `(?i)rollback` (2 pts total)

### Study card
- **Key terms**: pinned version; canary; rollback motion; incident template
- **Cheat lines**:
  - A version you cannot name is a version you cannot roll back.
  - Shadow first, canary second, full only when the eval agrees.
  - Rollback is a tag flip, not a migration.
  - Rehearse rollback until 3am is boring.
- **Run book**:
  1. Pin a model version and record it in the trace.
  2. Run a shadow rollout and diff the eval scores.
  3. Simulate a regression and execute the one-line rollback.
- **Pointers**:
  - OpenAI — Models → https://platform.openai.com/docs/models
  - Anthropic — Building effective agents → https://www.anthropic.com/research/building-effective-agents
  - Langfuse — observability → https://langfuse.com/

### Field notes
- The five-point drop ended the night the trace could name the version. *(field note: ML eng, 2026)*
- The rollback drill made a real 3am revert a two-line diff. *(field note: SRE, 2026)*

---

## Audit summary

| Module | Phase | Lessons | Practices | Checkpoint items | Key terms | Cheat lines | Run book | Pointers |
|---|---|---|---|---|---|---|---|---|
| t3-m1 | A | 2 | 2 | 3 | 4 | 4 | 3 | 2 |
| t3-m2 | A | 2 | 2 | 3 | 4 | 4 | 3 | 3 |
| t3-m3 | B | 2 | 2 | 3 | 4 | 4 | 3 | 3 |
| t3-m4 | B | 2 | 2 | 3 | 4 | 4 | 3 | 3 |
| t3-m5 | C | 2 | 2 | 3 | 5 | 4 | 3 | 3 |
| t3-m6 | C | 2 | 2 | 3 | 4 | 4 | 3 | 3 |
| t3-m7 | D | 2 | 2 | 3 | 4 | 4 | 3 | 3 |
| t3-m8 | D | 2 | 2 | 3 | 4 | 4 | 3 | 3 |

Totals: **8 modules · 16 lessons · 16 practices · 8 checkpoints (24 items) · 8 study cards · 33 key terms · 32 cheat lines · 24 run-book steps · 23 study pointers**
