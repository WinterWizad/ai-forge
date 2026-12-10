# T1 — AI Foundations · Content Audit

> Source of truth: `src/content/tracks/t1.ts` (generated audit — readable view)
> contentVersion: **2026.09.5** · verifiedAt: **2026-09-22**
> Validation: `npm run validate:content` → **pass** · tests 113/113 · build ✓ · E2E ✓

Track summary: **AI Foundations** (phase `core`, 3 weeks, no prereqs)
- Graduation bar: *demo an agent CLI without hand-holding*
- Job signal: *Foundations for any further track*
- Modules: `t1-m1` … `t1-m6` (6 modules · 12 lessons · all lessons are 5-move runs: HOOK → MECHANISM → SEE IT → DO IT → VERIFY)

---

## Module t1-m1 — What an LLM is (mental, not math)

- Phase A · ~10 min/session · 3 sessions/week
- Outcome: *Explain why model output is unpredictable and what steering, measuring and governing mean in practice.*
- Artifact prompt: One line: the loop an agent runs to answer a user — read, act, verify, repeat.

### Lessons

**L1 — A probabilistic engine, not a lookup table** (5 min)
- Artifact prompt: Write one line distinguishing a lookup table from a probabilistic engine.
- **HOOK** (callout · note) — Same prompt, two different 'correct' answers: either the tool is broken or you are building on a probabilistic engine. It is the second one, and it changes everything downstream.
- **MECHANISM** (text) — A cheatsheet returns the same byte for the same key, every time. A language model samples from a distribution over tokens — the same prompt can produce different, still-plausible answers. That difference is the whole profession: you are building on top of something that can be wrong in a surprising way.
- **SEE IT** (diagram · `lookup-vs-sample.svg`) — Lookup is deterministic; LLMs sample from a distribution.
- **DO IT** (code · pseudo) — `temperature = 0.0` (greedy) vs `temperature = 1.0` (samples). Temperature is a dial on how wide the model samples.
- **VERIFY** (callout · tip) — Treat every model output as unverified by default. Verification — not belief — is the core habit of an AI engineer.

**L2 — Steering, measuring, governing** (5 min)
- Artifact prompt: Name the three levers an AI engineer has over a model, in one line each.
- **HOOK** (callout · note) — You cannot make an LLM deterministic. But you can hold unpredictability in a box with three levers — that box is the actual job.
- **MECHANISM** (text) — Steering: prompts, schemas, tools — shape what the model attempts. Measuring: evals, golden sets, numeric checks — know how good the output is. Governing: permissions, budgets, gates — decide what the model is allowed to do under failure.
- **SEE IT** (diagram · `three-levers.svg`) — Steer, measure, govern: the three levers on an unpredictable engine.
- **DO IT** (example) — The three levers on one tiny bot: “reply in valid JSON” / a checker scoring 20 canned replies / “never call a tool without approval”.
- **VERIFY** (callout · currentness) — In 2026 every serious build tracks these as concrete artifacts — a prompt file, an eval suite, a permission table — not vibes.

### Practice
- **P1** (mcq · bloom 2) — Same input, two different valid outputs → *Sampling from a distribution* ✓
- **P2** (mcq · bloom 2) — Which lever does a “never call a tool without approval” rule pull? → *Governing* ✓

### Checkpoint — m1 gate: the engine
- passBar `0.75` · seedPool `[11, 23, 47, 59]`
- I1 (mcq) — A temperature of 0.0 most closely means → *Greedy, most-likely-token decoding*
- I2 (mcq) — Why is 'verify output by defaults' the correct engineer attitude? → *Probabilistic output needs a check before trust*
- I3 (mcq) — Order these into the standard agent loop → *read → act → verify → repeat*
- **Application brief**: “Paste one line that names the three levers an AI engineer pulls, in CAPS, in any order: STEER MEASURE GUARD.”
- **Verifier** (regexes): `STEER` · `MEASURE` · `GUARD` (1 pt each)

### Study card
- **Key terms**: sampling; temperature; steer · measure · govern
- **Cheat lines**:
  - A cheatsheet is deterministic; an LLM samples from a distribution.
  - Output is unverified by default — check before you trust.
  - You cannot fix unpredictability, but you can box it with steer/measure/govern.
  - The agent loop is read → act → verify → repeat.
- **Run book**:
  1. Replay the l1 dial demo mentally: temperature 0.0 vs 1.0 on the same prompt.
  2. Skim the OpenAI text-generation guide and write down what 'non-deterministic' means there.
  3. Write your own one-line agent loop and check it against read → act → verify → repeat.
- **Pointers**:
  - OpenAI — Text generation guide → https://platform.openai.com/docs/guides/text-generation
  - OpenAI — Models & context limits → https://platform.openai.com/docs/models
  - OpenCode — docs → https://opencode.ai

### Field notes
- Teams treat every model output as unverified; verification is a habit, not a step. *(agent team, 2026)*
- Temperature is the first dial engineers touch and the last one they leave alone. *(LLM apps team, 2026)*

---

## Module t1-m2 — The agent CLI + session anatomy

- Phase A · ~12 min/session · 3 sessions/week
- Outcome: *Start an agent session, run a prompt, read the message/part/event stream, and revert a change.*
- Artifact prompt: The four things a session record contains and why each exists.

### Lessons

**L1 — Sessions, messages, parts, events** (6 min)
- Artifact prompt: Write one line that distinguishes a message from a part from an event.
- **HOOK** (callout · note) — The agent's final summary said 'done, clean'. The event stream shows it wrote two files, called the network, and errored once. Which one do you trust?
- **MECHANISM** (text) — A session is one continuous conversation. Inside it, messages carry roles (user, assistant, tool). A message has parts — text, reasoning, a tool call — and the whole thing is littered with events: started, tool-used, file-written, done. Reading this stream is how you know what the agent actually did, not what you imagine it did.
- **SEE IT** (code · bash) — An agent event stream: `tool_call: read src/parse.ts` → `tool_result: 214 lines` → `edit: src/parse.ts` → `done`.
- **DO IT** (code · bash) — Run your first prompt with the stream loud (`agent -v`), then `grep "\[event\]" session.log | tail -5` for the ground truth.
- **VERIFY** (callout · tip) — When something looks wrong, read events first. Tool results are ground truth; prose is salesmanship.

**L2 — Read the stream, revert a change** (5 min)
- Artifact prompt: The one command/action that undoes an agent's last edit — in one line.
- **HOOK** (callout · note) — One 'small' refactor yesterday touched forty files. The agent was sure it was safe. You are sure you need a way to undo all of it in seconds.
- **MECHANISM** (text) — Agents edit files, and edits can be wrong. Every serious agent CLI isolates work in a worktree or clean session so you can revert wholesale. Before trusting an agent with a repository, you learn the undo path by heart.
- **SEE IT** (example) — The 10-second undo: `git stash` (or the CLI's built-in revert) after an over-eager refactor.
- **DO IT** (code · bash) — `git diff --stat` first; `git stash`; then confirm `git diff --stat | wc -l` → 0.
- **VERIFY** (callout · currentness) — In 2026 agent CLIs ship sandboxed sessions by default — but nothing replaces knowing your own undo key.

### Practice
- **P1** (mcq · bloom 1) — Which of these is a 'message' in session anatomy? → *A turn with a role (user / assistant / tool)* ✓
- **P2** (mcq · bloom 3) — You trust an agent edited the right file. Best first check? → *Read the tool_result / event stream* ✓

### Checkpoint — m2 gate: session anatomy
- passBar `0.75` · seedPool `[13, 29, 41, 67]`
- I1 (mcq) — A session is → *One continuous conversation with its messages/events*
- I2 (mcq) — An agent overwrote two files you needed. Fastest safe recovery? → *Restore from the session worktree / revert*
- I3 (mcq) — Which stream is the source of ground truth? → *The event/tool-result stream*
- **Application brief**: “Paste three short lines, one per anatomy concept… Use the words message, part and event.”
- **Verifier** (regexes): `(?i)message` · `(?i)\bpart\b` · `(?i)\bevent\b` (1 pt each)

### Study card
- **Key terms**: session; message vs part; event; worktree / sandbox
- **Cheat lines**:
  - Summary is marketing; the event stream is evidence.
  - Ground truth comes from tool results, never from the model's summary.
  - Learn the undo path before the first agent touches real code.
  - Isolation (worktree/sandbox) makes a bad agent edit a local, revertable event.
- **Run book**:
  1. Run one prompt in an agent CLI with verbosity on.
  2. Export the session log; name the roles, parts, and events you saw.
  3. Make one edit, then revert it and confirm the diff is clean.
- **Pointers**:
  - OpenCode — docs → https://opencode.ai
  - Git — official documentation → https://git-scm.com/doc

### Field notes
- Teams paste event streams into bug reports; the stream, not the summary, resolves blame. *(platform team, 2026)*
- The revert path is rehearsed before the first agent touches real code. *(SRE, 2026)*

---

## Module t1-m3 — Context — the living memory of a session

- Phase B · ~10 min/session · 3 sessions/week
- Outcome: *Treat context as a budget: understand the window, why models forget, and how chunking/retrieval help.*
- Artifact prompt: One line: the two ways a session runs out of useful context.

### Lessons

**L1 — Budget — the window you never see** (5 min)
- Artifact prompt: Write one line naming what happens when a session exceeds its token limit.
- **HOOK** (callout · note) — Instructions given 2,000 tokens ago. An hour later the bot 'forgets' them. Not malice — the window rolled.
- **MECHANISM** (text) — Every call you make spends context. Models hold a window — tens of thousands to millions of tokens in 2026 — and early content degrades or is evicted as new content arrives. 'It forgot the instructions' is usually the window rolling, not malice. Design for a budget: keep the important instructions near the end or re-inject them per turn.
- **SEE IT** (code · pseudo) — Budget discipline: `context_budget = model.max_tokens`; assert `prompt_cost <= 0.8 * context_budget`.
- **DO IT** (code · bash) — Audit your prompt's cost: `wc -w instructions.md examples.md user.txt` (~1 token per 0.75 words); trim if above ~80% of the window.
- **VERIFY** (callout · tip) — Model cards list real context limits. Check before you design memory, not after it fails.

**L2 — Chunk, retrieve, forget deliberately** (5 min)
- Artifact prompt: One line describing deliberate forgetting in a long-running session.
- **HOOK** (callout · note) — A 40,000-line docs site. Stuff it all into every call? Slow, expensive, and it makes answers worse. There is a better move.
- **MECHANISM** (text) — The fix for a small window is not more tokens — it is selective attention. Chunk the corpus, retrieve only what this turn needs, and let the rest drop. Deliberate forgetting keeps answers fast, cheap, and current.
- **SEE IT** (example) — The support-bot trick: don't stuff 40k lines in; ship a search index, embed the top-3 hits, cite them, drop the rest.
- **DO IT** (code · bash) — `rg -l -i "price" docs/ | head -3` — grep as retrieval; a real system does the same with vectors.
- **VERIFY** (callout · currentness) — RAG in 2026 is a numbers game — you quote the chunk you retrieved, so the eval is checkable.

### Practice
- **P1** (mcq · bloom 2) — A session 'forgot' instructions given 2k tokens ago. Most likely cause → *The window rolled as new content arrived* ✓
- **P2** (mcq · bloom 3) — Best answer for a bot answering from a 40k-line docs site? → *Retrieve the top-k relevant chunks and cite them* ✓

### Checkpoint — m3 gate: context budget
- passBar `0.75` · seedPool `[17, 31, 53, 61]`
- I1 (mcq) — Reserving ~20% headroom in a context window → *Leaves room for the model's answer & tools*
- I2 (mcq) — 'Deliberate forgetting' means → *Choosing what NOT to put in context*
- I3 (mcq) — Where do you find the real context limit to design against? → *The model card*
- **Application brief**: “Paste one line naming the two ways a session runs out of useful context, in CAPS… TOKEN (window overflow) and FORGET (retrieval/memory loss).”
- **Verifier** (regexes): `TOKEN` · `FORGET` (1 pt each)

### Study card
- **Key terms**: context window; token budget; retrieval (RAG); deliberate forgetting
- **Cheat lines**:
  - Memory is a rolling window; 'forgot mid-session' = the window rolled.
  - Reserve ~20% headroom; input + output share the window.
  - Richer is not better — relevant is better.
  - Retrieve the chunk, quote it; then the eval has a ground truth.
- **Run book**:
  1. Audit one real prompt's cost with a word count vs the model's window.
  2. Trim instructions to the last-turn essentials; re-inject per turn.
  3. Build a grep-based top-3 retrieval over your own notes and write the three cited hits.
- **Pointers**:
  - OpenAI — Text generation guide → https://platform.openai.com/docs/guides/text-generation
  - OpenAI — Models & context limits → https://platform.openai.com/docs/models
  - LangChain — RAG patterns → https://python.langchain.com

### Field notes
- Teams re-inject critical instructions per turn instead of praying the window holds. *(agent infra, 2026)*
- Context spend is metered like money in production; budgets are reviewed weekly. *(platform team, 2026)*

---

## Module t1-m4 — Evals 101 — the first numeric habit

- Phase B · ~12 min/session · 3 sessions/week
- Outcome: *Turn a vibe into a number: golden sets, binary checks, and a score that ships with the artifact.*
- Artifact prompt: One line: what a golden set is and the one metric you would start with.

### Lessons

**L1 — A golden set beats a vibe** (6 min)
- Artifact prompt: One line defining a golden set with a pass/fail rule.
- **HOOK** (callout · note) — 'It feels smarter now.' A senior engineer says the same sentence as a developer, but one of them is about to ask for the number.
- **MECHANISM** (text) — An eval is a set of inputs with expected behavior plus a checker that scores the outputs. A golden set is your small, precious, hand-checked sample — often 20–100 cases. 'Feels better' is not a shipping metric; '91% on the golden set, 3 regressions' is.
- **SEE IT** (code · json) — One golden case: `{"case": "extract the date from Q3 shipped on Sept 4", "expect": {"date": "2026-09-04"}}`.
- **DO IT** (code · pseudo) — Write 5 cases, one binary rule each; score = passes / 5; re-run on every change.
- **VERIFY** (callout · tip) — Start tiny. One golden case with one binary checker beats twenty cases with zero checkers.

**L2 — Even a joke model gets a score** (5 min)
- Artifact prompt: A one-line metric definition (pass rate) and how you'd compute it.
- **HOOK** (callout · note) — A toy bot with zero production users still deserves a score. The habit, not the size, is what you are training.
- **MECHANISM** (text) — The eval habit starts on day one. A toy bot gets: 20 prompts, a pass/fail rule per prompt, and a pass rate. Then every change re-runs the same set. The moment the number moves, you have evidence instead of opinion.
- **SEE IT** (example) — Toybot pass rate: 14/20 (70%) → after a system prompt 17/20 (85%). Now you know.
- **DO IT** (code · python) — Count a 5-case score: a pass rate is a fraction and a percentage — reproducible, auditable.
- **VERIFY** (callout · currentness) — 2026 practice: golden sets + deterministic binary checks are the default; LLM judges exist but are second readers, never the sole score.

### Practice
- **P1** (mcq · bloom 1) — A golden set is → *Hand-checked input/expected pairs with a checker* ✓
- **P2** (mcq · bloom 3) — Which sentence belongs in a real eval note? → *17/20 pass on the golden set (was 70%)* ✓

### Checkpoint — m4 gate: eval habit
- passBar `0.75` · seedPool `[19, 37, 43, 71]`
- I1 (mcq) — The eval habit means → *Always have a measurable check before trusting change*
- I2 (mcq) — Tiny starter eval for a toy bot should be → *20 cases with binary pass/fail rules and a pass rate*
- I3 (mcq) — Why are deterministic checks preferred as the primary score? → *They are reproducible and auditable offline*
- **Application brief**: “Paste your toy-eval score line: the pass fraction (for example 4/5) AND the percentage (for example 80%). Name the golden set in the same line.”
- **Verifier** (regexes): `\d+/\d+` (2 pts) · `\d+%` (1 pt) · `(?i)golden` (1 pt)

### Study card
- **Key terms**: golden set; pass rate; binary check; regression
- **Cheat lines**:
  - Feels better is not a number; '91% on the golden set' is.
  - Start tiny: 5–20 cases, one binary rule each, a pass rate.
  - Re-run the SAME set on every change, or the number is fiction.
  - LLM judges are second readers, never the sole score.
- **Run book**:
  1. Write 5 golden cases with expected outputs.
  2. Apply one binary pass/fail rule to each and compute the pass rate.
  3. Change one prompt, re-run the same set, and record the delta.
- **Pointers**:
  - OpenAI — Evals (GitHub) → https://github.com/openai/evals
  - Anthropic — Evaluating AI agents → https://www.anthropic.com/engineering/evaluating-ai-agents

### Field notes
- Golden sets are guarded like code; a regression is a pull-request review event. *(eval squad, 2026)*
- A 'score went up' claim always arrives with the set and re-run command attached. *(ML eng, 2026)*

---

## Module t1-m5 — Permissions & the worktree

- Phase C · ~12 min/session · 3 sessions/week
- Outcome: *Explain why agents are gated, apply ask/allow/deny, and isolate agent work in a worktree.*
- Artifact prompt: One line: why an agent needs ask/allow/deny and not just 'yes'.

### Lessons

**L1 — Ask, allow, deny** (6 min)
- Artifact prompt: One line for each: what ask, allow, and deny protect you from.
- **HOOK** (callout · note) — An agent once 'helpfully' sent a stray credential from a log to a pastebin to debug it. You are about to learn why that should be impossible.
- **MECHANISM** (text) — An agent can act on your behalf, which means it can act against you. Permissions put a gate on actions: ask (prompt me first), allow (permitted by default), deny (blocked outright). Think of it as sudo for paragraphs — narrow, reversible, audited.
- **SEE IT** (diagram · `permission-gate.svg`) — Every action crosses a gate: ask, allow, or deny.
- **DO IT** (code · json) — Write your own table: `read<worktree>: allow`, `edit<src>: ask`, `network: deny`, `delete: deny`.
- **VERIFY** (callout · tip) — Default-deny is the only posture that scales. Every 'ask' you grant starts as a deny.

**L2 — Why agents are gated at all** (5 min)
- Artifact prompt: One line: the failure that permissions exist to contain.
- **HOOK** (callout · note) — Models can be confidently wrong: a tool call that deletes a folder, an edit that breaks the build, a network call that leaks a key. Gating is the difference between an accident and a catastrophe.
- **MECHANISM** (text) — Agents are gated because models can be confidently wrong. Gating turns 'model choice' into 'human consent' at the one action that matters. Combined with a worktree, a bad agent action is a local, revertable event — not a remote catastrophe.
- **SEE IT** (example) — The near-miss: an agent sees a stray secret and 'helpfully' sends it to a pastebin. With network=deny, nothing leaves.
- **DO IT** (code · bash) — `git worktree add ../agent-playground -b agent-demo`; when it goes wrong: `git worktree remove ../agent-playground`.
- **VERIFY** (callout · currentness) — 2026 agent frameworks ship permission prompts by default, and security reviews check the table, not the model.

### Practice
- **P1** (mcq · bloom 1) — 'ask' in ask/allow/deny means → *Prompt the human before the action* ✓
- **P2** (mcq · bloom 3) — Worst default posture for a fresh agent? → *Allow everything, log nothing* ✓

### Checkpoint — m5 gate: permission reflex
- passBar `0.75` · seedPool `[23, 43, 59, 73]`
- I1 (mcq) — A worktree gives you → *An isolated place whose damage is revertable*
- I2 (mcq) — An agent tries to POST your .env to a pastebin. Correct first defense → *network: deny in the permission table*
- I3 (mcq) — The permission reflex means every new capability starts as → *Deny, then explicitly narrow allow*
- **Application brief**: “Paste a permission table as three lines using the mode tokens in CAPS: ALLOW for a file read, ASK for an edit, DENY for an outbound network post.”
- **Verifier** (regexes): `ALLOW` · `ASK` · `DENY` (1 pt each)

### Study card
- **Key terms**: ask / allow / deny; default-deny; least privilege; worktree / sandbox
- **Cheat lines**:
  - An agent that acts may act against you — that is why gates exist.
  - Default-deny scales; default-allow fails the least safely.
  - Every 'ask' you grant starts as a deny.
  - The permission table is an ACL, not a wish.
- **Run book**:
  1. Write a permission table: file-read allow, edit ask, network deny, delete deny.
  2. Request an edit and a network action; capture the prompts/results.
  3. Isolate work in a worktree and confirm the denied action produced no side effect.
- **Pointers**:
  - Git — worktree documentation → https://git-scm.com/doc
  - MCP — Model Context Protocol → https://modelcontextprotocol.io/
  - OpenCode — docs → https://opencode.ai

### Field notes
- Security reviews read the permission table as if it were an ACL — and it is. *(appsec, 2026)*
- Teams rotate which file paths agents may edit each sprint. *(platform team, 2026)*

---

## Module t1-m6 — First deploy

- Phase C · ~15 min/session · 2 sessions/week
- Outcome: *Ship a hello-world agent endpoint, and narrate its trace: the P0 founding artifact.*
- Artifact prompt: One line describing the endpoint you shipped and one way you know it works.

### Lessons

**L1 — Hello-world agent endpoint** (6 min)
- Artifact prompt: One line: what your endpoint accepts, does, and returns.
- **HOOK** (callout · note) — Day 30 'demo day' deploys fail in public. Day-one boring deploys teach the pipeline before cleverness hides it. Choose boring on day one.
- **MECHANISM** (text) — The first deploy is deliberately boring: a single route that takes text, calls a model, returns text. Boring is the point — it forces the pipeline (build, run, deploy) once, on a real artifact, before anything clever. Add a health route and a one-line log; that is a shippable day-one endpoint.
- **SEE IT** (code · bash) — `GET /echo?q=hello → 200 {"reply": "hello!", "model": "..."}` · `GET /health → 200 {"ok": true}`.
- **DO IT** (code · bash) — `curl -s <your-public-url>/health` and `/echo?q=hi`; reachable from outside your machine is the bar.
- **VERIFY** (callout · tip) — Deploy to a real target the first day. Local-only 'deploys' teach nothing about the failure class that matters.

**L2 — Trace narration — the P0 artifact** (6 min)
- Artifact prompt: One line: what a trace narration makes you see that a passing test hides.
- **HOOK** (callout · note) — 'I can't show what my agent actually did' is the #1 dropout line at this academy. The narrated trace is the antidote.
- **MECHANISM** (text) — P0 is not 'the endpoint runs'. It is a 3-minute narration of one real trace: start a session, watch the tool loop, read the events, and explain one moment where the model almost steered wrong — and how the loop or permission caught it. This is the artifact that kills the 'I can't' dropout barrier and starts the eval habit.
- **SEE IT** (diagram · `agent-loop.svg`) — The read-act-verify loop — a trace narration makes it visible.
- **DO IT** (example) — Ninety seconds in a good narration: “…the agent read my message, called web_search, got a 429, retried with backoff, and then gated the edit on my approval…”
- **VERIFY** (callout · currentness) — Portfolio-grade artifacts in 2026 carry a provenance footer: model, kit, date, score. Your P0 starts it.

### Practice
- **P1** (mcq · bloom 2) — P0 artifact 'first deploy' is best defined as → *A deployed endpoint PLUS a narrated real trace* ✓
- **P2** (mcq · bloom 3) — Why deploy first-day rather than later? → *It surfaces the real failure class early* ✓

### Checkpoint — m6 gate: ship it
- passBar `0.75` · seedPool `[29, 47, 61, 83]`
- I1 (mcq) — A deploy is only 'done' when → *A real endpoint answers outside your machine*
- I2 (mcq) — The strongest single proof your agent loop worked → *A narrated trace with event-level evidence*
- I3 (mcq) — The founding artifact habit that later tracks build on → *Demo → measure → narrate the trace*
- **Application brief**: “Paste the two-line proof your loop worked: a 2xx HTTP status your endpoint returned (for example 200) and one line naming the endpoint or health route you called.”
- **Verifier** (regexes): `2\d\d` (2 pts) · `(?i)(health|endpoint|deploy)` (1 pt)

### Study card
- **Key terms**: P0 artifact; trace narration; health check; provenance footer
- **Cheat lines**:
  - Local compile is necessary, not sufficient — reachable elsewhere is deployed.
  - A passing test hides what a narrated trace reveals.
  - P0 = deployed endpoint + narrated trace; local runs don't count.
  - Every artifact carries a provenance footer: model, kit, date, score.
- **Run book**:
  1. Deploy a one-route echo endpoint to a reachable target.
  2. Call /health and one real input; capture the 2xx responses.
  3. Narrate one real trace for 3 minutes: events, tool loop, and one near-miss.
- **Pointers**:
  - OpenCode — docs → https://opencode.ai
  - OpenAI — Models → https://platform.openai.com/docs/models

### Field notes
- Mock demos never made it past the first all-hands; narrated traces did. *(eng mgr, 2026)*
- Every capstone at this academy traces to a day-one P0 artifact. *(curriculum, 2026)*

---

## Audit summary

| Module | Phase | Lessons | Practices | Checkpoint items | Key terms | Cheat lines | Run book | Pointers |
|---|---|---|---|---|---|---|---|---|
| t1-m1 | A | 2 | 2 | 3 | 3 | 4 | 3 | 3 |
| t1-m2 | A | 2 | 2 | 3 | 4 | 4 | 3 | 2 |
| t1-m3 | B | 2 | 2 | 3 | 4 | 4 | 3 | 3 |
| t1-m4 | B | 2 | 2 | 3 | 4 | 4 | 3 | 2 |
| t1-m5 | C | 2 | 2 | 3 | 4 | 4 | 3 | 3 |
| t1-m6 | C | 2 | 2 | 3 | 4 | 4 | 3 | 2 |

Totals: **6 modules · 12 lessons · 12 practices · 6 checkpoints (18 items) · 6 study cards · 23 key terms · 24 cheat lines · 18 run-book steps · 15 study pointers**