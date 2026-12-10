# AI Forge — Report 02: Curriculum Track Framework (structure, order, balance)

> This report is the backbone everything else hangs from: how tracks relate, in what order they
> unlock, and the shared recipe that keeps the curriculum balanced and learnable for a
> self-taught early-career developer.

---

## 1. A treasure map, not a syllabus zoo
Seven tracks (Report 01) sound like a lot. The unification trick: **all tracks share one core
spine**, and every track shares **one track recipe**. Learners only ever learn *one system of
learning*; breadth comes from the same structure repeated with different content.

## 2. The prerequisite graph (developed to teach in-order)

```
                    ┌────────────────────────────┐
                    │   T1  AI FOUNDATIONS (spine)│  no prereq
                    └────────────┬───────────────┘
              ┌──────────────────┴──────────────────┐
              ▼                                     ▼
    ┌───────────────────┐                  ┌───────────────────┐
    │ T2 prompt/context │                  │ (parallel lab)    │
    └─────────┬─────────┘                  │ foundational      │
              │                            │ tooling labs      │
              ▼                            └───────────────────┘
    ┌───────────────────┐
    │ T3 LLM apps       │◄───── optional "human-side"/business lab (FDE lite)
    └─────────┬─────────┘
              ▼
    ┌───────────────────┐      ┌───────────────────┐
    │ T4 Agentic AI     │────► │ T7 FDE            │  (T4 is prerequisite; FDE adds
    └─────────┬─────────┘      └───────────────────┘   deployment+customer skills)
              │
              ├─────────────────────────────────────────────┐
              ▼                                             ▼
    ┌───────────────────┐                        ┌───────────────────┐
    │ (optional math     │                        │ T5 ML             │────► T6 DL
    │  bridge)          │◄──── T4 graduate       │ (uses T1-T4? only │
    └───────────────────┘      wishing depth     │  lightly)         │
                                                  └───────────────────┘
```

**Rule of unlocking:**
- T2 unlocks after T1.
- T3 unlocks after T2.
- T4 unlocks after T3.
- T7 unlocks after T4 **or** T5 (FDE needs real deploy capacity).
- T5 unlocks after T4 *OR* directly after a one-off "model-side bridge" (they need LLM fluency +
  basic Python; math-bridge is optional and can be taken concurrently).
- T6 after T5. T5→T6 shares learned patterns (recipe reuse).

**Why this order is "easy to learn" (learning-trajectory evidence):**
- Works from the *highest-leverage, lowest-barrier* skill (watching an LLM behave) to the
  highest-autonomy skill (deploying governed agents). This matches Andrew Ng's 2026 skills map
  (build+deploy apps → SWE fundamentals → use coding agents → shape the build) and matches
  mastery-learning's demand that complex skills are decomposed into mastered sub-units.
- The persona never hits "sudden math wall" — T2/T3/T4 are conceptual + tooling driven.

## 3. The universal track recipe (exact same skeleton every track uses)

Every track is `PHASE → MODULE → LESSON` with fixed element types and fixed proportions.

```
TRACK (10 modules apiece is the norm; shorter tracks shrink to 6-8)
├─ Phase A  "Understand"     modules 1-2  → conceptual, worked examples, LOW barrier questions
├─ Phase B  "Configure / Extend"  modules 3-4 → guided labs on existing systems (the "rope climb")
├─ Phase C  "Build"          modules 5-7  → design + build labs, one mid-track project
├─ Phase D  "Orchestrate / Deploy"  modules 8-9 → multi-part system, deployment, evals
└─ Phase E  "Capstone"       module 10    → boss battle, portfolio artifact
```

Proportions (per module, roughly):
| Element | Share | Purpose |
|---|---|---|
| Concept lessons (micro, 5-8 min) | 25% | mental model, worked examples |
| Practices (auto-checked micro-exercises) | 30% | spaced repetition, low-stakes reps |
| Labs (build something inspectable) | 30% | schema + hands-on |
| Checkpoint (gate) | 10% | mastery gate, mix of mcq + mini-application |
| Reflection + portfolio note | 5% | "what a hiring manager will ask" |

Projects/capstones sit **at the end of phases**, not inside modules.

## 4. Balanced curriculum across FOUR axes

### Axis 1 — Skill/domain balance (what a future employer actually measures)
Every track deliberately mixes, rather than being mono-technical:

| Dimension | Example in T4 (Agentic AI) | Weight goal in a track |
|---|---|---|
| **Concept (why)** | "why permission gates stop prompt-injection damage" | 25% |
| **Hands-on (how)** | "add a tool to the reference agent, run it under ask/allow/deny" | 40% |
| **Tool fluency (where)** | "SDK/OpenAPI-spec reading, framework API flow" | 15% |
| **Engineering judgment (tradeoff)** | "cost/latency vs. autonomy; compact vs. retain context" | 15% |
| **Futures/durable skills** | "what changes to agent protocols mean for your design" | 5% |

### Axis 2 — Bloom's taxonomy ramps within a module and across a phase
`Remember → Understand → Apply → Analyze → Evaluate → Create` must **all** appear by the time a
track reaches its capstone. A module should never be all-recognition (trivia) nor
all-construction without base. Recipe enforces this via the practice→lab→checkpoint mix.

### Axis 3 — Knowledge types ("know-what/know-why/know-how/know-who")
- **know-what** (facts: what a tool loop is) — low-cost, high-repetition (practices that shuffle).
- **know-why** (design judgments) — case studies + "refactor this decision" labs.
- **know-how** (procedural) — one-click replicable labs with progressively removed scaffolds.
- **know-who** (community/field practice) — "field notes" tags: where this skill shows up in
  real teams (FDE notebooks, protocol working groups). Keeps the "future demand" thread alive.

### Axis 4 — Level of the real world (abstraction ladder)
Each track moves learners from **isolated skill** → **component of a working app** → **a deployed,
governed system for an imagined customer**. This is the anti-tutorial-ecosystem guardrail: the
standalone skill (a prompt, a RAG pipeline) must be *seen embedded* in a customer outcome before
graduation.

## 5. The guidance system ("order" in a gamified app)
- **Spine ("Recommended Path")**: T1→T2→T3→T4→(either T5 or T7). Shown as a dungeon-style map.
- **Side quests**: math bridge, tooling labs, "ask a hiring manager" card decks — visible,
  optional, don't block the spine.
- **Smart next-action**: the app recommends the next lesson using: mastery floor (can't skip
  unfinished gates) + spacing (overdue reviews first) + goal (learner picked "agent engineer" →
  weight T4 content).
- **Time-budget honesty**: module titles are eyebrow-labeled with "X min/day for N days" so a
  learner can plan. Duration parity: the spine is roughly 22–26 weeks at steady pace; each
  branch ~8–12 weeks.

## 6. Anti-churn / pacing rules
1. **No more than 20% of a module is passive** (video/reading). The rest requires output.
2. **Every lesson ends in a 1-line artifact** ("today I built X and it did Y") — cheap but keeps
   the making-habit.
3. **Streak-save forgiveness** exists specifically around checkpoint zones (where drop-off peaks).
4. **Density guards**: a module >4 lessons auto-splits (working-memory ceiling for adults).
5. **Recency filters**: content annotated "verified <date>" keeps the "latest update" promise and
   avoids teaching a dead API.

## 7. What "complete" means (per-track graduation bars)
| Track | Completion bar |
|---|---|
| T1 | Can demo: explain LLM unpredictability, run an agent CLI, read an event stream |
| T2 | Prompt portfolio: 10 gold prompts + 3 structured-output recipes + eval notecard |
| T3 | Deployed LLM feature w/ RAG + guardrails + eval scores (artifact) |
| T4 | Multi-agent system, deployed, with permission model + cost trace + eval suite (capstone artifact) |
| T5 | Trained+served model with eval + MLOps notebook (artifact) |
| T6 | DL project: architecture, training curves, deployment sketch (artifact) |
| T7 | End-to-end deployment inside an imagined customer stack + 10-min "field report" (artifact) |

## 8. Shared anti-silo techniques (things that appear in EVERY track)
- **The "eval habit"** starts in T1 (even a joke model gets a numeric check).
- **The "permission/safety reflex"** is taught once in T2 and required in every later lab.
- **The "cost dial"** is introduced in T3 and enforced in every build-check: "how much did this
  run cost; what would it cost for 10,000 users".
- **The "current-update" footer** is on all practice cards so nothing silently rots.

## 9. How tracks co-buy content (efficiency = balance achieved at scale)
- T2's structured-output module is *pre-requisite-shaped* for T4's tool-calls module — T4 links it, doesn't re-teach (TL;DR nodes marked).
- FDE (T7) reuses T4's deployment module with a "customer glasses" overlay instead of a new
  deployment curriculum.
- DL (T6) *links* to the LLM-eng (T3) transformer intuition content.
This keeps the budget for new material focused on genuinely new concepts (orchestration depth,
deployment gov, customer work).

## 10. Open questions for the roadmap (flagged, not blocking)
1. Do we standardize the "reference agent" as the teaching vehicle in T4 (one canonical open
   agent, e.g., an opencode-style agent) vs. framework-first? → Mechanism-first preferred;
   recommend a decision by sprint 2.
2. Do FDE and ML branches share the same final certificate? → Recommend a shared "Core AI
   Engineer" cert + branch certs.
3. Track-length parity: T5/T6 currently 1.5× the core duration — acceptable as "branch = deeper
   floor", or we compress to keep equal "game length"? → Decide with pacing A/B.