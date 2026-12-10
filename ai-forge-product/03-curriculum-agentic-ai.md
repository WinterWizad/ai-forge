# AI Forge — Report 03: Curriculum — Agentic AI Engineering (T4, flagship)

> The deepest track and the one dual-anchor to the "future demand" research: agentic AI is the
> +260% demand role. This report is the full teaching inventory for T4: what to teach, in what
> order, what to build, and what to prove.

---

## 0. Where this sits
- Standard **10-module recipe** (Report 02), 4 phases + capstone.
- Prerequisite: T3 (LLM application engineering) — notably RAG, structured output, evals, deploy.
- Also consumes TL;DR of T2 modules (structured output) via links, not re-teaching.
- Suggested duration: **8–10 weeks** at ~6 h/wk.

## 1. Terminal objectives (behavioral, "can-do" statements)
By the end a learner can:
1. Explain how an agent loop works (perceive → reason → act → observe → iterate) and diagram one
   with its failure modes. *(concept)*
2. Configure an existing agent: model choice, system prompt, tools on/off, permission rules,
   steps budget, temperature. *(configure)*
3. Extend an agent: write a custom tool (function), register it, gate it with permissions, and
   test it against a permission matrix. *(extend)*
4. Build a single-agent system from scratch, choose memory/context strategy, and instrument it
   with cost + eval. *(build)*
5. Orchestrate a multi-agent system: roles, delegation, session/context isolation, handoff
   contract, and a supervisor/worker or swarm pattern. *(orchestrate)*
6. Deploy with governance: auth, rate/cost limits, observability, evals in CI, incident
   rollback. *(deploy)*
7. Defend an architecture in front of a mock hiring panel (the "algo-roast"). *(meta)*

## 2. Module inventory (M1–M10) — full detail

### PHASE A — UNDERSTAND (remember/understand, ~15% of track weight)

**M1 — What makes something an "agent" (and not a chatbot)**
- Concepts: closed vs. open loop; tool use as the differentiator; plan→act→observe→iterate;
  autonomy spectrum (copilot → autopilot → agent).
- Worked example: decomposition of a familiar agent (e.g., an opencode-style agent) into loop,
  events, sessions, tools, permission layer, event stream/SSE.
- Practices: classify 10 product descriptions as agent/not-agent; identify the loop cuts.
- Lab: run an actual agent CLI with verbosity on; watch the tool loop and the message/part
  stream; screenshot the trace. (first-day artifact: "I saw a loop, here's the trace")
- Checkpoint: MCQ + trace-reading task (given a truncated trace, say what the agent did and why).

**M2 — The anatomy of the loop: sessions, messages, parts, events**
- Concepts: session as durable state; typed message parts; tool-invocation as a part; how a loop
  is replayable (revert/diff) — why deterministic *structure* beats clever prompting.
- Read: OpenAPI/SDK types for session/message/part/event; the "global event" stream
  (server.connected → tool.execute → session.idle sequence).
- Practice: given a sequence of event names, write the state transitions.
- Lab: script a tiny session via SDK/CLI, emit a tool call, capture the exact part structure.
- Checkpoint: part-identification drill (text vs. tool-call vs. result) + a "revert" scenario.

### PHASE B — CONFIGURE / EXTEND (analyze, ~20% weight)

**M3 — Configure an agent like a professional: model, prompt, steps, temp, tools**
- Concepts: model selection tradeoffs (reasoning vs. fast vs. cost); temperature/top-p meaning;
  `steps`/round budget and why it exists; tool on/off; provider/model-id syntax; agent roles
  (primary vs. subagent) and their permission foils.
- Practices: config-tuning scenarios with expected outcomes ("why would you set steps=5?").
- Lab: tune one agent to a target profile (e.g., "fast triager": small model, 3 tools, low temp);
  measure behavior delta.
- Checkpoint: config-interpretation (given a config JSON, predict behavior + spot 2 bad settings).

**M4 — Extend with custom tools (the core engineering act)**
- Concepts: tools = functions with a JSON schema exposed to the LLM; input validation as the
  first line of defense; errors as *observable* tool outputs (the loop continues); idempotence;
  permission gates (ask/allow/deny; wildcard; bash vs. edit separation).
- Practice: write 3 tool schemas for a single use-case; design a permission matrix for them.
- Lab: add a custom tool to the reference agent, gate it with permissions, run it under each
  gate state; deliberately trigger an error and read the loop's recovery.
- **Mid-track project (build)**: a "personal ops agent" — 5 tools (file, web, notes, calc,
  search), permission matrix, cost trace, eval notecard. Artifact #1.

### PHASE C — BUILD (apply/analyze/evaluate, ~35% weight)

**M5 — Memory and context engineering for agents**
- Concepts: context window budget; working vs. long-term memory; compaction/summarization;
  retrieval injection (RAG) feeding agents; context eviction; why tools return *summaries* not
  dumps; session trees and sub-session context isolation.
- Practices: budget-calc exercises ("10k-token budget split for 3 tasks, where do tool results go?").
- Lab: instrument the reference agent to show token use; try (a) full context, (b) compaction,
  (c) retrieval; compare cost + quality on a quest.
- Checkpoint: context-design scenario (allocation, when to compact, when to fetch).

**M6 — The permission & safety layer (system-security thinking)**
- Concepts: permission systems as the definition of "an agent's power"; prompt-injection as a
  property of *untrusted tool output*, not just prompt text; least privilege; allow-list vs.
  deny-list; the external-directory/worktree concept; sandbox escape thinking.
- Practice: threat-model a tool chain (label each input channel's trust level).
- Lab: three attack labs over the same agent (malicious file->prompt, tool-output injection,
  overscope) — fix each with a permission/config change.
- Checkpoint: security rubric on a given agent config (find 3 vulnerabilities, propose fixes).

**M7 — Reliability: loops, retries, verifiers, and the "doom loop"**
- Concepts: failure modes (tool error, drift, repetition); recuperation policies; verifier/checker
  loops (eval-driven); when to stop (max steps, handoff); making loops deterministic where
  possible; debuggable traces.
- Practice: triage 6 real agent-failure traces.
- Lab: build the same task with (a) no verifier, (b) a verifier — measure quality delta and cost.
- Checkpoint: "operation room" scenario — given a stuck agent, choose the right intervention.

### PHASE D — ORCHESTRATE / DEPLOY (evaluate/create, ~25% weight)

**M8 — Multi-agent orchestration: roles, delegation, and handoffs**
- Concepts: why multi = parallelism + scope reduction + separation of duties; primary/subagent
  model; child-session decomposition; delegation contract (input spec → output spec); task-
  permission scoping (who may invoke whom); supervisor/worker and pipeline patterns; when
  multi-agent is wrong (simpler wins).
- Practices: recognize orchestration anti-patterns (over-delegation, single point, hidden data).
- Lab: take the M7 single agent and refactor into 3 roles (researcher→writer→reviewer) with
  handoff specs; measure latency/cost/quality vs. single.
- Checkpoint: design 2 multi-agent structures for one brief and justify the tradeoff.

**M9 — Protocols & interoperability (MCP/ACP, tool servers, SDK-to-server contract)**
- Concepts: what a *protocol* solves vs. a framework; MCP as standardized tool server; agent
  client protocol contracts (the OpenAPI/SDK contract style); where a "server" boundary lives;
  adding remote tools; why standards matter to the "companies will use this" goal.
- Lab: stand up an MCP server with 2 tools; connect the reference agent to it; call through.
- Practice: protocol-role cards (blocks diagram, MCP server / client / host / SDK).
- Checkpoint: draw + justify a service boundary on a given brief.

**M10 — Deploy, observe, and govern an agent (production) + CAPSTONE kickoff**
- Concepts: serving an agent behind an API; authn/authz; rate/cost/latency caps; structured
  logging; tracing the loop in prod; evals in CI (regression gate on model/tool change);
  rollback/indexing; compliance notes (data in/out, retention); "agent ops" ≠ "app ops".
- Practice: cost-blast-radius exercise ("this eval runs 50k tokens; what would a runaway cost?").
- **CAPSTONE (boss)**: build + deploy a **customer-facing multi-agent system** with: ≥2 agents,
  permission model, cost trace, eval suite in CI, and a 10-min live demo + defense. Artifact #2.

## 3. Assessment map (weights across the track)
| Element | Weight of grade | Passing bar |
|---|---|---|
| Checkpoints M1–M10 (10) | 30% | ≥75% each (retries allowed, mastery) |
| Mid-track project (M4) | 20% | rubric: 5 tools, permission matrix, cost trace, evals, demo |
| Capstone (M10) | 40% | rubric: architecture diagram, ≥2 agents, permission model, evals-in-CI, live demo + defense |
| Reflection/durable-skill notes | 10% | "what a hiring manager asks" answered twice |

## 4. Project/capstone briefs (the actual deliverables, gerund-preferring)

### Mid-track project — "Personal Ops Agent"
**Brief:** build a single agent that manages *your own* dev tasks (files, notes, code search,
web lookup, todo mgmt) with a sane permission model. Grade by: tool ergonomics (5 tools),
permission design (least-privilege), error-handling trace, a cost notecard, and a 3-slide
architecture diagram.

### Capstone — "Deploy to a pseudo-customer" (repeatable with different briefs)
**Brief:** pick a "customer ambition" (support-triage copilot, research agent, internal ops
assistant), design a multi-agent system **with the role separation you justify**, build it,
wire **evals + CI**, and deploy with monitoring/auth. Deliver: architecture diagram, demo
(5 min), 3-page field report explaining choices, and one tradeoff they would revisit with more
time. This is deliberately FDE-shaped: it rehearses "customer → capability" thinking (Report 06).

## 5. Cross-cutting threads that appear in EVERY module's practice deck
- **Eval habit**: every build gets a numeric check (task success, cost, latency, failure modes).
- **Safety reflex**: every lab names the permission gate involved.
- **Cost dial**: every module's final practice recomputes "but what about 10,000 users?"
- **Current-update**: every module lists "verified against <agent/framework/SDK> on <date>" +
  what changed since last pass.
- **Future-facing**: each module's closing card = "3 ways this module's job changes in 18 months"
  (the user's explicit "future demand" need).

## 6. Teaching vehicles (recommendations for content team)
- **Canonical reference agent**: an opencode-style terminal agent (a real, inspectable loop) is
  the primary artifact for M1–M7; SDK/OpenAPI-surface is used as "the contract" lens. Alternative
  orchestration framework introduced only in M8 (one framework, mechanism-first: preffered
  LangGraph or an open multi-agent framework).
- **Live-loop visualizer**: an animated diagram of the loop used in M1/M2 — time-scrubbable,
  shows event emits, context budget, checkpoint. This is the "ah-ha" tool for the gamified app.
- **Field-notes bank**: every module links 2 curated practitioner sources (FDE notebooks, agent
  protocol discussions) — feeds the "know-who/direction" axis without bloating the module.

## 7. Content refresh policy (specific to T4)
- Protocol/model features rotate fast: verify M3/M9 against current provider docs every quarter.
- Keep "mechanism" lessons (M1, M5, M6, M7, M8) stable — they're churn-proof principles.
- Version everything; a yellow "update available" badge drives the refresh UX.

## 8. Open decisions (flagging for product)
1. Exact canonical reference agent pick (opencode-style vs. alternatives) — need sprint-2 choice.
2. One orchestration framework taught in M8 (recommend LangGraph or open multi-agent) — one,
   mechanism-first.
3. Do capstone projects reuse a shared "pseudo-customer kit" (personas, data, SLOs) so grading
   is comparable? → Recommend yes: a shared kit makes rubrics fair and graders trainable.