import type { AcademyProject, CapstoneKit } from "@/types";

/**
 * M6 — Project ladder P0–P7 (Report 06 §4) + capstone kits (FR-052/053).
 *
 * Every track owns exactly one CAPSTONE project (bound to a versioned
 * `CapstoneKit`); mid-track projects sit between module gates. A project
 * unlocks only when every module in `prereqModuleIds` has its checkpoint
 * passed (plus any named `prereqProjectIds`). Submission is a checklist +
 * pasted artifact + self-rubric; passing bar = overall >= 3.0 AND no
 * criterion < 2.0 (FR-052). Every submission auto-appends a provenance
 * footer (kit/model/date, FR-052) and each kit rotates quarterly (FR-053).
 */
export const PROJECTS: AcademyProject[] = [
  {
    id: "P0",
    stage: "capstone",
    trackId: "T1",
    title: "Hello-world agent endpoint + trace narration",
    demoSkill: "loops/context; ships in days",
    brief:
      "Wire a minimal tool-loop endpoint (ask -> tool -> answer) and narrate one real trace end to end: what the model was asked, which tool it chose, and what changed in context.",
    submissionPrompt:
      "Paste the endpoint code (or a link-equivalent excerpt) plus your trace narration: the exact transcript and your one-paragraph walkthrough of loops/context.",
    checklist: [
      "Endpoint starts local and answers a tool-gated ask",
      "Trace shown as an actual conversation, not a paraphrase",
      "Context window mechanics pointed out in the trace",
      "One choice you made and one you would revisit",
    ],
    rubric: [
      { id: "loop", criterion: "Tool loop + context handling", weight: 0.3, pass: "ask->tool->answer wired, context drift acknowledged", excellent: "loop is minimal, ctx trimmed, ask interrupted cleanly" },
      { id: "trace", criterion: "Trace narration quality", weight: 0.3, pass: "transcript present, walkthrough is line-by-line", excellent: "narration names each context/loop decision with tradeoffs" },
      { id: "judgment", criterion: "Tradeoff reflection", weight: 0.2, pass: "one choice + one revisit named", excellent: "revisit is grounded in the real trace with a fix" },
      { id: "ship", criterion: "Ships and runs", weight: 0.2, pass: "runs locally with a reproducible command", excellent: "runs headlessly, degrades on missing tool gracefully" },
    ],
    prereqModuleIds: ["t1-m5"],
    capstoneKitId: "kit:t1-2026Q3",
  },
  {
    id: "P1",
    stage: "mid",
    trackId: "T2",
    title: "Prompt portfolio (10 prompts, 3 structured recipes)",
    demoSkill: "systematic prompting + evals",
    brief:
      "Assemble ten production-shaped prompts (system + few-shot + structured-output) across three recipe families, each with a small eval: pass cases, fail cases, and a regression note.",
    submissionPrompt:
      "Paste the portfolio (10 prompts grouped into 3 recipes) with per-recipe evals: the scoring rule and the pass/fail split you observed.",
    checklist: [
      "10 prompts across 3 distinct recipe families",
      "Every prompt has explicit structured output shape",
      "Each recipe carries an eval with >= 3 cases",
      "System/few-shot/guard separation is visible",
    ],
    rubric: [
      { id: "breadth", criterion: "Portfolio breadth", weight: 0.3, pass: "10 prompts, 3 families present", excellent: "families are distinct recipes, not relabels" },
      { id: "structure", criterion: "Structured output discipline", weight: 0.3, pass: "output shapes declared per prompt", excellent: "schemas are minimal and mock-validated" },
      { id: "eval", criterion: "Evals + regression story", weight: 0.25, pass: "rule stated, cases split", excellent: "fail cases explain why and how to regress" },
      { id: "care", criterion: "Steer, measure, govern", weight: 0.15, pass: "governance token present", excellent: "prompt versioning + drift noted" },
    ],
    prereqModuleIds: ["t2-m3"],
  },
  {
    id: "P1b",
    stage: "capstone",
    trackId: "T2",
    title: "Private-docs RAG mini",
    demoSkill: "RAG, embeddings, eval",
    brief:
      "Build a retrieval-augmented answerer over a small private doc set: chunk, embed, retrieve, and answer with a retrieval score you can defend.",
    submissionPrompt:
      "Paste the retrieval pipeline (chunking + embed + top-k + answer) and the eval: how you scored retrieval quality on your held-out queries.",
    checklist: [
      "Chunking + embedding + retrieval wired end to end",
      "Retrieval score computed and reported",
      "Eval set has knowledge and unanswerable queries",
      "One source/context tradeoff explicitly noted",
    ],
    rubric: [
      { id: "pipeline", criterion: "RAG pipeline completeness", weight: 0.3, pass: "chunk->embed->retrieve->answer all present", excellent: "parameters chosen with evidence" },
      { id: "eval", criterion: "Retrieval eval rigor", weight: 0.3, pass: "score computed on >= 5 queries", excellent: "unanswerable handled, failure analyzed" },
      { id: "source", criterion: "Source/context judgment", weight: 0.25, pass: "context limit decision stated", excellent: "tradeoffs measured, not guessed" },
      { id: "honesty", criterion: "Governance line", weight: 0.15, pass: "permission/source constraints stated", excellent: "PII/private-doc boundary explicit" },
    ],
    prereqModuleIds: ["t2-m7"],
    capstoneKitId: "kit:t2-2026Q3",
  },
  {
    id: "P2",
    stage: "capstone",
    trackId: "T3",
    title: "Shipped copilot feature",
    demoSkill: "app engineering + deploy",
    brief:
      "Ship a real copilot feature that calls an LLM behind an API with an eval wired into CI: unit eval gate, cost trace, and a deploy step a teammate can run.",
    submissionPrompt:
      "Paste the feature API + the CI eval job + the cost trace, then narrate how an eval regression would block a merge.",
    checklist: [
      "Feature behind a real API with input validation",
      "Eval suite wired into CI (merge-blocking)",
      "Cost/per-call trace recorded",
      "Runbook present: how to run, eval, and deploy",
    ],
    rubric: [
      { id: "feature", criterion: "Feature ships and is testable", weight: 0.25, pass: "API runs, validated inputs", excellent: "feature is the thin part; eval owns quality" },
      { id: "ci", criterion: "Eval-in-CI gate", weight: 0.3, pass: "eval job runs on push", excellent: "regression fails the merge with a readable delta" },
      { id: "cost", criterion: "Cost & governance trace", weight: 0.25, pass: "cost per call recorded", excellent: "budget guard + alert plan present" },
      { id: "runbook", criterion: "Operability", weight: 0.2, pass: "commands documented", excellent: "rollback + quota handling included" },
    ],
    prereqModuleIds: ["t3-m7"],
    capstoneKitId: "kit:t3-2026Q3",
  },
  {
    id: "P3",
    stage: "mid",
    trackId: "T4",
    title: "Personal ops agent (5 tools, permission matrix, cost trace)",
    demoSkill: "single-agent engineering",
    brief:
      "Build one agent with five tools, a least-privilege permission matrix, and a cost trace that the grader can replay.",
    submissionPrompt:
      "Paste the agent loop, the tool permission matrix, and the replayed cost trace showing ask/allow/deny decisions.",
    checklist: [
      "Exactly 5 tools, each with a permission entry",
      "Least-privilege defaults (deny unless allowed)",
      "Cost trace replays a real session",
      "One permission design choice defended",
    ],
    rubric: [
      { id: "tools", criterion: "Tool design", weight: 0.3, pass: "5 tools work and are owned", excellent: "tool contracts minimize over-delegation" },
      { id: "perm", criterion: "Permission matrix", weight: 0.3, pass: "allow/deny explicit per tool", excellent: "least privilege + validated inputs" },
      { id: "cost", criterion: "Cost trace", weight: 0.25, pass: "session trace present", excellent: "trace exposes a spent/latent token decision" },
      { id: "judgment", criterion: "Governance reflection", weight: 0.15, pass: "one choice defended", excellent: "revisit names what to change and why" },
    ],
    prereqModuleIds: ["t4-m4"],
  },
  {
    id: "P4",
    stage: "capstone",
    trackId: "T4",
    title: "Multi-agent capstone (2+ agents, evals, deployed, demo)",
    demoSkill: "orchestration + governance",
    brief:
      "Orchestrate two or more roles as separate agents with handoff contracts, a numeric eval gate, cost/governance artifacts, and a deployable demo ready to defend.",
    submissionPrompt:
      "Paste the orchestrator + role separation, the eval/CI gate, the cost trace, and your defense notes against the adversary questions in the kit.",
    checklist: [
      "2+ roles with explicit handoff contracts",
      "Eval harness produces numbers, not vibes",
      "CI gate enforced on regressions",
      "Deploy step + structured logs shown",
      "Demonstration ready with a clear narrative",
    ],
    rubric: [
      { id: "arch", criterion: "Architecture & role separation", weight: 0.2, pass: "roles present but handoffs implicit", excellent: "justified roles, handoff contracts, no over-delegation" },
      { id: "tools", criterion: "Tool & permission design", weight: 0.2, pass: "tool works but permissions coarse", excellent: "least privilege, validated inputs, async-safe" },
      { id: "rel", criterion: "Reliability & error handling", weight: 0.15, pass: "basic error catch only", excellent: "verifier loop, recovery paths, retry policy" },
      { id: "eval", criterion: "Evals & CI gate", weight: 0.15, pass: "evals exist but not wired to CI", excellent: "numeric evals, regression gate in CI, cost trace" },
      { id: "deploy", criterion: "Deployment & observability", weight: 0.15, pass: "deployed locally only", excellent: "deployed, auth + rate caps, structured logs" },
      { id: "demo", criterion: "Demo & defense", weight: 0.15, pass: "demo works, weak defense", excellent: "clear narrative, tradeoff recognized, questions answered" },
    ],
    prereqModuleIds: ["t4-m9"],
    prereqProjectIds: ["P3"],
    capstoneKitId: "kit:t4-2026Q3",
  },
  {
    id: "P5",
    stage: "capstone",
    trackId: "T5",
    title: "Trained/served ML model + runbook",
    demoSkill: "ML/MLOps",
    brief:
      "Train one small supervised model on a kit dataset, serve it behind a minimal endpoint, and write the runbook a colleague would need to retrain and redeploy.",
    submissionPrompt:
      "Paste the training script, the serving endpoint, the eval results, and the runbook (retrain, verify, redeploy, rollback).",
    checklist: [
      "Training script reproducible from the kit data",
      "Serving endpoint returns scored predictions",
      "Eval/held-out results reported against the kit SLO",
      "Runbook covers retrain + redeploy + rollback",
    ],
    rubric: [
      { id: "train", criterion: "Training reproducibility", weight: 0.3, pass: "script runs from kit data", excellent: "seeds/hyperparams pinned; drift guarded" },
      { id: "serve", criterion: "Serving quality", weight: 0.3, pass: "endpoint returns predictions", excellent: "versioned model, input validation, latency noted" },
      { id: "slo", criterion: "Kit SLO attainment", weight: 0.25, pass: "metric reported vs SLO", excellent: "failure analysis + next experiment named" },
      { id: "runbook", criterion: "Ops runbook", weight: 0.15, pass: "commands present", excellent: "rollback + verification steps explicit" },
    ],
    prereqModuleIds: ["t5-m9"],
    capstoneKitId: "kit:t5-2026Q3",
  },
  {
    id: "P6",
    stage: "capstone",
    trackId: "T6",
    title: "Fine-tuned model / custom NN + eval",
    demoSkill: "DL",
    brief:
      "Take the kit's base model or architecture and fine-tune/build a custom neural net at toy scale that reproduces the target training curve, then evaluate and compare.",
    submissionPrompt:
      "Paste the fine-tune/build code, the training curve vs the target, and the eval comparing your model to the baseline.",
    checklist: [
      "Fine-tune or custom architecture trains at toy scale",
      "Training curve shown against the kit target",
      "Eval compares vs baseline with numbers",
      "One hyperparameter choice experimentally justified",
    ],
    rubric: [
      { id: "arch", criterion: "Architecture/fine-tune soundness", weight: 0.3, pass: "model trains to completion", excellent: "capacity chosen with evidence, not defaults" },
      { id: "curve", criterion: "Reproduced training curve", weight: 0.3, pass: "curve is plausible vs target", excellent: "curve matched and the gap explained" },
      { id: "eval", criterion: "Baseline comparison", weight: 0.25, pass: "numbers reported", excellent: "statistical care (seeds, intervals)" },
      { id: "judgment", criterion: "Choice justification", weight: 0.15, pass: "one choice named", excellent: "choice is backed by an ablation" },
    ],
    prereqModuleIds: ["t6-m7"],
    capstoneKitId: "kit:t6-2026Q3",
  },
  {
    id: "P7",
    stage: "capstone",
    trackId: "T7",
    title: "Customer-stack deploy + field report",
    demoSkill: "FDE delivery",
    brief:
      "Deploy a client-side metric into a realistic customer stack (from the kit's setup brief), read it back from data, and write the field report the kit expects.",
    submissionPrompt:
      "Paste the deploy artifact, the metric readback, and the field report (setup notes, trip-review structure, escalation trail).",
    checklist: [
      "Metric deployed into the kit's customer stack",
      "Readback shown from real data",
      "Field report follows the kit's template",
      "Escalation trail + quality/README notes present",
    ],
    rubric: [
      { id: "deploy", criterion: "Deployment fidelity", weight: 0.3, pass: "deployed to the kit stack", excellent: "rollback + tenant isolation respected" },
      { id: "data", criterion: "Metric readback", weight: 0.3, pass: "readback shown", excellent: "readback cross-checked against two sources" },
      { id: "report", criterion: "Field report structure", weight: 0.25, pass: "template followed", excellent: "trip-review + customer context are concrete" },
      { id: "quality", criterion: "Quality + escalation", weight: 0.15, pass: "notes present", excellent: "escalation trail shows judgment" },
    ],
    prereqModuleIds: ["t7-m9"],
    capstoneKitId: "kit:t7-2026Q3",
  },
];

export const CAPSTONE_KITS: CapstoneKit[] = [
  {
    id: "kit:t1-2026Q3",
    trackId: "T1",
    version: "v2026Q3",
    rotatedOn: "2026-09-01",
    verifiedAt: "2026-09-23",
    persona: "Mock customer asking to see a minimal agent loop work before buying more",
    dataset: "Three scripted ask/tool/answer transcripts with a planted context-cut",
    slos: ["agent answers the ask", "trace identifies the cut", "runbook reproduces it locally"],
    ambition: "One working peer checkpoint: a reviewer can re-run the endpoint and name the loop cut.",
  },
  {
    id: "kit:t2-2026Q3",
    trackId: "T2",
    version: "v2026Q3",
    rotatedOn: "2026-09-01",
    verifiedAt: "2026-09-23",
    persona: "Analyst with private legal and ops notes, asks to keep sources verbatim",
    dataset: "500-token private doc set with fact-dense and deliberately unanswerable queries",
    slos: ["retrieval score >= 0.7", "unanswerable flagged not invented", "source quoted verbatim"],
    ambition: "Retrieval the learner can defend numbers for, with a privacy line drawn.",
  },
  {
    id: "kit:t3-2026Q3",
    trackId: "T3",
    version: "v2026Q3",
    rotatedOn: "2026-09-01",
    verifiedAt: "2026-09-23",
    persona: "Product team wanting one copilot feature merged behind a CI eval gate",
    dataset: "Eval corpus of 30 feature intents with aging golden answers",
    slos: ["eval gate blocks regressions", "cost per call recorded", "deploy is one command"],
    ambition: "A feature a teammate can merge safely because the eval says so.",
  },
  {
    id: "kit:t4-2026Q3",
    trackId: "T4",
    version: "v2026Q3",
    rotatedOn: "2026-09-01",
    verifiedAt: "2026-09-23",
    persona: "Synthetic customer ops team with permission-sensitive tools",
    dataset: "Ops workspace of 5 tools with a least-privilege matrix + cost-traced session",
    slos: ["asks, allows, and denies are all traced", "eval gate in CI", "demo answers adversary probes"],
    ambition: "A deployable, governed multi-agent demo worth defending in a viva.",
  },
  {
    id: "kit:t5-2026Q3",
    trackId: "T5",
    version: "v2026Q3",
    rotatedOn: "2026-09-01",
    verifiedAt: "2026-09-23",
    persona: "Small team needing one served model with a colleague-reproducible pipeline",
    dataset: "Tabular building dataset with a defined holdout and SLO threshold",
    slos: ["held-out metric meets SLO", "serving returns scores in < 1s", "runbook retrains cleanly"],
    ambition: "An MLOps loop a stranger can execute from zero.",
  },
  {
    id: "kit:t6-2026Q3",
    trackId: "T6",
    version: "v2026Q3",
    rotatedOn: "2026-09-01",
    verifiedAt: "2026-09-23",
    persona: "Researcher asking for a toy-scale reproducibility of a published curve",
    dataset: "Small image set with a published target curve and baseline numbers",
    slos: ["curve trend reproduced", "baseline compared numerically", "one ablation reported"],
    ambition: "A paper claim reproduced at a scale that fits a laptop.",
  },
  {
    id: "kit:t7-2026Q3",
    trackId: "T7",
    version: "v2026Q3",
    rotatedOn: "2026-09-01",
    verifiedAt: "2026-09-23",
    persona: "Customer site with a real data pipeline and a metric nobody can explain",
    dataset: "Customer stack setup brief + a data source where the metric is ambiguous",
    slos: ["metric deployed", "readback cross-checked", "field report follows template"],
    ambition: "A metric deployed and read back, with a report a PM trusts.",
  },
];

export const KIT_ROTATION_NOTICE =
  "Capstone kits rotate quarterly — your submission is stamped with the kit version so quality stays comparable and fair.";