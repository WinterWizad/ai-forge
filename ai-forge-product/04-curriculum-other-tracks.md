# AI Forge — Report 04: Curriculum — All Other Tracks (T1–T3, T5–T7)

> Same recipe as T4 (Report 03) applied across the rest of the academy. This report gives the
> terminal objectives, module map, and project/capstone for each track. The *balanced* element
> mix (concept/hands-on/tools/judgment/durable) is identical everywhere per Report 02 §4.

---

## T1 — AI Foundations (onboarding spine, ~1–2 weeks)

### Terminal objectives
1. Explain why AI app output is **unpredictable** and what "steering, measuring, governing"
   means in practice.
2. Use an agent CLI/IDE confidently: start a session, run a prompt, read the event/message
   stream, revert a change.
3. Read a conversation/session structure (messages, parts, tool calls) — the "mental model"
   that later tracks build on.

### Module map (6 modules, abbreviated)
| # | Module | Core outcome |
|---|---|---|
| m1 | What an LLM is (mental, not math) | Predictable-tool vs. probabilistic-model |
| m2 | The agent CLI + session anatomy | sessions, messages, parts, events |
| m3 | Context: the living memory of a session | budget, window, "why it forgets" |
| m4 | Evals 101 (first numeric habit) | a joke model gets a checker score |
| m5 | Permissions & the worktree | why agents are gated; ask/allow/deny |
| m6 | First deploy (hello-world agent endpoint) | deployed artifact on day ~10 |

**Project (artifact #0):** "My first agent walkthrough" — a 3-min Loom-style trace narration +
the deployed endpoint. Nothing heroic; it destroys the biggest dropout barrier (that you can't).

---

## T2 — Prompt & Context Engineering (~3–4 weeks)

### Terminal objectives
1. Engineer system prompts, few-shot examples, and structured-output (JSON-schema) recipes that
   parse reliably downstream.
2. Diagnose "is it the prompt, the model, or the data?" (the #1 applied skill).
3. Design retrieval-augmented (RAG) context: chunking, embedding search, hybrid + rerank.
4. Steer for cost/latency (token budgets, model choice, prompt compression).

### Module map
| # | Module | Core outcome |
|---|---|---|
| m1 | Systematic prompting | system prompt, roles, goals, constraints |
| m2 | Few-shot, in-context learning, ordering effects | when examples help (and when they don't) |
| m3 | Structured output | JSON schema, function-result contracts, `json deserialize` safety |
| m4 | Diagnostics: prompt vs model vs data | failure triage playbook |
| m5 | Embeddings & semantic search | cosine, dimension choices, reranking |
| m6 | RAG pipeline anatomy | chunking strategy, hybrid retrieval, citations |
| m7 | Cost & latency engineering | token math, caching, model tiering |
| m8 | Prompt injection & guardrails (foundation) | trust boundaries; prompt filters |

**Project (artifact #1):** "Prompt portfolio" — 10 gold prompts, 3 structured-output recipes,
and an eval notecard proving each ("verified on <model> <date>"). Plus one RAG mini-app:
a private-docs assistant with a numeric retrieval-quality score.

---

## T3 — LLM Application Engineering (~6 weeks)

### Terminal objectives
1. Ship an LLM feature end-to-end: API integration, typed I/O, error handling, async.
2. Build a production-grade RAG service (chunking, retrieval, rerank, citations, guardrails).
3. Write an eval suite + regression gate; measure cost/latency per request.
4. Deploy an API (auth, rate limits, logging) and monitor quality.

### Module map (8 modules)
| # | Module | Core outcome |
|---|---|---|
| m1 | LLM APIs & SDKs | requests, streaming, retries, timeouts |
| m2 | Typed application design | pydantic-style contracts for output |
| m3 | Production RAG | retrieval chain, rerank, eval set construction |
| m4 | Eval engineering | golden sets, binary/metric evals, LLM-as-judge (with caveats) |
| m5 | Guardrails & safety | input/output filters, red lines, injection defense |
| m6 | Cost & latency in prod | budgets, caching, batching, tiering |
| m7 | Deployment (API + observability) | auth, rate caps, logs, traces |
| m8 | Model ops | versioning, A/B, rollback, incident drills |

**Project (artifact #2):** "A shipped copilot feature" — RAG assistant deployed behind an API
with auth, one eval gate in CI, and a cost notecard. Capstone = the same system hardened to a
red-team rubric from a mock "security review".

---

## T5 — Machine Learning (branch; ~10–12 weeks; math-bridge available)

### Terminal objectives
1. Run the model lifecycle: data → train → validate → serve → monitor → retrain.
2. Choose algorithms/methods for a stated business objective (not a recipe hill).
3. Engineer features/data responsibly; evaluate with the right metrics for the decision.
4. Operate models with MLOps discipline (reproducibility, versioning, drift).

### Module map (10 modules, recipe-abbreviated)
| # | Module | Core outcome |
|---|---|---|
| m1 | The ML lifecycle | problem framing, data → model → decision |
| m2 | Data & features | cleaning, leakage, splits, feature engineering |
| m3 | Supervised learning core | regression/classification, bias-variance, regularization |
| m4 | Evaluation for decisions | metrics ≠ math: precision/recall/ROC, business loss |
| m5 | Optimization & training hygiene | learning curves, overfitting, experiment tracking |
| m6 | Unsupervised & embedding space | clustering, dim reduction, similarity systems |
| m7 | Model ops (MLOps) | pipelines, versioning, monitoring, drift |
| m8 | Serving & scaling | batch vs. online, latency budgets |
| m9 | Governance & ethics | bias, fairness, explainability, compliance |
| m10 | Capstone | "from notebook to served model" |

**Project (artifact):** a trained+served model with an eval notebook and an MLOps runbook.
**Math bridge (optional, parallel):** linear algebra + stats refresher, earned as side quests, never
a blocker to the hands-on portion.

---

## T6 — Deep Learning (branch; after or parallel to T5; ~8–10 weeks)

### Terminal objectives
1. Run training/inference for NN systems (PyTorch), understand what each knob does.
2. Explain the transformer stack qualitatively (attention, embeddings, tokenization, context).
3. Apply DL to a real task (tabular/images or small LLM fine-tune) with a defensible eval.
4. Sketch scaling/budget tradeoffs (params/data/compute).

### Module map (8 modules)
| # | Module | Core outcome |
|---|---|---|
| m1 | From ML to DL | why neural nets, universal approximation intuition |
| m2 | Training in pytorch | tensors, autograd, loops, GPUs |
| m3 | Architectures core | CNNs/RNNs-as-history; moderns: transformers |
| m4 | The transformer, qualitatively | attention, embeddings, tokens, contextual |
| m5 | LLM internals for engineers | tokenizers, KV cache, context budget, sampling |
| m6 | Fine-tuning | LoRA, data curation, instruct-tuning vs. RLHF-lite |
| m7 | Evaluation & failure modes | hallucination, contamination, calibration |
| m8 | Capstone | small-fine-tune or custom NN + eval + deploy sketch |

**Project (artifact):** a DL deliverable (fine-tuned model or custom NN) with training curves and
a deployment sketch. Links (not re-teach) T3's transformer-intuition and T5's MLOps modules.

---

## T7 — Forward-Deployed Engineer (branch; after T4 or T5; ~8–10 weeks)

### Terminal objectives
1. Do customer-to-capability translation: turn an ambiguous business ask into a bounded AI build.
2. Deploy+integrate inside an "*imagined customer stack*": their APIs, auth, data formats,
   compliance constraints (not a greenfield demo).
3. Run delivery with judgment: scoping, risk, time-capped iterations, escalation.
4. Produce a "field report": what shipped, what's brittle, what to do next — for a non-technical reader.

### Module map (10 modules)
| # | Module | Core outcome |
|---|---|---|
| m1 | The FDE mindset | one customer across many capabilities; trust > model |
| m2 | Requirements-to-capability | framing, user stories, "what does 'done' mean" |
| m3 | Customer-stack integration | their API, auth, legacy formats, middleware pain |
| m4 | Data plumbing | SQL/data pipelines, ingestion, lineage for AI |
| m5 | Deployment in messy environments | env isolation, config, secrets, containers |
| m6 | The AI layer inside the stack | reuse T3/T4 assets under new constraints |
| m7 | Evals as the trust mechanism | demo the quality *inside their data* |
| m8 | Governance & compliance | tenant isolation, retention, SLOs, audits |
| m9 | Communication & delivery | verbal demos, READMEs, field notes, blocker escalation |
| m10 | Capstone | end-to-end deployment + 10-min field report |

**Project (artifact):** end-to-end deployment inside an imagined customer (personas, data *set
kit*, SLOs provided by shared kit per Report 03 §8 decision). Skills rehearsed here: translation,
integration, judgment, communication — the human half of AI engineering that models alone can't supply.

---

## Cross-track summary table
| Track | Duration | Prereq | Project/artifact | Target role before/at |
|---|---|---|---|---|
| T1 Foundations | 1–2 wk | none | walkthrough + first endpoint | activating skill |
| T2 Prompt/Context | 3–4 wk | T1 | prompt portfolio + RAG mini | AI Eng L1 |
| T3 LLM Apps | 6 wk | T2 | shipped copilot feature + evals | AI/LLM Eng |
| T4 Agentic AI | 8–10 wk | T3 | two agents + multi-agent capstone | Agent Eng |
| T5 ML | 10–12 wk | T4* | trained/served model + runbook | ML Eng |
| T6 DL | 8–10 wk | T5 (or links) | fine-tune/NN + eval | ML Eng (DL) |
| T7 FDE | 8–10 wk | T4 or T5 | customer-stack deploy + field report | FDE |

Balance guarantee: every row uses identical recipe percentages (Report 02 §3) — so a learner who
"knows the system" can move tracks without relearning the learning method.