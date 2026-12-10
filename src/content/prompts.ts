/**
 * Report 09 §3.2 — versioned prompt templates. Capability → schema + fallback
 * live next to the prompts so behavior ships versioned with content. Unknown
 * capability id ⇒ build fails (validated in `content/prompts.spec` run by
 * validate:content pipeline via unit tests here).
 */

import type {
  LlmCapability,
  Llm04Input,
  Llm04Value,
  Llm11Input,
  Llm11Value,
} from "@/lib/llm/types";

export const PROMPTS_VERSION = "2026.09.23";

const isLlm04 = (v: unknown): v is Llm04Value =>
  typeof v === "object" && v !== null &&
  typeof (v as Llm04Value).explanation === "string" &&
  (v as Llm04Value).explanation.length > 0;

const is1to4 = (n: unknown): n is 1 | 2 | 3 | 4 => n === 1 || n === 2 || n === 3 || n === 4;

const isLlm11 = (v: unknown): v is Llm11Value => {
  if (typeof v !== "object" || v === null) return false;
  const x = v as Llm11Value;
  if (!Array.isArray(x.rows) || x.rows.length === 0) return false;
  return x.rows.every(
    (r) =>
      typeof r.criterion === "string" &&
      is1to4(r.score) &&
      typeof r.quote === "string" &&
      typeof r.note === "string",
  );
};

/** LLM-04 "Explain my mistake" (NFR-REL-006: schema wrapped failure → fallback). */
export const llm04: LlmCapability<Llm04Input, Llm04Value> = {
  id: "llm-04",
  title: "Explain my mistake",
  promptId: "llm-04",
  render: ({ prompt, chosen, authoredExplanation, authoredHint }) =>
    [
      "SYSTEM You are a precise tutor inside AI Forge, a learner app.",
      "The learner just answered a practice item WRONG.",
      "Diagnose WHY that specific wrong choice is tempting — point at the exact misconception,",
      "connect it to the real rule, and give one concrete way to check it next time.",
      "Max 110 words. Cite the learner's own material only.",
      "Never restate the app's existing hint verbatim:",
      "EXISTING HINT:", authoredHint,
      "AUTHORED EXPLANATION OF THE CHOICE:", authoredExplanation,
      "",
      "PRACTICE PROMPT:", prompt,
      "LEARNER'S CHOSEN ANSWER:", chosen,
      "",
      'Respond with JSON: {"explanation": "<your diagnosis>"}',
    ].join("\n"),
  schema: { $id: "llm-04", type: "object", validate: isLlm04 },
  fallback: ({ authoredExplanation }) => ({ explanation: authoredExplanation }),
};

/** LLM-11 "Rubric feedback (draft)" — second reader only, never the judge (P3). */
export const llm11: LlmCapability<Llm11Input, Llm11Value> = {
  id: "llm-11",
  title: "Rubric draft feedback",
  promptId: "llm-11",
  render: ({ projectId, projectTitle, brief, rubric, artifact }) =>
    [
      "SYSTEM You are a strict, fair SECOND READER in AI Forge. The rubric and its bar are",
      "the authority; you only give the learner a DRAFT reading with quoted evidence. Be",
      "rigorous: if the proof is weak or missing, score low and say why.",
      "Score each criterion 1-4 (1=missing, 2=weak, 3=solid, 4=exceptional).",
      "Every quote MUST appear verbatim inside the artifact text; if a quote is missing",
      "there, leave quote as an empty string. Do not invent evidence.",
      "End with overallNote (max 60 words) naming the learner's strongest and weakest gap.",
      "",
      "PROJECT:", projectId, "-", projectTitle,
      "BRIEF:", brief,
      "RUBRIC (criterion · weight · pass · excellent):",
      ...rubric.map((r) => `- ${r.criterion} (${r.weight}) pass: ${r.pass} | great: ${r.excellent}`),
      "",
      "LEARNER ARTIFACT (their own words, verbatim):",
      artifact,
      "",
      'Respond with JSON: {"rows":[{"criterion":"<exact name>","score":1..4,"quote":"<verbatim or \\"\\">","note":"<one line>"}],"overallNote":"<summary>"}',
    ].join("\n"),
  schema: { $id: "llm-11", type: "object", validate: isLlm11 },
  fallback: ({ rubric }) => ({
    rows: rubric.map((r) => ({
      criterion: r.criterion,
      score: 3,
      quote: "",
      note: "Deterministic fallback (no key / offline / error): reflect against the pass line yourself.",
    })),
    overallNote: "Built-in guidance active — add an optional Gemini key in Settings for a drafted reading.",
  }),
};

export const PROMPTS: Record<string, LlmCapability<never, never>> = {
  [llm04.id]: llm04 as unknown as LlmCapability<never, never>,
  [llm11.id]: llm11 as unknown as LlmCapability<never, never>,
};