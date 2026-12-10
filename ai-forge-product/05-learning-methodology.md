# AI Forge — Report 05: Learning Methodology & Gamified App Implementation

> How learners actually learn inside AI Forge: the pedagogy, the gamification system, and how the
> app's UI mechanics serve the curriculum (Report 02/03/04) rather than decorating it.

---

## 1. Learning science foundations (what we build on)
1. **Mastery-based progression (Bloom, Learning-for-Mastery):** learners advance only after
   demonstrating the current module's skill. Retries are **unpenalized** — the goal is mastery,
   not perfection-from-the-start. (Evidence: mastery-learning studies in engineering education
   consistently show better persistence/learning than time-fixed grading.)
2. **Learning trajectories (novice → expert):** skills progress along a continuum; modules are
   sequenced so each is buildable from the last. Adaptive expertise = know *when* and *why*, not
   just *how* → our `concept+judgment` share across every module.
3. **Abstraction + decomposition (gamification pedagogy):** complex craft (e.g., orchestration)
   is decomposed into masterable sub-skills (tool loop → memory → permissions → multi-agent),
   each practiced before being recombined — exactly the "dribble → shoot → play the game"
   derivation used in gamified curricula.
4. **Spaced repetition + interleaving:** practices resurface older skills (spiral) mixed with new
   (interleave), converting fragile recall into durable skill.
5. **Deliberate practice + immediate feedback:** every practice/lab produces a scoreable output
   the learner sees instantly; the app plays the role of the "coach" that National Academy of
   Engineering research says gamified portals must play.

## 2. The learning loop the app implements (one complete unit of progress)

```
   LEARN        PRACTICE           LAB              CHECKPOINT          PROJECT
 (concept,   (micro, auto-       (build something  (mastery gate —    (end-of-phase,
 5-8 min)     checked, spaced)   inspectable)       boss battle)       bigger artifact)
  ↓              ↓                  ↓                  ↓                   ↓
  XP            XP + hints         XP + artifact      gate/unlock        artifact + cert
        └──────────── spiral reviews cross every unit ────────────┘
```

Design rule: **a learner should never be more than 15 minutes from feeling progress.** Every
screen answers "what did I just do, what's next, why does it matter for my goal."

## 3. Gamification system (mechanics map)

| Mechanic | What it is | Learning purpose | Anti-abuse note |
|---|---|---|---|
| **XP & levels** | Points from practices/labs/checkpoints/projects | Visible progress; tiny dopamine wins | Capped per-day to keep grind vs. skill aligned |
| **Skill tree** | Visual graph of track modules → artifacts | Shows *order* (Report 02 §5) and scopes | Distinct node states: locked/ready/in-progress/done |
| **Streaks (flame)** | Consecutive days of ≥1 learning action | Consistency habit; burnout tax | **Streak-save** (Report 02 §6): 3 saves per 30d near checkpoint zones |
| **Badges** | Achievement chips tied to *proven outcomes* | Signal, not decoration | Only for rubric-satisfied artifacts (no participation trophies) |
| **Quest board** | Optional side-quests (math bridge, tooling drills, field-notes reading) | Support achiever+explorer, don't block spine | Never blocks progression |
| **Boss battles** | Checkpoints (single) and capstones (multi-stake) | Gate + effort spike at mastery boundaries | Retryable; boss variants delivered on retry (not same content) |
| **Milestone artifacts** | "First endpoint", portofolio entries | Gamifies the *real* unit (shipping) | Autograded + human rubric at capstone |
| **Leaderboards** | Weekly practice leaderboard | Social motivation | Cohort-only, opt-in, resets weekly (avoids toxic permanence) |
| **Dungeon map** | The 7 tracks drawn as a world | Orientation + "I am here" | Mirrors real unlock graph |
| **Review ghosts** | Spiral reviews appear as "visit earlier dungeon" | Retrieval practice | Auto-scheduled by forgetting curve |

### Motivation split (evidence: ~45% Achievers, ~41% Explorers in engineering learners)
- **Achievers** get: ranks, badges, leaderboards, boss battles, quantifiable artifacts.
- **Explorers** get: sandbox playground (run a toy agent loop and poke it), field-notes bank,
  quest-board, free-roam after checkpoints.
- Both get the *same* curriculum. Play environment differs, mastery bar is identical.

## 4. Guidance system ("order", implemented as the apps' spine)
1. **Recommended path** = default spine (T1→T2→T3→T4→branch). Marked on the map as a golden road.
2. **Learn-first-then-branch**: new learners always start T1; branching is only offered once they
   can demo a basic loop.
3. **Mastery floor**: `next lesson unlocks ⇐ current checkpoint passed (75%+)`. Backtracking is
   allowed; skipping forward is not (this IS the "order" the curriculum promises).
4. **Smart next action**: the app suggests the *single* next lesson with reason label:
   `overdue review → mastery gate → new lesson → branch recommendation`.
5. **Goal lens**: learner picks a role goal (Agent Engineer / ML / FDE…). Weighted suggestions
   then bias toward that track's content without breaking the spine.

## 5. Feedback system (the "coach" layer)
- **Immediate, specific, non-fatal:** practices give right/partial/wrong + a one-line
  explanation *before* the next attempt; wrong answers are learning opportunities, not shame.
- **Explanatory hints** (cost a small hint-token, re-earned by re-reading lesson) — preserves
  "struggle time" that learning science shows is needed, without letting learners flounder.
- **Verifier messages** from labs: the message from an eval/checker is the *primary* feedback
  ("your RAG answered 3/5 golden questions"; then why).
- **Personal progress digest** weekly: 3 numbers + 1 compliment + 1 nudge (streak, artifacts,
  mastery %) + "what changed in the field this month" (keeps the *current-update* promise visible).

## 6. Assessment engine (per module/track) — see Report 06 for rubric detail
- **Auto-checkable** practices: deterministic (code exec, JSON schema, token counts, unit tests).
- **LLM-as-judge** where reality is open-ended: two independent model judges + a consistent
  rubric name; disagreement route → human reviewer queue (guards cheating, keeps trust).
  *(v1 scope, M6/M9 shipped: deterministic verifier + self-rubric bar instead; optional
  single-model BYOK draft reader only — see Report 06 §6.1 note.)*
- **Boss variants**: retry generates structurally different but equivalent question sets (both
  for MCQ-able parts and for lab prompts) so mastery (not memorization) is the pass condition.
- **Capstone defense**: live demo + talk-back rubric (the "algo-roast") at T4/T7 — this is where
  "portfolio fraud" dies (Report 01 §10).

## 7. Pacing & flow design (anti-churn)
- **Difficulty is on-ramp shaped**: early practice/task difficulty is intentionally mild so the
  learner gets 2 wins in the first session (the "understand" phase drop-off risk from the guardrail
  metrics). Difficulty ramps module-to-module, not lesson-to-lesson.
- **Workload ceiling**: modules auto-split >4 lessons; daily target displayed as a countdown
  ("today: 18 min left") not a guilt timer.
- **Never fail the learner on a first attempt between lessons** — the masterable unit is the
  module, not the click.

## 8. Content formats (what the content team produces)
| Format | Frequency | Notes |
|---|---|---|
| Concept micro-lesson | every module | ≤8 min, always followed by ≥1 practice |
| Worked example (animated loop / config walkthrough) | every lesson | the "ah-ha" tool (Report 03 §6) |
| Lab brief (build + verifier) | every module | replicable, with stubs and "expand for hints" |
| Field-note (practitioner source link + 2 takeaways) | every module | keeps *future-facing* thread |
| Update-note (version verify row) | every module | "verified against <X> on <date>" |
| Boss brief (checkpoint prompt set) | every module | mixed-format, mastery bar 75% |
| Capstone kit (personas + data + SLOs) | per track | shared for fair grading (Report 03 §8) |

## 9. App surface & device strategy (implementation-adjacent, PM level)
- **Web-first** (the academy home, labs, map, portfolio) — the mobile app is a **review layer**
  (streaks, flash-card practices, spiral reviews, badges) that keeps the loop alive via friction
  wherever possible.
- **Terminal-integration** (the *practice* happens in the user's real environment with the
  reference agent/CLI; the app verifies via artifact check or paste-and-verify). This is non-negotiable:
  the skills are real-world tools, so practicing anywhere synthetic teaches wrong habits.
- **OAuth/git** hooks so "artifact pushed" auto-verifies lab completion.

## 10. Launch / iteration loop for the methodology itself
1. Ship the T1 spine + one full module (dogfood test) → measure pass/churn.
2. A/B the two ley levers: checkpoint-strictness (75% vs. soft pass) and streak-save count.
3. Track the 4 guardrail metrics (Report 00 §5) fortnightly for the first 90 days.
4. Quarterly: refresh content versions + re-run the "is this still current" purge pass.