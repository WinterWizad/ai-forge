import type { ContentModule } from "@/types";

const VERIFIED = "2026-09-23";

export const t6Modules: ContentModule[] = [
  {
    id: "t6-m1",
    trackId: "T6",
    phase: "A",
    title: "From ML to DL",
    outcome:
      "Explain why neural nets carve boundaries linear models cannot, and what universal approximation really promises.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: what the nonlinearity buys a network.",
    lessons: [
      {
        id: "t6-m1-l1",
        order: 1,
        title: "Why neural nets",
        minutes: 6,
        oneLineArtifactPrompt: "One line: the minimum a net needs to stop being linear.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The linear model hit a ceiling: cross terms, squares, and interactions the features never captured. The net drew a curved boundary the features never asked for.",
          },
          {
            kind: "text",
            text: "MECHANISM — A neural net is a stack of affine transforms separated by nonlinearities. The nonlinearities are the engine: they let the stack carve curved decision boundaries that linear models cannot draw. That freedom costs more parameters and needs more data to pin down.",
          },
          {
            kind: "example",
            title: "SEE IT — One neuron, two layers, folds",
            body: "A single neuron draws a line. Add one nonlinear layer and it draws a curve. Stack more layers and it draws folds — expressive, at the price of parameters and data.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — linear vs net, same data\na = linear_score(X_test)\nb = net_score(X_test)\nprint("linear", round(a, 3), "net", round(b, 3), "gap", round(b - a, 3))\n# the gap is the curved boundary in numbers',
            caption: "The boundary the net can draw, measured.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — The nonlinearity is the engine; a stack of affine layers with none collapses back to one linear model.",
          },
        ],
      },
      {
        id: "t6-m1-l2",
        order: 2,
        title: "Universal approximation intuition",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what universal approximation does not guarantee.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — It sounded absurd: one hidden layer can represent any continuous function. The catch was finding the weights.",
          },
          {
            kind: "text",
            text: "MECHANISM — Universal approximation says a wide-enough single hidden layer can represent any continuous function. It guarantees expressive freedom, not learning. Optimization decides whether the freedom is earned on your data, and the split decides whether it generalizes.",
          },
          {
            kind: "example",
            title: "SEE IT — Three columns, one theorem",
            body: "Representation: free, guaranteed. Learnability: hard, earned by optimization. Generalization: separate, decided by data and eval.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — the three-column read\nprint("represent:", "always possible")\nprint("learn:", "optimization decides")\nprint("generalize:", "eval set decides")\n# freedom is cheap; proof is the work',
            caption: "The theorem buys row one; you earn the other two.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 research focuses on depth and scale; the theorem still frames what any network is allowed to be.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t6-m1-p1",
        kind: "mcq",
        prompt: "Universal approximation guarantees:",
        options: [
          { text: "That a wide hidden layer can represent any continuous function", correct: true },
          { text: "That training will always converge", correct: false },
          { text: "That the test error will be zero", correct: false },
          { text: "That the model needs no data", correct: false },
        ],
        hints: ["It is about what a net can be.", "Learning is a different promise."],
        explode: "Universal approximation is representation freedom, not a learning guarantee.",
        bloom: 1,
      },
      {
        id: "t6-m1-p2",
        kind: "mcq",
        prompt: "A stack of affine layers with no nonlinearities is:",
        options: [
          { text: "Equivalent to one linear model", correct: true },
          { text: "A universal approximator for sure", correct: false },
          { text: "Incurably overparameterized", correct: false },
          { text: "Parallelized by definition", correct: false },
        ],
        hints: ["Compose lines and you get a line.", "The nonlinearity does the folding."],
        explode: "Without nonlinearities, stacked affines collapse to a single linear map.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t6-m1-c1",
      title: "m1 gate — from ML to DL",
      items: [
        {
          id: "t6-m1-c1-i1",
          kind: "mcq",
          prompt: "What lets a neural net carve curved boundaries?",
          options: [
            { text: "The nonlinearities between layers", correct: true },
            { text: "More training data alone", correct: false },
            { text: "A longer learning rate", correct: false },
            { text: "Scalar outputs only", correct: false },
          ],
          hints: ["Without them the stack stays linear.", "They sit between the affine transforms."],
          explode: "Nonlinear layer activations are what curve the boundary.",
          bloom: 1,
        },
        {
          id: "t6-m1-c1-i2",
          kind: "mcq",
          prompt: "Universal approximation guarantees:",
          options: [
            { text: "Representation freedom, not learnability", correct: true },
            { text: "That test loss hits zero", correct: false },
            { text: "That no regularization is needed", correct: false },
            { text: "That GPUs double accuracy", correct: false },
          ],
          hints: ["It knows what the net can be.", "It says nothing about training."],
          explode: "Representation is free; optimization and eval do the proving.",
          bloom: 2,
        },
        {
          id: "t6-m1-c1-i3",
          kind: "mcq",
          prompt: "The extra expressive freedom of deep nets costs:",
          options: [
            { text: "More parameters and more data to pin down", correct: true },
            { text: "Less code to write", correct: false },
            { text: "No evaluation needed", correct: false },
            { text: "A fixed learning rate forever", correct: false },
          ],
          hints: ["Freedom needs evidence.", "More shape, more to confirm."],
          explode: "Curved boundaries need parameters and data to be earned.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [997, 1009, 1013, 1019],
      application: {
        brief: [
          "Paste one sentence naming the NONLINEARITY that folds layers into curves, and what a NEURON computes before it is activated.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)neuron", label: "neuron token", points: 1 },
            { re: "(?i)nonlinear", label: "nonlinearity token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "neuron", def: "One affine transform plus a nonlinearity." },
        { term: "layer", def: "A group of neurons applied to the previous vector." },
        { term: "nonlinearity", def: "The activation that curves a network's decision boundary." },
        { term: "universal approximation", def: "Representation freedom for any continuous function." },
        { term: "generalization", def: "Performance on data the net did not train on." },
      ],
      cheatLines: [
        "No nonlinearity, no folding; the stack stays a line.",
        "Universal approximation is freedom, not learning.",
        "Optimization earns the freedom; the eval verifies it.",
        "Deep nets trade parameters and data for shape.",
      ],
      runBook: [
        "Compare a linear model and a small net on the same split.",
        "Print the three-column read: represent, learn, generalize.",
        "State which column the split actually decides.",
      ],
      pointers: [
        { label: "PyTorch — documentation", href: "https://pytorch.org/docs/stable/index.html", why: "The frames for every net on this track." },
        { label: "Kaggle — learn catalog", href: "https://www.kaggle.com/learn", why: "Hands-on neural net basics and intuition." },
      ],
    },
    fieldNotes: [
      { takeaway: "The linear ceiling turned out to be a missing nonlinearity, not a missing feature.", source: "field note: MLE, 2026" },
      { takeaway: "The universal-approximation pitch sells freedom; the eval sells the proof.", source: "field note: review, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "PyTorch docs + Kaggle learn, 2026-09-23",
      whatChanged: "2026.09.10: T6 authored — 8 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t6-m2",
    trackId: "T6",
    phase: "A",
    title: "Training in PyTorch",
    outcome:
      "Run a training loop on tensors with autograd, batch on device, and read a load profile for the real bottleneck.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: the four lines of one training step.",
    lessons: [
      {
        id: "t6-m2-l1",
        order: 1,
        title: "Tensors and autograd",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what loss.backward computes.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The gradient was the hard part until autograd: write the forward pass, declare the loss, and the backward pass appears by itself.",
          },
          {
            kind: "text",
            text: "MECHANISM — Tensors hold data and gradients; autograd builds a compute graph on the forward pass, then backpropagates through it on loss.backward(), producing the gradient of every parameter. Training becomes one loop: forward, loss, backward, step. Reset gradients first so the step uses only this batch.",
          },
          {
            kind: "example",
            title: "SEE IT — Four lines, one step",
            body: "y = model(x). loss = loss_fn(y, t). loss.backward(). optimizer.step(). One missing zero_grad and the step silently blurs many batches.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — the whole loop, small\nfor x, t in batches:\n  opt.zero_grad()\n  loss = loss_fn(model(x), t)\n  loss.backward()\n  opt.step()\nprint(loss.item())',
            caption: "Forward, loss, backward, step — with zero_grad first.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If the loss does not move, check zero_grad and requires_grad before anything clever.",
          },
        ],
      },
      {
        id: "t6-m2-l2",
        order: 2,
        title: "Loops, batches, and GPUs",
        minutes: 5,
        oneLineArtifactPrompt: "One line: the usual GPU bottleneck.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The GPU sat at three percent. The bottleneck was moving data one row at a time.",
          },
          {
            kind: "text",
            text: "MECHANISM — Batching runs several examples per step: steadier gradients and fuller compute. GPUs parallelize the same math, so the win is moving whole tensors and keeping data on the device. Watch utilization — the bottleneck is usually data movement and sync, not the arithmetic.",
          },
          {
            kind: "example",
            title: "SEE IT — Batch 1 vs batch 128",
            body: "One row per step: the device idles waiting. One hundred twenty-eight rows: the device stays busy and the gradient is a smoother estimate.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — batch and device read\nfor x, t in loader:\n  x, t = x.to(device), t.to(device)\n  opt.zero_grad(); step(model, x, t, loss_fn, opt)\nprint("device", device, "steps", len(loader))',
            caption: "Data on the device, whole batches per step.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 kernels fuse and batch by default; the utilization number still tells where the wait lives.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t6-m2-p1",
        kind: "mcq",
        prompt: "loss.backward() computes:",
        options: [
          { text: "Gradients of every parameter through the graph", correct: true },
          { text: "The test set accuracy", correct: false },
          { text: "The token count", correct: false },
          { text: "The checkpoint size", correct: false },
        ],
        hints: ["It is a graph walk.", "Every parameter gets a gradient."],
        explode: "Backward propagates the loss through the graph to all parameters.",
        bloom: 1,
      },
      {
        id: "t6-m2-p2",
        kind: "mcq",
        prompt: "Batching several examples per step:",
        options: [
          { text: "Steadies gradients and fills device compute", correct: true },
          { text: "Makes the loss higher on purpose", correct: false },
          { text: "Stops autograd from working", correct: false },
          { text: "Runs on the CPU only", correct: false },
        ],
        hints: ["More rows per step.", "The device stays busy."],
        explode: "Batching yields smoother gradients and fuller utilization.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t6-m2-c1",
      title: "m2 gate — training in PyTorch",
      items: [
        {
          id: "t6-m2-c1-i1",
          kind: "mcq",
          prompt: "The tensor and the compute graph together give training:",
          options: [
            { text: "Data plus derived gradients for every parameter", correct: true },
            { text: "A fixed learning rate", correct: false },
            { text: "Automatic hyperparameter search", correct: false },
            { text: "A compiled inference binary", correct: false },
          ],
          hints: ["Forward builds, backward computes.", "Both live in the tensor/graph pair."],
          explode: "Tensors carry values; the autograd graph carries the gradients.",
          bloom: 2,
        },
        {
          id: "t6-m2-c1-i2",
          kind: "mcq",
          prompt: "zero_grad exists because otherwise:",
          options: [
            { text: "Gradients accumulate across batches", correct: true },
            { text: "The loss stops printing", correct: false },
            { text: "Tensors leave the device", correct: false },
            { text: "The batch size doubles", correct: false },
          ],
          hints: ["Step must be per-batch.", "Residue blurs the update."],
          explode: "Without reset, each step inherits the previous batch's gradients.",
          bloom: 2,
        },
        {
          id: "t6-m2-c1-i3",
          kind: "mcq",
          prompt: "When a GPU sits at low utilization, first suspect:",
          options: [
            { text: "Data movement and sync, not arithmetic", correct: true },
            { text: "The loss function definition", correct: false },
            { text: "The weight initialization", correct: false },
            { text: "The checkpoint format", correct: false },
          ],
          hints: ["The device waits idly.", "Feeding it is the problem."],
          explode: "Idle GPUs are usually starved by data movement and synchronization.",
          bloom: 1,
        },
      ],
      passBar: 0.75,
      seedPool: [1021, 1031, 1033, 1039],
      application: {
        brief: [
          "Paste one sentence naming the TENSOR that holds values on a device, and the GRAD that loss.backward() hands to the optimizer step.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)tensor", label: "tensor token", points: 1 },
            { re: "(?i)grad", label: "grad product", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "tensor", def: "The nd-array of values and gradients." },
        { term: "autograd", def: "The graph that backpropagates the loss into gradients." },
        { term: "backward", def: "The call that differentiates through the graph." },
        { term: "batch", def: "Several examples per optimization step." },
        { term: "device", def: "CPU or GPU; keeping data there avoids the wait." },
      ],
      cheatLines: [
        "Forward builds the graph; backward differentiates it.",
        "zero_grad first, or gradients blur batches.",
        "Batch for steady gradients and full devices.",
        "The bottleneck is usually movement, not math.",
      ],
      runBook: [
        "Run one full training loop: forward, loss, backward, step.",
        "Move data to the device; batch the loader.",
        "Print utilization and name the bottleneck.",
      ],
      pointers: [
        { label: "PyTorch — documentation", href: "https://pytorch.org/docs/stable/index.html", why: "Autograd, tensor ops, and training loops." },
        { label: "Kaggle — learn catalog", href: "https://www.kaggle.com/learn", why: "Batched, device-aware training practice." },
      ],
    },
    fieldNotes: [
      { takeaway: "The three-percent GPU was a data movement story; batching on device fixed it in an hour.", source: "field note: MLE, 2026" },
      { takeaway: "The loss-stands-still bug was a missing zero_grad, exactly the boring fix.", source: "field note: DS squad, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "PyTorch docs, 2026-09-23",
      whatChanged: "2026.09.10: T6 authored — 8 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t6-m3",
    trackId: "T6",
    phase: "B",
    title: "Architectures core",
    outcome:
      "Place CNN and RNN as history, read the modern transformer block, and choose an architecture by data shape.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: what attention replaced and why it won.",
    lessons: [
      {
        id: "t6-m3-l1",
        order: 1,
        title: "CNNs and RNNs as history",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what each architecture traded for its win.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — CNNs solved images, RNNs solved sequences, and then the transformer did both with the same math.",
          },
          {
            kind: "text",
            text: "MECHANISM — CNNs slide local filters with weight sharing: translation invariance, natural for images. RNNs carry a hidden state across timesteps: sequential by design, hard to parallelize, forgetful over distance. The transformer replaced recurrence with attention, parallelized everything, and absorbed both workloads.",
          },
          {
            kind: "example",
            title: "SEE IT — What each architecture trades",
            body: "CNN: cheap local share, weak long range. RNN: true sequential memory, slow and fading. Transformer: full parallel attention, price in compute and data.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — the shape shift\nimg = img.view(1, 3, 224, 224)  # convs read channels, rows, cols\nids = ids.unsqueeze(0)          # attention reads position, width\nprint("conv wants", img.shape)\nprint("seq wants", ids.shape)',
            caption: "The data shape names the architecture.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — Architecture choice is a data-shape conversation; read the shape and the prior jumps out.",
          },
        ],
      },
      {
        id: "t6-m3-l2",
        order: 2,
        title: "The modern block: transformers",
        minutes: 5,
        oneLineArtifactPrompt: "One line: the five operations in one transformer block.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Same attention, three flavors: encoder for understanding, decoder for generation, encoder-decoder for mapping one sequence to another.",
          },
          {
            kind: "text",
            text: "MECHANISM — One transformer block: attention mixes information across positions, an MLP applies per-position computation, and residual connections with LayerNorm keep gradients and training stable. The structural bet: no hand-built spatial or sequential bias, every position attends to every other in parallel — which is why it scales.",
          },
          {
            kind: "example",
            title: "SEE IT — One block, five ops",
            body: "attention → add → norm → mlp → add → norm. Twice a residual and a norm around each computation; the identity path is what makes deep stacks trainable.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — the block, in order\nops = ["attention", "add", "norm", "mlp", "add", "norm"]\nfor i, op in enumerate(ops, 1): print(i, op)\n# the identity path through the adds keeps it trainable',
            caption: "The six lines every transformer block obeys.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 ships many architecture flavors, but one read covers them: attention plus a mixer, residuals, and norms.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t6-m3-p1",
        kind: "mcq",
        prompt: "The CNN structural choice is:",
        options: [
          { text: "Local sliding filters with weight sharing", correct: true },
          { text: "A hidden state carried across steps", correct: false },
          { text: "Fully dense attention per position", correct: false },
          { text: "No learned parameters", correct: false },
        ],
        hints: ["Think translation invariance.", "Its cousin RNN carries the state."],
        explode: "CNNs bake in locality and shared weights for images.",
        bloom: 1,
      },
      {
        id: "t6-m3-p2",
        kind: "mcq",
        prompt: "The transformer won over recurrence by:",
        options: [
          { text: "Attending to all positions in parallel", correct: true },
          { text: "Using a smaller vocabulary", correct: false },
          { text: "Forgetting earlier tokens on purpose", correct: false },
          { text: "Limiting attention to one neighbor", correct: false },
        ],
        hints: ["No sequential bottleneck.", "Every position talks to every other."],
        explode: "Parallel attention removed the sequential step that slowed RNNs.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t6-m3-c1",
      title: "m3 gate — architectures",
      items: [
        {
          id: "t6-m3-c1-i1",
          kind: "mcq",
          prompt: "The CNN prior baked into the architecture is:",
          options: [
            { text: "Local pattern locality from shared filters", correct: true },
            { text: "A fixed context budget", correct: false },
            { text: "One token per GPU", correct: false },
            { text: "Offline scoring only", correct: false },
          ],
          hints: ["Translation invariance lives here.", "It is a shape assumption."],
          explode: "Shared local filters assume nearby structure matters.",
          bloom: 1,
        },
        {
          id: "t6-m3-c1-i2",
          kind: "mcq",
          prompt: "The transformer block's operations are:",
          options: [
            { text: "Attention, add, norm, mlp, add, norm", correct: true },
            { text: "Conv, pool, relu, conv, pool", correct: false },
            { text: "Encode, sample, decode, sample", correct: false },
            { text: "Embed, flatten, softmax, embed", correct: false },
          ],
          hints: ["Residuals and norms cradle the mixers.", "Two computations, two escape hatches."],
          explode: "Attention and MLP, each wrapped in a residual plus a norm.",
          bloom: 1,
        },
        {
          id: "t6-m3-c1-i3",
          kind: "mcq",
          prompt: "Parallel attention wins over recurrence because:",
          options: [
            { text: "All positions compute at once, no sequential chain", correct: true },
            { text: "It needs no data to train", correct: false },
            { text: "It forgets nothing ever", correct: false },
            { text: "It uses a smaller embedding", correct: false },
          ],
          hints: ["The RNN step was a serial chain; the transformer is a matrix.", "Full parallelism in one layer means hardware scales it."],
          explode: "Attention is a parallel matrix op; recurrence was a serial chain.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [1049, 1051, 1061, 1063],
      application: {
        brief: [
          "Paste one sentence naming a shape where the CNN bias fits, and the ATTENTION operation that replaced sequential recurrence.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)cnn", label: "cnn token", points: 1 },
            { re: "(?i)attention", label: "attention token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "conv filter", def: "A learned local sliding window with shared weights." },
        { term: "hidden state", def: "The RNN's carried memory across timesteps." },
        { term: "attention", def: "A learned weighted blend of every position." },
        { term: "residual", def: "The identity path that keeps deep stacks trainable." },
        { term: "layer norm", def: "Per-position normalization for stable training." },
      ],
      cheatLines: [
        "CNN: local and shared. RNN: sequential and fading.",
        "Attention: parallel, all-to-all, scales.",
        "Block = attention + mlp, each under add + norm.",
        "Read the data shape; the architecture follows.",
      ],
      runBook: [
        "Print a conv-shaped and a seq-shaped tensor.",
        "List the six block ops in order.",
        "Name the prior each architecture bakes in.",
      ],
      pointers: [
        { label: "PyTorch — documentation", href: "https://pytorch.org/docs/stable/index.html", why: "CNN, RNN, and transformer modules in one place." },
        { label: "Kaggle — learn catalog", href: "https://www.kaggle.com/learn", why: "Vision and sequence exercises to anchor the shapes." },
      ],
    },
    fieldNotes: [
      { takeaway: "The dataset shape argued for a conv stack; the prior was the architecture.", source: "field note: MLE, 2026" },
      { takeaway: "The six-op block read ended an architecture debate staff blind.", source: "field note: review, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "PyTorch docs + Kaggle learn, 2026-09-23",
      whatChanged: "2026.09.10: T6 authored — 8 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t6-m4",
    trackId: "T6",
    phase: "B",
    title: "The transformer, qualitatively",
    outcome:
      "Explain attention, embeddings, tokens, and context in plain terms, and read a sentence through them.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: what one attention pass re-blends.",
    lessons: [
      {
        id: "t6-m4-l1",
        order: 1,
        title: "Attention: who looks where",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what the query, key, and value each do.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Mid-sentence the model resolved the pronoun. It had decided which past word the current token needed — that lean is attention.",
          },
          {
            kind: "text",
            text: "MECHANISM — Attention computes, for each token, a weighted blend of every other token: the query asks, the key says who has the answer, and the value serves the information. The weights are learned, so a pronoun learns to lean on its antecedent. Many heads run at once, each hunting a different kind of relation.",
          },
          {
            kind: "example",
            title: "SEE IT — The lean",
            body: "For it in the sentence, attention weights 0.7 on the customer, 0.2 on the invoice, 0.1 on the rest. The juicy 0.7 is the antecedent.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — find the lean\nimport numpy as np\nheads = attention_matrix(x).squeeze(0)\nfor i, row in enumerate(heads):\n  j = int(np.argmax(row))\n  print(tokens[i], "leans on", tokens[j], round(float(row[j]), 2))',
            caption: "Each token, its heaviest partner.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — Read attention as: which token does this token lean on, and how hard.",
          },
        ],
      },
      {
        id: "t6-m4-l2",
        order: 2,
        title: "Embeddings, tokens, and context",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what the context window bounds.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — money-back and refund-policy were neighbors before any attention ran — the embeddings had put them there.",
          },
          {
            kind: "text",
            text: "MECHANISM — Tokenizers split text, embeddings put tokens in a vector space where proximity is meaning, and attention re-blends those vectors per context. The context window bounds how many tokens any token can attend to, which fixes what the model can know when it answers.",
          },
          {
            kind: "example",
            title: "SEE IT — Static to contextual",
            body: "bank as money and bank as riverbank are close in tokens, different in context. Attention re-positions each vector to where the sentence puts it.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — proximity then context\nav = embed("money-back"); bv = embed("refund-policy")\nprint("static cosine", round(float(cosine(av, bv)), 3))\nprint("context re-blends per sentence position")',
            caption: "Static meaning first; context does the refinements.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 context windows are large; the budget is now a cost and freshness decision, not only a wall.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t6-m4-p1",
        kind: "mcq",
        prompt: "Attention produces, for each token:",
        options: [
          { text: "A learned weighted blend of every other token", correct: true },
          { text: "A fixed one-hot encoding", correct: false },
          { text: "A random permutation of neighbors", correct: false },
          { text: "A copy of the previous layer", correct: false },
        ],
        hints: ["Queries, keys, values.", "It is a contextful blend."],
        explode: "Attention blends all positions with learned weights.",
        bloom: 1,
      },
      {
        id: "t6-m4-p2",
        kind: "mcq",
        prompt: "Embeddings give static meaning; attention makes it:",
        options: [
          { text: "Contextual, re-blended per sentence", correct: true },
          { text: "Unlearned and fixed", correct: false },
          { text: "Impossible to cache", correct: false },
          { text: "Identical across languages", correct: false },
        ],
        hints: ["The same vector is re-tuned.", "Sentence position decides."],
        explode: "Embeddings seed meaning; attention re-blends it per context.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t6-m4-c1",
      title: "m4 gate — transformer, qualitatively",
      items: [
        {
          id: "t6-m4-c1-i1",
          kind: "mcq",
          prompt: "The three roles in one attention pass are:",
          options: [
            { text: "Query, key, and value", correct: true },
            { text: "Filter, pool, and stride", correct: false },
            { text: "Encoder, decoder, and sampler", correct: false },
            { text: "Input, cache, and log", correct: false },
          ],
          hints: ["Who asks, who answers, who serves.", "Three learned projections."],
          explode: "Query asks, key matches, value serves the information.",
          bloom: 1,
        },
        {
          id: "t6-m4-c1-i2",
          kind: "mcq",
          prompt: "Embedding proximity is:",
          options: [
            { text: "Static meaning; context later re-blends it", correct: true },
            { text: "The final output forever", correct: false },
            { text: "Chosen randomly at load", correct: false },
            { text: "The same as the checkpoint hash", correct: false },
          ],
          hints: ["It is a starting meaning.", "Attention edits it."],
          explode: "Proximity is baked in at embedding time; attention refines per sentence.",
          bloom: 2,
        },
        {
          id: "t6-m4-c1-i3",
          kind: "mcq",
          prompt: "The context window bounds:",
          options: [
            { text: "Which tokens a token may attend to", correct: true },
            { text: "The learning rate schedule", correct: false },
            { text: "The number of GPUs", correct: false },
            { text: "The seed pool size", correct: false },
          ],
          hints: ["Reach of the blend.", "What the model can know at answer time."],
          explode: "The window sets how far attention can see.",
          bloom: 1,
        },
      ],
      passBar: 0.75,
      seedPool: [1069, 1087, 1091, 1093],
      application: {
        brief: [
          "Paste one sentence naming what ATTENTION re-blends per sentence, and the CONTEXT budget that bounds how far a token can look.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)attention", label: "attention token", points: 1 },
            { re: "(?i)context", label: "context token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "attention", def: "A learned weighted blend of every position." },
        { term: "head", def: "One attention pattern hunting one relation kind." },
        { term: "embedding", def: "A vector where token meaning is proximity." },
        { term: "token", def: "The atomic piece of text the model reads." },
        { term: "context window", def: "How far any token can attend." },
      ],
      cheatLines: [
        "Attention is a lean: which tokens get the weight.",
        "Query asks, key matches, value serves.",
        "Embeddings are static; attention makes them contextual.",
        "The window bounds what the model can know at answer time.",
      ],
      runBook: [
        "Print each token's heaviest attention partner.",
        "Embed two phrases and read the static cosine.",
        "State what the context window bounds for one prompt.",
      ],
      pointers: [
        { label: "OpenAI — text generation guide", href: "https://platform.openai.com/docs/guides/text-generation", why: "Tokens and context in API usage." },
        { label: "Anthropic — contextual retrieval", href: "https://www.anthropic.com/news/contextual-retrieval", why: "Context quality as an engineering lever." },
      ],
    },
    fieldNotes: [
      { takeaway: "The pronoun war resolved the moment the attention weights printed; the lean was on show.", source: "field note: MLE, 2026" },
      { takeaway: "money-back and refund-policy were vector neighbors, which settled a search design debate.", source: "field note: search, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "OpenAI text-generation + Anthropic contextual retrieval, 2026-09-23",
      whatChanged: "2026.09.10: T6 authored — 8 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t6-m5",
    trackId: "T6",
    phase: "C",
    title: "LLM internals for engineers",
    outcome:
      "Price prompts in tokens, budget context window and generation, and use cache and sampling as cost dials.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: what the token count actually bills.",
    lessons: [
      {
        id: "t6-m5-l1",
        order: 1,
        title: "Tokenizers and context budgets",
        minutes: 6,
        oneLineArtifactPrompt: "One line: how prompt plus generation fits a window.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Four bytes of Polish made thirty tokens. The tokenizer, not the model, set the bill.",
          },
          {
            kind: "text",
            text: "MECHANISM — Tokenizers split text into vocab pieces, and cost tracks tokens, not characters. The context budget is prompt tokens plus generation tokens, so engineers price prompts, truncate, and stream. Padding and wordy input are a bill; the budget is measured, never guessed.",
          },
          {
            kind: "example",
            title: "SEE IT — Characters vs tokens",
            body: "English: roughly 4 characters per token. Polish: fewer characters, more tokens per meaning. Cost and latency follow tokens; count them, not the prose.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — price the budget\nused = count_tokens(prompt)\nbudget = window - used\nprint("prompt", used, "room", budget, "gen", min(max_tokens, budget))\nassert used + max_tokens <= window',
            caption: "Prompt plus generation, measured against the window.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — Every prompt has a token price; price it before the feature ships.",
          },
        ],
      },
      {
        id: "t6-m5-l2",
        order: 2,
        title: "KV cache and sampling",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what the KV cache pays to remember.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The second question was cheaper than the first. The model had already paid for the shared prefix — the KV cache remembered it.",
          },
          {
            kind: "text",
            text: "MECHANISM — The KV cache stores past attention keys and values so generation reuses prefix compute instead of re-encoding it; long dialogs get cheaper and faster. Sampling, temperature and top-p, turns scores into text: colder is steadier, hotter is more varied — a per-feature dial, not a global taste.",
          },
          {
            kind: "example",
            title: "SEE IT — Prefix reuse",
            body: "Prefix of 2k tokens: uncached, every turn re-encodes; cached, the first turn pays and the rest skim. The number decides the product shape.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — reuse beats recompute\nnew = time_run(prompt_a)\nre = time_run(prompt_a + follow)\nprint("cold", round(new, 3), "warm", round(re, 3), "saved", round(new - re, 3))',
            caption: "The shared prefix is the discount.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 frameworks cache and stream by default; the budget math is still yours to price.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t6-m5-p1",
        kind: "mcq",
        prompt: "Tokenizer cost tracks:",
        options: [
          { text: "Token counts, not characters", correct: true },
          { text: "Character width only", correct: false },
          { text: "The number of sentences", correct: false },
          { text: "The GPU fan speed", correct: false },
        ],
        hints: ["The bill is per atomic piece.", "Words and bytes disagree."],
        explode: "Billing and budgets run on tokens.",
        bloom: 1,
      },
      {
        id: "t6-m5-p2",
        kind: "mcq",
        prompt: "The KV cache saves:",
        options: [
          { text: "Re-encoding the shared prefix on later turns", correct: true },
          { text: "The cost of the tokenizer", correct: false },
          { text: "The learning rate", correct: false },
          { text: "The eval time", correct: false },
        ],
        hints: ["Prefix reuse.", "Dialogs get cheaper."],
        explode: "Cached keys and values skip re-encoding the prefix.",
        bloom: 1,
      },
    ],
    checkpoint: {
      id: "t6-m5-c1",
      title: "m5 gate — LLM internals",
      items: [
        {
          id: "t6-m5-c1-i1",
          kind: "mcq",
          prompt: "A prompt's price is a function of:",
          options: [
            { text: "Its token count, not its character count", correct: true },
            { text: "Its font size", correct: false },
            { text: "The base model's birth year", correct: false },
            { text: "The number of bullet points", correct: false },
          ],
          hints: ["Break the text into atomic pieces.", "Bytes hide the true count."],
          explode: "Tokenizers bill per token; prose is not the unit.",
          bloom: 1,
        },
        {
          id: "t6-m5-c1-i2",
          kind: "mcq",
          prompt: "The KV cache pays for generation by:",
          options: [
            { text: "Storing past keys and values for reuse", correct: true },
            { text: "Compressing the whole model", correct: false },
            { text: "Pre-training on more data", correct: false },
            { text: "Lowering the sampling temperature", correct: false },
          ],
          hints: ["The prefix is the discount.", "Long dialogs get cheaper."],
          explode: "Stored keys and values make later turns reuse prefix compute.",
          bloom: 1,
        },
        {
          id: "t6-m5-c1-i3",
          kind: "mcq",
          prompt: "Temperature is best treated as:",
          options: [
            { text: "A per-feature determinism dial", correct: true },
            { text: "A global constant for all apps", correct: false },
            { text: "A replacement for eval", correct: false },
            { text: "A tokenizer option", correct: false },
          ],
          hints: ["Steady vs varied.", "Chosen per product."],
          explode: "Sampling heat is chosen per feature.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [1097, 1103, 1109, 1117],
      application: {
        brief: [
          "Paste one sentence naming the TOKEN unit that prices a prompt, and the CACHE that makes a shared prefix cheaper on later turns.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)token", label: "token unit", points: 1 },
            { re: "(?i)cache", label: "cache token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "tokenizer", def: "Splits text into the vocab pieces the model reads." },
        { term: "token budget", def: "Prompt plus generation tokens, priced." },
        { term: "context window", def: "The maximum token span a model can attend over." },
        { term: "KV cache", def: "Stored attention keys and values for prefix reuse." },
        { term: "sampling", def: "Turning scores into text; temperature is the dial." },
      ],
      cheatLines: [
        "Cost tracks tokens, not characters.",
        "Budget = prompt tokens plus generation tokens.",
        "The KV cache discounts shared prefixes.",
        "Temperature is a per-feature dial, not a taste.",
      ],
      runBook: [
        "Count a prompt in tokens and assert it fits the window.",
        "Measure a cold versus warm run on a shared prefix.",
        "Set temperature per feature and test both heat levels.",
      ],
      pointers: [
        { label: "OpenAI — models and limits", href: "https://platform.openai.com/docs/models", why: "Window sizes and pricing terms." },
        { label: "OpenAI — rate limits", href: "https://platform.openai.com/docs/guides/rate-limits", why: "Caching budgets and throughput planning." },
      ],
    },
    fieldNotes: [
      { takeaway: "The Polish input tripling in tokens changed the pricing page, not the model.", source: "field note: PM, 2026" },
      { takeaway: "Prefix reuse turned a chat feature from expensive to cheap; the KV cache was the math.", source: "field note: eng, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "OpenAI models + rate-limits docs, 2026-09-23",
      whatChanged: "2026.09.10: T6 authored — 8 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t6-m6",
    trackId: "T6",
    phase: "C",
    title: "Fine-tuning",
    outcome:
      "Use LoRA to adapt a frozen base cheaply, curate sharp data, and steer behavior with preference examples.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: why LoRA beats full fine-tune for most tasks.",
    lessons: [
      {
        id: "t6-m6-l1",
        order: 1,
        title: "LoRA and parameter-efficient tuning",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what the delta holds.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — A full fine-tune wrote seven-gigabyte checkpoints. LoRA delivered the win with small delta matrices and a forty-megabyte diff.",
          },
          {
            kind: "text",
            text: "MECHANISM — Fine-tuning updates weights on new data. Full fine-tune is heavy; LoRA trains small rank-decomposed deltas attached to frozen weights, cheap and swappable per task. The base stays; the task lives in the delta.",
          },
          {
            kind: "example",
            title: "SEE IT — Frozen plus delta",
            body: "Base weights: frozen, 7 GB. LoRA delta at rank 8: 40 MB. Swap the delta and the model becomes another task — one base, many cheap specialists.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — the rank sweep\nfor rank in [2, 8, 32]:\n  metric = finetune_lora(rank=rank)\n  print("rank", rank, "metric", round(metric, 3), "size", delta_mb(rank))',
            caption: "Rank buys quality; the base stays frozen.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — If the base stays frozen and the delta is small, it is LoRA; keep the base and swap the delta per task.",
          },
        ],
      },
      {
        id: "t6-m6-l2",
        order: 2,
        title: "Data curation and instruct versus RLHF-lite",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what example quality buys a fine-tune.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The model learned the output format fast. It learned the domain only as well as the hundred chosen examples were picked.",
          },
          {
            kind: "text",
            text: "MECHANISM — Each example should carry a clear instruction, a good answer, and often a reason; quality beats volume for style. Instruct-tuning teaches format and helpfulness, while RLHF-lite adds a preference step on good-versus-bad pairs. Curate hard, then steer with preference.",
          },
          {
            kind: "example",
            title: "SEE IT — Thin rows vs curated rows",
            body: "A thin row: a prompt and a shrug. A curated row: instruction, model answer, better answer, and the one-line reason. The second set changes behavior; the first only retrains the format.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — the three-check\nfor row in dataset:\n  ok = bool(row.instruction) and bool(row.answer) and bool(row.reason)\n  print(row.id, "curated", ok)\n# drop anything that fails all three on one line',
            caption: "Instruction, answer, reason — the curation gate.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 curation leaders are the fine-tunes that win on thin, sharp data.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t6-m6-p1",
        kind: "mcq",
        prompt: "LoRA trains:",
        options: [
          { text: "Small rank-decomposed deltas on frozen weights", correct: true },
          { text: "The entire base model from scratch", correct: false },
          { text: "A new tokenizer", correct: false },
          { text: "The eval set", correct: false },
        ],
        hints: ["The base stays frozen.", "The diff is small and swappable."],
        explode: "LoRA trains small deltas; the base weights never move.",
        bloom: 1,
      },
      {
        id: "t6-m6-p2",
        kind: "mcq",
        prompt: "Data curation beats volume for fine-tuning because:",
        options: [
          { text: "Style and domain come from example quality", correct: true },
          { text: "More rows always lower loss", correct: false },
          { text: "Highlighters improve the loss", correct: false },
          { text: "The tokenizer grows with rows", correct: false },
        ],
        hints: ["The model copies behavior.", "Thin rows teach format only."],
        explode: "Sharp, reason-backed examples carry the behavior change.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t6-m6-c1",
      title: "m6 gate — fine-tuning",
      items: [
        {
          id: "t6-m6-c1-i1",
          kind: "mcq",
          prompt: "Parameter-efficient tuning (PEFT) means:",
          options: [
            { text: "Training small deltas while the base stays frozen", correct: true },
            { text: "Pruning the eval notebook", correct: false },
            { text: "Training no parameters at all", correct: false },
            { text: "Downloading a base from cache", correct: false },
          ],
          hints: ["Cheap and swappable.", "The base never moves."],
          explode: "PEFT like LoRA adapts via small deltas on frozen weights.",
          bloom: 1,
        },
        {
          id: "t6-m6-c1-i2",
          kind: "mcq",
          prompt: "The curation gate for one example is:",
          options: [
            { text: "Instruction, answer, and a reason", correct: true },
            { text: "Longer token counts", correct: false },
            { text: "The author's seniority", correct: false },
            { text: "A pretty filename", correct: false },
          ],
          hints: ["Three fields.", "Anything less teaches format."],
          explode: "Instruction plus answer plus reason is the curation bar.",
          bloom: 2,
        },
        {
          id: "t6-m6-c1-i3",
          kind: "mcq",
          prompt: "RLHF-lite adds over instruction tuning:",
          options: [
            { text: "Preference steering from good versus bad pairs", correct: true },
            { text: "A longer learning rate", correct: false },
            { text: "A second tokenizer", correct: false },
            { text: "A compiled binary", correct: false },
          ],
          hints: ["Beyond format.", "Which answer is better."],
          explode: "Preference pairs steer the model toward better behavior.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [1123, 1129, 1151, 1153],
      application: {
        brief: [
          "Paste one sentence naming the LORA delta that adapts a frozen base, and the CURATION gate every fine-tune example should pass.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)lora", label: "lora token", points: 1 },
            { re: "(?i)curat", label: "curation token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "fine-tuning", def: "Adapting a pretrained model on new data." },
        { term: "LoRA", def: "Small low-rank deltas on frozen weights." },
        { term: "delta", def: "The tiny weight change that carries a task." },
        { term: "curation", def: "Instruction, answer, and reason per example." },
        { term: "preference tuning", def: "Steering with good-versus-bad pairs." },
      ],
      cheatLines: [
        "Full fine-tune is heavy; LoRA is a delta.",
        "One base, many cheap, swappable specialists.",
        "Curate: instruction, answer, reason.",
        "Instruct teaches format; preference teaches taste.",
      ],
      runBook: [
        "Sweep LoRA ranks and read metric against delta size.",
        "Run the three-check curation gate on a dataset.",
        "Add preference pairs and compare before and after.",
      ],
      pointers: [
        { label: "Cohere — documentation", href: "https://cohere.com/docs", why: "Instruction-data and fine-tune workflow reference." },
        { label: "LangChain — fine-tuning", href: "https://python.langchain.com/", why: "Data prep patterns for tuned models." },
      ],
    },
    fieldNotes: [
      { takeaway: "The forty-megabyte delta shipped to a client; the seven-gigabyte base never left the lab.", source: "field note: applied team, 2026" },
      { takeaway: "The hundred curated rows outperformed the thousand scraped ones; the reason column carried it.", source: "field note: curation, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "Cohere + LangChain docs, 2026-09-23",
      whatChanged: "2026.09.10: T6 authored — 8 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t6-m7",
    trackId: "T6",
    phase: "D",
    title: "Evaluation and failure modes",
    outcome:
      "Detect hallucination and contamination, measure calibration, and gate releases on evals like tests.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: the difference between a hallucination and a leak.",
    lessons: [
      {
        id: "t6-m7-l1",
        order: 1,
        title: "Hallucination and contamination",
        minutes: 6,
        oneLineArtifactPrompt: "One line: why evaluation sets must stay fresh.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — The model cited a paper that did not exist, fluently. Being fluent was exactly the problem.",
          },
          {
            kind: "text",
            text: "MECHANISM — Hallucination is confident wrong content, worst where stakes are high such as code and documents. Contamination is eval questions that leaked into training, so the benchmark scores memory, not skill. Test with fresh sets and keep evaluation time-separated from training data.",
          },
          {
            kind: "example",
            title: "SEE IT — The citation check",
            body: "Exists and matches: real hit. Exists and paraphrased: soft hit. Exists nowhere: fabricated. The third bucket is the hallucination report card.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — the crossed check\nhits = crosscheck(reply, sources)\nprint("verbatim", hits[0], "paraphrase", hits[1], "fabricated", hits[2])\n# fabricated is the number that matters',
            caption: "Three buckets; the third one decides.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — The eval set must be younger than the training cut; contamination is a version problem.",
          },
        ],
      },
      {
        id: "t6-m7-l2",
        order: 2,
        title: "Calibration and eval-driven work",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what calibration compares.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — It said 0.9 confident and was wrong a third of the time. Confidence and correctness had detached.",
          },
          {
            kind: "text",
            text: "MECHANISM — Calibration is the match between stated confidence and real frequency: claimed 0.9 should be right about ninety percent of the time. Measure it with binned accuracy-versus-confidence. Eval-driven means a labeled, versioned eval set steers prompt and fine-tune decisions, with regression runs before every change.",
          },
          {
            kind: "example",
            title: "SEE IT — The bins",
            body: "0.8–1.0 bin: accuracy 0.67, a gap of 0.23 — overconfident. The bin table is the calibration report.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — the bin read\nfor lo, hi, acc in bins(conf, correct):\n  gap = acc - (lo + hi) / 2\n  print(lo, "-", hi, "acc", round(acc, 2), "gap", round(gap, 2))',
            caption: "Confidence versus truth, bucketed.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 teams gate releases on eval regressions; the eval notebook is the decision record.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t6-m7-p1",
        kind: "mcq",
        prompt: "Contamination means:",
        options: [
          { text: "Eval questions leaked into training data", correct: true },
          { text: "The model talks too much", correct: false },
          { text: "Ranks are too high", correct: false },
          { text: "The cache overflowed", correct: false },
        ],
        hints: ["Benchmarks score memory.", "Freshness is the cure."],
        explode: "Contamination lets trained-on answering masquerade as skill.",
        bloom: 1,
      },
      {
        id: "t6-m7-p2",
        kind: "mcq",
        prompt: "Calibration means:",
        options: [
          { text: "Confidence matches how often it is right", correct: true },
          { text: "The loss is low", correct: false },
          { text: "The output is fluent", correct: false },
          { text: "The model is small", correct: false },
        ],
        hints: ["Claimed 0.9, right nine in ten.", "Bins compare the two."],
        explode: "Calibration is claimed confidence matching real frequency.",
        bloom: 1,
      },
    ],
    checkpoint: {
      id: "t6-m7-c1",
      title: "m7 gate — eval and failure modes",
      items: [
        {
          id: "t6-m7-c1-i1",
          kind: "mcq",
          prompt: "The best defense against contamination is:",
          options: [
            { text: "Eval sets younger than the training cut", correct: true },
            { text: "Longer prompts", correct: false },
            { text: "A bigger seed pool", correct: false },
            { text: "More sampling heat", correct: false },
          ],
          hints: ["It is a version problem.", "Fresh sets test skill."],
          explode: "Time-separated, fresh evals keep training from memorizing answers.",
          bloom: 2,
        },
        {
          id: "t6-m7-c1-i2",
          kind: "mcq",
          prompt: "An overconfident model shows up in bins as:",
          options: [
            { text: "Claimed confidence above measured accuracy", correct: true },
            { text: "Equal bins everywhere", correct: false },
            { text: "A negative loss", correct: false },
            { text: "Faster inference", correct: false },
          ],
          hints: ["The table compares claim and truth.", "The gap is the story."],
          explode: "Binned confidence over truth reveals the overconfidence gap.",
          bloom: 2,
        },
        {
          id: "t6-m7-c1-i3",
          kind: "mcq",
          prompt: "Eval-driven work gates:",
          options: [
            { text: "Releases on regression runs", correct: true },
            { text: "The coffee budget", correct: false },
            { text: "The tokenizer version", correct: false },
            { text: "The display theme", correct: false },
          ],
          hints: ["Every change reruns the set.", "No unproven ship."],
          explode: "Versioned evals act like tests gating each release.",
          bloom: 1,
        },
      ],
      passBar: 0.75,
      seedPool: [1163, 1171, 1181, 1187],
      application: {
        brief: [
          "Paste one sentence naming HALLUCINATION as confident fabrication and CALIBRATION as claimed confidence matching measured accuracy.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)hallucin", label: "hallucination token", points: 1 },
            { re: "(?i)calibrat", label: "calibration token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "hallucination", def: "Confident fabricated content, fluent and wrong." },
        { term: "contamination", def: "Eval questions leaked into training data." },
        { term: "calibration", def: "Stated confidence matching measured frequency." },
        { term: "eval set", def: "The labeled, versioned regression run per change." },
        { term: "regression", def: "Rerunning evals to catch a change going backward." },
      ],
      cheatLines: [
        "Hallucination is fluent and fabricated.",
        "Contamination is a freshness problem; keep the set young.",
        "Bins compare claimed confidence to truth.",
        "Evals gate releases the way tests gate code.",
      ],
      runBook: [
        "Cross-check model answers against sources; count the fabricated bucket.",
        "Bucket confidence and print the per-bin gap.",
        "Rerun the eval set before and after a change.",
      ],
      pointers: [
        { label: "OpenAI — evals", href: "https://github.com/openai/evals", why: "A framework for regression eval sets." },
        { label: "Anthropic — evaluating AI agents", href: "https://www.anthropic.com/engineering/evaluating-ai-agents", why: "Eval design for agentic workloads." },
      ],
    },
    fieldNotes: [
      { takeaway: "The fluent non-existent citation was bucketed in one run; the fabricated count went on the wall.", source: "field note: eval, 2026" },
      { takeaway: "The 0.9-beats-trust model was a 0.23 calibration gap; the bins killed the myth.", source: "field note: review, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "OpenAI evals + Anthropic eval guidance, 2026-09-23",
      whatChanged: "2026.09.10: T6 authored — 8 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
  {
    id: "t6-m8",
    trackId: "T6",
    phase: "D",
    title: "Capstone — small fine-tune, evals, deploy sketch",
    outcome:
      "Ship a small fine-tune or custom net with training curves, a defensible eval, and a one-page deploy sketch.",
    estMinutesPerSession: 12,
    sessionsPerWeek: 3,
    oneLineArtifactPrompt: "One line: the three artifacts a DL capstone delivers.",
    lessons: [
      {
        id: "t6-m8-l1",
        order: 1,
        title: "The capstone build",
        minutes: 6,
        oneLineArtifactPrompt: "One line: what joins the loss curve to the verdict.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — A notebook with a great loss curve was sixty percent of the project. The rest was what it is for, how we prove it, and how it ships.",
          },
          {
            kind: "text",
            text: "MECHANISM — Capstone scope: a small fine-tune or custom network on a real task, a defensible eval, and a deploy sketch. The artifact triple: training curves, an eval notebook, and a one-page deploy sketch covering batch or API, latency budget, and monitoring.",
          },
          {
            kind: "example",
            title: "SEE IT — The three artifacts",
            body: "Curves show it trained. The eval shows it works. The sketch shows it can operate. Any one alone is a slide; the triple is a deliverable.",
          },
          {
            kind: "code",
            lang: "python",
            code: '# DO IT — pin, train, print\nimport hashlib\nseed_everything(42)\nprint("seed", 42, "data", hashlib.sha1(open("data.csv","rb").read()).hexdigest()[:6])\nmodel = train(); print("curve", curves(), "metric", round(eval_model(model), 3))',
            caption: "Pinned seed, hashed data, curve and metric in one run.",
          },
          {
            kind: "callout",
            variant: "tip",
            text: "VERIFY — The loss curve is a slide; the eval and the deploy sketch are the deliverable.",
          },
        ],
      },
      {
        id: "t6-m8-l2",
        order: 2,
        title: "From training to the deploy sketch",
        minutes: 5,
        oneLineArtifactPrompt: "One line: what the sketch argues before the code exists.",
        blocks: [
          {
            kind: "callout",
            variant: "note",
            text: "HOOK — Training hummed; the deploy sketch exposed a latency problem the curve never mentioned.",
          },
          {
            kind: "text",
            text: "MECHANISM — The deploy sketch answers batch or online, latency budget, what to monitor, the retrain trigger, and the running cost. The sketch is not the deployment; it is the argument that the model can operate — written before the wiring exists.",
          },
          {
            kind: "example",
            title: "SEE IT — Five fields, one page",
            body: "shape: batch. budget: 200 ms if online. watch: accuracy and drift. retrain: drift past 0.5. cost: rows times unit price. Five lines turn a model into a plan.",
          },
          {
            kind: "code",
            lang: "bash",
            code: '# DO IT — the five-line sketch\ncat > sketch.txt <<EOF\nshape: batch\nbudget: 200 ms\nwatch: accuracy, drift\nretrain: drift > 0.5\ncost: rows x unit\nEOF\ncat sketch.txt',
            caption: "The operability argument, five lines.",
          },
          {
            kind: "callout",
            variant: "currentness",
            text: "VERIFY — 2026 review panels read the eval and the sketch; both are written before the wiring starts.",
          },
        ],
      },
    ],
    practices: [
      {
        id: "t6-m8-p1",
        kind: "mcq",
        prompt: "The capstone artifact triple is:",
        options: [
          { text: "Training curves, eval notebook, deploy sketch", correct: true },
          { text: "Slides, demo, and applause", correct: false },
          { text: "GPU, dataset, and coffee", correct: false },
          { text: "Loss, latency, and lunch", correct: false },
        ],
        hints: ["Trained, proven, operable.", "Each answers one question."],
        explode: "Curves prove training, eval proves worth, the sketch proves operability.",
        bloom: 1,
      },
      {
        id: "t6-m8-p2",
        kind: "mcq",
        prompt: "The deploy sketch is written to:",
        options: [
          { text: "Argue the model can operate before code exists", correct: true },
          { text: "Replace the eval notebook", correct: false },
          { text: "Avoid monitoring entirely", correct: false },
          { text: "Re-run the training", correct: false },
        ],
        hints: ["It is an argument.", "Five fields decide."],
        explode: "The sketch proves operability on paper before any wiring.",
        bloom: 2,
      },
    ],
    checkpoint: {
      id: "t6-m8-c1",
      title: "m8 gate — capstone",
      items: [
        {
          id: "t6-m8-c1-i1",
          kind: "mcq",
          prompt: "The three delivered artifacts are:",
          options: [
            { text: "Curves, eval notebook, deploy sketch", correct: true },
            { text: "The deck and the demo", correct: false },
            { text: "A repo and a persona", correct: false },
            { text: "A blog and a video", correct: false },
          ],
          hints: ["Trained, proven, operable.", "One artifact is a slide."],
          explode: "Curves, eval, and sketch form the deliverable triple.",
          bloom: 1,
        },
        {
          id: "t6-m8-c1-i2",
          kind: "mcq",
          prompt: "The deploy sketch's fields are:",
          options: [
            { text: "Shape, budget, watch, retrain, cost", correct: true },
            { text: "Emoji, font, theme, margin", correct: false },
            { text: "Vendor, license, price, ad", correct: false },
            { text: "Ticker, team, floor, badge", correct: false },
          ],
          hints: ["Five operability questions.", "It must be executable later."],
          explode: "Shape, budget, watch, retrain, and cost make the sketch actionable.",
          bloom: 1,
        },
        {
          id: "t6-m8-c1-i3",
          kind: "mcq",
          prompt: "The eval notebook's job in the capstone is to:",
          options: [
            { text: "Gate the deploy claim with evidence", correct: true },
            { text: "Replace the codebase", correct: false },
            { text: "Play on loop during the demo", correct: false },
            { text: "Store the GPU logs", correct: false },
          ],
          hints: ["The claim needs proof.", "Evals are the decision record."],
          explode: "The eval turns the trained claim into an evidenced one.",
          bloom: 2,
        },
      ],
      passBar: 0.75,
      seedPool: [1193, 1201, 1213, 1217],
      application: {
        brief: [
          "Paste one sentence naming the EVAL artifact that proves the capstone, and the DEPLOY sketch shape your model would use.",
        ],
        verifier: {
          kind: "regexes",
          patterns: [
            { re: "(?i)eval", label: "eval token", points: 1 },
            { re: "(?i)deploy", label: "deploy token", points: 1 },
          ],
        },
      },
    },
    study: {
      keyTerms: [
        { term: "capstone", def: "A small real build: fine-tune or custom net, evals, sketch." },
        { term: "training curve", def: "The train and validation loss record." },
        { term: "eval notebook", def: "The labeled evidence behind the deployed claim." },
        { term: "deploy sketch", def: "Five fields: shape, budget, watch, retrain, cost." },
        { term: "operability", def: "The argument that a model can run and be observed." },
      ],
      cheatLines: [
        "Curves, eval, sketch — the deliverable triple.",
        "A loss curve alone is a slide.",
        "The sketch argues operability before wiring.",
        "Sketch first; the wiring follows the fields.",
      ],
      runBook: [
        "Pin the seed and hash the data before training.",
        "Write the eval notebook with the loss table and operating point.",
        "Write the five-field deploy sketch.",
      ],
      pointers: [
        { label: "Langfuse — observability", href: "https://langfuse.com/", why: "Tracing and monitoring a tuned model in the wild." },
        { label: "MLflow — register and serve", href: "https://mlflow.org/", why: "The register-and-serve rails for the capstone." },
      ],
    },
    fieldNotes: [
      { takeaway: "The review panel read the eval notebook before the demo; the sketch settled the latency question.", source: "field note: capstone panel, 2026" },
      { takeaway: "The sketch-first habit stopped two builds aimed at the wrong serving shape.", source: "field note: DL team, 2026" },
    ],
    updateNote: {
      verifiedAt: VERIFIED,
      against: "Langfuse + MLflow docs, 2026-09-23",
      whatChanged: "2026.09.10: T6 authored — 8 modules (report 04), every lesson a 5-move run with a study card per module.",
    },
  },
];