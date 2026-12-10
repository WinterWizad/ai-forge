import type { ContentModule } from "@/types";

const VERIFIED = "2026-09-23";

export const t7Modules: ContentModule[] = [
  {
    id: "t7-m1",
    trackId: "T7",
    phase: "A",
    title: "The FDE mindset",
    outcome:
      "Own one customer across many capabilities, and rank trust and delivery above model capability.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: why trust outranks the model.",
    lessons: [
      {
        id: "t7-m1-l1",
        order: 1,
        title: "One customer, many capabilities",
        minutes: 6,
        oneLineArtifactPrompt: "One line: the five capabilities an FDE carries for one customer.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The client asked for a chatbot. They actually had a data problem, two integrations, and nobody to run it. The FDE read all three.",
          },
          {
            kind: "text",
            text: "MECHANISM — Forward-deployed work owns one customer across many capabilities: translation, integration, data plumbing, deployment, and communication. The model is one input. Trust outranks model capability — a smaller feature that lands beats a fancier one that stalls behind real infrastructure.",
          },
          {
            kind: "example",
            title: "SEE IT — FDE vs model-contract dev",
            body: "A model-contract build answers one prompt question. The FDE build answers: does it work in their stack, with their data, readable by their people, every week?",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — the five-capability check\nfor c in translate integrate plumb deploy communicate; do\n  test -n "$done_$c" && echo "$c: done" || echo "$c: open"\ndone',
            caption: "Five lanes, tracked per customer.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If the answer only moves a model, it is not delivery yet; delivery lands in their stack.",
          },
        ],
      },
      {
        id: "t7-m1-l2",
        order: 2,
        title: "Trust over model",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what the trust ledger records.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The feature that was thirty percent right shipped and built trust; the demo that was ninety percent right died on arrival.",
          },
          {
            kind: "text",
            text: "MECHANISM — Trust is built on delivery, honesty, and a readable field report — not on model capability. The trust ledger records what you promised, what shipped, and what broke. In forward deployment, the relationship is the asset; the model is an easily swapped implementation.",
          },
          {
            kind: "example",
            title: "SEE IT — The trust ledger",
            body: "Promised: weekly scoring. Shipped: yes, batch. Broke: one auth edge, fixed and logged. The ledger is the relationship in writing.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — write the ledger rows\ncat > ledger.tsv <<EOF\npromised\tweekly scoring\nshipped\tyes, batch\nbroke\tone auth edge\nfixed\tlogged, retested\nEOF\ncat ledger.tsv',
            caption: "Four rows; the relationship is the asset.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 customers re-ask the same question: is it real in my environment? Trust answers; the demo does not.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t7-m1-p1",
        kind: "mcq",
        prompt: "The FDE carries, for one customer:",
        options: [
          { text: "Translation, integration, data, deployment, communication", correct: true },
          { text: "Only the model prompt", correct: false },
          { text: "Only the training runs", correct: false },
          { text: "Only the slide deck", correct: false },
        ],
        hints: ["It spans the whole lane.", "One customer, many capabilities."],
        explode: "Forward deployment spans five capabilities per customer.",
        bloom: 1,
      },
      {
        id: "t7-m1-p2",
        kind: "mcq",
        prompt: "Trust is built by:",
        options: [
          { text: "Delivery, honesty, and a readable field report", correct: true },
          { text: "A shinier model each month", correct: false },
          { text: "Longer demo rehearsals", correct: false },
          { text: "Keeping problems off the page", correct: false },
        ],
        hints: ["The relationship is the asset.", "Model ability is an input."],
        explode: "Trust comes from what ships and what is honestly reported.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t7-m1-c1",
      title: "m1 gate — FDE mindset",
      items: [
        {
          id: "t7-m1-c1-i1",
          kind: "mcq",
          prompt: "The FDE owns:",
          options: [
            { text: "One customer across many capabilities", correct: true },
            { text: "One model endpoint for every customer", correct: false },
            { text: "One training run per quarter", correct: false },
            { text: "One slide template for all", correct: false },
          ],
          hints: ["The customer is the frame.", "Work spans lanes."],
          explode: "The FDE owns one customer end to end.",
          bloom: 1,
        },
        {
          id: "t7-m1-c1-i2",
          kind: "mcq",
          prompt: "Trust outranks model capability because:",
          options: [
            { text: "Delivery and honesty keep the relationship", correct: true },
            { text: "The model is never wrong", correct: false },
            { text: "Demos count as shipping", correct: false },
            { text: "Benchmarks decide renewals", correct: false },
          ],
          hints: ["The asset is the relationship.", "Implementation swaps easily."],
          explode: "The relationship survives model swaps; the demo does not.",
          bloom: 2,
        },
        {
          id: "t7-m1-c1-i3",
          kind: "mcq",
          prompt: "The trust ledger records:",
          options: [
            { text: "Promised, shipped, broke, fixed", correct: true },
            { text: "The model's parameter count", correct: false },
            { text: "The conference budget", correct: false },
            { text: "The office plan", correct: false },
          ],
          hints: ["Promise to action.", "Keep it honest."],
          explode: "Promised, shipped, broke, fixed — the ledger is the relationship.",
          bloom: 1,
        },
      ],
      passBar: 0.75,
      seedPool: [1223, 1229, 1231, 1237],
      application: {
        brief: [
          "Paste one sentence naming the CUSTOMER who is your frame, and the TRUST that outranks any model capability in delivery.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)customer", label: "customer token", points: 1 },
            { re: "(?i)trust", label: "trust token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "FDE", def: "Forward-deployed: one customer, many capabilities." },
        { term: "trust", def: "Built by delivery, honesty, and the field report." },
        { term: "field report", def: "What shipped, what breaks, what is next, for a human." },
        { term: "delivery", def: "A feature landed in their stack, not a slide." },
        { term: "one-customer rule", def: "The customer is the frame for all work." },
      ],
      cheatLines: [
        "One customer, five capabilities, one owner.",
        "Trust is the asset; the model is swappable.",
        "A smaller shipped feature beats a bigger stall.",
        "Promise, ship, break, fix — keep the ledger.",
      ],
      runBook: [
        "List your one customer and their five lanes.",
        "Write the trust ledger: promised, shipped, broke, fixed.",
        "Say what shipped this week in one sentence.",
      ],
      pointers: [
        { label: "OpenCode — docs", href: "https://opencode.ai", why: "A real inspectable agent stack for delivery practice." },
        { label: "FastAPI — serving endpoints", href: "https://fastapi.tiangolo.com/", why: "The delivery side of an integrated build." },
      ],
    },
    fieldNotes: [
      { takeaway: "The thirty-percent-right weekly batch shipped and outlasted a ninety-percent demo.", source: "field note: FDE log, 2026" },
      { takeaway: "The ledger row broke-auth-edge turned a risk into a known, logged thing.", source: "field note: FDE log, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "OpenCode + FastAPI docs, 2026-09-23",
      whatChanged: "2026.09.11: T7 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t7-m2",
    trackId: "T7",
    phase: "A",
    title: "Requirements to capability",
    outcome:
      "Turn an ambiguous business ask into user stories, a bounded scope, and a shared definition of done.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: what done means in one sentence.",
    lessons: [
      {
        id: "t7-m2-l1",
        order: 1,
        title: "Framing and user stories",
        minutes: 6,
        oneLineArtifactPrompt: "One line: the three parts of a user story.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — They said they wanted AI in the portal. Three questions later it was a search box over old invoices, with an export button.",
          },
          {
            kind: "text",
            text: "MECHANISM — Translation turns an ask into user stories: as a role, I want a capability, so that an outcome. Stories expose the frame, the actor, and the value. Until the story names a role and a so-that, the ask is a vibe, not a requirement.",
          },
          {
            kind: "example",
            title: "SEE IT — Ask to story",
            body: "Ask: we need AI. Stories: as an accountant, I want to find an invoice by a rough description, so that month-end closes faster.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — the story frame\nread -p "role: " r\nread -p "want: " w\nread -p "so that: " s\necho "as a $r, I want $w, so that $s"',
            caption: "Three fields turn an ask into a story.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — No role and no so-that means the requirement is still a vibe.",
          },
        ],
      },
      {
        id: "t7-m2-l2",
        order: 2,
        title: "Scope and the definition of done",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what done means against a scope.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Nine months of scope later they asked for the thing from month one. Scoping early would have cost a morning.",
          },
          {
            kind: "text",
            text: "MECHANISM — Scope is the bounded set of stories that count as done; everything else is backlog. The definition of done is checkable: shipped to their environment, works on their data, readable by their people. If done is not checkable, the delivery cannot finish.",
          },
          {
            kind: "example",
            title: "SEE IT — Done checklist",
            body: "In their env and auth: yes. On their data: yes. Readable status: yes. Anything no is scope creep wearing a deadline.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — the done gate\nfor c in "their env" "their data" "their reader"; do\n  echo "$c: $((check_done "$c"))"\ndone\necho "ship only if all three are 1"',
            caption: "Three checks; missing one means not done.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 engagements ship on done-gates; the backlog is where ambition lives safely.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t7-m2-p1",
        kind: "mcq",
        prompt: "A user story's three parts are:",
        options: [
          { text: "As a role, I want a capability, so that an outcome", correct: true },
          { text: "As a vendor, I bill a line, so that a profit", correct: false },
          { text: "As a model, I score, so that a metric", correct: false },
          { text: "As a slide, I demo, so that applause", correct: false },
        ],
        hints: ["Actor, want, value.", "Who, what, why."],
        explode: "Role, capability, and outcome form the story.",
        bloom: 1,
      },
      {
        id: "t7-m2-p2",
        kind: "mcq",
        prompt: "A definition of done must be:",
        options: [
          { text: "Checkable against environment, data, and reader", correct: true },
          { text: "Vague enough to flex", correct: false },
          { text: "Secret so reviews pass", correct: false },
          { text: "Tied to a press release", correct: false },
        ],
        hints: ["It must let any delivery actually finish.", "No check, no done."],
        explode: "Done is checkable: their env, their data, their reader.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t7-m2-c1",
      title: "m2 gate — requirements to capability",
      items: [
        {
          id: "t7-m2-c1-i1",
          kind: "mcq",
          prompt: "Translation works when the ask becomes:",
          options: [
            { text: "Stories with a role and a so-that", correct: true },
            { text: "A bigger deck", correct: false },
            { text: "A longer model prompt", correct: false },
            { text: "A faster benchmark", correct: false },
          ],
          hints: ["Name the actor.", "Name the value."],
          explode: "A role and an outcome make the ask a requirement.",
          bloom: 1,
        },
        {
          id: "t7-m2-c1-i2",
          kind: "mcq",
          prompt: "Scope is best treated as:",
          options: [
            { text: "The bounded stories that count as done", correct: true },
            { text: "Everything anyone ever mentioned", correct: false },
            { text: "The full product vision", correct: false },
            { text: "The nine-month roadmap", correct: false },
          ],
          hints: ["Bound it.", "The rest is backlog."],
          explode: "Scope is the bounded done set; the rest is backlog.",
          bloom: 2,
        },
        {
          id: "t7-m2-c1-i3",
          kind: "mcq",
          prompt: "The done-gate checks:",
          options: [
            { text: "Their environment, their data, their reader", correct: true },
            { text: "The demo applause meter", correct: false },
            { text: "The model's loss curve", correct: false },
            { text: "The slide's font", correct: false },
          ],
          hints: ["Finishes in their world.", "Three verifiable bars."],
          explode: "Done is verified in the customer's environment, data, and literacy.",
          bloom: 1,
        },
      ],
      passBar: 0.75,
      seedPool: [1249, 1259, 1277, 1279],
      application: {
        brief: [
          "Paste one sentence that defines DONE as a checkable bar in the customer environment, and the SCOPE as the bounded set that counts until then.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)done", label: "done token", points: 1 },
            { re: "(?i)scope", label: "scope token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "translation", def: "Turning an ambiguous ask into stories and scope." },
        { term: "user story", def: "As a role, I want X, so that outcome Y." },
        { term: "scope", def: "The bounded set of stories that count as done." },
        { term: "definition of done", def: "Checkable env, data, and reader bars." },
        { term: "backlog", def: "Everything beyond the bounded scope." },
      ],
      cheatLines: [
        "No role, no so-that: still a vibe.",
        "Scope is the done set; the backlog is the rest.",
        "Done = their env, their data, their reader.",
        "A morning of scoping beats nine months of drift.",
      ],
      runBook: [
        "Write three user stories from one ambiguous ask.",
        "Bound the scope to the stories that count.",
        "Run the done-gate against every finished story.",
      ],
      pointers: [
        { label: "JSON Schema — docs", href: "https://json-schema.org/", why: "Defining done as checkable data contracts." },
        { label: "Anthropic — building effective agents", href: "https://www.anthropic.com/research/building-effective-agents", why: "Scoping agent capability to real work." },
      ],
    },
    fieldNotes: [
      { takeaway: "Three questions turned AI-in-the-portal into an invoice search with an export button.", source: "field note: discovery, 2026" },
      { takeaway: "The done-gate stopped a release that was stylish but not running on their data.", source: "field note: delivery, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "JSON Schema + Anthropic agent guidance, 2026-09-23",
      whatChanged: "2026.09.11: T7 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t7-m3",
    trackId: "T7",
    phase: "B",
    title: "Customer-stack integration",
    outcome:
      "Integrate into the customer's APIs, auth, and legacy formats, and push through middleware pain.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: what the integration contract lists.",
    lessons: [
      {
        id: "t7-m3-l1",
        order: 1,
        title: "Their API, their auth",
        minutes: 6,
        oneLineArtifactPrompt: "One line: the three things real auth touches.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The demo called its own API with a test key. The real integration spoke a legacy auth flow with tokens that expired on a schedule.",
          },
          {
            kind: "text",
            text: "MECHANISM — Integration works inside their stack: their endpoints, their auth, their formats. Auth is a real contract — service accounts, token refresh, scopes — and legacy formats are a fact to marshal, not a bug in someone else. The integration contract lists endpoints, auth, formats, and the middleware in between.",
          },
          {
            kind: "example",
            title: "SEE IT — The contract table",
            body: "Endpoint: order API v2. Auth: OAuth, refresh hourly, scopes orders.read. Format: fixed-width from 2009, with a mapping table. Middleware: the VPN that drops idle sockets.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — capture the auth reality\necho "grant: $(auth_type)"\necho "expiry: $(token_ttl) min"\necho "refresh: $(automatic && echo yes || echo manual)"\necho "scope: $(scopes_required)"',
            caption: "Four lines that keep token pain visible.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If the integration works only with the test key, it is still a demo.",
          },
        ],
      },
      {
        id: "t7-m3-l2",
        order: 2,
        title: "Legacy formats and middleware pain",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what middleware does between the systems.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — A 2009 fixed-width export, a 2026 JSON API, and twelve years of mediation in between. The mappings, not the models, became the project.",
          },
          {
            kind: "text",
            text: "MECHANISM — Legacy formats are mapped, not argued with: field-by-field translation, documented. Middleware — queues, gateways, proxies — owns the reliability between systems. Integration time disappears in three places: format mapping, auth flows, and middleware behavior.",
          },
          {
            kind: "example",
            title: "SEE IT — The mapping row",
            body: "CUST-ID (cols 1-9, zero-padded) → customerId string. Each legacy field gets a row; each row is testable. The mapping is the deliverable the next dev will read.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — one mapping, tested\nlegacy = "000001234"\nmapped = str(int(legacy.strip()))\nassert mapped == "1234"\nprint("mapped", mapped)',
            caption: "One field, one transform, one assertion.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 stacks still run on middleware seams; the integration chart is read as often as the model score.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t7-m3-p1",
        kind: "mcq",
        prompt: "Real integration auth includes:",
        options: [
          { text: "Service accounts, token refresh, and scopes", correct: true },
          { text: "A test key forever", correct: false },
          { text: "The demo bypass", correct: false },
          { text: "The ten-year password", correct: false },
        ],
        hints: ["It is a contract.", "Tokens move and expire."],
        explode: "Auth is service accounts, refresh, and scopes — not a test key.",
        bloom: 1,
      },
      {
        id: "t7-m3-p2",
        kind: "mcq",
        prompt: "Legacy formats are handled by:",
        options: [
          { text: "Documented field-by-field mapping", correct: true },
          { text: "Fixing the upstream system", correct: false },
          { text: "Ignoring the columns", correct: false },
          { text: "Retyping into the demo", correct: false },
        ],
        hints: ["Map, don't fight.", "Each row testable."],
        explode: "Legacy formats get mapped and documented, not argued with.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t7-m3-c1",
      title: "m3 gate — customer-stack integration",
      items: [
        {
          id: "t7-m3-c1-i1",
          kind: "mcq",
          prompt: "The integration contract lists:",
          options: [
            { text: "Endpoints, auth, formats, and middleware", correct: true },
            { text: "The model's parameter count", correct: false },
            { text: "The conference talks", correct: false },
            { text: "The slide deck only", correct: false },
          ],
          hints: ["Four moving parts.", "Their world, exact."],
          explode: "Endpoints, auth, formats, and middleware are the contract.",
          bloom: 1,
        },
        {
          id: "t7-m3-c1-i2",
          kind: "mcq",
          prompt: "A working integration is proven by:",
          options: [
            { text: "Running under their real auth and formats", correct: true },
            { text: "A test key passing", correct: false },
            { text: "A smooth demo", correct: false },
            { text: "A larger prompt", correct: false },
          ],
          hints: ["Their environment is the bar.", "Test keys hide reality."],
          explode: "Real auth plus real formats is the only proof.",
          bloom: 2,
        },
        {
          id: "t7-m3-c1-i3",
          kind: "mcq",
          prompt: "Middleware pain mostly shows up as:",
          options: [
            { text: "Reliability seams: drops, timeouts, queues", correct: true },
            { text: "A slower tokenizer", correct: false },
            { text: "A higher learning rate", correct: false },
            { text: "A missing view", correct: false },
          ],
          hints: ["Between systems.", "The invisible layer."],
          explode: "Middleware is where reliability lives and dies.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [1283, 1289, 1291, 1297],
      application: {
        brief: [
          "Paste one sentence naming the AUTH contract that proves the integration is real, and the LEGACY format you would map first.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)auth", label: "auth token", points: 1 },
            { re: "(?i)legacy", label: "legacy token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "integration contract", def: "Endpoints, auth, formats, and middleware in writing." },
        { term: "auth flow", def: "Service accounts, refresh, and scopes." },
        { term: "legacy format", def: "An old wire format handled by mapping, not remonstrance." },
        { term: "middleware", def: "The seams between systems that own reliability." },
        { term: "mapping table", def: "The testable field-by-field translation rows." },
      ],
      cheatLines: [
        "Works with the test key still means demo.",
        "Auth is a contract: grant, expiry, refresh, scope.",
        "Legacy formats are mapped, not fixed.",
        "The middleware chart is read monthly.",
      ],
      runBook: [
        "Write the four-line auth reality for their API.",
        "Map one legacy field with a test.",
        "Draw the middleware seams between the systems.",
      ],
      pointers: [
        { label: "MCP — model context protocol", href: "https://modelcontextprotocol.io/", why: "Standard shims between AI and customer tools." },
        { label: "Claude — prompt engineering overview", href: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview", why: "Shaping prompts to constrained integrations." },
      ],
    },
    fieldNotes: [
      { takeaway: "The demo died at the auth seam; the contract table saved the real build.", source: "field note: integration, 2026" },
      { takeaway: "The 2009 fixed-width mapping became the most-read file in the repo.", source: "field note: FDE log, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "MCP + Claude docs, 2026-09-23",
      whatChanged: "2026.09.11: T7 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t7-m4",
    trackId: "T7",
    phase: "B",
    title: "Data plumbing",
    outcome:
      "Ingest customer data through SQL and pipelines, and keep lineage so every model input is traceable.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: why lineage is the data contract.",
    lessons: [
      {
        id: "t7-m4-l1",
        order: 1,
        title: "Ingestion and SQL reality",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what ingestion turns raw data into.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The model was fine; the ingestion was the project. Eight tables, four silos, one export that only ran at night.",
          },
          {
            kind: "text",
            text: "MECHANISM — Ingestion pulls raw data on a schedule from their stores into a working shape. SQL reality: joins across silos, null policies, and freshness — the pipeline is judged by what it turns into usable tables, not by its breadth.",
          },
          {
            kind: "example",
            title: "SEE IT — Ingestion row",
            body: "orders nightly from the legacy export, mapped to customerId, with a null policy and a run log. Every table comes with a why and a when.",
          },
          {
            kind: "code",
            lang: "sql",
            code: '-- DO IT — trace one joined row\nSELECT c.customer_id, o.last_order_date\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE o.last_order_date IS NULL',
            caption: "The join is the pipeline; the null policy is the honesty.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If the pipeline cannot say when a table last refreshed, it has no freshness contract.",
          },
        ],
      },
      {
        id: "t7-m4-l2",
        order: 2,
        title: "Lineage for AI",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what lineage answers about a model input.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The score changed overnight and no one knew why. Lineage answered in one query: this column now comes from the new mapping.",
          },
          {
            kind: "text",
            text: "MECHANISM — Lineage records where each field came from, through which join, from which source, updated when. For AI, it turns the score back into a story — which source, which transform. A model input without lineage is a claim you cannot defend.",
          },
          {
            kind: "example",
            title: "SEE IT — The lineage chain",
            body: "score.feature_x ← sum(orders.amount, 90d) ← orders_legacy export, nightly. Read forward for use, backward for blame.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — one lineage row\necho "field: fea_x"\necho "source: orders_legacy nightly"\necho "transform: sum(amount, 90d)"\necho "last_upd: $(date -d @last_run)"',
            caption: "Four fields trace one model input.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 teams trace model inputs to source the moment a score moves; lineage is the debugger.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t7-m4-p1",
        kind: "mcq",
        prompt: "Ingestion turns raw customer data into:",
        options: [
          { text: "Usable tables with a refresh contract", correct: true },
          { text: "A new model each night", correct: false },
          { text: "A prettier dashboard", correct: false },
          { text: "A chat window", correct: false },
        ],
        hints: ["Schedules and joins define it.", "Freshness matters."],
        explode: "Ingestion makes data usable and states when it refreshed.",
        bloom: 1,
      },
      {
        id: "t7-m4-p2",
        kind: "mcq",
        prompt: "Lineage answers the question:",
        options: [
          { text: "Where did this field come from?", correct: true },
          { text: "What is the model's loss?", correct: false },
          { text: "Who wrote the prompt?", correct: false },
          { text: "When is the demo?", correct: false },
        ],
        hints: ["Source to transform.", "Defend the score."],
        explode: "Lineage traces every input back to source and transform.",
        bloom: 1,
      },
    ],
    checkpoint: {
      id: "t7-m4-c1",
      title: "m4 gate — data plumbing",
      items: [
        {
          id: "t7-m4-c1-i1",
          kind: "mcq",
          prompt: "A pipeline is judged by:",
          options: [
            { text: "What usable tables it produces, when fresh", correct: true },
            { text: "The length of its YAML", correct: false },
            { text: "The model's rank", correct: false },
            { text: "The number of dashboards", correct: false },
          ],
          hints: ["Output and freshness.", "Not breadth."],
          explode: "Usable output plus a refresh contract is the pipeline standard.",
          bloom: 2,
        },
        {
          id: "t7-m4-c1-i2",
          kind: "mcq",
          prompt: "Lineage for AI matters because:",
          options: [
            { text: "It turns a score into a defensible story", correct: true },
            { text: "It replaces the model", correct: false },
            { text: "It increases token counts", correct: false },
            { text: "It speeds up training", correct: false },
          ],
          hints: ["Defendable inputs.", "Blame maps to source."],
          explode: "Lineage makes model inputs traceable and defensible.",
          bloom: 2,
        },
        {
          id: "t7-m4-c1-i3",
          kind: "mcq",
          prompt: "When a score moves overnight, first check:",
          options: [
            { text: "The lineage of the changed input", correct: true },
            { text: "The GPU temperature", correct: false },
            { text: "The meeting calendar", correct: false },
            { text: "The slide count", correct: false },
          ],
          hints: ["Inputs changed.", "Trace to source."],
          explode: "A moved score traces to a changed input lineage.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [1301, 1303, 1307, 1319],
      application: {
        brief: [
          "Paste one sentence naming the INGEST schedule that keeps a table fresh, and the LINEAGE row that traces one model input to its source.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)ingest", label: "ingest token", points: 1 },
            { re: "(?i)lineage", label: "lineage token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "ingestion", def: "Pulling raw data into usable tables on a schedule." },
        { term: "pipeline", def: "The slice, join, and freshness chain." },
        { term: "null policy", def: "The stated rule for missing values." },
        { term: "lineage", def: "Field to source to transform, traceable." },
        { term: "freshness", def: "When a table last refreshed and by whom." },
      ],
      cheatLines: [
        "Ingestion is the project; the model is the last mile.",
        "A join without a null policy is a rumor.",
        "Lineage turns a score into a story.",
        "No freshness contract, no pipeline.",
      ],
      runBook: [
        "Write the ingestion row: source, schedule, mapping.",
        "Run the trace query for one model input.",
        "Record a lineage row for one field.",
      ],
      pointers: [
        { label: "Langfuse — observability", href: "https://langfuse.com/", why: "Tracing inputs and outputs end to end." },
        { label: "FastAPI — data APIs", href: "https://fastapi.tiangolo.com/", why: "Clean ingestion endpoints for customer data." },
      ],
    },
    fieldNotes: [
      { takeaway: "The eight-table silo problem died when ingestion got a schedule and a null policy.", source: "field note: plumbing, 2026" },
      { takeaway: "The overnight score change was one lineage row: the new mapping.", source: "field note: FDE log, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "Langfuse + FastAPI docs, 2026-09-23",
      whatChanged: "2026.09.11: T7 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t7-m5",
    trackId: "T7",
    phase: "C",
    title: "Deployment in messy environments",
    outcome:
      "Ship into their environment with isolated config, real secrets handling, and containers that run anywhere.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: why isolated config is the first deploy.",
    lessons: [
      {
        id: "t7-m5-l1",
        order: 1,
        title: "Config and environment isolation",
        minutes: 6,
        oneLineArtifactPrompt: "One line: the three environments a deploy touches.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — It worked on their laptop, which is the deployment story's first lie. Isolation is what makes it work on their server.",
          },
          {
            kind: "text",
            text: "MECHANISM — Config is a contract, not a magic constant: each environment dev, staging, and the customer's production gets isolated, explicit settings. Read config, not code, per environment; the deploy that works only on the laptop is config leaking its way in.",
          },
          {
            kind: "example",
            title: "SEE IT — The env table",
            body: "dev: local db, test keys. staging: shared db, staging creds. customer: their db, their auth. Each column explicit; nothing inherited by accident.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — config by environment\nfor env in dev staging customer; do\n  echo "$env: host=$(config_get $env db.host) auth=$(config_get $env auth.mode)"\ndone',
            caption: "Every environment reads its own explicit config.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If it works only on the laptop, the environment was the deliverable that never shipped.",
          },
        ],
      },
      {
        id: "t7-m5-l2",
        order: 2,
        title: "Secrets and containers",
        minutes: 5,
        oneLineArtifactPrompt: "One line: where secrets should never live.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The deployment script had the API key on line seven, and the repo had history. Containers fixed the run; the secret store fixed the shame.",
          },
          {
            kind: "text",
            text: "MECHANISM — Secrets come from a store or environment injection, never from code, images, or history. Containers wrap the build so it runs anywhere: pinned base, build and run stages, and config injected at startup. The container is the honesty test — it runs the same in dev and on their box.",
          },
          {
            kind: "example",
            title: "SEE IT — Secret rules",
            body: "From env at start: yes. In code: never. In the image: never. In shell history: never. One leak is enough to price the rule.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — inject, do not embed\napp run --env-file ./customer.env\necho "key source: secret store, not the image"\n# secret never lands in the image history',
            caption: "Secrets arrive at start, from outside the image.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 deploys inject secrets at runtime; an image with a key is a findable bug.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t7-m5-p1",
        kind: "mcq",
        prompt: "Environment isolation means:",
        options: [
          { text: "Each env reads explicit, separate config", correct: true },
          { text: "One config that happens to work", correct: false },
          { text: "Config only in the laptop profile", correct: false },
          { text: "Config stored in the image", correct: false },
        ],
        hints: ["Dev, staging, customer.", "Explicit reads."],
        explode: "Isolation is explicit config per environment.",
        bloom: 1,
      },
      {
        id: "t7-m5-p2",
        kind: "mcq",
        prompt: "Secrets should be injected:",
        options: [
          { text: "At runtime from a store or env", correct: true },
          { text: "In the image source", correct: false },
          { text: "In the repo history", correct: false },
          { text: "In the demo script", correct: false },
        ],
        hints: ["Not in artifacts.", "Start time from outside."],
        explode: "Secrets come from stores and env, never from artifacts.",
        bloom: 1,
      },
    ],
    checkpoint: {
      id: "t7-m5-c1",
      title: "m5 gate — messy-environment deploy",
      items: [
        {
          id: "t7-m5-c1-i1",
          kind: "mcq",
          prompt: "The first deploy deliverable is:",
          options: [
            { text: "A config contract that runs in their environment", correct: true },
            { text: "A laptop screenshot", correct: false },
            { text: "A chat transcript", correct: false },
            { text: "A slide deck", correct: false },
          ],
          hints: ["Their box is the bar.", "Not the laptop."],
          explode: "Config isolation is what makes their environment run it.",
          bloom: 2,
        },
        {
          id: "t7-m5-c1-i2",
          kind: "mcq",
          prompt: "An image that runs the same in dev and production is:",
          options: [
            { text: "The honesty test of the container", correct: true },
            { text: "A demo nicety", correct: false },
            { text: "A training metric", correct: false },
            { text: "An auth option", correct: false },
          ],
          hints: ["Reproducibility across boxes.", "Pin and stage."],
          explode: "The same-run image proves the deploy is real.",
          bloom: 2,
        },
        {
          id: "t7-m5-c1-i3",
          kind: "mcq",
          prompt: "The secrets rule is:",
          options: [
            { text: "Runtime injection only, never in artifacts", correct: true },
            { text: "Keys in the image are fine", correct: false },
            { text: "Keys in the repo are fine", correct: false },
            { text: "Keys in the shell history are fine", correct: false },
          ],
          hints: ["Start time, from outside.", "Artifacts are public-ish."],
          explode: "Secrets arrive at start from stores; artifacts never hold them.",
          bloom: 1,
        },
      ],
      passBar: 0.75,
      seedPool: [1321, 1327, 1361, 1367],
      application: {
        brief: [
          "Paste one sentence naming the CONFIG isolation that makes a deploy run in their box, and the SECRET injection that keeps keys out of artifacts.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)config", label: "config token", points: 1 },
            { re: "(?i)secret", label: "secret token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "env isolation", def: "Explicit config per dev, staging, and customer." },
        { term: "config contract", def: "Settings read per environment, never baked." },
        { term: "secret store", def: "The safe runtime source for keys and creds." },
        { term: "container", def: "A pinned build that runs the same everywhere." },
        { term: "injection", def: "Delivering config and secrets at start time." },
      ],
      cheatLines: [
        "Works on the laptop is the first lie.",
        "Read config per environment, not code per box.",
        "Secrets inject at start from a store.",
        "The same-run image is the honesty test.",
      ],
      runBook: [
        "Write the three-environment config table.",
        "Build a pinned container with separate stages.",
        "Inject secrets at start and verify none sit in the image.",
      ],
      pointers: [
        { label: "OWASP — GenAI application security", href: "https://genai.owasp.org/", why: "Secrets and config security rails." },
        { label: "FastAPI — deployment", href: "https://fastapi.tiangolo.com/", why: "Containerized serving patterns." },
      ],
    },
    fieldNotes: [
      { takeaway: "The works-on-laptop deploy was config leaking; the env table fixed it in a day.", source: "field note: deploy, 2026" },
      { takeaway: "Line seven of the deployment script had the key; the store moved it and the history was scrubbed.", source: "field note: FDE log, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "OWASP GenAI + FastAPI docs, 2026-09-23",
      whatChanged: "2026.09.11: T7 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t7-m6",
    trackId: "T7",
    phase: "C",
    title: "The AI layer inside the stack",
    outcome:
      "Reuse T3 and T4 assets — agents, evals, prompts — under the customer's constraints and roadmaps.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: what changes when an agent lands in a customer stack.",
    lessons: [
      {
        id: "t7-m6-l1",
        order: 1,
        title: "Reuse under new constraints",
        minutes: 6,
        oneLineArtifactPrompt: "One line: the reuse checklist for a customer deployment.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The agent that ran great on open tools met the customer's closed API, their auth, and a vocab list. The agent survived; the assumptions did not.",
          },
          {
            kind: "text",
            text: "MECHANISM — Reuse T3 and T4 assets — prompts, agents, evals — as starting points, then adapt to constraints: their tools, their auth, their data formats, their latency budget. The checklist: tools exist in their stack, prompts respect their vocab, evals run on their data.",
          },
          {
            kind: "example",
            title: "SEE IT — The reuse table",
            body: "Prompt: reuse, reworded to their domain. Tool: rebuilt on their API. Evals: rerun on their data. Reuse the muscle, not the exact copy.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — the constraints pass\nfor c in tools auth vocab latency evals; do\n  echo "$c: $(check_constraint "$c" && echo ok || echo adapt)"\ndone',
            caption: "Five gated rows between asset and customer.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — A reused asset that ignores their constraints is a demo wearing a production suit.",
          },
        ],
      },
      {
        id: "t7-m6-l2",
        order: 2,
        title: "The agent as a small product",
        minutes: 5,
        oneLineArtifactPrompt: "One line: the three product rails around a deployed agent.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The agent answered fine and nobody trusted it. The rails — who can call it, what it may touch, what it logs — were the product.",
          },
          {
            kind: "text",
            text: "MECHANISM — Inside the stack, the agent is a small product: an access policy, a permission surface, and a log trail. It acts on their data with their keys, under a budget, and every action is replayable. The rails are what the customer actually deploys.",
          },
          {
            kind: "example",
            title: "SEE IT — The rails checklist",
            body: "Access: two teams. Permissions: read orders, never write. Log: every tool call archived. A small product with a fence it will not cross.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — the three rails in one read\necho "access: $(access_list)"\necho "perms: $(perm_policy)"\necho "log: $(log_sink)"',
            caption: "Access, permissions, and log — the deployable rail set.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 agent deployments are bought on their rails: what it may touch and what it leaves behind.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t7-m6-p1",
        kind: "mcq",
        prompt: "Reusing T3/T4 assets in a customer stack means:",
        options: [
          { text: "Adapting tools, prompts, and evals to their constraints", correct: true },
          { text: "Copying the asset unchanged", correct: false },
          { text: "Rewriting everything from zero", correct: false },
          { text: "Deleting the evals", correct: false },
        ],
        hints: ["Their stack shifts the copy.", "Reuse the muscle."],
        explode: "Reuse adapts to tools, auth, vocab, and data.",
        bloom: 2,
      },
      {
        id: "t7-m6-p2",
        kind: "mcq",
        prompt: "The product rails around a deployed agent are:",
        options: [
          { text: "Access, permissions, and an action log", correct: true },
          { text: "A better tokenizer", correct: false },
          { text: "A larger context window", correct: false },
          { text: "A faster GPU", correct: false },
        ],
        hints: ["Who, what it may touch, what it records.", "These are what ships."],
        explode: "Access, permission surface, and log trail are the rails.",
        bloom: 1,
      },
    ],
    checkpoint: {
      id: "t7-m6-c1",
      title: "m6 gate — AI layer in the stack",
      items: [
        {
          id: "t7-m6-c1-i1",
          kind: "mcq",
          prompt: "The reuse checklist for a customer deployment is:",
          options: [
            { text: "Tools, auth, vocab, latency, evals", correct: true },
            { text: "Logo, palette, slogan, jingle", correct: false },
            { text: "GPU, RAM, fan, cable", correct: false },
            { text: "Seat, desk, floor, floor", correct: false },
          ],
          hints: ["Five constraints.", "Match the muscle to the box."],
          explode: "Tools, auth, vocab, latency, and evals gate the reuse.",
          bloom: 1,
        },
        {
          id: "t7-m6-c1-i2",
          kind: "mcq",
          prompt: "An agent in a customer stack is best treated as:",
          options: [
            { text: "A small product with rails around it", correct: true },
            { text: "A free transcript generator", correct: false },
            { text: "An ungoverned script", correct: false },
            { text: "A marketing term", correct: false },
          ],
          hints: ["Access, perms, logs.", "What the customer deploys."],
          explode: "The rails, not the model, are the deployed product.",
          bloom: 2,
        },
        {
          id: "t7-m6-c1-i3",
          kind: "mcq",
          prompt: "The action log matters because:",
          options: [
            { text: "Every tool call is replayable", correct: true },
            { text: "It increases token count", correct: false },
            { text: "It replaces the model", correct: false },
            { text: "It slows the loop", correct: false },
          ],
          hints: ["Trust through evidence.", "Trace any action."],
          explode: "The log makes agent behavior replayable and trustworthy.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [1373, 1381, 1399, 1409],
      application: {
        brief: [
          "Paste one sentence naming a REUSE asset from T3 or T4 and the customer CONSTRAINT you had to adapt first.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)reuse", label: "reuse token", points: 1 },
            { re: "(?i)constrain", label: "constraint token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "reuse", def: "Adapting existing prompts, agents, and evals, not copying them." },
        { term: "constraint", def: "Customer-side limits: tools, auth, vocab, latency." },
        { term: "rails", def: "Access, permissions, and the action log." },
        { term: "small product", def: "The agent framed as a governed, deployable unit." },
        { term: "replayable", def: "Any agent action traceable to a log." },
      ],
      cheatLines: [
        "Reuse the muscle, adapt the copy to their box.",
        "Tools, auth, vocab, latency, evals gate it.",
        "The rails are the product; access, perms, logs.",
        "A constraint-ignoring asset is a demo in a suit.",
      ],
      runBook: [
        "Run the five-gated constraints pass on a reused asset.",
        "Write the three rails: access, permissions, log.",
        "Replay one tool call from the log.",
      ],
      pointers: [
        { label: "Anthropic — building effective agents", href: "https://www.anthropic.com/research/building-effective-agents", why: "Agent structure reused inside customer stacks." },
        { label: "OpenCode — docs", href: "https://opencode.ai", why: "A real agent whose rails you can inspect." },
      ],
    },
    fieldNotes: [
      { takeaway: "The open-tools agent met a closed API and survived; the assumptions were what changed.", source: "field note: integration, 2026" },
      { takeaway: "The customer bought the rails — access, perms, logs — not the demo.", source: "field note: FDE log, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "Anthropic agent guidance + OpenCode, 2026-09-23",
      whatChanged: "2026.09.11: T7 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t7-m7",
    trackId: "T7",
    phase: "C",
    title: "Evals as the trust mechanism",
    outcome:
      "Demonstrate quality inside the customer's own data, and turn evals into the trust engine.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: why evals must run on their data.",
    lessons: [
      {
        id: "t7-m7-l1",
        order: 1,
        title: "Quality in their data",
        minutes: 6,
        oneLineArtifactPrompt: "One line: the eval that convinces a customer.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The model scored beautifully on public benchmarks and awkwardly on their invoices. The difference was whose data was in the eval set.",
          },
          {
            kind: "text",
            text: "MECHANISM — A generic demo is not evidence in their world. Evals must run on their data: curated, labeled examples from their actual formats, scored against their operating point. The trusted demo shows the metric inside their environment, not a benchmark elsewhere.",
          },
          {
            kind: "example",
            title: "SEE IT — Their-data eval",
            body: "Take their invoices, label 40, run the feature, and report hits at k and the loss table. The customer can smell a demo run on someone else's data.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — eval on their set\nrun = eval_on(customer_examples, feature)\nprint("precision", round(run.precision, 3), "recall", round(run.recall, 3))\nprint("loss table", run.loss_table)',
            caption: "Their data, their numbers, one screen.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — Evidence on public data is a demo; evidence on their data is trust.",
          },
        ],
      },
      {
        id: "t7-m7-l2",
        order: 2,
        title: "Evals as the trust engine",
        minutes: 5,
        oneLineArtifactPrompt: "One line: how evals become the weekly trust ritual.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — After the demo, comes the doubt: will it still work next month? The eval set, rerun every week in their data, is the answer.",
          },
          {
            kind: "text",
            text: "MECHANISM — Evals are a recurring ritual, not a launch artifact: versioned sets on their data, run on a cadence, reported in their language. A regression shows up as a number before it shows up as a complaint. The eval cadence is the trust engine of the engagement.",
          },
          {
            kind: "example",
            title: "SEE IT — The weekly read",
            body: "Week six: hits at k 0.84. Week seven: 0.79, arrow down, flagged. The conversation starts from the number, not from who said what.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — the weekly ritual\nscore=$(run_eval customer_set)\ngolden=$(cat golden.txt)\nif [ "$score" -lt "$golden" ]; then echo "flag: $score below $golden"; else echo "ok: $score"; fi',
            caption: "The weekly rerun with a golden bar.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 engagements renew on eval cadence; a trust engine numbers beats a trust monster meeting.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t7-m7-p1",
        kind: "mcq",
        prompt: "The eval that convinces a customer runs on:",
        options: [
          { text: "Their own labeled data", correct: true },
          { text: "A public benchmark only", correct: false },
          { text: "The demo dataset", correct: false },
          { text: "The competitor's data", correct: false },
        ],
        hints: ["Their world is the bar.", "Public scores are a demo."],
        explode: "Their data makes the eval trust, not spectacle.",
        bloom: 1,
      },
      {
        id: "t7-m7-p2",
        kind: "mcq",
        prompt: "Evals become a trust engine when:",
        options: [
          { text: "They rerun on a cadence and regressions flag", correct: true },
          { text: "They run once at launch", correct: false },
          { text: "They stay inside the team", correct: false },
          { text: "They use the golden data only", correct: false },
        ],
        hints: ["Recurring ritual.", "Numbers before complaints."],
        explode: "A versioned, cadenced, reported eval ritual builds trust.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t7-m7-c1",
      title: "m7 gate — evals as trust",
      items: [
        {
          id: "t7-m7-c1-i1",
          kind: "mcq",
          prompt: "The customer-trusting eval must:",
          options: [
            { text: "Score on their labeled examples", correct: true },
            { text: "Rank a public leaderboard", correct: false },
            { text: "Fit one slide", correct: false },
            { text: "Match the logo", correct: false },
          ],
          hints: ["Their formats are the bar.", "Evidence in their world."],
          explode: "Labeled examples from their data make the eval credible.",
          bloom: 2,
        },
        {
          id: "t7-m7-c1-i2",
          kind: "mcq",
          prompt: "A regression on the weekly eval shows up as:",
          options: [
            { text: "A number dropping below the golden bar", correct: true },
            { text: "A complaint from the account team", correct: false },
            { text: "A slower demo", correct: false },
            { text: "A quieter office", correct: false },
          ],
          hints: ["Numbers first.", "Then the conversation."],
          explode: "The flagged number precedes and explains the complaint.",
          bloom: 2,
        },
        {
          id: "t7-m7-c1-i3",
          kind: "mcq",
          prompt: "The eval ritual is best paired with:",
          options: [
            { text: "A golden bar and a flag rule", correct: true },
            { text: "A longer prompt", correct: false },
            { text: "A secret threshold", correct: false },
            { text: "A fancier model", correct: false },
          ],
          hints: ["The bar is public.", "The flag starts the talk."],
          explode: "A golden bar plus a flag rule makes the ritual decisive.",
          bloom: 1,
        },
      ],
      passBar: 0.75,
      seedPool: [1423, 1427, 1429, 1433],
      application: {
        brief: [
          "Paste one sentence naming the THEIR-data labels that make an eval credible, and the QUALITY bar a weekly rerun compares to.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)their", label: "their-data token", points: 1 },
            { re: "(?i)quality", label: "quality token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "customer eval", def: "Labeled examples from their data and formats." },
        { term: "golden bar", def: "The published quality threshold for weekly reruns." },
        { term: "flag rule", def: "The condition that opens a regression conversation." },
        { term: "eval cadence", def: "The scheduled rerun on the customer's set." },
        { term: "trust engine", def: "Numbers that speak before anyone complains." },
      ],
      cheatLines: [
        "Public scores are a demo; their data is trust.",
        "Label forty of their examples; that is the eval.",
        "Rerun weekly; regressions flag as numbers.",
        "The golden bar is public; the flag is a talk.",
      ],
      runBook: [
        "Label forty customer examples and score the feature.",
        "Write the golden bar and the flag rule.",
        "Run the weekly rerun and read the flag.",
      ],
      pointers: [
        { label: "Anthropic — evaluating AI agents", href: "https://www.anthropic.com/engineering/evaluating-ai-agents", why: "Eval design that travels into customer work." },
        { label: "OpenAI — evals", href: "https://github.com/openai/evals", why: "The regression-run framework behind trust." },
      ],
    },
    fieldNotes: [
      { takeaway: "The benchmark beauty number died the day we ran the set on their invoices.", source: "field note: eval, 2026" },
      { takeaway: "The week-seven flag opened the conversation; the number, not a complaint, led.", source: "field note: FDE log, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "Anthropic eval guidance + OpenAI evals, 2026-09-23",
      whatChanged: "2026.09.11: T7 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t7-m8",
    trackId: "T7",
    phase: "D",
    title: "Governance and compliance",
    outcome:
      "Run tenant isolation, retention, SLOs, and audits so the deployment passes a compliance review.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: the compliance rail list that survives review.",
    lessons: [
      {
        id: "t7-m8-l1",
        order: 1,
        title: "Tenant isolation and retention",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what tenant isolation prevents.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Two customers, one shared database, and a join that could cross the wrong boundary. Isolation is the first compliance artifact.",
          },
          {
            kind: "text",
            text: "MECHANISM — Tenant isolation guarantees one customer's data never appears in another's results: separate keys, per-tenant scopes, and tests that assert the boundary. Retention sets how long data and logs live, then deletes them on a schedule. Both are checkable, so both survive review.",
          },
          {
            kind: "example",
            title: "SEE IT — The isolation check",
            body: "Tenant A queries and gets zero of tenant B's rows, by test. Logs purge by policy: 90 days, automated. Both read as rows in a compliance report.",
          },
          {
            kind: "code",
            lang: "sql",
            code: '-- DO IT — the boundary test\nSELECT COUNT(*) FROM results r\nJOIN tenants t ON t.id = r.tenant_id\nWHERE t.name <> :tenant  -- must be 0 rows',
            caption: "A zero-row join is the isolation proof.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If isolation is not a tested assertion, it is a hope.",
          },
        ],
      },
      {
        id: "t7-m8-l2",
        order: 2,
        title: "SLOs and the audit trail",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what an audit trail proves about a deployment.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The reviewer asked three questions: who saw it, when did it break, and where is the record. SLOs and the audit trail answered all three.",
          },
          {
            kind: "text",
            text: "MECHANISM — SLOs are the measurable promise: uptime, latency, and accuracy bars, reported on a cadence. The audit trail logs every meaningful action with who, when, and what, and it is not deletable by the running app. Together they turn the deployment into a reviewable object.",
          },
          {
            kind: "example",
            title: "SEE IT — The review answers",
            body: "Who saw it: access log, every query. When it broke: SLO dashboard, last incident with a timestamp. Where is the record: append-only audit store.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — the audit row\nprintf "%s\\t%s\\t%s\\t%s\\n" "$(ts)" "$who" "$action" "$tenant" >> audit.log\nchmod a-w audit.log   # append-only for the reader',
            caption: "Who, when, what — appended, not editable.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 compliance reviews open an audit store and an SLO page first; both must exist before the call.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t7-m8-p1",
        kind: "mcq",
        prompt: "Tenant isolation is proven by:",
        options: [
          { text: "Tests that assert no cross-tenant rows", correct: true },
          { text: "A promise in the contract", correct: false },
          { text: "One shared database", correct: false },
          { text: "A longer cache", correct: false },
        ],
        hints: ["Checkable.", "Zero rows across."],
        explode: "Isolation is a tested boundary, not a promise.",
        bloom: 1,
      },
      {
        id: "t7-m8-p2",
        kind: "mcq",
        prompt: "A retention policy must:",
        options: [
          { text: "Delete data and logs on a schedule", correct: true },
          { text: "Keep everything forever", correct: false },
          { text: "Hide the deletion dates", correct: false },
          { text: "Apply to the backup image", correct: false },
        ],
        hints: ["Lifecycle, automated.", "Policy to schedule."],
        explode: "Retention sets and runs an automated deletion schedule.",
        bloom: 1,
      },
    ],
    checkpoint: {
      id: "t7-m8-c1",
      title: "m8 gate — governance and compliance",
      items: [
        {
          id: "t7-m8-c1-i1",
          kind: "mcq",
          prompt: "The compliance rail list that survives review is:",
          options: [
            { text: "Isolation, retention, SLOs, audit trail", correct: true },
            { text: "Slides, swag, seating, sounds", correct: false },
            { text: "Model size, rank, peers", correct: false },
            { text: "Logo, font, palette", correct: false },
          ],
          hints: ["Four checkable rails.", "Each survives a question."],
          explode: "Isolation, retention, SLOs, and audit make the review answerable.",
          bloom: 1,
        },
        {
          id: "t7-m8-c1-i2",
          kind: "mcq",
          prompt: "An SLO is:",
          options: [
            { text: "A measurable, reported promise", correct: true },
            { text: "A secret internal guess", correct: false },
            { text: "A demo nicety", correct: false },
            { text: "A config comment", correct: false },
          ],
          hints: ["Measured and public.", "Uptime, latency, accuracy."],
          explode: "SLOs are measured, reported promises.",
          bloom: 1,
        },
        {
          id: "t7-m8-c1-i3",
          kind: "mcq",
          prompt: "The audit trail must be:",
          options: [
            { text: "Append-only and readable by reviewers", correct: true },
            { text: "Deletable by the running app", correct: false },
            { text: "Visible to customers only", correct: false },
            { text: "Human-read impossible", correct: false },
          ],
          hints: ["It proves who and when.", "Not editable in operation."],
          explode: "An append-only, reviewable trail is the evidence.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [1439, 1447, 1451, 1453],
      application: {
        brief: [
          "Paste one sentence naming the TENANT boundary you test for zero cross-leaks, and the SLO you report on a cadence.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)tenant", label: "tenant token", points: 1 },
            { re: "(?i)slo", label: "slo token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "tenant isolation", def: "The tested boundary that keeps customers apart." },
        { term: "retention", def: "Automated deletion of data and logs by policy." },
        { term: "SLO", def: "A measured, reported service promise." },
        { term: "audit trail", def: "Append-only who-when-what records." },
        { term: "append-only", def: "A log the running app cannot edit." },
      ],
      cheatLines: [
        "Isolation is a test, not a contract line.",
        "Retention deletes on a schedule, automated.",
        "SLOs are reported, not imagined.",
        "The audit store is append-only.",
      ],
      runBook: [
        "Run the zero-cross-tenant assertion.",
        "Write the retention schedule and enable it.",
        "Write an SLO row and append an audit record.",
      ],
      pointers: [
        { label: "OWASP — GenAI governance", href: "https://genai.owasp.org/", why: "Governance rails for AI deployments." },
        { label: "MCP — context protocol", href: "https://modelcontextprotocol.io/", why: "Constrain tool access per tenant." },
      ],
    },
    fieldNotes: [
      { takeaway: "The reviewer asked three questions; SLOs and the audit store answered all three.", source: "field note: compliance, 2026" },
      { takeaway: "The cross-tenant join risk became a zero-row test, which is a much better sentence.", source: "field note: FDE log, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "OWASP GenAI + MCP docs, 2026-09-23",
      whatChanged: "2026.09.11: T7 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t7-m9",
    trackId: "T7",
    phase: "D",
    title: "Communication and delivery",
    outcome:
      "Explain the work in demos, READMEs, and field notes, and escalate blockers to the right person clearly.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: the audience-aware rule of a field update.",
    lessons: [
      {
        id: "t7-m9-l1",
        order: 1,
        title: "Demos, READMEs, and field notes",
        minutes: 6,
        oneLineArtifactPrompt: "One line: the README first-line test.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The two-minute demo scored; the six-line README sealed it. The customer re-read the README long after the demo faded.",
          },
          {
            kind: "text",
            text: "MECHANISM — Communication is delivery: a verbal demo for the room, a README whose first lines teach a stranger to run it, and field notes that say what shipped, what is brittle, and what is next. Write for the reader who was not in the room.",
          },
          {
            kind: "example",
            title: "SEE IT — The README first line",
            body: "Bad: install deps as usual. Good: run make serve and click the port; docs live in docs/. Teach a stranger in one screen.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — the five-line readme test\ncat > README.md <<EOF\nWhat: this service scores batches\nRun: make serve\nTry: curl localhost:8080/health\nDocs: docs/\nOwner: @fde\nEOF\ncat README.md',
            caption: "Five lines a stranger can act on.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If the readme needs a co-author to understand, it has failed the stranger test.",
          },
        ],
      },
      {
        id: "t7-m9-l2",
        order: 2,
        title: "Blocker escalation",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what an escalated blocker includes.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The blocker died in a group chat for three days. One structured line to the right owner resolved it in an afternoon.",
          },
          {
            kind: "text",
            text: "MECHANISM — Escalation is a structured message: the blocked decision, what was tried, who else it blocks, and what unblocks it by when. Escalate to the owner with the power to act, not to everyone who might care, and say what you will do next while waiting.",
          },
          {
            kind: "example",
            title: "SEE IT — The structured line",
            body: "Blocked: prod deploy needs env approval. Tried: staging passed, docs filed. Blocks: batch scoring goes live. Unblocks: write go on approval, by Friday. Owner: ops lead.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — the blocker card\nprintf "blocked: %s\\ntried: %s\\nblocks: %s\\nunblock: %s by %s\\n" \\\n  "$b" "$t" "$impact" "$ask" "$when" >> blockers.md\ncat blockers.md',
            caption: "Blocked, tried, impact, ask, when — one card.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 delivery cadence rewards the structured blocker; the group-chat graveyard claims the vague one.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t7-m9-p1",
        kind: "mcq",
        prompt: "The README reader the first line should teach is:",
        options: [
          { text: "A stranger to the project", correct: true },
          { text: "The original author", correct: false },
          { text: "The model itself", correct: false },
          { text: "The demo booth crowd", correct: false },
        ],
        hints: ["No co-author in the room.", "First screen to running."],
        explode: "The README teaches a stranger to run it.",
        bloom: 2,
      },
      {
        id: "t7-m9-p2",
        kind: "mcq",
        prompt: "A structured escalation includes:",
        options: [
          { text: "Blocked, tried, impact, ask, and when", correct: true },
          { text: "Length, mood, and memes", correct: false },
          { text: "Team size and budget", correct: false },
          { text: "The demo transcript", correct: false },
        ],
        hints: ["To the right owner.", "Actable in one read."],
        explode: "Blocked, tried, impact, ask, and when make it actable.",
        bloom: 1,
      },
    ],
    checkpoint: {
      id: "t7-m9-c1",
      title: "m9 gate — communication and delivery",
      items: [
        {
          id: "t7-m9-c1-i1",
          kind: "mcq",
          prompt: "Field notes exist to:",
          options: [
            { text: "Say what shipped, what is brittle, what is next", correct: true },
            { text: "Archive praise", correct: false },
            { text: "Count the hours", correct: false },
            { text: "Replace the code", correct: false },
          ],
          hints: ["Shipped, brittle, next.", "For the non-technical reader."],
          explode: "Field notes carry shipped, brittle, and next in plain terms.",
          bloom: 2,
        },
        {
          id: "t7-m9-c1-i2",
          kind: "mcq",
          prompt: "Escalation should go to:",
          options: [
            { text: "The owner with power to act", correct: true },
            { text: "Everyone who might care", correct: false },
            { text: "The quietest inbox", correct: false },
            { text: "The demo list", correct: false },
          ],
          hints: ["Action over broadcast.", "One owner decides."],
          explode: "Escalate to the one owner who can unblock.",
          bloom: 1,
        },
        {
          id: "t7-m9-c1-i3",
          kind: "mcq",
          prompt: "A demo supported by a strong README:",
          options: [
            { text: "Lasts longer than the applause", correct: true },
            { text: "Replaces the eval", correct: false },
            { text: "Is enough evidence", correct: false },
            { text: "Confirms the logo", correct: false },
          ],
          hints: ["The room leaves; the readme stays.", "Run it tomorrow."],
          explode: "The README is the part of the demo that persists.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [1459, 1471, 1481, 1483],
      application: {
        brief: [
          "Paste one sentence naming the README first-line promise, and the card you would ESCALATE when a decision is blocked.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)readme", label: "readme token", points: 1 },
            { re: "(?i)escalat", label: "escalate token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "verbal demo", def: "The two-minute proof told to the room." },
        { term: "README first line", def: "The line that teaches a stranger to run it." },
        { term: "field note", def: "Shipped, brittle, and next, in plain terms." },
        { term: "escalation", def: "Blocked, tried, impact, ask, when — to one owner." },
        { term: "stranger test", def: "The README must run without the author." },
      ],
      cheatLines: [
        "Write for the reader who was not in the room.",
        "The readme outlives the demo.",
        "Field notes: shipped, brittle, next.",
        "Escalate one structured card to the owner.",
      ],
      runBook: [
        "Write a five-line README and run the stranger test.",
        "Draft the field note: shipped, brittle, next.",
        "Write the blocker card and name its owner.",
      ],
      pointers: [
        { label: "Claude — prompt engineering overview", href: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview", why: "Clear instructions carry into demos and readmes." },
        { label: "Cohere — documentation", href: "https://cohere.com/docs", why: "An example of docs built for strangers." },
      ],
    },
    fieldNotes: [
      { takeaway: "The six-line readme outlived the two-minute demo by months.", source: "field note: handoff, 2026" },
      { takeaway: "The structured blocker card rescued a deploy that had marinated in chat.", source: "field note: FDE log, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "Claude docs + Cohere docs, 2026-09-23",
      whatChanged: "2026.09.11: T7 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t7-m10",
    trackId: "T7",
    phase: "D",
    title: "Capstone — end-to-end deployment",
    outcome:
      "Deploy a feature into an imagined customer stack and deliver a ten-minute field report.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: the three layers the capstone proves.",
    lessons: [
      {
        id: "t7-m10-l1",
        order: 1,
        title: "The end-to-end deployment",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what the SLO row plus the deploy proves.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The capstone ends the same way a real engagement does: not at a demo, but at a deployment with an SLO row.",
          },
          {
            kind: "text",
            text: "MECHANISM — End to end means: framed story, their-stack integration, data plumbing, deployed service, an SLO row, and an eval on their data. The artifact is the stack plus the number — proving both that it runs and that it runs well enough.",
          },
          {
            kind: "example",
            title: "SEE IT — The E2E checklist",
            body: "Story written. Auth real. Ingestion scheduled. Service up. SLO row reported. Eval on their data passing. Six checks, one deployment.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — the health deploy check\ncurl -s localhost:8080/health | jq -r ".status, (.slo.p95|tostring)"\ncurl -s localhost:8080/eval | jq -r ".hits_at_k|tostring"',
            caption: "Service up and the number reported in one read.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — The demo closes; the SLO row and the eval page stay.",
          },
        ],
      },
      {
        id: "t7-m10-l2",
        order: 2,
        title: "The ten-minute field report",
        minutes: 5,
        oneLineArtifactPrompt: "One line: the field report's four sections.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The deployment ran; the report is what makes it deliverable to a non-technical reader.",
          },
          {
            kind: "text",
            text: "MECHANISM — The field report has four parts: what we set out to do, what shipped, what is brittle, and what to do next. It is the customer's translation of the whole engagement, written in their language, with the SLO and eval numbers on the page. Ten minutes, no jargon, numbers included.",
          },
          {
            kind: "example",
            title: "SEE IT — The report skeleton",
            body: "Goal: score invoices faster. Shipped: nightly batch, hits at k 0.84. Brittle: one legacy mapping. Next: expand to returns, add a second tenant.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — the four sections\ncat > report.md <<EOF\n# Goal\nscore invoices on time\n# Shipped\nnightly batch, hits@k 0.84\n# Brittle\nlegacy mapping X\n# Next\nexpand tenants, add returns\nEOF\ncat report.md',
            caption: "Goal, shipped, brittle, next — plain and numbered.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 capstone panels time the report; a ten-minute, jargon-free delivery is the closer.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t7-m10-p1",
        kind: "mcq",
        prompt: "The end-to-end capstone proves:",
        options: [
          { text: "The stack runs and the SLO number holds", correct: true },
          { text: "A single slide exists", correct: false },
          { text: "The model has more layers", correct: false },
          { text: "The demo plays in sync", correct: false },
        ],
        hints: ["Run it, and prove it runs.", "Two objects: service and number."],
        explode: "The stack plus its reported number is the capstone evidence.",
        bloom: 2,
      },
      {
        id: "t7-m10-p2",
        kind: "mcq",
        prompt: "The field report covers:",
        options: [
          { text: "Goal, shipped, brittle, next", correct: true },
          { text: "Tickets, hours, churn, noise", correct: false },
          { text: "Epochs, layers, late nights", correct: false },
          { text: "Vendor, price, margins", correct: false },
        ],
        hints: ["Non-technical and numeric.", "Four sections."],
        explode: "Goal, shipped, brittle, and next form the report.",
        bloom: 1,
      },
    ],
    checkpoint: {
      id: "t7-m10-c1",
      title: "m10 gate — capstone",
      items: [
        {
          id: "t7-m10-c1-i1",
          kind: "mcq",
          prompt: "The E2E deployment layer list is:",
          options: [
            { text: "Story, auth, plumbing, service, SLO, eval", correct: true },
            { text: "Logo, palette, font, margin", correct: false },
            { text: "Score, rank, peers, swag", correct: false },
            { text: "Epoch, batch, seed, fan", correct: false },
          ],
          hints: ["Six checkable layers.", "Their world is the frame."],
          explode: "Story, auth, plumbing, service, SLO, and eval are the layers.",
          bloom: 1,
        },
        {
          id: "t7-m10-c1-i2",
          kind: "mcq",
          prompt: "The eval-on-their-data number matters because:",
          options: [
            { text: "It denominates quality in their world", correct: true },
            { text: "It fills the demo screen", correct: false },
            { text: "It reads faster", correct: false },
            { text: "It raises the token count", correct: false },
          ],
          hints: ["Their data is the bar.", "The number is the trust."],
          explode: "Quality measured on their data is what earns the go.",
          bloom: 2,
        },
        {
          id: "t7-m10-c1-i3",
          kind: "mcq",
          prompt: "A ten-minute field report without jargon is:",
          options: [
            { text: "The customer's translation of the engagement", correct: true },
            { text: "A technical architecture dump", correct: false },
            { text: "Optional if the demo ran", correct: false },
            { text: "A marketing moment", correct: false },
          ],
          hints: ["Their language.", "Numbers on the page."],
          explode: "The report is the engagement, translated for the customer.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [1487, 1489, 1493, 1499],
      application: {
        brief: [
          "Paste one sentence naming the FIELD layer you proved in the capstone and the REPORT that translates the stack for the customer.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)field", label: "field token", points: 1 },
            { re: "(?i)report", label: "report token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "end-to-end", def: "Story to deployment, with a reported SLO." },
        { term: "SLO row", def: "The measured, reported service promise." },
        { term: "field report", def: "Goal, shipped, brittle, next — for a human." },
        { term: "their-data eval", def: "Quality measured on the customer's examples." },
        { term: "translation", def: "Turning the engagement into customer language." },
      ],
      cheatLines: [
        "Capstone = stack plus a number, on their data.",
        "The readme and the SLO row outlive the demo.",
        "Field report: goal, shipped, brittle, next.",
        "Ten minutes, no jargon, numbers included.",
      ],
      runBook: [
        "Walk the six-layer E2E checklist for one feature.",
        "Report the SLO and their-data eval numbers.",
        "Deliver the ten-minute field report.",
      ],
      pointers: [
        { label: "Langfuse — observability", href: "https://langfuse.com/", why: "The trace and monitor rail behind the report." },
        { label: "FastAPI — deployment", href: "https://fastapi.tiangolo.com/", why: "The service layer of the end-to-end." },
        { label: "Anthropic — evaluating AI agents", href: "https://www.anthropic.com/engineering/evaluating-ai-agents", why: "The eval ritual your numbers report." },
      ],
    },
    fieldNotes: [
      { takeaway: "The panel timed the report; the SLO row answered what the demo could not.", source: "field note: capstone panel, 2026" },
      { takeaway: "Goal, shipped, brittle, next — the four sections outlived every slide.", source: "field note: FDE log, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "Langfuse + FastAPI + Anthropic eval, 2026-09-23",
      whatChanged: "2026.09.11: T7 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
];