# T7 — Forward-Deployed Eng · Content Audit

> Source of truth: `src/content/tracks/t7.ts` (generated audit — readable view)
> contentVersion: **2026.09.11** · verifiedAt: **2026-09-23**
> Validation: `npm run validate:content` → **pass** · tests 113/113 ✓ · lint ✓ · tsc ✓

Track summary: **Forward-Deployed Eng** (phase `branch`, 4 weeks, prereq `T4`)
- Graduation bar: *deploy a client metric and read it in data*
- Job signal: *Forward-Deployed Engineer*
- Modules: `t7-m1` … `t7-m10` (10 modules · 20 lessons · all lessons are 5-move runs: HOOK → MECHANISM → SEE IT → DO IT → VERIFY)

---

## Module t7-m1 — The FDE mindset

- Phase A · ~12 min/session · 3 sessions/week
- Outcome: *Own one customer across many capabilities, and rank trust and delivery above model capability.*
- Artifact prompt: One line: why trust outranks the model.

### Lessons

**L1 — One customer, many capabilities** (6 min)
- Artifact prompt: One line: the five capabilities an FDE carries for one customer.
- **HOOK** (callout · note) — The client asked for a chatbot. They actually had a data problem, two integrations, and nobody to run it. The FDE read all three.
- **MECHANISM** (text) — Forward-deployed work owns one customer across many capabilities: translation, integration, data plumbing, deployment, and communication. The model is one input. Trust outranks model capability — a smaller feature that lands beats a fancier one that stalls behind real infrastructure.
- **SEE IT** (example) — A model-contract build answers one prompt question. The FDE build answers: does it work in their stack, with their data, readable by their people, every week?
- **DO IT** (code · bash) — Five lanes, tracked per customer.
- **VERIFY** (callout · tip) — If the answer only moves a model, it is not delivery yet; delivery lands in their stack.

**L2 — Trust over model** (5 min)
- Artifact prompt: One line: what the trust ledger records.
- **HOOK** (callout · note) — The feature that was thirty percent right shipped and built trust; the demo that was ninety percent right died on arrival.
- **MECHANISM** (text) — Trust is built on delivery, honesty, and a readable field report — not on model capability. The trust ledger records what you promised, what shipped, and what broke. In forward deployment, the relationship is the asset; the model is an easily swapped implementation.
- **SEE IT** (example) — Promised: weekly scoring. Shipped: yes, batch. Broke: one auth edge, fixed and logged. The ledger is the relationship in writing.
- **DO IT** (code · bash) — Four rows; the relationship is the asset.
- **VERIFY** (callout · currentness) — 2026 customers re-ask the same question: is it real in my environment? Trust answers; the demo does not.

### Practice
- **P1** (mcq · bloom 1) — The FDE carries, for one customer: → *Translation, integration, data, deployment, communication* ✓
- **P2** (mcq · bloom 2) — Trust is built by: → *Delivery, honesty, and a readable field report* ✓

### Checkpoint — m1 gate — FDE mindset
- passBar `0.75` · seedPool `[1223, 1229, 1231, 1237]`
- I1 (mcq · bloom 1) — The FDE owns: → *One customer across many capabilities*
- I2 (mcq · bloom 2) — Trust outranks model capability because: → *Delivery and honesty keep the relationship*
- I3 (mcq · bloom 1) — The trust ledger records: → *Promised, shipped, broke, fixed*
- **Application brief**: "Paste one sentence naming the CUSTOMER who is your frame, and the TRUST that outranks any model capability in delivery."
- **Verifier** (regexes): `(?i)customer` · `(?i)trust` (2 pts total)

### Study card
- **Key terms**: FDE; trust; field report; delivery; one-customer rule
- **Cheat lines**:
  - One customer, five capabilities, one owner.
  - Trust is the asset; the model is swappable.
  - A smaller shipped feature beats a bigger stall.
  - Promise, ship, break, fix — keep the ledger.
- **Run book**:
  1. List your one customer and their five lanes.
  2. Write the trust ledger: promised, shipped, broke, fixed.
  3. Say what shipped this week in one sentence.
- **Pointers**:
  - OpenCode — docs → https://opencode.ai
  - FastAPI — serving endpoints → https://fastapi.tiangolo.com/

### Field notes
- The thirty-percent-right weekly batch shipped and outlasted a ninety-percent demo. *(field note: FDE log, 2026)*
- The ledger row broke-auth-edge turned a risk into a known, logged thing. *(field note: FDE log, 2026)*

---

## Module t7-m2 — Requirements to capability

- Phase A · ~12 min/session · 3 sessions/week
- Outcome: *Turn an ambiguous business ask into user stories, a bounded scope, and a shared definition of done.*
- Artifact prompt: One line: what done means in one sentence.

### Lessons

**L1 — Framing and user stories** (6 min)
- Artifact prompt: One line: the three parts of a user story.
- **HOOK** (callout · note) — They said they wanted AI in the portal. Three questions later it was a search box over old invoices, with an export button.
- **MECHANISM** (text) — Translation turns an ask into user stories: as a role, I want a capability, so that an outcome. Stories expose the frame, the actor, and the value. Until the story names a role and a so-that, the ask is a vibe, not a requirement.
- **SEE IT** (example) — Ask: we need AI. Stories: as an accountant, I want to find an invoice by a rough description, so that month-end closes faster.
- **DO IT** (code · bash) — Three fields turn an ask into a story.
- **VERIFY** (callout · tip) — No role and no so-that means the requirement is still a vibe.

**L2 — Scope and the definition of done** (5 min)
- Artifact prompt: One line: what done means against a scope.
- **HOOK** (callout · note) — Nine months of scope later they asked for the thing from month one. Scoping early would have cost a morning.
- **MECHANISM** (text) — Scope is the bounded set of stories that count as done; everything else is backlog. The definition of done is checkable: shipped to their environment, works on their data, readable by their people. If done is not checkable, the delivery cannot finish.
- **SEE IT** (example) — In their env and auth: yes. On their data: yes. Readable status: yes. Anything no is scope creep wearing a deadline.
- **DO IT** (code · bash) — Three checks; missing one means not done.
- **VERIFY** (callout · currentness) — 2026 engagements ship on done-gates; the backlog is where ambition lives safely.

### Practice
- **P1** (mcq · bloom 1) — A user story's three parts are: → *As a role, I want a capability, so that an outcome* ✓
- **P2** (mcq · bloom 2) — A definition of done must be: → *Checkable against environment, data, and reader* ✓

### Checkpoint — m2 gate — requirements to capability
- passBar `0.75` · seedPool `[1249, 1259, 1277, 1279]`
- I1 (mcq · bloom 1) — Translation works when the ask becomes: → *Stories with a role and a so-that*
- I2 (mcq · bloom 2) — Scope is best treated as: → *The bounded stories that count as done*
- I3 (mcq · bloom 1) — The done-gate checks: → *Their environment, their data, their reader*
- **Application brief**: "Paste one sentence that defines DONE as a checkable bar in the customer environment, and the SCOPE as the bounded set that counts until then."
- **Verifier** (regexes): `(?i)done` · `(?i)scope` (2 pts total)

### Study card
- **Key terms**: translation; user story; scope; definition of done; backlog
- **Cheat lines**:
  - No role, no so-that: still a vibe.
  - Scope is the done set; the backlog is the rest.
  - Done = their env, their data, their reader.
  - A morning of scoping beats nine months of drift.
- **Run book**:
  1. Write three user stories from one ambiguous ask.
  2. Bound the scope to the stories that count.
  3. Run the done-gate against every finished story.
- **Pointers**:
  - JSON Schema — docs → https://json-schema.org/
  - Anthropic — building effective agents → https://www.anthropic.com/research/building-effective-agents

### Field notes
- Three questions turned AI-in-the-portal into an invoice search with an export button. *(field note: discovery, 2026)*
- The done-gate stopped a release that was stylish but not running on their data. *(field note: delivery, 2026)*

---

## Module t7-m3 — Customer-stack integration

- Phase B · ~12 min/session · 3 sessions/week
- Outcome: *Integrate into the customer's APIs, auth, and legacy formats, and push through middleware pain.*
- Artifact prompt: One line: what the integration contract lists.

### Lessons

**L1 — Their API, their auth** (6 min)
- Artifact prompt: One line: the three things real auth touches.
- **HOOK** (callout · note) — The demo called its own API with a test key. The real integration spoke a legacy auth flow with tokens that expired on a schedule.
- **MECHANISM** (text) — Integration works inside their stack: their endpoints, their auth, their formats. Auth is a real contract — service accounts, token refresh, scopes — and legacy formats are a fact to marshal, not a bug in someone else. The integration contract lists endpoints, auth, formats, and the middleware in between.
- **SEE IT** (example) — Endpoint: order API v2. Auth: OAuth, refresh hourly, scopes orders.read. Format: fixed-width from 2009, with a mapping table. Middleware: the VPN that drops idle sockets.
- **DO IT** (code · bash) — Four lines that keep token pain visible.
- **VERIFY** (callout · tip) — If the integration works only with the test key, it is still a demo.

**L2 — Legacy formats and middleware pain** (5 min)
- Artifact prompt: One line: what middleware does between the systems.
- **HOOK** (callout · note) — A 2009 fixed-width export, a 2026 JSON API, and twelve years of mediation in between. The mappings, not the models, became the project.
- **MECHANISM** (text) — Legacy formats are mapped, not argued with: field-by-field translation, documented. Middleware — queues, gateways, proxies — owns the reliability between systems. Integration time disappears in three places: format mapping, auth flows, and middleware behavior.
- **SEE IT** (example) — CUST-ID (cols 1-9, zero-padded) → customerId string. Each legacy field gets a row; each row is testable. The mapping is the deliverable the next dev will read.
- **DO IT** (code · python) — One field, one transform, one assertion.
- **VERIFY** (callout · currentness) — 2026 stacks still run on middleware seams; the integration chart is read as often as the model score.

### Practice
- **P1** (mcq · bloom 1) — Real integration auth includes: → *Service accounts, token refresh, and scopes* ✓
- **P2** (mcq · bloom 2) — Legacy formats are handled by: → *Documented field-by-field mapping* ✓

### Checkpoint — m3 gate — customer-stack integration
- passBar `0.75` · seedPool `[1283, 1289, 1291, 1297]`
- I1 (mcq · bloom 1) — The integration contract lists: → *Endpoints, auth, formats, and middleware*
- I2 (mcq · bloom 2) — A working integration is proven by: → *Running under their real auth and formats*
- I3 (mcq · bloom 2) — Middleware pain mostly shows up as: → *Reliability seams: drops, timeouts, queues*
- **Application brief**: "Paste one sentence naming the AUTH contract that proves the integration is real, and the LEGACY format you would map first."
- **Verifier** (regexes): `(?i)auth` · `(?i)legacy` (2 pts total)

### Study card
- **Key terms**: integration contract; auth flow; legacy format; middleware; mapping table
- **Cheat lines**:
  - Works with the test key still means demo.
  - Auth is a contract: grant, expiry, refresh, scope.
  - Legacy formats are mapped, not fixed.
  - The middleware chart is read monthly.
- **Run book**:
  1. Write the four-line auth reality for their API.
  2. Map one legacy field with a test.
  3. Draw the middleware seams between the systems.
- **Pointers**:
  - MCP — model context protocol → https://modelcontextprotocol.io/
  - Claude — prompt engineering overview → https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview

### Field notes
- The demo died at the auth seam; the contract table saved the real build. *(field note: integration, 2026)*
- The 2009 fixed-width mapping became the most-read file in the repo. *(field note: FDE log, 2026)*

---

## Module t7-m4 — Data plumbing

- Phase B · ~12 min/session · 3 sessions/week
- Outcome: *Ingest customer data through SQL and pipelines, and keep lineage so every model input is traceable.*
- Artifact prompt: One line: why lineage is the data contract.

### Lessons

**L1 — Ingestion and SQL reality** (6 min)
- Artifact prompt: One line: what ingestion turns raw data into.
- **HOOK** (callout · note) — The model was fine; the ingestion was the project. Eight tables, four silos, one export that only ran at night.
- **MECHANISM** (text) — Ingestion pulls raw data on a schedule from their stores into a working shape. SQL reality: joins across silos, null policies, and freshness — the pipeline is judged by what it turns into usable tables, not by its breadth.
- **SEE IT** (example) — orders nightly from the legacy export, mapped to customerId, with a null policy and a run log. Every table comes with a why and a when.
- **BLOCK** (code · sql) — The join is the pipeline; the null policy is the honesty.
- **VERIFY** (callout · tip) — If the pipeline cannot say when a table last refreshed, it has no freshness contract.

**L2 — Lineage for AI** (5 min)
- Artifact prompt: One line: what lineage answers about a model input.
- **HOOK** (callout · note) — The score changed overnight and no one knew why. Lineage answered in one query: this column now comes from the new mapping.
- **MECHANISM** (text) — Lineage records where each field came from, through which join, from which source, updated when. For AI, it turns the score back into a story — which source, which transform. A model input without lineage is a claim you cannot defend.
- **SEE IT** (example) — score.feature_x ← sum(orders.amount, 90d) ← orders_legacy export, nightly. Read forward for use, backward for blame.
- **DO IT** (code · bash) — Four fields trace one model input.
- **VERIFY** (callout · currentness) — 2026 teams trace model inputs to source the moment a score moves; lineage is the debugger.

### Practice
- **P1** (mcq · bloom 1) — Ingestion turns raw customer data into: → *Usable tables with a refresh contract* ✓
- **P2** (mcq · bloom 1) — Lineage answers the question: → *Where did this field come from?* ✓

### Checkpoint — m4 gate — data plumbing
- passBar `0.75` · seedPool `[1301, 1303, 1307, 1319]`
- I1 (mcq · bloom 2) — A pipeline is judged by: → *What usable tables it produces, when fresh*
- I2 (mcq · bloom 2) — Lineage for AI matters because: → *It turns a score into a defensible story*
- I3 (mcq · bloom 2) — When a score moves overnight, first check: → *The lineage of the changed input*
- **Application brief**: "Paste one sentence naming the INGEST schedule that keeps a table fresh, and the LINEAGE row that traces one model input to its source."
- **Verifier** (regexes): `(?i)ingest` · `(?i)lineage` (2 pts total)

### Study card
- **Key terms**: ingestion; pipeline; null policy; lineage; freshness
- **Cheat lines**:
  - Ingestion is the project; the model is the last mile.
  - A join without a null policy is a rumor.
  - Lineage turns a score into a story.
  - No freshness contract, no pipeline.
- **Run book**:
  1. Write the ingestion row: source, schedule, mapping.
  2. Run the trace query for one model input.
  3. Record a lineage row for one field.
- **Pointers**:
  - Langfuse — observability → https://langfuse.com/
  - FastAPI — data APIs → https://fastapi.tiangolo.com/

### Field notes
- The eight-table silo problem died when ingestion got a schedule and a null policy. *(field note: plumbing, 2026)*
- The overnight score change was one lineage row: the new mapping. *(field note: FDE log, 2026)*

---

## Module t7-m5 — Deployment in messy environments

- Phase C · ~12 min/session · 3 sessions/week
- Outcome: *Ship into their environment with isolated config, real secrets handling, and containers that run anywhere.*
- Artifact prompt: One line: why isolated config is the first deploy.

### Lessons

**L1 — Config and environment isolation** (6 min)
- Artifact prompt: One line: the three environments a deploy touches.
- **HOOK** (callout · note) — It worked on their laptop, which is the deployment story's first lie. Isolation is what makes it work on their server.
- **MECHANISM** (text) — Config is a contract, not a magic constant: each environment dev, staging, and the customer's production gets isolated, explicit settings. Read config, not code, per environment; the deploy that works only on the laptop is config leaking its way in.
- **SEE IT** (example) — dev: local db, test keys. staging: shared db, staging creds. customer: their db, their auth. Each column explicit; nothing inherited by accident.
- **DO IT** (code · bash) — Every environment reads its own explicit config.
- **VERIFY** (callout · tip) — If it works only on the laptop, the environment was the deliverable that never shipped.

**L2 — Secrets and containers** (5 min)
- Artifact prompt: One line: where secrets should never live.
- **HOOK** (callout · note) — The deployment script had the API key on line seven, and the repo had history. Containers fixed the run; the secret store fixed the shame.
- **MECHANISM** (text) — Secrets come from a store or environment injection, never from code, images, or history. Containers wrap the build so it runs anywhere: pinned base, build and run stages, and config injected at startup. The container is the honesty test — it runs the same in dev and on their box.
- **SEE IT** (example) — From env at start: yes. In code: never. In the image: never. In shell history: never. One leak is enough to price the rule.
- **DO IT** (code · bash) — Secrets arrive at start, from outside the image.
- **VERIFY** (callout · currentness) — 2026 deploys inject secrets at runtime; an image with a key is a findable bug.

### Practice
- **P1** (mcq · bloom 1) — Environment isolation means: → *Each env reads explicit, separate config* ✓
- **P2** (mcq · bloom 1) — Secrets should be injected: → *At runtime from a store or env* ✓

### Checkpoint — m5 gate — messy-environment deploy
- passBar `0.75` · seedPool `[1321, 1327, 1361, 1367]`
- I1 (mcq · bloom 2) — The first deploy deliverable is: → *A config contract that runs in their environment*
- I2 (mcq · bloom 2) — An image that runs the same in dev and production is: → *The honesty test of the container*
- I3 (mcq · bloom 1) — The secrets rule is: → *Runtime injection only, never in artifacts*
- **Application brief**: "Paste one sentence naming the CONFIG isolation that makes a deploy run in their box, and the SECRET injection that keeps keys out of artifacts."
- **Verifier** (regexes): `(?i)config` · `(?i)secret` (2 pts total)

### Study card
- **Key terms**: env isolation; config contract; secret store; container; injection
- **Cheat lines**:
  - Works on the laptop is the first lie.
  - Read config per environment, not code per box.
  - Secrets inject at start from a store.
  - The same-run image is the honesty test.
- **Run book**:
  1. Write the three-environment config table.
  2. Build a pinned container with separate stages.
  3. Inject secrets at start and verify none sit in the image.
- **Pointers**:
  - OWASP — GenAI application security → https://genai.owasp.org/
  - FastAPI — deployment → https://fastapi.tiangolo.com/

### Field notes
- The works-on-laptop deploy was config leaking; the env table fixed it in a day. *(field note: deploy, 2026)*
- Line seven of the deployment script had the key; the store moved it and the history was scrubbed. *(field note: FDE log, 2026)*

---

## Module t7-m6 — The AI layer inside the stack

- Phase C · ~12 min/session · 3 sessions/week
- Outcome: *Reuse T3 and T4 assets — agents, evals, prompts — under the customer's constraints and roadmaps.*
- Artifact prompt: One line: what changes when an agent lands in a customer stack.

### Lessons

**L1 — Reuse under new constraints** (6 min)
- Artifact prompt: One line: the reuse checklist for a customer deployment.
- **HOOK** (callout · note) — The agent that ran great on open tools met the customer's closed API, their auth, and a vocab list. The agent survived; the assumptions did not.
- **MECHANISM** (text) — Reuse T3 and T4 assets — prompts, agents, evals — as starting points, then adapt to constraints: their tools, their auth, their data formats, their latency budget. The checklist: tools exist in their stack, prompts respect their vocab, evals run on their data.
- **SEE IT** (example) — Prompt: reuse, reworded to their domain. Tool: rebuilt on their API. Evals: rerun on their data. Reuse the muscle, not the exact copy.
- **DO IT** (code · bash) — Five gated rows between asset and customer.
- **VERIFY** (callout · tip) — A reused asset that ignores their constraints is a demo wearing a production suit.

**L2 — The agent as a small product** (5 min)
- Artifact prompt: One line: the three product rails around a deployed agent.
- **HOOK** (callout · note) — The agent answered fine and nobody trusted it. The rails — who can call it, what it may touch, what it logs — were the product.
- **MECHANISM** (text) — Inside the stack, the agent is a small product: an access policy, a permission surface, and a log trail. It acts on their data with their keys, under a budget, and every action is replayable. The rails are what the customer actually deploys.
- **SEE IT** (example) — Access: two teams. Permissions: read orders, never write. Log: every tool call archived. A small product with a fence it will not cross.
- **DO IT** (code · bash) — Access, permissions, and log — the deployable rail set.
- **VERIFY** (callout · currentness) — 2026 agent deployments are bought on their rails: what it may touch and what it leaves behind.

### Practice
- **P1** (mcq · bloom 2) — Reusing T3/T4 assets in a customer stack means: → *Adapting tools, prompts, and evals to their constraints* ✓
- **P2** (mcq · bloom 1) — The product rails around a deployed agent are: → *Access, permissions, and an action log* ✓

### Checkpoint — m6 gate — AI layer in the stack
- passBar `0.75` · seedPool `[1373, 1381, 1399, 1409]`
- I1 (mcq · bloom 1) — The reuse checklist for a customer deployment is: → *Tools, auth, vocab, latency, evals*
- I2 (mcq · bloom 2) — An agent in a customer stack is best treated as: → *A small product with rails around it*
- I3 (mcq · bloom 2) — The action log matters because: → *Every tool call is replayable*
- **Application brief**: "Paste one sentence naming a REUSE asset from T3 or T4 and the customer CONSTRAINT you had to adapt first."
- **Verifier** (regexes): `(?i)reuse` · `(?i)constrain` (2 pts total)

### Study card
- **Key terms**: reuse; constraint; rails; small product; replayable
- **Cheat lines**:
  - Reuse the muscle, adapt the copy to their box.
  - Tools, auth, vocab, latency, evals gate it.
  - The rails are the product; access, perms, logs.
  - A constraint-ignoring asset is a demo in a suit.
- **Run book**:
  1. Run the five-gated constraints pass on a reused asset.
  2. Write the three rails: access, permissions, log.
  3. Replay one tool call from the log.
- **Pointers**:
  - Anthropic — building effective agents → https://www.anthropic.com/research/building-effective-agents
  - OpenCode — docs → https://opencode.ai

### Field notes
- The open-tools agent met a closed API and survived; the assumptions were what changed. *(field note: integration, 2026)*
- The customer bought the rails — access, perms, logs — not the demo. *(field note: FDE log, 2026)*

---

## Module t7-m7 — Evals as the trust mechanism

- Phase C · ~12 min/session · 3 sessions/week
- Outcome: *Demonstrate quality inside the customer's own data, and turn evals into the trust engine.*
- Artifact prompt: One line: why evals must run on their data.

### Lessons

**L1 — Quality in their data** (6 min)
- Artifact prompt: One line: the eval that convinces a customer.
- **HOOK** (callout · note) — The model scored beautifully on public benchmarks and awkwardly on their invoices. The difference was whose data was in the eval set.
- **MECHANISM** (text) — A generic demo is not evidence in their world. Evals must run on their data: curated, labeled examples from their actual formats, scored against their operating point. The trusted demo shows the metric inside their environment, not a benchmark elsewhere.
- **SEE IT** (example) — Take their invoices, label 40, run the feature, and report hits at k and the loss table. The customer can smell a demo run on someone else's data.
- **DO IT** (code · python) — Their data, their numbers, one screen.
- **VERIFY** (callout · tip) — Evidence on public data is a demo; evidence on their data is trust.

**L2 — Evals as the trust engine** (5 min)
- Artifact prompt: One line: how evals become the weekly trust ritual.
- **HOOK** (callout · note) — After the demo, comes the doubt: will it still work next month? The eval set, rerun every week in their data, is the answer.
- **MECHANISM** (text) — Evals are a recurring ritual, not a launch artifact: versioned sets on their data, run on a cadence, reported in their language. A regression shows up as a number before it shows up as a complaint. The eval cadence is the trust engine of the engagement.
- **SEE IT** (example) — Week six: hits at k 0.84. Week seven: 0.79, arrow down, flagged. The conversation starts from the number, not from who said what.
- **DO IT** (code · bash) — The weekly rerun with a golden bar.
- **VERIFY** (callout · currentness) — 2026 engagements renew on eval cadence; a trust engine numbers beats a trust monster meeting.

### Practice
- **P1** (mcq · bloom 1) — The eval that convinces a customer runs on: → *Their own labeled data* ✓
- **P2** (mcq · bloom 2) — Evals become a trust engine when: → *They rerun on a cadence and regressions flag* ✓

### Checkpoint — m7 gate — evals as trust
- passBar `0.75` · seedPool `[1423, 1427, 1429, 1433]`
- I1 (mcq · bloom 2) — The customer-trusting eval must: → *Score on their labeled examples*
- I2 (mcq · bloom 2) — A regression on the weekly eval shows up as: → *A number dropping below the golden bar*
- I3 (mcq · bloom 1) — The eval ritual is best paired with: → *A golden bar and a flag rule*
- **Application brief**: "Paste one sentence naming the THEIR-data labels that make an eval credible, and the QUALITY bar a weekly rerun compares to."
- **Verifier** (regexes): `(?i)their` · `(?i)quality` (2 pts total)

### Study card
- **Key terms**: customer eval; golden bar; flag rule; eval cadence; trust engine
- **Cheat lines**:
  - Public scores are a demo; their data is trust.
  - Label forty of their examples; that is the eval.
  - Rerun weekly; regressions flag as numbers.
  - The golden bar is public; the flag is a talk.
- **Run book**:
  1. Label forty customer examples and score the feature.
  2. Write the golden bar and the flag rule.
  3. Run the weekly rerun and read the flag.
- **Pointers**:
  - Anthropic — evaluating AI agents → https://www.anthropic.com/engineering/evaluating-ai-agents
  - OpenAI — evals → https://github.com/openai/evals

### Field notes
- The benchmark beauty number died the day we ran the set on their invoices. *(field note: eval, 2026)*
- The week-seven flag opened the conversation; the number, not a complaint, led. *(field note: FDE log, 2026)*

---

## Module t7-m8 — Governance and compliance

- Phase D · ~12 min/session · 3 sessions/week
- Outcome: *Run tenant isolation, retention, SLOs, and audits so the deployment passes a compliance review.*
- Artifact prompt: One line: the compliance rail list that survives review.

### Lessons

**L1 — Tenant isolation and retention** (6 min)
- Artifact prompt: One line: what tenant isolation prevents.
- **HOOK** (callout · note) — Two customers, one shared database, and a join that could cross the wrong boundary. Isolation is the first compliance artifact.
- **MECHANISM** (text) — Tenant isolation guarantees one customer's data never appears in another's results: separate keys, per-tenant scopes, and tests that assert the boundary. Retention sets how long data and logs live, then deletes them on a schedule. Both are checkable, so both survive review.
- **SEE IT** (example) — Tenant A queries and gets zero of tenant B's rows, by test. Logs purge by policy: 90 days, automated. Both read as rows in a compliance report.
- **BLOCK** (code · sql) — A zero-row join is the isolation proof.
- **VERIFY** (callout · tip) — If isolation is not a tested assertion, it is a hope.

**L2 — SLOs and the audit trail** (5 min)
- Artifact prompt: One line: what an audit trail proves about a deployment.
- **HOOK** (callout · note) — The reviewer asked three questions: who saw it, when did it break, and where is the record. SLOs and the audit trail answered all three.
- **MECHANISM** (text) — SLOs are the measurable promise: uptime, latency, and accuracy bars, reported on a cadence. The audit trail logs every meaningful action with who, when, and what, and it is not deletable by the running app. Together they turn the deployment into a reviewable object.
- **SEE IT** (example) — Who saw it: access log, every query. When it broke: SLO dashboard, last incident with a timestamp. Where is the record: append-only audit store.
- **DO IT** (code · bash) — Who, when, what — appended, not editable.
- **VERIFY** (callout · currentness) — 2026 compliance reviews open an audit store and an SLO page first; both must exist before the call.

### Practice
- **P1** (mcq · bloom 1) — Tenant isolation is proven by: → *Tests that assert no cross-tenant rows* ✓
- **P2** (mcq · bloom 1) — A retention policy must: → *Delete data and logs on a schedule* ✓

### Checkpoint — m8 gate — governance and compliance
- passBar `0.75` · seedPool `[1439, 1447, 1451, 1453]`
- I1 (mcq · bloom 1) — The compliance rail list that survives review is: → *Isolation, retention, SLOs, audit trail*
- I2 (mcq · bloom 1) — An SLO is: → *A measurable, reported promise*
- I3 (mcq · bloom 2) — The audit trail must be: → *Append-only and readable by reviewers*
- **Application brief**: "Paste one sentence naming the TENANT boundary you test for zero cross-leaks, and the SLO you report on a cadence."
- **Verifier** (regexes): `(?i)tenant` · `(?i)slo` (2 pts total)

### Study card
- **Key terms**: tenant isolation; retention; SLO; audit trail; append-only
- **Cheat lines**:
  - Isolation is a test, not a contract line.
  - Retention deletes on a schedule, automated.
  - SLOs are reported, not imagined.
  - The audit store is append-only.
- **Run book**:
  1. Run the zero-cross-tenant assertion.
  2. Write the retention schedule and enable it.
  3. Write an SLO row and append an audit record.
- **Pointers**:
  - OWASP — GenAI governance → https://genai.owasp.org/
  - MCP — context protocol → https://modelcontextprotocol.io/

### Field notes
- The reviewer asked three questions; SLOs and the audit store answered all three. *(field note: compliance, 2026)*
- The cross-tenant join risk became a zero-row test, which is a much better sentence. *(field note: FDE log, 2026)*

---

## Module t7-m9 — Communication and delivery

- Phase D · ~12 min/session · 3 sessions/week
- Outcome: *Explain the work in demos, READMEs, and field notes, and escalate blockers to the right person clearly.*
- Artifact prompt: One line: the audience-aware rule of a field update.

### Lessons

**L1 — Demos, READMEs, and field notes** (6 min)
- Artifact prompt: One line: the README first-line test.
- **HOOK** (callout · note) — The two-minute demo scored; the six-line README sealed it. The customer re-read the README long after the demo faded.
- **MECHANISM** (text) — Communication is delivery: a verbal demo for the room, a README whose first lines teach a stranger to run it, and field notes that say what shipped, what is brittle, and what is next. Write for the reader who was not in the room.
- **SEE IT** (example) — Bad: install deps as usual. Good: run make serve and click the port; docs live in docs/. Teach a stranger in one screen.
- **DO IT** (code · bash) — Five lines a stranger can act on.
- **VERIFY** (callout · tip) — If the readme needs a co-author to understand, it has failed the stranger test.

**L2 — Blocker escalation** (5 min)
- Artifact prompt: One line: what an escalated blocker includes.
- **HOOK** (callout · note) — The blocker died in a group chat for three days. One structured line to the right owner resolved it in an afternoon.
- **MECHANISM** (text) — Escalation is a structured message: the blocked decision, what was tried, who else it blocks, and what unblocks it by when. Escalate to the owner with the power to act, not to everyone who might care, and say what you will do next while waiting.
- **SEE IT** (example) — Blocked: prod deploy needs env approval. Tried: staging passed, docs filed. Blocks: batch scoring goes live. Unblocks: write go on approval, by Friday. Owner: ops lead.
- **DO IT** (code · bash) — Blocked, tried, impact, ask, when — one card.
- **VERIFY** (callout · currentness) — 2026 delivery cadence rewards the structured blocker; the group-chat graveyard claims the vague one.

### Practice
- **P1** (mcq · bloom 2) — The README reader the first line should teach is: → *A stranger to the project* ✓
- **P2** (mcq · bloom 1) — A structured escalation includes: → *Blocked, tried, impact, ask, and when* ✓

### Checkpoint — m9 gate — communication and delivery
- passBar `0.75` · seedPool `[1459, 1471, 1481, 1483]`
- I1 (mcq · bloom 2) — Field notes exist to: → *Say what shipped, what is brittle, what is next*
- I2 (mcq · bloom 1) — Escalation should go to: → *The owner with power to act*
- I3 (mcq · bloom 2) — A demo supported by a strong README: → *Lasts longer than the applause*
- **Application brief**: "Paste one sentence naming the README first-line promise, and the card you would ESCALATE when a decision is blocked."
- **Verifier** (regexes): `(?i)readme` · `(?i)escalat` (2 pts total)

### Study card
- **Key terms**: verbal demo; README first line; field note; escalation; stranger test
- **Cheat lines**:
  - Write for the reader who was not in the room.
  - The readme outlives the demo.
  - Field notes: shipped, brittle, next.
  - Escalate one structured card to the owner.
- **Run book**:
  1. Write a five-line README and run the stranger test.
  2. Draft the field note: shipped, brittle, next.
  3. Write the blocker card and name its owner.
- **Pointers**:
  - Claude — prompt engineering overview → https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
  - Cohere — documentation → https://cohere.com/docs

### Field notes
- The six-line readme outlived the two-minute demo by months. *(field note: handoff, 2026)*
- The structured blocker card rescued a deploy that had marinated in chat. *(field note: FDE log, 2026)*

---

## Module t7-m10 — Capstone — end-to-end deployment

- Phase D · ~12 min/session · 3 sessions/week
- Outcome: *Deploy a feature into an imagined customer stack and deliver a ten-minute field report.*
- Artifact prompt: One line: the three layers the capstone proves.

### Lessons

**L1 — The end-to-end deployment** (6 min)
- Artifact prompt: One line: what the SLO row plus the deploy proves.
- **HOOK** (callout · note) — The capstone ends the same way a real engagement does: not at a demo, but at a deployment with an SLO row.
- **MECHANISM** (text) — End to end means: framed story, their-stack integration, data plumbing, deployed service, an SLO row, and an eval on their data. The artifact is the stack plus the number — proving both that it runs and that it runs well enough.
- **SEE IT** (example) — Story written. Auth real. Ingestion scheduled. Service up. SLO row reported. Eval on their data passing. Six checks, one deployment.
- **DO IT** (code · bash) — Service up and the number reported in one read.
- **VERIFY** (callout · tip) — The demo closes; the SLO row and the eval page stay.

**L2 — The ten-minute field report** (5 min)
- Artifact prompt: One line: the field report's four sections.
- **HOOK** (callout · note) — The deployment ran; the report is what makes it deliverable to a non-technical reader.
- **MECHANISM** (text) — The field report has four parts: what we set out to do, what shipped, what is brittle, and what to do next. It is the customer's translation of the whole engagement, written in their language, with the SLO and eval numbers on the page. Ten minutes, no jargon, numbers included.
- **SEE IT** (example) — Goal: score invoices faster. Shipped: nightly batch, hits at k 0.84. Brittle: one legacy mapping. Next: expand to returns, add a second tenant.
- **DO IT** (code · bash) — Goal, shipped, brittle, next — plain and numbered.
- **VERIFY** (callout · currentness) — 2026 capstone panels time the report; a ten-minute, jargon-free delivery is the closer.

### Practice
- **P1** (mcq · bloom 2) — The end-to-end capstone proves: → *The stack runs and the SLO number holds* ✓
- **P2** (mcq · bloom 1) — The field report covers: → *Goal, shipped, brittle, next* ✓

### Checkpoint — m10 gate — capstone
- passBar `0.75` · seedPool `[1487, 1489, 1493, 1499]`
- I1 (mcq · bloom 1) — The E2E deployment layer list is: → *Story, auth, plumbing, service, SLO, eval*
- I2 (mcq · bloom 2) — The eval-on-their-data number matters because: → *It denominates quality in their world*
- I3 (mcq · bloom 2) — A ten-minute field report without jargon is: → *The customer's translation of the engagement*
- **Application brief**: "Paste one sentence naming the FIELD layer you proved in the capstone and the REPORT that translates the stack for the customer."
- **Verifier** (regexes): `(?i)field` · `(?i)report` (2 pts total)

### Study card
- **Key terms**: end-to-end; SLO row; field report; their-data eval; translation
- **Cheat lines**:
  - Capstone = stack plus a number, on their data.
  - The readme and the SLO row outlive the demo.
  - Field report: goal, shipped, brittle, next.
  - Ten minutes, no jargon, numbers included.
- **Run book**:
  1. Walk the six-layer E2E checklist for one feature.
  2. Report the SLO and their-data eval numbers.
  3. Deliver the ten-minute field report.
- **Pointers**:
  - Langfuse — observability → https://langfuse.com/
  - FastAPI — deployment → https://fastapi.tiangolo.com/
  - Anthropic — evaluating AI agents → https://www.anthropic.com/engineering/evaluating-ai-agents

### Field notes
- The panel timed the report; the SLO row answered what the demo could not. *(field note: capstone panel, 2026)*
- Goal, shipped, brittle, next — the four sections outlived every slide. *(field note: FDE log, 2026)*

---

## Audit summary

| Module | Phase | Lessons | Practices | Checkpoint items | Key terms | Cheat lines | Run book | Pointers |
|---|---|---|---|---|---|---|---|---|
| t7-m1 | A | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t7-m2 | A | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t7-m3 | B | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t7-m4 | B | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t7-m5 | C | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t7-m6 | C | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t7-m7 | C | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t7-m8 | D | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t7-m9 | D | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t7-m10 | D | 2 | 2 | 3 | 5 | 4 | 3 | 3 |

Totals: **10 modules · 20 lessons · 20 practices · 10 checkpoints (30 items) · 10 study cards · 50 key terms · 40 cheat lines · 30 run-book steps · 21 study pointers**
