# AI Forge — Report 06: Practices, Labs, Projects, Capstones & Assessment

> The execution layer — every concrete exercise, project, capstone, and grading rubric that makes
> the pedagogy (Report 05) real. This is the content team's build order and the grader's manual.

---

## 1. Element inventory (the four kinds of "doing")

| Element | Cadence | Example (T4) | Automated? |
|---|---|---|---|
| **Practice** | every lesson, 3–8 min | "classify agent/not-agent; spot the loop cut" | Yes |
| **Lab** | every module, 30–90 min | "add a custom tool + permission matrix, run under ask/allow/deny" | Partially (verifier + human rubric at project level) |
| **Project** | mid-track + end-of-track | "personal ops agent" (artifact #1) | Rubric + judges |
| **Checkpoint (boss)** | every module | "read a trace → say what agent did → propose fix setting" | Mostly (MCQ + deterministic) |

## 2. Practice design rules
1. **One practice = one micro-skill**, immediately checkable.
2. **Spiral**: 25% of any practice deck is *earlier-track* content (retrieval).
3. **Interleave**: a deck mixes kinds (schema, diagnosis, deploy) rather than blocking by kind.
4. **Anti-rote**: parameters of a problem shuffle per attempt; "correct via memorization" set ≤
   20% of marks.
5. **Hint economy**: first hint free-ish (costs no token if given after ≥1 wrong attempt),
   second hint costs a review-"rewatch" (Report 05 §5).

## 3. Lab design rules
1. **Reproducible + verifiable**: every lab ships stubs + a verifier (command/script/eval set)
   that the learner runs to get feedback. Lab = a real object appears, not a quiz.
2. **Scaffolding decays**: Lab 1 in a phase ships with 80% guidance; later labs ship 40%; the
   capstone ships a 1-page brief only. (Guided-faded approach = deliberate practice.)
3. **Every lab ends with a "tradeoff line"**: the learner must note at least one choice they made
   and one they'd revisit. This cultivates *judgment*, not recipe-following.
4. **Cost/safety/governance line embedded**: the verifier *checks* the artifact contains a
   permission/eval/cost artifact (the anti-silo technique from Report 02 §8).

## 4. Project ladder (the portfolio spine of the whole academy)

| Stage | Project | Track | Demonstrable skill |
|---|---|---|---|
| P0 | Hello-world agent endpoint + trace narration | T1 | loops/context; ships in ≤days |
| P1 | Prompt portfolio (10 prompts, 3 structured recipes) | T2 | systematic prompting + evals |
| P1b | Private-docs RAG mini (retrieval score) | T2 | RAG, embeddings, eval |
| P2 | Shipped copilot feature (RAG API + eval in CI) | T3 | app engineering + deploy |
| P3 | Personal ops agent (5 tools, permission matrix, cost trace) | T4 | single-agent engineering |
| P4 | **Multi-agent capstone** (2+ agents, evals, deployed, demo) | T4 | orchestration + governance |
| P5 | Trained/served ML model + runbook | T5 | ML/MLOps |
| P6 | Fine-tuned model / custom NN + eval | T6 | DL |
| P7 | Customer-stack deploy + field report | T7 | FDE delivery |

**Portfolio rule:** artifacts accumulate; yes, P0 + P1 appear on a resume ("deployed + eval'd +
governed"), which is precisely the signal job postings ask for (Report 00 §1.4).

## 5. Capstone kits (shared, fair, repeatable) — Report 03 §8 decision
Each track's capstone is built on a **capstone kit**: personas, synthetic-but-realistic data,
SLOs, and a customer ambition brief. Kits are:
- **Shared across learners** (grading is comparable; no one can "invent" a fairer dataset).
- **Rotated quarterly** (a learner can't hand the exact artifact to a friend).
- **Versioned** ("kit v2026Q3") so capstone quality is measurable over time.

## 6. Assessment & grading architecture
### 6.1 Question/verifier types
| Type | Used for | Pass rule |
|---|---|---|
| MCQ / order / classify | practice + checkpoint | percentage threshold |
| Deterministic autograder (code, JSON schema, token caps, unit tests) | labs, structured practices | exact/expected via tests |
| LLM-as-judge (2 judges + rubric, disagreement → human) | open-ended lab/project narratives | rubric score strips/summary |
| Human-reviewed rubric | all projects + capstones | rubric scores (4-point scales) + annotation |
| Live demo/defense ("algo-roast") | T4/T7 capstone | verdict = defense quality over artifact surface |

> **v1 scope note (M6/M9, shipped):** the judge pair, human pool and live viva are vision rows —
> v1 ships the deterministic verifier + self-reported rubric bar (≥3.0, no criterion <2.0) +
> kit-pinned provenance as the trust layer, with an *optional* single-model BYOK draft reader
> (FR-006/007, labeled assistive · may be wrong, never the judge). See traceability `08` §5
> (Multi-model LLM-as-judge → Partial via BYOK; Live defense → substituted by checklist +
> self-rubric).

### 6.2 Passing bars (applied everywhere)
- Practice: best-of attempt recorded; mastery not scored until module checkpoint.
- Checkpoint (boss): **75%** to unlock next module; retries generate boss variants; no penalty.
- Project: rubric ≥ 3.0/4.0 overall, no single criterion <2.0.
- Capstone: same bar + demo passes live correctness probes.

### 6.3 Anti-cheat and integrity (the trust layer)
1. Projects have LLM-judge pairs + human rubric; capstones require live demo (viva).
2. Boss variant generation makes "memorize the answer" useless.
3. `webfetch`/copy-paste of capstone kits is rejected by timestamp/kit-version checks.
4. Audit trail: all artifacts have a provenance footer (kit, model, date verified).

## 7. Grading rubrics (concrete, reusable) — example: T4 multi-agent capstone
| Criterion | Weight | 4 (excellent) | 2 (pass) |
|---|---|---|---|
| Architecture & role separation | 20% | justified roles, handoff contracts, no over-delegation | roles present but handoffs implicit |
| Tool & permission design | 20% | least privilege, validated inputs, async-safe | tool works but permissions coarse |
| Reliability & error handling | 15% | verifier loop, recovery paths, retry policy | basic error catch only |
| Evals & CI gate | 15% | numeric evals, regression gate in CI, cost trace | evals exist but not wired to CI |
| Deployment & observability | 15% | deployed, auth + rate caps, structured logs | deployed locally only |
| Demo & defense | 15% | clear narrative, tradeoff recognized, questions answered | demo works, weak defense |

## 8. Roles: who writes and who grades
- **Content team** builds kits, lessons, labs, verifiers, boss variants.
- **Eval/proctor tier**: auto judges (2 models) + a small human grading pool for capstones
  (rubric-trained, sampled for agreement ≥80%).
- **Learner ops**: weekly digest, streak-save, support triage near checkpoints.

## 9. Launch sequencing (the "loop until fully covered" execution)
1. **Sprint 1**: T1 (6 modules) + first project P0 — proves the loop end-to-end.
2. **Sprint 2**: T2 + P1/P1b; boss-variant system; hardening LLM judges.
3. **Sprint 3**: T3 + P2; capstone kit v1; CI evals.
4. **Sprint 4**: T4 + P3/P4 — flagship; defense-viva system.
5. **Post-MVP**: T5–T7 branches; gamified skill tree + quest board; mobile review layer.

## 10. Open items handed to the team
- Lock rubric language (make every "2 vs 3" distinguishable — calibrate with a 30-essay pilot).
- Define the "field report" format rulers for FDE (one template, trip-review structure).
- Decide kit rotation cadence with content team (quarterly proposed above).
- Determine whether independent "grader pools" are needed pre-launch (agreement study)