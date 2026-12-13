---
repo: "Epistates/pmetal"
name: "pmetal"
description: "Apple Silicon ML framework in Rust for LLM, VLM, speech, and image inference, fine-tuning (LoRA/QLoRA/DoRA, GRPO, DPO, distillation), and serving on MLX, Metal, and ANE—with NVFP4/GGUF quantization, SSD MoE/PLE streaming, multi-Mac RDMA clusters, CLI/TUI, Tauri GUI, MCP server, and Python bindings."
readmeQualityOk: true
url: "https://github.com/Epistates/pmetal"
homepage: "https://pmetal.io"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["llm-inference", "llm-training", "metal", "mlx", "ane", "distillation", "apple-silicon", "fine-tuning", "gguf", "inference-server"]
stars: 342
forks: 29
openIssues: 4
closedIssues: 32
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2026-01-12T17:27:23Z"
lastCommitAt: "2026-12-13T18:12:15Z"
lastReleaseAt: "2026-03-14T20:08:04Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 97
undervaluedScore: 36
maintainers: ["nicholasjpaterno"]
openGraphImageUrl: "https://opengraph.githubassets.com/aa34191035fca482950c4215adacd1a60d09c73237ab50cf9cdc5568aa50154f/Epistates/pmetal"
---

# PMetal

**Powdered Metal**: fine-tuning, inference and serving for Apple Silicon, written in Rust.

PMetal trains and runs large language models on the Mac's GPU and Neural Engine, with no Python or CUDA in the loop. One tensor runtime (MLX under it, PMetal's own Metal kernels beside it) sits under a command line, a terminal UI, a desktop app, an MCP server, Python bindings and a Rust SDK.

What sets it apart:

- **One job spec for every surface.** Each command's fields, defaults, ranges and checks are defined once in `pmetal-core`; the CLI, TUI, GUI, MCP server and Python bindings are generated from it, so they cannot drift apart.
- **Fine-tuning with the full LoRA family.** LoRA, QLoRA, DoRA, rsLoRA, LoRA+ and PiSSA/OLoRA/LoftQ initialisation, with one adapter per routed expert on MoE models and QLoRA on NVFP4 checkpoints (the base stays packed). Adapters are written in the PEFT layout and agree with PEFT to 4e-6 in logits both ways.
- **Training adapts the model the server runs.** LoRA attaches to the same module graph inference uses, and the architectures are checked against reference outputs from `transformers`, so what you tune is what you serve.
