---
repo: "ahtx/kindi"
name: "kindi"
description: "Kindi 1.3 is the world's fastest software inference engine for low-cost GPUs. New: image input, a 4-bit KV cache, an adaptive expert cache and Qwen4-35B-A3B TableFree. Runs Qwen4, Qwen3.6, Qwen3.5, DeepSeek V4.1 Flash, Ternary Bonsai, Inkling 2 Mini, Nemotron 3.5, Llama and Gemma on NVIDIA, AMD and Intel GPUs and CPUs with an OpenAI-compatible API."
readmeQualityOk: true
url: "https://github.com/ahtx/kindi"
homepage: "https://amirhusain.com/software/kindi/"
language: "Python"
languages: ["Python", "Cuda", "C"]
languagePcts: [50, 26, 21]
topics: ["cuda", "kepler", "llm-inference", "local-llm", "openai-compatible", "ternary", "amd", "rocm", "deepseek", "mixture-of-experts"]
stars: 262
forks: 61
openIssues: 18
closedIssues: 51
watchers: 7
contributors: 3
recentReleases: 10
createdAt: "2026-10-20T00:25:56Z"
lastCommitAt: "2026-12-28T18:01:00Z"
lastReleaseAt: "2026-11-25T02:05:13Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 74
undervaluedScore: 32
maintainers: ["ahtx", "atimelessrage", "dareljohnson"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1426323151/ae809468-24cd-4b81-a37f-ee795fe05ff3"
discussionCount: 3
---

# Kindi 1.3.5: the world's fastest software inference engine for low-cost GPUs

Kindi runs language models on the GPU you already have, from a 1 GB Quadro K420 to the RTX 50 series,
Radeon integrated graphics and plain x86-64 CPUs.
It serves an OpenAI-compatible API with tool calls, a thinking mode, a prompt cache and, new in 1.3, image input.
Every comparison in this README uses the same card, model file and context for both engines.

## Quick start

Linux:

```bash
curl -fsSL https://amirhusain.com/kindi/install.sh | bash
```

Windows 10 or 11 (PowerShell; the installer sets up WSL2):

```powershell
irm https://amirhusain.com/kindi/install.ps1 | iex
```

The installer finds your card, picks a model that fits, checks the download, runs `kindi verify` and starts the
server on `http://localhost:8093/v1`. Then:

```bash
curl -s localhost:8093/health       # the model, context and state
```

Point Open WebUI, Jan or a coding agent at `http://localhost:8093/v1` (any API key). See
[First steps after the install](#first-steps-after-the-install).
