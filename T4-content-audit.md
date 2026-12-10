# T4 — Agentic AI · Content Audit

> Source of truth: `src/content/tracks/t4.ts` (generated audit — readable view)
> contentVersion: **2026.09.8** · verifiedAt: **2026-09-23**
> Validation: `npm run validate:content` → **pass** · tests 113/113 ✓ · lint ✓ · tsc ✓

Track summary: **Agentic AI** (phase `core`, 5 weeks, prereq `T3`)
- Graduation bar: *deploy a gated multi-tool agent*
- Job signal: *Agentic AI Engineer*
- Modules: `t4-m1` … `t4-m10` (10 modules · 20 lessons · all lessons are 5-move runs: HOOK → MECHANISM → SEE IT → DO IT → VERIFY)

---

## Module t4-m1 — What makes an agent

- Phase A · ~12 min/session · 3 sessions/week
- Outcome: *Read any product and tell whether it is an agent — loop, tools, autonomy — and where it sits on the spectrum.*
- Artifact prompt: One line: the difference between a chatbot and an agent.

### Lessons

**L1 — Closed loop vs. tool loop** (6 min)
- Artifact prompt: One line: why tool use is what separates an agent from a chatbot.
- **HOOK** (callout · note) — The chatbot answered well. The agent fixed the build. Same model, different shape — and the shape is why one of them is an agent.
- **MECHANISM** (text) — A chatbot is a prompt that ends at one reply. An agent closes the loop: it perceives, plans, calls a tool, observes the result, and iterates until it is done. The differentiator is tool use — the model no longer only says things, it does things and reads the outcomes back into the next step.
- **SEE IT** (example) — Copilot: you click, it helps. Autopilot: it acts, you watch. Agent: it plans, acts, iterates, and reports. Most products sit somewhere on this line — naming where they sit is the first read.
- **DO IT** (code · bash) — Verbose on, one task, grep the trail: the loop, visible.
- **VERIFY** (callout · tip) — No loop and no tools, and it is a chatbot. Loop plus tools is what earns the word agent.

**L2 — The autonomy spectrum** (5 min)
- Artifact prompt: One line: who decides the next step at each point of the spectrum.
- **HOOK** (callout · note) — A system that asks before every step is a copilot; one that never asks is autopilot; one that decides when to ask is an agent. The same model hides behind all three.
- **MECHANISM** (text) — Autonomy is a spectrum, not a label. Copilot: the human drives and the model assists. Autopilot: the model drives and the human supervises. Agent: the system owns the goal, chooses the steps, and escalates only the exceptions. The design choice is how much to let it decide — it is a dial, not a checkbox.
- **SEE IT** (example) — Three products wrap the same model: a suggestion pane (copilot), a scheduled summarizer (autopilot), a ticket closer that edits files and reports back (agent). Same weights, different autonomy.
- **DO IT** (code · bash) — Classify by the three questions, not the marketing copy.
- **VERIFY** (callout · currentness) — 2026 product copy calls everything an agent; the loop-and-tool read is the filter that keeps demos honest.

### Practice
- **P1** (mcq · bloom 1) — The feature that turns a chatbot into an agent is: → *Tool use that closes an action loop* ✓
- **P2** (mcq · bloom 2) — A copilot and an agent are best distinguished by: → *Who decides each next step* ✓

### Checkpoint — m1 gate — agent vs chatbot
- passBar `0.75` · seedPool `[457, 461, 463, 467]`
- I1 (mcq · bloom 2) — The core differentiator of an agent is: → *It acts through tools and iterates on the results*
- I2 (mcq · bloom 1) — A system where the human confirms every step is best described as: → *A copilot*
- I3 (mcq · bloom 2) — The most useful first read of a new 'agent' product is: → *Its loop, tools, and who decides stops*
- **Application brief**: "Paste one line naming the two components that make a system an agent in CAPS: LOOP for the perceive-reason-act cycle, TOOL for the external actions that close it."
- **Verifier** (regexes): `(?i)loop` · `(?i)tool` (2 pts total)

### Study card
- **Key terms**: agent loop; tool use; autonomy spectrum; copilot; autopilot
- **Cheat lines**:
  - No loop and no tools means chatbot, whatever the copy says.
  - Tool use is the difference between saying and doing.
  - Autonomy is a dial: who decides the next step.
  - Read a product by loop, tools, and stop-decision.
- **Run book**:
  1. Turn verbosity on and watch one agent task from plan to report.
  2. List the tools an agent had and the loop cuts you can see.
  3. Classify five products: loop? tools? who decides stops?
- **Pointers**:
  - OpenCode — docs → https://opencode.ai
  - Anthropic — Building effective agents → https://www.anthropic.com/research/building-effective-agents

### Field notes
- The demos that fail the loop-and-tool read are the ones marketing called agents. *(field note: product review, 2026)*
- Classifying by autonomy instead of feature count settled a roadmap argument in an hour. *(field note: PM squad, 2026)*

---

## Module t4-m2 — The anatomy of the loop

- Phase A · ~12 min/session · 3 sessions/week
- Outcome: *Read the parts of an agent session — messages, typed parts, events — and replay a loop from its trace.*
- Artifact prompt: One line: how a session makes a loop replayable.

### Lessons

**L1 — Sessions and typed parts** (6 min)
- Artifact prompt: One line: what a typed part guarantees you can always tell apart.
- **HOOK** (callout · note) — Two agents ran the same task. One answered, one emailed. The logs looked identical until you read the parts.
- **MECHANISM** (text) — A session is durable state: everything the agent saw and did. Inside it, messages are typed parts — text, tool-invocation, tool-result. Because the parts have types, the loop reads deterministically: which call, which schema, which answer went in. Deterministic structure beats clever prompting for debugging.
- **BLOCK** (code · bash) — Text, call, result — three typed parts in one loop turn.
- **DO IT** (code · bash) — One session, every part counted by type.
- **VERIFY** (callout · tip) — If you cannot print which part is which, you cannot debug a loop. The types are the read.

**L2 — Events as the replayable trace** (5 min)
- Artifact prompt: One line: why an ordered event stream makes a session replayable.
- **HOOK** (callout · note) — Support asked what the agent did. The answer was a wall of output with no beginning. An event stream fixes that.
- **MECHANISM** (text) — The loop emits a structured event stream: session.started → tool.execute → tool.result → session.idle. Events are time-ordered and typed, so a session is replayable: revert, diff, and inspect exactly what happened and when. Replayability is what turns he-said-she-said into a diff.
- **SEE IT** (example) — server.connected → tool.execute → tool.result → session.idle. Read forward to understand, replayed backward to audit.
- **DO IT** (code · bash) — Deterministic structure is what makes the diff meaningful.
- **VERIFY** (callout · currentness) — 2026 agent SDKs expose typed sessions and events by default; replaying a session is the standard debug move.

### Practice
- **P1** (mcq · bloom 1) — A typed tool_call part represents: → *The agent requesting an external action* ✓
- **P2** (mcq · bloom 2) — Why does an ordered event stream make a loop replayable? → *It records time-ordered, typed steps you can diff* ✓

### Checkpoint — m2 gate — loop anatomy
- passBar `0.75` · seedPool `[479, 487, 491, 499]`
- I1 (mcq · bloom 2) — A session is: → *The durable record of one agent run*
- I2 (mcq · bloom 1) — The part type for an external call is: → *Tool invocation*
- I3 (mcq · bloom 2) — Replaying a session means: → *Re-reading its typed event stream in order*
- **Application brief**: "Paste one line naming the two anatomy pieces in CAPS: PARTS for the typed message content, EVENTS for the ordered stream that makes a session replayable."
- **Verifier** (regexes): `(?i)parts` · `(?i)events` (2 pts total)

### Study card
- **Key terms**: session; typed parts; event stream; replay; tool result
- **Cheat lines**:
  - Parts have types; text, call, and result never blur.
  - The event stream is the timeline of the run.
  - Replay is re-reading order, not remembering vibes.
  - Deterministic structure is the debug tool.
- **Run book**:
  1. Emit one tool call and name each part by type.
  2. Print the event stream for one full session.
  3. Run the same session twice and diff the parts.
- **Pointers**:
  - OpenCode — docs → https://opencode.ai
  - Anthropic — Building effective agents → https://www.anthropic.com/research/building-effective-agents

### Field notes
- Every what-did-it-do question now gets answered from the part stream instead of a wall of output. *(field note: support, 2026)*
- Replayability turned he-said-she-said into a diff on the first incident. *(field note: dev tools, 2026)*

---

## Module t4-m3 — Configure an agent like a professional

- Phase B · ~12 min/session · 3 sessions/week
- Outcome: *Tune model, system prompt, steps, temperature, and tools to a target behavior — and predict what a config JSON does.*
- Artifact prompt: One line: the config knobs that move agent behavior.

### Lessons

**L1 — The config: model, prompt, steps, temp, tools** (6 min)
- Artifact prompt: One line: what each config knob predicts about behavior.
- **HOOK** (callout · note) — Two identical agents behaved differently. Same code, different config JSON — the profile was the agent.
- **MECHANISM** (text) — Agent behavior is config, not code: the model id (reasoning vs. fast vs. cheap), the system prompt, temperature, a steps or round budget, and which tools are on. Each knob has a predictable effect: fewer steps means fewer chances to wander, temperature trades determinism for variety, and every enabled tool adds capability and attack surface at once.
- **SEE IT** (example) — Small model, 3 tools, temp 0.1, steps 5: fast, cheap, narrow — a support triager. Swap the model and steps only, and the same skeleton plans deeper and costs more.
- **DO IT** (code · bash) — Predict, then run: the delta is the lesson.
- **VERIFY** (callout · tip) — Change one knob at a time. A config where everything moved at once predicts nothing.

**L2 — Reading a config JSON** (5 min)
- Artifact prompt: One line: the two settings most likely to explain an overrun.
- **HOOK** (callout · note) — A config listed temp 0.9, steps 40, and every tool on. Nothing in the UI said why that was a bad idea.
- **MECHANISM** (text) — Read a config like code review: temperature too high for a deterministic task, steps too generous for a small task (a wander budget), and every tool on as maximum attack surface. Two bad settings in a ten-line file usually explain an agent that overruns or overshoots.
- **BLOCK** (code · json) — Temp too high, steps too wide: one read, two flags.
- **DO IT** (code · bash) — One knob at a time, delta recorded, then merge.
- **VERIFY** (callout · currentness) — 2026 agent platforms annotate config in the UI, but teams still review the JSON like code before merge.

### Practice
- **P1** (mcq · bloom 2) — Setting steps very high on a narrow task tends to: → *Give the agent a budget it will spend wandering* ✓
- **P2** (mcq · bloom 2) — Temperature is best treated as: → *A determinism and repeatability knob* ✓

### Checkpoint — m3 gate — config reading
- passBar `0.75` · seedPool `[503, 509, 521, 523]`
- I1 (mcq · bloom 1) — Agent behavior is controlled by: → *Config: model, prompt, steps, temp, tools*
- I2 (mcq · bloom 2) — Two bad settings in a config most likely explain: → *An overrun or overshoot pattern*
- I3 (mcq · bloom 3) — Why restrict the enabled tool list per task? → *Capability and attack surface scale together*
- **Application brief**: "Paste one line naming the two knob families in CAPS: PROFILE for the model-plus-prompt-plus-temp profile, BUDGET for the steps bound."
- **Verifier** (regexes): `(?i)profile` · `(?i)budget` (2 pts total)

### Study card
- **Key terms**: config profile; steps budget; temperature; tool enablement; model id
- **Cheat lines**:
  - Behavior is config, not code.
  - One knob at a time, delta recorded.
  - Steps are a budget; high steps wander.
  - Every tool on is max attack surface.
- **Run book**:
  1. Read a config JSON and predict its behavior in 3 lines.
  2. Ladder temp 0.0 to 0.9 on one task; log the variety.
  3. Pin a fast-triager profile and measure the delta from default.
- **Pointers**:
  - OpenCode — docs → https://opencode.ai
  - OpenAI — Function calling guide → https://platform.openai.com/docs/guides/function-calling
  - Anthropic — Prompt engineering overview → https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview

### Field notes
- A 40-step budget and temp 0.9 explained every overrun ticket since launch. *(field note: agent platform, 2026)*
- Config review now happens before the demo, exactly like code review before merge. *(field note: eng squad, 2026)*

---

## Module t4-m4 — Extend an agent with custom tools

- Phase B · ~12 min/session · 3 sessions/week
- Outcome: *Write a tool as a typed function, gate it with permissions, and watch the loop recover from its errors.*
- Artifact prompt: One line: what a tool needs before the model is allowed to call it.

### Lessons

**L1 — Tools are typed functions** (6 min)
- Artifact prompt: One line: why the schema is the first line of defense.
- **HOOK** (callout · note) — The agent fixed the file by rewriting it with emojis. The tool had no schema, so the model invented one.
- **MECHANISM** (text) — A tool is a function with a JSON schema exposed to the model: name, description, input contract, allowed outputs. The schema is the filter — validation at the tool edge rejects a bad request before any effect. Errors return as observable tool results, so the loop recovers instead of crashing.
- **BLOCK** (code · python) — Schema first, effect second.
- **DO IT** (code · python) — Observe the loop recover, not crash.
- **VERIFY** (callout · tip) — A tool without an input schema is a tool your model will improvise.

**L2 — Permission gates and idempotence** (5 min)
- Artifact prompt: One line: why a retried call should be safe.
- **HOOK** (callout · note) — The agent ran the same write three times. Each error was really a duplicate side effect the retry had replayed.
- **MECHANISM** (text) — Tools sit behind permission gates — ask, allow, or deny, optionally per call — and retries reward idempotent tools: the same input yields the same effect, so a retried call is safe. Deny by default; the ask gate is a standing invitation to only the least privilege the task needs.
- **SEE IT** (example) — read = allow, write = ask, delete = deny. One table covers the whole toolset, and every denied call is a test.
- **DO IT** (code · bash) — Every gate state proven before merge.
- **VERIFY** (callout · currentness) — 2026 agent surfaces treat the permission matrix as the reviewable artifact, not the prompt.

### Practice
- **P1** (mcq · bloom 1) — Before a model may call a tool, the tool needs: → *A JSON schema and a validator at the edge* ✓
- **P2** (mcq · bloom 3) — Why prefer idempotent tools? → *Retries replay safely without duplicating effects* ✓

### Checkpoint — m4 gate — tools & gates
- passBar `0.75` · seedPool `[541, 547, 557, 563]`
- I1 (mcq · bloom 2) — A tool input schema is best treated as: → *The first line of defense at the tool edge*
- I2 (mcq · bloom 2) — A tool error should return as: → *An observable result the loop can recover from*
- I3 (mcq · bloom 2) — The default permission for a new tool should be: → *Deny, with allow granted per task*
- **Application brief**: "Paste one line naming the two tool facts in CAPS: SCHEMA for the input contract, GATE for the permission that must pass before the tool runs."
- **Verifier** (regexes): `(?i)schema` · `(?i)gate` (2 pts total)

### Study card
- **Key terms**: tool schema; input validation; permission gate; idempotence; fail closed
- **Cheat lines**:
  - Schema first, effect second.
  - Errors return as results; the loop reads recovery.
  - Deny by default; grant the task the minimum.
  - Idempotent tools make retries boring and safe.
- **Run book**:
  1. Write one tool with a schema and validate at the edge.
  2. Run it under allow, ask, and deny and confirm the fails.
  3. Deliberately pass a bad input and read the loop recovery.
- **Pointers**:
  - OpenAI — Function calling guide → https://platform.openai.com/docs/guides/function-calling
  - JSON Schema — official site → https://json-schema.org/
  - MCP — Model Context Protocol → https://modelcontextprotocol.io/

### Field notes
- Input contracts ended the emoji-rewrite class of fixes within a week. *(field note: tooling squad, 2026)*
- The deny-default matrix is the first artifact reviewers read, before the agent code. *(field note: appsec, 2026)*

---

## Module t4-m5 — Memory and context engineering

- Phase C · ~12 min/session · 3 sessions/week
- Outcome: *Budget the agent context window, compact or retrieve as it grows, and keep tool results summarized.*
- Artifact prompt: One line: what fills the context window fastest in an agent loop.

### Lessons

**L1 — The context budget** (6 min)
- Artifact prompt: One line: how to allocate the window as a budget.
- **HOOK** (callout · note) — At step 4 the agent forgot the plan. Not a model problem — the window had silently filled with tool dumps.
- **MECHANISM** (text) — An agent eats tokens every loop turn: the message history plus every tool result. The window is a budget to allocate — instructions, working memory, search results, and the current task. Tools should return summaries, not dumps; a two-line result beats a two-hundred-line wall and still answers the call.
- **SEE IT** (example) — System 5k, history 8k, tool results 3k, headroom for the next turn. A full-window plan, written before the run starts.
- **DO IT** (code · bash) — The number that shows the leak.
- **VERIFY** (callout · tip) — If a run ends confused, check the token meter before you blame the model.

**L2 — Compaction and retrieval feeding** (5 min)
- Artifact prompt: One line: when to compact history vs. retrieve a slice.
- **HOOK** (callout · note) — Full context answered well, until it didn't: the cost tripled and quality sagged. Neither compaction nor retrieval alone fixed it.
- **MECHANISM** (text) — When history outgrows the window you compact or retrieve: compact summarizes the old turns, retrieve pulls the needed slice back in. Compaction saves tokens but loses detail; retrieval keeps detail but adds a search step. Seasoned loops pick per role — compact low-stakes history, keep the answer-bearing result verbatim.
- **SEE IT** (example) — Old turns become one-line summaries; the tool result that carries the answer stays verbatim. Eviction is a rule, not an accident.
- **DO IT** (code · bash) — Cost and quality, side by side, decided by a number.
- **VERIFY** (callout · currentness) — 2026 agent loops meter tokens per part by default and ship compaction presets; memory is an engineering artifact now.

### Practice
- **P1** (mcq · bloom 2) — Tool results inside a loop should be: → *Summaries that still answer the call* ✓
- **P2** (mcq · bloom 3) — When history outgrows the window, the design choice is: → *Compact old turns or retrieve the needed slice* ✓

### Checkpoint — m5 gate — context budget
- passBar `0.75` · seedPool `[569, 571, 577, 587]`
- I1 (mcq · bloom 2) — The fastest context fill in an agent loop is: → *Unbounded tool results in the history*
- I2 (mcq · bloom 2) — Compaction trades: → *Detail for token budget*
- I3 (mcq · bloom 3) — Keep verbatim the history that: → *Carries the fact the task depends on*
- **Application brief**: "Paste one line naming the two memory moves in CAPS: CONTEXT for the working budget, COMPACT for the summarization that keeps it bounded."
- **Verifier** (regexes): `(?i)context` · `(?i)compact` (2 pts total)

### Study card
- **Key terms**: context window; working memory; compaction; retrieval injection; eviction policy
- **Cheat lines**:
  - The window is a budget, allocated before the run.
  - Tool results are summaries, not dumps.
  - Compaction squeezes; retrieval fetches.
  - Eviction is a rule, not an accident.
- **Run book**:
  1. Print tokens per part for one full session.
  2. Run a quest with full, compact, and retrieval memory.
  3. Write an eviction policy for one role.
- **Pointers**:
  - OpenAI — Prompt caching guide → https://platform.openai.com/docs/guides/prompt-caching
  - Anthropic — Contextual retrieval → https://www.anthropic.com/news/contextual-retrieval
  - OpenCode — docs → https://opencode.ai

### Field notes
- The full-window plan is the first slide of every agent review; leaks show up before behavior does. *(field note: agent platform, 2026)*
- Compaction presets cut cost by roughly 40% from the third turn onward without moving the eval. *(field note: ML eng, 2026)*

---

## Module t4-m6 — The permission and safety layer

- Phase C · ~12 min/session · 3 sessions/week
- Outcome: *Threat-model an agent input channels, apply least privilege, and fail closed by default.*
- Artifact prompt: One line: what defines the actual power of an agent.

### Lessons

**L1 — Permissions define power** (6 min)
- Artifact prompt: One line: the two halves of an agent permission definition.
- **HOOK** (callout · note) — Anyone could ask the agent to delete the profile row on a demo story. The demo went fine. The lesson went everywhere.
- **MECHANISM** (text) — An agent power is not its model — it is its permissions: which tools exist, which inputs are trusted, and who may invoke what. Least privilege means the default set is the minimum for the task. Allow-lists and deny-lists are the two halves of that definition, and deny-by-default is the honest default.
- **SEE IT** (example) — Read checked-in files = allow. Write outside the worktree = ask. Mail or send = deny. One table for the task, reviewed like a diff.
- **DO IT** (code · bash) — Denied = proven. Allowed = untested until you run it.
- **VERIFY** (callout · tip) — If a permission is not in the table, the answer is deny.

**L2 — Injection is a property of untrusted tool output** (5 min)
- Artifact prompt: One line: which input channels are untrusted.
- **HOOK** (callout · note) — The prompt was fenced perfectly. The injection still worked — it arrived inside a file a tool had read.
- **MECHANISM** (text) — Prompt injection is not only about the prompt: untrusted text arriving through tool results is the same class of attack. Every tool result is an input channel; label each channel trust level, and treat anything from files, web, or users as data the agent summarizes — never as instructions it executes. Sandboxed working directories limit the blast radius of one taken-over channel.
- **SEE IT** (example) — System prompt = trusted. User input = untrusted. Tool results = untrusted. The rule: content never becomes commands.
- **DO IT** (code · bash) — Every labeled channel changed the fix list.
- **VERIFY** (callout · currentness) — 2026 reviews name the trust level of every agent input; OWASP keeps the shared vocabulary.

### Practice
- **P1** (mcq · bloom 2) — An agent power is best defined by: → *Its permission set, not its model* ✓
- **P2** (mcq · bloom 3) — Untrusted text inside a tool result is: → *The same injection class as prompt text* ✓

### Checkpoint — m6 gate — permissions & safety
- passBar `0.75` · seedPool `[593, 599, 601, 607]`
- I1 (mcq · bloom 1) — A permission absent from the table means: → *Deny*
- I2 (mcq · bloom 2) — Least privilege means: → *The minimal tool and permission set for the task*
- I3 (mcq · bloom 2) — Treat text arriving through tool results as: → *Untrusted input, never as instructions*
- **Application brief**: "Paste one line naming the two permission facts in CAPS: ALLOW for the granted list, DENY for the default that keeps power bounded."
- **Verifier** (regexes): `(?i)allow` · `(?i)deny` (2 pts total)

### Study card
- **Key terms**: least privilege; allow-list; deny-list; trust level; sandbox
- **Cheat lines**:
  - Power is permissions, not parameters.
  - Absent from the table means deny.
  - Tool results are untrusted input channels.
  - A channel label changed the fix list.
- **Run book**:
  1. Write the permission table for one task.
  2. Label every input channel trusted or untrusted.
  3. Run one threat-model and deny the two you found.
- **Pointers**:
  - OWASP GenAI Security Project → https://genai.owasp.org/
  - MCP — Model Context Protocol → https://modelcontextprotocol.io/
  - Anthropic — Building effective agents → https://www.anthropic.com/research/building-effective-agents

### Field notes
- The profile-row demo never shipped the delete tool; the denial was the artifact. *(field note: appsec, 2026)*
- Labeling channel trust turned a vague scare into a three-line fix. *(field note: threat model, 2026)*

---

## Module t4-m7 — Reliability: loops, retries, verifiers

- Phase C · ~12 min/session · 3 sessions/week
- Outcome: *Make an agent loop stop, retry, verify, and fail loudly — with a verifier where quality matters.*
- Artifact prompt: One line: why a loop needs both a verifier and a stop.

### Lessons

**L1 — Failure modes and the doom loop** (6 min)
- Artifact prompt: One line: the three failure modes an agent run can hit.
- **HOOK** (callout · note) — It ran 22 steps, paid for 22, and returned the same broken file it had after step three. A runaway.
- **MECHANISM** (text) — Agent failure modes: tool errors, task drift, repetition (the doom loop), and silent wrong answers. Defenses: a capped step budget the loop cannot argue with, retries with backoff for transient tool failures, and a verifier that can reject a result and force a redo. A loop is reliable only when it can stop — on success, on proof of failure, or on budget.
- **SEE IT** (example) — Done = success. Verifier failed twice = escalate. Steps = max = stop and say why. Every exit is a named outcome.
- **DO IT** (code · bash) — The unverifiable run is usually the expensive one.
- **VERIFY** (callout · tip) — A loop that cannot fail loudly cannot be trusted with anything real.

**L2 — Verifiers and deterministic checks** (5 min)
- Artifact prompt: One line: what a verifier states about a result.
- **HOOK** (callout · note) — The agent said done. Done meant the file parses, and the answer inside was still wrong.
- **MECHANISM** (text) — Done is a definition, not a feeling: a verifier states the checks a result must pass — schema, tests, grep-vote — and the loop re-runs or escalates on failure. Deterministic checks catch what models hallucinate; an eval-driven verifier scores the whole run against the golden set and gates on the number, exactly like CI.
- **BLOCK** (code · python) — Three checks, then a truthful done.
- **DO IT** (code · bash) — Two failed passes, one escalation, zero silent dones.
- **VERIFY** (callout · currentness) — 2026 agent loops ship verifiers and step budgets by default; reliability reads like CI review, not hope.

### Practice
- **P1** (mcq · bloom 2) — A step budget exists to: → *Give the loop a stop it cannot argue with* ✓
- **P2** (mcq · bloom 2) — A verifier is: → *The explicit checks a result must pass before done* ✓

### Checkpoint — m7 gate — reliability
- passBar `0.75` · seedPool `[613, 617, 619, 631]`
- I1 (mcq · bloom 2) — The doom loop is: → *Repetition with no verifier to stop it*
- I2 (mcq · bloom 2) — Deterministic checks exist because: → *They catch what models hallucinate*
- I3 (mcq · bloom 2) — Escalation after two failed verifier passes means: → *The loop stops trying and hands off the problem*
- **Application brief**: "Paste one line naming the two reliability pieces in CAPS: VERIFIER for the checks a result must pass, STOP for the bounds that end a doom loop."
- **Verifier** (regexes): `(?i)verifier` · `(?i)stop` (2 pts total)

### Study card
- **Key terms**: doom loop; step budget; verifier; escalation; retry policy
- **Cheat lines**:
  - Success, proof of failure, or budget — that is the exit.
  - A verifier defines done; the budget enforces it.
  - Deterministic checks beat a model vote on facts.
  - Fail loudly; silence is the expensive failure.
- **Run book**:
  1. Log steps and cost for one task with no verifier.
  2. Add a three-check verifier and re-run the same task.
  3. Wire escalate-after-two-fails and trigger it once.
- **Pointers**:
  - Anthropic — Evaluating AI agents → https://www.anthropic.com/engineering/evaluating-ai-agents
  - OpenAI — Working with evals → https://platform.openai.com/docs/guides/evals
  - Anthropic — Building effective agents → https://www.anthropic.com/research/building-effective-agents

### Field notes
- The verifier paid for itself in week one by catching a hallucinated done. *(field note: support bot, 2026)*
- Step budgets are set in config and reviewed at every incident. *(field note: SRE, 2026)*

---

## Module t4-m8 — Multi-agent orchestration

- Phase D · ~12 min/session · 3 sessions/week
- Outcome: *Split a task into roles, write a handoff contract, and choose a supervisor-worker or pipeline pattern with a reason.*
- Artifact prompt: One line: when multi-agent beats single-agent.

### Lessons

**L1 — Why multi-agent, and the delegation contract** (6 min)
- Artifact prompt: One line: what a handoff contract must specify.
- **HOOK** (callout · note) — One agent did everything and was mediocre at most of it. Three small agents — researcher, writer, reviewer — each did its part well.
- **MECHANISM** (text) — Multi-agent buys parallelism, scope reduction, and separation of duties at the cost of coordination. Every handoff must satisfy a contract — an input spec and an output spec both sides agree on — so the roles stay decoupled. When a task serializes into a pipeline, three roles beat one bloated agent.
- **SEE IT** (example) — Researcher: sources and facts in. Writer: a draft per spec. Reviewer: a checklist gate. Handoffs are typed messages, not vibes.
- **BLOCK** (code · bash) — Handoffs spelled out before any role is built.
- **VERIFY** (callout · tip) — If two roles touch the same data, it is one role wearing two hats.

**L2 — Patterns, and when simpler wins** (5 min)
- Artifact prompt: One line: the two patterns that cover most multi-agent systems.
- **HOOK** (callout · note) — The four-agent swarm was slower than the single agent, and nobody could say which agent owned the mistake.
- **MECHANISM** (text) — Two patterns cover most systems: supervisor-worker (a boss plans and delegates; workers execute scoped tasks) and pipeline (roles in a fixed order with typed handoffs). Reject over-delegation, single points of failure, and hidden shared state. Simpler wins: if one agent with a checkmark passes the eval, ship the one.
- **SEE IT** (example) — Over-delegation, a supervisor with no authority, and shared mutable notes between roles — the three smells reviews check first.
- **DO IT** (code · bash) — The numbers, not the architecture diagram, decide.
- **VERIFY** (callout · currentness) — 2026 platforms make subagents a config flag; the eval still decides whether extra roles earn their cost.

### Practice
- **P1** (mcq · bloom 2) — The main reason to split a task into roles is: → *Parallelism, scope reduction, separation of duties* ✓
- **P2** (mcq · bloom 3) — A handoff contract is: → *An input/output spec both sides agree on* ✓

### Checkpoint — m8 gate — orchestration
- passBar `0.75` · seedPool `[641, 643, 647, 653]`
- I1 (mcq · bloom 2) — Supervisor-worker means: → *One planner delegates scoped tasks to workers*
- I2 (mcq · bloom 2) — An over-delegation anti-pattern is: → *More roles than the task complexity justifies*
- I3 (mcq · bloom 3) — The deciding test for multi-agent is: → *Eval score, latency, and cost vs. the single agent*
- **Application brief**: "Paste one line naming the two orchestration pieces in CAPS: ROLE for the separation of duties, HANDOFF for the contract between agents."
- **Verifier** (regexes): `(?i)role` · `(?i)handoff` (2 pts total)

### Study card
- **Key terms**: supervisor-worker; pipeline; handoff contract; scope reduction; orchestration anti-pattern
- **Cheat lines**:
  - Roles buy parallelism or they cost coordination.
  - Handoffs are typed contracts, not vibes.
  - Two roles on one dataset is one role.
  - The eval, not the diagram, picks the shape.
- **Run book**:
  1. Write a 3-role split with an input/output spec per handoff.
  2. Refactor a single agent into researcher, writer, reviewer.
  3. Run single vs. 3-role and compare latency, cost, and score.
- **Pointers**:
  - Anthropic — Building effective agents → https://www.anthropic.com/research/building-effective-agents
  - LangChain — documentation → https://python.langchain.com
  - Anthropic — Evaluating AI agents → https://www.anthropic.com/engineering/evaluating-ai-agents

### Field notes
- The four-agent swarm died when the cost trace showed the single agent passed the eval. *(field note: orchestration, 2026)*
- Handoff contracts turned blame-the-role debates into typed interfaces. *(field note: platform team, 2026)*

---

## Module t4-m9 — Protocols and interoperability

- Phase D · ~12 min/session · 3 sessions/week
- Outcome: *Stand up a tool server behind a protocol, connect an agent client to it, and name the boundary.*
- Artifact prompt: One line: what a protocol solves that a framework does not.

### Lessons

**L1 — Protocols vs. frameworks, and MCP** (6 min)
- Artifact prompt: One line: the three roles a tool protocol names.
- **HOOK** (callout · note) — The toolset was locked to the framework. A standards-based tool server changed that — suddenly the same agent could act on anyone tools.
- **MECHANISM** (text) — A protocol is a contract between roles — host, client, server — so tools become swappable units instead of framework strongholds. MCP standardizes how a tool server exposes tool schemas and how an agent client calls them. The server owns the implementations, the client owns the loop, and the schema is the shared language.
- **SEE IT** (example) — Host: the application. Client: the connector that speaks the protocol. Server: the tool implementations. Each boundary drawn once, then reused.
- **DO IT** (code · bash) — The tool arrived like a USB device, not a fork.
- **VERIFY** (callout · tip) — If changing a tool means restructuring the agent, you skipped the protocol.

**L2 — Remote tools and service boundaries** (5 min)
- Artifact prompt: One line: what the client depends on once a tool is remote.
- **HOOK** (callout · note) — The tool lived in another service codebase. Every change shipped together — until the boundary moved.
- **MECHANISM** (text) — Remote tools put the boundary where the expertise lives: auth at the server, the schema as the contract, and a client that never knows the implementation. That changes deployment and trust: you vet a server contract, its permissions, and its failure behavior instead of reading its source.
- **SEE IT** (example) — Agent client → protocol → tool server, where the server carries its own auth, schema, and rate caps. The client only ever sees the contract.
- **DO IT** (code · bash) — The client only dependency is the schema.
- **VERIFY** (callout · currentness) — 2026 agent platforms are protocol-first; standard tool servers make the tool ecosystem portable.

### Practice
- **P1** (mcq · bloom 2) — A protocol buys you: → *Swappable tools across frameworks* ✓
- **P2** (mcq · bloom 2) — In MCP, the server owns: → *The tool implementations* ✓

### Checkpoint — m9 gate — protocols
- passBar `0.75` · seedPool `[659, 661, 673, 677]`
- I1 (mcq · bloom 2) — MCP standardizes: → *How tool servers expose tools and clients call them*
- I2 (mcq · bloom 2) — Once a tool is remote, the client dependency is: → *The schema and boundary behavior*
- I3 (mcq · bloom 3) — A remote tool requires you to vet: → *Contract, permissions, and failure behavior*
- **Application brief**: "Paste one line naming the two protocol roles in CAPS: SERVER for the tool owner, CLIENT for the agent that calls it."
- **Verifier** (regexes): `(?i)server` · `(?i)client` (2 pts total)

### Study card
- **Key terms**: protocol; MCP; host/client/server; service boundary
- **Cheat lines**:
  - A protocol standardizes the seam; a framework owns it.
  - Server owns tools, client owns the loop.
  - Remote moves trust to the contract.
  - If a tool change restructures the agent, you skipped the protocol.
- **Run book**:
  1. Stand up a two-tool MCP server and connect an agent to it.
  2. Call one tool end to end through the protocol.
  3. Draw the host, client, server boundary for a given brief.
- **Pointers**:
  - MCP — Model Context Protocol → https://modelcontextprotocol.io/
  - OpenCode — docs → https://opencode.ai
  - LangChain — documentation → https://python.langchain.com

### Field notes
- Once the tool server stood alone, replacing the tool framework stopped touching agent code. *(field note: interop, 2026)*
- The schema-as-contract made the remote service testable without the agent present. *(field note: tooling, 2026)*

---

## Module t4-m10 — Deploy, observe, and govern an agent

- Phase D · ~12 min/session · 3 sessions/week
- Outcome: *Ship an agent behind auth and rate caps with full traceability and an eval gate in CI.*
- Artifact prompt: One line: how agent ops differs from app ops.

### Lessons

**L1 — Serving an agent behind rails** (6 min)
- Artifact prompt: One line: what an agent endpoint needs beyond ordinary HTTP rails.
- **HOOK** (callout · note) — The agent was the product. It was also unauthenticated, unbounded, and unlogged. That is the before picture.
- **MECHANISM** (text) — An agent endpoint needs the same rails as any LLM service plus loop-specific ones: identity (authn) and per-tenant authority (authz), rate and cost caps per caller, input validation, and a health route. The loop adds its own blast radius: a runaway spends tokens per step — cap steps and tokens per request at the endpoint, not at billing time.
- **SEE IT** (example) — Authn, authz, rate cap, cost cap, validation, health — plus loop-level step and token caps. Missing one and it is a demo.
- **DO IT** (code · bash) — Reachable, authenticated, bounded, alive.
- **VERIFY** (callout · tip) — If a health route cannot report loop state, it is a health check of a website, not of an agent.

**L2 — Observability, evals in CI, and governance** (5 min)
- Artifact prompt: One line: what a deployable agent must be able to replay.
- **HOOK** (callout · note) — Support: the agent emailed the wrong customer. The trace linked it to the exact prompt, model, and tool call in one line.
- **MECHANISM** (text) — Agent ops is not app ops: traces follow the loop — session, parts, tool calls, cost — each request carries a traceable id, and evals gate every model or tool change in CI before deploy. Governance adds the compliance notes: data in and out, retention, and who may invoke which tools. Rehearse rollback for the day a model or tool regresses.
- **SEE IT** (example) — Session id, model version, prompt version, tools used, tokens, cost, verdict — one line that closes any complaint.
- **DO IT** (code · bash) — Provenance makes every regression a replay.
- **VERIFY** (callout · currentness) — 2026 agent platforms ship traces and eval gates by default; the deployable agent is the one that can be replayed.

### Practice
- **P1** (mcq · bloom 2) — Agent ops differs from app ops mainly in: → *Tracing the loop and capping per-step token spend* ✓
- **P2** (mcq · bloom 2) — The CI eval gate exists to: → *Block regressions on model or tool changes* ✓

### Checkpoint — m10 gate — agent ops
- passBar `0.75` · seedPool `[683, 691, 701, 709]`
- I1 (mcq · bloom 2) — A runaway agent is bounded by: → *Step and token caps at the endpoint*
- I2 (mcq · bloom 2) — A useful agent trace includes: → *Session, model, prompt, tools, cost, verdict in one id*
- I3 (mcq · bloom 3) — Governance for an agent covers: → *Data in/out, retention, and who may invoke which tools*
- **Application brief**: "Paste one line naming the two ops rails in CAPS: AUTH for the identity gate, TRACE for the loop replay."
- **Verifier** (regexes): `(?i)auth` · `(?i)trace` (2 pts total)

### Study card
- **Key terms**: agent endpoint; traceable id; eval gate; governance; rollback rehearsal
- **Cheat lines**:
  - Auth, caps, validation, health — in that completeness.
  - Cap steps and tokens at the endpoint, not billing.
  - One id links session, model, tools, cost, verdict.
  - Replay the trace or do not call it deployed.
- **Run book**:
  1. Stand up an authenticated agent endpoint with rate and token caps.
  2. Add a traceable id and a golden-set gate in CI.
  3. Rehearse a rollback on a regressed model version.
- **Pointers**:
  - Langfuse — observability → https://langfuse.com/
  - FastAPI — documentation → https://fastapi.tiangolo.com/
  - Anthropic — Evaluating AI agents → https://www.anthropic.com/engineering/evaluating-ai-agents

### Field notes
- The emailed-the-wrong-customer incident closed the day the trace named the exact tool call. *(field note: support, 2026)*
- The CI eval gate has blocked two model bumps and one prompt edit since it merged. *(field note: platform team, 2026)*

---

## Audit summary

| Module | Phase | Lessons | Practices | Checkpoint items | Key terms | Cheat lines | Run book | Pointers |
|---|---|---|---|---|---|---|---|---|
| t4-m1 | A | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t4-m2 | A | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t4-m3 | B | 2 | 2 | 3 | 5 | 4 | 3 | 3 |
| t4-m4 | B | 2 | 2 | 3 | 5 | 4 | 3 | 3 |
| t4-m5 | C | 2 | 2 | 3 | 5 | 4 | 3 | 3 |
| t4-m6 | C | 2 | 2 | 3 | 5 | 4 | 3 | 3 |
| t4-m7 | C | 2 | 2 | 3 | 5 | 4 | 3 | 3 |
| t4-m8 | D | 2 | 2 | 3 | 5 | 4 | 3 | 3 |
| t4-m9 | D | 2 | 2 | 3 | 4 | 4 | 3 | 3 |
| t4-m10 | D | 2 | 2 | 3 | 5 | 4 | 3 | 3 |

Totals: **10 modules · 20 lessons · 20 practices · 10 checkpoints (30 items) · 10 study cards · 49 key terms · 40 cheat lines · 30 run-book steps · 28 study pointers**
