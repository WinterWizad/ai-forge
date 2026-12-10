import type { ContentModule } from "@/types";

const VERIFIED = "2026-09-23";

export const t5Modules: ContentModule[] = [
  {
    id: "t5-m1",
    trackId: "T5",
    phase: "A",
    title: "The ML lifecycle",
    outcome:
      "Frame any ML request as data → model → decision, name the decision the model serves, and tell when ML is not the fix.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: the three stages of the ML lifecycle.",
    lessons: [
      {
        id: "t5-m1-l1",
        order: 1,
        title: "From problem to decision",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what the framing card forces you to decide first.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The team asked for a churn model. They meant a number. The business wanted a decision: who to call. The framing card made that obvious before a single notebook.",
          },
          {
            kind: "text",
            text: "MECHANISM — ML is data → model → decision. Framing starts with the decision the model serves, the data you actually have, and the metric that proxies for value. A model built without a decision in mind optimizes the wrong thing — accuracy nobody uses is still waste.",
          },
          {
            kind: "example",
            title: "SEE IT — The framing card",
            body: "Decision: who to call this week. Inputs: plan history, support tickets, usage. Output: churn risk. Metric: customers kept per call, not accuracy alone.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — the framing card, five lines\ncat > framing.txt <<EOF\ndecision: who to contact this week\ninputs: plan, tickets, usage\noutput: churn risk\neval: saved customers per call\nnon-model: rule + lookup first\nEOF\ncat framing.txt',
            caption: "Five lines that settle what the model is for.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If the decision is vague, the metric is vague, and the model is decorative.",
          },
        ],
      },
      {
        id: "t5-m1-l2",
        order: 2,
        title: "Lifecycle and when ML is not the fix",
        minutes: 5,
        oneLineArtifactPrompt: "One line: when a rule beats a model.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The model improved by 4 percent. The fix that solved the real problem was one rule in the logs, not a change in the weights.",
          },
          {
            kind: "text",
            text: "MECHANISM — The lifecycle runs data → train → validate → serve → monitor → retrain, and each stage fails in its own way. The honest first question is whether a model is even the fix: a rule, a lookup, or a human decision often beats a model — cheaper, explainable, and immune to drift.",
          },
          {
            kind: "example",
            title: "SEE IT — Rule vs model",
            body: "Fraud under $10: rule. VIP routing: lookup. Free-text refund reasons: model. Only the last one needed data science at all.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — the not-a-model check\nrule() { test -z "$1" && echo "rule wins"; }\nlookup() { echo "lookup wins"; }\nhuman() { echo "human wins"; }\nmodel() { echo "model only if none of the above"; }\nmodel  # run the five-line check before any training',
            caption: "Rule, lookup, human — and only then ask for a model.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 AutoML makes pipelines cheap to run; teams still win by framing, not by training more.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t5-m1-p1",
        kind: "mcq",
        prompt: "The ML lifecycle stages, in order, are:",
        options: [
          { text: "Data → train → validate → serve → monitor → retrain", correct: true },
          { text: "Train → data → serve → validate → retrain → monitor", correct: false },
          { text: "Monitor → serve → data → train → retrain → validate", correct: false },
          { text: "Data → serve → monitor → train → validate → retrain", correct: false },
        ],
        hints: ["It starts where raw material enters.", "Retraining closes the loop at the end."],
        explode: "The lifecycle is data, train, validate, serve, monitor, and retrain around the loop.",
        bloom: 1,
      },
      {
        id: "t5-m1-p2",
        kind: "mcq",
        prompt: "Before building a model, the honest first check is:",
        options: [
          { text: "Would a rule, lookup, or human decision win first?", correct: true },
          { text: "Which library trains the fastest?", correct: false },
          { text: "How many GPUs do we have?", correct: false },
          { text: "What accuracy can the demo claim?", correct: false },
        ],
        hints: ["Cheaper options are precedent.", "Training anything is a later step."],
        explode: "Rule, lookup, or a human usually beats a model until they stop working.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t5-m1-c1",
      title: "m1 gate — lifecycle and framing",
      items: [
        {
          id: "t5-m1-c1-i1",
          kind: "mcq",
          prompt: "ML is best framed as:",
          options: [
            { text: "Data → model → decision", correct: true },
            { text: "Prompt → answer → report", correct: false },
            { text: "Hardware → training → scale", correct: false },
            { text: "Labels → predictions → accuracy", correct: false },
          ],
          hints: ["Begin with raw material, end with a choice.", "Accuracy is in the middle, not the end."],
          explode: "Data feeds a model, and the model exists to power a decision.",
          bloom: 1,
        },
        {
          id: "t5-m1-c1-i2",
          kind: "mcq",
          prompt: "A model built without a decision in mind tends to:",
          options: [
            { text: "Optimize a metric nobody uses", correct: true },
            { text: "Fail to load in production", correct: false },
            { text: "Require a GPU cluster", correct: false },
            { text: "Overfit the training data", correct: false },
          ],
          hints: ["The metric is chosen by the decision.", "The failure is strategic, not technical."],
          explode: "Without a decision, the metric drifts; the output is decorative.",
          bloom: 2,
        },
        {
          id: "t5-m1-c1-i3",
          kind: "mcq",
          prompt: "The honest sequence before training a model is:",
          options: [
            { text: "Rule, lookup, human — then model", correct: true },
            { text: "GPU, orchestrator, webhook", correct: false },
            { text: "Notebook, deck, approval", correct: false },
            { text: "Cluster, feature store, dashboard", correct: false },
          ],
          hints: ["Simplest sufficient answer first.", "Models are the fallback, not the default."],
          explode: "Cheap, explainable decisions come first; models justify a cost beyond them.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [719, 727, 733, 739],
      application: {
        brief: [
          "Paste one sentence that frames an ML task in CAPS for the three stages: DATA the input you hold, MODEL the learned mapping, DECISION the action it serves.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)data", label: "data token", points: 1 },
            { re: "(?i)model", label: "model token", points: 1 },
            { re: "(?i)decision", label: "decision token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "ML lifecycle", def: "Data → train → validate → serve → monitor → retrain." },
        { term: "framing", def: "Naming the decision, inputs, output, and metric before building." },
        { term: "decision metric", def: "The number that proxies for business value, not raw accuracy." },
        { term: "baseline", def: "The rule, lookup, or human answer a model must beat." },
        { term: "AutoML", def: "Automated pipeline search; still needs a framed decision." },
      ],
      cheatLines: [
        "Three stages: data, model, decision.",
        "No decision means no metric, and no metric means decoration.",
        "Rule and lookup win before a model gets a try.",
        "Framing is five lines; the notebook comes after.",
      ],
      runBook: [
        "Write the framing card for one real decision.",
        "Run the not-a-model check: rule, lookup, human.",
        "Name the metric that prices the decision, not the accuracy.",
      ],
      pointers: [
        { label: "Scikit-learn — getting started", href: "https://scikit-learn.org/stable/", why: "The standard ML library, ground for the track." },
        { label: "Google — ML crash course", href: "https://developers.google.com/machine-learning/crash-course", why: "Lifecycle framing in an interactive course." },
        { label: "DVC — data versioning", href: "https://dvc.org/", why: "Versioning data across the lifecycle." },
      ],
    },
    fieldNotes: [
      { takeaway: "The churn model that shipped had a decision first: who to call this week.", source: "field note: DS team, 2026" },
      { takeaway: "Half the build-a-model briefs die at the framing card, which is the cheap place to die.", source: "field note: consulting, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "scikit-learn docs + Google ML crash course, 2026-09-23",
      whatChanged: "2026.09.9: T5 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t5-m2",
    trackId: "T5",
    phase: "A",
    title: "Data and features",
    outcome:
      "Clean data, prevent leakage, split honestly, and verify a feature has earned its column.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: the difference between a good metric and a leaked one.",
    lessons: [
      {
        id: "t5-m2-l1",
        order: 1,
        title: "Cleaning and honest splits",
        minutes: 6,
        oneLineArtifactPrompt: "One line: why random splits fail sequential serving.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The eval looked 0.97 until deployment. The split had shuffled rows from the same customer across train and test.",
          },
          {
            kind: "text",
            text: "MECHANISM — Cleaning removes the silent fixes: a NaN policy, duplicates, encoding, and unit errors. Leakage is future or inside information reaching training — shuffled time windows, or near-duplicate rows crossing the split. The split must mirror serving reality: by time or by entity, rarely by random rows when production is sequential.",
          },
          {
            kind: "example",
            title: "SEE IT — Three classic leaks",
            body: "A shuffled 30-day window. Deduplicating rows before the split so the same event lives in both sides. Scaling with statistics computed on the full set including the test rows.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — the one-line leak guard\nassert df.train.customer.isdisjoint(df.test.customer)\nassert sorted(df.test.date.min()) >= sorted(df.train.date.max())',
            caption: "No identity overlap, no time travel across the split.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If a model jumps from 0.8 to 0.97 overnight, suspect leakage, not genius.",
          },
        ],
      },
      {
        id: "t5-m2-l2",
        order: 2,
        title: "Feature engineering with tests",
        minutes: 5,
        oneLineArtifactPrompt: "One line: when a feature has earned its column.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The winning feature was days-since-last-order. One column, three lines of code, more value than three deep models.",
          },
          {
            kind: "text",
            text: "MECHANISM — Features are decisions encoded as columns — derived, aggregated, or transformed, each with a hypothesis. Validate each with a simple split test instead of letting a model bury it. Feature stores version them like code, with a source lineage for every column.",
          },
          {
            kind: "example",
            title: "SEE IT — Feature vs target",
            body: "days_since_last_order with weekly totals beats omitting it. A feature without a hypothesis is a lottery ticket; one with a hypothesis and a test result is engineering.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — is the feature earning its keep?\nadd = fit(train.copy(), "days_since_last_order")\nscore_add, score_base = evaluate(add), evaluate(base)\nkeep = score_add - score_base\nprint("keep feature if", keep, "> 0")',
            caption: "One derived feature, one clean metric move.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 teams version features in stores; a feature without a lineage is a rumor.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t5-m2-p1",
        kind: "mcq",
        prompt: "Leakage is:",
        options: [
          { text: "Information from the future or the test set reaching training", correct: true },
          { text: "A model answering too slowly", correct: false },
          { text: "A missing-value encoding choice", correct: false },
          { text: "A feature with no documentation", correct: false },
        ],
        hints: ["It inflates the eval but dies in production.", "Time and identity give it away."],
        explode: "Leakage lets training see what serving would not, inflating eval scores.",
        bloom: 1,
      },
      {
        id: "t5-m2-p2",
        kind: "mcq",
        prompt: "An honest split for time-sequential production data is:",
        options: [
          { text: "By time, so test is strictly after train", correct: true },
          { text: "Random rows across the whole set", correct: false },
          { text: "The rows with the most missing values", correct: false },
          { text: "The highest-scoring examples", correct: false },
        ],
        hints: ["Serving sees the future only after training.", "Randomness misleads when time matters."],
        explode: "Sequential production needs time-ordered splits, not shuffle.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t5-m2-c1",
      title: "m2 gate — data and features",
      items: [
        {
          id: "t5-m2-c1-i1",
          kind: "mcq",
          prompt: "The classic leak in a time-based task is:",
          options: [
            { text: "Test and train sharing future or same-window rows", correct: true },
            { text: "A low learning rate", correct: false },
            { text: "A large number of features", correct: false },
            { text: "A dataclass without serialization", correct: false },
          ],
          hints: ["Time is the tell.", "Inflated eval, broken serving."],
          explode: "Future or overlapping information entering training is the leak.",
          bloom: 1,
        },
        {
          id: "t5-m2-c1-i2",
          kind: "mcq",
          prompt: "The split should mirror:",
          options: [
            { text: "How serving will actually see the data", correct: true },
            { text: "The prettiest cluster picture", correct: false },
            { text: "The order the notebook was written", correct: false },
            { text: "The largest split we can afford", correct: false },
          ],
          hints: ["Production is sequential and by entity.", "The eval must survive that reality."],
          explode: "An honest split reproduces the serving reality.",
          bloom: 2,
        },
        {
          id: "t5-m2-c1-i3",
          kind: "mcq",
          prompt: "A feature has earned its column when:",
          options: [
            { text: "It moves the metric in an honest split test", correct: true },
            { text: "It has a clever-sounding name", correct: false },
            { text: "It took three hours to engineer", correct: false },
            { text: "It uses every other column", correct: false },
          ],
          hints: ["Evidence, not effort, decides.", "One feature, one test."],
          explode: "Features earn their columns by moving a validated metric.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [743, 751, 757, 761],
      application: {
        brief: [
          "Paste one sentence naming the honest SPLIT that mirrors serving, and the LEAK that inflates evals but dies in production.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)split", label: "split token", points: 1 },
            { re: "(?i)leak", label: "leak token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "leakage", def: "Future or test-side information reaching training." },
        { term: "honest split", def: "A split that mirrors how serving sees data." },
        { term: "feature store", def: "Versioned, lineage-tracked feature repository." },
        { term: "feature lineage", def: "The source trace behind a column." },
      ],
      cheatLines: [
        "An overnight 0.97 is a leak, not a miracle.",
        "Split by time and by entity when serving is sequential.",
        "One feature, one hypothesis, one split test.",
        "A feature without lineage is a rumor.",
      ],
      runBook: [
        "Assert identity and time disjointness across the split.",
        "Add one derived feature and measure the honest move.",
        "Drop a feature whose test returned no move.",
      ],
      pointers: [
        { label: "Scikit-learn — preprocessing", href: "https://scikit-learn.org/stable/", why: "Cleaning and scaling utilities behind the track." },
        { label: "Pandas — data wrangling", href: "https://pandas.pydata.org/", why: "Data cleaning and reshaping day to day." },
        { label: "DVC — data versioning", href: "https://dvc.org/", why: "Leak-proof, versioned data pipelines." },
      ],
    },
    fieldNotes: [
      { takeaway: "The 0.97 that died at launch was shuffled same-window rows — the eval had seen the future.", source: "field note: MLE, 2026" },
      { takeaway: "days_since_last_order won the feature review because it came with a test result.", source: "field note: feature review, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "scikit-learn + pandas + DVC docs, 2026-09-23",
      whatChanged: "2026.09.9: T5 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t5-m3",
    trackId: "T5",
    phase: "B",
    title: "Supervised learning core",
    outcome:
      "Pick regression or classification by the target, explain bias-variance, and use regularization to trade variance for bias.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: what the bias-variance tradeoff means in a sentence.",
    lessons: [
      {
        id: "t5-m3-l1",
        order: 1,
        title: "Regression, classification, and the tradeoff",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what the train-versus-test gap reveals.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The perfect-looking model failed on real weeks. It had memorized training noise instead of reading the signal.",
          },
          {
            kind: "text",
            text: "MECHANISM — Supervised learning maps features to a target. Regression predicts numbers; classification predicts categories or their probabilities. Error splits into bias, the systematic miss, and variance, sensitivity to training noise. Complex models lower bias but raise variance — that tradeoff is the central tuning problem in the track.",
          },
          {
            kind: "example",
            title: "SEE IT — Underfit vs overfit",
            body: "Underfit: train error high, test error high — too simple. Well-fit: train low, test low. Overfit: train very low, test high — memorized noise.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — read the gap\nfor m in [deep, simple]:\n  m.fit(train); print(m.name, "train", m.score(train), "test", m.score(test))\n# the train-test gap is the variance story',
            caption: "Two models, one read: where the gap lives.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — Read the test error. Train error is the model's opinion; test error is the evidence.",
          },
        ],
      },
      {
        id: "t5-m3-l2",
        order: 2,
        title: "Regularization",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what L1 does that L2 does not.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Lasso zeroed out fourteen of twenty features and scored the same. Simpler, smaller, and the coefficients started saying something.",
          },
          {
            kind: "text",
            text: "MECHANISM — Regularization penalizes complexity on purpose: L1, lasso, drives coefficients to zero and does feature selection; L2, ridge, shrinks them toward zero for stability. The strength dial trades variance for bias, and the smallest model within the error band is the professional pick.",
          },
          {
            kind: "example",
            title: "SEE IT — L1 vs L2",
            body: "Lasso at strength s leaves three nonzero coefficients: the feature selection you can defend. Ridge keeps all twenty but small: stability when all inputs matter a little.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — smallest model in the band\nfor a in [0.01, 0.1, 1.0, 10.0]:\n  m = Ridge(alpha=a).fit(train); print(a, round(m.score(test), 4))\n# pick the smallest model whose test score stays in the band',
            caption: "The regularization dial, read on test error.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 tooling auto-tunes regularization in pipelines; knowing why still sets the dial.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t5-m3-p1",
        kind: "mcq",
        prompt: "Regression predicts:",
        options: [
          { text: "Continuous numeric targets", correct: true },
          { text: "Only binary labels", correct: false },
          { text: "Category names with no scores", correct: false },
          { text: "Random seeds", correct: false },
        ],
        hints: ["Think prices and temperatures.", "Classification is the categorical sibling."],
        explode: "Regression outputs a continuous number; classification outputs a category or probability.",
        bloom: 1,
      },
      {
        id: "t5-m3-p2",
        kind: "mcq",
        prompt: "High variance shows up as:",
        options: [
          { text: "Very low train error and high test error", correct: true },
          { text: "High error on both train and test", correct: false },
          { text: "A perfectly flat learning curve", correct: false },
          { text: "Zero regularization needed", correct: false },
        ],
        hints: ["The model learned the noise.", "The gap is the giveaway."],
        explode: "Variance means memorized training noise: train great, test poor.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t5-m3-c1",
      title: "m3 gate — supervised core",
      items: [
        {
          id: "t5-m3-c1-i1",
          kind: "mcq",
          prompt: "The bias-variance tradeoff is:",
          options: [
            { text: "Complex models cut bias but raise sensitivity to noise", correct: true },
            { text: "More data always removes both", correct: false },
            { text: "GPU count fixes test error", correct: false },
            { text: "Classification avoids the tradeoff", correct: false },
          ],
          hints: ["Complexity is the dial.", "Both errors move in opposite ways."],
          explode: "Bias falls and variance rises as models grow — the central tuning axis.",
          bloom: 2,
        },
        {
          id: "t5-m3-c1-i2",
          kind: "mcq",
          prompt: "L1 regularization tends to:",
          options: [
            { text: "Drive coefficients to zero for feature selection", correct: true },
            { text: "Increase the learning rate", correct: false },
            { text: "Duplicate the training rows", correct: false },
            { text: "Drop entire columns randomly", correct: false },
          ],
          hints: ["Lasso does selection.", "Ridge does the shrinking sibling."],
          explode: "L1 zeros coefficients; L2 shrinks all of them.",
          bloom: 1,
        },
        {
          id: "t5-m3-c1-i3",
          kind: "mcq",
          prompt: "The evidence for a model is:",
          options: [
            { text: "The test error, not the train error", correct: true },
            { text: "The train error alone", correct: false },
            { text: "The number of hidden layers", correct: false },
            { text: "The demo's reaction", correct: false },
          ],
          hints: ["Train error is the model's own opinion.", "Generalization is the question."],
          explode: "Test error measures generalization; train error measures memory.",
          bloom: 1,
        },
      ],
      passBar: 0.75,
      seedPool: [769, 773, 787, 797],
      application: {
        brief: [
          "Paste one sentence using the words BIAS and VARIANCE to explain why a complex model can fail its test set even though it nails training.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)bias", label: "bias token", points: 1 },
            { re: "(?i)variance", label: "variance token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "regression", def: "Modeling a continuous numeric target." },
        { term: "classification", def: "Modeling a categorical target, usually with probabilities." },
        { term: "bias", def: "The systematic miss a model makes regardless of data." },
        { term: "variance", def: "Sensitivity to the noise in the training sample." },
        { term: "regularization", def: "Penalizing complexity to trade variance for bias." },
      ],
      cheatLines: [
        "Regression numbers, classification categories.",
        "The gap between train and test is the variance read.",
        "L1 selects, L2 shrinks.",
        "Pick the smallest model inside the error band.",
      ],
      runBook: [
        "Fit a deep and a simple model; read the train-test gap.",
        "Sweep ridge strength and note the error band.",
        "Keep the smallest model whose test score stays in the band.",
      ],
      pointers: [
        { label: "Scikit-learn — linear models", href: "https://scikit-learn.org/stable/", why: "Ridge, Lasso, and the supervised core in one library." },
        { label: "PyTorch — documentation", href: "https://pytorch.org/docs/stable/index.html", why: "Neural implementations, the deep-learning sequel later." },
      ],
    },
    fieldNotes: [
      { takeaway: "The perfect-looking model was a variance story: the test gap told it in one print.", source: "field note: MLE, 2026" },
      { takeaway: "Lasso's zeroed coefficients ended a feature turf war — selection by evidence, not opinion.", source: "field note: DS squad, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "scikit-learn linear models + PyTorch docs, 2026-09-23",
      whatChanged: "2026.09.9: T5 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t5-m4",
    trackId: "T5",
    phase: "B",
    title: "Evaluation for decisions",
    outcome:
      "Pick precision, recall, or ROC by the decision they drive, and price model mistakes as business loss.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: why accuracy is often the wrong metric.",
    lessons: [
      {
        id: "t5-m4-l1",
        order: 1,
        title: "Metrics are decisions",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what precision and recall each count.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — 99 percent accuracy on a fraud filter. It said no to nothing, and it quietly shipped the one percent that cost a quarter.",
          },
          {
            kind: "text",
            text: "MECHANISM — Accuracy counts what the model got right and hides class imbalance. Precision asks: of the positives we predicted, how many were right. Recall asks: of the true positives, how many did we catch. They trade off at a threshold, so the choice is the metric that prices the mistake — false positives versus false negatives.",
          },
          {
            kind: "example",
            title: "SEE IT — The confusion table with prices",
            body: "FP on a fraud filter costs a manual review. FN costs the fraud amount. A 99 percent accuracy that maximizes FN is a 99 percent failure of the decision.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — read the tradeoff\nfor t in [0.3, 0.5, 0.7]:\n  p, r = precision(y, pred(t)), recall(y, pred(t))\n  print(t, "precision", round(p, 2), "recall", round(r, 2))',
            caption: "The threshold dial, in precision and recall terms.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If you cannot say which mistake is more expensive, you do not have a metric yet.",
          },
        ],
      },
      {
        id: "t5-m4-l2",
        order: 2,
        title: "ROC, the operating point, and loss",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what an operating point is.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The model was unchanged; moving the threshold moved the profit. Nobody had modeled the threshold.",
          },
          {
            kind: "text",
            text: "MECHANISM — ROC and AUC describe the whole threshold tradeoff but abstract it away from action. The decision needs an operating point: the threshold that minimizes expected loss, computed as cost of false positive times count plus cost of false negative times count. The model scores candidates; the loss table decides.",
          },
          {
            kind: "example",
            title: "SEE IT — The loss table",
            body: "Threshold 0.3: 40 FP × 5 dollars + 2 FN × 500 dollars = 1200. Threshold 0.7: 10 FP × 5 + 8 FN × 500 = 4050. The lower threshold wins, and the AUC never said it.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — price the operating point\nfor t in candidates:\n  loss = fp(t) * 5 + fn(t) * 500\n  print(t, "expected loss", loss)\n# choose the threshold with the smallest loss, not the largest AUC',
            caption: "The business loss, not the curve, picks the threshold.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 evaluation reads like finance: threshold, loss, and expected value on the page.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t5-m4-p1",
        kind: "mcq",
        prompt: "Accuracy hides:",
        options: [
          { text: "Class imbalance and the price of mistakes", correct: true },
          { text: "The training loss", correct: false },
          { text: "The latency budget", correct: false },
          { text: "The regularization strength", correct: false },
        ],
        hints: ["A rare class makes accuracy trivially high.", "Mistakes have different costs."],
        explode: "Accuracy ignores imbalance and the differing costs of errors.",
        bloom: 2,
      },
      {
        id: "t5-m4-p2",
        kind: "mcq",
        prompt: "The operating point on a ROC curve is:",
        options: [
          { text: "The threshold minimizing expected business loss", correct: true },
          { text: "The point with the highest accuracy", correct: false },
          { text: "The last training epoch", correct: false },
          { text: "The centroid of the data", correct: false },
        ],
        hints: ["AUC picks no point; the decision needs one.", "Price each mistake to pick it."],
        explode: "The operating point is the threshold chosen by expected loss.",
        bloom: 3,
      },
    ],
    checkpoint: {
      id: "t5-m4-c1",
      title: "m4 gate — eval for decisions",
      items: [
        {
          id: "t5-m4-c1-i1",
          kind: "mcq",
          prompt: "Precision measures:",
          options: [
            { text: "Of predicted positives, how many were right", correct: true },
            { text: "Of true positives, how many were caught", correct: false },
            { text: "Total correct over total predictions", correct: false },
            { text: "The AUC under the curve", correct: false },
          ],
          hints: ["Start from the predictions.", "Its cousin starts from the truth."],
          explode: "Precision is correctness among the positives we predicted.",
          bloom: 1,
        },
        {
          id: "t5-m4-c1-i2",
          kind: "mcq",
          prompt: "Recall measures:",
          options: [
            { text: "Of true positives, how many we caught", correct: true },
            { text: "Of predicted positives, how many were right", correct: false },
            { text: "The model parameter count", correct: false },
            { text: "The false positive rate alone", correct: false },
          ],
          hints: ["Start from the truth.", "Its cousin starts from the predictions."],
          explode: "Recall is how much of the true positives we found.",
          bloom: 1,
        },
        {
          id: "t5-m4-c1-i3",
          kind: "mcq",
          prompt: "AUC abstracts the threshold away, so the decision needs:",
          options: [
            { text: "The operating point that minimizes expected loss", correct: true },
            { text: "A bigger GPU", correct: false },
            { text: "More hidden layers", correct: false },
            { text: "A live dashboard", correct: false },
          ],
          hints: ["The curve is a summary; the decision is one threshold.", "Price each mistake to pick it."],
          explode: "The operating point — chosen by the loss table — is how the curve becomes a decision.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [809, 811, 821, 823],
      application: {
        brief: [
          "Paste one sentence that chooses between PRECISION and RECALL for a decision and names the mistake each one would rather avoid.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)precision", label: "precision token", points: 1 },
            { re: "(?i)recall", label: "recall token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "accuracy", def: "Correct predictions over all predictions; hides imbalance." },
        { term: "precision", def: "Of predicted positives, how many were right." },
        { term: "recall", def: "Of true positives, how many were caught." },
        { term: "ROC / AUC", def: "The full threshold tradeoff, summarized." },
        { term: "operating point", def: "The threshold minimizing expected business loss." },
      ],
      cheatLines: [
        "Accuracy is a class-balance disguise.",
        "Precision prices false positives; recall prices false negatives.",
        "AUC picks no threshold; the loss table does.",
        "Expected loss = fp count × fp cost + fn count × fn cost.",
      ],
      runBook: [
        "Print precision and recall across three thresholds.",
        "Build the loss table and price each operating point.",
        "Choose the threshold, then write the one-line decision.",
      ],
      pointers: [
        { label: "Scikit-learn — metrics", href: "https://scikit-learn.org/stable/", why: "Precision, recall, ROC, and loss in the metrics module." },
        { label: "Kaggle — learn catalog", href: "https://www.kaggle.com/learn", why: "Hands-on classification and evaluation practice." },
      ],
    },
    fieldNotes: [
      { takeaway: "The 99 percent fraud filter was a recall disaster wearing an accuracy costume.", source: "field note: risk team, 2026" },
      { takeaway: "Pricing fp and fn ended the argument over the threshold in one spreadsheet.", source: "field note: operations review, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "scikit-learn metrics + Kaggle learn, 2026-09-23",
      whatChanged: "2026.09.9: T5 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t5-m5",
    trackId: "T5",
    phase: "C",
    title: "Optimization and training hygiene",
    outcome:
      "Read learning curves, catch overfitting, stop at the right epoch, and track every experiment like code.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: what a widening train-validation gap means.",
    lessons: [
      {
        id: "t5-m5-l1",
        order: 1,
        title: "Learning curves and overfitting",
        minutes: 6,
        oneLineArtifactPrompt: "One line: which curve decides the best epoch.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — At epoch forty the training loss kept falling while validation had bottomed at fifteen. The notebook kept running because nobody watched the second line.",
          },
          {
            kind: "text",
            text: "MECHANISM — The training curve shows gradients at work; the validation curve shows generalization. Overfitting appears as the widening gap between them — the model memorizes training and spits on validation. Stop at the validation minimum, not the training minimum; early stopping is the cheapest regularizer there is.",
          },
          {
            kind: "example",
            title: "SEE IT — Three curve shapes",
            body: "Underfit: both lines high and flat. Well-fit: the validation minimum, chosen. Overfit: train falling, validation curving back up — the gap is the alarm.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — watch both lines\nfor e in epochs:\n  print(e, round(train_loss[e], 3), round(val_loss[e], 3))\nbest = min(range(epochs), key=val_loss.__getitem__)\nprint("best epoch", best, "gap", val_loss[best] - train_loss[best])',
            caption: "The validation minimum picks the epoch; the gap reads the overfit.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — The last epoch is rarely the best epoch.",
          },
        ],
      },
      {
        id: "t5-m5-l2",
        order: 2,
        title: "Experiment tracking",
        minutes: 5,
        oneLineArtifactPrompt: "One line: the row an experiment ledger needs to be reproducible.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — best_model_final_v3_REAL dot ipynb is not a version. It is a confession.",
          },
          {
            kind: "text",
            text: "MECHANISM — Every experiment gets a recorded row: data hash, split seed, hyperparameters, metric, and artifact links. Tracking turns what-worked into a query. Reproducibility is the contract: the recorded row must rebuild the run. Notebooks are disposable; the ledger is durable.",
          },
          {
            kind: "example",
            title: "SEE IT — One experiment row",
            body: "data 7f2c1a · seed 42 · alpha 0.1 · layers 2 · val_loss 0.31 · model art-9e8. Rerun it tomorrow and the row rebuilds the run.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — log, then reread\nledger=experiments.tsv\necho -e "$(sha256sum data.csv | cut -c1-6)\\tseed 42\\talpha 0.1\\tval 0.31" >> $ledger\nawk -F"\\t" "{print \\\$1, \\\$4}" $ledger | tail -5',
            caption: "One row per run: data, seed, params, metric.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 crews treat notebooks as disposable and ledgers as durable.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t5-m5-p1",
        kind: "mcq",
        prompt: "The best checkpoint is chosen by:",
        options: [
          { text: "The validation loss minimum", correct: true },
          { text: "The last training epoch", correct: false },
          { text: "The smallest weight norm", correct: false },
          { text: "The fastest epoch", correct: false },
        ],
        hints: ["Training loss is the model's opinion.", "Generalization speaks on validation."],
        explode: "Validation loss, not the final epoch, picks the checkpoint.",
        bloom: 1,
      },
      {
        id: "t5-m5-p2",
        kind: "mcq",
        prompt: "Reproducibility means:",
        options: [
          { text: "The recorded row rebuilds the run", correct: true },
          { text: "The notebook has pretty plots", correct: false },
          { text: "The demo runs on every laptop", correct: false },
          { text: "The loss is under one", correct: false },
        ],
        hints: ["It is a contract, not a vibe.", "Data and seed are pinned."],
        explode: "A reproducible run rebuilds from its ledger row.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t5-m5-c1",
      title: "m5 gate — training hygiene",
      items: [
        {
          id: "t5-m5-c1-i1",
          kind: "mcq",
          prompt: "A widening train-validation gap means:",
          options: [
            { text: "The model is overfitting", correct: true },
            { text: "The GPU is too slow", correct: false },
            { text: "The data is too clean", correct: false },
            { text: "The metric is inverted", correct: false },
          ],
          hints: ["Train improves, validation does not.", "Memorization is the diagnosis."],
          explode: "The widening gap is the signature of overfitting.",
          bloom: 1,
        },
        {
          id: "t5-m5-c1-i2",
          kind: "mcq",
          prompt: "Early stopping uses:",
          options: [
            { text: "The validation loss minimum", correct: true },
            { text: "The training loss minimum", correct: false },
            { text: "The wall-clock time cap", correct: false },
            { text: "The data size", correct: false },
          ],
          hints: ["It is a regularizer.", "It keeps the epoch that generalizes."],
          explode: "Early stopping freezes weights at the validation minimum.",
          bloom: 1,
        },
        {
          id: "t5-m5-c1-i3",
          kind: "mcq",
          prompt: "An experiment ledger row must record:",
          options: [
            { text: "Data hash, seed, params, metric, artifacts", correct: true },
            { text: "The notebook file name only", correct: false },
            { text: "The model author's mood", correct: false },
            { text: "The display resolution", correct: false },
          ],
          hints: ["It must rebuild the run.", "Names are not versions."],
          explode: "The row pins everything the run needs to reproduce.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [827, 829, 839, 853],
      application: {
        brief: [
          "Paste one sentence naming the VAL line that picks the best epoch and the STOP move that freezes the model at that validation minimum.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)val", label: "val line token", points: 1 },
            { re: "(?i)stop", label: "stop token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "learning curve", def: "Training and validation loss across epochs." },
        { term: "overfitting", def: "Memorizing training noise; validation diverges." },
        { term: "early stopping", def: "Freezing weights at the validation minimum." },
        { term: "experiment ledger", def: "A recorded row per run: data, seed, params, metric." },
        { term: "reproducibility", def: "Rebuilding any run from its recorded row." },
      ],
      cheatLines: [
        "Watch the validation line; it owns the epoch.",
        "The train-validation gap is the overfit alarm.",
        "The last epoch is rarely the best epoch.",
        "Notebooks are disposable; ledger rows are durable.",
      ],
      runBook: [
        "Print train and validation loss per epoch and pick the val minimum.",
        "Log every run: data hash, seed, params, metric.",
        "Rerun a logged experiment and confirm the metric reproduces.",
      ],
      pointers: [
        { label: "MLflow — experiment tracking", href: "https://mlflow.org/", why: "The ledger that turns what-worked into a query." },
        { label: "Scikit-learn — learning curves", href: "https://scikit-learn.org/stable/", why: "Curve utilities that make overfitting visible." },
      ],
    },
    fieldNotes: [
      { takeaway: "A notebook that kept training past the val minimum cost a week of runway.", source: "field note: MLE, 2026" },
      { takeaway: "The ledger ended the what-version-is-best meeting; the query answered it.", source: "field note: DS squad, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "MLflow + scikit-learn learning curves, 2026-09-23",
      whatChanged: "2026.09.9: T5 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t5-m6",
    trackId: "T5",
    phase: "C",
    title: "Unsupervised and embedding space",
    outcome:
      "Run clustering and dimension reduction, validate them numerically, and build similarity systems with a score.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: how a cluster earns its name.",
    lessons: [
      {
        id: "t5-m6-l1",
        order: 1,
        title: "Clustering and dimension reduction",
        minutes: 6,
        oneLineArtifactPrompt: "One line: the difference between a cluster and a hypothesis.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The four segments were the four colors an analyst picked in a scatter plot. Stated confidently. Validated nowhere.",
          },
          {
            kind: "text",
            text: "MECHANISM — Unsupervised learning finds structure without labels. Clustering groups points; dimension reduction compresses space so the structure survives. K-means returns clusters, not truth — validate with a numerical score before a cluster becomes a segment, and never let the picture be the finding.",
          },
          {
            kind: "example",
            title: "SEE IT — Picture vs number",
            body: "k = 3 prints silhouette 0.12, k = 5 prints 0.34. The plot is prettier at 3; the number says 5.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — let the number pick k\nfor k in range(3, 7):\n  print(k, round(silhouette(fit_kmeans(k), X), 3))\n# the highest score, not the prettiest plot, wins',
            caption: "Cluster validity by score before it becomes a segment.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — A cluster is a hypothesis, tested by a number, before it is a segment.",
          },
        ],
      },
      {
        id: "t5-m6-l2",
        order: 2,
        title: "Similarity systems in embedding space",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what embedding proximity buys over keyword search.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Exact-word search failed on money-back versus refund-policy. Two vectors found them in one step.",
          },
          {
            kind: "text",
            text: "MECHANISM — Embed text or items into a vector space where similarity equals proximity; index the vectors and retrieve top-k by cosine. The embedding choice and its dimension are cost-quality dials. The eval is hits at k on a labeled query set — the same retrieval math the LLM track taught.",
          },
          {
            kind: "example",
            title: "SEE IT — Proximity is meaning",
            body: "money-back and refund-policy land a few degrees apart with cosine 0.91; purchase-history sits far away at 0.5. Neighbors are meaning.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — measure the retrieval\nfor q in queries:\n  top = index.search(embed(q), k=5)\n  hits = sum(1 for r in top if r in labeled[q])\n  print(q, "hits@5", hits / 5)',
            caption: "Similarity judged by hits at k, not by demo.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 similarity systems score like retrieval with labeled sets, not like demos.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t5-m6-p1",
        kind: "mcq",
        prompt: "A clustering result should be validated by:",
        options: [
          { text: "A numerical validity score", correct: true },
          { text: "The prettiest scatter plot", correct: false },
          { text: "The cluster size in pixels", correct: false },
          { text: "The number of colors used", correct: false },
        ],
        hints: ["The picture lies.", "Silhouette and friends judge."],
        explode: "Scores, not pictures, decide whether a cluster is real.",
        bloom: 2,
      },
      {
        id: "t5-m6-p2",
        kind: "mcq",
        prompt: "Embedding dimension choice is:",
        options: [
          { text: "A cost versus quality tradeoff", correct: true },
          { text: "Always the largest possible", correct: false },
          { text: "Unrelated to memory or latency", correct: false },
          { text: "Fixed by UTF-8", correct: false },
        ],
        hints: ["Bigger vectors cost more.", "Quality saturates at some size."],
        explode: "Higher dimensions improve quality up to a point, then cost rules.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t5-m6-c1",
      title: "m6 gate — unsupervised",
      items: [
        {
          id: "t5-m6-c1-i1",
          kind: "mcq",
          prompt: "K-means clusters are best treated as:",
          options: [
            { text: "Hypotheses to validate numerically", correct: true },
            { text: "Ground-truth business segments", correct: false },
            { text: "Deliverable proof of insight", correct: false },
            { text: "Alternatives to classification", correct: false },
          ],
          hints: ["Unsupervised has no labels.", "A score decides the story."],
          explode: "Clusters are hypotheses; validity scores test them.",
          bloom: 2,
        },
        {
          id: "t5-m6-c1-i2",
          kind: "mcq",
          prompt: "Dimension reduction's main job is:",
          options: [
            { text: "Compress space while keeping structure", correct: true },
            { text: "Add random noise to the data", correct: false },
            { text: "Replace the model entirely", correct: false },
            { text: "Reduce the number of classes", correct: false },
          ],
          hints: ["PCA and UMAP compress.", "Structure must survive."],
          explode: "Dimension reduction keeps structure visible in less space.",
          bloom: 1,
        },
        {
          id: "t5-m6-c1-i3",
          kind: "mcq",
          prompt: "Similarity by embeddings is scored by:",
          options: [
            { text: "Hits at k on labeled queries", correct: true },
            { text: "The demo's smoothness", correct: false },
            { text: "The vector store's logo", correct: false },
            { text: "The number of dimensions", correct: false },
          ],
          hints: ["Same retrieval math as search.", "Judged on labeled sets."],
          explode: "Embedding similarity is retrieval, scored by hits at k.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [857, 859, 863, 877],
      application: {
        brief: [
          "Paste one sentence that names what a CLUSTER needs before it becomes a segment, and what an EMBEDDING makes nearby in a similarity search.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)cluster", label: "cluster token", points: 1 },
            { re: "(?i)embed", label: "embed token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "clustering", def: "Grouping points without labels; k-means and friends." },
        { term: "silhouette", def: "A numerical score of cluster separation." },
        { term: "dimension reduction", def: "Compressing space while keeping structure." },
        { term: "embedding space", def: "A vector space where proximity means similarity." },
        { term: "hits at k", def: "Labeled-set retrieval score for similarity systems." },
      ],
      cheatLines: [
        "A cluster is a hypothesis; a score tests it.",
        "The several-color scatter plot is not a finding.",
        "Embedding neighbors are meaning, not decoration.",
        "Similarity systems are retrieval, scored by hits at k.",
      ],
      runBook: [
        "Cluster at several k and pick by validity score.",
        "Scale gap: reduce dimensions, keep structure.",
        "Embed a corpus, search one query, print hits at k.",
      ],
      pointers: [
        { label: "Scikit-learn — clustering", href: "https://scikit-learn.org/stable/", why: "K-means, silhouette, and dimension reduction tooling." },
        { label: "NumPy — arrays", href: "https://numpy.org/", why: "The vector math under embedding distance." },
        { label: "OpenAI — embeddings", href: "https://platform.openai.com/docs/guides/embeddings", why: "Embedding APIs and the retrieval workflow." },
      ],
    },
    fieldNotes: [
      { takeaway: "The four-color segments survived until silhouette said five — then the number won.", source: "field note: analytics, 2026" },
      { takeaway: "money-back and refund-policy were neighbors in the demo; hits at k proved they stay neighbors.", source: "field note: search team, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "scikit-learn clustering + OpenAI embeddings, 2026-09-23",
      whatChanged: "2026.09.9: T5 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t5-m7",
    trackId: "T5",
    phase: "C",
    title: "Model ops (MLOps)",
    outcome:
      "Run training as a versioned pipeline, monitor drift, and trigger retraining by a measured threshold.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: what MLOps owns that a notebook does not.",
    lessons: [
      {
        id: "t5-m7-l1",
        order: 1,
        title: "Pipelines and versioning",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what a pipeline step must record.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The retrained model was better the first week, then quietly worse. Nobody could say what had changed.",
          },
          {
            kind: "text",
            text: "MECHANISM — MLOps runs training as a pipeline: data → features → train → eval → register, with every step versioned — data hash, code hash, model id — and reproducible from a commit. A model without a data lineage is a mystery you will re-live at the worst moment.",
          },
          {
            kind: "example",
            title: "SEE IT — The pipeline with hashes",
            body: "data 7f2c1a → features 9e33 → train 42 (commit a1b2) → eval 0.31 → register model m-88. Each arrow leaves a hash a sled dog could follow.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — tag every step\nsha=$(git rev-parse --short HEAD)\ndata=$(sha256sum data.csv | cut -c1-6)\nrun pipeline.sh --tag "$sha-$data"\nmlflow models register -m models/runs/"$sha-$data" -n prod',
            caption: "Code sha plus data hash, on every artifact.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — Version the data as carefully as the code; stale data is the silent bug.",
          },
        ],
      },
      {
        id: "t5-m7-l2",
        order: 2,
        title: "Monitoring and drift",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what drift turns into with a threshold.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The eval said 0.9 for a month while the weekly numbers said otherwise. The model was fine; the world had moved.",
          },
          {
            kind: "text",
            text: "MECHANISM — Monitor input drift, where the serving distribution moves away from training, and prediction drift, where outputs move. Alert per metric and retrain when drift crosses a threshold. Monitoring turns the-model-is-broken into the-world-moved-with-a-number.",
          },
          {
            kind: "example",
            title: "SEE IT — Drift with a retrain line",
            body: "Feature age crosses the alert line in June; retrain fires; the weekly score returns. The drift score, not a hunch, owns the retrain.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — a drift score, one threshold\nimport numpy as np\ndef gap(train, week):\n  return abs(float(np.mean(week)) - float(np.mean(train)))\ndrift = gap(train_hist, last_week)\nprint("act!", drift, ">=", 0.5) if drift >= 0.5 else print("ok", drift)',
            caption: "The alert fires on a number, not on a feeling.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 platforms watch drift by default; the alert budget is a threshold, not a rumor.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t5-m7-p1",
        kind: "mcq",
        prompt: "Reproducibility in MLOps needs:",
        options: [
          { text: "Hashed data, code, and model lineage", correct: true },
          { text: "A pretty deployment diagram", correct: false },
          { text: "A bigger validation split", correct: false },
          { text: "A scheduled dashboard", correct: false },
        ],
        hints: ["Every step leaves a trail.", "Lineage is the contract."],
        explode: "Versioned data, code, and model ids make runs reproducible.",
        bloom: 2,
      },
      {
        id: "t5-m7-p2",
        kind: "mcq",
        prompt: "Drift means:",
        options: [
          { text: "The serving distribution moved away from training", correct: true },
          { text: "The model lost its git history", correct: false },
          { text: "The accuracy improved automatically", correct: false },
          { text: "The demo crashed", correct: false },
        ],
        hints: ["The world moved.", "It should trigger a threshold."],
        explode: "Drift is the serving data moving away from what the model trained on.",
        bloom: 1,
      },
    ],
    checkpoint: {
      id: "t5-m7-c1",
      title: "m7 gate — model ops",
      items: [
        {
          id: "t5-m7-c1-i1",
          kind: "mcq",
          prompt: "A pipeline step must record:",
          options: [
            { text: "Data hash, code sha, and model id", correct: true },
            { text: "The analyst's display name", correct: false },
            { text: "The notebook title", correct: false },
            { text: "The office floor", correct: false },
          ],
          hints: ["The arrow must be traceable.", "Both artifacts and code."],
          explode: "Every step records enough to reproduce itself.",
          bloom: 1,
        },
        {
          id: "t5-m7-c1-i2",
          kind: "mcq",
          prompt: "The silent bug in retraining is often:",
          options: [
            { text: "Stale or shifted data", correct: true },
            { text: "A missing readme", correct: false },
            { text: "Too many colors in the chart", correct: false },
            { text: "A slow VPN", correct: false },
          ],
          hints: ["The code is fine.", "The data moved."],
          explode: "Retraining trips on data that quietly changed.",
          bloom: 2,
        },
        {
          id: "t5-m7-c1-i3",
          kind: "mcq",
          prompt: "Retraining is triggered by:",
          options: [
            { text: "Measured drift past a threshold", correct: true },
            { text: "A calendar quarter", correct: false },
            { text: "A new dashboard theme", correct: false },
            { text: "A conference announcement", correct: false },
          ],
          hints: ["Alert on the number.", "The threshold is the policy."],
          explode: "Measured drift past a threshold, not a habit, triggers retraining.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [881, 883, 887, 907],
      application: {
        brief: [
          "Paste one sentence naming the [[PIPELINE]] that versions a model from data to registry, and the [[DRIFT]] threshold that triggers a retrain.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)pipeline", label: "pipeline token", points: 1 },
            { re: "(?i)drift", label: "drift token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "pipeline", def: "Versioned train chain: data → features → train → eval → register." },
        { term: "lineage", def: "The traceable hash trail from data to model." },
        { term: "model registry", def: "The versioned catalog of registered models." },
        { term: "drift", def: "Serving distribution moving away from training." },
        { term: "retrain policy", def: "The threshold that turns drift into action." },
      ],
      cheatLines: [
        "Every pipeline step leaves a hash.",
        "Stale data is the silent bug.",
        "Input and prediction drift are the two alarms.",
        "Retrain fires on a number, not on a quarter.",
      ],
      runBook: [
        "Tag a run with code sha and data hash.",
        "Register the model artifact in the registry.",
        "Compute a drift score and compare it to the threshold.",
      ],
      pointers: [
        { label: "MLflow — pipelines and registry", href: "https://mlflow.org/", why: "The registry and lineage spine of MLOps." },
        { label: "Evidently AI — drift", href: "https://www.evidentlyai.com/", why: "Drift measurement and monitoring defaults." },
        { label: "DVC — pipelines", href: "https://dvc.org/", why: "Data versioning that makes lineage real." },
      ],
    },
    fieldNotes: [
      { takeaway: "The quietly-worse model was a data drift story; the shas told it in a minute.", source: "field note: MLOps, 2026" },
      { takeaway: "The retrain policy that fired on a drift score ended the blame-the-MLE meetings.", source: "field note: platform, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "MLflow + Evidently + DVC docs, 2026-09-23",
      whatChanged: "2026.09.9: T5 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t5-m8",
    trackId: "T5",
    phase: "D",
    title: "Serving and scaling",
    outcome:
      "Decide batch versus online serving by freshness and latency, and size the endpoint to its budget.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: the decision between batch and online.",
    lessons: [
      {
        id: "t5-m8-l1",
        order: 1,
        title: "Batch versus online",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what batch serving optimizes for.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The scoring job ran nightly over a hundred million rows, perfect for batch. Then someone asked for per-click scores at press time.",
          },
          {
            kind: "text",
            text: "MECHANISM — Batch serving precomputes scores offline: cheap, fixed latency, no warm endpoint, right for reports and nightly jobs. Online serving answers per request with live features: low latency, always-on cost. The choice is latency times freshness times cost, decided per use case — not by fashion.",
          },
          {
            kind: "example",
            title: "SEE IT — Batch vs online",
            body: "Nightly churn report: batch, zero endpoint cost. Per-click fraud check: online, 200ms budget. Re-rank on a weekly digest: batch that beats the weekly cadence.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — the decision card\necho "freshness: $(ask_daily && echo batch || echo online)"\necho "latency: $(ask_200ms && echo online || echo batch)"\necho "rows: $(ask_many && echo batch-friendly)"',
            caption: "Three questions decide the serving shape.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If a daily score is fine, a batch job is the honest deployment.",
          },
        ],
      },
      {
        id: "t5-m8-l2",
        order: 2,
        title: "Latency budgets and scaling",
        minutes: 5,
        oneLineArtifactPrompt: "One line: why caching beats a bigger model.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The endpoint answered in 900ms on a 200ms budget. The cache landed the win before the model ever ran.",
          },
          {
            kind: "text",
            text: "MECHANISM — Define the latency budget before the architecture: where the model sits, what can cache, what precomputes. Scale decisions follow the budget — bigger batch, GPU batching, precomputed features, or a smaller model that fits the number. The plan starts from the budget, the way a page starts from its load target.",
          },
          {
            kind: "example",
            title: "SEE IT — The budget line",
            body: "Feature store cache 30ms → batch precompute 20ms → model 120ms → serialization 20ms equals 190ms under a 200ms budget. Every term is measured, not wished.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — write the budget\necho "cache: 30ms"\necho "precompute: 20ms"\necho "model: 120ms"\necho "serialize: 20ms"\necho "total: 190ms <= 200ms budget"',
            caption: "Each term measured; the total under budget.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 serving plans start from the latency budget, like app SLOs start from the page budget.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t5-m8-p1",
        kind: "mcq",
        prompt: "Batch serving suits:",
        options: [
          { text: "Precomputed, time-tolerant workloads", correct: true },
          { text: "Sub-second per-click decisions", correct: false },
          { text: "Live feature injection", correct: false },
          { text: "Always-on interactive dashboards", correct: false },
        ],
        hints: ["Think nightly reports.", "Latency-tolerant wins batch."],
        explode: "Batch precomputes scores where freshness tolerates the delay.",
        bloom: 1,
      },
      {
        id: "t5-m8-p2",
        kind: "mcq",
        prompt: "The cheapest latency win is usually:",
        options: [
          { text: "Cache or precompute, not a bigger model", correct: true },
          { text: "A larger GPU tier", correct: false },
          { text: "More hidden layers", correct: false },
          { text: "A second training run", correct: false },
        ],
        hints: ["Eliminate repeated work.", "Model size is the last lever."],
        explode: "Cache and precompute remove work the model never needed to do.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t5-m8-c1",
      title: "m8 gate — serving and scaling",
      items: [
        {
          id: "t5-m8-c1-i1",
          kind: "mcq",
          prompt: "Online serving costs:",
          options: [
            { text: "Always-on compute per request", correct: true },
            { text: "Nothing after training", correct: false },
            { text: "One nightly job", correct: false },
            { text: "Cache misses only", correct: false },
          ],
          hints: ["It answers live.", "Warm endpoints stay warm."],
          explode: "Online serving keeps warm compute on tap per request.",
          bloom: 1,
        },
        {
          id: "t5-m8-c1-i2",
          kind: "mcq",
          prompt: "The serving plan starts from:",
          options: [
            { text: "The latency budget", correct: true },
            { text: "The prettiest deployment diagram", correct: false },
            { text: "The team size", correct: false },
            { text: "The conference talk", correct: false },
          ],
          hints: ["SLOs come from numbers.", "Each term must be measured."],
          explode: "The latency budget decides the architecture.",
          bloom: 2,
        },
        {
          id: "t5-m8-c1-i3",
          kind: "mcq",
          prompt: "When the model exceeds its latency budget, first:",
          options: [
            { text: "Measure cache and precompute wins", correct: true },
            { text: "Buy a bigger GPU immediately", correct: false },
            { text: "Rewrite the whole pipeline", correct: false },
            { text: "Ship anyway", correct: false },
          ],
          hints: ["Eliminate work first.", "Size the model last."],
          explode: "Caching and precompute are the cheap wins before model size.",
          bloom: 3,
        },
      ],
      passBar: 0.75,
      seedPool: [911, 919, 929, 937],
      application: {
        brief: [
          "Paste one sentence that decides BATCH for a daily need or ONLINE for a live need, naming which production shape the freshness and latency choose.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)batch", label: "batch token", points: 1 },
            { re: "(?i)online", label: "online token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "batch serving", def: "Precomputed scoring for latency-tolerant workloads." },
        { term: "online serving", def: "Per-request scoring with live features and warm compute." },
        { term: "latency budget", def: "The measured time plan the architecture must fit." },
        { term: "cache", def: "Storing repeated answers to avoid recomputation." },
        { term: "freshness", def: "How current a score must be to serve the decision." },
      ],
      cheatLines: [
        "Daily score fits a batch job.",
        "Sub-second decisions need online serving.",
        "The latency budget decides the architecture.",
        "Cache and precompute before a bigger model.",
      ],
      runBook: [
        "Answer the three serving questions for one use case.",
        "Write the measured latency budget line by line.",
        "Shave the largest term first, then re-measure.",
      ],
      pointers: [
        { label: "FastAPI — serving endpoints", href: "https://fastapi.tiangolo.com/", why: "Low-cost model endpoints for online serving." },
        { label: "PyTorch — inference docs", href: "https://pytorch.org/docs/stable/index.html", why: "GPU batching and inference patterns." },
      ],
    },
    fieldNotes: [
      { takeaway: "The 900ms endpoint became 190ms with a cache; the bigger GPU was never bought.", source: "field note: serving, 2026" },
      { takeaway: "The per-click ask that died at review had no latency budget — the card killed it in a minute.", source: "field note: review, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "FastAPI + PyTorch inference docs, 2026-09-23",
      whatChanged: "2026.09.9: T5 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t5-m9",
    trackId: "T5",
    phase: "D",
    title: "Governance and ethics",
    outcome:
      "Spot bias in data and outcomes, add a retellable explanation, and map the compliance rails around the model.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: what fairness means as a checkable property.",
    lessons: [
      {
        id: "t5-m9-l1",
        order: 1,
        title: "Bias and fairness",
        minutes: 6,
        oneLineArtifactPrompt: "One line: where bias enters a model.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The screening model was neutral on the page and biased in the data — the label it trained on carried the call.",
          },
          {
            kind: "text",
            text: "MECHANISM — Bias enters with the data and the label, long before the weights. Fairness is a checkable property per group: equal error counts or equal false-positive rates are measurable bars. Audit the dataset for representation and the outcome for per-group error rates, as artifacts — not opinions.",
          },
          {
            kind: "example",
            title: "SEE IT — Error rate by group",
            body: "Group A false-positive rate 0.01; group B 0.11. The model is neutral-sounding and measurably uneven; the table is the artifact the review wants.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — error rates by group\ngroups = df.groupby("cohort")\nfor name, g in groups:\n  fp = (g.pred == 1) & (g.y == 0)\n  print(name, "fp rate", fp.mean().round(3))\n# the largest gap is the first artifact to defend',
            caption: "A fairness read that is a number, not a posture.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — Fairness assumptions live until the error-rate table contradicts them.",
          },
        ],
      },
      {
        id: "t5-m9-l2",
        order: 2,
        title: "Explainability and compliance",
        minutes: 5,
        oneLineArtifactPrompt: "One line: the reason a model must be able to give.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The applicant asked why. The model answered a number, which was not an answer.",
          },
          {
            kind: "text",
            text: "MECHANISM — Explainability is a retellable reason: a feature-contribution read or a rule the domain can verify. Compliance adds the rails: who can see which data, retention policy, audit logs, and a decision record. A model without a reason and a log is not deployable in a regulated context.",
          },
          {
            kind: "example",
            title: "SEE IT — One explain row",
            body: "reason: days-since-last-order down and tickets up pushed risk high; feature contributions -0.4 and +0.3. A sentence the domain can check, plus a log line a regulator can open.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — explain one prediction\nattrs = contributions(model, x)\ntop = sorted(attrs, key=abs(key), reverse=True)[:3]\nreason = ", ".join(f"{k}:{v:+.2f}" for k, v in top)\nlog.write(request_id, decision, reason)',
            caption: "A one-line reason plus a logged decision record.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 regulated deployments ship explain and audit artifacts by default.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t5-m9-p1",
        kind: "mcq",
        prompt: "Bias enters mainly through:",
        options: [
          { text: "The data and labels, before training", correct: true },
          { text: "The model library version", correct: false },
          { text: "The color palette", correct: false },
          { text: "The serving framework", correct: false },
        ],
        hints: ["The label carries the call.", "Weights learn it late."],
        explode: "Bias lives in data and labels long before training.",
        bloom: 2,
      },
      {
        id: "t5-m9-p2",
        kind: "mcq",
        prompt: "Fairness is checkable as:",
        options: [
          { text: "Per-group error rates or counts", correct: true },
          { text: "A mission-statement paragraph", correct: false },
          { text: "The model's confidence", correct: false },
          { text: "The number of dashboards", correct: false },
        ],
        hints: ["Make it a number.", "Break it down by group."],
        explode: "Fairness becomes real as measurable per-group error rates.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t5-m9-c1",
      title: "m9 gate — governance",
      items: [
        {
          id: "t5-m9-c1-i1",
          kind: "mcq",
          prompt: "The fairness bar to compute is:",
          options: [
            { text: "Error rates by group", correct: true },
            { text: "Overall training time", correct: false },
            { text: "Average latency", correct: false },
            { text: "The loss curve area", correct: false },
          ],
          hints: ["Representation and outcomes.", "Compare across cohorts."],
          explode: "Per-group error rates make fairness measurable.",
          bloom: 1,
        },
        {
          id: "t5-m9-c1-i2",
          kind: "mcq",
          prompt: "Explainability means:",
          options: [
            { text: "A feature-level, retellable reason", correct: true },
            { text: "A probability number alone", correct: false },
            { text: "A longer prompt", correct: false },
            { text: "A confident tone", correct: false },
          ],
          hints: ["The domain must check it.", "A number is not a reason."],
          explode: "Explainability is a reason the domain can verify.",
          bloom: 2,
        },
        {
          id: "t5-m9-c1-i3",
          kind: "mcq",
          prompt: "Compliance rails include:",
          options: [
            { text: "Data access, retention, audit logs, decision record", correct: true },
            { text: "A bigger model license", correct: false },
            { text: "A prettier dashboard", correct: false },
            { text: "An office policy poster", correct: false },
          ],
          hints: ["Who, how long, what logged.", "A regulator opens the record."],
          explode: "Compliance is access, retention, logs, and the decision record.",
          bloom: 1,
        },
      ],
      passBar: 0.75,
      seedPool: [941, 947, 953, 967],
      application: {
        brief: [
          "Paste one sentence naming a FAIR bar you measure per group, and the EXPLAIN artifact a user gets instead of just a probability.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)fair", label: "fairness token", points: 1 },
            { re: "(?i)explain", label: "explain token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "bias", def: "Systematic error that enters through data and labels." },
        { term: "fairness", def: "Measurable per-group error rates, not a posture." },
        { term: "parity", def: "Equal error counts or rates across groups." },
        { term: "explainability", def: "A feature-level reason the domain can verify." },
        { term: "compliance", def: "Access, retention, audit logs, and decision records." },
      ],
      cheatLines: [
        "Bias rides in through the label.",
        "The error-rate table is the fairness artifact.",
        "A number is not a reason; explain it.",
        "No log and no reason means no regulated deploy.",
      ],
      runBook: [
        "Print error rates by group and name the largest gap.",
        "Explain one prediction in feature-contribution terms.",
        "Write the compliance rail list: access, retention, logs, record.",
      ],
      pointers: [
        { label: "Fairlearn — fairness metrics", href: "https://fairlearn.org/", why: "Measurable parity and mitigation tooling." },
        { label: "OWASP — GenAI security and governance", href: "https://genai.owasp.org/", why: "The risk and governance rails around AI systems." },
      ],
    },
    fieldNotes: [
      { takeaway: "The neutral-sounding screening model stopped shipping once the group table printed.", source: "field note: review board, 2026" },
      { takeaway: "A regulator asked why; the explain row and the log answered in one screen.", source: "field note: compliance, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "Fairlearn + OWASP GenAI, 2026-09-23",
      whatChanged: "2026.09.9: T5 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t5-m10",
    trackId: "T5",
    phase: "D",
    title: "Capstone — from notebook to served model",
    outcome:
      "Take one model from notebook to a served, monitored, documented deliverable with an eval notebook and a runbook.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: the three artifacts that make a served model credible.",
    lessons: [
      {
        id: "t5-m10-l1",
        order: 1,
        title: "The notebook-to-service path",
        minutes: 6,
        oneLineArtifactPrompt: "One line: the divergence to fix between notebook and service.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The notebook was magical and unservable: absolute paths, unchecked seeds, metrics that would not reproduce.",
          },
          {
            kind: "text",
            text: "MECHANISM — The capstone path freezes data and seed, trains in a script, registers the model, serves it batch or online, monitors it, and documents it. Every step is a real artifact, not a comment. The eval notebook and the MLOps runbook are deliverables on the same page as the metric.",
          },
          {
            kind: "example",
            title: "SEE IT — The artifact list",
            body: "Frozen data file with hash → seed pinned → train.py → registered model id → served endpoint or batch job → drift monitor → eval notebook and runbook. A served model you cannot re-run is a slide.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — make it reproducible\npython train.py --data data.csv --seed 42\nmetric=$(python eval.py --model run)\necho "data sha $(sha256sum data.csv | cut -c1-6) metric $metric"\n# rerun tomorrow, same command, same metric',
            caption: "Fixed seed, hashed data, one command.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If the notebook and the service disagree, the notebook is the bug.",
          },
        ],
      },
      {
        id: "t5-m10-l2",
        order: 2,
        title: "The eval notebook and the runbook",
        minutes: 5,
        oneLineArtifactPrompt: "One line: the runbook sections that make a model operable.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The demo scored 0.93 and the runbook had one line: retrain. That is the difference between a project and a product.",
          },
          {
            kind: "text",
            text: "MECHANISM — The eval notebook records data, splits, metric, loss table, and operating point. The MLOps runbook records how to retrain, how to serve, what to watch, and what to do when drift fires. Together they make the model operable — the difference between a project and a product.",
          },
          {
            kind: "example",
            title: "SEE IT — The runbook checklist",
            body: "retrain from data hash, serve batch or API, watch accuracy and drift, act on the alert. Every line is executable, not inspirational.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — prove the retrain runs from scratch\nrm -rf artifacts && bash runbook/retrain.sh\ncmp <(cat eval/metric.txt) <(cat eval/metric.golden.txt) && echo "reproducible"',
            caption: "The retrain step, proven from a clean slate.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 hiring panels ask for the served model and the runbook; the notebook is not the artifact.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t5-m10-p1",
        kind: "mcq",
        prompt: "The served-model bar includes:",
        options: [
          { text: "Eval notebook, MLOps runbook, and monitoring", correct: true },
          { text: "A single unstoppable notebook", correct: false },
          { text: "A conference demo video", correct: false },
          { text: "One retrain command of undetermined behavior", correct: false },
        ],
        hints: ["Operable means documented actions.", "The notebook alone is a slide."],
        explode: "Eval notebook, runbook, and monitors make the model operable.",
        bloom: 2,
      },
      {
        id: "t5-m10-p2",
        kind: "mcq",
        prompt: "When the notebook and the served service disagree:",
        options: [
          { text: "The notebook is the bug", correct: true },
          { text: "The service is the bug", correct: false },
          { text: "Both stay as-is", correct: false },
          { text: "The metric is rounded", correct: false },
        ],
        hints: ["The service is the deliverable.", "Paper is the suspect."],
        explode: "The served model is truth; the notebook is suspect.",
        bloom: 3,
      },
    ],
    checkpoint: {
      id: "t5-m10-c1",
      title: "m10 gate — capstone",
      items: [
        {
          id: "t5-m10-c1-i1",
          kind: "mcq",
          prompt: "Reproducibility starts with:",
          options: [
            { text: "Seed, data hash, and pinned code", correct: true },
            { text: "A descriptive notebook name", correct: false },
            { text: "A scheduled rerun", correct: false },
            { text: "A longer training budget", correct: false },
          ],
          hints: ["Pin everything the run touches.", "Names do not pin."],
          explode: "Seed, hashed data, and pinned code make the run rebuild.",
          bloom: 1,
        },
        {
          id: "t5-m10-c1-i2",
          kind: "mcq",
          prompt: "The two deliverables beyond the model itself are:",
          options: [
            { text: "The eval notebook and the ops runbook", correct: true },
            { text: "The demo and the deck", correct: false },
            { text: "The blog and the benchmark", correct: false },
            { text: "The ticket and the email", correct: false },
          ],
          hints: ["One proves the metric.", "One proves operation."],
          explode: "The eval notebook defends the metric; the runbook runs the operation.",
          bloom: 1,
        },
        {
          id: "t5-m10-c1-i3",
          kind: "mcq",
          prompt: "Operating a model means:",
          options: [
            { text: "Retrain, serve, monitor, and react are documented", correct: true },
            { text: "The demo plays on loop", correct: false },
            { text: "The score is printed in bold", correct: false },
            { text: "The notebook is archived", correct: false },
          ],
          hints: ["A project becomes a product.", "Actions, documented."],
          explode: "Documented retrain, serve, monitor, and react steps make it operable.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [971, 977, 983, 991],
      application: {
        brief: [
          "Paste one sentence naming the SERVE shape your capstone uses and the RUNBOOK section that would let a stranger retrain it from zero.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)serve", label: "serve token", points: 1 },
            { re: "(?i)runbook", label: "runbook token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "served model", def: "A registered, deployed model a team can call and observe." },
        { term: "eval notebook", def: "Data, splits, metric, loss table, and operating point." },
        { term: "runbook", def: "Documented retrain, serve, monitor, and react actions." },
        { term: "reproducibility", def: "The rerun-from-scratch contract for a build." },
        { term: "operating point", def: "The threshold that turns a score into a decision." },
      ],
      cheatLines: [
        "Notebook to served model is a path, not a rewrite.",
        "Pin seed and data hash before anything else.",
        "The service is truth; the notebook is suspect.",
        "Eval notebook proves it; the runbook operates it.",
      ],
      runBook: [
        "Pin seed and hash the data, then train in a script.",
        "Prove the retrain runs from scratch and matches.",
        "Write the five-runbook lines: retrain, serve, watch, react.",
      ],
      pointers: [
        { label: "DVC — reproduce runs", href: "https://dvc.org/", why: "Pipelines that make retrain-from-scratch real." },
        { label: "MLflow — register and serve", href: "https://mlflow.org/", why: "The register-and-serve rails for the capstone." },
        { label: "PyTorch — deployment", href: "https://pytorch.org/docs/stable/index.html", why: "Export and serve paths for trained models." },
      ],
    },
    fieldNotes: [
      { takeaway: "The serving panel asked for the runbook first; the notebook stayed in a drawer.", source: "field note: panel, 2026" },
      { takeaway: "The reproducible rerun killed a whole class of demo-is-better-than-prod surprises.", source: "field note: capstone, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "DVC + MLflow + PyTorch docs, 2026-09-23",
      whatChanged: "2026.09.9: T5 authored — 10 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
];