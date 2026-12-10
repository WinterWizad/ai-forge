import assert from "node:assert/strict";
import { test } from "node:test";
import {
  assertContentValid,
  validateCatalog,
  type Catalog,
  type Issue,
} from "./validator.ts";
import { catalog as realCatalog } from "../index.ts";
import type { AcademyProject, CapstoneKit } from "../../types.ts";

function module(mut: Partial<Catalog["modules"][number]> = {}): Catalog["modules"][number] {
  const base: Catalog["modules"][number] = {
    id: "t1-m1",
    trackId: "T1",
    phase: "A",
    title: "What an LLM is",
    outcome: "o",
    estMinutesPerSession: 10,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "a one-line artifact",
    lessons: [
      {
        id: "t1-m1-l1",
        order: 1,
        title: "Mental model",
        minutes: 5,
        oneLineArtifactPrompt: "line",
        blocks: [{ kind: "text", text: "hello" }],
      },
    ],
    practices: [
      {
        id: "t1-m1-p1",
        kind: "mcq",
        prompt: "Which best describes a probabilistic model?",
        options: [
          { text: "It returns one exact answer forever", correct: false },
          { text: "It samples from a distribution", correct: true },
        ],
        hints: ["Think distributions.", "One answer 'changes'."],
        explode: "Probabilistic models sample; the same input can yield different outputs.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t1-m1-c1",
      title: "m1 gate",
      items: [
        {
          id: "t1-m1-c1-i1",
          kind: "mcq",
          prompt: "p",
          options: [
            { text: "a", correct: true },
            { text: "b", correct: false },
          ],
          hints: ["h1", "h2"],
          explode: "e",
          bloom: 2,
        },
        {
          id: "t1-m1-c1-i2",
          kind: "mcq",
          prompt: "p2",
          options: [
            { text: "c", correct: true },
            { text: "d", correct: false },
          ],
          hints: ["h1", "h2"],
          explode: "e",
          bloom: 1,
        },
        {
          id: "t1-m1-c1-i3",
          kind: "mcq",
          prompt: "p3",
          options: [
            { text: "e", correct: true },
            { text: "f", correct: false },
          ],
          hints: ["h1", "h2"],
          explode: "e",
          bloom: 3,
        },
      ],
      passBar: 0.75,
      seedPool: [7, 13, 42],
      application: {
        brief: ["paste a line with a number"],
        verifier: { kind: "regexes", patterns: [{ re: "\\d+", label: "a number appears", points: 1 }] },
      },
    },
    lab: {
      id: "t1-m1-lab",
      title: "Checker",
      scaffold: "high",
      brief: ["Count how often the true value appears."],
      verifier: { kind: "regexes", patterns: [{ re: "\\d+", label: "a number appears", points: 1 }] },
      requirements: [{ line: "permission/cost line present", hint: "state the cost if any" }],
      tradeoffPrompt: "One choice you made, one you'd revisit.",
    },
    fieldNotes: [{ takeaway: "takeaway", source: "source" }],
    updateNote: { verifiedAt: "2026-09-22", against: "docs", whatChanged: "seed" },
    study: {
      keyTerms: [
        { term: "sampling", def: "choosing the next token from a distribution" },
        { term: "temperature", def: "a dial on how wide the model samples" },
        { term: "steering", def: "shaping what the model attempts" },
      ],
      cheatLines: ["models sample; output is unverified by default", "steer, measure, govern"],
      runBook: ["run the temperature demo in m1/l1"],
      pointers: [
        {
          label: "Text generation guide",
          href: "https://platform.openai.com/docs/guides/text-generation",
          why: "canonical temperature guidance",
        },
      ],
    },
    ...mut,
  };
  return base;
}

function catalog(mut: Partial<Catalog> = {}): Catalog {
  return {
    contentVersion: "2026.09.2",
    tracks: [
      {
        id: "T1",
        title: "AI Foundations",
        short: "Foundations",
        glyph: "▚",
        colorKey: "brand",
        phase: "core",
        estWeeks: 2,
        prereqs: [],
        graduationBar: "demo an agent CLI",
        jobSignal: "AI Engineer",
        modules: ["t1-m1"],
        flagship: false,
      },
    ],
    modules: [module()],
    ...mut,
  };
}

function codes(issues: Issue[]): string[] {
  return issues.map((i) => i.code);
}

const clean = catalog();

test("a conforming minimal catalog passes with zero issues", () => {
  assert.deepEqual(codes(validateCatalog(clean)), []);
});

test("the real seeded catalog validates clean (zero errors, warnings allowed)", () => {
  const issues = validateCatalog(realCatalog);
  const errors = issues.filter((i) => i.level === "error");
  assert.deepEqual(errors, [], "real catalog must have no validator errors");
  assert.equal(issues.filter((i) => i.level === "warning").length, 0, "fresh seed must not be stale");
});

test("density guard fires above 4 lessons", () => {
  const c = catalog();
  c.modules[0].lessons = Array.from({ length: 5 }).map((_, i) => ({
    ...(c.modules[0].lessons[0] as NonNullable<(typeof c.modules)[0]["lessons"][number]>),
    id: `x${i}`,
  }));
  const issues = validateCatalog(c);
  assert.ok(codes(issues).includes("module.lessons.max"));
});

test("lesson minute ceiling fires above 8", () => {
  const c = catalog();
  c.modules[0].lessons[0].minutes = 9;
  assert.ok(codes(validateCatalog(c)).includes("lesson.minutes"));
});

test("missing artifact prompt fires", () => {
  const c = catalog();
  c.modules[0].lessons[0].oneLineArtifactPrompt = "";
  assert.ok(codes(validateCatalog(c)).includes("lesson.artifact"));
});

test("duplicate module id fires", () => {
  const c = catalog();
  c.modules.push({ ...c.modules[0] });
  assert.ok(codes(validateCatalog(c)).includes("id.unique"));
});

test("dangling track prereq fires", () => {
  const c = catalog();
  c.tracks[0].prereqs = ["T9"] as never;
  assert.ok(codes(validateCatalog(c)).includes("track.prereq"));
});

test("unknown module in track.modules fires", () => {
  const c = catalog();
  c.tracks[0].modules = ["ghost"] as never;
  assert.ok(codes(validateCatalog(c)).includes("module.track"));
});

test("checkpoint requires 0.75 passBar, 3+ items and 3+ seeds", () => {
  const c = catalog();
  c.modules[0].checkpoint.passBar = 0.8;
  c.modules[0].checkpoint.items = c.modules[0].checkpoint.items.slice(0, 2);
  c.modules[0].checkpoint.seedPool = [1];
  const set = codes(validateCatalog(c));
  assert.ok(set.includes("checkpoint.passbar"));
  assert.ok(set.includes("checkpoint.items"));
  assert.ok(set.includes("checkpoint.seedpool"));
});

test("checkpoint must carry a mini-app with a valid verifier (FR-050)", () => {
  const missing = catalog();
  missing.modules[0].checkpoint.application = null;
  assert.ok(codes(validateCatalog(missing)).includes("checkpoint.application"));
  const broken = catalog();
  broken.modules[0].checkpoint.application = { brief: ["x"], verifier: { kind: "regexes", patterns: [] } };
  assert.ok(codes(validateCatalog(broken)).includes("checkpoint.application"));
});

test("quiz option shapes are enforced", () => {
  const c = catalog();
  c.modules[0].practices[0].options = [
    { text: "all right", correct: true },
    { text: "also right", correct: true },
  ];
  assert.ok(codes(validateCatalog(c)).includes("item.options"));
});

test("diagram blocks need a bundled src and alt", () => {
  const blocks = catalog().modules[0].lessons[0].blocks as Array<Record<string, unknown>>;

  const missing = catalog();
  (missing.modules[0].lessons[0].blocks as Array<Record<string, unknown>>).push({
    kind: "diagram",
    src: "",
    alt: "",
  });
  assert.ok(codes(validateCatalog(missing)).includes("block.kind"));

  const remote = catalog();
  (remote.modules[0].lessons[0].blocks as Array<Record<string, unknown>>).push({
    kind: "diagram",
    src: "https://evil.example/x.svg",
    alt: "diagram",
  });
  assert.ok(codes(validateCatalog(remote)).includes("block.src"));

  const ok = catalog();
  (ok.modules[0].lessons[0].blocks as Array<Record<string, unknown>>).push({
    kind: "diagram",
    src: "/content/diagrams/example.svg",
    alt: "diagram",
    caption: "c",
  });
  assert.ok(!codes(validateCatalog(ok)).includes("block.kind"));
  assert.ok(!codes(validateCatalog(ok)).includes("block.src"));
  assert.equal(blocks.length, 1, "mutating in place left the base untouched");
});

test("lab contract is enforced", () => {
  const c = catalog();
  c.modules[0].lab!.requirements = [];
  c.modules[0].lab!.tradeoffPrompt = "";
  const set = codes(validateCatalog(c));
  assert.ok(set.includes("lab.requirements"));
  assert.ok(set.includes("lab.tradeoff"));
});

test("verifiedAt must be parseable and within the staleness window", () => {
  const bad = catalog();
  bad.modules[0].updateNote.verifiedAt = "not a date";
  assert.ok(codes(validateCatalog(bad)).includes("note.verifiedAt"));

  const old = catalog();
  const d = new Date();
  d.setDate(d.getDate() - 190);
  old.modules[0].updateNote.verifiedAt = d.toISOString().slice(0, 10);
  const oldIssues = validateCatalog(old);
  assert.ok(codes(oldIssues).includes("note.stale"));
  assert.equal(oldIssues.find((i) => i.code === "note.stale")!.level, "error");

  const warn = catalog();
  const w = new Date();
  w.setDate(w.getDate() - 130);
  warn.modules[0].updateNote.verifiedAt = w.toISOString().slice(0, 10);
  const warnIssues = validateCatalog(warn);
  const stale = warnIssues.find((i) => i.code === "note.stale");
  assert.ok(stale);
  assert.equal(stale!.level, "warning");
});

test("remote URLs and secrets in content are rejected", () => {
  const url = catalog();
  (url.modules[0].lessons[0].blocks[0] as { text: string }).text = "see https://evil.example/x";
  assert.ok(codes(validateCatalog(url)).includes("remote.url"));

  const secret = catalog();
  (secret.modules[0].updateNote as { whatChanged?: string }).whatChanged = "hint sk-ABCDEFGH1234567890";
  assert.ok(codes(validateCatalog(secret)).includes("secret"));
});

test("study pointers with https are whitelisted from the remote-URL ban", () => {
  const c = catalog();
  c.modules[0].study.pointers = [
    { label: "Git docs", href: "https://git-scm.com/doc", why: "official" },
    { label: "OpenCode", href: "https://opencode.ai" },
  ];
  assert.ok(!codes(validateCatalog(c)).includes("remote.url"));
  assert.ok(!codes(validateCatalog(c)).includes("module.study"));
});

test("missing or malformed study cards fire", () => {
  const missing = catalog();
  delete (missing.modules[0] as Partial<Catalog["modules"][number]>).study;
  assert.ok(codes(validateCatalog(missing)).includes("module.study"));

  const short = catalog();
  short.modules[0].study.keyTerms = short.modules[0].study.keyTerms.slice(0, 2);
  assert.ok(codes(validateCatalog(short)).includes("module.study"));

  const blankTerm = catalog();
  blankTerm.modules[0].study.keyTerms[0].term = "";
  assert.ok(codes(validateCatalog(blankTerm)).includes("module.study"));

  const fewCheat = catalog();
  fewCheat.modules[0].study.cheatLines = ["one line"];
  assert.ok(codes(validateCatalog(fewCheat)).includes("module.study"));

  const noRunBook = catalog();
  noRunBook.modules[0].study.runBook = [];
  assert.ok(codes(validateCatalog(noRunBook)).includes("module.study"));

  const noPointers = catalog();
  noPointers.modules[0].study.pointers = [];
  assert.ok(codes(validateCatalog(noPointers)).includes("module.study"));

  const badScheme = catalog();
  badScheme.modules[0].study.pointers = [{ label: "x", href: "javascript:alert(1)" }];
  assert.ok(codes(validateCatalog(badScheme)).includes("module.study"));
});

test("assertContentValid throws for an invalid catalog and passes for a clean one", () => {
  assert.throws(() => {
    const bad = catalog();
    bad.tracks[0].prereqs = ["T9"] as never;
    assertContentValid(bad);
  }, /content invalid/);
  assert.doesNotThrow(() => assertContentValid(clean));
});

function capstoneProject(over: Partial<AcademyProject> = {}): AcademyProject {
  return {
    id: "P0",
    stage: "capstone",
    trackId: "T1",
    title: "Capstone",
    demoSkill: "skill",
    brief: "brief",
    submissionPrompt: "prompt",
    checklist: ["one"],
    rubric: [
      { id: "a", criterion: "A", weight: 0.5, pass: "p", excellent: "e" },
      { id: "b", criterion: "B", weight: 0.5, pass: "p", excellent: "e" },
    ],
    prereqModuleIds: ["t1-m1"],
    capstoneKitId: "kit:t1-2026Q3",
    ...over,
  };
}

function kitFixture(over: Partial<CapstoneKit> = {}): CapstoneKit {
  return {
    id: "kit:t1-2026Q3",
    trackId: "T1",
    version: "v2026Q3",
    rotatedOn: "2026-09-01",
    verifiedAt: "2026-09-23",
    persona: "persona",
    dataset: "dataset",
    slos: ["one"],
    ambition: "ambition",
    ...over,
  };
}

function midProject(over: Partial<AcademyProject> = {}): AcademyProject {
  return { ...capstoneProject({ stage: "mid", capstoneKitId: undefined, ...over }) };
}

test("M6: a projects + kits + quests catalog validates clean", () => {
  const c = catalog({
    projects: [midProject()],
    capstoneKits: [kitFixture()],
    quests: [{ id: "q-one", title: "t", family: "f", prove: "p", rewardXp: 50, needs: { checkpoints: 1 } }],
  });
  assert.deepEqual(codes(validateCatalog(c)), [], "clean M6 additions, zero issues");
});

test("M6: capstone kit id and version format errors fire (FR-053)", () => {
  const c = catalog({
    projects: [midProject()],
    capstoneKits: [kitFixture({ id: "kit:t1-v2026Q3" })],
  });
  assert.ok(codes(validateCatalog(c)).includes("kit.id"));

  const c2 = catalog({
    projects: [midProject()],
    capstoneKits: [kitFixture({ version: "2026Q3" })],
  });
  assert.ok(codes(validateCatalog(c2)).includes("kit.version"));
});

test("M6: kit verifiedAt and rotatedOn must be parseable, SLOs non-empty", () => {
  const c = catalog({
    projects: [midProject()],
    capstoneKits: [kitFixture({ verifiedAt: "nope", rotatedOn: "nope", slos: [] })],
  });
  const set = codes(validateCatalog(c));
  assert.ok(set.includes("kit.verifiedAt"));
  assert.ok(set.includes("kit.rotatedOn"));
  assert.ok(set.includes("kit.slos"));
});

test("M6: project id shape and rubric weight-sum are enforced", () => {
  const badId = catalog({ projects: [midProject({ id: "cap-1" })] });
  assert.ok(codes(validateCatalog(badId)).includes("project.id"));

  const badWeights = catalog({
    projects: [
      midProject({
        rubric: [
          { id: "a", criterion: "A", weight: 0.4, pass: "p", excellent: "e" },
          { id: "b", criterion: "B", weight: 0.4, pass: "p", excellent: "e" },
        ],
      }),
    ],
  });
  assert.ok(codes(validateCatalog(badWeights)).includes("project.rubric"));

  const dup = catalog({ projects: [midProject(), midProject()] });
  assert.ok(codes(validateCatalog(dup)).includes("id.unique"));
});

test("M6: capstones must bind a known kit, carry prereqs, and be unique per track", () => {
  const noKit = catalog({ projects: [midProject({ stage: "capstone", capstoneKitId: undefined })] });
  assert.ok(codes(validateCatalog(noKit)).includes("project.kit"));

  const unknownKit = catalog({ projects: [capstoneProject({ capstoneKitId: "kit:t9-2026Q3" })] });
  assert.ok(codes(validateCatalog(unknownKit)).includes("project.kit"));

  const noPrereqs = catalog({ projects: [capstoneProject({ prereqModuleIds: [] })] });
  assert.ok(codes(validateCatalog(noPrereqs)).includes("project.prereq"));

  const twoCaps = catalog({
    projects: [capstoneProject(), midProject({ id: "P1", stage: "capstone", capstoneKitId: "kit:t1-2026Q3" })],
  });
  assert.ok(codes(validateCatalog(twoCaps)).includes("project.capstone"));
});

test("M6: quests need positive XP, a proven need, and unique ids", () => {
  const zeroXp = catalog({ quests: [{ id: "q-x", title: "t", family: "f", prove: "p", rewardXp: 0, needs: { checkpoints: 1 } }] });
  assert.ok(codes(validateCatalog(zeroXp)).includes("quest.xp"));

  const noNeed = catalog({ quests: [{ id: "q-x", title: "t", family: "f", prove: "p", rewardXp: 40, needs: {} }] });
  assert.ok(codes(validateCatalog(noNeed)).includes("quest.needs"));

  const dup = catalog({
    quests: [
      { id: "q-x", title: "a", family: "f", prove: "p", rewardXp: 40, needs: { artifacts: 1 } },
      { id: "q-x", title: "b", family: "f", prove: "p", rewardXp: 40, needs: { artifacts: 2 } },
    ],
  });
  assert.ok(codes(validateCatalog(dup)).includes("id.unique"));
});