# AI Forge — Report 00: Market Research & Curriculum Requirements

> Product Manager brief — the evidence base that drives every curriculum decision.
> Working title: **AI Forge** (gamified AI-systems engineering academy). Prompts throughout assume
> a self-taught early-career developer (slightly below intern level) who already codes.

---

## 1. What the market is telling us (2026)

### 1.1 Demand signals
| Signal | Data point | Source |
|---|---|---|
| Agentic AI engineers | Demand up **~260%** YoY (2026 vs 2025) — the sharpest rise of any tracked role | CIEL HR workforce analysis (2026) |
| Agentic AI job postings | Up **280%** YoY, ~90,000 US listings; +986% 2023→2024 | Stanford AI Index 2026 (via jobsbyculture) |
| Forward-Deployed Engineers | FDE listings **surged 800%+ in 2025**; "the role that didn't exist three years ago" | Stanford AI Index 2026 |
| LLM engineers | Demand up **+86.5%** YoY | CIEL HR analysis (2026) |
| GenAI Solutions Architects / AI Product Owners | **+120%** each YoY | CIEL HR analysis (2026) |
| Skills gaps | **94%** of engineering leaders report agentic-AI skills gaps; ~1/3 lack talent in 40–60% of roles | Interview Kickstart industry survey (2026) |
| Agentic AI market | $7.4B (2025) → ~$47B (2030); only ~1/4 of enterprises have integrated agents into operations | Market reports / industry surveys (2026) |

### 1.2 The macro shift (why this matters for curriculum shape)
- Engineers are moving **from writers to orchestrators**: "delegate, review, own." Routine reversible work goes to agents; architecture, security, product intent stay human. (Deloitte, CIO.com — 2026)
- The distinctive skill is no longer beating, it is **sustained execution across multi-step workflows**: plan, invoke tools, interpret results, iterate — i.e., **agent orchestration**.
- "The focus shifts decisively from prompt engineering to orchestration." (CIO.com, 2026)
- FDEs are hired because **AI pilots aren't reaching production**: value is in deployment, integration, autonomy/compliance fit, and customer trust. (FDE market report 2026; FDE Academy; iit.edu)

### 1.3 The authoritative skill map (Andrew Ng / DeepLearning.AI, 2026)
Based on 10,000+ job postings + expert interviews, the four most important AI-engineering skills:
1. **Building and deploying AI applications** — LLMs, context engineering, RAG, agentic workflows (the education is about *predictable* behavior from unpredictable outputs).
2. **Software engineering fundamentals** — using precise SWE language to steer agents.
3. **Using coding agents** — a good mental model of how agents work, context management, planning-vs-execution tradeoffs, closing loops with verifiers/evals.
4. **Shaping the build** — knowing what the agent can/can't do, orchestrating multiple agents, avoiding poor vibecoding tradeoffs.

### 1.4 Role ladder learners are aiming at
| Role | Core job | Typical entry signals in postings |
|---|---|---|
| **AI Engineer** | Product engineer for LLM features (RAG, agents, evals) | Python (68–82%), LLM APIs, RAG, orchestration, evals, cloud |
| **LLM Engineer** | Apps/copilots/agents on top of others' pretrained models | Python, prompt design, tool calling, RAG, evals, structured output |
| **Agentic/Agent AI Engineer** | Single and multi-agent systems in production | Tool use, planning/reasoning/memory, orchestration, MCP, eval |
| **ML Engineer** | Train/productionize models (reliability engineer for models) | ML, PyTorch, MLOps, training pipelines |
| **Forward-Deployed Engineer** | Embedded with customers to deploy+integrate AI in their stack | Python, LLMs, AI agents, cloud, SQL, data pipelines, auth, integration, customer-facing |

Key insight we bake into the curriculum: **~67% skill overlap** between AI Engineer and ML Engineer (InterviewStack 2026), and FDE postings emphasize **Python, LLMs, AI agents, cloud, SQL, data pipelines, REST/APIs, Docker** above all else. The "one capability across many customers" (SWE) vs. "one customer across many capabilities" (FDE) distinction shapes our capstone design.

### 1.5 What this means for "order you can learn in"
Learners should **not** be asked for postgraduate math up front. The fastest-paid path is:
1. Understand models (LLM mental model, prompting, context) — lowest barrier.
2. Build LLM applications (RAG, evals, APIs) — first marketable skills.
3. Make them autonomous (agents, tool use, orchestration) — the 260%-growth skillset.
4. Deploy and govern (prod, evals, monitoring) — what makes it "real".
5. Optionally deepen toward ML/DL (training) or FDE (customer delivery) — specialization.

Curricular implication: **pre-train model-side-from-scratch is NOT a prerequisite** for the AI-systems path; stats/math bridges are optional branches, not gates.

---

## 2. Target learner (the assumptions we design against)

### Persona: "Aarav" — the self-taught early-career builder
- 20–24, has written real code (web scripts, small projects), uses GitHub, knows git basics, has used ChatGPT/Copilot **daily** but has **no mental model** of how agents/sessions/tools actually work.
- Has **never deployed anything production-worthy**; is intimidated by the gap between "tutorial apps" and "AI systems companies ship."
- Time budget: **~5–7 hours/week**, evening/night + weekends. Likes games; responds to levels, streaks, badges.
- Career goal: land an **AI Engineer / Agent Engineer / entry FDE** role, or build a real portfolio that proves it.

### What we assume they already know (so we do NOT teach it)
- Basic programming (a language, functions, data structures), shell basics, git basics, HTTP concept.
### What we must teach (because it's the actual bottleneck)
- LLM/agent mental models, system design of AI apps, tooling (agents/CLI/SDK), evals, deployment, governance, and "futures thinking" — the parts that are rare on the market.

---

## 3. The product's job (one sentence)
> **AI Forge turns a self-taught developer into someone who can design, build, deploy, and govern AI systems and agents that companies will actually use — guided in order, proven by projects.**

### Product goals (G1–G6)
- **G1.** Guided, staged curriculum (understand → configure → extend → build → orchestrate → deploy).
- **G2.** Multiple tracks (Prompt, LLM Apps, Agentic AI, ML, DL, FDE) with **own completion times** and inter-track prerequisites.
- **G3.** Gamified, mastery-gated progression (levels, quests, checkpoints, capstone "boss battles").
- **G4.** Every module ends in a skill artifact (lab article, project, deployed app) that becomes a portfolio.
- **G5.** Current with 2026 reality — curriculum refresh cycle, "latest update" maintained (named models, frameworks, protocols).
- **G6.** Practice over theory and **markets the whole time** — each track maps explicitly to a job family.

### Non-goals (so scope stays sane)
- Not a beginner programming bootcamp (assumes our persona above).
- Not a research degree; we teach applied engineering mastery, with optional math bridges.
- Not a certification mill; credential only if the project portfolio is real.

---

## 4. Hard curriculum requirements (contract for all later reports)

| # | Requirement | Traceable to |
|---|---|---|
| R1 | **Staged progression** understand → configure → extend → build → orchestrate → deploy | User decision + Ng skills map |
| R2 | **Multiple tracks**, each with own duration, in an easy-to-learn order; shared core path first | User decision |
| R3 | **Mastery gating**: can't advance without passing checkpoint (retry allowed, unscored attempts) | Bloom Learning-for-Mastery |
| R4 | **Practice model**: micro-practices + labs + checkpoints + 1–2 projects/track + capstone | User decision |
| R5 | **Gamified**: XP, levels, streaks, badges, boss-boss capstones, skill tree visualization | Gamification pedagogy |
| R6 | **Portfolio artifacts**: every completed project is a shippable, demoable object | FDE/GSDC roadmap evidence |
| R7 | **Current-content policy**: shared across tracks + you can teach from open-source agents (opencode-style) | "latest update" requirement |
| R8 | **Job mapping**: each track names target roles, with "what interviewers will ask" checkpoints | Market data (Sec 1) |
| R9 | **Deploy-and-govern graduation bar**: nobody "completes" the core path without deploying + evals | Deloitte/CIO governance findings |
| R10 | **Self-taught friendly**: math/stats bridges optional, LLM-first; terminal/tooling skills taught | Persona research |

---

## 5. Success metrics (north-star & guardrails)

**North star:** *Completed, deployable project artifacts per graduate across ≥2 tracks.*
(Proxy for "can build AI systems companies will use".)

| Metric | Target (12 mo post-launch) |
|---|---|
| Track completion rate (≥1 track) | ≥25% of activated learners |
| Capstone pass rate | ≥60% (mastery-retry design) |
| Weekly active practice (practices+lab runs) | ≥3 sessions/wk for active cohort |
| Days to first deployed artifact | Target ≤21 days from start |
| Portfolio artifacts created/learner | ≥4 (calibrated by track) |
| EOF survey: "can explain how an agent introspects/decides" | ≥85% agree |

Guardrails (watch metrics): unexplained churn in the "understand" phase (module 1–2 = biggest drop risk); checkpoint bail-out rate; streak-save usage.

---

## 6. Content sourcing & refresh strategy
- **Core anchors**: open-design system you can inspect live — opencode-style agent (sessions, messages/parts, tools, permissions, event bus), plus model-provider docs, SDK/OpenAPI specs, protocol docs (MCP/ACP), framework docs.
- **Refresh cadence**: quarterly "current-update" pass for model/API/framework names; bi-annual pedagogy review.
- **Versioning**: mark every module with "verified against <provider/framework version> on <date>", like a lockfile.