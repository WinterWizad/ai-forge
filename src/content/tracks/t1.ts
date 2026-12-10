import type { ContentModule } from "@/types";

const VERIFIED = "2026-09-22";

export const t1Modules: ContentModule[] = [
  {
    id: "t1-m1",
    trackId: "T1",
    phase: "A",
    title: "What an LLM is (mental, not math)",
    outcome:
      "Explain why model output is unpredictable and what steering, measuring and governing mean in practice.",
    estMinutesPerSession: 10,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt:
      "One line: the loop an agent runs to answer a user — read, act, verify, repeat.",
    lessons: [
      {
        id: "t1-m1-l1",
        order: 1,
        title: "A probabilistic engine, not a lookup table",
        minutes: 5,
        oneLineArtifactPrompt:
          "Write one line distinguishing a lookup table from a probabilistic engine.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Same prompt, two different 'correct' answers: either the tool is broken or you are building on a probabilistic engine. It is the second one, and it changes everything downstream.",
          },
          {
            kind: "text",
            text: "MECHANISM — A cheatsheet returns the same byte for the same key, every time. A language model samples from a distribution over tokens — the same prompt can produce different, still-plausible answers. That difference is the whole profession: you are building on top of something that can be wrong in a surprising way.",
          },
          {
            kind: "diagram",
            src: "/content/diagrams/lookup-vs-sample.svg",
            alt: "A lookup table returns the same byte for the same key; a probabilistic model samples different plausible answers from the same prompt.",
            caption: "SEE IT — Lookup is deterministic; LLMs sample from a distribution.",
          },
          {
            kind: "code",
            lang: "pseudo",
            code: "DO IT — run the dial yourself.\ntemperature = 0.0   # same prompt -> same-ish answer (greedy)\ntemperature = 1.0   # samples: same prompt, different answers",
            caption: "Temperature is a dial on how wide the model samples.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — Treat every model output as unverified by default. Verification — not belief — is the core habit of an AI engineer.",
          },
        ],
      },
      {
        id: "t1-m1-l2",
        order: 2,
        title: "Steering, measuring, governing",
        minutes: 5,
        oneLineArtifactPrompt:
          "Name the three levers an AI engineer has over a model, in one line each.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — You cannot make an LLM deterministic. But you can hold unpredictability in a box with three levers — that box is the actual job.",
          },
          {
            kind: "text",
            text: "MECHANISM — Steering: prompts, schemas, tools — shape what the model attempts. Measuring: evals, golden sets, numeric checks — know how good the output is. Governing: permissions, budgets, gates — decide what the model is allowed to do under failure.",
          },
          {
            kind: "diagram",
            src: "/content/diagrams/three-levers.svg",
            alt: "Steering shapes what the model attempts, measuring scores how good the output is, governing decides what the model may do — together they hold unpredictable output in a box.",
            caption: "SEE IT — Steer, measure, govern: the three levers on an unpredictable engine.",
          },
          {
            kind: "example",
            title: "DO IT — The three levers on one tiny bot",
            body: "Steering: 'reply in valid JSON'. Measuring: a checker that scores 20 canned replies. Governing: 'never call a tool without approval'.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — In 2026 every serious build tracks these as concrete artifacts — a prompt file, an eval suite, a permission table — not vibes.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t1-m1-p1",
        kind: "mcq",
        prompt: "Same input, two different valid outputs: which property of a model is that?",
        options: [
          { text: "A bug in the SDK", correct: false },
          { text: "Sampling from a distribution", correct: true },
          { text: "Context window overflow", correct: false },
          { text: "A determinism promise", correct: false },
        ],
        hints: [
          "Different answers to one prompt is the signature of sampling.",
          "Deterministic tools return the same byte; models vote.",
        ],
        explode: "Models sample; the same prompt can legitimately produce different answers.",
        bloom: 2,
      },
      {
        id: "t1-m1-p2",
        kind: "mcq",
        prompt: "Which lever does a 'never call a tool without approval' rule pull?",
        options: [
          { text: "Measuring", correct: false },
          { text: "Governing", correct: true },
          { text: "Steering", correct: false },
          { text: "Sampling", correct: false },
        ],
        hints: ["Permission rules decide what the model may do.", "That is the governing box."],
        explode: "Permissions and budgets are governing — what the model is allowed to do.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t1-m1-c1",
      title: "m1 gate — the engine",
      items: [
        {
          id: "t1-m1-c1-i1",
          kind: "mcq",
          prompt: "A temperature of 0.0 most closely means:",
          options: [
            { text: "No token is ever emitted", correct: false },
            { text: "Widest possible sampling", correct: false },
            { text: "Greedy, most-likely-token decoding", correct: true },
            { text: "Random up to 0% chance of a token", correct: false },
          ],
          hints: ["Low temperature narrows the distribution.", "0.0 is fully deterministic pick-the-best."],
          explode: "Temperature 0 = greedy decoding; the model picks the most likely token.",
          bloom: 1,
        },
        {
          id: "t1-m1-c1-i2",
          kind: "mcq",
          prompt: "Why is 'verify output by defaults' the correct engineer attitude?",
          options: [
            { text: "Because outputs are guaranteed correct", correct: false },
            { text: "Because probabilistic output needs a check before trust", correct: true },
            { text: "Because evals cost too much", correct: false },
            { text: "Because the API is unreliable", correct: false },
          ],
          hints: ["Models are probabilistic; nothing is trustworthy by default.", "A check is cheap and converts a guess into data."],
          explode: "Treat output as unverified until a deterministic check confirms it.",
          bloom: 3,
        },
        {
          id: "t1-m1-c1-i3",
          kind: "mcq",
          prompt: "Order these into the standard agent loop: verify, act, read, repeat.",
          options: [
            { text: "act → verify → read → repeat", correct: false },
            { text: "read → act → verify → repeat", correct: true },
            { text: "verify → read → act → repeat", correct: false },
            { text: "repeat → verify → read → act", correct: false },
          ],
          hints: ["Start by taking in the goal.", "Finish by checking the result before looping."],
          explode: "read → act → verify → repeat is the minimum viable agent loop.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [11, 23, 47, 59],
      application: {
        brief: [
          "Paste one line that names the three levers an AI engineer pulls, in CAPS, in any order: STEER MEASURE GUARD.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "STEER", label: "STEER lever named", points: 1 },
            { re: "MEASURE", label: "MEASURE lever named", points: 1 },
            { re: "GUARD", label: "GUARD lever named", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "sampling", def: "choosing the next token from a probability distribution; same prompt can give different plausible answers" },
        { term: "temperature", def: "a dial on how wide the model samples — 0.0 is greedy/pick-the-best, 1.0 widens the bets" },
        { term: "steer · measure · govern", def: "the three levers: shape what the model attempts, score how good output is, gate what it may do" },
      ],
      cheatLines: [
        "A cheatsheet is deterministic; an LLM samples from a distribution.",
        "Output is unverified by default — check before you trust.",
        "You cannot fix unpredictability, but you can box it with steer/measure/govern.",
        "The agent loop is read → act → verify → repeat.",
      ],
      runBook: [
        "Replay the l1 dial demo mentally: temperature 0.0 vs 1.0 on the same prompt.",
        "Skim the OpenAI text-generation guide and write down what 'non-deterministic' means there.",
        "Write your own one-line agent loop and check it against read → act → verify → repeat.",
      ],
      pointers: [
        {
          label: "OpenAI — Text generation guide",
          href: "https://platform.openai.com/docs/guides/text-generation",
          why: "Canonical temperature and sampling guidance from the model card.",
        },
        {
          label: "OpenAI — Models & context limits",
          href: "https://platform.openai.com/docs/models",
          why: "Real context windows and token behavior, not benchmark hype.",
        },
        {
          label: "OpenCode — docs",
          href: "https://opencode.ai",
          why: "A concrete open-source agent CLI to study the loop in the wild.",
        },
      ],
    },
    fieldNotes: [
      { takeaway: "Teams treat every model output as unverified; verification is a habit, not a step.", source: "field note: agent team, 2026" },
      { takeaway: "Temperature is the first dial engineers touch and the last one they leave alone.", source: "field note: LLM apps team, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "2026 model cards (GPT-5.x / Gemini 3) + agent tooling conventions",
      whatChanged: "2026.09.5: full T1 rewrite — every lesson is a 5-move run (hook/mechanism/see-it/do-it/verify) with a study card per module.",
    },
  },
  {
    id: "t1-m2",
    trackId: "T1",
    phase: "A",
    title: "The agent CLI + session anatomy",
    outcome:
      "Start an agent session, run a prompt, read the message/part/event stream, and revert a change.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "The four things a session record contains and why each exists.",
    lessons: [
      {
        id: "t1-m2-l1",
        order: 1,
        title: "Sessions, messages, parts, events",
        minutes: 6,
        oneLineArtifactPrompt: "Write one line that distinguishes a message from a part from an event.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The agent's final summary said 'done, clean'. The event stream shows it wrote two files, called the network, and errored once. Which one do you trust?",
          },
          {
            kind: "text",
            text: "MECHANISM — A session is one continuous conversation. Inside it, messages carry roles (user, assistant, tool). A message has parts — text, reasoning, a tool call — and the whole thing is littered with events: started, tool-used, file-written, done. Reading this stream is how you know what the agent actually did, not what you imagine it did.",
          },
          {
            kind: "code",
            lang: "bash",
            code: "# start a session and watch the stream\nagent  # or: npx <agent-cli>\n> fix the type error in src/parse.ts\n[event] tool_call: read src/parse.ts\n[event] tool_result: 214 lines\n[event] edit: src/parse.ts\n[event] done",
            caption: "SEE IT — A typical agent event stream — the mental model for later tracks.",
          },
          {
            kind: "code",
            lang: "bash",
            code: "# DO IT — run your first prompt with the stream loud, then grep the trail\nagent -v\n> read src/parse.ts and name the type error\n[event] tool_call: read src/parse.ts\n[event] tool_result: 214 lines\ngrep \"\\[event\\]\" session.log | tail -5   # the ground truth",
            caption: "Your two moves: watch tools fire, then grep the recorded events.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — When something looks wrong, read events first. Tool results are ground truth; prose is salesmanship.",
          },
        ],
      },
      {
        id: "t1-m2-l2",
        order: 2,
        title: "Read the stream, revert a change",
        minutes: 5,
        oneLineArtifactPrompt: "The one command/action that undoes an agent's last edit — in one line.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — One 'small' refactor yesterday touched forty files. The agent was sure it was safe. You are sure you need a way to undo all of it in seconds.",
          },
          {
            kind: "text",
            text: "MECHANISM — Agents edit files, and edits can be wrong. Every serious agent CLI isolates work in a worktree or clean session so you can revert wholesale. Before trusting an agent with a repository, you learn the undo path by heart.",
          },
          {
            kind: "example",
            title: "SEE IT — The 10-second undo",
            body: "git stash (or the CLI's built-in revert) after an over-eager refactor. Reading the diff first tells you if a revert is even needed.",
          },
          {
            kind: "code",
            lang: "bash",
            code: "# DO IT — make undoing a reflex\ngit diff --stat          # SEE the blast radius first\ngit stash                # or: the CLI's one-shot revert\n# inspect the diff AFTER the revert\n git diff --stat | wc -l # expect 0 changes left",
            caption: "Read the diff, then revert — never the reverse.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — In 2026 agent CLIs ship sandboxed sessions by default — but nothing replaces knowing your own undo key.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t1-m2-p1",
        kind: "mcq",
        prompt: "Which of these is a 'message' in session anatomy?",
        options: [
          { text: "A single token", correct: false },
          { text: "A turn with a role (user / assistant / tool)", correct: true },
          { text: "The whole session file", correct: false },
          { text: "The model binary", correct: false },
        ],
        hints: ["Message = a turn carrying a role.", "A text stream and tool IDs live one level down."],
        explode: "Messages are role-carrying turns; parts and events live inside them.",
        bloom: 1,
      },
      {
        id: "t1-m2-p2",
        kind: "mcq",
        prompt: "You trust an agent edited the right file. Best first check?",
        options: [
          { text: "Read the tool_result / event stream", correct: true },
          { text: "Rename the file", correct: false },
          { text: "Ask the model if it is sure", correct: false },
          { text: "Deploy immediately", correct: false },
        ],
        hints: ["Observability over belief.", "Ground truth came through a tool result."],
        explode: "Events carry ground truth; read them before trusting output.",
        bloom: 3,
      },
    ],
    checkpoint: {
      id: "t1-m2-c1",
      title: "m2 gate — session anatomy",
      items: [
        {
          id: "t1-m2-c1-i1",
          kind: "mcq",
          prompt: "A session is:",
          options: [
            { text: "One continuous conversation with its messages/events", correct: true },
            { text: "A model's weights on disk", correct: false },
            { text: "A single API call", correct: false },
            { text: "The prompt file", correct: false },
          ],
          hints: ["One conversation, many turns.", "Messages/parts/events all hang off it."],
          explode: "A session bundles the whole conversation and its event trail.",
          bloom: 1,
        },
        {
          id: "t1-m2-c1-i2",
          kind: "mcq",
          prompt: "An agent overwrote two files you needed. Fastest safe recovery?",
          options: [
            { text: "Restore from the session worktree / revert", correct: true },
            { text: "Rewrite the files from memory", correct: false },
            { text: "Ask the agent to explain itself", correct: false },
            { text: "Do nothing and ship", correct: false },
          ],
          hints: ["Isolation gives a clean undo path.", "Trust the worktree, not the explanation."],
          explode: "Sandbox/worktree isolation makes bulk reverts instant and safe.",
          bloom: 2,
        },
        {
          id: "t1-m2-c1-i3",
          kind: "mcq",
          prompt: "Which stream is the source of ground truth for what the agent did?",
          options: [
            { text: "The event/tool-result stream", correct: true },
            { text: "The agent's final summary", correct: false },
            { text: "The user's memory", correct: false },
            { text: "The README", correct: false },
          ],
          hints: ["Prose summarizes; streams record.", "A tool_result is evidence."],
          explode: "Events and tool results are ground truth; summaries are marketing.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [13, 29, 41, 67],
      application: {
        brief: [
          "Paste three short lines, one per anatomy concept you met in the session: a message, one part, and the event that recorded the tool result. Use the words message, part and event.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)message", label: "a message named", points: 1 },
            { re: "(?i)\\bpart\\b", label: "a part named", points: 1 },
            { re: "(?i)\\bevent\\b", label: "an event named", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "session", def: "one continuous conversation, bundling every message, part, and event" },
        { term: "message vs part", def: "a message is a role-carrying turn; parts (text, reasoning, tool call) live inside it" },
        { term: "event", def: "a recorded thing that happened — tool called, file written, done — the ground truth" },
        { term: "worktree / sandbox", def: "an isolated workspace whose damage is wholesale revertable" },
      ],
      cheatLines: [
        "Summary is marketing; the event stream is evidence.",
        "Ground truth comes from tool results, never from the model's summary.",
        "Learn the undo path before the first agent touches real code.",
        "Isolation (worktree/sandbox) makes a bad agent edit a local, revertable event.",
      ],
      runBook: [
        "Run one prompt in an agent CLI with verbosity on.",
        "Export the session log; name the roles, parts, and events you saw.",
        "Make one edit, then revert it and confirm the diff is clean.",
      ],
      pointers: [
        {
          label: "OpenCode — docs",
          href: "https://opencode.ai",
          why: "Sessions and event streams in a real open-source agent CLI.",
        },
        {
          label: "Git — official documentation",
          href: "https://git-scm.com/doc",
          why: "The revert/stash/worktree commands behind the undo path.",
        },
      ],
    },
    fieldNotes: [
      { takeaway: "Teams paste event streams into bug reports; the stream, not the summary, resolves blame.", source: "field note: platform team, 2026" },
      { takeaway: "The revert path is rehearsed before the first agent touches real code.", source: "field note: SRE, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "opencode/agent-CLI session model, 2026",
      whatChanged: "2026.09.5: full T1 rewrite — every lesson is a 5-move run (hook/mechanism/see-it/do-it/verify) with a study card per module.",
    },
  },
  {
    id: "t1-m3",
    trackId: "T1",
    phase: "B",
    title: "Context — the living memory of a session",
    outcome:
      "Treat context as a budget: understand the window, why models forget, and how chunking/retrieval help.",
    estMinutesPerSession: 10,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: the two ways a session runs out of useful context.",
    lessons: [
      {
        id: "t1-m3-l1",
        order: 1,
        title: "Budget — the window you never see",
        minutes: 5,
        oneLineArtifactPrompt: "Write one line naming what happens when a session exceeds its token limit.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Instructions given 2,000 tokens ago. An hour later the bot 'forgets' them. Not malice — the window rolled.",
          },
          {
            kind: "text",
            text: "MECHANISM — Every call you make spends context. Models hold a window — tens of thousands to millions of tokens in 2026 — and early content degrades or is evicted as new content arrives. 'It forgot the instructions' is usually the window rolling, not malice. Design for a budget: keep the important instructions near the end or re-inject them per turn.",
          },
          {
            kind: "code",
            lang: "pseudo",
            code: "# what fits is a policy problem, not a math problem\ncontext_budget = model.max_tokens\nprompt_cost   = summarize(instructions) + examples + user_scoped_data\nassert prompt_cost <= 0.8 * context_budget",
            caption: "SEE IT — Budget discipline: reserve headroom for the answer.",
          },
          {
            kind: "code",
            lang: "bash",
            code: "# DO IT — audit your own prompt's cost in seconds\nwc -w instructions.md examples.md user.txt   # ~1 token per 0.75 words\n# if your input is above ~80% of the window, trim or chunk",
            caption: "A word count is a cheap token audit.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — Model cards list real context limits. Check before you design memory, not after it fails.",
          },
        ],
      },
      {
        id: "t1-m3-l2",
        order: 2,
        title: "Chunk, retrieve, forget deliberately",
        minutes: 5,
        oneLineArtifactPrompt: "One line describing deliberate forgetting in a long-running session.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — A 40,000-line docs site. Stuff it all into every call? Slow, expensive, and it makes answers worse. There is a better move.",
          },
          {
            kind: "text",
            text: "MECHANISM — The fix for a small window is not more tokens — it is selective attention. Chunk the corpus, retrieve only what this turn needs, and let the rest drop. Deliberate forgetting keeps answers fast, cheap, and current.",
          },
          {
            kind: "example",
            title: "SEE IT — The support-bot trick",
            body: "Do not stuff 40k lines of docs in. Ship a search index, embed the top-3 hits, cite them, and drop the rest. Richer isn't better; relevant is better.",
          },
          {
            kind: "code",
            lang: "bash",
            code: "# DO IT — top-k retrieval in its simplest form\nrg -l -i \"price\" docs/ | head -3    # grep as retrieval\n# a real system does the same with vectors: embed + top-k + cite",
            caption: "Retrieve only what this turn needs; forget the rest on purpose.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — RAG in 2026 is a numbers game — you quote the chunk you retrieved, so the eval is checkable.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t1-m3-p1",
        kind: "mcq",
        prompt: "A session 'forgot' instructions given 2k tokens ago. Most likely cause:",
        options: [
          { text: "The window rolled as new content arrived", correct: true },
          { text: "The model is broken", correct: false },
          { text: "A network glitch erased memory", correct: false },
          { text: "Sampling random noise", correct: false },
        ],
        hints: ["Memory is a rolling window.", "Old content degrades or evicts."],
        explode: "Rolling windows evict early content; that is why re-injection exists.",
        bloom: 2,
      },
      {
        id: "t1-m3-p2",
        kind: "mcq",
        prompt: "Best answer for a bot that must answer from a 40k-line docs site?",
        options: [
          { text: "Concatenate all docs into every call", correct: false },
          { text: "Retrieve the top-k relevant chunks and cite them", correct: true },
          { text: "Drop docs entirely", correct: false },
          { text: "Ask the user to search manually", correct: false },
        ],
        hints: ["Context is a budget; fill it selectively.", "Citations keep the answer checkable."],
        explode: "Selective retrieval beats maximal context injection.",
        bloom: 3,
      },
    ],
    checkpoint: {
      id: "t1-m3-c1",
      title: "m3 gate — context budget",
      items: [
        {
          id: "t1-m3-c1-i1",
          kind: "mcq",
          prompt: "Reserving ~20% headroom in a context window:",
          options: [
            { text: "Leaves room for the model's answer & tools", correct: true },
            { text: "Wastes money with no benefit", correct: false },
            { text: "Invalidates the model", correct: false },
            { text: "Only matters for images", correct: false },
          ],
          hints: ["The window holds input AND output.", "Output/tool ids need space."],
          explode: "Input + output share the window; headroom keeps answers complete.",
          bloom: 2,
        },
        {
          id: "t1-m3-c1-i2",
          kind: "mcq",
          prompt: "'Deliberate forgetting' means:",
          options: [
            { text: "Choosing what NOT to put in context", correct: true },
            { text: "Deleting the model", correct: false },
            { text: "Clearing your sentences", correct: false },
            { text: "Randomly dropping tokens", correct: false },
          ],
          hints: ["Selective attention is the point.", "Less, relevant context beats maximal."],
          explode: "Deliberate forgetting = keeping only what this turn needs.",
          bloom: 2,
        },
        {
          id: "t1-m3-c1-i3",
          kind: "mcq",
          prompt: "Where do you find the real context limit to design against?",
          options: [
            { text: "The model card", correct: true },
            { text: "A blog's benchmark table", correct: false },
            { text: "The author's LinkedIn", correct: false },
            { text: "The largest prompt you can type", correct: false },
          ],
          hints: ["Official documentation carries the number.", "Advertised benchmarks are not contract limits."],
          explode: "The model card is the contract; check it before designing memory.",
          bloom: 1,
        },
      ],
      passBar: 0.75,
      seedPool: [17, 31, 53, 61],
      application: {
        brief: [
          "Paste one line naming the two ways a session runs out of useful context, in CAPS; any order: TOKEN (window overflow) and FORGET (retrieval/memory loss).",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "TOKEN", label: "token-budget failure named", points: 1 },
            { re: "FORGET", label: "forgetting failure named", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "context window", def: "the finite token span a model attends to — early content degrades or evicts" },
        { term: "token budget", def: "treating context like money: input plan + headroom <= ~0.8 of the window" },
        { term: "retrieval (RAG)", def: "chunk a corpus, retrieve top-k for this turn, quote it so it is checkable" },
        { term: "deliberate forgetting", def: "choosing what NOT to put in context so answers stay fast, cheap, and current" },
      ],
      cheatLines: [
        "Memory is a rolling window; 'forgot mid-session' = the window rolled.",
        "Reserve ~20% headroom; input + output share the window.",
        "Richer is not better — relevant is better.",
        "Retrieve the chunk, quote it; then the eval has a ground truth.",
      ],
      runBook: [
        "Audit one real prompt's cost with a word count vs the model's window.",
        "Trim instructions to the last-turn essentials; re-inject per turn.",
        "Build a grep-based top-3 retrieval over your own notes and write the three cited hits.",
      ],
      pointers: [
        {
          label: "OpenAI — Text generation guide",
          href: "https://platform.openai.com/docs/guides/text-generation",
          why: "Context window mechanics and how to think about tokens.",
        },
        {
          label: "OpenAI — Models & context limits",
          href: "https://platform.openai.com/docs/models",
          why: "The official per-model context window numbers.",
        },
        {
          label: "LangChain — RAG patterns",
          href: "https://python.langchain.com",
          why: "Reference implementations of chunk → embed → top-k → cite.",
        },
      ],
    },
    fieldNotes: [
      { takeaway: "Teams re-inject critical instructions per turn instead of praying the window holds.", source: "field note: agent infra, 2026" },
      { takeaway: "Context spend is metered like money in production; budgets are reviewed weekly.", source: "field note: platform team, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "2026 model-card context windows + RAG conventions",
      whatChanged: "2026.09.5: full T1 rewrite — every lesson is a 5-move run (hook/mechanism/see-it/do-it/verify) with a study card per module.",
    },
  },
  {
    id: "t1-m4",
    trackId: "T1",
    phase: "B",
    title: "Evals 101 — the first numeric habit",
    outcome:
      "Turn a vibe into a number: golden sets, binary checks, and a score that ships with the artifact.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: what a golden set is and the one metric you would start with.",
    lessons: [
      {
        id: "t1-m4-l1",
        order: 1,
        title: "A golden set beats a vibe",
        minutes: 6,
        oneLineArtifactPrompt: "One line defining a golden set with a pass/fail rule.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — 'It feels smarter now.' A senior engineer says the same sentence as a developer, but one of them is about to ask for the number.",
          },
          {
            kind: "text",
            text: "MECHANISM — An eval is a set of inputs with expected behavior plus a checker that scores the outputs. A golden set is your small, precious, hand-checked sample — often 20–100 cases. 'Feels better' is not a shipping metric; '91% on the golden set, 3 regressions' is.",
          },
          {
            kind: "code",
            lang: "json",
            code: '{ "case": "extract the date from Q3 shipped on Sept 4",\n  "expect": { "date": "2026-09-04" } }',
            caption: "SEE IT — One golden case: input, expected output.",
          },
          {
            kind: "code",
            lang: "pseudo",
            code: "# DO IT — write 5 cases, one binary rule each\ncase 1  \"Q3 shipped on Sept 4\"          rule: output contains \"Sept\"\ncase 2  \"launch pushed to 2026-09-04\"  rule: output matches YYYY-MM-DD\ncase 3  \"unknown\"                      rule: output says its unsure\n# score = passes / 5 — write it down, re-run on every change",
            caption: "Binary rules are enough to catch regressions.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — Start tiny. One golden case with one binary checker beats twenty cases with zero checkers.",
          },
        ],
      },
      {
        id: "t1-m4-l2",
        order: 2,
        title: "Even a joke model gets a score",
        minutes: 5,
        oneLineArtifactPrompt: "A one-line metric definition (pass rate) and how you'd compute it.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — A toy bot with zero production users still deserves a score. The habit, not the size, is what you are training.",
          },
          {
            kind: "text",
            text: "MECHANISM — The eval habit starts on day one. A toy bot gets: 20 prompts, a pass/fail rule per prompt, and a pass rate. Then every change re-runs the same set. The moment the number moves, you have evidence instead of opinion.",
          },
          {
            kind: "example",
            title: "SEE IT — Toybot pass rate",
            body: "Before: 14/20 (70%). After adding a system prompt: 17/20 (85%). The change was good — now you know, and the note says so.",
          },
          {
            kind: "code",
            lang: "bash",
            code: "# DO IT — count a 5-case score, no model needed\npython3 - <<'PY'\ncases = [\"hi anything\", \"ask clearly\", \"1+1 say 2\", \"keep it short\", \"no url no key\"]\nok = sum(1 for c in cases if len(c) < 20)\nprint(f\"pass rate: {ok}/{len(cases)}\")\nPY",
            caption: "A pass rate is a fraction and a percentage — reproducible, auditable.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 practice: golden sets + deterministic binary checks are the default; LLM judges exist but are second readers, never the sole score.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t1-m4-p1",
        kind: "mcq",
        prompt: "A golden set is:",
        options: [
          { text: "Hand-checked input/expected pairs with a checker", correct: true },
          { text: "Random training data", correct: false },
          { text: "The model's training loss", correct: false },
          { text: "A prompt template", correct: false },
        ],
        hints: ["Small, precious, ground-truth cases.", "A checker turns them into a score."],
        explode: "A golden set = curated, expected-output cases + a scoring rule.",
        bloom: 1,
      },
      {
        id: "t1-m4-p2",
        kind: "mcq",
        prompt: "Which sentence belongs in a real eval note?",
        options: [
          { text: "17/20 pass on the golden set (was 70%)", correct: true },
          { text: "It feels much smarter now", correct: false },
          { text: "The model wrote good answers", correct: false },
          { text: "No change needed", correct: false },
        ],
        hints: ["Numbers reproduce; vibes do not.", "Cite the set and the pass rate."],
        explode: "A reproducible fraction is evidence; adjectives are not.",
        bloom: 3,
      },
    ],
    checkpoint: {
      id: "t1-m4-c1",
      title: "m4 gate — eval habit",
      items: [
        {
          id: "t1-m4-c1-i1",
          kind: "mcq",
          prompt: "The eval habit means:",
          options: [
            { text: "Always have a measurable check before trusting change", correct: true },
            { text: "Only evaluate at the end of a project", correct: false },
            { text: "Trust benchmarks others publish", correct: false },
            { text: "Keep the model unmeasured to avoid stress", correct: false },
          ],
          hints: ["Measure early and re-run on every change.", "Your golden set is your ground truth."],
          explode: "The habit is measure-first, re-run-every-change.",
          bloom: 2,
        },
        {
          id: "t1-m4-c1-i2",
          kind: "mcq",
          prompt: "Tiny starter eval for a toy bot should be:",
          options: [
            { text: "20 cases with binary pass/fail rules and a pass rate", correct: true },
            { text: "A 10k-row regression dataset", correct: false },
            { text: "No eval until production", correct: false },
            { text: "A hallway conversation", correct: false },
          ],
          hints: ["Start tiny but real.", "Binary rules are enough to catch regressions."],
          explode: "A small golden set + pass rate is the correct first eval.",
          bloom: 2,
        },
        {
          id: "t1-m4-c1-i3",
          kind: "mcq",
          prompt: "Why are deterministic checks preferred as the primary score?",
          options: [
            { text: "They are reproducible and auditable offline", correct: true },
            { text: "They are the most creative", correct: false },
            { text: "They need no golden set", correct: false },
            { text: "They run on the model's hardware", correct: false },
          ],
          hints: ["Deterministic = same input, same score.", "Auditable and offline are design goals here."],
          explode: "Deterministic scores reproduce, audit, and run offline — LLM judges only assist.",
          bloom: 3,
        },
      ],
      passBar: 0.75,
      seedPool: [19, 37, 43, 71],
      application: {
        brief: [
          "Paste your toy-eval score line: the pass fraction (for example 4/5) AND the percentage (for example 80%). Name the golden set in the same line.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "\\d+/\\d+", label: "a pass fraction appears", points: 2 },
            { re: "\\d+%", label: "a percentage appears", points: 1 },
            { re: "(?i)golden", label: "the golden set is named", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "golden set", def: "a small, hand-checked sample of input/expected pairs you score against" },
        { term: "pass rate", def: "passes / total — the fraction and percentage that ships with each change" },
        { term: "binary check", def: "a deterministic pass/fail rule per case — reproducible and auditable offline" },
        { term: "regression", def: "a case that passed before and fails now — the thing evals exist to catch" },
      ],
      cheatLines: [
        "Feels better is not a number; '91% on the golden set' is.",
        "Start tiny: 5–20 cases, one binary rule each, a pass rate.",
        "Re-run the SAME set on every change, or the number is fiction.",
        "LLM judges are second readers, never the sole score.",
      ],
      runBook: [
        "Write 5 golden cases with expected outputs.",
        "Apply one binary pass/fail rule to each and compute the pass rate.",
        "Change one prompt, re-run the same set, and record the delta.",
      ],
      pointers: [
        {
          label: "OpenAI — Evals (GitHub)",
          href: "https://github.com/openai/evals",
          why: "The canonical open-source eval framework and taxonomy.",
        },
        {
          label: "Anthropic — Evaluating AI agents",
          href: "https://www.anthropic.com/engineering/evaluating-ai-agents",
          why: "Why golden sets beat vibes for agent behavior.",
        },
      ],
    },
    fieldNotes: [
      { takeaway: "Golden sets are guarded like code; a regression is a pull-request review event.", source: "field note: eval squad, 2026" },
      { takeaway: "A 'score went up' claim always arrives with the set and re-run command attached.", source: "field note: ML eng, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "2026 eval/observability conventions",
      whatChanged: "2026.09.5: full T1 rewrite — every lesson is a 5-move run (hook/mechanism/see-it/do-it/verify) with a study card per module.",
    },
  },
  {
    id: "t1-m5",
    trackId: "T1",
    phase: "C",
    title: "Permissions & the worktree",
    outcome:
      "Explain why agents are gated, apply ask/allow/deny, and isolate agent work in a worktree.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: why an agent needs ask/allow/deny and not just 'yes'.",
    lessons: [
      {
        id: "t1-m5-l1",
        order: 1,
        title: "Ask, allow, deny",
        minutes: 6,
        oneLineArtifactPrompt: "One line for each: what ask, allow, and deny protect you from.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — An agent once 'helpfully' sent a stray credential from a log to a pastebin to debug it. You are about to learn why that should be impossible.",
          },
          {
            kind: "text",
            text: "MECHANISM — An agent can act on your behalf, which means it can act against you. Permissions put a gate on actions: ask (prompt me first), allow (permitted by default), deny (blocked outright). Think of it as sudo for paragraphs — narrow, reversible, audited.",
          },
          {
            kind: "diagram",
            src: "/content/diagrams/permission-gate.svg",
            alt: "An agent action passes a gate that answers ask, allow, or deny before it executes — consent is narrow, reversible, audited.",
            caption: "SEE IT — Every action crosses a gate: ask, allow, or deny.",
          },
          {
            kind: "code",
            lang: "json",
            code: '# DO IT — write your own table\n{\n  "read<worktree>": "allow",\n  "edit<src>": "ask",\n  "network": "deny",\n  "delete": "deny"\n}',
            caption: "A minimal permission table for a coding agent.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — Default-deny is the only posture that scales. Every 'ask' you grant starts as a deny.",
          },
        ],
      },
      {
        id: "t1-m5-l2",
        order: 2,
        title: "Why agents are gated at all",
        minutes: 5,
        oneLineArtifactPrompt: "One line: the failure that permissions exist to contain.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Models can be confidently wrong: a tool call that deletes a folder, an edit that breaks the build, a network call that leaks a key. Gating is the difference between an accident and a catastrophe.",
          },
          {
            kind: "text",
            text: "MECHANISM — Agents are gated because models can be confidently wrong: a tool call that deletes a folder, an edit that breaks the build, a network call that leaks a key. Gating turns 'model choice' into 'human consent' at the one action that matters. Combined with a worktree, a bad agent action is a local, revertable event — not a remote catastrophe.",
          },
          {
            kind: "example",
            title: "SEE IT — The near-miss",
            body: "An agent sees a stray secret in a log and 'helpfully' sends it to a pastebin to debug. With network=deny, nothing leaves. The habit: gate first, ask later.",
          },
          {
            kind: "code",
            lang: "bash",
            code: "# DO IT — isolate before the first edit\ngit worktree add ../agent-playground -b agent-demo   # fresh, safe branch\n# run the agent inside; when it goes wrong:\ngit worktree remove ../agent-playground               # delete the whole event",
            caption: "A worktree makes a bad agent edit a local, revertable event.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 agent frameworks ship permission prompts by default, and security reviews check the table, not the model.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t1-m5-p1",
        kind: "mcq",
        prompt: "'ask' in ask/allow/deny means:",
        options: [
          { text: "Prompt the human before the action", correct: true },
          { text: "The model asks itself", correct: false },
          { text: "Block the action forever", correct: false },
          { text: "Run it silently", correct: false },
        ],
        hints: ["Consent at the point of action.", "Narrow and reversible."],
        explode: "Ask inserts a human consent check before the action.",
        bloom: 1,
      },
      {
        id: "t1-m5-p2",
        kind: "mcq",
        prompt: "Worst default posture for a fresh agent?",
        options: [
          { text: "Allow everything, log nothing", correct: true },
          { text: "Default-deny with a narrow allow list", correct: false },
          { text: "Ask on the first few actions", correct: false },
          { text: "Read-only first", correct: false },
        ],
        hints: ["Scoping is what protects you.", "Broad implicit trust is the failure."],
        explode: "Default-allow with no logs is how permissions fail safely the least.",
        bloom: 3,
      },
    ],
    checkpoint: {
      id: "t1-m5-c1",
      title: "m5 gate — permission reflex",
      items: [
        {
          id: "t1-m5-c1-i1",
          kind: "mcq",
          prompt: "A worktree gives you:",
          options: [
            { text: "An isolated place whose damage is revertable", correct: true },
            { text: "A persistent database of prompts", correct: false },
            { text: "A faster model", correct: false },
            { text: "Automatic deployment", correct: false },
          ],
          hints: ["Damage containment.", "Undo without touching production."],
          explode: "Worktrees isolate agent edits so failures are local and revertable.",
          bloom: 2,
        },
        {
          id: "t1-m5-c1-i2",
          kind: "mcq",
          prompt: "An agent tries to POST your .env to a pastebin. Correct first defense:",
          options: [
            { text: "network: deny in the permission table", correct: true },
            { text: "Tell the model to be careful", correct: false },
            { text: "Delete the pastebin", correct: false },
            { text: "Rebuild the model", correct: false },
          ],
          hints: ["The gate is mechanical, not a promise.", "Outbound network is a permission, not a discussion."],
          explode: "Deny outbound network mutations; never rely on the model's good mood.",
          bloom: 2,
        },
        {
          id: "t1-m5-c1-i3",
          kind: "mcq",
          prompt: "The permission reflex means every new capability starts as:",
          options: [
            { text: "Deny, then explicitly narrow allow", correct: true },
            { text: "Allow, then reconsider later", correct: false },
            { text: "Unobserved", correct: false },
            { text: "Written in a wiki only", correct: false },
          ],
          hints: ["Least privilege.", "Explicit is the only safe grant."],
          explode: "Least-privilege: narrow, explicit, and auditable grants.",
          bloom: 3,
        },
      ],
      passBar: 0.75,
      seedPool: [23, 43, 59, 73],
      application: {
        brief: [
          "Paste a permission table as three lines using the mode tokens in CAPS: ALLOW for a file read, ASK for an edit, DENY for an outbound network post.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "ALLOW", label: "read allowed", points: 1 },
            { re: "ASK", label: "edit asks", points: 1 },
            { re: "DENY", label: "network denied", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "ask / allow / deny", def: "the three gate modes: human prompt, permitted, or blocked outright" },
        { term: "default-deny", def: "every capability starts denied; an allow is an explicit, narrow grant" },
        { term: "least privilege", def: "grant exactly what the task needs and nothing more" },
        { term: "worktree / sandbox", def: "isolated workspace that turns a bad agent action into a local, revertable event" },
      ],
      cheatLines: [
        "An agent that acts may act against you — that is why gates exist.",
        "Default-deny scales; default-allow fails the least safely.",
        "Every 'ask' you grant starts as a deny.",
        "The permission table is an ACL, not a wish.",
      ],
      runBook: [
        "Write a permission table: file-read allow, edit ask, network deny, delete deny.",
        "Request an edit and a network action; capture the prompts/results.",
        "Isolate work in a worktree and confirm the denied action produced no side effect.",
      ],
      pointers: [
        {
          label: "Git — worktree documentation",
          href: "https://git-scm.com/doc",
          why: "The command that makes agent damage local and revertable.",
        },
        {
          label: "MCP — Model Context Protocol",
          href: "https://modelcontextprotocol.io/",
          why: "The open standard for scoping which tools an agent may touch.",
        },
        {
          label: "OpenCode — docs",
          href: "https://opencode.ai",
          why: "Ask/allow/deny permission gates in a real agent CLI.",
        },
      ],
    },
    fieldNotes: [
      { takeaway: "Security reviews read the permission table as if it were an ACL — and it is.", source: "field note: appsec, 2026" },
      { takeaway: "Teams rotate which file paths agents may edit each sprint.", source: "field note: platform team, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "2026 agent permission/prompt conventions",
      whatChanged: "2026.09.5: full T1 rewrite — every lesson is a 5-move run (hook/mechanism/see-it/do-it/verify) with a study card per module.",
    },
  },
  {
    id: "t1-m6",
    trackId: "T1",
    phase: "C",
    title: "First deploy",
    outcome:
      "Ship a hello-world agent endpoint, and narrate its trace: the P0 founding artifact.",
    estMinutesPerSession: 15,
    sessionsPerWeek: 2,
    oneLineArtifactPrompt: "One line describing the endpoint you shipped and one way you know it works.",
    lessons: [
      {
        id: "t1-m6-l1",
        order: 1,
        title: "Hello-world agent endpoint",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what your endpoint accepts, does, and returns.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Day 30 'demo day' deploys fail in public. Day-one boring deploys teach the pipeline before cleverness hides it. Choose boring on day one.",
          },
          {
            kind: "text",
            text: "MECHANISM — The first deploy is deliberately boring: a single route that takes text, calls a model, returns text. Boring is the point — it forces the pipeline (build, run, deploy) once, on a real artifact, before anything clever. Add a health route and a one-line log; that is a shippable day-one endpoint.",
          },
          {
            kind: "code",
            lang: "bash",
            code: "GET /echo?q=hello  -> 200 {\"reply\": \"hello!\", \"model\": \"...\"}\nGET /health       -> 200 {\"ok\": true}",
            caption: "SEE IT — The whole day-one surface.",
          },
          {
            kind: "code",
            lang: "bash",
            code: "# DO IT — prove it answers outside your machine\ncurl -s <your-public-url>/health      # -> {\"ok\": true}\ncurl -s <your-public-url>/echo?q=hi   # -> {\"reply\": \"hi\"}",
            caption: "Reachable from outside your machine is the bar.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — Deploy to a real target the first day. Local-only 'deploys' teach nothing about the failure class that matters.",
          },
        ],
      },
      {
        id: "t1-m6-l2",
        order: 2,
        title: "Trace narration — the P0 artifact",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what a trace narration makes you see that a passing test hides.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — 'I can't show what my agent actually did' is the #1 dropout line at this academy. The narrated trace is the antidote.",
          },
          {
            kind: "text",
            text: "MECHANISM — P0 is not 'the endpoint runs'. It is a 3-minute narration of one real trace: start a session, watch the tool loop, read the events, and explain one moment where the model almost steered wrong — and how the loop or permission caught it. This is the artifact that kills the 'I can't' dropout barrier and starts the eval habit.",
          },
          {
            kind: "diagram",
            src: "/content/diagrams/agent-loop.svg",
            alt: "The agent loop: read the user's message, act with a tool, verify the result, repeat, with permissions sitting between act and repeat.",
            caption: "SEE IT — The read-act-verify loop — a trace narration makes it visible.",
          },
          {
            kind: "example",
            title: "DO IT — Ninety seconds in a good narration",
            body: "'…the agent read my message, called web_search, got a 429, retried with backoff, and then gated the edit on my approval. The permission prompt is where I realize the loop is working for me, not against me.'",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — Portfolio-grade artifacts in 2026 carry a provenance footer: model, kit, date, score. Your P0 starts it.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t1-m6-p1",
        kind: "mcq",
        prompt: "P0 artifact 'first deploy' is best defined as:",
        options: [
          { text: "A deployed endpoint PLUS a narrated real trace", correct: true },
          { text: "A README with screenshots", correct: false },
          { text: "A blog post", correct: false },
          { text: "A local notebook run", correct: false },
        ],
        hints: ["Deployed + observable.", "Narration proves you read the trace."],
        explode: "P0 = deployed endpoint + narrated trace; local runs don't count.",
        bloom: 2,
      },
      {
        id: "t1-m6-p2",
        kind: "mcq",
        prompt: "Why deploy first-day rather than later?",
        options: [
          { text: "It surfaces the real failure class early", correct: true },
          { text: "It makes the demo shorter", correct: false },
          { text: "The model is faster in production", correct: false },
          { text: "Certificates write themselves", correct: false },
        ],
        hints: ["Deployment failure is a different beast.", "The loop includes ship."],
        explode: "First-day deploys force pipeline reality before cleverness buries it.",
        bloom: 3,
      },
    ],
    checkpoint: {
      id: "t1-m6-c1",
      title: "m6 gate — ship it",
      items: [
        {
          id: "t1-m6-c1-i1",
          kind: "mcq",
          prompt: "A deploy is only 'done' when:",
          options: [
            { text: "A real endpoint answers outside your machine", correct: true },
            { text: "The code compiles locally", correct: false },
            { text: "The PR is open", correct: false },
            { text: "The model card is read", correct: false },
          ],
          hints: ["Reachable elsewhere = deployed.", "Local compile is necessary, not sufficient."],
          explode: "Reachable from outside your machine is the bar; compile is not.",
          bloom: 2,
        },
        {
          id: "t1-m6-c1-i2",
          kind: "mcq",
          prompt: "The strongest single proof your agent loop worked:",
          options: [
            { text: "A narrated trace with event-level evidence", correct: true },
            { text: "You saw the model reply quickly", correct: false },
            { text: "The CI badge is green", correct: false },
            { text: "A teammate trusted it once", correct: false },
          ],
          hints: ["Show the stream, not the summary.", "Event evidence reproduces."],
          explode: "Event-level quotes from a real trace are the reproducible proof.",
          bloom: 3,
        },
        {
          id: "t1-m6-c1-i3",
          kind: "mcq",
          prompt: "The founding artifact habit that later tracks build on:",
          options: [
            { text: "Demo → measure → narrate the trace", correct: true },
            { text: "Skip demos to save time", correct: false },
            { text: "Keep artifacts private forever", correct: false },
            { text: "Only ship at the capstone", correct: false },
          ],
          hints: ["The habit is public-by-default, measured, and narrated.", "Everything after builds on this loop."],
          explode: "Founding habit = every artifact gets demoed, measured, and trace-narrated.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [29, 47, 61, 83],
      application: {
        brief: [
          "Paste the two-line proof your loop worked: a 2xx HTTP status your endpoint returned (for example 200) and one line naming the endpoint or health route you called.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "2\\d\\d", label: "an HTTP 2xx status appears", points: 2 },
            { re: "(?i)(health|endpoint|deploy)", label: "a deploy target is named", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "P0 artifact", def: "the first proof artifact: a deployed endpoint plus a narrated real trace" },
        { term: "trace narration", def: "a 3-minute spoken walkthrough of one real session, event by event, with a near-miss" },
        { term: "health check", def: "a route like /health returning a 2xx — the minimum signal it is alive" },
        { term: "provenance footer", def: "model + kit + date + score on every artifact, so claims are checkable" },
      ],
      cheatLines: [
        "Local compile is necessary, not sufficient — reachable elsewhere is deployed.",
        "A passing test hides what a narrated trace reveals.",
        "P0 = deployed endpoint + narrated trace; local runs don't count.",
        "Every artifact carries a provenance footer: model, kit, date, score.",
      ],
      runBook: [
        "Deploy a one-route echo endpoint to a reachable target.",
        "Call /health and one real input; capture the 2xx responses.",
        "Narrate one real trace for 3 minutes: events, tool loop, and one near-miss.",
      ],
      pointers: [
        {
          label: "OpenCode — docs",
          href: "https://opencode.ai",
          why: "Replaying and narrating a real session trace.",
        },
        {
          label: "OpenAI — Models",
          href: "https://platform.openai.com/docs/models",
          why: "The model id to pin in your provenance footer.",
        },
      ],
    },
    fieldNotes: [
      { takeaway: "Mock demos never made it past the first all-hands; narrated traces did.", source: "field note: eng mgr, 2026" },
      { takeaway: "Every capstone at this academy traces to a day-one P0 artifact.", source: "field note: curriculum, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "2026 serverless/agent endpoint conventions",
      whatChanged: "2026.09.5: full T1 rewrite — every lesson is a 5-move run (hook/mechanism/see-it/do-it/verify) with a study card per module.",
    },
  },
];