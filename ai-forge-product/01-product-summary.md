# AI Forge — Report 01: Application Product Summary

> One-page-plus product bible for **AI Forge** — a gamified, multi-track academy for
> designing, building, deploying, and governing AI systems and agents.

---

## 1. Elevator pitch
AI Forge is a guided, gamified academy that takes a self-taught early-career developer and
produces an engineer who can **design AI systems, build single and multi-agent systems, and
deploy them the way companies do**. It works the way good growth-SaaS does: clear ordered
tracks, a shared core path, mastery-gated progression, and a portfolio of real artifacts at the end.

## 2. Who it's for
- **Primary:** self-taught early-career dev (below intern level) who codes but has no AI/agent mental model, no production deployment experience.
- **Secondary:** CS grads who skipped applied AI; career-switchers into AI application work.
- **Explicitly not for:** absolute programming beginners (assumed baseline), researchers (out of scope).

## 3. The core design loop (how a learner flows)
```
Onboard → Pick track → Learn (bite-size) → Practice (micro) → Lab (build) → Checkpoint (gate) → Project → Boss/Capstone
        └─────────────────────────────── spiral reviews / streaks / XP ───────────────────────────────┘
```
- Every track follows the same *recipe* (see Report 02) so learners learn the *meta-learning* too.
- **Guidance is built-in**: a "recommended next" spine selects the right track + module using mastery + time-budget + goal.

## 4. Tracks (initial scope) and completion times
All assume ~5–7 hrs/week. Annex: recommended default path bands a learner *through* the tracks.

| # | Track | What you can do at the end | Est. duration | Job signal |
|---|---|---|---|---|
| T1 | **AI Foundations** (short onboarding core) | Explain LLM behavior, context, evals; use an agent CLI proficiently | ~1–2 wks | enabling skill |
| T2 | **Prompt & Context Engineering** | Systematic prompts, structured output, RAG-based context, cost-steered prompting | ~3–4 wks | AI Engineer L1 |
| T3 | **LLM Application Engineering** | Ship an LLM feature: API integration, RAG pipeline, evals, guardrails, deployment | ~6 wks | AI/LLM Engineer |
| T4 | **Agentic AI Engineering** | Build single and multi-agent systems: tool loops, permissions, orchestration, MCP, production | ~8–10 wks | Agent Engineer (260% demand), LLM Engineer |
| T5 | **Machine Learning** (branch) | Train, evaluate, ship models with MLOps discipline | ~10–12 wks | ML Engineer |
| T6 | **Deep Learning** (branch, after T5) | Architect NN/DL systems, transformers-level intuition | ~8–10 wks | ML Engineer (DL) |
| T7 | **Forward-Deployed Engineer** (capstone-flavored) | Deploy+integrate AI inside a real-ish customer stack; product instincts; deployment mastery | ~8–10 wks | FDE / Applied AI |

> **Track duration policy:** durations aren't fixed weeks — they're **XP/artifact-based** (mastery).
> The week estimate is the "typical steady pace" figure shown to learners.

## 5. Graduation bar (R9)
Nobody "completes" the core path (T1–T4) without:
1. One **deployed** AI/agent system (real-or-simulated hosting, logs, monitoring) — R9.
2. A **measured eval story** (they wrote evals, ran them, showed the numbers).
3. Passing the multi-agent **capstone**.
Branches (T5/T6/T7) have their own equivalent bars (trained model / deployed pipeline / customer-facing integration).

## 6. Gamification essence (detail in Report 05)
- XP → Levels → Skill tree unlock; streak flame; badges; quest-board; checkpoint "gates" and capstone "bosses".
- Achiever + Explorer support (both motivations exist ~45%/~41% in engineering learners).
- Mastery retries are **unpenalized** (Bloom); difficulty ramps via content, not harshness.

## 7. Product principles (decision rules for the whole team)
1. **Artifacts over attendance** — the unit of progress is a shippable object, not a watched video.
2. **Deploy early, deploy often** — first deploy happens in T1, not T4.
3. **Current, not timeless** — quarterly refresh; versioned module notes ("verified against X on date").
4. **Frameworks as means, not ends** — teach mechanisms (tool loop, permission, orchestration, eval) so they survive framework churn; demonstrate on current frameworks (opencode-style agent as canonical reference, plus one orchestration framework).
5. **Governance from day one** — every build task carries cost, safety, and permission thinking (via permission model of the reference agent).
6. **Markets the whole time** — every module names the real-world role/job its skills serve.

## 8. MVP scope (phased)
- **MVP (v1):** T1→T4 as a guided spine, practice engine, checkpoint gating, badges/levels/streaks, 2 projects + 1 capstone, sprint 1 deploy; track selection screen.
- **v1.5:** T5/T6/T7 unlocked, skill tree visualization, quest-board, portfolio builder.
- **v2:** Team/guid challenges, project "boss battles" with peers, optional micro-certificates tied to portfolio.

## 9. Business model (assumptions for planning only)
- Free core T1 + T2 (top-of-funnel; matches FDE-adjacent uptalk pedagogy).
- Subscription for full tracks + graded capstone + deployment-tier labs.
- B2B/cohort licensing optional later (enterprise reskilling — exactly the 94%-skills-gap market).

## 10. Risks & mitigations (top 5)
| Risk | Mitigation |
|---|---|
| Fast-moving field (model/framework churn) | Quarterly refresh; mechanism-first teaching; lockfiles per module |
| Churn in early modules (the "understand" dip) | First-class onboarding, deploy-in-T1, streak-save, compressed lessons |
| LLM-judged assessments can be gamed | Multiple judges, output sampling, human-checked capstones, deterministic autograder where possible |
| Scope creep (7 tracks is a lot) | Teach once via shared "core spine"; tracks reuse the same recipe + artifacts |
| Fraudulent portfolio (AI-generated projects) | Viva-style final: capstone requires live demo + 30-min defense rubric |

## 11. What success looks like in 12 months
1,000 activated learners, ≥25% track completion, 4+ portfolio artifacts each, a visible
"AI Forge graduate" signal employers recognize, and case studies of learners landing
AI Engineer / Agent Engineer / FDE-adjacent roles.