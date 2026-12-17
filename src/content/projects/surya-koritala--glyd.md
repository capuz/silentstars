---
repo: "surya-koritala/Glyd"
name: "Glyd"
description: "Glyd is a fast inference engine for open LLMs with lossless GPU compression, from a laptop GPU to multi-GPU servers. One program, no Python."
readmeQualityOk: true
url: "https://github.com/surya-koritala/Glyd"
homepage: "https://surya-koritala.github.io/Glyd/guide/"
language: "Rust"
languages: ["Rust"]
languagePcts: [75]
topics: ["compression", "lossless-compression", "rust", "benchmark", "cli", "cuda", "gpu", "kv-cache", "llm", "llm-inference"]
stars: 184
forks: 2
openIssues: 134
closedIssues: 236
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-19T03:34:15Z"
lastCommitAt: "2026-12-17T10:21:06Z"
lastReleaseAt: "2026-09-21T01:54:56Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "funded", "release_machine", "under_pressure"]
healthScore: 93
undervaluedScore: 32
maintainers: ["surya-koritala"]
openGraphImageUrl: "https://opengraph.githubassets.com/fef08ac4740e6dd7b272f5ae948e6272ca883f33a39ec818020f192809447641/surya-koritala/Glyd"
fundingLinks: ["GITHUB:https://github.com/surya-koritala"]
discussionCount: 0
---

Glyd is an open-source inference engine for large language models, written in Rust with its own CUDA kernels. It
compresses a model's weights, losslessly or at a lossy level you choose, plans the model to the GPUs, RAM
and disk you have, and serves it with OpenAI-, Anthropic- and Ollama-compatible APIs. One program, no Python.

## Get started

Linux (x86_64 or aarch64) with an NVIDIA GPU and its driver:

```bash
curl -LsSf https://getglyd.com/install.sh | sh
```

Windows x86_64 (preview), in PowerShell:

```powershell
irm https://getglyd.com/install.ps1 | iex
```

Then:

```bash
glyd fit granite4.2:3b      # the plan for this machine: level, context, where each part lives
glyd run granite4.2:3b      # chat in the terminal and at http://localhost:8000
glyd serve granite4.2:3b    # the API for your tools; glyd connect says how to point them at it
```
