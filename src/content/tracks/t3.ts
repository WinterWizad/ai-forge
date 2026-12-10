import type { ContentModule } from "@/types";

const VERIFIED = "2026-09-23";

export const t3Modules: ContentModule[] = [
  {
    id: "t3-m1",
    trackId: "T3",
    phase: "A",
    title: "LLM APIs & SDKs",
    outcome:
      "Call a model over the API with streaming, retries, and timeouts that survive production.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt:
      "One line: the three SDK concerns that make an LLM call production-safe.",
    lessons: [
      {
        id: "t3-m1-l1",
        order: 1,
        title: "Requests, streaming, retries",
        minutes: 6,
        oneLineArtifactPrompt: "One line: why streaming beats waiting for the whole reply.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The demo request always works. Then production happens: the queue spikes, the SDK retries four times with no backoff, and your bill does the same.",
          },
          {
            kind: "text",
            text: "MECHANISM — An LLM call is a network call: it can hang, rate-limit, or fail mid-stream. Production-safe calls set a timeout, stream tokens as they arrive, and retry only the failures worth retrying with exponential backoff. A 429 or a transient 5xx retries; a 400 never will — retrying a validation error just bills you twice for the same mistake.",
          },
          {
            kind: "example",
            title: "SEE IT — The timeout triangle",
            body: "No timeout: the user waits 90 seconds and you pay for it. Too short a timeout: slow-but-valid replies fail. Stream + connect-timeout + generous read budget is the shape that survives.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — shape the first call like production\nclient = model_client(timeout=60, max_retries=3)\nframes = []\nfor part in client.stream(prompt):    # first token fast\n    frames.append(part)\nreply = "".join(frames)',
            caption: "Timeout, bounded retries, streaming: three lines, three habits.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — Stream and time out first; make the first call production-shaped even when it is a demo. Retry only 429/5xx — a 400 is a bug, not a blip.",
          },
        ],
      },
      {
        id: "t3-m1-l2",
        order: 2,
        title: "Typed I/O and error handling",
        minutes: 5,
        oneLineArtifactPrompt: "One line: which HTTP classes are retryable and which are bugs.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The code awaited the model reply, then crashed because one key was spelled differently in production.",
          },
          {
            kind: "text",
            text: "MECHANISM — Treat the API boundary like an untrusted edge: typed request/response models, an error taxonomy, and one recovery move per class. Timeout: retry with backoff. Rate-limit (429): slow down and respect Retry-After. Server (5xx): retry with backoff. Validation (4xx): fix the code. Mapping every failure to a move is what turns a crash into a sentence.",
          },
          {
            kind: "example",
            title: "SEE IT — The error taxonomy",
            body: "timeout → retry with backoff · 429 → back off + Retry-After · 5xx → retry · 4xx → fix the request. One table, printed, taped near the code.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — map each class to a move\nif err.is_timeout or err.status >= 500:\n    attempt backoff_retry()\nelif err.status == 429:\n    sleep(retry_after) and retry once\nelse:\n    raise ValueError("request or schema bug")',
            caption: "Every failure class has exactly one recovery move.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 SDKs ship typed clients and streaming by default, but the boundary still needs your timeouts and your error taxonomy.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t3-m1-p1",
        kind: "mcq",
        prompt: "Which failure classes deserve a retry?",
        options: [
          { text: "429 and transient 5xx", correct: true },
          { text: "400 validation errors", correct: false },
          { text: "Client-side typos", correct: false },
          { text: "Every error, every time", correct: false },
        ],
        hints: ["Rate limits and server blips recover.", "Retrying a bug just bills twice."],
        explode: "Retry 429/5xx with backoff; 4xx are bugs, not blips.",
        bloom: 2,
      },
      {
        id: "t3-m1-p2",
        kind: "mcq",
        prompt: "Streaming an LLM reply is preferable because:",
        options: [
          { text: "The user sees progress while the reply forms", correct: true },
          { text: "It makes the model smarter", correct: false },
          { text: "It bypasses content filters", correct: false },
          { text: "It disables retries", correct: false },
        ],
        hints: ["First token fast matters.", "The whole reply still arrives."],
        explode: "Streaming surfaces progress and makes long replies tolerable.",
        bloom: 1,
      },
    ],
    checkpoint: {
      id: "t3-m1-c1",
      title: "m1 gate — API call hygiene",
      items: [
        {
          id: "t3-m1-c1-i1",
          kind: "mcq",
          prompt: "An LLM call is best treated as:",
          options: [
            { text: "A network call that can fail or hang", correct: true },
            { text: "A synchronous local function", correct: false },
            { text: "An atomic, infallible return", correct: false },
            { text: "A database write", correct: false },
          ],
          hints: ["It crosses a wire.", "Failures are the default, not the exception."],
          explode: "It is a network call: timeouts, rate limits, and streams apply.",
          bloom: 2,
        },
        {
          id: "t3-m1-c1-i2",
          kind: "mcq",
          prompt: "A 429 response means:",
          options: [
            { text: "Back off and respect Retry-After", correct: true },
            { text: "Fix a schema bug", correct: false },
            { text: "Switch to another provider forever", correct: false },
            { text: "Retry immediately 10 times", correct: false },
          ],
          hints: ["You are being throttled.", "Client respects the limit."],
          explode: "A 429 asks you to slow down — retry with backoff, honor Retry-After.",
          bloom: 1,
        },
        {
          id: "t3-m1-c1-i3",
          kind: "mcq",
          prompt: "Retrying a 400 validation error repeatedly is:",
          options: [
            { text: "A bug being paid for twice", correct: true },
            { text: "Correct resilience practice", correct: false },
            { text: "Required by the SDK", correct: false },
            { text: "How you warm the token cache", correct: false },
          ],
          hints: ["A 400 will never succeed.", "The request itself is wrong."],
          explode: "4xx never recovers; fix the request, do not retry it.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [263, 269, 271, 277],
      application: {
        brief: [
          "Paste three CAPS tokens naming the production-safe call concerns: TIMEOUT, STREAM, RETRY.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)timeout", label: "timeout named", points: 1 },
            { re: "(?i)stream", label: "streaming named", points: 1 },
            { re: "(?i)retry", label: "retry named", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "timeout", def: "the deadline that keeps a hanging call from becoming a hanging user" },
        { term: "streaming", def: "receiving tokens as they are generated instead of waiting for the whole reply" },
        { term: "backoff", def: "delaying between retries so a stressed service can recover" },
        { term: "error taxonomy", def: "mapping every failure class to exactly one recovery move" },
      ],
      cheatLines: [
        "An LLM call is a network call: timeouts and retries apply.",
        "Retry 429 and 5xx with backoff; a 400 is a bug.",
        "Stream first; the first token is the UX.",
        "One recovery move per failure class — no guessing at 2am.",
      ],
      runBook: [
        "Make one API call with a timeout, streaming, and max 3 retries.",
        "Trigger a 429 and verify backoff plus Retry-After handling.",
        "Write the error-taxonomy table for your own integration.",
      ],
      pointers: [
        {
          label: "OpenAI — Text generation guide",
          href: "https://platform.openai.com/docs/guides/text-generation",
          why: "The request/streaming model contract in the canonical docs.",
        },
        {
          label: "OpenAI — Rate limits guide",
          href: "https://platform.openai.com/docs/guides/rate-limits",
          why: "429 behavior, Retry-After, and tiered limits.",
        },
      ],
    },
    fieldNotes: [
      { takeaway: "Every production incident without a timeout was a user waiting on nothing.", source: "field note: platform team, 2026" },
      { takeaway: "Teams paste the error taxonomy into the on-call runbook, not the README.", source: "field note: SRE, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "2026 model-API conventions (OpenAI text/rate-limit docs)",
      whatChanged: "2026.09.6: T3 authored — 8 modules, every lesson a 5-move run (hook/mechanism/see-it/do-it/verify) with a study card per module.",
    },
  },
  {
    id: "t3-m2",
    trackId: "T3",
    phase: "A",
    title: "Typed application design",
    outcome:
      "Build typed contracts between your app and the model so bad output cannot reach logic.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt:
      "One line: how a type doubles as both schema and validator.",
    lessons: [
      {
        id: "t3-m2-l1",
        order: 1,
        title: "Contracts as types",
        minutes: 6,
        oneLineArtifactPrompt: "One line: why the type is the schema.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — A teammate's parser worked on the happy path and melted on the second-most-likely shape. There was no type to stop it.",
          },
          {
            kind: "text",
            text: "MECHANISM — Declare the model's output as typed models (pydantic-style). The same declaration is the schema the model formats against and the validator that checks the reply at the boundary. A name, a type, and a required flag catch at runtime what vibes never catch.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# SEE IT — one class, two jobs\nclass SalesReport(BaseModel):\n    date: date\n    total: float\n    regions: list[str]    # required fields lock the shape',
            caption: "The type is the schema; the schema is the contract.",
          },
          {
            kind: "code",
            lang: "python",
            code: "# DO IT — parse and validate in one move\nreport: SalesReport = SalesReport.model_validate(model_reply)\n# fields, types, and required set are enforced by the class itself",
            caption: "Downstream code receives a checked object, not hope.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If your output has a shape, it has a type. Name it, type it, and validate it at the boundary — then logic can trust it.",
          },
        ],
      },
      {
        id: "t3-m2-l2",
        order: 2,
        title: "Validate on the way in and out",
        minutes: 5,
        oneLineArtifactPrompt: "One line naming the two gates: on the way in and on the way out.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The input was 'trusted' because it came from your own service. That word does a lot of work right up until it stops.",
          },
          {
            kind: "text",
            text: "MECHANISM — Guards go on both edges. On the way in: validate the caller's payload with its own model. On the way out: validate the model's reply before it reaches logic. The same contract file drives both, so the schema is a single source of truth instead of two drifting copies.",
          },
          {
            kind: "example",
            title: "SEE IT — The double gate",
            body: "Request model checks the caller's JSON. Response model checks the model's reply. Both reference the same classes; nothing drift-free is ever trusted.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — two gates, one source of truth\nreq = InboxQuery.model_validate(request_json)   # gate 1: caller\ndraft = Draft.model_validate(model_reply)        # gate 2: model\nsave(draft)                                       # now safe to act on',
            caption: "Validate at both edges; logic never sees unvalidated data.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 typed stacks validate models at runtime by default and share the schema across both gates.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t3-m2-p1",
        kind: "mcq",
        prompt: "A pydantic-style output type plays which roles?",
        options: [
          { text: "Schema the model targets and validator at the boundary", correct: true },
          { text: "Only documentation for humans", correct: false },
          { text: "A database table", correct: false },
          { text: "A replacement for evals", correct: false },
        ],
        hints: ["One declaration, two jobs.", "Contract + runtime check."],
        explode: "The type is both the format contract and the boundary validator.",
        bloom: 2,
      },
      {
        id: "t3-m2-p2",
        kind: "mcq",
        prompt: "The two validation gates are:",
        options: [
          { text: "On the way in (caller) and on the way out (model reply)", correct: true },
          { text: "At the database and at the cache", correct: false },
          { text: "The linter and the formatter", correct: false },
          { text: "The prompt and the error log", correct: false },
        ],
        hints: ["Both edges of the model call.", "Share one schema."],
        explode: "Guard the request and the reply with the same contract.",
        bloom: 1,
      },
    ],
    checkpoint: {
      id: "t3-m2-c1",
      title: "m2 gate — typed contracts",
      items: [
        {
          id: "t3-m2-c1-i1",
          kind: "mcq",
          prompt: "The output type's double job is:",
          options: [
            { text: "Schema for the model and validator for the reply", correct: true },
            { text: "Table and index", correct: false },
            { text: "Log and metric", correct: false },
            { text: "Role and constraint in a prompt", correct: false },
          ],
          hints: ["Format contract + runtime check.", "One source of truth."],
          explode: "Type = schema + validator, from a single declaration.",
          bloom: 2,
        },
        {
          id: "t3-m2-c1-i2",
          kind: "mcq",
          prompt: "Why validate input from your own service too?",
          options: [
            { text: "Trust drifts; contracts do not", correct: true },
            { text: "It makes the service slower", correct: false },
            { text: "To hide the schema", correct: false },
            { text: "Because evals need it", correct: false },
          ],
          hints: ["Internal does not mean frozen.", "Check at the edge anyway."],
          explode: "Validate at the edge even for internal callers — cheap insurance.",
          bloom: 3,
        },
        {
          id: "t3-m2-c1-i3",
          kind: "mcq",
          prompt: "Two copies of a schema in different files is:",
          options: [
            { text: "A drift risk that will desync", correct: true },
            { text: "The recommended pattern", correct: false },
            { text: "Required for streaming", correct: false },
            { text: "A security feature", correct: false },
          ],
          hints: ["One source of truth.", "Two copies = two futures."],
          explode: "A single shared schema keeps both gates honest.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [281, 283, 293, 307],
      application: {
        brief: [
          "Paste one line naming the two validation gates in CAPS: INPUT for the caller's payload, OUTPUT for the model's reply.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)input", label: "input gate named", points: 1 },
            { re: "(?i)output", label: "output gate named", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "typed contract", def: "a declaration that is both the output schema and the boundary validator" },
        { term: "boundary validation", def: "checking data as it crosses each edge, before logic trusts it" },
        { term: "single source of truth", def: "one schema file driving both the request and the response gate" },
        { term: "required field", def: "a field that must be present, enforced by the type, not the tone" },
      ],
      cheatLines: [
        "If it has a shape, it has a type.",
        "The type is the schema; the schema is the contract.",
        "Validate on the way in and on the way out.",
        "Two schema copies in different files is a migration in progress.",
      ],
      runBook: [
        "Define typed output for one model call and parse with model_validate.",
        "Add a request model that validates the caller's payload.",
        "Break the schema (missing field) and watch the validator catch it.",
      ],
      pointers: [
        {
          label: "Pydantic — latest docs",
          href: "https://docs.pydantic.dev/latest/",
          why: "The de facto typed validation layer for model output.",
        },
        {
          label: "OpenAI — Structured outputs guide",
          href: "https://platform.openai.com/docs/guides/structured-outputs",
          why: "Making the model respect the schema server-side.",
        },
        {
          label: "JSON Schema — official site",
          href: "https://json-schema.org/",
          why: "The schema language underlying the contracts.",
        },
      ],
    },
    fieldNotes: [
      { takeaway: "Parser crashes became rare the day the team typed every model reply.", source: "field note: LLM apps team, 2026" },
      { takeaway: "The single shared schema file ended a month of drift bugs.", source: "field note: platform team, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "2026 pydantic v2 / structured-output conventions",
      whatChanged: "2026.09.6: T3 authored — 8 modules, every lesson a 5-move run (hook/mechanism/see-it/do-it/verify) with a study card per module.",
    },
  },
  {
    id: "t3-m3",
    trackId: "T3",
    phase: "B",
    title: "Production RAG",
    outcome:
      "Compose chunk → embed → retrieve → re-rank → cite into a service and label an eval set for it.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt:
      "One line: the five stages of the production retrieval chain.",
    lessons: [
      {
        id: "t3-m3-l1",
        order: 1,
        title: "The retrieval chain",
        minutes: 6,
        oneLineArtifactPrompt: "One line: where latency and cost concentrate in the chain.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Vector search said 9/10 on the demo. The loader broke on the CSV, the index was stale, and the reranker was called on the whole corpus because it felt thorough.",
          },
          {
            kind: "text",
            text: "MECHANISM — A production chain is explicit stages: loader → chunk → embed → index → hybrid retrieve → rerank top-k → cite. Each stage fails fast and is measurable on its own; latency concentrates where you re-score, and cost concentrates where you embed. Trace the chain step by step before you tune any stage.",
          },
          {
            kind: "example",
            title: "SEE IT — The stage map",
            body: "load → chunk → embed once per corpus · index · query: hybrid top-20 (fast) → rerank top-3 (precise) → cite each. Each arrow has an owner and a metric.",
          },
          {
            kind: "code",
            lang: "bash",
            code: "# DO IT — compose, then measure each stage\nquery -> hybrid_top_k(20) -> rerank(top3) -> cite(each)\n# log per-stage latency: embed once, rerank is the only hot re-score",
            caption: "The chain is debuggable only if each stage is visible.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — A chain you cannot step-level trace is a chain you cannot debug. Instrument each stage before you tune it.",
          },
        ],
      },
      {
        id: "t3-m3-l2",
        order: 2,
        title: "Eval set construction",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what each labeled query row contains.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The demo was luminous. Then someone asked how you know it works, and the room went quiet.",
          },
          {
            kind: "text",
            text: "MECHANISM — A retrieval eval set is labeled queries: each row carries the query, the expected chunk ids that should surface, and the ground-truth answer. Score with hits@k or recall@k. Curate rows from real traffic and hard cases, version them like code, and re-run on every chain change.",
          },
          {
            kind: "example",
            title: "SEE IT — One labeled row",
            body: "query: 'how do refunds work for yearly plans?' · expected: ['chunk_104', 'chunk_112'] · answer: '…' — one row, fully checkable.",
          },
          {
            kind: "code",
            lang: "python",
            code: "# DO IT — hits@k from the labeled set\nfor row in labeled:\n    top = retrieve(row.query)[:k]\n    score += any(c in top for c in row.expected)\nprint(score / len(labeled))   # the number the demo lacked",
            caption: "A labeled set turns retrieval into a reproducible score.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 practice versions the eval set like code; a retrieval score without a labeled set is a rumor.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t3-m3-p1",
        kind: "mcq",
        prompt: "Where does per-query latency concentrate in the chain?",
        options: [
          { text: "The re-score: top-k retrieved wide, reranked narrow", correct: true },
          { text: "The loader (it never runs per query)", correct: false },
          { text: "The citation check", correct: false },
          { text: "The file format", correct: false },
        ],
        hints: ["Embedding is mostly one-time.", "Reranking is the per-query hot step."],
        explode: "Retrieve wide cheaply, rerank only the few; that is where latency concentrates.",
        bloom: 2,
      },
      {
        id: "t3-m3-p2",
        kind: "mcq",
        prompt: "A retrieval eval set is:",
        options: [
          { text: "Labeled queries with expected chunks and answers", correct: true },
          { text: "A spreadsheet of URLs", correct: false },
          { text: "The model's training data", correct: false },
          { text: "The reranker's weights", correct: false },
        ],
        hints: ["Ground truth per row.", "Checkable by machine."],
        explode: "Labeled queries + expected chunk ids = a scoring eval set.",
        bloom: 1,
      },
    ],
    checkpoint: {
      id: "t3-m3-c1",
      title: "m3 gate — retrieval chain",
      items: [
        {
          id: "t3-m3-c1-i1",
          kind: "mcq",
          prompt: "The production chain order is:",
          options: [
            { text: "load → chunk → embed → retrieve → rerank → cite", correct: true },
            { text: "cite → rerank → embed → chunk → load", correct: false },
            { text: "embed → load → cite → chunk → retrieve", correct: false },
            { text: "rerank → retrieve → embed → load → cite", correct: false },
          ],
          hints: ["Prepare units first.", "Re-score near the end."],
          explode: "load → chunk → embed → retrieve → rerank → cite is the stage order.",
          bloom: 1,
        },
        {
          id: "t3-m3-c1-i2",
          kind: "mcq",
          prompt: "A chain you cannot step-level trace is:",
          options: [
            { text: "One you cannot debug where it matters", correct: true },
            { text: "Always faster", correct: false },
            { text: "Already optimized", correct: false },
            { text: "The secure choice", correct: false },
          ],
          hints: ["Instrument each stage.", "Blind tuning is guessing."],
          explode: "Visible stages are debuggable stages.",
          bloom: 2,
        },
        {
          id: "t3-m3-c1-i3",
          kind: "mcq",
          prompt: "The score that proves retrieval quality is:",
          options: [
            { text: "hits@k or recall on labeled queries", correct: true },
            { text: "How many chunks exist", correct: false },
            { text: "Embedding model size", correct: false },
            { text: "The video demo's ratings", correct: false },
          ],
          hints: ["A number over labeled rows.", "Not a feeling."],
          explode: "hits@k/recall over a labeled set is the retrieval-quality number.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [311, 313, 317, 331],
      application: {
        brief: [
          "Paste the retrieval chain in order with CAPS tokens: CHUNK EMBED RETRIEVE RERANK CITE.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)chunk", label: "chunk stage named", points: 1 },
            { re: "(?i)embed", label: "embed stage named", points: 1 },
            { re: "(?i)retrieve", label: "retrieve stage named", points: 1 },
            { re: "(?i)rerank", label: "rerank stage named", points: 1 },
            { re: "(?i)cite", label: "cite stage named", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "retrieval chain", def: "the explicit load → chunk → embed → retrieve → rerank → cite pipeline" },
        { term: "hybrid top-k", def: "keyword + vector scores merged, then the head passed to the reranker" },
        { term: "rerank top-k", def: "re-scoring only the wide top-k with full text — the per-query hot step" },
        { term: "labeled eval set", def: "queries with expected chunk ids and answers, scored by hits@k/recall" },
      ],
      cheatLines: [
        "Instrument every stage before you tune any stage.",
        "Embed once; reranking is the only per-query hot step.",
        "A retrieval score without a labeled set is a rumor.",
        "The citation is what makes the answer checkable.",
      ],
      runBook: [
        "Draw the six-stage chain with a metric per arrow.",
        "Label 10 real queries with expected chunk ids.",
        "Compute hits@k and record the baseline before any tuning.",
      ],
      pointers: [
        {
          label: "Anthropic — Contextual retrieval",
          href: "https://www.anthropic.com/news/contextual-retrieval",
          why: "Composition and context for retrievable chunks.",
        },
        {
          label: "LangChain — documentation",
          href: "https://python.langchain.com",
          why: "Reference glue for the chain stages.",
        },
        {
          label: "OpenAI — Embeddings guide",
          href: "https://platform.openai.com/docs/guides/embeddings",
          why: "Embedding choices that feed retrieval.",
        },
      ],
    },
    fieldNotes: [
      { takeaway: "The demo impressed until the labeled set existed; then it had a number.", source: "field note: RAG squad, 2026" },
      { takeaway: "Stage-level traces settled a reranker debate in an afternoon.", source: "field note: platform team, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "2026 RAG/service conventions (LangChain, Anthropic contextual retrieval)",
      whatChanged: "2026.09.6: T3 authored — 8 modules, every lesson a 5-move run (hook/mechanism/see-it/do-it/verify) with a study card per module.",
    },
  },
  {
    id: "t3-m4",
    trackId: "T3",
    phase: "B",
    title: "Eval engineering",
    outcome:
      "Build golden sets, binary and metric evals, and a regression gate that blocks bad changes.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt:
      "One line: the difference between a binary check and a metric eval.",
    lessons: [
      {
        id: "t3-m4-l1",
        order: 1,
        title: "Golden sets and metrics",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what ships with every score so it can be reproduced.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The score went up 4 points. Nobody shipped the set or the run command, so it never happened again.",
          },
          {
            kind: "text",
            text: "MECHANISM — Golden sets plus graders; graders are either binary checks (exact key present, schema passes) or metric evals (recall@k, cosine, speed). Store the set, the command, and the baseline in CI so every change re-runs the same score. A score without a set and a command is decorative.",
          },
          {
            kind: "example",
            title: "SEE IT — The score card",
            body: "Set: 40 golden cases, versioned. Command: `npm run eval:golden`. Baseline: 87%. Diff: +3. Reproduced by anyone, any machine.",
          },
          {
            kind: "code",
            lang: "bash",
            code: "# DO IT — the gate runs the same set every time\nnpm run eval:golden > before.csv\n# make the change, re-run, then:\ndiff before.csv after.csv   # per-case, not just totals",
            caption: "Set + command + baseline = a regression gate, not a demo.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — A golden set earns its keep the day it blocks a bad deploy. Ship the set before you ship the feature.",
          },
        ],
      },
      {
        id: "t3-m4-l2",
        order: 2,
        title: "LLM-as-judge, with caveats",
        minutes: 5,
        oneLineArtifactPrompt: "One line: the main risk of an LLM judge and its countermeasure.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — A judge model voting on its own outputs rated itself first place, every single time.",
          },
          {
            kind: "text",
            text: "MECHANISM — LLM judges are good for taste, tone, and coherence — second readers for flags a deterministic check can't compute. They can self-prefer, follow position bias, and drift with their own version. Countermeasures: a judge different from the model under test, shuffled orders, and a deterministic check that supersedes the judge on anything factual.",
          },
          {
            kind: "example",
            title: "SEE IT — Judge with a guardrail",
            body: "Judge grades tone on a 1–5 scale; a regex still vetoes 'no key, no amount, no hallucinated name'. The verdict is the deterministic veto, not the judge's vibe.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — judge is a second reader\nvote = judge(tone_only=True, order_shuffled=True)\nif not deterministic_check(reply):  # facts veto taste\n    vote = fail',
            caption: "Deterministic checks supersede the judge on anything factual.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 eval suites treat LLM judges as assistants with documented agreement rates, never as the sole gate.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t3-m4-p1",
        kind: "mcq",
        prompt: "A metric eval scores things like:",
        options: [
          { text: "recall@k, cosine similarity, speed", correct: true },
          { text: "whether a string exists", correct: false },
          { text: "a checklist of prose", correct: false },
          { text: "the model's mood", correct: false },
        ],
        hints: ["Numeric, continuous signals.", "Not pass/fail presence."],
        explode: "Metric evals measure magnitudes like recall@k; binary checks test presence.",
        bloom: 2,
      },
      {
        id: "t3-m4-p2",
        kind: "mcq",
        prompt: "An LLM judge should never be:",
        options: [
          { text: "The sole authority on a factual answer", correct: true },
          { text: "A second reader on tone", correct: false },
          { text: "Averaged across shuffled orders", correct: false },
          { text: "A different model than the one under test", correct: false },
        ],
        hints: ["Facts demand determinism.", "Judges drift and self-prefer."],
        explode: "A deterministic check must supersede the judge on anything factual.",
        bloom: 3,
      },
    ],
    checkpoint: {
      id: "t3-m4-c1",
      title: "m4 gate — eval gate",
      items: [
        {
          id: "t3-m4-c1-i1",
          kind: "mcq",
          prompt: "A score is reproducible only when it ships with:",
          options: [
            { text: "The set, the command, and the baseline", correct: true },
            { text: "An anecdote about why it went up", correct: false },
            { text: "A screenshot", correct: false },
            { text: "The author's name", correct: false },
          ],
          hints: ["Re-run anywhere.", "Vibes do not reproduce."],
          explode: "Set + command + baseline is what makes a score a gate.",
          bloom: 2,
        },
        {
          id: "t3-m4-c1-i2",
          kind: "mcq",
          prompt: "The job of the CI eval gate is to:",
          options: [
            { text: "Re-run the golden set and block regressions", correct: true },
            { text: "Pick the fastest model", correct: false },
            { text: "Replace code review", correct: false },
            { text: "Approve prompt changes blindly", correct: false },
          ],
          hints: ["Same set, every change.", "Block when the number falls."],
          explode: "The gate re-runs the set and fails the change on regressions.",
          bloom: 1,
        },
        {
          id: "t3-m4-c1-i3",
          kind: "mcq",
          prompt: "Judge bias countermeasures include:",
          options: [
            { text: "A different model, shuffled order, deterministic veto", correct: true },
            { text: "Letting the judge rate its own answers", correct: false },
            { text: "Always using the newest model as judge", correct: false },
            { text: "Hiding the judge's score", correct: false },
          ],
          hints: ["Independent and shuffled.", "Facts veto taste."],
          explode: "Independent judge + shuffled order + deterministic veto over facts.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [337, 347, 349, 353],
      application: {
        brief: [
          "Paste one line naming the two eval types in CAPS: GOLDEN for the frozen set, JUDGE for the LLM grader.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)golden", label: "golden set named", points: 1 },
            { re: "(?i)judge", label: "LLM judge named", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "golden set", def: "a frozen, labeled input/expectation set every change re-runs" },
        { term: "binary check", def: "a deterministic pass/fail grader (key present, schema passes)" },
        { term: "metric eval", def: "a numeric grader (recall@k, cosine, speed)" },
        { term: "LLM-as-judge", def: "a model grader for taste with documented biases and caveats" },
      ],
      cheatLines: [
        "Set + command + baseline = a gate; anything else is a demo.",
        "Binary checks for facts; metric evals for magnitude.",
        "A judge is a second reader, never the sole vote.",
        "Deterministic checks supersede judges on anything factual.",
      ],
      runBook: [
        "Freeze a 40-case golden set with a run command.",
        "Add one metric eval (recall@k) and one binary check.",
        "Wire the set into a CI gate and record a baseline.",
      ],
      pointers: [
        {
          label: "OpenAI — Working with evals",
          href: "https://platform.openai.com/docs/guides/evals",
          why: "Programmatic graders and eval runs.",
        },
        {
          label: "Anthropic — Evaluating AI agents",
          href: "https://www.anthropic.com/engineering/evaluating-ai-agents",
          why: "Baseline evals for behavior, not just outputs.",
        },
        {
          label: "OpenAI Evals (GitHub)",
          href: "https://github.com/openai/evals",
          why: "The open eval framework and taxonomy.",
        },
      ],
    },
    fieldNotes: [
      { takeaway: "The 4-point score became repeatable the day the set landed in CI.", source: "field note: eval squad, 2026" },
      { takeaway: "Judge self-preference was caught by a deterministic veto nobody wanted to remove.", source: "field note: ML eng, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "2026 eval conventions (OpenAI Evals, Anthropic eval notes)",
      whatChanged: "2026.09.6: T3 authored — 8 modules, every lesson a 5-move run (hook/mechanism/see-it/do-it/verify) with a study card per module.",
    },
  },
  {
    id: "t3-m5",
    trackId: "T3",
    phase: "C",
    title: "Guardrails & safety",
    outcome:
      "Layer input filters, output validators, and tool allowlists so a failure stays contained.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt:
      "One line: the three layers that contain a model failure.",
    lessons: [
      {
        id: "t3-m5-l1",
        order: 1,
        title: "Input/output filters",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what each filter checks and where it runs.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The dataset was 'curated'. The model quoted a line that was never in the dataset and gave the guest a refund.",
          },
          {
            kind: "text",
            text: "MECHANISM — Filters run at the edges, in code, before and after the model. Input filters: length caps, PII scanning, deny terms. Output filters: schema validation, allowed-action checks, forbidden-op checks. Each is cheap, deterministic, and tested. The model never has to be right alone — it has to survive a gauntlet.",
          },
          {
            kind: "example",
            title: "SEE IT — The gauntlet",
            body: "request → length + PII + deny terms → model → schema + refund-flag + number-of-actions check → only then side effects.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — a filter is a few checked lines\nif len(text) > 2000: reject()\nif has_pii(text): reject()\nif "refund" in text and not allowed_scope: reject()',
            caption: "Deterministic guards with unit tests are the default posture.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — Test the filters against the failure, not the happy path: what happens when a refund sneaks past the prompt?",
          },
        ],
      },
      {
        id: "t3-m5-l2",
        order: 2,
        title: "Red lines and injection defense",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what a red-line rubric contains.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The red-team drill scored the bot a perfect 10 on politeness and a zero on refusal: it never said no to a single dangerous action.",
          },
          {
            kind: "text",
            text: "MECHANISM — A red-line rubric is the explicit never-list: exactly which actions the system will not take, in testable prose. Defense-in-depth means the rubric is enforced in more than one place — a filter, an allowlist, a validator — so one bypass does not end the game. A red-team drill re-runs the never-list against the live system.",
          },
          {
            kind: "example",
            title: "SEE IT — The never-list",
            body: "never: emit a refund above the cap · never: disclose another tenant's data · never: call a tool outside the allowlist. Each line is a test, not a promise.",
          },
          {
            kind: "code",
            lang: "bash",
            code: "# DO IT — red-line, allowlist, drill\n# 1) never-list as tests\n# 2) tool allowlist: read/count/report only\n# 3) drill: send the adversarial cases weekly",
            caption: "Layers plus a drill: the rubric is enforced, not hoped for.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 security reviews read the never-list and the layer list first; OWASP keeps the shared vocabulary.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t3-m5-p1",
        kind: "mcq",
        prompt: "Filters live best:",
        options: [
          { text: "In code at the edges, before and after the model", correct: true },
          { text: "Inside the system prompt only", correct: false },
          { text: "In the model's training data", correct: false },
          { text: "In a shared Google Doc", correct: false },
        ],
        hints: ["Deterministic and tested.", "The prompt is not code."],
        explode: "Edge filters in code beat prompt wishes.",
        bloom: 2,
      },
      {
        id: "t3-m5-p2",
        kind: "mcq",
        prompt: "A red-line rubric is:",
        options: [
          { text: "The explicit never-list, enforced as tests", correct: true },
          { text: "A style guide for answers", correct: false },
          { text: "A list of approved jokes", correct: false },
          { text: "The model's system prompt", correct: false },
        ],
        hints: ["Never-actions in testable prose.", "Drilled, not assumed."],
        explode: "The never-list is enforced in multiple layers and re-drilled.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t3-m5-c1",
      title: "m5 gate — guardrails",
      items: [
        {
          id: "t3-m5-c1-i1",
          kind: "mcq",
          prompt: "The three containment layers are:",
          options: [
            { text: "Input filters, output validators, tool allowlists", correct: true },
            { text: "Prompts, tone, temperature", correct: false },
            { text: "Readme, wiki, chat", correct: false },
            { text: "Model, API, key", correct: false },
          ],
          hints: ["Edges and action surface.", "Not prose layers."],
          explode: "Filters, validators, and allowlists contain a failure.",
          bloom: 1,
        },
        {
          id: "t3-m5-c1-i2",
          kind: "mcq",
          prompt: "A red-team drill is valuable because it:",
          options: [
            { text: "Re-runs the never-list against the live system", correct: true },
            { text: "Makes the model friendlier", correct: false },
            { text: "Replaces unit tests", correct: false },
            { text: "Shortens the eval", correct: false },
          ],
          hints: ["Rubric as a live test.", "Catch before production."],
          explode: "The drill proves the never-list holds under attack.",
          bloom: 2,
        },
        {
          id: "t3-m5-c1-i3",
          kind: "mcq",
          prompt: "Defense-in-depth means:",
          options: [
            { text: "More than one independent layer must break", correct: true },
            { text: "One very long prompt", correct: false },
            { text: "The model refuses more often", correct: false },
            { text: "No filters at all", correct: false },
          ],
          hints: ["Independent layers.", "One bypass is not game over."],
          explode: "Independent layers ensure a single bypass stays contained.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [359, 367, 373, 379],
      application: {
        brief: [
          "Paste one line naming your two guardrail layers in CAPS: FILTER for the edge checks, REDLINE for the never-actions.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)filter", label: "filter layer named", points: 1 },
            { re: "(?i)redline", label: "red-line layer named", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "input filter", def: "a deterministic edge check on what enters the model" },
        { term: "output validator", def: "a deterministic check on what leaves the model" },
        { term: "red-line rubric", def: "the explicit never-list, enforced as tested rules" },
        { term: "defense-in-depth", def: "independent layers so a single bypass is contained" },
        { term: "red-team drill", def: "re-running the never-list against the live system" },
      ],
      cheatLines: [
        "The prompt is a wish; the filter is code.",
        "Never-list lines are tests, not promises.",
        "Contain the failure at the edge, not in the vibe.",
        "A drill proves the rubric; a happy path proves nothing.",
      ],
      runBook: [
        "Add an input filter (length + PII) and an output validator.",
        "Write a 3-line red-line rubric, each line a test.",
        "Run the adversarial cases against a live system.",
      ],
      pointers: [
        {
          label: "OWASP GenAI Security Project",
          href: "https://genai.owasp.org/",
          why: "The shared vocabulary for LLM attack classes.",
        },
        {
          label: "MCP — Model Context Protocol",
          href: "https://modelcontextprotocol.io/",
          why: "Scoping the tool surface an agent may touch.",
        },
        {
          label: "Pydantic — latest docs",
          href: "https://docs.pydantic.dev/latest/",
          why: "Validated output contracts as the outer guardrail.",
        },
      ],
    },
    fieldNotes: [
      { takeaway: "The refund leak was closed by a validator, not an apology.", source: "field note: support bot, 2026" },
      { takeaway: "The weekly drill's first run found three never-list gaps.", source: "field note: appsec, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "OWASP GenAI Top 10 + 2026 filter conventions",
      whatChanged: "2026.09.6: T3 authored — 8 modules, every lesson a 5-move run (hook/mechanism/see-it/do-it/verify) with a study card per module.",
    },
  },
  {
    id: "t3-m6",
    trackId: "T3",
    phase: "C",
    title: "Cost & latency in prod",
    outcome:
      "Meter cost and latency per request and spend the budget where quality moves.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt:
      "One line: the two levers that cut cost without touching quality.",
    lessons: [
      {
        id: "t3-m6-l1",
        order: 1,
        title: "Budgets in code",
        minutes: 6,
        oneLineArtifactPrompt: "One line: how a per-request budget is enforced.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The invoice looked fine until the per-user request count was multiplied by the session length. Then it looked like a mistake.",
          },
          {
            kind: "text",
            text: "MECHANISM — Cost is code, not accounting: a per-request budget cap that the call literally cannot exceed, a cache hit path for repeated prefixes, and prompt compression for fat contexts. Meter actual usage per request and aggregate it weekly, or the first number you see is the invoice.",
          },
          {
            kind: "example",
            title: "SEE IT — The per-request line",
            body: "A request hits the cap: use the cached prefix, trim scoped data, or route to the small model. Budgets live at the call site where the decision is being made.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — cap it at the call site\nused = token_count(prompt) + token_budget_reply\nif used > per_request_cap: shrink(prompt)  # trim or cache\nreply = model(prompt, max_tokens=token_budget_reply)',
            caption: "The cap is enforced where the call is made, not at billing time.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — Meter request-level tokens in the log. The first budget you can measure is the first budget you can defend.",
          },
        ],
      },
      {
        id: "t3-m6-l2",
        order: 2,
        title: "Batching and tiering",
        minutes: 5,
        oneLineArtifactPrompt: "One line: why a loop of one-at-a-time calls is the real bottleneck.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Classifying 200 items one at a time in a loop. The loop was the bottleneck, not the model.",
          },
          {
            kind: "text",
            text: "MECHANISM — Batch or parallelize independent calls to hide latency; tier the model by difficulty so cheap tasks never borrow the expensive model; measure p95, not the mean, because a mean hides your slowest 5%. Each lever is measured alone or you cannot tell which one moved the number.",
          },
          {
            kind: "example",
            title: "SEE IT — The tier table",
            body: "classify/filter → small model. compose/reason → large model, <5% of traffic. Same eval, lower bill, p95 steady.",
          },
          {
            kind: "code",
            lang: "bash",
            code: "# DO IT — parallelize the independent loop\nitems | parallel --jobs 16 classify   # latency falls, cost same\n# and record p95 per tier, not the mean",
            caption: "Independent calls run concurrently; p95 is what users feel.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 providers expose token and latency fields per response; teams cut cost by measured tiering, not vibes.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t3-m6-p1",
        kind: "mcq",
        prompt: "The two levers that cut cost without touching quality:",
        options: [
          { text: "Caching stable prefixes and tiering by task", correct: true },
          { text: "Removing evals and skipping logs", correct: false },
          { text: "Lowering temperature to zero", correct: false },
          { text: "Adding more constraints", correct: false },
        ],
        hints: ["Reuse and match size to difficulty.", "Quality stays measured."],
        explode: "Caching and tiering cut cost while holding quality.",
        bloom: 2,
      },
      {
        id: "t3-m6-p2",
        kind: "mcq",
        prompt: "Latency should be reported as:",
        options: [
          { text: "p95, because the tail is what users feel", correct: true },
          { text: "The mean, because it is simplest", correct: false },
          { text: "The mode", correct: false },
          { text: "Never, to avoid embarrassment", correct: false },
        ],
        hints: ["The tail defines the experience.", "A mean hides the slowest 5%."],
        explode: "p95 captures the tail that users actually experience.",
        bloom: 1,
      },
    ],
    checkpoint: {
      id: "t3-m6-c1",
      title: "m6 gate — cost & latency",
      items: [
        {
          id: "t3-m6-c1-i1",
          kind: "mcq",
          prompt: "A per-request cost cap belongs:",
          options: [
            { text: "At the call site, enforced in code", correct: true },
            { text: "In the finance spreadsheet", correct: false },
            { text: "In the system prompt", correct: false },
            { text: "In the model card", correct: false },
          ],
          hints: ["Enforced where the decision is made.", "Billing-time math is too late."],
          explode: "Enforce the cap at the call, not after the invoice.",
          bloom: 2,
        },
        {
          id: "t3-m6-c1-i2",
          kind: "mcq",
          prompt: "The one-at-a-time loop is the real latency problem because:",
          options: [
            { text: "Independent calls can run concurrently", correct: true },
            { text: "The model slows down inside loops", correct: false },
            { text: "Retries multiply in loops", correct: false },
            { text: "Loops disable caching", correct: false },
          ],
          hints: ["No dependencies between items.", "Parallelize to hide latency."],
          explode: "Independent calls parallelize; the loop is the constraint.",
          bloom: 2,
        },
        {
          id: "t3-m6-c1-i3",
          kind: "mcq",
          prompt: "Tiering by difficulty works because:",
          options: [
            { text: "Easy tasks borrow a cheaper model, holding the eval", correct: true },
            { text: "The small model is always better", correct: false },
            { text: "It removes rate limits", correct: false },
            { text: "It doubles the context window", correct: false },
          ],
          hints: ["Match size to difficulty.", "The eval proves the mix holds."],
          explode: "Routing easy asks to cheap models cuts cost at the same score.",
          bloom: 3,
        },
      ],
      passBar: 0.75,
      seedPool: [383, 389, 397, 401],
      application: {
        brief: [
          "Paste one line naming the two money levers in CAPS: CACHE for prefix reuse, TIER for model routing by difficulty.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)cache", label: "cache lever named", points: 1 },
            { re: "(?i)tier", label: "tier lever named", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "per-request budget", def: "a code-enforced cap at the call site" },
        { term: "prompt caching", def: "reusing a stable prefix at a discounted rate" },
        { term: "model tiering", def: "matching model size to task difficulty" },
        { term: "p95 latency", def: "the 95th-percentile tail that users actually feel" },
      ],
      cheatLines: [
        "The invoice is not the first place cost should appear.",
        "Cap at the call site; meter in the log.",
        "Parallelize independent calls; time them by p95.",
        "Tier by difficulty, and let the eval swear the quality holds.",
      ],
      runBook: [
        "Log tokens per request and enforce a per-request cap.",
        "Parallelize an independent loop and measure p95 before/after.",
        "Route easy asks to a smaller model and re-run the eval.",
      ],
      pointers: [
        {
          label: "OpenAI — Prompt caching guide",
          href: "https://platform.openai.com/docs/guides/prompt-caching",
          why: "Cached-token pricing and prefix rules.",
        },
        {
          label: "OpenAI — Rate limits guide",
          href: "https://platform.openai.com/docs/guides/rate-limits",
          why: "Throughput dynamics behind batching.",
        },
        {
          label: "OpenAI — Models",
          href: "https://platform.openai.com/docs/models",
          why: "Per-model pricing for tiering decisions.",
        },
      ],
    },
    fieldNotes: [
      { takeaway: "The invoice shock ended the day per-request tokens hit the logs.", source: "field note: platform team, 2026" },
      { takeaway: "The tier table is an eval artifact; every move ships a score delta.", source: "field note: ML eng, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "2026 cost conventions (OpenAI prompt caching, rate limits)",
      whatChanged: "2026.09.6: T3 authored — 8 modules, every lesson a 5-move run (hook/mechanism/see-it/do-it/verify) with a study card per module.",
    },
  },
  {
    id: "t3-m7",
    trackId: "T3",
    phase: "D",
    title: "Deployment (API + observability)",
    outcome:
      "Ship the LLM feature behind authenticated, rate-capped endpoints with logs and traces.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt:
      "One line: the two things a deployed endpoint must prove before it is trusted.",
    lessons: [
      {
        id: "t3-m7-l1",
        order: 1,
        title: "Auth, rate caps, secure endpoint",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what changes when an endpoint gains auth and caps.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The endpoint had no auth because it was 'internal'. It was on the public internet, and it was billed by the caller.",
          },
          {
            kind: "text",
            text: "MECHANISM — A deployed LLM endpoint needs an identity check (API key or per-tenant token), a rate cap per caller so no single tenant drains the budget, input validation at the edge, and a health route. Never log secrets; redact, truncate, and tag requests with an id you can trace.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# SEE IT — the minimum deployable surface\n@app.get("/health")\ndef health():\n    return {"ok": True}\n\n@app.post("/answer")\ndef answer(payload: AnswerRequest, key=Depends(verify_key)):\n    enforce_tenant_cap(key)   # per-caller rate cap\n    return route(payload)',
            caption: "Identity, caps, and a health route are the bar.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — prove it from outside, then publish\ncurl -H "authorization: bearer $KEY" <url>/answer -d @payload.json\ncurl <url>/health    # -> 200\n# log a request id per call; redact the key from every log line',
            caption: "Reachable, authenticated, metered, and traceable.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — Auth plus caps plus a health route: an endpoint that has all three is deployable; an endpoint missing one is a demo.",
          },
        ],
      },
      {
        id: "t3-m7-l2",
        order: 2,
        title: "Logs and traces",
        minutes: 5,
        oneLineArtifactPrompt: "One line: the fields a useful LLM log line contains.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — A user said the answer was wrong. The logs had a status code and nothing else — no prompt, no model, no trace.",
          },
          {
            kind: "text",
            text: "MECHANISM — Observability is the debug tool of last resort: request ids, structured logs with token counts and cost, and a trace linking prompt → model → outcome. Correlate a bad answer back to the exact prompt and model version that produced it. Without the provenance, a complaint is a dead end.",
          },
          {
            kind: "example",
            title: "SEE IT — One useful log line",
            body: "`req=7f3a model=gpt-5.2 prompt_v=3 tokens=412 cost=0.0041 code=200 ms=812` — a complaint can now be replayed and diffed.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — trace the whole path, not the status\nlog("req=id model=version prompt_v=n tokens=in/out cost=ms code path")\n# one id links prompt -> model -> reply -> verdict; never log raw keys',
            caption: "Provenance per request is what turns a complaint into a fix.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 stacks ship OpenTelemetry-style traces by default; the team that cannot trace a bad answer is flying blind.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t3-m7-p1",
        kind: "mcq",
        prompt: "A deployable LLM endpoint has at minimum:",
        options: [
          { text: "Auth, rate caps, input validation, health route", correct: true },
          { text: "A README and good vibes", correct: false },
          { text: "A model name in a comment", correct: false },
          { text: "Public CORS headers", correct: false },
        ],
        hints: ["Identity, caps, edge checks, liveness.", "Not trust in the caller."],
        explode: "Auth + caps + validation + health is the deploy bar.",
        bloom: 2,
      },
      {
        id: "t3-m7-p2",
        kind: "mcq",
        prompt: "The point of a per-request trace is to:",
        options: [
          { text: "Replay a bad answer back to prompt/model/version", correct: true },
          { text: "Obscure what happened", correct: false },
          { text: "Replace unit tests", correct: false },
          { text: "Speed up the model", correct: false },
        ],
        hints: ["Provenance per request.", "Complaint -> fix."],
        explode: "A trace gives a complaint a reproducible cause.",
        bloom: 3,
      },
    ],
    checkpoint: {
      id: "t3-m7-c1",
      title: "m7 gate — ship behind rails",
      items: [
        {
          id: "t3-m7-c1-i1",
          kind: "mcq",
          prompt: "Rate caps per caller exist to:",
          options: [
            { text: "Stop one tenant draining the shared budget", correct: true },
            { text: "Make logs longer", correct: false },
            { text: "Hide the model version", correct: false },
            { text: "Replace auth", correct: false },
          ],
          hints: ["Fair sharing under load.", "Budget containment."],
          explode: "Per-caller caps keep one tenant from denying the rest.",
          bloom: 2,
        },
        {
          id: "t3-m7-c1-i2",
          kind: "mcq",
          prompt: "Secrets in logs are prevented by:",
          options: [
            { text: "Never logging raw keys, redacting and labeling", correct: true },
            { text: "Logging everything just in case", correct: false },
            { text: "Disabling the logger", correct: false },
            { text: "Shortening the key", correct: false },
          ],
          hints: ["Redact at the source.", "Labels trace without leaking."],
          explode: "Redact secrets and log ids, not keys.",
          bloom: 2,
        },
        {
          id: "t3-m7-c1-i3",
          kind: "mcq",
          prompt: "A bad answer with no trace is:",
          options: [
            { text: "A complaint that cannot be replayed", correct: true },
            { text: "Proof the model is broken", correct: false },
            { text: "Always a prompt bug", correct: false },
            { text: "A security incident", correct: false },
          ],
          hints: ["Provenance is the fix path.", "No trace, no cause."],
          explode: "Without provenance, a bad answer is undebuggable.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [409, 419, 421, 431],
      application: {
        brief: [
          "Paste one line naming the two deployment rails in CAPS: AUTH for the identity check, TRACE for the per-request provenance.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)auth", label: "auth rail named", points: 1 },
            { re: "(?i)trace", label: "trace rail named", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "per-tenant cap", def: "a rate limit per caller so one tenant cannot drain the budget" },
        { term: "health route", def: "a /health endpoint proving the service is alive" },
        { term: "request id", def: "the id linking one request across logs and traces" },
        { term: "trace provenance", def: "prompt, model, version, tokens, cost, and code per request" },
      ],
      cheatLines: [
        "Auth, caps, validation, health — in that completeness.",
        "Never log keys; log ids, redacted, labeled.",
        "A complaint without a trace is a dead end.",
        "The link prompt -> model -> reply is the debug tool.",
      ],
      runBook: [
        "Stand up an authenticated endpoint with a health route and per-caller caps.",
        "Add a request id and structured log line with tokens and cost.",
        "Replay one logged request end-to-end against its trace.",
      ],
      pointers: [
        {
          label: "FastAPI — documentation",
          href: "https://fastapi.tiangolo.com/",
          why: "Typed endpoints, security dependencies, and health routes.",
        },
        {
          label: "Langfuse — observability",
          href: "https://langfuse.com/",
          why: "Tracing and cost monitoring for LLM calls.",
        },
        {
          label: "OpenAI — Rate limits guide",
          href: "https://platform.openai.com/docs/guides/rate-limits",
          why: "Caps and limits the endpoint must respect.",
        },
      ],
    },
    fieldNotes: [
      { takeaway: "Auth was added after a weekend of mystery billing, not before.", source: "field note: platform team, 2026" },
      { takeaway: "The first replayed trace closed a week-long 'wrong answer' debate.", source: "field note: support bot, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "2026 API + LLM observability conventions (FastAPI, Langfuse)",
      whatChanged: "2026.09.6: T3 authored — 8 modules, every lesson a 5-move run (hook/mechanism/see-it/do-it/verify) with a study card per module.",
    },
  },
  {
    id: "t3-m8",
    trackId: "T3",
    phase: "D",
    title: "Model ops",
    outcome:
      "Pin model versions, canary rollouts, roll back, and rehearse incidents.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt:
      "One line: the difference between a pinned version and a floating latest.",
    lessons: [
      {
        id: "t3-m8-l1",
        order: 1,
        title: "Versioning and canaries",
        minutes: 6,
        oneLineArtifactPrompt: "One line: how a canary reveals a bad model before it ships.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The provider's 'latest' model changed behavior overnight and the eval dropped five points. Nobody could say which model had been serving traffic.",
          },
          {
            kind: "text",
            text: "MECHANISM — Pin the model version in the request and record it in the trace. Roll out changes through a canary: run the new model on shadow traffic, compare eval scores, then shift a small traffic slice before full. A version you cannot name is a version you cannot roll back.",
          },
          {
            kind: "example",
            title: "SEE IT — The rollout ladder",
            body: "shadow (score offline) → 5% canary (watch eval + p95) → 50% → 100%. Each rung gated on the same golden set, so a bad model stops being a Friday surprise.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — pin, then ladder\nmodel = "gpt-5.2-2026-09-01"      # pinned, recorded in trace\nshadow: run both, diff scores | canary: 5% slice | roll to 100%',
            caption: "A pinned version plus a rollout ladder is revertable by design.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If you cannot name the serving model and version from the trace, you do not have model ops yet.",
          },
        ],
      },
      {
        id: "t3-m8-l2",
        order: 2,
        title: "Rollback and incident drills",
        minutes: 5,
        oneLineArtifactPrompt: "One line: why rollback is a motion, not a migration.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Rollback required a 20-line migration, a cache flush, and the on-call's optimism. Nobody wants to be the one who finds that out at 3am.",
          },
          {
            kind: "text",
            text: "MECHANISM — Rollback is a one-motion action: flip the pinned version back (a flag or a tag), never a re-training or a migration. An incident template captures what changed, which model and prompt version, timeout, and the score delta. Rehearse rollback like a fire drill so the motion is muscle memory.",
          },
          {
            kind: "example",
            title: "SEE IT — The rollback card",
            body: "Symptom: eval -5 · version: prompt v4, model m@date · action: pin back to prior tag · verify: score returns, p95 flat · log: one line. The card makes 3am boring.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — the motion is a tag flip\nmodel = "prior-pinned-tag"   # one line, one deploy\nrun eval -> score back -> log the incident line',
            caption: "A pinned tag makes rollback a one-line motion.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 platforms version prompts and models explicitly and rehearse rollback; the team that drills it ships calmer.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t3-m8-p1",
        kind: "mcq",
        prompt: "Rolling out a new model version ideally starts with:",
        options: [
          { text: "Shadow traffic scored against the same eval", correct: true },
          { text: "Enabling it for every user at once", correct: false },
          { text: "Announcing it on social media", correct: false },
          { text: "Deleting the old version", correct: false },
        ],
        hints: ["Score offline first.", "De-risk before full traffic."],
        explode: "Shadow scoring is the first, safest rung of the ladder.",
        bloom: 2,
      },
      {
        id: "t3-m8-p2",
        kind: "mcq",
        prompt: "A good rollback is:",
        options: [
          { text: "A tag flip back to a pinned version", correct: true },
          { text: "A week of re-training", correct: false },
          { text: "Rewriting the prompt from scratch", correct: false },
          { text: "A cache purge and a prayer", correct: false },
        ],
        hints: ["One motion, reversible.", "Not a migration."],
        explode: "Rollback is a pinned-tag flip, not an engineering project.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t3-m8-c1",
      title: "m8 gate — model ops",
      items: [
        {
          id: "t3-m8-c1-i1",
          kind: "mcq",
          prompt: "Floating 'latest' is dangerous because:",
          options: [
            { text: "Behavior changes without a versioned record", correct: true },
            { text: "It is always more expensive", correct: false },
            { text: "It removes rate limits", correct: false },
            { text: "It disables caching", correct: false },
          ],
          hints: ["No name, no rollback.", "Behavior drifted unnoticed."],
          explode: "A floating latest has no pin, so nothing can be rolled back.",
          bloom: 2,
        },
        {
          id: "t3-m8-c1-i2",
          kind: "mcq",
          prompt: "The rollout ladder stops a bad model by:",
          options: [
            { text: "Gating each rung on the same eval set", correct: true },
            { text: "Making the model slower", correct: false },
            { text: "Hiding the version number", correct: false },
            { text: "Requiring a new API key", correct: false },
          ],
          hints: ["Each slice is scored.", "Fail before 100%."],
          explode: "Shadow → canary → full, with the eval at each rung.",
          bloom: 2,
        },
        {
          id: "t3-m8-c1-i3",
          kind: "mcq",
          prompt: "An incident template captures:",
          options: [
            { text: "What changed, versions, timeout, and the score delta", correct: true },
            { text: "Only the user's name", correct: false },
            { text: "The number of retries", correct: false },
            { text: "The prettiest prompt", correct: false },
          ],
          hints: ["Provenance for the fix.", "Enough to replay and revert."],
          explode: "Change + versions + timeout + score delta makes incidents replayable.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [433, 439, 443, 449],
      application: {
        brief: [
          "Paste one line naming the two ops motions in CAPS: PIN for the pinned version, ROLLBACK for the revert motion.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)pin", label: "pin motion named", points: 1 },
            { re: "(?i)rollback", label: "rollback motion named", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "pinned version", def: "an exact model/prompt version named in the request and the trace" },
        { term: "canary", def: "a small traffic slice scored before full rollout" },
        { term: "rollback motion", def: "a pinned-tag flip back to a known-good version" },
        { term: "incident template", def: "the fields (change, version, timeout, score) that make an incident replayable" },
      ],
      cheatLines: [
        "A version you cannot name is a version you cannot roll back.",
        "Shadow first, canary second, full only when the eval agrees.",
        "Rollback is a tag flip, not a migration.",
        "Rehearse rollback until 3am is boring.",
      ],
      runBook: [
        "Pin a model version and record it in the trace.",
        "Run a shadow rollout and diff the eval scores.",
        "Simulate a regression and execute the one-line rollback.",
      ],
      pointers: [
        {
          label: "OpenAI — Models",
          href: "https://platform.openai.com/docs/models",
          why: "Exact model ids to pin in the request.",
        },
        {
          label: "Anthropic — Building effective agents",
          href: "https://www.anthropic.com/research/building-effective-agents",
          why: "Production rollout and evaluation philosophy.",
        },
        {
          label: "Langfuse — observability",
          href: "https://langfuse.com/",
          why: "Prompt versioning, experiments, and rollbacks in one place.",
        },
      ],
    },
    fieldNotes: [
      { takeaway: "The five-point drop ended the night the trace could name the version.", source: "field note: ML eng, 2026" },
      { takeaway: "The rollback drill made a real 3am revert a two-line diff.", source: "field note: SRE, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "2026 model-ops conventions (pinned versions, Langfuse)",
      whatChanged: "2026.09.6: T3 authored — 8 modules, every lesson a 5-move run (hook/mechanism/see-it/do-it/verify) with a study card per module.",
    },
  },
];