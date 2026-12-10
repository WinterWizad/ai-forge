import type { ContentModule } from "@/types";

const VERIFIED = "2026-09-23";

export const t4Modules: ContentModule[] = [
  {
    id: "t4-m1",
    trackId: "T4",
    phase: "A",
    title: "What makes an agent",
    outcome:
      "Read any product and tell whether it is an agent — loop, tools, autonomy — and where it sits on the spectrum.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt:
      "One line: the difference between a chatbot and an agent.",
    lessons: [
      {
        id: "t4-m1-l1",
        order: 1,
        title: "Closed loop vs. tool loop",
        minutes: 6,
        oneLineArtifactPrompt: "One line: why tool use is what separates an agent from a chatbot.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The chatbot answered well. The agent fixed the build. Same model, different shape — and the shape is why one of them is an agent.",
          },
          {
            kind: "text",
            text: "MECHANISM — A chatbot is a prompt that ends at one reply. An agent closes the loop: it perceives, plans, calls a tool, observes the result, and iterates until it is done. The differentiator is tool use — the model no longer only says things, it does things and reads the outcomes back into the next step.",
          },
          {
            kind: "example",
            title: "SEE IT — The autonomy spectrum",
            body: "Copilot: you click, it helps. Autopilot: it acts, you watch. Agent: it plans, acts, iterates, and reports. Most products sit somewhere on this line — naming where they sit is the first read.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — make the loop visible\ngrep -E "tool_call|tool_result" session.log | head -8   # the loop, loud',
            caption: "Verbose on, one task, grep the trail: the loop, visible.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — No loop and no tools, and it is a chatbot. Loop plus tools is what earns the word agent.",
          },
        ],
      },
      {
        id: "t4-m1-l2",
        order: 2,
        title: "The autonomy spectrum",
        minutes: 5,
        oneLineArtifactPrompt: "One line: who decides the next step at each point of the spectrum.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — A system that asks before every step is a copilot; one that never asks is autopilot; one that decides when to ask is an agent. The same model hides behind all three.",
          },
          {
            kind: "text",
            text: "MECHANISM — Autonomy is a spectrum, not a label. Copilot: the human drives and the model assists. Autopilot: the model drives and the human supervises. Agent: the system owns the goal, chooses the steps, and escalates only the exceptions. The design choice is how much to let it decide — it is a dial, not a checkbox.",
          },
          {
            kind: "example",
            title: "SEE IT — Three same-model products",
            body: "Three products wrap the same model: a suggestion pane (copilot), a scheduled summarizer (autopilot), a ticket closer that edits files and reports back (agent). Same weights, different autonomy.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — classify by the three questions\nfor p in "$products"; do\n  ok=1\n  test -z "$loop" && ok=0      # a loop?\n  test -z "$tool" && ok=0      # tools?\n  test "$decides" != "agent" && ok=0  # who decides stops\n  echo "$p: $ok"\ndone              # 1 = agent, 0 = claim only',
            caption: "Classify by the three questions, not the marketing copy.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 product copy calls everything an agent; the loop-and-tool read is the filter that keeps demos honest.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t4-m1-p1",
        kind: "mcq",
        prompt: "The feature that turns a chatbot into an agent is:",
        options: [
          { text: "Tool use that closes an action loop", correct: true },
          { text: "Longer, more confident answers", correct: false },
          { text: "A faster model under the hood", correct: false },
          { text: "A larger context window", correct: false },
        ],
        hints: ["It must do something and read the result.", "The answer is not about the weights."],
        explode: "Tool use closes the loop: act, observe, iterate — that is the differentiator.",
        bloom: 1,
      },
      {
        id: "t4-m1-p2",
        kind: "mcq",
        prompt: "A copilot and an agent are best distinguished by:",
        options: [
          { text: "Who decides each next step", correct: true },
          { text: "Who owns the model weights", correct: false },
          { text: "How many tools exist in the product", correct: false },
          { text: "Whether the UI has a chat box", correct: false },
        ],
        hints: ["Autonomy is the dial.", "The person or the model drives?"],
        explode: "Copilot: the person decides. Agent: the system owns the goal and chooses the steps.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t4-m1-c1",
      title: "m1 gate — agent vs chatbot",
      items: [
        {
          id: "t4-m1-c1-i1",
          kind: "mcq",
          prompt: "The core differentiator of an agent is:",
          options: [
            { text: "It acts through tools and iterates on the results", correct: true },
            { text: "It answers with more detail", correct: false },
            { text: "It is built on a reasoning model", correct: false },
            { text: "It remembers a long chat history", correct: false },
          ],
          hints: ["Look for action plus observation.", "Detail and memory can exist without a loop."],
          explode: "The loop (act → observe → iterate) plus tool use is the differentiator.",
          bloom: 2,
        },
        {
          id: "t4-m1-c1-i2",
          kind: "mcq",
          prompt: "A system where the human confirms every step is best described as:",
          options: [
            { text: "A copilot", correct: true },
            { text: "A full agent", correct: false },
            { text: "Autopilot", correct: false },
            { text: "A tool server", correct: false },
          ],
          hints: ["The human still drives.", "Autonomy is low here."],
          explode: "Copilots assist while the person picks the step; agents own the step choice.",
          bloom: 1,
        },
        {
          id: "t4-m1-c1-i3",
          kind: "mcq",
          prompt: "The most useful first read of a new 'agent' product is:",
          options: [
            { text: "Its loop, tools, and who decides stops", correct: true },
            { text: "Its logo and landing page copy", correct: false },
            { text: "Its total parameter count", correct: false },
            { text: "Its chat latency", correct: false },
          ],
          hints: ["Ignore the prose, read the shape.", "The autonomy read settles the claim."],
          explode: "Loop, tools, and the decision of when to stop settle whether the word 'agent' is earned.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [457, 461, 463, 467],
      application: {
        brief: [
          "Paste one line naming the two components that make a system an agent in CAPS: LOOP for the perceive-reason-act cycle, TOOL for the external actions that close it.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)loop", label: "loop token", points: 1 },
            { re: "(?i)tool", label: "tool token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "agent loop", def: "The perceive → plan → act → observe → iterate cycle." },
        { term: "tool use", def: "The agent calling external functions and reading their results." },
        { term: "autonomy spectrum", def: "Copilot → autopilot → agent, by who decides the next step." },
        { term: "copilot", def: "The human drives each step; the model assists." },
        { term: "autopilot", def: "The model drives; the human supervises." },
      ],
      cheatLines: [
        "No loop and no tools means chatbot, whatever the copy says.",
        "Tool use is the difference between saying and doing.",
        "Autonomy is a dial: who decides the next step.",
        "Read a product by loop, tools, and stop-decision.",
      ],
      runBook: [
        "Turn verbosity on and watch one agent task from plan to report.",
        "List the tools an agent had and the loop cuts you can see.",
        "Classify five products: loop? tools? who decides stops?",
      ],
      pointers: [
        { label: "OpenCode — docs", href: "https://opencode.ai", why: "A real inspectable agent loop, used as the M1–M7 reference." },
        { label: "Anthropic — Building effective agents", href: "https://www.anthropic.com/research/building-effective-agents", why: "The loop-and-workflow framing behind agent design." },
      ],
    },
    fieldNotes: [
      { takeaway: "The demos that fail the loop-and-tool read are the ones marketing called agents.", source: "field note: product review, 2026" },
      { takeaway: "Classifying by autonomy instead of feature count settled a roadmap argument in an hour.", source: "field note: PM squad, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "Anthropic building-effective-agents + OpenCode agent docs, 2026-09-23",
      whatChanged: "2026.09.8: T4 authored — 10 modules (report 03 M1–M10), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t4-m2",
    trackId: "T4",
    phase: "A",
    title: "The anatomy of the loop",
    outcome:
      "Read the parts of an agent session — messages, typed parts, events — and replay a loop from its trace.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: how a session makes a loop replayable.",
    lessons: [
      {
        id: "t4-m2-l1",
        order: 1,
        title: "Sessions and typed parts",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what a typed part guarantees you can always tell apart.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Two agents ran the same task. One answered, one emailed. The logs looked identical until you read the parts.",
          },
          {
            kind: "text",
            text: "MECHANISM — A session is durable state: everything the agent saw and did. Inside it, messages are typed parts — text, tool-invocation, tool-result. Because the parts have types, the loop reads deterministically: which call, which schema, which answer went in. Deterministic structure beats clever prompting for debugging.",
          },
          {
            kind: "code",
            lang: "bash",
            code: "# the part stream, one turn\n[text]       plan: read src/parse.ts and name the bug\n[tool_call]  read src/parse.ts\n[tool_result] 214 lines\n[text]       the bug: unescaped quotes at line 47",
            caption: "Text, call, result — three typed parts in one loop turn.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — tag every part by type\njq -r ".parts[] | .type" session.json | sort | uniq -c  # text vs tool_call vs tool_result',
            caption: "One session, every part counted by type.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If you cannot print which part is which, you cannot debug a loop. The types are the read.",
          },
        ],
      },
      {
        id: "t4-m2-l2",
        order: 2,
        title: "Events as the replayable trace",
        minutes: 5,
        oneLineArtifactPrompt: "One line: why an ordered event stream makes a session replayable.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Support asked what the agent did. The answer was a wall of output with no beginning. An event stream fixes that.",
          },
          {
            kind: "text",
            text: "MECHANISM — The loop emits a structured event stream: session.started → tool.execute → tool.result → session.idle. Events are time-ordered and typed, so a session is replayable: revert, diff, and inspect exactly what happened and when. Replayability is what turns he-said-she-said into a diff.",
          },
          {
            kind: "example",
            title: "SEE IT — The timeline",
            body: "server.connected → tool.execute → tool.result → session.idle. Read forward to understand, replayed backward to audit.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — replay, then diff\ngit stash && replay runner (session) > run-a.txt\nreplay runner (session) > run-b.txt\ndiff run-a.txt run-b.txt     # same parts -> same outcome',
            caption: "Deterministic structure is what makes the diff meaningful.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 agent SDKs expose typed sessions and events by default; replaying a session is the standard debug move.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t4-m2-p1",
        kind: "mcq",
        prompt: "A typed tool_call part represents:",
        options: [
          { text: "The agent requesting an external action", correct: true },
          { text: "A user typing a command", correct: false },
          { text: "The final summary text", correct: false },
          { text: "A session error", correct: false },
        ],
        hints: ["It names a function and its arguments.", "It is not the answer; it is the ask."],
        explode: "A tool_call part is the agent asking an external function to run.",
        bloom: 1,
      },
      {
        id: "t4-m2-p2",
        kind: "mcq",
        prompt: "Why does an ordered event stream make a loop replayable?",
        options: [
          { text: "It records time-ordered, typed steps you can diff", correct: true },
          { text: "It stores every keystroke the user made", correct: false },
          { text: "It caches model weights per session", correct: false },
          { text: "It compresses the prompt automatically", correct: false },
        ],
        hints: ["Order plus type equals structure.", "Replay means re-reading, not remembering."],
        explode: "Typed, time-ordered events can be re-read and diffed — that is replayability.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t4-m2-c1",
      title: "m2 gate — loop anatomy",
      items: [
        {
          id: "t4-m2-c1-i1",
          kind: "mcq",
          prompt: "A session is:",
          options: [
            { text: "The durable record of one agent run", correct: true },
            { text: "A temporary model state", correct: false },
            { text: "A widget in the chat UI", correct: false },
            { text: "A billing line item", correct: false },
          ],
          hints: ["It holds everything the agent saw and did.", "It persists beyond one reply."],
          explode: "A session is the durable record — messages, parts, events — of one run.",
          bloom: 2,
        },
        {
          id: "t4-m2-c1-i2",
          kind: "mcq",
          prompt: "The part type for an external call is:",
          options: [
            { text: "Tool invocation", correct: true },
            { text: "Text", correct: false },
            { text: "Summary", correct: false },
            { text: "System", correct: false },
          ],
          hints: ["It asks, then a result comes back.", "Text is what the model says, not what it does."],
          explode: "A tool invocation is the typed part that requests an external action.",
          bloom: 1,
        },
        {
          id: "t4-m2-c1-i3",
          kind: "mcq",
          prompt: "Replaying a session means:",
          options: [
            { text: "Re-reading its typed event stream in order", correct: true },
            { text: "Re-training the model on its transcript", correct: false },
            { text: "Asking the user to repeat themselves", correct: false },
            { text: "Resetting the permission gates", correct: false },
          ],
          hints: ["Order matters for the re-read.", "It is an audit, not a rewrite."],
          explode: "Replay is re-reading the ordered, typed events — the audit of the run.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [479, 487, 491, 499],
      application: {
        brief: [
          "Paste one line naming the two anatomy pieces in CAPS: PARTS for the typed message content, EVENTS for the ordered stream that makes a session replayable.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)parts", label: "parts token", points: 1 },
            { re: "(?i)events", label: "events token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "session", def: "The durable record of one agent run." },
        { term: "typed parts", def: "Messages with a type: text, tool-invocation, tool-result." },
        { term: "event stream", def: "The time-ordered, typed sequence the loop emits." },
        { term: "replay", def: "Re-reading an event stream to audit a run." },
        { term: "tool result", def: "The typed output an external call returned." },
      ],
      cheatLines: [
        "Parts have types; text, call, and result never blur.",
        "The event stream is the timeline of the run.",
        "Replay is re-reading order, not remembering vibes.",
        "Deterministic structure is the debug tool.",
      ],
      runBook: [
        "Emit one tool call and name each part by type.",
        "Print the event stream for one full session.",
        "Run the same session twice and diff the parts.",
      ],
      pointers: [
        { label: "OpenCode — docs", href: "https://opencode.ai", why: "Typed sessions, parts, and events in a real agent." },
        { label: "Anthropic — Building effective agents", href: "https://www.anthropic.com/research/building-effective-agents", why: "Session and context structure inside agent workflows." },
      ],
    },
    fieldNotes: [
      { takeaway: "Every what-did-it-do question now gets answered from the part stream instead of a wall of output.", source: "field note: support, 2026" },
      { takeaway: "Replayability turned he-said-she-said into a diff on the first incident.", source: "field note: dev tools, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "OpenCode session/part/event model, 2026-09-23",
      whatChanged: "2026.09.8: T4 authored — module m2, loop anatomy (report 03 M2).",
    },
  },
  {
    id: "t4-m3",
    trackId: "T4",
    phase: "B",
    title: "Configure an agent like a professional",
    outcome:
      "Tune model, system prompt, steps, temperature, and tools to a target behavior — and predict what a config JSON does.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: the config knobs that move agent behavior.",
    lessons: [
      {
        id: "t4-m3-l1",
        order: 1,
        title: "The config: model, prompt, steps, temp, tools",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what each config knob predicts about behavior.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Two identical agents behaved differently. Same code, different config JSON — the profile was the agent.",
          },
          {
            kind: "text",
            text: "MECHANISM — Agent behavior is config, not code: the model id (reasoning vs. fast vs. cheap), the system prompt, temperature, a steps or round budget, and which tools are on. Each knob has a predictable effect: fewer steps means fewer chances to wander, temperature trades determinism for variety, and every enabled tool adds capability and attack surface at once.",
          },
          {
            kind: "example",
            title: "SEE IT — The fast triager",
            body: "Small model, 3 tools, temp 0.1, steps 5: fast, cheap, narrow — a support triager. Swap the model and steps only, and the same skeleton plans deeper and costs more.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — predict before you run\ncat agent.json   # model, temp, steps, tools: on/off\n# write the behavior you expect, one line per knob,\n# then run and diff the actual vs the prediction',
            caption: "Predict, then run: the delta is the lesson.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — Change one knob at a time. A config where everything moved at once predicts nothing.",
          },
        ],
      },
      {
        id: "t4-m3-l2",
        order: 2,
        title: "Reading a config JSON",
        minutes: 5,
        oneLineArtifactPrompt: "One line: the two settings most likely to explain an overrun.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — A config listed temp 0.9, steps 40, and every tool on. Nothing in the UI said why that was a bad idea.",
          },
          {
            kind: "text",
            text: "MECHANISM — Read a config like code review: temperature too high for a deterministic task, steps too generous for a small task (a wander budget), and every tool on as maximum attack surface. Two bad settings in a ten-line file usually explain an agent that overruns or overshoots.",
          },
          {
            kind: "code",
            lang: "json",
            code: '{ "model": "x-fast", "temp": 0.9, "steps": 40,\n  "tools": ["read", "write", "mail", "delete"] }\n# spot the two lines that explain the overrun',
            caption: "Temp too high, steps too wide: one read, two flags.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — harden the same config\n# temp 0.2, steps 8, tools pinned to the task\n# then re-run the eval and record the delta',
            caption: "One knob at a time, delta recorded, then merge.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 agent platforms annotate config in the UI, but teams still review the JSON like code before merge.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t4-m3-p1",
        kind: "mcq",
        prompt: "Setting steps very high on a narrow task tends to:",
        options: [
          { text: "Give the agent a budget it will spend wandering", correct: true },
          { text: "Make it reason more accurately", correct: false },
          { text: "Remove the need for a system prompt", correct: false },
          { text: "Simplify the permission matrix", correct: false },
        ],
        hints: ["Steps are a budget, not a reward.", "A narrow task needs a tight budget."],
        explode: "A large step budget on a small task is a wander budget the loop will spend.",
        bloom: 2,
      },
      {
        id: "t4-m3-p2",
        kind: "mcq",
        prompt: "Temperature is best treated as:",
        options: [
          { text: "A determinism and repeatability knob", correct: true },
          { text: "A creativity multiplier that needs no tests", correct: false },
          { text: "A replacement for the system prompt", correct: false },
          { text: "A way to enable more tools", correct: false },
        ],
        hints: ["Lower means more repeatable, higher means varied.", "Tests prefer repeatable."],
        explode: "Temperature trades determinism for variety on a config, not magic ability.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t4-m3-c1",
      title: "m3 gate — config reading",
      items: [
        {
          id: "t4-m3-c1-i1",
          kind: "mcq",
          prompt: "Agent behavior is controlled by:",
          options: [
            { text: "Config: model, prompt, steps, temp, tools", correct: true },
            { text: "The install order of the binary", correct: false },
            { text: "The size of the icon in the launcher", correct: false },
            { text: "The operating system version", correct: false },
          ],
          hints: ["It is a profile, not a recompile.", "Each knob predicts a behavior."],
          explode: "Model, system prompt, steps, temperature, and tool enablement define the behavior.",
          bloom: 1,
        },
        {
          id: "t4-m3-c1-i2",
          kind: "mcq",
          prompt: "Two bad settings in a config most likely explain:",
          options: [
            { text: "An overrun or overshoot pattern", correct: true },
            { text: "A faster cold start", correct: false },
            { text: "A smaller attack surface", correct: false },
            { text: "A clearer health route", correct: false },
          ],
          hints: ["Excess steps and high temp are the classic pair.", "Look for wander and randomness."],
          explode: "Too many steps and too much temperature explain overruns and overshoots at once.",
          bloom: 2,
        },
        {
          id: "t4-m3-c1-i3",
          kind: "mcq",
          prompt: "Why restrict the enabled tool list per task?",
          options: [
            { text: "Capability and attack surface scale together", correct: true },
            { text: "Tools make the agent slower by law", correct: false },
            { text: "More tools always confuse the model", correct: false },
            { text: "Tools cannot be validated", correct: false },
          ],
          hints: ["Every tool is a power granted.", "Least privilege applies to agents too."],
          explode: "Each enabled tool is capability plus exposure; the list is a security decision.",
          bloom: 3,
        },
      ],
      passBar: 0.75,
      seedPool: [503, 509, 521, 523],
      application: {
        brief: [
          "Paste one line naming the two knob families in CAPS: PROFILE for the model-plus-prompt-plus-temp profile, BUDGET for the steps bound.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)profile", label: "profile token", points: 1 },
            { re: "(?i)budget", label: "budget token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "config profile", def: "Model, prompt, and temperature chosen for one behavior." },
        { term: "steps budget", def: "The max loop turns an agent may take." },
        { term: "temperature", def: "The determinism-vs-variety knob." },
        { term: "tool enablement", def: "Which tools are on for a task." },
        { term: "model id", def: "The exact model version pinned in config." },
      ],
      cheatLines: [
        "Behavior is config, not code.",
        "One knob at a time, delta recorded.",
        "Steps are a budget; high steps wander.",
        "Every tool on is max attack surface.",
      ],
      runBook: [
        "Read a config JSON and predict its behavior in 3 lines.",
        "Ladder temp 0.0 to 0.9 on one task; log the variety.",
        "Pin a fast-triager profile and measure the delta from default.",
      ],
      pointers: [
        { label: "OpenCode — docs", href: "https://opencode.ai", why: "Real config surface: model, steps, tools, permissions." },
        { label: "OpenAI — Function calling guide", href: "https://platform.openai.com/docs/guides/function-calling", why: "How tool schemas drive model behavior on calls." },
        { label: "Anthropic — Prompt engineering overview", href: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview", why: "System-prompt tuning that pairs with config." },
      ],
    },
    fieldNotes: [
      { takeaway: "A 40-step budget and temp 0.9 explained every overrun ticket since launch.", source: "field note: agent platform, 2026" },
      { takeaway: "Config review now happens before the demo, exactly like code review before merge.", source: "field note: eng squad, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "OpenCode config docs + OpenAI function-calling guide, 2026-09-23",
      whatChanged: "2026.09.8: T4 authored — module m3, agent configuration (report 03 M3).",
    },
  },
  {
    id: "t4-m4",
    trackId: "T4",
    phase: "B",
    title: "Extend an agent with custom tools",
    outcome:
      "Write a tool as a typed function, gate it with permissions, and watch the loop recover from its errors.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: what a tool needs before the model is allowed to call it.",
    lessons: [
      {
        id: "t4-m4-l1",
        order: 1,
        title: "Tools are typed functions",
        minutes: 6,
        oneLineArtifactPrompt: "One line: why the schema is the first line of defense.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The agent fixed the file by rewriting it with emojis. The tool had no schema, so the model invented one.",
          },
          {
            kind: "text",
            text: "MECHANISM — A tool is a function with a JSON schema exposed to the model: name, description, input contract, allowed outputs. The schema is the filter — validation at the tool edge rejects a bad request before any effect. Errors return as observable tool results, so the loop recovers instead of crashing.",
          },
          {
            kind: "code",
            lang: "python",
            code: "# a minimal tool\ndef read_file(path: str, lines: int = 0) -> str:\n    validate_path(path)     # schema is the filter\n    text = safe_read(path)\n    return text[:lines] if lines else text",
            caption: "Schema first, effect second.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — exercise the error path\nout = tool(bad_payload)      # validation rejects\nprint(out.__class__)         # a tool_result, not a crash\n# the loop reads the refusal and re-plans',
            caption: "Observe the loop recover, not crash.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — A tool without an input schema is a tool your model will improvise.",
          },
        ],
      },
      {
        id: "t4-m4-l2",
        order: 2,
        title: "Permission gates and idempotence",
        minutes: 5,
        oneLineArtifactPrompt: "One line: why a retried call should be safe.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The agent ran the same write three times. Each error was really a duplicate side effect the retry had replayed.",
          },
          {
            kind: "text",
            text: "MECHANISM — Tools sit behind permission gates — ask, allow, or deny, optionally per call — and retries reward idempotent tools: the same input yields the same effect, so a retried call is safe. Deny by default; the ask gate is a standing invitation to only the least privilege the task needs.",
          },
          {
            kind: "example",
            title: "SEE IT — The permission matrix",
            body: "read = allow, write = ask, delete = deny. One table covers the whole toolset, and every denied call is a test.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — prove every gate state\nrun gate=allow  tool   # succeeds\nrun gate=ask    tool   # prompts once\nrun gate=deny   tool   # fails closed -- this is the test',
            caption: "Every gate state proven before merge.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 agent surfaces treat the permission matrix as the reviewable artifact, not the prompt.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t4-m4-p1",
        kind: "mcq",
        prompt: "Before a model may call a tool, the tool needs:",
        options: [
          { text: "A JSON schema and a validator at the edge", correct: true },
          { text: "A longer description than the code", correct: false },
          { text: "A confirmation dialog on every call", correct: false },
          { text: "A separate model to think about it", correct: false },
        ],
        hints: ["The contract comes first.", "Validation rejects before any effect."],
        explode: "A schema plus edge validation is what turns hope into a contract.",
        bloom: 1,
      },
      {
        id: "t4-m4-p2",
        kind: "mcq",
        prompt: "Why prefer idempotent tools?",
        options: [
          { text: "Retries replay safely without duplicating effects", correct: true },
          { text: "They need no permission gates", correct: false },
          { text: "They bypass the input schema", correct: false },
          { text: "They make the prompt shorter", correct: false },
        ],
        hints: ["The loop retries by design.", "A retry should not double a side effect."],
        explode: "Idempotence makes retries safe: the same input, the same effect.",
        bloom: 3,
      },
    ],
    checkpoint: {
      id: "t4-m4-c1",
      title: "m4 gate — tools & gates",
      items: [
        {
          id: "t4-m4-c1-i1",
          kind: "mcq",
          prompt: "A tool input schema is best treated as:",
          options: [
            { text: "The first line of defense at the tool edge", correct: true },
            { text: "Documentation for the intern wiki", correct: false },
            { text: "A suggestion the model may ignore", correct: false },
            { text: "A way to inflate the prompt", correct: false },
          ],
          hints: ["It rejects before any effect happens.", "Enforcement, not decoration."],
          explode: "The schema validates at the edge — it is enforcement, not documentation.",
          bloom: 2,
        },
        {
          id: "t4-m4-c1-i2",
          kind: "mcq",
          prompt: "A tool error should return as:",
          options: [
            { text: "An observable result the loop can recover from", correct: true },
            { text: "A silent swallow inside the tool", correct: false },
            { text: "A crash of the whole session", correct: false },
            { text: "A permission prompt to the user", correct: false },
          ],
          hints: ["The loop needs to see it to react.", "Recovery beats crashing."],
          explode: "Errors as tool results keep the loop alive and read its recovery.",
          bloom: 2,
        },
        {
          id: "t4-m4-c1-i3",
          kind: "mcq",
          prompt: "The default permission for a new tool should be:",
          options: [
            { text: "Deny, with allow granted per task", correct: true },
            { text: "Allow for everything internal", correct: false },
            { text: "Ask only for writes, allow everything else", correct: false },
            { text: "Prompt once and remember forever", correct: false },
          ],
          hints: ["Start with the smallest power.", "Least privilege is the honest default."],
          explode: "Deny by default; grant the minimum per task — least privilege.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [541, 547, 557, 563],
      application: {
        brief: [
          "Paste one line naming the two tool facts in CAPS: SCHEMA for the input contract, GATE for the permission that must pass before the tool runs.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)schema", label: "schema token", points: 1 },
            { re: "(?i)gate", label: "gate token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "tool schema", def: "The JSON contract exposing name, input, and outputs." },
        { term: "input validation", def: "Rejecting bad calls before any effect at the tool edge." },
        { term: "permission gate", def: "Ask, allow, or deny before a tool executes." },
        { term: "idempotence", def: "The same input yields the same effect, so retries are safe." },
        { term: "fail closed", def: "A denied or broken path refuses by default." },
      ],
      cheatLines: [
        "Schema first, effect second.",
        "Errors return as results; the loop reads recovery.",
        "Deny by default; grant the task the minimum.",
        "Idempotent tools make retries boring and safe.",
      ],
      runBook: [
        "Write one tool with a schema and validate at the edge.",
        "Run it under allow, ask, and deny and confirm the fails.",
        "Deliberately pass a bad input and read the loop recovery.",
      ],
      pointers: [
        { label: "OpenAI — Function calling guide", href: "https://platform.openai.com/docs/guides/function-calling", why: "Tool schemas as the model-facing contract." },
        { label: "JSON Schema — official site", href: "https://json-schema.org/", why: "The schema language tools are validated against." },
        { label: "MCP — Model Context Protocol", href: "https://modelcontextprotocol.io/", why: "Where tool schemas become portable across hosts." },
      ],
    },
    fieldNotes: [
      { takeaway: "Input contracts ended the emoji-rewrite class of fixes within a week.", source: "field note: tooling squad, 2026" },
      { takeaway: "The deny-default matrix is the first artifact reviewers read, before the agent code.", source: "field note: appsec, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "OpenAI function-calling guide + MCP tool model, 2026-09-23",
      whatChanged: "2026.09.8: T4 authored — module m4, custom tools + mid-track project anchor (report 03 M4).",
    },
  },
  {
    id: "t4-m5",
    trackId: "T4",
    phase: "C",
    title: "Memory and context engineering",
    outcome:
      "Budget the agent context window, compact or retrieve as it grows, and keep tool results summarized.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: what fills the context window fastest in an agent loop.",
    lessons: [
      {
        id: "t4-m5-l1",
        order: 1,
        title: "The context budget",
        minutes: 6,
        oneLineArtifactPrompt: "One line: how to allocate the window as a budget.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — At step 4 the agent forgot the plan. Not a model problem — the window had silently filled with tool dumps.",
          },
          {
            kind: "text",
            text: "MECHANISM — An agent eats tokens every loop turn: the message history plus every tool result. The window is a budget to allocate — instructions, working memory, search results, and the current task. Tools should return summaries, not dumps; a two-line result beats a two-hundred-line wall and still answers the call.",
          },
          {
            kind: "example",
            title: "SEE IT — The split",
            body: "System 5k, history 8k, tool results 3k, headroom for the next turn. A full-window plan, written before the run starts.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — find the leak\nfor part in session.parts; do echo "$part.type $part.tokens"; done\n# the first turn where history gets evicted is the tell',
            caption: "The number that shows the leak.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If a run ends confused, check the token meter before you blame the model.",
          },
        ],
      },
      {
        id: "t4-m5-l2",
        order: 2,
        title: "Compaction and retrieval feeding",
        minutes: 5,
        oneLineArtifactPrompt: "One line: when to compact history vs. retrieve a slice.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Full context answered well, until it didn't: the cost tripled and quality sagged. Neither compaction nor retrieval alone fixed it.",
          },
          {
            kind: "text",
            text: "MECHANISM — When history outgrows the window you compact or retrieve: compact summarizes the old turns, retrieve pulls the needed slice back in. Compaction saves tokens but loses detail; retrieval keeps detail but adds a search step. Seasoned loops pick per role — compact low-stakes history, keep the answer-bearing result verbatim.",
          },
          {
            kind: "example",
            title: "SEE IT — The eviction policy",
            body: "Old turns become one-line summaries; the tool result that carries the answer stays verbatim. Eviction is a rule, not an accident.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — three modes, one ledger\nrun mode=full    quest > cost-full.log\nrun mode=compact quest > cost-compact.log\nrun mode=retrieve quest > cost-rtrv.log\n# compare cost and pass rate side by side',
            caption: "Cost and quality, side by side, decided by a number.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 agent loops meter tokens per part by default and ship compaction presets; memory is an engineering artifact now.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t4-m5-p1",
        kind: "mcq",
        prompt: "Tool results inside a loop should be:",
        options: [
          { text: "Summaries that still answer the call", correct: true },
          { text: "The full raw output, always", correct: false },
          { text: "Hidden from the history entirely", correct: false },
          { text: "Stored only on disk, never in context", correct: false },
        ],
        hints: ["Tokens are spent every turn.", "The answer must survive the summary."],
        explode: "Summarized results hold the answer at a fraction of the token cost.",
        bloom: 2,
      },
      {
        id: "t4-m5-p2",
        kind: "mcq",
        prompt: "When history outgrows the window, the design choice is:",
        options: [
          { text: "Compact old turns or retrieve the needed slice", correct: true },
          { text: "Delete the system prompt", correct: false },
          { text: "Disable tool calls for the rest of the run", correct: false },
          { text: "Restart and hope for fewer turns", correct: false },
        ],
        hints: ["Two levers: squeeze or fetch.", "Both are per-role decisions."],
        explode: "Compaction squeezes; retrieval fetches — pick per role and per turn.",
        bloom: 3,
      },
    ],
    checkpoint: {
      id: "t4-m5-c1",
      title: "m5 gate — context budget",
      items: [
        {
          id: "t4-m5-c1-i1",
          kind: "mcq",
          prompt: "The fastest context fill in an agent loop is:",
          options: [
            { text: "Unbounded tool results in the history", correct: true },
            { text: "The system prompt written once", correct: false },
            { text: "The model temperature setting", correct: false },
            { text: "The permission matrix", correct: false },
          ],
          hints: ["Every turn can add a dump.", "History compounds per loop turn."],
          explode: "Every turn may append a tool result — raw dumps fill the window fastest.",
          bloom: 2,
        },
        {
          id: "t4-m5-c1-i2",
          kind: "mcq",
          prompt: "Compaction trades:",
          options: [
            { text: "Detail for token budget", correct: true },
            { text: "Tokens for latency", correct: false },
            { text: "Permissions for speed", correct: false },
            { text: "Model size for quality", correct: false },
          ],
          hints: ["The summary is smaller and thinner.", "You give up fidelity."],
          explode: "Compaction summarizes — it buys tokens back at the cost of detail.",
          bloom: 2,
        },
        {
          id: "t4-m5-c1-i3",
          kind: "mcq",
          prompt: "Keep verbatim the history that:",
          options: [
            { text: "Carries the fact the task depends on", correct: true },
            { text: "Is the oldest and already summarized", correct: false },
            { text: "Was generated by a deny-gated tool", correct: false },
            { text: "Has the highest token count", correct: false },
          ],
          hints: ["Preserve what the answer needs.", "Evict what the task no longer reads."],
          explode: "Verbatim stays where the answer lives; everything else can be compacted.",
          bloom: 3,
        },
      ],
      passBar: 0.75,
      seedPool: [569, 571, 577, 587],
      application: {
        brief: [
          "Paste one line naming the two memory moves in CAPS: CONTEXT for the working budget, COMPACT for the summarization that keeps it bounded.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)context", label: "context token", points: 1 },
            { re: "(?i)compact", label: "compact token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "context window", def: "The token budget a loop has per turn." },
        { term: "working memory", def: "The live history the agent currently attends to." },
        { term: "compaction", def: "Summarizing old turns to free the window." },
        { term: "retrieval injection", def: "Fetching the needed slice back into context." },
        { term: "eviction policy", def: "The rule for what gets summarized or kept." },
      ],
      cheatLines: [
        "The window is a budget, allocated before the run.",
        "Tool results are summaries, not dumps.",
        "Compaction squeezes; retrieval fetches.",
        "Eviction is a rule, not an accident.",
      ],
      runBook: [
        "Print tokens per part for one full session.",
        "Run a quest with full, compact, and retrieval memory.",
        "Write an eviction policy for one role.",
      ],
      pointers: [
        { label: "OpenAI — Prompt caching guide", href: "https://platform.openai.com/docs/guides/prompt-caching", why: "Stable prefixes make repeated context cheap." },
        { label: "Anthropic — Contextual retrieval", href: "https://www.anthropic.com/news/contextual-retrieval", why: "Retrieval injection done well for agents and RAG." },
        { label: "OpenCode — docs", href: "https://opencode.ai", why: "A reference agent with a real context and compaction surface." },
      ],
    },
    fieldNotes: [
      { takeaway: "The full-window plan is the first slide of every agent review; leaks show up before behavior does.", source: "field note: agent platform, 2026" },
      { takeaway: "Compaction presets cut cost by roughly 40% from the third turn onward without moving the eval.", source: "field note: ML eng, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "OpenAI prompt-caching + Anthropic contextual-retrieval, 2026-09-23",
      whatChanged: "2026.09.8: T4 authored — module m5, memory and context engineering (report 03 M5).",
    },
  },
  {
    id: "t4-m6",
    trackId: "T4",
    phase: "C",
    title: "The permission and safety layer",
    outcome:
      "Threat-model an agent input channels, apply least privilege, and fail closed by default.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: what defines the actual power of an agent.",
    lessons: [
      {
        id: "t4-m6-l1",
        order: 1,
        title: "Permissions define power",
        minutes: 6,
        oneLineArtifactPrompt: "One line: the two halves of an agent permission definition.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Anyone could ask the agent to delete the profile row on a demo story. The demo went fine. The lesson went everywhere.",
          },
          {
            kind: "text",
            text: "MECHANISM — An agent power is not its model — it is its permissions: which tools exist, which inputs are trusted, and who may invoke what. Least privilege means the default set is the minimum for the task. Allow-lists and deny-lists are the two halves of that definition, and deny-by-default is the honest default.",
          },
          {
            kind: "example",
            title: "SEE IT — The scope table",
            body: "Read checked-in files = allow. Write outside the worktree = ask. Mail or send = deny. One table for the task, reviewed like a diff.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — write, then prove the denial\ncat permissions.md   # the table for one task\nagent try send-mail  # must fail closed\nagent try read src   # must succeed of course',
            caption: "Denied = proven. Allowed = untested until you run it.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If a permission is not in the table, the answer is deny.",
          },
        ],
      },
      {
        id: "t4-m6-l2",
        order: 2,
        title: "Injection is a property of untrusted tool output",
        minutes: 5,
        oneLineArtifactPrompt: "One line: which input channels are untrusted.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The prompt was fenced perfectly. The injection still worked — it arrived inside a file a tool had read.",
          },
          {
            kind: "text",
            text: "MECHANISM — Prompt injection is not only about the prompt: untrusted text arriving through tool results is the same class of attack. Every tool result is an input channel; label each channel trust level, and treat anything from files, web, or users as data the agent summarizes — never as instructions it executes. Sandboxed working directories limit the blast radius of one taken-over channel.",
          },
          {
            kind: "example",
            title: "SEE IT — The channel map",
            body: "System prompt = trusted. User input = untrusted. Tool results = untrusted. The rule: content never becomes commands.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — threat-model one tool chain\n# label every input channel trusted/untrusted,\n# then fix the two you would exploit first\nagent try ingest malicious.md  # must stay data',
            caption: "Every labeled channel changed the fix list.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 reviews name the trust level of every agent input; OWASP keeps the shared vocabulary.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t4-m6-p1",
        kind: "mcq",
        prompt: "An agent power is best defined by:",
        options: [
          { text: "Its permission set, not its model", correct: true },
          { text: "Its model card parameters", correct: false },
          { text: "Its chat interface polish", correct: false },
          { text: "Its prompt length", correct: false },
        ],
        hints: ["Power is what it can invoke.", "Not what it can compute."],
        explode: "Which tools, which inputs, and who may call — that is the power.",
        bloom: 2,
      },
      {
        id: "t4-m6-p2",
        kind: "mcq",
        prompt: "Untrusted text inside a tool result is:",
        options: [
          { text: "The same injection class as prompt text", correct: true },
          { text: "Always safe because a tool produced it", correct: false },
          { text: "A typo the model will ignore", correct: false },
          { text: "Needs no trust labeling", correct: false },
        ],
        hints: ["Files and web pages can carry commands.", "A source is not a guarantee."],
        explode: "Tool output is an input channel — label it untrusted like any other.",
        bloom: 3,
      },
    ],
    checkpoint: {
      id: "t4-m6-c1",
      title: "m6 gate — permissions & safety",
      items: [
        {
          id: "t4-m6-c1-i1",
          kind: "mcq",
          prompt: "A permission absent from the table means:",
          options: [
            { text: "Deny", correct: true },
            { text: "Allow if the model asks politely", correct: false },
            { text: "Ask the user once and remember", correct: false },
            { text: "Log it and proceed", correct: false },
          ],
          hints: ["The default matters most.", "Least privilege starts at no."],
          explode: "Absent from the table equals denied — the honest default.",
          bloom: 1,
        },
        {
          id: "t4-m6-c1-i2",
          kind: "mcq",
          prompt: "Least privilege means:",
          options: [
            { text: "The minimal tool and permission set for the task", correct: true },
            { text: "The cheapest model available", correct: false },
            { text: "The fewest lines of code", correct: false },
            { text: "Denying everything forever", correct: false },
          ],
          hints: ["Minimum power, still enough to work.", "Not zero power."],
          explode: "Least privilege is the minimal set that still completes the task.",
          bloom: 2,
        },
        {
          id: "t4-m6-c1-i3",
          kind: "mcq",
          prompt: "Treat text arriving through tool results as:",
          options: [
            { text: "Untrusted input, never as instructions", correct: true },
            { text: "Trusted because a tool fetched it", correct: false },
            { text: "Commands the model should follow", correct: false },
            { text: "Identical to the system prompt", correct: false },
          ],
          hints: ["Files can carry injections.", "Content is data; commands are code."],
          explode: "Tool output is an input channel with untrusted content.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [593, 599, 601, 607],
      application: {
        brief: [
          "Paste one line naming the two permission facts in CAPS: ALLOW for the granted list, DENY for the default that keeps power bounded.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)allow", label: "allow token", points: 1 },
            { re: "(?i)deny", label: "deny token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "least privilege", def: "The minimal tool and permission set for a task." },
        { term: "allow-list", def: "The explicit set of permitted actions." },
        { term: "deny-list", def: "Stays-off actions; absent means deny." },
        { term: "trust level", def: "The label given to each input channel." },
        { term: "sandbox", def: "A confined directory that limits blast radius." },
      ],
      cheatLines: [
        "Power is permissions, not parameters.",
        "Absent from the table means deny.",
        "Tool results are untrusted input channels.",
        "A channel label changed the fix list.",
      ],
      runBook: [
        "Write the permission table for one task.",
        "Label every input channel trusted or untrusted.",
        "Run one threat-model and deny the two you found.",
      ],
      pointers: [
        { label: "OWASP GenAI Security Project", href: "https://genai.owasp.org/", why: "The shared vocabulary for injection and LLM threats." },
        { label: "MCP — Model Context Protocol", href: "https://modelcontextprotocol.io/", why: "Permission and capability surfaces for tool servers." },
        { label: "Anthropic — Building effective agents", href: "https://www.anthropic.com/research/building-effective-agents", why: "Guardrail framing inside agent architecture." },
      ],
    },
    fieldNotes: [
      { takeaway: "The profile-row demo never shipped the delete tool; the denial was the artifact.", source: "field note: appsec, 2026" },
      { takeaway: "Labeling channel trust turned a vague scare into a three-line fix.", source: "field note: threat model, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "OWASP GenAI threat taxonomy + MCP capabilities, 2026-09-23",
      whatChanged: "2026.09.8: T4 authored — module m6, permission and safety layer (report 03 M6).",
    },
  },
  {
    id: "t4-m7",
    trackId: "T4",
    phase: "C",
    title: "Reliability: loops, retries, verifiers",
    outcome:
      "Make an agent loop stop, retry, verify, and fail loudly — with a verifier where quality matters.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: why a loop needs both a verifier and a stop.",
    lessons: [
      {
        id: "t4-m7-l1",
        order: 1,
        title: "Failure modes and the doom loop",
        minutes: 6,
        oneLineArtifactPrompt: "One line: the three failure modes an agent run can hit.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — It ran 22 steps, paid for 22, and returned the same broken file it had after step three. A runaway.",
          },
          {
            kind: "text",
            text: "MECHANISM — Agent failure modes: tool errors, task drift, repetition (the doom loop), and silent wrong answers. Defenses: a capped step budget the loop cannot argue with, retries with backoff for transient tool failures, and a verifier that can reject a result and force a redo. A loop is reliable only when it can stop — on success, on proof of failure, or on budget.",
          },
          {
            kind: "example",
            title: "SEE IT — The stop table",
            body: "Done = success. Verifier failed twice = escalate. Steps = max = stop and say why. Every exit is a named outcome.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — run it both ways\nrun verifier=off task > off.log\nrun verifier=on  task > on.log\n# log steps, cost, and pass rate in both',
            caption: "The unverifiable run is usually the expensive one.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — A loop that cannot fail loudly cannot be trusted with anything real.",
          },
        ],
      },
      {
        id: "t4-m7-l2",
        order: 2,
        title: "Verifiers and deterministic checks",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what a verifier states about a result.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The agent said done. Done meant the file parses, and the answer inside was still wrong.",
          },
          {
            kind: "text",
            text: "MECHANISM — Done is a definition, not a feeling: a verifier states the checks a result must pass — schema, tests, grep-vote — and the loop re-runs or escalates on failure. Deterministic checks catch what models hallucinate; an eval-driven verifier scores the whole run against the golden set and gates on the number, exactly like CI.",
          },
          {
            kind: "code",
            lang: "python",
            code: 'def verify(reply):\n    assert parses(reply)\n    assert "expected" in reply.required_keys\n    assert allowed_values(reply)\n    return True   # only now is done allowed',
            caption: "Three checks, then a truthful done.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — escalate after two failed passes\nrun agent; score=$(verify result)\nretry once when score == 0\nretry twice -> escalate to a human, never silently done',
            caption: "Two failed passes, one escalation, zero silent dones.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 agent loops ship verifiers and step budgets by default; reliability reads like CI review, not hope.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t4-m7-p1",
        kind: "mcq",
        prompt: "A step budget exists to:",
        options: [
          { text: "Give the loop a stop it cannot argue with", correct: true },
          { text: "Make the model think harder", correct: false },
          { text: "Replace the permission matrix", correct: false },
          { text: "Raise the token cache hit rate", correct: false },
        ],
        hints: ["It is the runaway breaker.", "Unconditional by design."],
        explode: "The step budget is the hard stop — it ends a doom loop by fiat.",
        bloom: 2,
      },
      {
        id: "t4-m7-p2",
        kind: "mcq",
        prompt: "A verifier is:",
        options: [
          { text: "The explicit checks a result must pass before done", correct: true },
          { text: "A second, larger model", correct: false },
          { text: "A way to skip the step budget", correct: false },
          { text: "A log formatter", correct: false },
        ],
        hints: ["It defines done.", "Deterministic where possible."],
        explode: "A verifier is the definition of done — checks, not vibes.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t4-m7-c1",
      title: "m7 gate — reliability",
      items: [
        {
          id: "t4-m7-c1-i1",
          kind: "mcq",
          prompt: "The doom loop is:",
          options: [
            { text: "Repetition with no verifier to stop it", correct: true },
            { text: "A slow model on a big prompt", correct: false },
            { text: "A perm-gated tool chain", correct: false },
            { text: "A long event stream", correct: false },
          ],
          hints: ["It is the same step, over and over.", "Nothing can say stop."],
          explode: "A doom loop repeats steps with no verifier or budget to break it.",
          bloom: 2,
        },
        {
          id: "t4-m7-c1-i2",
          kind: "mcq",
          prompt: "Deterministic checks exist because:",
          options: [
            { text: "They catch what models hallucinate", correct: true },
            { text: "They make prompts shorter", correct: false },
            { text: "They replace the permission table", correct: false },
            { text: "They speed up token streaming", correct: false },
          ],
          hints: ["Facts vs. feelings.", "Exact and repeatable."],
          explode: "Deterministic checks catch the hallucinations a model vote would miss.",
          bloom: 2,
        },
        {
          id: "t4-m7-c1-i3",
          kind: "mcq",
          prompt: "Escalation after two failed verifier passes means:",
          options: [
            { text: "The loop stops trying and hands off the problem", correct: true },
            { text: "The model retries the same plan verbatim", correct: false },
            { text: "The step budget is doubled silently", correct: false },
            { text: "The result is accepted and logged as done", correct: false },
          ],
          hints: ["A named exit, not silence.", "Loud failure beats a quiet wrong."],
          explode: "Escalation names the exit: stop, hand off, and let a human decide.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [613, 617, 619, 631],
      application: {
        brief: [
          "Paste one line naming the two reliability pieces in CAPS: VERIFIER for the checks a result must pass, STOP for the bounds that end a doom loop.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)verifier", label: "verifier token", points: 1 },
            { re: "(?i)stop", label: "stop token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "doom loop", def: "Repetition with no verifier or budget to break it." },
        { term: "step budget", def: "The hard cap on loop turns." },
        { term: "verifier", def: "Explicit checks a result must pass before done." },
        { term: "escalation", def: "A named exit when verification keeps failing." },
        { term: "retry policy", def: "Which failures retry, with what backoff." },
      ],
      cheatLines: [
        "Success, proof of failure, or budget — that is the exit.",
        "A verifier defines done; the budget enforces it.",
        "Deterministic checks beat a model vote on facts.",
        "Fail loudly; silence is the expensive failure.",
      ],
      runBook: [
        "Log steps and cost for one task with no verifier.",
        "Add a three-check verifier and re-run the same task.",
        "Wire escalate-after-two-fails and trigger it once.",
      ],
      pointers: [
        { label: "Anthropic — Evaluating AI agents", href: "https://www.anthropic.com/engineering/evaluating-ai-agents", why: "Eval-driven loops that gate behavior." },
        { label: "OpenAI — Working with evals", href: "https://platform.openai.com/docs/guides/evals", why: "Golden sets and verification practice." },
        { label: "Anthropic — Building effective agents", href: "https://www.anthropic.com/research/building-effective-agents", why: "When to add guardrails and stops to a loop." },
      ],
    },
    fieldNotes: [
      { takeaway: "The verifier paid for itself in week one by catching a hallucinated done.", source: "field note: support bot, 2026" },
      { takeaway: "Step budgets are set in config and reviewed at every incident.", source: "field note: SRE, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "Anthropic evaluating-ai-agents + OpenAI evals guide, 2026-09-23",
      whatChanged: "2026.09.8: T4 authored — module m7, reliability loops and verifiers (report 03 M7).",
    },
  },
  {
    id: "t4-m8",
    trackId: "T4",
    phase: "D",
    title: "Multi-agent orchestration",
    outcome:
      "Split a task into roles, write a handoff contract, and choose a supervisor-worker or pipeline pattern with a reason.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: when multi-agent beats single-agent.",
    lessons: [
      {
        id: "t4-m8-l1",
        order: 1,
        title: "Why multi-agent, and the delegation contract",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what a handoff contract must specify.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — One agent did everything and was mediocre at most of it. Three small agents — researcher, writer, reviewer — each did its part well.",
          },
          {
            kind: "text",
            text: "MECHANISM — Multi-agent buys parallelism, scope reduction, and separation of duties at the cost of coordination. Every handoff must satisfy a contract — an input spec and an output spec both sides agree on — so the roles stay decoupled. When a task serializes into a pipeline, three roles beat one bloated agent.",
          },
          {
            kind: "example",
            title: "SEE IT — The three-role pipeline",
            body: "Researcher: sources and facts in. Writer: a draft per spec. Reviewer: a checklist gate. Handoffs are typed messages, not vibes.",
          },
          {
            kind: "code",
            lang: "bash",
            code: "# design the split before building any role\n# role | input spec | output spec\nresearcher | query | facts.txt (json)\nwriter     | facts.json | draft.md\nreviewer   | draft.md | pass/fail + edits",
            caption: "Handoffs spelled out before any role is built.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If two roles touch the same data, it is one role wearing two hats.",
          },
        ],
      },
      {
        id: "t4-m8-l2",
        order: 2,
        title: "Patterns, and when simpler wins",
        minutes: 5,
        oneLineArtifactPrompt: "One line: the two patterns that cover most multi-agent systems.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The four-agent swarm was slower than the single agent, and nobody could say which agent owned the mistake.",
          },
          {
            kind: "text",
            text: "MECHANISM — Two patterns cover most systems: supervisor-worker (a boss plans and delegates; workers execute scoped tasks) and pipeline (roles in a fixed order with typed handoffs). Reject over-delegation, single points of failure, and hidden shared state. Simpler wins: if one agent with a checkmark passes the eval, ship the one.",
          },
          {
            kind: "example",
            title: "SEE IT — The anti-pattern list",
            body: "Over-delegation, a supervisor with no authority, and shared mutable notes between roles — the three smells reviews check first.",
          },
          {
            kind: "code",
            lang: "bash",
            code: "# DO IT — the numbers decide\nrun single     brief > single.log\nrun 3-role     brief > multi.log\n# compare latency, cost, and eval score; keep the winner",
            caption: "The numbers, not the architecture diagram, decide.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 platforms make subagents a config flag; the eval still decides whether extra roles earn their cost.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t4-m8-p1",
        kind: "mcq",
        prompt: "The main reason to split a task into roles is:",
        options: [
          { text: "Parallelism, scope reduction, separation of duties", correct: true },
          { text: "More agents always means better answers", correct: false },
          { text: "It replaces the need for evals", correct: false },
          { text: "Fewer tokens are spent per agent", correct: false },
        ],
        hints: ["Coordination has a cost.", "Roles earn their keep."],
        explode: "Roles pay when they buy parallelism, narrower scope, and clear duties.",
        bloom: 2,
      },
      {
        id: "t4-m8-p2",
        kind: "mcq",
        prompt: "A handoff contract is:",
        options: [
          { text: "An input/output spec both sides agree on", correct: true },
          { text: "A shared mutable notes file", correct: false },
          { text: "A prompt telling agents to be nice", correct: false },
          { text: "A permission toggle", correct: false },
        ],
        hints: ["It decouples the roles.", "Typed, not vibes."],
        explode: "The handoff contract — input spec, output spec — is what keeps roles decoupled.",
        bloom: 3,
      },
    ],
    checkpoint: {
      id: "t4-m8-c1",
      title: "m8 gate — orchestration",
      items: [
        {
          id: "t4-m8-c1-i1",
          kind: "mcq",
          prompt: "Supervisor-worker means:",
          options: [
            { text: "One planner delegates scoped tasks to workers", correct: true },
            { text: "Every agent reports to the user on every step", correct: false },
            { text: "A single agent does the whole task", correct: false },
            { text: "A queue of identical calls", correct: false },
          ],
          hints: ["A boss plus executors.", "Delegation with authority."],
          explode: "A supervisor plans and delegates; workers execute scoped subtasks.",
          bloom: 2,
        },
        {
          id: "t4-m8-c1-i2",
          kind: "mcq",
          prompt: "An over-delegation anti-pattern is:",
          options: [
            { text: "More roles than the task complexity justifies", correct: true },
            { text: "One reviewer at the end", correct: false },
            { text: "Two typed handoff messages", correct: false },
            { text: "A single decision maker", correct: false },
          ],
          hints: ["Coordination cost exceeds the split benefit.", "Complexity for its own sake."],
          explode: "Over-delegation adds roles the task does not earn.",
          bloom: 2,
        },
        {
          id: "t4-m8-c1-i3",
          kind: "mcq",
          prompt: "The deciding test for multi-agent is:",
          options: [
            { text: "Eval score, latency, and cost vs. the single agent", correct: true },
            { text: "How many nodes appear in the diagram", correct: false },
            { text: "How many roles have clever names", correct: false },
            { text: "Whether the demo looks busy", correct: false },
          ],
          hints: ["Compare against the simpler baseline.", "The number decides the architecture."],
          explode: "Run both, compare evals and cost — the number picks the shape.",
          bloom: 3,
        },
      ],
      passBar: 0.75,
      seedPool: [641, 643, 647, 653],
      application: {
        brief: [
          "Paste one line naming the two orchestration pieces in CAPS: ROLE for the separation of duties, HANDOFF for the contract between agents.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)role", label: "role token", points: 1 },
            { re: "(?i)handoff", label: "handoff token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "supervisor-worker", def: "One planner delegates scoped tasks to workers." },
        { term: "pipeline", def: "Roles in a fixed order with typed handoffs." },
        { term: "handoff contract", def: "The input/output spec two roles agree on." },
        { term: "scope reduction", def: "Each role owns a smaller, clearer job." },
        { term: "orchestration anti-pattern", def: "Over-delegation, no authority, hidden state." },
      ],
      cheatLines: [
        "Roles buy parallelism or they cost coordination.",
        "Handoffs are typed contracts, not vibes.",
        "Two roles on one dataset is one role.",
        "The eval, not the diagram, picks the shape.",
      ],
      runBook: [
        "Write a 3-role split with an input/output spec per handoff.",
        "Refactor a single agent into researcher, writer, reviewer.",
        "Run single vs. 3-role and compare latency, cost, and score.",
      ],
      pointers: [
        { label: "Anthropic — Building effective agents", href: "https://www.anthropic.com/research/building-effective-agents", why: "Workflow and orchestration patterns from the field." },
        { label: "LangChain — documentation", href: "https://python.langchain.com", why: "Multi-agent patterns and subagent tooling." },
        { label: "Anthropic — Evaluating AI agents", href: "https://www.anthropic.com/engineering/evaluating-ai-agents", why: "Deciding between agent shapes by evaluation." },
      ],
    },
    fieldNotes: [
      { takeaway: "The four-agent swarm died when the cost trace showed the single agent passed the eval.", source: "field note: orchestration, 2026" },
      { takeaway: "Handoff contracts turned blame-the-role debates into typed interfaces.", source: "field note: platform team, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "Anthropic building-effective-agents + LangChain orchestration docs, 2026-09-23",
      whatChanged: "2026.09.8: T4 authored — module m8, multi-agent orchestration (report 03 M8).",
    },
  },
  {
    id: "t4-m9",
    trackId: "T4",
    phase: "D",
    title: "Protocols and interoperability",
    outcome:
      "Stand up a tool server behind a protocol, connect an agent client to it, and name the boundary.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: what a protocol solves that a framework does not.",
    lessons: [
      {
        id: "t4-m9-l1",
        order: 1,
        title: "Protocols vs. frameworks, and MCP",
        minutes: 6,
        oneLineArtifactPrompt: "One line: the three roles a tool protocol names.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The toolset was locked to the framework. A standards-based tool server changed that — suddenly the same agent could act on anyone tools.",
          },
          {
            kind: "text",
            text: "MECHANISM — A protocol is a contract between roles — host, client, server — so tools become swappable units instead of framework strongholds. MCP standardizes how a tool server exposes tool schemas and how an agent client calls them. The server owns the implementations, the client owns the loop, and the schema is the shared language.",
          },
          {
            kind: "example",
            title: "SEE IT — The role map",
            body: "Host: the application. Client: the connector that speaks the protocol. Server: the tool implementations. Each boundary drawn once, then reused.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — go end to end\nnpx mcp-server 2-tools --transport=stdio\nagent connect --mcp my-server\nagent call docs.read title=plan  # through the protocol',
            caption: "The tool arrived like a USB device, not a fork.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If changing a tool means restructuring the agent, you skipped the protocol.",
          },
        ],
      },
      {
        id: "t4-m9-l2",
        order: 2,
        title: "Remote tools and service boundaries",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what the client depends on once a tool is remote.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The tool lived in another service codebase. Every change shipped together — until the boundary moved.",
          },
          {
            kind: "text",
            text: "MECHANISM — Remote tools put the boundary where the expertise lives: auth at the server, the schema as the contract, and a client that never knows the implementation. That changes deployment and trust: you vet a server contract, its permissions, and its failure behavior instead of reading its source.",
          },
          {
            kind: "example",
            title: "SEE IT — The service boundary",
            body: "Agent client → protocol → tool server, where the server carries its own auth, schema, and rate caps. The client only ever sees the contract.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — add one remote tool\nnpx add-tool --server ops --schema tools/ops.schema.json\ngrep capture tools/ops.schema.json\n# the client now depends on that schema, nothing else',
            caption: "The client only dependency is the schema.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 agent platforms are protocol-first; standard tool servers make the tool ecosystem portable.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t4-m9-p1",
        kind: "mcq",
        prompt: "A protocol buys you:",
        options: [
          { text: "Swappable tools across frameworks", correct: true },
          { text: "A bigger context window", correct: false },
          { text: "A built-in eval harness", correct: false },
          { text: "The need for a single vendor", correct: false },
        ],
        hints: ["It standardizes the seam.", "Tools become portable."],
        explode: "A protocol standardizes the contact surface, making tools portable.",
        bloom: 2,
      },
      {
        id: "t4-m9-p2",
        kind: "mcq",
        prompt: "In MCP, the server owns:",
        options: [
          { text: "The tool implementations", correct: true },
          { text: "The planning loop", correct: false },
          { text: "The permission matrix of the host", correct: false },
          { text: "The eval dataset", correct: false },
        ],
        hints: ["It exposes schemas and runs tools.", "The client drives the loop."],
        explode: "The server owns and exposes the tool implementations behind schemas.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t4-m9-c1",
      title: "m9 gate — protocols",
      items: [
        {
          id: "t4-m9-c1-i1",
          kind: "mcq",
          prompt: "MCP standardizes:",
          options: [
            { text: "How tool servers expose tools and clients call them", correct: true },
            { text: "Which model every agent must use", correct: false },
            { text: "The eval score formula", correct: false },
            { text: "The agent UI layout", correct: false },
          ],
          hints: ["It is the seam between roles.", "Host, client, server."],
          explode: "MCP is the contract between tool servers and agent clients.",
          bloom: 2,
        },
        {
          id: "t4-m9-c1-i2",
          kind: "mcq",
          prompt: "Once a tool is remote, the client dependency is:",
          options: [
            { text: "The schema and boundary behavior", correct: true },
            { text: "The server source code", correct: false },
            { text: "The server operating system", correct: false },
            { text: "The tool author work hours", correct: false },
          ],
          hints: ["Vet the contract, not the internals.", "Implementation stays hidden."],
          explode: "The client depends on the schema and the boundary, not the internals.",
          bloom: 2,
        },
        {
          id: "t4-m9-c1-i3",
          kind: "mcq",
          prompt: "A remote tool requires you to vet:",
          options: [
            { text: "Contract, permissions, and failure behavior", correct: true },
            { text: "The weather on the server host", correct: false },
            { text: "The model temperature of the host", correct: false },
            { text: "The client startup logo", correct: false },
          ],
          hints: ["Remote means trust moves.", "Three things, reviewed like a dependency."],
          explode: "Remote tools move trust: vet the contract, permissions, and failure behavior.",
          bloom: 3,
        },
      ],
      passBar: 0.75,
      seedPool: [659, 661, 673, 677],
      application: {
        brief: [
          "Paste one line naming the two protocol roles in CAPS: SERVER for the tool owner, CLIENT for the agent that calls it.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)server", label: "server token", points: 1 },
            { re: "(?i)client", label: "client token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "protocol", def: "A contract between roles, not a framework lock-in." },
        { term: "MCP", def: "The Model Context Protocol standardizing tool servers." },
        { term: "host/client/server", def: "The three roles a tool protocol names." },
        { term: "service boundary", def: "Where auth, schema, and failure behavior live." },
      ],
      cheatLines: [
        "A protocol standardizes the seam; a framework owns it.",
        "Server owns tools, client owns the loop.",
        "Remote moves trust to the contract.",
        "If a tool change restructures the agent, you skipped the protocol.",
      ],
      runBook: [
        "Stand up a two-tool MCP server and connect an agent to it.",
        "Call one tool end to end through the protocol.",
        "Draw the host, client, server boundary for a given brief.",
      ],
      pointers: [
        { label: "MCP — Model Context Protocol", href: "https://modelcontextprotocol.io/", why: "The protocol spec and role model." },
        { label: "OpenCode — docs", href: "https://opencode.ai", why: "An agent client that talks a real tool protocol." },
        { label: "LangChain — documentation", href: "https://python.langchain.com", why: "Tool integration and protocol-aware components." },
      ],
    },
    fieldNotes: [
      { takeaway: "Once the tool server stood alone, replacing the tool framework stopped touching agent code.", source: "field note: interop, 2026" },
      { takeaway: "The schema-as-contract made the remote service testable without the agent present.", source: "field note: tooling, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "MCP spec + OpenCode tool protocol docs, 2026-09-23",
      whatChanged: "2026.09.8: T4 authored — module m9, protocols and interoperability (report 03 M9).",
    },
  },
  {
    id: "t4-m10",
    trackId: "T4",
    phase: "D",
    title: "Deploy, observe, and govern an agent",
    outcome:
      "Ship an agent behind auth and rate caps with full traceability and an eval gate in CI.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: how agent ops differs from app ops.",
    lessons: [
      {
        id: "t4-m10-l1",
        order: 1,
        title: "Serving an agent behind rails",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what an agent endpoint needs beyond ordinary HTTP rails.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The agent was the product. It was also unauthenticated, unbounded, and unlogged. That is the before picture.",
          },
          {
            kind: "text",
            text: "MECHANISM — An agent endpoint needs the same rails as any LLM service plus loop-specific ones: identity (authn) and per-tenant authority (authz), rate and cost caps per caller, input validation, and a health route. The loop adds its own blast radius: a runaway spends tokens per step — cap steps and tokens per request at the endpoint, not at billing time.",
          },
          {
            kind: "example",
            title: "SEE IT — The rails list",
            body: "Authn, authz, rate cap, cost cap, validation, health — plus loop-level step and token caps. Missing one and it is a demo.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — stand it up\napp serve --port 8080\ntoken=$(authn issue)\ncurl -H "authorization: bearer $token" -d @task.json localhost:8080/agent\ncurl localhost:8080/health   # loop state: idle',
            caption: "Reachable, authenticated, bounded, alive.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If a health route cannot report loop state, it is a health check of a website, not of an agent.",
          },
        ],
      },
      {
        id: "t4-m10-l2",
        order: 2,
        title: "Observability, evals in CI, and governance",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what a deployable agent must be able to replay.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Support: the agent emailed the wrong customer. The trace linked it to the exact prompt, model, and tool call in one line.",
          },
          {
            kind: "text",
            text: "MECHANISM — Agent ops is not app ops: traces follow the loop — session, parts, tool calls, cost — each request carries a traceable id, and evals gate every model or tool change in CI before deploy. Governance adds the compliance notes: data in and out, retention, and who may invoke which tools. Rehearse rollback for the day a model or tool regresses.",
          },
          {
            kind: "example",
            title: "SEE IT — The trace line",
            body: "Session id, model version, prompt version, tools used, tokens, cost, verdict — one line that closes any complaint.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — gate and replay\nnpm run eval:golden   # CI regression gate\nnpm run trace:replay -- --id $SID\n# one id links prompt, model, tools, cost, verdict',
            caption: "Provenance makes every regression a replay.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 agent platforms ship traces and eval gates by default; the deployable agent is the one that can be replayed.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t4-m10-p1",
        kind: "mcq",
        prompt: "Agent ops differs from app ops mainly in:",
        options: [
          { text: "Tracing the loop and capping per-step token spend", correct: true },
          { text: "Using a different cloud provider", correct: false },
          { text: "Writing prompts in YAML", correct: false },
          { text: "Removing auth from internal routes", correct: false },
        ],
        hints: ["The loop is the unit that burns money.", "Provenance follows parts and calls."],
        explode: "Loop-level traces and per-step token caps are what make agent ops distinct.",
        bloom: 2,
      },
      {
        id: "t4-m10-p2",
        kind: "mcq",
        prompt: "The CI eval gate exists to:",
        options: [
          { text: "Block regressions on model or tool changes", correct: true },
          { text: "Replace the health route", correct: false },
          { text: "Log the user session ids", correct: false },
          { text: "Choose the model temperature", correct: false },
        ],
        hints: ["It runs the golden set on every change.", "CI, not the demo, decides merge."],
        explode: "The eval gate re-runs the golden set and blocks regressions before deploy.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t4-m10-c1",
      title: "m10 gate — agent ops",
      items: [
        {
          id: "t4-m10-c1-i1",
          kind: "mcq",
          prompt: "A runaway agent is bounded by:",
          options: [
            { text: "Step and token caps at the endpoint", correct: true },
            { text: "A polite reminder in the system prompt", correct: false },
            { text: "A smaller health route", correct: false },
            { text: "A weekly cost review", correct: false },
          ],
          hints: ["Enforce where the call happens.", "Not at billing time."],
          explode: "Step and token caps at the endpoint stop a runaway where it runs.",
          bloom: 2,
        },
        {
          id: "t4-m10-c1-i2",
          kind: "mcq",
          prompt: "A useful agent trace includes:",
          options: [
            { text: "Session, model, prompt, tools, cost, verdict in one id", correct: true },
            { text: "The user screen resolution", correct: false },
            { text: "The CSS bundle version", correct: false },
            { text: "The support ticket count", correct: false },
          ],
          hints: ["Replay needs the loop lineage.", "One id links the whole run."],
          explode: "One traceable id links session, model, prompt, tools, cost, verdict.",
          bloom: 2,
        },
        {
          id: "t4-m10-c1-i3",
          kind: "mcq",
          prompt: "Governance for an agent covers:",
          options: [
            { text: "Data in/out, retention, and who may invoke which tools", correct: true },
            { text: "The color of the dashboard", correct: false },
            { text: "The number of icons in the UI", correct: false },
            { text: "The model warm-up time", correct: false },
          ],
          hints: ["Compliance shapes the rails.", "Who, what, where — recorded."],
          explode: "Governance records data in/out, retention, and invocation authority.",
          bloom: 3,
        },
      ],
      passBar: 0.75,
      seedPool: [683, 691, 701, 709],
      application: {
        brief: [
          "Paste one line naming the two ops rails in CAPS: AUTH for the identity gate, TRACE for the loop replay.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)auth", label: "auth token", points: 1 },
            { re: "(?i)trace", label: "trace token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "agent endpoint", def: "The authenticated, rate-capped HTTP surface of an agent." },
        { term: "traceable id", def: "The one id that links a whole loop run." },
        { term: "eval gate", def: "The CI check that blocks regressions on change." },
        { term: "governance", def: "Data in/out, retention, and invocation authority." },
        { term: "rollback rehearsal", def: "Practicing the revert before the incident." },
      ],
      cheatLines: [
        "Auth, caps, validation, health — in that completeness.",
        "Cap steps and tokens at the endpoint, not billing.",
        "One id links session, model, tools, cost, verdict.",
        "Replay the trace or do not call it deployed.",
      ],
      runBook: [
        "Stand up an authenticated agent endpoint with rate and token caps.",
        "Add a traceable id and a golden-set gate in CI.",
        "Rehearse a rollback on a regressed model version.",
      ],
      pointers: [
        { label: "Langfuse — observability", href: "https://langfuse.com/", why: "Traces, cost, and evals for agent loops." },
        { label: "FastAPI — documentation", href: "https://fastapi.tiangolo.com/", why: "The endpoint rails: auth, validation, health." },
        { label: "Anthropic — Evaluating AI agents", href: "https://www.anthropic.com/engineering/evaluating-ai-agents", why: "Eval gates that keep production agents honest." },
      ],
    },
    fieldNotes: [
      { takeaway: "The emailed-the-wrong-customer incident closed the day the trace named the exact tool call.", source: "field note: support, 2026" },
      { takeaway: "The CI eval gate has blocked two model bumps and one prompt edit since it merged.", source: "field note: platform team, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "FastAPI + Langfuse + Anthropic evaluating-ai-agents, 2026-09-23",
      whatChanged: "2026.09.8: T4 authored — module m10, agent ops + capstone kickoff (report 03 M10).",
    },
  },
];