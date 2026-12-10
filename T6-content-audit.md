# T6 — Deep Learning · Content Audit

> Source of truth: `src/content/tracks/t6.ts` (generated audit — readable view)
> contentVersion: **2026.09.10** · verifiedAt: **2026-09-23**
> Validation: `npm run validate:content` → **pass** · tests 113/113 ✓ · lint ✓ · tsc ✓

Track summary: **Deep Learning** (phase `branch`, 5 weeks, prereq `T5`)
- Graduation bar: *reproduce a paper's training curve at toy scale*
- Job signal: *Deep Learning Engineer*
- Modules: `t6-m1` … `t6-m8` (8 modules · 16 lessons · all lessons are 5-move runs: HOOK → MECHANISM → SEE IT → DO IT → VERIFY)

---

## Module t6-m1 — From ML to DL

- Phase A · ~12 min/session · 3 sessions/week
- Outcome: *Explain why neural nets carve boundaries linear models cannot, and what universal approximation really promises.*
- Artifact prompt: One line: what the nonlinearity buys a network.

### Lessons

**L1 — Why neural nets** (6 min)
- Artifact prompt: One line: the minimum a net needs to stop being linear.
- **HOOK** (callout · note) — The linear model hit a ceiling: cross terms, squares, and interactions the features never captured. The net drew a curved boundary the features never asked for.
- **MECHANISM** (text) — A neural net is a stack of affine transforms separated by nonlinearities. The nonlinearities are the engine: they let the stack carve curved decision boundaries that linear models cannot draw. That freedom costs more parameters and needs more data to pin down.
- **SEE IT** (example) — A single neuron draws a line. Add one nonlinear layer and it draws a curve. Stack more layers and it draws folds — expressive, at the price of parameters and data.
- **DO IT** (code · python) — The boundary the net can draw, measured.
- **VERIFY** (callout · tip) — The nonlinearity is the engine; a stack of affine layers with none collapses back to one linear model.

**L2 — Universal approximation intuition** (5 min)
- Artifact prompt: One line: what universal approximation does not guarantee.
- **HOOK** (callout · note) — It sounded absurd: one hidden layer can represent any continuous function. The catch was finding the weights.
- **MECHANISM** (text) — Universal approximation says a wide-enough single hidden layer can represent any continuous function. It guarantees expressive freedom, not learning. Optimization decides whether the freedom is earned on your data, and the split decides whether it generalizes.
- **SEE IT** (example) — Representation: free, guaranteed. Learnability: hard, earned by optimization. Generalization: separate, decided by data and eval.
- **DO IT** (code · python) — The theorem buys row one; you earn the other two.
- **VERIFY** (callout · currentness) — 2026 research focuses on depth and scale; the theorem still frames what any network is allowed to be.

### Practice
- **P1** (mcq · bloom 1) — Universal approximation guarantees: → *That a wide hidden layer can represent any continuous function* ✓
- **P2** (mcq · bloom 2) — A stack of affine layers with no nonlinearities is: → *Equivalent to one linear model* ✓

### Checkpoint — m1 gate — from ML to DL
- passBar `0.75` · seedPool `[997, 1009, 1013, 1019]`
- I1 (mcq · bloom 1) — What lets a neural net carve curved boundaries? → *The nonlinearities between layers*
- I2 (mcq · bloom 2) — Universal approximation guarantees: → *Representation freedom, not learnability*
- I3 (mcq · bloom 2) — The extra expressive freedom of deep nets costs: → *More parameters and more data to pin down*
- **Application brief**: "Paste one sentence naming the NONLINEARITY that folds layers into curves, and what a NEURON computes before it is activated."
- **Verifier** (regexes): `(?i)neuron` · `(?i)nonlinear` (2 pts total)

### Study card
- **Key terms**: neuron; layer; nonlinearity; universal approximation; generalization
- **Cheat lines**:
  - No nonlinearity, no folding; the stack stays a line.
  - Universal approximation is freedom, not learning.
  - Optimization earns the freedom; the eval verifies it.
  - Deep nets trade parameters and data for shape.
- **Run book**:
  1. Compare a linear model and a small net on the same split.
  2. Print the three-column read: represent, learn, generalize.
  3. State which column the split actually decides.
- **Pointers**:
  - PyTorch — documentation → https://pytorch.org/docs/stable/index.html
  - Kaggle — learn catalog → https://www.kaggle.com/learn

### Field notes
- The linear ceiling turned out to be a missing nonlinearity, not a missing feature. *(field note: MLE, 2026)*
- The universal-approximation pitch sells freedom; the eval sells the proof. *(field note: review, 2026)*

---

## Module t6-m2 — Training in PyTorch

- Phase A · ~12 min/session · 3 sessions/week
- Outcome: *Run a training loop on tensors with autograd, batch on device, and read a load profile for the real bottleneck.*
- Artifact prompt: One line: the four lines of one training step.

### Lessons

**L1 — Tensors and autograd** (6 min)
- Artifact prompt: One line: what loss.backward computes.
- **HOOK** (callout · note) — The gradient was the hard part until autograd: write the forward pass, declare the loss, and the backward pass appears by itself.
- **MECHANISM** (text) — Tensors hold data and gradients; autograd builds a compute graph on the forward pass, then backpropagates through it on loss.backward(), producing the gradient of every parameter. Training becomes one loop: forward, loss, backward, step. Reset gradients first so the step uses only this batch.
- **SEE IT** (example) — y = model(x). loss = loss_fn(y, t). loss.backward(). optimizer.step(). One missing zero_grad and the step silently blurs many batches.
- **DO IT** (code · python) — Forward, loss, backward, step — with zero_grad first.
- **VERIFY** (callout · tip) — If the loss does not move, check zero_grad and requires_grad before anything clever.

**L2 — Loops, batches, and GPUs** (5 min)
- Artifact prompt: One line: the usual GPU bottleneck.
- **HOOK** (callout · note) — The GPU sat at three percent. The bottleneck was moving data one row at a time.
- **MECHANISM** (text) — Batching runs several examples per step: steadier gradients and fuller compute. GPUs parallelize the same math, so the win is moving whole tensors and keeping data on the device. Watch utilization — the bottleneck is usually data movement and sync, not the arithmetic.
- **SEE IT** (example) — One row per step: the device idles waiting. One hundred twenty-eight rows: the device stays busy and the gradient is a smoother estimate.
- **DO IT** (code · python) — Data on the device, whole batches per step.
- **VERIFY** (callout · currentness) — 2026 kernels fuse and batch by default; the utilization number still tells where the wait lives.

### Practice
- **P1** (mcq · bloom 1) — loss.backward() computes: → *Gradients of every parameter through the graph* ✓
- **P2** (mcq · bloom 2) — Batching several examples per step: → *Steadies gradients and fills device compute* ✓

### Checkpoint — m2 gate — training in PyTorch
- passBar `0.75` · seedPool `[1021, 1031, 1033, 1039]`
- I1 (mcq · bloom 2) — The tensor and the compute graph together give training: → *Data plus derived gradients for every parameter*
- I2 (mcq · bloom 2) — zero_grad exists because otherwise: → *Gradients accumulate across batches*
- I3 (mcq · bloom 1) — When a GPU sits at low utilization, first suspect: → *Data movement and sync, not arithmetic*
- **Application brief**: "Paste one sentence naming the TENSOR that holds values on a device, and the GRAD that loss.backward() hands to the optimizer step."
- **Verifier** (regexes): `(?i)tensor` · `(?i)grad` (2 pts total)

### Study card
- **Key terms**: tensor; autograd; backward; batch; device
- **Cheat lines**:
  - Forward builds the graph; backward differentiates it.
  - zero_grad first, or gradients blur batches.
  - Batch for steady gradients and full devices.
  - The bottleneck is usually movement, not math.
- **Run book**:
  1. Run one full training loop: forward, loss, backward, step.
  2. Move data to the device; batch the loader.
  3. Print utilization and name the bottleneck.
- **Pointers**:
  - PyTorch — documentation → https://pytorch.org/docs/stable/index.html
  - Kaggle — learn catalog → https://www.kaggle.com/learn

### Field notes
- The three-percent GPU was a data movement story; batching on device fixed it in an hour. *(field note: MLE, 2026)*
- The loss-stands-still bug was a missing zero_grad, exactly the boring fix. *(field note: DS squad, 2026)*

---

## Module t6-m3 — Architectures core

- Phase B · ~12 min/session · 3 sessions/week
- Outcome: *Place CNN and RNN as history, read the modern transformer block, and choose an architecture by data shape.*
- Artifact prompt: One line: what attention replaced and why it won.

### Lessons

**L1 — CNNs and RNNs as history** (6 min)
- Artifact prompt: One line: what each architecture traded for its win.
- **HOOK** (callout · note) — CNNs solved images, RNNs solved sequences, and then the transformer did both with the same math.
- **MECHANISM** (text) — CNNs slide local filters with weight sharing: translation invariance, natural for images. RNNs carry a hidden state across timesteps: sequential by design, hard to parallelize, forgetful over distance. The transformer replaced recurrence with attention, parallelized everything, and absorbed both workloads.
- **SEE IT** (example) — CNN: cheap local share, weak long range. RNN: true sequential memory, slow and fading. Transformer: full parallel attention, price in compute and data.
- **DO IT** (code · python) — The data shape names the architecture.
- **VERIFY** (callout · tip) — Architecture choice is a data-shape conversation; read the shape and the prior jumps out.

**L2 — The modern block: transformers** (5 min)
- Artifact prompt: One line: the five operations in one transformer block.
- **HOOK** (callout · note) — Same attention, three flavors: encoder for understanding, decoder for generation, encoder-decoder for mapping one sequence to another.
- **MECHANISM** (text) — One transformer block: attention mixes information across positions, an MLP applies per-position computation, and residual connections with LayerNorm keep gradients and training stable. The structural bet: no hand-built spatial or sequential bias, every position attends to every other in parallel — which is why it scales.
- **SEE IT** (example) — attention → add → norm → mlp → add → norm. Twice a residual and a norm around each computation; the identity path is what makes deep stacks trainable.
- **DO IT** (code · python) — The six lines every transformer block obeys.
- **VERIFY** (callout · currentness) — 2026 ships many architecture flavors, but one read covers them: attention plus a mixer, residuals, and norms.

### Practice
- **P1** (mcq · bloom 1) — The CNN structural choice is: → *Local sliding filters with weight sharing* ✓
- **P2** (mcq · bloom 2) — The transformer won over recurrence by: → *Attending to all positions in parallel* ✓

### Checkpoint — m3 gate — architectures
- passBar `0.75` · seedPool `[1049, 1051, 1061, 1063]`
- I1 (mcq · bloom 1) — The CNN prior baked into the architecture is: → *Local pattern locality from shared filters*
- I2 (mcq · bloom 1) — The transformer block's operations are: → *Attention, add, norm, mlp, add, norm*
- I3 (mcq · bloom 2) — Parallel attention wins over recurrence because: → *All positions compute at once, no sequential chain*
- **Application brief**: "Paste one sentence naming a shape where the CNN bias fits, and the ATTENTION operation that replaced sequential recurrence."
- **Verifier** (regexes): `(?i)cnn` · `(?i)attention` (2 pts total)

### Study card
- **Key terms**: conv filter; hidden state; attention; residual; layer norm
- **Cheat lines**:
  - CNN: local and shared. RNN: sequential and fading.
  - Attention: parallel, all-to-all, scales.
  - Block = attention + mlp, each under add + norm.
  - Read the data shape; the architecture follows.
- **Run book**:
  1. Print a conv-shaped and a seq-shaped tensor.
  2. List the six block ops in order.
  3. Name the prior each architecture bakes in.
- **Pointers**:
  - PyTorch — documentation → https://pytorch.org/docs/stable/index.html
  - Kaggle — learn catalog → https://www.kaggle.com/learn

### Field notes
- The dataset shape argued for a conv stack; the prior was the architecture. *(field note: MLE, 2026)*
- The six-op block read ended an architecture debate staff blind. *(field note: review, 2026)*

---

## Module t6-m4 — The transformer, qualitatively

- Phase B · ~12 min/session · 3 sessions/week
- Outcome: *Explain attention, embeddings, tokens, and context in plain terms, and read a sentence through them.*
- Artifact prompt: One line: what one attention pass re-blends.

### Lessons

**L1 — Attention: who looks where** (6 min)
- Artifact prompt: One line: what the query, key, and value each do.
- **HOOK** (callout · note) — Mid-sentence the model resolved the pronoun. It had decided which past word the current token needed — that lean is attention.
- **MECHANISM** (text) — Attention computes, for each token, a weighted blend of every other token: the query asks, the key says who has the answer, and the value serves the information. The weights are learned, so a pronoun learns to lean on its antecedent. Many heads run at once, each hunting a different kind of relation.
- **SEE IT** (example) — For it in the sentence, attention weights 0.7 on the customer, 0.2 on the invoice, 0.1 on the rest. The juicy 0.7 is the antecedent.
- **DO IT** (code · python) — Each token, its heaviest partner.
- **VERIFY** (callout · tip) — Read attention as: which token does this token lean on, and how hard.

**L2 — Embeddings, tokens, and context** (5 min)
- Artifact prompt: One line: what the context window bounds.
- **HOOK** (callout · note) — money-back and refund-policy were neighbors before any attention ran — the embeddings had put them there.
- **MECHANISM** (text) — Tokenizers split text, embeddings put tokens in a vector space where proximity is meaning, and attention re-blends those vectors per context. The context window bounds how many tokens any token can attend to, which fixes what the model can know when it answers.
- **SEE IT** (example) — bank as money and bank as riverbank are close in tokens, different in context. Attention re-positions each vector to where the sentence puts it.
- **DO IT** (code · python) — Static meaning first; context does the refinements.
- **VERIFY** (callout · currentness) — 2026 context windows are large; the budget is now a cost and freshness decision, not only a wall.

### Practice
- **P1** (mcq · bloom 1) — Attention produces, for each token: → *A learned weighted blend of every other token* ✓
- **P2** (mcq · bloom 2) — Embeddings give static meaning; attention makes it: → *Contextual, re-blended per sentence* ✓

### Checkpoint — m4 gate — transformer, qualitatively
- passBar `0.75` · seedPool `[1069, 1087, 1091, 1093]`
- I1 (mcq · bloom 1) — The three roles in one attention pass are: → *Query, key, and value*
- I2 (mcq · bloom 2) — Embedding proximity is: → *Static meaning; context later re-blends it*
- I3 (mcq · bloom 1) — The context window bounds: → *Which tokens a token may attend to*
- **Application brief**: "Paste one sentence naming what ATTENTION re-blends per sentence, and the CONTEXT budget that bounds how far a token can look."
- **Verifier** (regexes): `(?i)attention` · `(?i)context` (2 pts total)

### Study card
- **Key terms**: attention; head; embedding; token; context window
- **Cheat lines**:
  - Attention is a lean: which tokens get the weight.
  - Query asks, key matches, value serves.
  - Embeddings are static; attention makes them contextual.
  - The window bounds what the model can know at answer time.
- **Run book**:
  1. Print each token's heaviest attention partner.
  2. Embed two phrases and read the static cosine.
  3. State what the context window bounds for one prompt.
- **Pointers**:
  - OpenAI — text generation guide → https://platform.openai.com/docs/guides/text-generation
  - Anthropic — contextual retrieval → https://www.anthropic.com/news/contextual-retrieval

### Field notes
- The pronoun war resolved the moment the attention weights printed; the lean was on show. *(field note: MLE, 2026)*
- money-back and refund-policy were vector neighbors, which settled a search design debate. *(field note: search, 2026)*

---

## Module t6-m5 — LLM internals for engineers

- Phase C · ~12 min/session · 3 sessions/week
- Outcome: *Price prompts in tokens, budget context window and generation, and use cache and sampling as cost dials.*
- Artifact prompt: One line: what the token count actually bills.

### Lessons

**L1 — Tokenizers and context budgets** (6 min)
- Artifact prompt: One line: how prompt plus generation fits a window.
- **HOOK** (callout · note) — Four bytes of Polish made thirty tokens. The tokenizer, not the model, set the bill.
- **MECHANISM** (text) — Tokenizers split text into vocab pieces, and cost tracks tokens, not characters. The context budget is prompt tokens plus generation tokens, so engineers price prompts, truncate, and stream. Padding and wordy input are a bill; the budget is measured, never guessed.
- **SEE IT** (example) — English: roughly 4 characters per token. Polish: fewer characters, more tokens per meaning. Cost and latency follow tokens; count them, not the prose.
- **DO IT** (code · python) — Prompt plus generation, measured against the window.
- **VERIFY** (callout · tip) — Every prompt has a token price; price it before the feature ships.

**L2 — KV cache and sampling** (5 min)
- Artifact prompt: One line: what the KV cache pays to remember.
- **HOOK** (callout · note) — The second question was cheaper than the first. The model had already paid for the shared prefix — the KV cache remembered it.
- **MECHANISM** (text) — The KV cache stores past attention keys and values so generation reuses prefix compute instead of re-encoding it; long dialogs get cheaper and faster. Sampling, temperature and top-p, turns scores into text: colder is steadier, hotter is more varied — a per-feature dial, not a global taste.
- **SEE IT** (example) — Prefix of 2k tokens: uncached, every turn re-encodes; cached, the first turn pays and the rest skim. The number decides the product shape.
- **DO IT** (code · python) — The shared prefix is the discount.
- **VERIFY** (callout · currentness) — 2026 frameworks cache and stream by default; the budget math is still yours to price.

### Practice
- **P1** (mcq · bloom 1) — Tokenizer cost tracks: → *Token counts, not characters* ✓
- **P2** (mcq · bloom 1) — The KV cache saves: → *Re-encoding the shared prefix on later turns* ✓

### Checkpoint — m5 gate — LLM internals
- passBar `0.75` · seedPool `[1097, 1103, 1109, 1117]`
- I1 (mcq · bloom 1) — A prompt's price is a function of: → *Its token count, not its character count*
- I2 (mcq · bloom 1) — The KV cache pays for generation by: → *Storing past keys and values for reuse*
- I3 (mcq · bloom 2) — Temperature is best treated as: → *A per-feature determinism dial*
- **Application brief**: "Paste one sentence naming the TOKEN unit that prices a prompt, and the CACHE that makes a shared prefix cheaper on later turns."
- **Verifier** (regexes): `(?i)token` · `(?i)cache` (2 pts total)

### Study card
- **Key terms**: tokenizer; token budget; context window; KV cache; sampling
- **Cheat lines**:
  - Cost tracks tokens, not characters.
  - Budget = prompt tokens plus generation tokens.
  - The KV cache discounts shared prefixes.
  - Temperature is a per-feature dial, not a taste.
- **Run book**:
  1. Count a prompt in tokens and assert it fits the window.
  2. Measure a cold versus warm run on a shared prefix.
  3. Set temperature per feature and test both heat levels.
- **Pointers**:
  - OpenAI — models and limits → https://platform.openai.com/docs/models
  - OpenAI — rate limits → https://platform.openai.com/docs/guides/rate-limits

### Field notes
- The Polish input tripling in tokens changed the pricing page, not the model. *(field note: PM, 2026)*
- Prefix reuse turned a chat feature from expensive to cheap; the KV cache was the math. *(field note: eng, 2026)*

---

## Module t6-m6 — Fine-tuning

- Phase C · ~12 min/session · 3 sessions/week
- Outcome: *Use LoRA to adapt a frozen base cheaply, curate sharp data, and steer behavior with preference examples.*
- Artifact prompt: One line: why LoRA beats full fine-tune for most tasks.

### Lessons

**L1 — LoRA and parameter-efficient tuning** (6 min)
- Artifact prompt: One line: what the delta holds.
- **HOOK** (callout · note) — A full fine-tune wrote seven-gigabyte checkpoints. LoRA delivered the win with small delta matrices and a forty-megabyte diff.
- **MECHANISM** (text) — Fine-tuning updates weights on new data. Full fine-tune is heavy; LoRA trains small rank-decomposed deltas attached to frozen weights, cheap and swappable per task. The base stays; the task lives in the delta.
- **SEE IT** (example) — Base weights: frozen, 7 GB. LoRA delta at rank 8: 40 MB. Swap the delta and the model becomes another task — one base, many cheap specialists.
- **DO IT** (code · python) — Rank buys quality; the base stays frozen.
- **VERIFY** (callout · tip) — If the base stays frozen and the delta is small, it is LoRA; keep the base and swap the delta per task.

**L2 — Data curation and instruct versus RLHF-lite** (5 min)
- Artifact prompt: One line: what example quality buys a fine-tune.
- **HOOK** (callout · note) — The model learned the output format fast. It learned the domain only as well as the hundred chosen examples were picked.
- **MECHANISM** (text) — Each example should carry a clear instruction, a good answer, and often a reason; quality beats volume for style. Instruct-tuning teaches format and helpfulness, while RLHF-lite adds a preference step on good-versus-bad pairs. Curate hard, then steer with preference.
- **SEE IT** (example) — A thin row: a prompt and a shrug. A curated row: instruction, model answer, better answer, and the one-line reason. The second set changes behavior; the first only retrains the format.
- **DO IT** (code · python) — Instruction, answer, reason — the curation gate.
- **VERIFY** (callout · currentness) — 2026 curation leaders are the fine-tunes that win on thin, sharp data.

### Practice
- **P1** (mcq · bloom 1) — LoRA trains: → *Small rank-decomposed deltas on frozen weights* ✓
- **P2** (mcq · bloom 2) — Data curation beats volume for fine-tuning because: → *Style and domain come from example quality* ✓

### Checkpoint — m6 gate — fine-tuning
- passBar `0.75` · seedPool `[1123, 1129, 1151, 1153]`
- I1 (mcq · bloom 1) — Parameter-efficient tuning (PEFT) means: → *Training small deltas while the base stays frozen*
- I2 (mcq · bloom 2) — The curation gate for one example is: → *Instruction, answer, and a reason*
- I3 (mcq · bloom 2) — RLHF-lite adds over instruction tuning: → *Preference steering from good versus bad pairs*
- **Application brief**: "Paste one sentence naming the LORA delta that adapts a frozen base, and the CURATION gate every fine-tune example should pass."
- **Verifier** (regexes): `(?i)lora` · `(?i)curat` (2 pts total)

### Study card
- **Key terms**: fine-tuning; LoRA; delta; curation; preference tuning
- **Cheat lines**:
  - Full fine-tune is heavy; LoRA is a delta.
  - One base, many cheap, swappable specialists.
  - Curate: instruction, answer, reason.
  - Instruct teaches format; preference teaches taste.
- **Run book**:
  1. Sweep LoRA ranks and read metric against delta size.
  2. Run the three-check curation gate on a dataset.
  3. Add preference pairs and compare before and after.
- **Pointers**:
  - Cohere — documentation → https://cohere.com/docs
  - LangChain — fine-tuning → https://python.langchain.com/

### Field notes
- The forty-megabyte delta shipped to a client; the seven-gigabyte base never left the lab. *(field note: applied team, 2026)*
- The hundred curated rows outperformed the thousand scraped ones; the reason column carried it. *(field note: curation, 2026)*

---

## Module t6-m7 — Evaluation and failure modes

- Phase D · ~12 min/session · 3 sessions/week
- Outcome: *Detect hallucination and contamination, measure calibration, and gate releases on evals like tests.*
- Artifact prompt: One line: the difference between a hallucination and a leak.

### Lessons

**L1 — Hallucination and contamination** (6 min)
- Artifact prompt: One line: why evaluation sets must stay fresh.
- **HOOK** (callout · note) — The model cited a paper that did not exist, fluently. Being fluent was exactly the problem.
- **MECHANISM** (text) — Hallucination is confident wrong content, worst where stakes are high such as code and documents. Contamination is eval questions that leaked into training, so the benchmark scores memory, not skill. Test with fresh sets and keep evaluation time-separated from training data.
- **SEE IT** (example) — Exists and matches: real hit. Exists and paraphrased: soft hit. Exists nowhere: fabricated. The third bucket is the hallucination report card.
- **DO IT** (code · python) — Three buckets; the third one decides.
- **VERIFY** (callout · tip) — The eval set must be younger than the training cut; contamination is a version problem.

**L2 — Calibration and eval-driven work** (5 min)
- Artifact prompt: One line: what calibration compares.
- **HOOK** (callout · note) — It said 0.9 confident and was wrong a third of the time. Confidence and correctness had detached.
- **MECHANISM** (text) — Calibration is the match between stated confidence and real frequency: claimed 0.9 should be right about ninety percent of the time. Measure it with binned accuracy-versus-confidence. Eval-driven means a labeled, versioned eval set steers prompt and fine-tune decisions, with regression runs before every change.
- **SEE IT** (example) — 0.8–1.0 bin: accuracy 0.67, a gap of 0.23 — overconfident. The bin table is the calibration report.
- **DO IT** (code · python) — Confidence versus truth, bucketed.
- **VERIFY** (callout · currentness) — 2026 teams gate releases on eval regressions; the eval notebook is the decision record.

### Practice
- **P1** (mcq · bloom 1) — Contamination means: → *Eval questions leaked into training data* ✓
- **P2** (mcq · bloom 1) — Calibration means: → *Confidence matches how often it is right* ✓

### Checkpoint — m7 gate — eval and failure modes
- passBar `0.75` · seedPool `[1163, 1171, 1181, 1187]`
- I1 (mcq · bloom 2) — The best defense against contamination is: → *Eval sets younger than the training cut*
- I2 (mcq · bloom 2) — An overconfident model shows up in bins as: → *Claimed confidence above measured accuracy*
- I3 (mcq · bloom 1) — Eval-driven work gates: → *Releases on regression runs*
- **Application brief**: "Paste one sentence naming HALLUCINATION as confident fabrication and CALIBRATION as claimed confidence matching measured accuracy."
- **Verifier** (regexes): `(?i)hallucin` · `(?i)calibrat` (2 pts total)

### Study card
- **Key terms**: hallucination; contamination; calibration; eval set; regression
- **Cheat lines**:
  - Hallucination is fluent and fabricated.
  - Contamination is a freshness problem; keep the set young.
  - Bins compare claimed confidence to truth.
  - Evals gate releases the way tests gate code.
- **Run book**:
  1. Cross-check model answers against sources; count the fabricated bucket.
  2. Bucket confidence and print the per-bin gap.
  3. Rerun the eval set before and after a change.
- **Pointers**:
  - OpenAI — evals → https://github.com/openai/evals
  - Anthropic — evaluating AI agents → https://www.anthropic.com/engineering/evaluating-ai-agents

### Field notes
- The fluent non-existent citation was bucketed in one run; the fabricated count went on the wall. *(field note: eval, 2026)*
- The 0.9-beats-trust model was a 0.23 calibration gap; the bins killed the myth. *(field note: review, 2026)*

---

## Module t6-m8 — Capstone — small fine-tune, evals, deploy sketch

- Phase D · ~12 min/session · 3 sessions/week
- Outcome: *Ship a small fine-tune or custom net with training curves, a defensible eval, and a one-page deploy sketch.*
- Artifact prompt: One line: the three artifacts a DL capstone delivers.

### Lessons

**L1 — The capstone build** (6 min)
- Artifact prompt: One line: what joins the loss curve to the verdict.
- **HOOK** (callout · note) — A notebook with a great loss curve was sixty percent of the project. The rest was what it is for, how we prove it, and how it ships.
- **MECHANISM** (text) — Capstone scope: a small fine-tune or custom network on a real task, a defensible eval, and a deploy sketch. The artifact triple: training curves, an eval notebook, and a one-page deploy sketch covering batch or API, latency budget, and monitoring.
- **SEE IT** (example) — Curves show it trained. The eval shows it works. The sketch shows it can operate. Any one alone is a slide; the triple is a deliverable.
- **DO IT** (code · python) — Pinned seed, hashed data, curve and metric in one run.
- **VERIFY** (callout · tip) — The loss curve is a slide; the eval and the deploy sketch are the deliverable.

**L2 — From training to the deploy sketch** (5 min)
- Artifact prompt: One line: what the sketch argues before the code exists.
- **HOOK** (callout · note) — Training hummed; the deploy sketch exposed a latency problem the curve never mentioned.
- **MECHANISM** (text) — The deploy sketch answers batch or online, latency budget, what to monitor, the retrain trigger, and the running cost. The sketch is not the deployment; it is the argument that the model can operate — written before the wiring exists.
- **SEE IT** (example) — shape: batch. budget: 200 ms if online. watch: accuracy and drift. retrain: drift past 0.5. cost: rows times unit price. Five lines turn a model into a plan.
- **DO IT** (code · bash) — The operability argument, five lines.
- **VERIFY** (callout · currentness) — 2026 review panels read the eval and the sketch; both are written before the wiring starts.

### Practice
- **P1** (mcq · bloom 1) — The capstone artifact triple is: → *Training curves, eval notebook, deploy sketch* ✓
- **P2** (mcq · bloom 2) — The deploy sketch is written to: → *Argue the model can operate before code exists* ✓

### Checkpoint — m8 gate — capstone
- passBar `0.75` · seedPool `[1193, 1201, 1213, 1217]`
- I1 (mcq · bloom 1) — The three delivered artifacts are: → *Curves, eval notebook, deploy sketch*
- I2 (mcq · bloom 1) — The deploy sketch's fields are: → *Shape, budget, watch, retrain, cost*
- I3 (mcq · bloom 2) — The eval notebook's job in the capstone is to: → *Gate the deploy claim with evidence*
- **Application brief**: "Paste one sentence naming the EVAL artifact that proves the capstone, and the DEPLOY sketch shape your model would use."
- **Verifier** (regexes): `(?i)eval` · `(?i)deploy` (2 pts total)

### Study card
- **Key terms**: capstone; training curve; eval notebook; deploy sketch; operability
- **Cheat lines**:
  - Curves, eval, sketch — the deliverable triple.
  - A loss curve alone is a slide.
  - The sketch argues operability before wiring.
  - Sketch first; the wiring follows the fields.
- **Run book**:
  1. Pin the seed and hash the data before training.
  2. Write the eval notebook with the loss table and operating point.
  3. Write the five-field deploy sketch.
- **Pointers**:
  - Langfuse — observability → https://langfuse.com/
  - MLflow — register and serve → https://mlflow.org/

### Field notes
- The review panel read the eval notebook before the demo; the sketch settled the latency question. *(field note: capstone panel, 2026)*
- The sketch-first habit stopped two builds aimed at the wrong serving shape. *(field note: DL team, 2026)*

---

## Audit summary

| Module | Phase | Lessons | Practices | Checkpoint items | Key terms | Cheat lines | Run book | Pointers |
|---|---|---|---|---|---|---|---|---|
| t6-m1 | A | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t6-m2 | A | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t6-m3 | B | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t6-m4 | B | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t6-m5 | C | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t6-m6 | C | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t6-m7 | D | 2 | 2 | 3 | 5 | 4 | 3 | 2 |
| t6-m8 | D | 2 | 2 | 3 | 5 | 4 | 3 | 2 |

Totals: **8 modules · 16 lessons · 16 practices · 8 checkpoints (24 items) · 8 study cards · 40 key terms · 32 cheat lines · 24 run-book steps · 16 study pointers**
