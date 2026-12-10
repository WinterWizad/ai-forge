# T5 — Machine Learning · Content Audit

> Source of truth: `src/content/tracks/t5.ts` (generated audit — readable view)
> contentVersion: **2026.09.9** · verifiedAt: **2026-09-23**
> Validation: `npm run validate:content` → **pass** · tests 113/113 ✓ · lint ✓ · tsc ✓

Track summary: **Machine Learning** (phase `branch`, 5 weeks, prereq `T4`)
- Graduation bar: *train and baby-sit one small network*
- Job signal: *ML Engineer*
- Modules: `t5-m1` … `t5-m10` (10 modules · 20 lessons · all lessons are 5-move runs: HOOK → MECHANISM → SEE IT → DO IT → VERIFY)

---

## Module t5-m1 — The ML lifecycle

- Phase A · ~12 min/session · 3 sessions/week
- Outcome: *Frame any ML request as data → model → decision, name the decision the model serves, and tell when ML is not the fix.*
- Artifact prompt: One line: the three stages of the ML lifecycle.

### Lessons

**L1 — From problem to decision** (6 min)
- Artifact prompt: One line: what the framing card forces you to decide first.
- **HOOK** (callout · note) — The team asked for a churn model. They meant a number. The business wanted a decision: who to call. The framing card made that obvious before a single notebook.
- **MECHANISM** (text) — ML is data → model → decision. Framing starts with the decision the model serves, the data you actually have, and the metric that proxies for value. A model built without a decision in mind optimizes the wrong thing — accuracy nobody uses is still waste.
- **SEE IT** (example) — Decision: who to call this week. Inputs: plan history, support tickets, usage. Output: churn risk. Metric: customers kept per call, not accuracy alone.
- **DO IT** (code · bash) — Five lines that settle what the model is for.
- **VERIFY** (callout · tip) — If the decision is vague, the metric is vague, and the model is decorative.

**L2 — Lifecycle and when ML is not the fix** (5 min)
- Artifact prompt: One line: when a rule beats a model.
- **HOOK** (callout · note) — The model improved by 4 percent. The fix that solved the real problem was one rule in the logs, not a change in the weights.
- **MECHANISM** (text) — The lifecycle runs data → train → validate → serve → monitor → retrain, and each stage fails in its own way. The honest first question is whether a model is even the fix: a rule, a lookup, or a human decision often beats a model — cheaper, explainable, and immune to drift.
- **SEE IT** (example) — Fraud under $10: rule. VIP routing: lookup. Free-text refund reasons: model. Only the last one needed data science at all.
- **DO IT** (code · bash) — Rule, lookup, human — and only then ask for a model.
- **VERIFY** (callout · currentness) — 2026 AutoML makes pipelines cheap to run; teams still win by framing, not by training more.

### Practice
- **P1** (mcq · bloom 1) — The ML lifecycle stages, in order, are: → *Data → train → validate → serve → monitor → retrain* ✓
- **P2** (mcq · bloom 2) — Before building a model, the honest first check is: → *Would a rule, lookup, or human decision win first?* ✓

### Checkpoint — m1 gate — lifecycle and framing
- passBar `0.75` · seedPool `[719, 727, 733, 739]`
- I1 (mcq · bloom 1) — ML is best framed as: → *Data → model → decision*
- I2 (mcq · bloom 2) — A model built without a decision in mind tends to: → *Optimize a metric nobody uses*
- I3 (mcq · bloom 2) — The honest sequence before training a model is: → *Rule, lookup, human — then model*
- **Application brief**: "Paste one sentence that frames an ML task in CAPS for the three stages: DATA the input you hold, MODEL the learned mapping, DECISION the action it serves."
- **Verifier** (regexes): `(?i)data` · `(?i)model` · `(?i)decision` (3 pts total)

### Study card
- **Key terms**: ML lifecycle; framing; decision metric; baseline; AutoML
- **Cheat lines**:
  - Three stages: data, model, decision.
  - No decision means no metric, and no metric means decoration.
  - Rule and lookup win before a model gets a try.
  - Framing is five lines; the notebook comes after.
- **Run book**:
  1. Write the framing card for one real decision.
  2. Run the not-a-model check: rule, lookup, human.
  3. Name the metric that prices the decision, not the accuracy.
- **Pointers**:
  - Scikit-learn — getting started → https://scikit-learn.org/stable/
  - Google — ML crash course → https://developers.google.com/machine-learning/crash-course
  - DVC — data versioning → https://dvc.org/

### Field notes
- The churn model that shipped had a decision first: who to call this week. *(field note: DS team, 2026)*
- Half the build-a-model briefs die at the framing card, which is the cheap place to die. *(field note: consulting, 2026)*

---

## Module t5-m2 — Data and features

- Phase A · ~12 min/session · 3 sessions/week
- Outcome: *Clean data, prevent leakage, split honestly, and verify a feature has earned its column.*
- Artifact prompt: One line: the difference between a good metric and a leaked one.

### Lessons

**L1 — Cleaning and honest splits** (6 min)
- Artifact prompt: One line: why random splits fail sequential serving.
- **HOOK** (callout · note) — The eval looked 0.97 until deployment. The split had shuffled rows from the same customer across train and test.
- **MECHANISM** (text) — Cleaning removes the silent fixes: a NaN policy, duplicates, encoding, and unit errors. Leakage is future or inside information reaching training — shuffled time windows, or near-duplicate rows crossing the split. The split must mirror serving reality: by time or by entity, rarely by random rows when production is sequential.
- **SEE IT** (example) — A shuffled 30-day window. Deduplicating rows before the split so the same event lives in both sides. Scaling with statistics computed on the full set including the test rows.
- **DO IT** (code · python) — No identity overlap, no time travel across the split.
- **VERIFY** (callout · tip) — If a model jumps from 0.8 to 0.97 overnight, suspect leakage, not genius.

**L2 — Feature engineering with tests** (5 min)
- Artifact prompt: One line: when a feature has earned its column.
- **HOOK** (callout · note) — The winning feature was days-since-last-order. One column, three lines of code, more value than three deep models.
- **MECHANISM** (text) — Features are decisions encoded as columns — derived, aggregated, or transformed, each with a hypothesis. Validate each with a simple split test instead of letting a model bury it. Feature stores version them like code, with a source lineage for every column.
- **SEE IT** (example) — days_since_last_order with weekly totals beats omitting it. A feature without a hypothesis is a lottery ticket; one with a hypothesis and a test result is engineering.
- **DO IT** (code · python) — One derived feature, one clean metric move.
- **VERIFY** (callout · currentness) — 2026 teams version features in stores; a feature without a lineage is a rumor.

### Practice
- **P1** (mcq · bloom 1) — Leakage is: → *Information from the future or the test set reaching training* ✓
- **P2** (mcq · bloom 2) — An honest split for time-sequential production data is: → *By time, so test is strictly after train* ✓

### Checkpoint — m2 gate — data and features
- passBar `0.75` · seedPool `[743, 751, 757, 761]`
- I1 (mcq · bloom 1) — The classic leak in a time-based task is: → *Test and train sharing future or same-window rows*
- I2 (mcq · bloom 2) — The split should mirror: → *How serving will actually see the data*
- I3 (mcq · bloom 2) — A feature has earned its column when: → *It moves the metric in an honest split test*
- **Application brief**: "Paste one sentence naming the honest SPLIT that mirrors serving, and the LEAK that inflates evals but dies in production."
- **Verifier** (regexes): `(?i)split` · `(?i)leak` (2 pts total)

### Study card
- **Key terms**: leakage; honest split; feature store; feature lineage
- **Cheat lines**:
  - An overnight 0.97 is a leak, not a miracle.
  - Split by time and by entity when serving is sequential.
  - One feature, one hypothesis, one split test.
  - A feature without lineage is a rumor.
- **Run book**:
  1. Assert identity and time disjointness across the split.
  2. Add one derived feature and measure the honest move.
  3. Drop a feature whose test returned no move.
- **Pointers**:
  - Scikit-learn — preprocessing → https://scikit-learn.org/stable/
  - Pandas — data wrangling → https://pandas.pydata.org/
  - DVC — data versioning → https://dvc.org/

### Field notes
- The 0.97 that died at launch was shuffled same-window rows — the eval had seen the future. *(field note: MLE, 2026)*
- days_since_last_order won the feature review because it came with a test result. *(field note: feature review, 2026)*

---

## Module t5-m3 — Supervised learning core

- Phase B · ~12 min/session · 3 sessions/week
- Outcome: *Pick regression or classification by the target, explain bias-variance, and use regularization to trade variance for bias.*
- Artifact prompt: One line: what the bias-variance tradeoff means in a sentence.

### Lessons

**L1 — Regression, classification, and the tradeoff** (6 min)
- Artifact prompt: One line: what the train-versus-test gap reveals.
- **HOOK** (callout · note) — The perfect-looking model failed on real weeks. It had memorized training noise instead of reading the signal.
- **MECHANISM** (text) — Supervised learning maps features to a target. Regression predicts numbers; classification predicts categories or their probabilities. Error splits into bias, the systematic miss, and variance, sensitivity to training noise. Complex models lower bias but raise variance — that tradeoff is the central tuning problem in the track.
- **SEE IT** (example) — Underfit: train error high, test error high — too simple. Well-fit: train low, test low. Overfit: train very low, test high — memorized noise.
- **DO IT** (code · python) — Two models, one read: where the gap lives.
- **VERIFY** (callout · tip) — Read the test error. Train error is the model's opinion; test error is the evidence.

**L2 — Regularization** (5 min)
- Artifact prompt: One line: what L1 does that L2 does not.
- **HOOK** (callout · note) — Lasso zeroed out fourteen of twenty features and scored the same. Simpler, smaller, and the coefficients started saying something.
- **MECHANISM** (text) — Regularization penalizes complexity on purpose: L1, lasso, drives coefficients to zero and does feature selection; L2, ridge, shrinks them toward zero for stability. The strength dial trades variance for bias, and the smallest model within the error band is the professional pick.
- **SEE IT** (example) — Lasso at strength s leaves three nonzero coefficients: the feature selection you can defend. Ridge keeps all twenty but small: stability when all inputs matter a little.
- **DO IT** (code · python) — The regularization dial, read on test error.
- **VERIFY** (callout · currentness) — 2026 tooling auto-tunes regularization in pipelines; knowing why still sets the dial.

### Practice
- **P1** (mcq · bloom 1) — Regression predicts: → *Continuous numeric targets* ✓
- **P2** (mcq · bloom 2) — High variance shows up as: → *Very low train error and high test error* ✓

### Checkpoint — m3 gate — supervised core
- passBar `0.75` · seedPool `[769, 773, 787, 797]`
- I1 (mcq · bloom 2) — The bias-variance tradeoff is: → *Complex models cut bias but raise sensitivity to noise*
- I2 (mcq · bloom 1) — L1 regularization tends to: → *Drive coefficients to zero for feature selection*
- I3 (mcq · bloom 1) — The evidence for a model is: → *The test error, not the train error*
- **Application brief**: "Paste one sentence using the words BIAS and VARIANCE to explain why a complex model can fail its test set even though it nails training."
- **Verifier** (regexes): `(?i)bias` · `(?i)variance` (2 pts total)

### Study card
- **Key terms**: regression; classification; bias; variance; regularization
- **Cheat lines**:
  - Regression numbers, classification categories.
  - The gap between train and test is the variance read.
  - L1 selects, L2 shrinks.
  - Pick the smallest model inside the error band.
- **Run book**:
  1. Fit a deep and a simple model; read the train-test gap.
  2. Sweep ridge strength and note the error band.
  3. Keep the smallest model whose test score stays in the band.
- **Pointers**:
  - Scikit-learn — linear models → https://scikit-learn.org/stable/
  - PyTorch — documentation → https://pytorch.org/docs/stable/index.html

### Field notes
- The perfect-looking model was a variance story: the test gap told it in one print. *(field note: MLE, 2026)*
- Lasso's zeroed coefficients ended a feature turf war — selection by evidence, not opinion. *(field note: DS squad, 2026)*

---

## Module t5-m4 — Evaluation for decisions

- Phase B · ~12 min/session · 3 sessions/week
- Outcome: *Pick precision, recall, or ROC by the decision they drive, and price model mistakes as business loss.*
- Artifact prompt: One line: why accuracy is often the wrong metric.

### Lessons

**L1 — Metrics are decisions** (6 min)
- Artifact prompt: One line: what precision and recall each count.
- **HOOK** (callout · note) — 99 percent accuracy on a fraud filter. It said no to nothing, and it quietly shipped the one percent that cost a quarter.
- **MECHANISM** (text) — Accuracy counts what the model got right and hides class imbalance. Precision asks: of the positives we predicted, how many were right. Recall asks: of the true positives, how many did we catch. They trade off at a threshold, so the choice is the metric that prices the mistake — false positives versus false negatives.
- **SEE IT** (example) — FP on a fraud filter costs a manual review. FN costs the fraud amount. A 99 percent accuracy that maximizes FN is a 99 percent failure of the decision.
- **DO IT** (code · python) — The threshold dial, in precision and recall terms.
- **VERIFY** (callout · tip) — If you cannot say which mistake is more expensive, you do not have a metric yet.

**L2 — ROC, the operating point, and loss** (5 min)
- Artifact prompt: One line: what an operating point is.
- **HOOK** (callout · note) — The model was unchanged; moving the threshold moved the profit. Nobody had modeled the threshold.
- **MECHANISM** (text) — ROC and AUC describe the whole threshold tradeoff but abstract it away from action. The decision needs an operating point: the threshold that minimizes expected loss, computed as cost of false positive times count plus cost of false negative times count. The model scores candidates; the loss table decides.
- **SEE IT** (example) — Threshold 0.3: 40 FP × 5 dollars + 2 FN × 500 dollars = 1200. Threshold 0.7: 10 FP × 5 + 8 FN × 500 = 4050. The lower threshold wins, and the AUC never said it.
- **DO IT** (code · python) — The business loss, not the curve, picks the threshold.
- **VERIFY** (callout · currentness) — 2026 evaluation reads like finance: threshold, loss, and expected value on the page.

### Practice
- **P1** (mcq · bloom 2) — Accuracy hides: → *Class imbalance and the price of mistakes* ✓
- **P2** (mcq · bloom 3) — The operating point on a ROC curve is: → *The threshold minimizing expected business loss* ✓

### Checkpoint — m4 gate — eval for decisions
- passBar `0.75` · seedPool `[809, 811, 821, 823]`
- I1 (mcq · bloom 1) — Precision measures: → *Of predicted positives, how many were right*
- I2 (mcq · bloom 1) — Recall measures: → *Of true positives, how many we caught*
- I3 (mcq · bloom 2) — AUC abstracts the threshold away, so the decision needs: → *The operating point that minimizes expected loss*
- **Application brief**: "Paste one sentence that chooses between PRECISION and RECALL for a decision and names the mistake each one would rather avoid."
- **Verifier** (regexes): `(?i)precision` · `(?i)recall` (2 pts total)

### Study card
- **Key terms**: accuracy; precision; recall; ROC / AUC; operating point
- **Cheat lines**:
  - Accuracy is a class-balance disguise.
  - Precision prices false positives; recall prices false negatives.
  - AUC picks no threshold; the loss table does.
  - Expected loss = fp count × fp cost + fn count × fn cost.
- **Run book**:
  1. Print precision and recall across three thresholds.
  2. Build the loss table and price each operating point.
  3. Choose the threshold, then write the one-line decision.
- **Pointers**:
  - Scikit-learn — metrics → https://scikit-learn.org/stable/
  - Kaggle — learn catalog → https://www.kaggle.com/learn

### Field notes
- The 99 percent fraud filter was a recall disaster wearing an accuracy costume. *(field note: risk team, 2026)*
- Pricing fp and fn ended the argument over the threshold in one spreadsheet. *(field note: operations review, 2026)*

---

## Module t5-m5 — Optimization and training hygiene

- Phase C · ~12 min/session · 3 sessions/week
- Outcome: *Read learning curves, catch overfitting, stop at the right epoch, and track every experiment like code.*
- Artifact prompt: One line: what a widening train-validation gap means.

### Lessons

**L1 — Learning curves and overfitting** (6 min)
- Artifact prompt: One line: which curve decides the best epoch.
- **HOOK** (callout · note) — At epoch forty the training loss kept falling while validation had bottomed at fifteen. The notebook kept running because nobody watched the second line.
- **MECHANISM** (text) — The training curve shows gradients at work; the validation curve shows generalization. Overfitting appears as the widening gap between them — the model memorizes training and spits on validation. Stop at the validation minimum, not the training minimum; early stopping is the cheapest regularizer there is.
- **SEE IT** (example) — Underfit: both lines high and flat. Well-fit: the validation minimum, chosen. Overfit: train falling, validation curving back up — the gap is the alarm.
- **DO IT** (code · python) — The validation minimum picks the epoch; the gap reads the overfit.
- **VERIFY** (callout · tip) — The last epoch is rarely the best epoch.

**L2 — Experiment tracking** (5 min)
- Artifact prompt: One line: the row an experiment ledger needs to be reproducible.
- **HOOK** (callout · note) — best_model_final_v3_REAL dot ipynb is not a version. It is a confession.
- **MECHANISM** (text) — Every experiment gets a recorded row: data hash, split seed, hyperparameters, metric, and artifact links. Tracking turns what-worked into a query. Reproducibility is the contract: the recorded row must rebuild the run. Notebooks are disposable; the ledger is durable.
- **SEE IT** (example) — data 7f2c1a · seed 42 · alpha 0.1 · layers 2 · val_loss 0.31 · model art-9e8. Rerun it tomorrow and the row rebuilds the run.
- **DO IT** (code · bash) — One row per run: data, seed, params, metric.
- **VERIFY** (callout · currentness) — 2026 crews treat notebooks as disposable and ledgers as durable.

### Practice
- **P1** (mcq · bloom 1) — The best checkpoint is chosen by: → *The validation loss minimum* ✓
- **P2** (mcq · bloom 2) — Reproducibility means: → *The recorded row rebuilds the run* ✓

### Checkpoint — m5 gate — training hygiene
- passBar `0.75` · seedPool `[827, 829, 839, 853]`
- I1 (mcq · bloom 1) — A widening train-validation gap means: → *The model is overfitting*
- I2 (mcq · bloom 1) — Early stopping uses: → *The validation loss minimum*
- I3 (mcq · bloom 2) — An experiment ledger row must record: → *Data hash, seed, params, metric, artifacts*
- **Application brief**: "Paste one sentence naming the VAL line that picks the best epoch and the STOP move that freezes the model at that validation minimum."
- **Verifier** (regexes): `(?i)val` · `(?i)stop` (2 pts total)

### Study card
- **Key terms**: learning curve; overfitting; early stopping; experiment ledger; reproducibility
- **Cheat lines**:
  - Watch the validation line; it owns the epoch.
  - The train-validation gap is the overfit alarm.
  - The last epoch is rarely the best epoch.
  - Notebooks are disposable; ledger rows are durable.
- **Run book**:
  1. Print train and validation loss per epoch and pick the val minimum.
  2. Log every run: data hash, seed, params, metric.
  3. Rerun a logged experiment and confirm the metric reproduces.
- **Pointers**:
  - MLflow — experiment tracking → https://mlflow.org/
  - Scikit-learn — learning curves → https://scikit-learn.org/stable/

### Field notes
- A notebook that kept training past the val minimum cost a week of runway. *(field note: MLE, 2026)*
- The ledger ended the what-version-is-best meeting; the query answered it. *(field note: DS squad, 2026)*

---

## Module t5-m6 — Unsupervised and embedding space

- Phase C · ~12 min/session · 3 sessions/week
- Outcome: *Run clustering and dimension reduction, validate them numerically, and build similarity systems with a score.*
- Artifact prompt: One line: how a cluster earns its name.

### Lessons

**L1 — Clustering and dimension reduction** (6 min)
- Artifact prompt: One line: the difference between a cluster and a hypothesis.
- **HOOK** (callout · note) — The four segments were the four colors an analyst picked in a scatter plot. Stated confidently. Validated nowhere.
- **MECHANISM** (text) — Unsupervised learning finds structure without labels. Clustering groups points; dimension reduction compresses space so the structure survives. K-means returns clusters, not truth — validate with a numerical score before a cluster becomes a segment, and never let the picture be the finding.
- **SEE IT** (example) — k = 3 prints silhouette 0.12, k = 5 prints 0.34. The plot is prettier at 3; the number says 5.
- **DO IT** (code · python) — Cluster validity by score before it becomes a segment.
- **VERIFY** (callout · tip) — A cluster is a hypothesis, tested by a number, before it is a segment.

**L2 — Similarity systems in embedding space** (5 min)
- Artifact prompt: One line: what embedding proximity buys over keyword search.
- **HOOK** (callout · note) — Exact-word search failed on money-back versus refund-policy. Two vectors found them in one step.
- **MECHANISM** (text) — Embed text or items into a vector space where similarity equals proximity; index the vectors and retrieve top-k by cosine. The embedding choice and its dimension are cost-quality dials. The eval is hits at k on a labeled query set — the same retrieval math the LLM track taught.
- **SEE IT** (example) — money-back and refund-policy land a few degrees apart with cosine 0.91; purchase-history sits far away at 0.5. Neighbors are meaning.
- **DO IT** (code · python) — Similarity judged by hits at k, not by demo.
- **VERIFY** (callout · currentness) — 2026 similarity systems score like retrieval with labeled sets, not like demos.

### Practice
- **P1** (mcq · bloom 2) — A clustering result should be validated by: → *A numerical validity score* ✓
- **P2** (mcq · bloom 2) — Embedding dimension choice is: → *A cost versus quality tradeoff* ✓

### Checkpoint — m6 gate — unsupervised
- passBar `0.75` · seedPool `[857, 859, 863, 877]`
- I1 (mcq · bloom 2) — K-means clusters are best treated as: → *Hypotheses to validate numerically*
- I2 (mcq · bloom 1) — Dimension reduction's main job is: → *Compress space while keeping structure*
- I3 (mcq · bloom 2) — Similarity by embeddings is scored by: → *Hits at k on labeled queries*
- **Application brief**: "Paste one sentence that names what a CLUSTER needs before it becomes a segment, and what an EMBEDDING makes nearby in a similarity search."
- **Verifier** (regexes): `(?i)cluster` · `(?i)embed` (2 pts total)

### Study card
- **Key terms**: clustering; silhouette; dimension reduction; embedding space; hits at k
- **Cheat lines**:
  - A cluster is a hypothesis; a score tests it.
  - The several-color scatter plot is not a finding.
  - Embedding neighbors are meaning, not decoration.
  - Similarity systems are retrieval, scored by hits at k.
- **Run book**:
  1. Cluster at several k and pick by validity score.
  2. Scale gap: reduce dimensions, keep structure.
  3. Embed a corpus, search one query, print hits at k.
- **Pointers**:
  - Scikit-learn — clustering → https://scikit-learn.org/stable/
  - NumPy — arrays → https://numpy.org/
  - OpenAI — embeddings → https://platform.openai.com/docs/guides/embeddings

### Field notes
- The four-color segments survived until silhouette said five — then the number won. *(field note: analytics, 2026)*
- money-back and refund-policy were neighbors in the demo; hits at k proved they stay neighbors. *(field note: search team, 2026)*

---

## Module t5-m7 — Model ops (MLOps)

- Phase C · ~12 min/session · 3 sessions/week
- Outcome: *Run training as a versioned pipeline, monitor drift, and trigger retraining by a measured threshold.*
- Artifact prompt: One line: what MLOps owns that a notebook does not.

### Lessons

**L1 — Pipelines and versioning** (6 min)
- Artifact prompt: One line: what a pipeline step must record.
- **HOOK** (callout · note) — The retrained model was better the first week, then quietly worse. Nobody could say what had changed.
- **MECHANISM** (text) — MLOps runs training as a pipeline: data → features → train → eval → register, with every step versioned — data hash, code hash, model id — and reproducible from a commit. A model without a data lineage is a mystery you will re-live at the worst moment.
- **SEE IT** (example) — data 7f2c1a → features 9e33 → train 42 (commit a1b2) → eval 0.31 → register model m-88. Each arrow leaves a hash a sled dog could follow.
- **DO IT** (code · bash) — Code sha plus data hash, on every artifact.
- **VERIFY** (callout · tip) — Version the data as carefully as the code; stale data is the silent bug.

**L2 — Monitoring and drift** (5 min)
- Artifact prompt: One line: what drift turns into with a threshold.
- **HOOK** (callout · note) — The eval said 0.9 for a month while the weekly numbers said otherwise. The model was fine; the world had moved.
- **MECHANISM** (text) — Monitor input drift, where the serving distribution moves away from training, and prediction drift, where outputs move. Alert per metric and retrain when drift crosses a threshold. Monitoring turns the-model-is-broken into the-world-moved-with-a-number.
- **SEE IT** (example) — Feature age crosses the alert line in June; retrain fires; the weekly score returns. The drift score, not a hunch, owns the retrain.
- **DO IT** (code · python) — The alert fires on a number, not on a feeling.
- **VERIFY** (callout · currentness) — 2026 platforms watch drift by default; the alert budget is a threshold, not a rumor.

### Practice
- **P1** (mcq · bloom 2) — Reproducibility in MLOps needs: → *Hashed data, code, and model lineage* ✓
- **P2** (mcq · bloom 1) — Drift means: → *The serving distribution moved away from training* ✓

### Checkpoint — m7 gate — model ops
- passBar `0.75` · seedPool `[881, 883, 887, 907]`
- I1 (mcq · bloom 1) — A pipeline step must record: → *Data hash, code sha, and model id*
- I2 (mcq · bloom 2) — The silent bug in retraining is often: → *Stale or shifted data*
- I3 (mcq · bloom 2) — Retraining is triggered by: → *Measured drift past a threshold*
- **Application brief**: "Paste one sentence naming the [[PIPELINE]] that versions a model from data to registry, and the [[DRIFT]] threshold that triggers a retrain."
- **Verifier** (regexes): `(?i)pipeline` · `(?i)drift` (2 pts total)

### Study card
- **Key terms**: pipeline; lineage; model registry; drift; retrain policy
- **Cheat lines**:
  - Every pipeline step leaves a hash.
  - Stale data is the silent bug.
  - Input and prediction drift are the two alarms.
  - Retrain fires on a number, not on a quarter.
- **Run book**:
  1. Tag a run with code sha and data hash.
  2. Register the model artifact in the registry.
  3. Compute a drift score and compare it to the threshold.
- **Pointers**:
  - MLflow — pipelines and registry → https://mlflow.org/
  - Evidently AI — drift → https://www.evidentlyai.com/
  - DVC — pipelines → https://dvc.org/

### Field notes
- The quietly-worse model was a data drift story; the shas told it in a minute. *(field note: MLOps, 2026)*
- The retrain policy that fired on a drift score ended the blame-the-MLE meetings. *(field note: platform, 2026)*

---

## Module t5-m8 — Serving and scaling

- Phase D · ~12 min/session · 3 sessions/week
- Outcome: *Decide batch versus online serving by freshness and latency, and size the endpoint to its budget.*
- Artifact prompt: One line: the decision between batch and online.

### Lessons

**L1 — Batch versus online** (6 min)
- Artifact prompt: One line: what batch serving optimizes for.
- **HOOK** (callout · note) — The scoring job ran nightly over a hundred million rows, perfect for batch. Then someone asked for per-click scores at press time.
- **MECHANISM** (text) — Batch serving precomputes scores offline: cheap, fixed latency, no warm endpoint, right for reports and nightly jobs. Online serving answers per request with live features: low latency, always-on cost. The choice is latency times freshness times cost, decided per use case — not by fashion.
- **SEE IT** (example) — Nightly churn report: batch, zero endpoint cost. Per-click fraud check: online, 200ms budget. Re-rank on a weekly digest: batch that beats the weekly cadence.
- **DO IT** (code · bash) — Three questions decide the serving shape.
- **VERIFY** (callout · tip) — If a daily score is fine, a batch job is the honest deployment.

**L2 — Latency budgets and scaling** (5 min)
- Artifact prompt: One line: why caching beats a bigger model.
- **HOOK** (callout · note) — The endpoint answered in 900ms on a 200ms budget. The cache landed the win before the model ever ran.
- **MECHANISM** (text) — Define the latency budget before the architecture: where the model sits, what can cache, what precomputes. Scale decisions follow the budget — bigger batch, GPU batching, precomputed features, or a smaller model that fits the number. The plan starts from the budget, the way a page starts from its load target.
- **SEE IT** (example) — Feature store cache 30ms → batch precompute 20ms → model 120ms → serialization 20ms equals 190ms under a 200ms budget. Every term is measured, not wished.
- **DO IT** (code · bash) — Each term measured; the total under budget.
- **VERIFY** (callout · currentness) — 2026 serving plans start from the latency budget, like app SLOs start from the page budget.

### Practice
- **P1** (mcq · bloom 1) — Batch serving suits: → *Precomputed, time-tolerant workloads* ✓
- **P2** (mcq · bloom 2) — The cheapest latency win is usually: → *Cache or precompute, not a bigger model* ✓

### Checkpoint — m8 gate — serving and scaling
- passBar `0.75` · seedPool `[911, 919, 929, 937]`
- I1 (mcq · bloom 1) — Online serving costs: → *Always-on compute per request*
- I2 (mcq · bloom 2) — The serving plan starts from: → *The latency budget*
- I3 (mcq · bloom 3) — When the model exceeds its latency budget, first: → *Measure cache and precompute wins*
- **Application brief**: "Paste one sentence that decides BATCH for a daily need or ONLINE for a live need, naming which production shape the freshness and latency choose."
- **Verifier** (regexes): `(?i)batch` · `(?i)online` (2 pts total)

### Study card
- **Key terms**: batch serving; online serving; latency budget; cache; freshness
- **Cheat lines**:
  - Daily score fits a batch job.
  - Sub-second decisions need online serving.
  - The latency budget decides the architecture.
  - Cache and precompute before a bigger model.
- **Run book**:
  1. Answer the three serving questions for one use case.
  2. Write the measured latency budget line by line.
  3. Shave the largest term first, then re-measure.
- **Pointers**:
  - FastAPI — serving endpoints → https://fastapi.tiangolo.com/
  - PyTorch — inference docs → https://pytorch.org/docs/stable/index.html

### Field notes
- The 900ms endpoint became 190ms with a cache; the bigger GPU was never bought. *(field note: serving, 2026)*
- The per-click ask that died at review had no latency budget — the card killed it in a minute. *(field note: review, 2026)*

---

## Module t5-m9 — Governance and ethics

- Phase D · ~12 min/session · 3 sessions/week
- Outcome: *Spot bias in data and outcomes, add a retellable explanation, and map the compliance rails around the model.*
- Artifact prompt: One line: what fairness means as a checkable property.

### Lessons

**L1 — Bias and fairness** (6 min)
- Artifact prompt: One line: where bias enters a model.
- **HOOK** (callout · note) — The screening model was neutral on the page and biased in the data — the label it trained on carried the call.
- **MECHANISM** (text) — Bias enters with the data and the label, long before the weights. Fairness is a checkable property per group: equal error counts or equal false-positive rates are measurable bars. Audit the dataset for representation and the outcome for per-group error rates, as artifacts — not opinions.
- **SEE IT** (example) — Group A false-positive rate 0.01; group B 0.11. The model is neutral-sounding and measurably uneven; the table is the artifact the review wants.
- **DO IT** (code · python) — A fairness read that is a number, not a posture.
- **VERIFY** (callout · tip) — Fairness assumptions live until the error-rate table contradicts them.

**L2 — Explainability and compliance** (5 min)
- Artifact prompt: One line: the reason a model must be able to give.
- **HOOK** (callout · note) — The applicant asked why. The model answered a number, which was not an answer.
- **MECHANISM** (text) — Explainability is a retellable reason: a feature-contribution read or a rule the domain can verify. Compliance adds the rails: who can see which data, retention policy, audit logs, and a decision record. A model without a reason and a log is not deployable in a regulated context.
- **SEE IT** (example) — reason: days-since-last-order down and tickets up pushed risk high; feature contributions -0.4 and +0.3. A sentence the domain can check, plus a log line a regulator can open.
- **DO IT** (code · python) — A one-line reason plus a logged decision record.
- **VERIFY** (callout · currentness) — 2026 regulated deployments ship explain and audit artifacts by default.

### Practice
- **P1** (mcq · bloom 2) — Bias enters mainly through: → *The data and labels, before training* ✓
- **P2** (mcq · bloom 2) — Fairness is checkable as: → *Per-group error rates or counts* ✓

### Checkpoint — m9 gate — governance
- passBar `0.75` · seedPool `[941, 947, 953, 967]`
- I1 (mcq · bloom 1) — The fairness bar to compute is: → *Error rates by group*
- I2 (mcq · bloom 2) — Explainability means: → *A feature-level, retellable reason*
- I3 (mcq · bloom 1) — Compliance rails include: → *Data access, retention, audit logs, decision record*
- **Application brief**: "Paste one sentence naming a FAIR bar you measure per group, and the EXPLAIN artifact a user gets instead of just a probability."
- **Verifier** (regexes): `(?i)fair` · `(?i)explain` (2 pts total)

### Study card
- **Key terms**: bias; fairness; parity; explainability; compliance
- **Cheat lines**:
  - Bias rides in through the label.
  - The error-rate table is the fairness artifact.
  - A number is not a reason; explain it.
  - No log and no reason means no regulated deploy.
- **Run book**:
  1. Print error rates by group and name the largest gap.
  2. Explain one prediction in feature-contribution terms.
  3. Write the compliance rail list: access, retention, logs, record.
- **Pointers**:
  - Fairlearn — fairness metrics → https://fairlearn.org/
  - OWASP — GenAI security and governance → https://genai.owasp.org/

### Field notes
- The neutral-sounding screening model stopped shipping once the group table printed. *(field note: review board, 2026)*
- A regulator asked why; the explain row and the log answered in one screen. *(field note: compliance, 2026)*

---

## Module t5-m10 — Capstone — from notebook to served model

- Phase D · ~12 min/session · 3 sessions/week
- Outcome: *Take one model from notebook to a served, monitored, documented deliverable with an eval notebook and a runbook.*
- Artifact prompt: One line: the three artifacts that make a served model credible.

### Lessons

**L1 — The notebook-to-service path** (6 min)
- Artifact prompt: One line: the divergence to fix between notebook and service.
- **HOOK** (callout · note) — The notebook was magical and unservable: absolute paths, unchecked seeds, metrics that would not reproduce.
- **MECHANISM** (text) — The capstone path freezes data and seed, trains in a script, registers the model, serves it batch or online, monitors it, and documents it. Every step is a real artifact, not a comment. The eval notebook and the MLOps runbook are deliverables on the same page as the metric.
- **SEE IT** (example) — Frozen data file with hash → seed pinned → train.py → registered model id → served endpoint or batch job → drift monitor → eval notebook and runbook. A served model you cannot re-run is a slide.
- **DO IT** (code · bash) — Fixed seed, hashed data, one command.
- **VERIFY** (callout · tip) — If the notebook and the service disagree, the notebook is the bug.

**L2 — The eval notebook and the runbook** (5 min)
- Artifact prompt: One line: the runbook sections that make a model operable.
- **HOOK** (callout · note) — The demo scored 0.93 and the runbook had one line: retrain. That is the difference between a project and a product.
- **MECHANISM** (text) — The eval notebook records data, splits, metric, loss table, and operating point. The MLOps runbook records how to retrain, how to serve, what to watch, and what to do when drift fires. Together they make the model operable — the difference between a project and a product.
- **SEE IT** (example) — retrain from data hash, serve batch or API, watch accuracy and drift, act on the alert. Every line is executable, not inspirational.
- **DO IT** (code · bash) — The retrain step, proven from a clean slate.
- **VERIFY** (callout · currentness) — 2026 hiring panels ask for the served model and the runbook; the notebook is not the artifact.

### Practice
- **P1** (mcq · bloom 2) — The served-model bar includes: → *Eval notebook, MLOps runbook, and monitoring* ✓
- **P2** (mcq · bloom 3) — When the notebook and the served service disagree: → *The notebook is the bug* ✓

### Checkpoint — m10 gate — capstone
- passBar `0.75` · seedPool `[971, 977, 983, 991]`
- I1 (mcq · bloom 1) — Reproducibility starts with: → *Seed, data hash, and pinned code*
- I2 (mcq · bloom 1) — The two deliverables beyond the model itself are: → *The eval notebook and the ops runbook*
- I3 (mcq · bloom 2) — Operating a model means: → *Retrain, serve, monitor, and react are documented*
- **Application brief**: "Paste one sentence naming the SERVE shape your capstone uses and the RUNBOOK section that would let a stranger retrain it from zero."
- **Verifier** (regexes): `(?i)serve` · `(?i)runbook` (2 pts total)

### Study card
- **Key terms**: served model; eval notebook; runbook; reproducibility; operating point
- **Cheat lines**:
  - Notebook to served model is a path, not a rewrite.
  - Pin seed and data hash before anything else.
  - The service is truth; the notebook is suspect.
  - Eval notebook proves it; the runbook operates it.
- **Run book**:
  1. Pin seed and hash the data, then train in a script.
  2. Prove the retrain runs from scratch and matches.
  3. Write the five-runbook lines: retrain, serve, watch, react.
- **Pointers**:
  - DVC — reproduce runs → https://dvc.org/
  - MLflow — register and serve → https://mlflow.org/
  - PyTorch — deployment → https://pytorch.org/docs/stable/index.html

### Field notes
- The serving panel asked for the runbook first; the notebook stayed in a drawer. *(field note: panel, 2026)*
- The reproducible rerun killed a whole class of demo-is-better-than-prod surprises. *(field note: capstone, 2026)*

---

## Audit summary

| Module | Phase | Lessons | Practices | Checkpoint items | Key terms | Cheat lines | Run book | Pointers |
|---|---|---|---|---|---|---|---|---|
| t5-m1 | A | 2 | 2 | 3 | 5 | 4 | 3 | 3 |
| t5-m2 | A | 2 | 2 | 3 | 4 | 4 | 3 | 3 |
| t5-m3 | B | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t5-m4 | B | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t5-m5 | C | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t5-m6 | C | 2 | 2 | 3 | 5 | 4 | 3 | 3 |
| t5-m7 | C | 2 | 2 | 3 | 5 | 4 | 3 | 3 |
| t5-m8 | D | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t5-m9 | D | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t5-m10 | D | 2 | 2 | 3 | 5 | 4 | 3 | 3 |

Totals: **10 modules · 20 lessons · 20 practices · 10 checkpoints (30 items) · 10 study cards · 49 key terms · 40 cheat lines · 30 run-book steps · 25 study pointers**
