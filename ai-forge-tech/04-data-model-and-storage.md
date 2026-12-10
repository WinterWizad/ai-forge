# AI Forge — 04: Data Model & Storage

> The explicit shape of everything the app knows: content (bundled, typed, static) and
> learner state (persisted on-device). This is the contract between content team, app, and tests.

---

## 1. Content data model (static, bundle-time)
All content lives in `content/` as **typed TypeScript modules** (see Report 05 for authoring/CI).
Types live in `types.ts` and every content file imports them; the content validator (`npm run
validate:content`) proves conformance. Content is **never fetched at runtime** (ADR-006).

```ts
// ───  Track ───────────────────────────────────────────────────────────────
type TrackId = "t1" | "t2" | "t3" | "t4" | "t5" | "t6" | "t7";
interface Track {
  id: TrackId;
  title: string;            // "Agentic AI Engineering"
  slug: string;
  color: string;            // theme token key
  icon: IconName;           // Lucide key
  phase: "core" | "branch";
  estWeeks: number;         // "typical steady pace" (02 §5)
  prereqs: TrackId[];       // unlock DAG (02 §2)
  graduationBar: string;    // human "what complete means" (02 §7)
  modules: ModuleId[];      // ordered
  capstone?: CapstoneId;
  jobSignal: string;        // "Agent Engineer"; drives guidance lens (02 §5)
}

// ───  Module ──────────────────────────────────────────────────────────────
type ModulePhase = "A"|"B"|"C"|"D"|"E";
interface Module {
  id: ModuleId;             // e.g. "t4-m6"
  trackId: TrackId;
  phase: ModulePhase;
  title: string;
  estMinutesPerSession: number;
  sessionsPerWeek: number;  // for "X min/day for N days" honesty (02 §5)
  lessons: LessonId[];      // ≤4 enforced by validator (02 §6 density guard)
  practices: PracticeId[];
  lab?: LabId;              // every module has a lab (recipe share 30%)
  checkpoint: CheckpointId;
  projectRef?: ProjectId;   // mid-track/end-of-phase projects (02 §3)
  fieldNotes: FieldNote[];
  updateNote: { verifiedAt: string; against: string; whatChanged?: string };
  oneLineArtifactPrompt: string;   // FR-020/FR-021
}

// ───  Lesson ──────────────────────────────────────────────────────────────
type LessonBlock =
  | { kind:"text"; md: string }
  | { kind:"code"; code: string; lang: "ts"|"bash"|"json"|"yaml" }
  | { kind:"lottie"; asset: string; caption?: string; loop?: boolean } // FR-020 visualizer
  | { kind:"example"; title: string; body: string }                    // worked example
  | { kind:"question"; ref: PracticeId };                               // interactive anchor
interface Lesson {
  id: LessonId;
  order: number;
  title: string;
  minutes: number;          // ≤8
  blocks: LessonBlock[];
}

// ───  Practice / Checkpoint (assessment) ──────────────────────────────────
type ItemKind = "mcq"|"order"|"classify"|"fill";
interface PracticeItem {
  id: PracticeId;
  kind: ItemKind;
  prompt: string;
  variants: VariantSpec;    // parameterised generator (FR-030)
  correct: string[];        // abstract correct arrangement; variant applies scenario constants
  hints: [string, string];  // hint1 (free after ≥1 wrong), hint2 (costs rewatch) (FR-032)
  explode?: string;         // 1-line explanation shown after answer
  retroTrack?: string;      // spiral source track (25% retro mix, FR-013)
  bloom: 1|2|3|4|5|6;       // Bloom level for balance audits (02 §4)
}
interface Checkpoint {
  id: CheckpointId;
  items: PracticeItem[];            // MCQ section
  application: { brief: string; verifier: Verifier } | null;  // deterministic mini-app (FR-050)
  passBar: number;                  // 0.75 (05 §4, 06 §6)
  seedPool: number[];               // available seeds for variants (FR-051)
}

// ───  Lab ─────────────────────────────────────────────────────────────────
interface Lab {
  id: LabId;
  title: string;
  scaffold: "high"|"medium"|"low";  // FR-040 (80→40→brief)
  brief: string[];
  stubs?: string[];
  verifier: Verifier;               // FR-041
  requirements: string[];           // permission/eval/cost line requirements (FR-042, 02 §8)
  tradeoffPrompt: string;           // "one choice, one revisit" (FR-042)
}
type Verifier =
  | { kind:"regexes"; patterns: Array<{re: RegExp; points?:number; label:string}> }
  | { kind:"json"; schema: JsonSchemaLike; sourceField:"paste"|"file" }
  | { kind:"typescript"; runFile: string };   // dev-only executed in test harness

// ───  Project / Capstone ──────────────────────────────────────────────────
interface Project {
  id: ProjectId;            // p0..p7 (06 §4)
  trackId: TrackId;
  title: string;
  kitRef: KitId;            // capstone kit binding (FR-053)
  rubric: RubricCriterion[];// 4-point scales + weights (06 §7)
  bars: { overall: number; minAny: number };   // ≥3.0/4.0, no <2.0 (06 §6)
  provenance: { stamped: true };               // kit/model/date footer (06 §6.3)
}
interface CapstoneKit {
  id: KitId;                // "kit:v2026Q3" (FR-053)
  version: string;
  rotatedOn: string;
  personas: string[];
  data: string[];           // paths to bundled fixture data
  slos: string[];
}

// ───  Gamification defs ───────────────────────────────────────────────────
interface XpTable     { lesson:number; practice:number; lab:number; checkpoint:number;
                        project:number; capstone:number }
interface LevelCurve  { xpForLevel(n:number): number }   // pure fn (xp.ts)
interface BadgeDef    { id:string; name:string; rule: (prog: Progress)=>boolean; icon:string }
interface QuestDef    { id:string; title:string; kind:"math-bridge"|"tooling"|"field-notes"; xp:number }
```

## 2. Learner state model (persisted, on-device)

```ts
// Single serialised "learner" bundle persisted under chunked keys (NFR-STORE-001).
interface PersistedState {
  schemaVersion: 1;                     // migration gate (NFR-STORE-003)
  profile: {
    name?: string;
    level: "below-intern"|"intern"|"junior";
    goal: TrackId | "recommended";      // guidance lens (FR-001)
    weeklyBudgetH: number;              // 5-7 default
  };
  probing: { completed:boolean; seed:number; answers:number[]; suggestedStart:TrackId };
  progress: {
    tracks: Record<TrackId, TrackProgress>;      // per-track
    modules: Record<ModuleId, ModuleProgress>;
    lessons: Record<LessonId, LessonProgress>;
    checkpoints: Record<CheckpointId, { bestScore:number; attempts:number; passed:boolean; lastSeed:number }>;
    labs: Record<LabId, { submitted:boolean; verifierResult?: VerificationResult; tradeoff?:string }>;
    projects: Record<ProjectId, ProjectSubmission>;
    capstones: Record<CapstoneId, CapstoneSubmission>;
  };
  gamification: {
    xp:number; level:number;
    dailyXp:{ date:string; xp:number };          // cap (FR-060)
    streak:{ days:number; lastActive:string };   // UTC date
    streakSaves:{ total:number; used:number; month:string };  // 3/30d (FR-061)
    badges:string[]; quests: Record<QuestId, boolean>;
    leaderboardOptIn:boolean;
  };
  srs: { decks: Record<PracticeId, { ease:number; intervalDays:number; dueAt:string; reviews:number }> };
  settings: { notifications:boolean; theme:"light"|"dark"|"system"; reducedMotion:boolean };
  portfolio: { entries: Array<{kind:string; title:string; createdAt:string; artifactRef?:string; provenance?:string}> };
  meta: { installedOn:string; lastBootstrap:string; contentVersion:string };
}
```

### Chunked persistence keys (one logical bundle, many physical keys — Preferences-safe)
| Key | Content |
|---|---|
| `ai_forge:onboarding` | goal/baseline/track/time + completedAt (16 KB budget) |
| `ai_forge:progress` | lessons/checkpoints/artifacts/stats (256 KB budget; biggest slice) |
| `ai_forge:gamification` | XP/streak/saves/badges/quests/leaderboard (64 KB budget) |
| `ai_forge:reviews` | SRS cards + rewatch budget (256 KB budget) |
| `ai_forge:settings` | notification/theme/motion toggles (16 KB budget) |
| `ai_forge:projects` | project submissions incl. pasted proofs (256 KB budget) |
| `ai_forge:gemini` | BYOK key + flags, never content (16 KB budget) |
| `ai_forge:app` | reserved key, currently unused by any store |
- Budgets enforced by `lib/storage/limits.ts`: `checkStorageBudget` hard-fails in tests,
  `warnStorageBudget` runs warn-only on the write path (never drops a write).
- **Migrations** (`lib/storage/migrations.ts`): `migratePersisted` steps payloads forward across
  versions, `withMigration` (wired into all 7 persisted stores at `version: 1`) merges over
  defaults and never wipes; legacy unversioned payloads pass through. Tested in
  `src/test/storage.test.ts`.

## 3. Derivation rules (pure functions — never store what you can compute)
- **Skill-tree node states** = f(progress, unlock.ts) — never cached (stay in sync).
- **Level** = f(xp, xp.ts curve) — derived, not stored (avoid drift).
- **Recommended next** = f(progress, srs, settings.goal) live call to `guidance.ts`.
- **Graduation bar** = f(progress of checkpoints/labs/projects/capstones) rendered in portfolio (FR-080).

## 4. State transition rules (domain invariants, enforce in `unlock.ts` + stores)
1. Lesson states: `locked → ready → inProgress → done` (only via FR-021 completion).
2. Module: `done` ⇔ checkpoint passed ≥75% `AND` all lessons done `AND` lab submitted.
3. Track: `done` ⇔ all its modules done (+ capstone for capstone-bearing tracks).
4. XP/streak/etc: increase-only except explicit SRS rewrites; no negative balances.
5. Streak-save: `consume` only when a day was missed and budget>0; resets monthly (FR-061).
6. Retry of a failed checkpoint keeps `bestScore` and increments `attempts`; seed advances
   deterministically so retry differs (FR-051).

## 5. Fixtures & test data (NFR-TEST-004)
- Fixtures live inline at the top of each `src/test/*.test.ts` file (full-completion fakes,
  mid-spine fakes); corrupt-state samples (NFR-REL-003) and schema-versioned payloads
  (migration test) live in `src/test/storage.test.ts`.
- Every domain test uses these; no network.

## 6. Validation strategy (no zod — README deviation #2)
- Content: compile-time types + `validate:content` (TS "assert" functions + JSON schema check for
  JSON-y parts).
- Forms: pure `validation.ts` functions, unit-tested (FR-001 inputs, lab submission, tradeoff
  line presence).