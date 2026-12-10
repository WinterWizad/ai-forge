# AI Forge — 09: Optional LLM Integration — Research & Proposal

> **Status: SHIPPED in M9 as cloud-BYOK-only scope (see `docs/milestones/M9.md`).** The proposal's
> provider (B) on-device Nano and the wider capability list remain future options; what landed is
> provider (C) with exactly two capabilities (`llm-04` explain-my-mistake, `llm-11` rubric draft
> reading), the guardrail ring (scrub/timeout/budget/cache/schema/region gate), and the additive
> contract. The `GeminiClient` working name below became `CloudGeminiProvider`
> (`src/lib/llm/cloudGeminiProvider.ts`). Original proposal text follows, preserved for intent.
>
> Expands FR-006/FR-007 into a concrete, defensible plan for *how* and *where* Gemini (or another)
> model is used, while preserving the hard invariant that the **core app is fully self-contained
> and works with zero network and no key**.

---

## 0. TL;DR
1. Treat the LLM as an **optional "enhancement layer"** behind one abstract interface, with three
   swappable providers: **(A) none** (deterministic baseline, always), **(B) on-device Gemini Nano**
   (no key, no network, private), **(C) cloud Gemini BYOK** (richest, needs key + network).
2. **Highest-value placements:** lab/capstone feedback, "explain my mistake", Socratic hints, and
   natural-language "why this next" + portfolio narrative.
3. **Never** let the LLM own grading truth, unlocking, XP/streaks, or verifier outcomes — those stay
   deterministic and testable.
4. **Recommendation: ship on-device-first.** Cloud BYOK has real terms-of-service caveats for a
   *consumer* app (see §2.5) that on-device Nano avoids entirely, while still delivering most of the
   learning value offline and key-free.
5. Use **structured output (JSON Schema)** for anything the app must parse, and **bundled prompt
   templates** so behavior is versioned with content.

---

## 1. Constraints & principles (non-negotiable)

| # | Principle | Implication |
|---|---|---|
| P1 | Core is self-contained | Every LLM feature has a complete deterministic local path; LLM replaces/embellishes only |
| P2 | Additive, never a dependency | No key / no model / offline / error ⇒ feature still works |
| P3 | LLM never owns truth | Grading, verifier, unlock, XP, mastery gates are deterministic (ADR-004) |
| P4 | User consent + transparency | Opt-in, clearly labelled "AI-assisted", revocable, "Remove key" |
| P5 | Data minimization | Send only the text needed; never PII, never full progress history |
| P6 | Bounded + cancellable | Timeout (≤10s), abort on navigation, silent fallback |
| P7 | Versioned prompts | Prompt templates live in `content/` and carry `verifiedAt` like other content |
| P8 | Offline parity | Feature behavior identical (minus embellishment) with network removed |

---

## 2. 2026 landscape (research findings)

### 2.1 Cloud Gemini API (Google AI Studio / Gemini Developer API)
- **Models (2026):** Gemini **3.x** family — e.g. `gemini-3.6-flash`, `gemini-3.7-flash`,
  `gemini-3.8-flash`, `gemini-3.1-flash-lite`, `gemini-3.1-pro` (Flash = cost/latency sweet spot for
  our short tasks).
- **Structured output:** first-class JSON Schema adherence; the JS SDK accepts **Zod**-derived
  schemas. This is the single most important capability for us — it makes responses machine-safe.
- **Free tier:** exists with generous limits; **free-tier inputs/outputs may be used by Google to
  improve products**, paid tier is not. Free tier is per-model RPM/TPM-limited.
- **Key policy (changed 2026):** unrestricted keys stopped being accepted **June 19, 2026**; keys
  should be restricted to `generativelanguage.googleapis.com`. New AI Studio keys (`AQ.` prefix) are
  API-restricted by default. → Our Settings help text must tell users to create a **restricted** key.
- **BYOK:** Google's terms cast the Gemini API as a **developer/business tool, "not for consumer
  use"**, 18+, and require **Paid Services when making API clients available in the EEA, Switzerland
  or the UK**. A client-side-on-device BYOK key is a tolerated-by-some/uncertain-by-others pattern.

### 2.2 On-device Gemini Nano (ML Kit GenAI / AICore) — *recommended primary*
- Runs **entirely on-device via Android AICore**; **no network, no API key, no per-token cost**, and
  data never leaves the phone → ideal fit for a self-contained learning app.
- **APIs:** feature-specific (Summarization, Proofreading, Rewriting, Image Description, Speech
  Recognition) + a flexible **Prompt API** (text + image → text **or structured output**).
- **Constraints to design around:** supported on a **subset of (mostly flagship) devices** (Pixel 9/10/11,
  Galaxy S25/S26/Z, recent Xiaomi/OPPO/Honor/OnePlus, etc.); requires **Android API 26+**; not on
  unlocked bootloaders; **foreground-only** inference; **per-app inference quota** (`ErrorCode.BUSY`
  / battery quota) requiring backoff; ~**4K token** input ceiling for Prompt API.
- **Verdict:** perfect as a **capability-detected optional provider**. If unavailable → fall back to
  deterministic baseline (and optionally offer cloud BYOK). Never a dependency.

### 2.3 Fully-local browser LLMs (WebLLM / Transformers.js / llama.cpp-WebGPU)
- Viable and maturing (WebLLM ≈ 70–80% of native speed via WebGPU; wllama/llama.cpp WebGPU reduces
  memory 29–33%). **But** models must be **downloaded and cached** (network on first use) or bundled
  (too large for our ≤260KB-bundle / ≤500KB-storage budgets), and **low-end Android WebViews lack
  reliable WebGPU + RAM**.
- **Verdict:** **not viable for v1** as a shipped capability. Keep as a *possible future* "power
  mode" after on-device Nano and cloud BYOK, and only if we accept a model-download step.

### 2.4 Comparison

| Option | Key? | Network? | Privacy | Device reach | Quality | Cost | Fit |
|---|---|---|---|---|---|---|---|
| **A. None (deterministic)** | no | no | n/a | 100% | rule-accurate | free | **core baseline** |
| **B. Gemini Nano (on-device)** | no | no | best | flagships (Android) | good for short tasks | free | **enhancement #1** |
| **C. Cloud Gemini BYOK** | yes | yes | user→Google | 100% when online | best | user pays / free tier | **enhancement #2 (opt-in)** |
| **D. WebGPU local model** | no | first-run download | best | capable browsers/desktops | small models only | free | **defer** |

### 2.5 Legal / ToS findings (must act on)
1. **Consumer-use restriction:** Gemini API "is for developers building … for professional or
   business purposes, not for consumer use" and is **18+**. → Present cloud mode as an **advanced,
   power-user/dev** option, not the default consumer experience; require an explicit acknowledgement
   ("I'm 18+ and understand I'm using my own Google account/key").
2. **EEA / Switzerland / UK:** API clients may only use **Paid Services** in those regions. → Detect
   region; hide/disable cloud BYOK there (or require a paid key and say so), while on-device Nano
   remains available.
3. **Free-tier data reuse:** free-tier content may train Google models. → Tell users; encourage a
   **paid/restricted key** if they care; keep payloads PII-free.
4. **Key security:** recommend **restricting the key to the Gemini API** in AI Studio; never log or
   export it; store device-only (`NFR-SEC-007`).
5. **AI output disclaimer:** label LLM feedback as **assistive, possibly wrong**; the deterministic
   rubric/verifier remains authoritative.

> **Net recommendation:** architecture supports all providers, but the **product default** is
> **on-device Nano where available, deterministic everywhere else**, with **cloud BYOK as an explicit,
> acknowledged opt-in**.

---

## 3. Architecture: the enhancement layer

```
        UI  ──►  useLlmCapability(capabilityId)  ──►  LlmService
                                                        │  (provider selection + policy)
                        ┌───────────────────────────────┼───────────────────────────────┐
                        ▼                               ▼                               ▼
                 NullProvider                    NanoProvider                      CloudGeminiProvider
              (deterministic)            (ML Kit GenAI, on-device)            (BYOK, fetch + Zod schema)
                        └─────────────── same request/response contract ───────────────┘
```

### 3.1 Provider contract
```ts
interface LlmProvider {
  id: 'null' | 'nano' | 'cloud-gemini' | 'openai-compatible';
  isAvailable(): Promise<boolean>;
  complete<T>(req: LlmRequest, schema: JsonSchema<T>, signal?: AbortSignal): Promise<LlmResult<T>>;
}
type LlmResult<T> =
  | { ok: true; value: T; provider: string; cached: boolean }
  | { ok: false; reason: 'unavailable'|'offline'|'timeout'|'quota'|'error'|'aborted' };
```
*(Shipped shape in `src/lib/llm/service.ts` adds `assistant: boolean` on `ok:true` and a
`'parse'` reason on `ok:false`; only the `cloud-gemini` + `null` providers landed.)*
- `LlmService` picks the best **enabled+available** provider: `cloud-gemini` (if key+online) →
  `nano` (if device supports) → `null`. Callers **must** handle `ok:false` by using the local path.

### 3.2 Capability registry + bundled prompts
- `content/prompts/<capabilityId>.ts`: system instructions, few-shot exemplars, output schema id,
  `verifiedAt`. Versioned and validated like all content (Report 05).
- Each **capability** (LLM-01…, §4) declares: inputs allowed, output schema, provider tiers, and the
  **local fallback** it degrades to.

### 3.3 Structured output = parsing safety
- Cloud: `responseFormat: { text: { mimeType: 'application/json', schema: zodToJsonSchema(S) } }`.
- Nano: Prompt API structured output (same schema semantics).
- Always parse with a defensive validator; on parse failure ⇒ `ok:false` ⇒ local fallback.

### 3.4 Cross-cutting policy (the "guardrail ring")
- **Timeout + abort**, **in-memory LRU cache** keyed by `(capabilityId, hash(inputs), provider)`,
  **per-day call budget** (respecting Nano's per-app quota + backoff on `BUSY`), **online check**,
  **payload scrubber** (strip names/emails/keys), **"AI-assisted" badge**, **Settings toggle**,
  **telemetry-free** (log only locally, never send usage anywhere).

---

## 4. Where the LLM can be used — capability catalog

Tier key: **N** = on-device Nano, **C** = cloud BYOK, **B** = both. Priority: M/S/C.
Every row's **baseline** is what ships and works with no model at all.

### 4.1 Learning & lessons
| ID | Capability | FR trace | Baseline (always) | LLM enhancement | Tier | Pri |
|---|---|---|---|---|---|---|
| LLM-01 | **"Explain this differently"** | FR-020/032 | authored explanation + hint | re-explain a concept at the learner's chosen level/analogy | B | S |
| LLM-02 | **Field-note "why it matters now"** | FR-022 | written field note | one-paragraph contextual framing per module | C | C |
| LLM-03 | **Jargon clarifier** | FR-020 | glossary entries | inline "what does X mean here" from highlighted term | N | S |

### 4.2 Practice (still deterministic grading)
| ID | Capability | FR trace | Baseline | Enhancement | Tier | Pri |
|---|---|---|---|---|---|---|
| LLM-04 | **"Explain my mistake"** | FR-031 | per-option explanation | diagnose *why* the chosen wrong answer tempts | B | S |
| LLM-05 | **Socratic nudge** | FR-032 | static Hint 1 | a guiding question instead of the answer | B | S |
| LLM-06 | **Variant *flavour*** | FR-030 | deterministic variants (authoritative) | relabel scenarios into learner's domain (e.g. "your side project") for the *same* correct answer | C | C |
| — | *(variant correctness generation)* | — | **never** LLM | keep variants deterministic (ADR-004) | — | — |

### 4.3 Labs (verifier stays authoritative)
| ID | Capability | FR trace | Baseline | Enhancement | Tier | Pri |
|---|---|---|---|---|---|---|
| LLM-07 | **Interpret verifier failure** | FR-041 | exact failure message | plain-language "what this error means + next probe" | B | S |
| LLM-08 | **Plan review before submit** | FR-040 | checklist | critique the learner's approach against the brief | C | S |
| LLM-09 | **Trade-off line coaching** | FR-042 | rubric line | ask 1–2 probing questions to deepen the reflection | B | C |
| LLM-10 | **Governance-artifact sanity check** | FR-042 | pattern detection | flag likely-missing permission/eval/cost concerns | C | C |

### 4.4 Checkpoints & capstone (LLM as *second* reader, never the judge)
| ID | Capability | FR trace | Baseline | Enhancement | Tier | Pri |
|---|---|---|---|---|---|---|
| LLM-11 | **Rubric feedback (draft)** | FR-052 | self-rubric + deterministic checks | map artifact text to rubric criteria, propose scores with quotes | C | M |
| LLM-12 | **Capstone "devil's advocate"** | FR-052 | review checklist | adversarial questions a reviewer would ask | B | S |
| LLM-13 | **Provenance/quality screen** | FR-053 | kit-version stamp | summarize artifact vs. SLOs (advisory only) | C | C |

### 4.5 Guidance, portfolio & meta
| ID | Capability | FR trace | Baseline | Enhancement | Tier | Pri |
|---|---|---|---|---|---|---|
| LLM-14 | **"Why this next?" in plain words** | FR-070 | reason label from `guidance.ts` | expand the deterministic reason into 1–2 sentences | B | S |
| LLM-15 | **Weekly digest narrative** | FR-080 | charts + stats | written "here's your week" summary of *local* stats | B | S |
| LLM-16 | **Portfolio / résumé bullets** | FR-080/081 | artifact list | draft achievement bullets from the learner's own artifacts | C | C |
| LLM-17 | **Reflection prompts** | FR-021 | fixed prompt per lesson | personalized reflection question from the lesson artifact | B | C |

### 4.6 Accessibility (strong on-device fit)
| ID | Capability | FR trace | Baseline | Enhancement | Tier | Pri |
|---|---|---|---|---|---|---|
| LLM-18 | **Simplify / expand text** | A11Y | authored text | reading-level adjust or plain-language rewrite | B | S |
| LLM-19 | **Image description** for diagram lessons | A11Y | alt text | richer description (Nano feature-specific API) | N | C |
| LLM-20 | **Voice note transcription** | FR-021 | typing | dictate the one-line artifact (Nano Speech Recognition) | N | C |

### 4.7 Build-time only (NOT shipped at runtime)
| ID | Capability | Where | Why it's safe |
|---|---|---|---|
| LLM-A1 | Draft/refresh curriculum content (`verifiedAt`) | authoring (opencode agent) | Output is reviewed + committed as static content; runtime stays offline |
| LLM-A2 | Generate practice variants + explanations for authors | authoring | Deterministic runtime generator consumes curated rows |
| LLM-A3 | Validate rubric wording/coverage | authoring | Human-approved before ship |

> Build-time LLM use does **not** violate the invariant because it never executes in the app.

---

## 5. Where the LLM must NOT be used (hard "no")
| Area | Why |
|---|---|
| Practice/checkpoint **scoring & pass/fail** (FR-030/050) | Must be deterministic, offline, and testable (ADR-004) |
| **Unlock / mastery gates** (FR-011/012) | Progression integrity; must be provable |
| **XP, streak, badge** award logic (FR-060–062) | Anti-gaming; deterministic rules only |
| Lab **verifier truth** (FR-041) | The verifier is the source of truth; LLM may only *explain* it |
| Storing LLM output as **course content** | Mutable/unversioned; content stays curated + `verifiedAt` |
| Sending **PII / full progress history** | Data-minimization (P5) and privacy posture |
| Any call on a **core navigation path** | Would create a dependency (P1/P2) |

---

## 6. Guardrails checklist (encode as tests where possible)
- [ ] No key / no Nano / offline ⇒ **zero** calls, identical core behavior (NFR-REL-005/006).
- [ ] Every capability has a registered **local fallback**; unit test asserts fallback on `ok:false`.
- [ ] **Single egress module** (`CloudGeminiProvider`); grep/AST test blocks other external calls (NFR-SEC-006).
- [ ] Key never in bundle/logs/export; **restricted key** guidance shown; region/age gate for cloud (NFR-SEC-007).
- [ ] Structured-output parse failure ⇒ fallback, never crash.
- [ ] **Cost/quota**: per-day cap + Nano `BUSY` backoff; cache identical requests.
- [ ] **Payload scrubber** removes names/emails/keys before send.
- [ ] **"AI-assisted"** label on every LLM-touched surface + "may be wrong" note.
- [ ] Prompts versioned in `content/prompts/**` with `verifiedAt`; stale-prompt warning.
- [ ] Settings: toggles per tier, provider status ("On-device model: available/not on this device"),
      "Remove key", and one-screen explanation of what leaves the device (nothing, or "text only to
      Google, with your key").

---

## 7. Rollout plan
| Phase | Scope | Gate |
|---|---|---|
| **M9 (with RC)** | `LlmService` + `NullProvider` + `CloudGeminiProvider` (BYOK), capability **LLM-11** (rubric feedback) and **LLM-04** (explain my mistake) only | no-key parity + fault-injection suite green |
| **v1.1** | Add **NanoProvider** (capability-detect); move LLM-01/05/07/14/15/18 to Nano-first | on-device offline test on a supported device; deterministic fallback everywhere |
| **v1.2** | Add LLM-02/08/12/17; optional `openai-compatible` adapter (user-provided base URL + key) | same guardrails; region/age policy honored |
| **later** | LLM-06/13/16; evaluate on-device WebGPU model as "power mode" | explicit sign-off |

---

## 8. Cost & quota model
- **On-device (Nano):** $0, no key; bound by AICore per-app quota → use cache + backoff; keep to
  short, high-value calls (feedback/explanation), never batch/bulk.
- **Cloud BYOK:** billed to the *learner's* Google account. Default to `gemini-3.x-flash-lite/flash`
  for short tasks; keep inputs < a few hundred tokens (send only the item + answer + brief, not the
  whole course). Per-day in-app cap + "estimated calls used" indicator.
- **No first-party cost:** the app itself never pays for inference (no bundled key) → no COGS risk.

---

## 9. Risks & mitigations
| Risk | Mitigation |
|---|---|
| Cloud BYOK ToS mismatch for a consumer app | default to on-device; make cloud an acknowledged adult/power-user option; region gate EEA/CH/UK |
| Free-tier data reuse surprises users | disclose; recommend restricted/paid key; PII-free payloads |
| Nano device fragmentation | runtime `checkStatus()`; hide feature gracefully with "not available on this device" |
| Quality/hallucination in feedback | label assistive; never authoritative; show learner's own words/quotes |
| Key theft from device | device-only storage, never logged/exported, "Remove key", recommend restricted key |
| Feature creep making LLM a dependency | contract tests: core paths must not import `LlmService`; fallback tests in CI |
| Prompt drift across content versions | prompts versioned + `verifiedAt`; stale-prompt CI warning |

---

## 10. Proposed requirement additions (for sign-off)
- **FR-006 (extend)** — capability catalog LLM-01…LLM-20; LLM remains additive; on-device-first.
- **FR-007 (extend)** — provider status UI (on-device available?), region/age acknowledgement,
  restricted-key guidance, per-day budget indicator.
- **New FR-008 — On-device provider (Gemini Nano):** capability-detect via ML Kit/AICore, no key,
  no network, graceful absence.
- **New FR-009 — Prompt registry:** `content/prompts/**` versioned + validated; capability IDs
  resolve to schemas; unknown capability ⇒ build fail.
- **New NFR-SEC-008** — region/age gating for cloud provider (EEA/CH/UK paid-services rule).
- **New NFR-COST-001** — per-capability daily call budget + cache; never batch; local-only usage meter.

## 11. Open questions for you
1. **Default posture:** agree with **on-device-first** (Nano) + cloud as opt-in “power user”? Or
   cloud-first for simplicity?
2. **First capability to ship** with M9: **rubric feedback (LLM-11)** or **“explain my mistake”
   (LLM-04)**? (I'd ship LLM-04 first — lower risk, instant value, no artifact needed.)
3. **Provider scope:** Gemini-only initially, or include the generic **OpenAI-compatible** adapter in
   v1.2?
4. **Cloud gating copy:** acceptable to require an explicit 18+/“my own key” acknowledgement and to
   hide cloud mode in EEA/CH/UK? 
5. Do you want me to fold this into `02`/`03`/`08` as new FR/NFR IDs now, or keep it as a proposal
   until you decide §11?
