---
repo: "cloudrift-ai/emmy"
name: "emmy"
description: "Optimized GPU compiler for LLM inference. Choose from a list of optimized recipes or optimize your own model via kernel fusion, autotuning, and advanced scheduling. Run benchmarks across different GPU types and configurations, track results and share experiments with the community."
readmeQualityOk: true
url: "https://github.com/cloudrift-ai/emmy"
homepage: "https://labs.cloudrift.ai/emmy"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [71, 22]
topics: ["compilers", "gpu-computing", "inference", "llm-inference", "llmops"]
stars: 135
forks: 23
openIssues: 14
closedIssues: 3
watchers: 0
contributors: 13
recentReleases: 0
createdAt: "2025-08-02T04:46:17Z"
lastCommitAt: "2026-12-27T17:25:17Z"
lastReleaseAt: "2026-09-17T14:45:32Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 83
undervaluedScore: 40
maintainers: ["Slonegg", "6erun"]
openGraphImageUrl: "https://opengraph.githubassets.com/2eae40f2543b5abb7057a30bfa79fc8be92a64f5fe711bf604b41e0972ad8401/cloudrift-ai/emmy"
---

**Compile → Benchmark → Deploy.** Emmy compiles PyTorch models into CUDA kernels, benchmarks LLM inference, and
deploys models on local or cloud GPUs with vLLM and SGLang.

[Compile](#compile) · [Tune](#tune) · [Deploy](#deploy) · [Benchmark](#benchmark) · [Serve](#serve) · [Recipes](#recipes)

See Emmy in action: [Outperforming vLLM on Gemma4-12B](https://riftstack.ai/research/optimizing-gemma-4-12b-rtx).

## Install

Requires Python 3.12 or newer.

```bash
pip install emmy-ml
emmy --version
```

The package includes ready-to-use recipes. Remote deployment and benchmarking do not require a local GPU or CUDA
installation. For gated Hugging Face models, accept the model's license and set `HF_TOKEN`.

## Compile

Compile a PyTorch operation, compare its speed with PyTorch, or inspect the generated CUDA:

```bash
pip install "emmy-ml[compile]"

# Compile an operation
emmy compile -c "nn.RMSNorm(2048)(torch.randn(1,32,2048))"

# Benchmark against eager PyTorch and torch.compile
emmy run --bench -c "nn.Softmax(dim=-1)(torch.randn(1,28,2048,2048))"

# Inspect the generated PTX
emmy compile -c "nn.RMSNorm(2048)(torch.randn(1,32,2048))" --ir ptx
```
