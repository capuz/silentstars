---
repo: "Vaskrokodile/Ult"
name: "Ult"
description: "Bare-metal CUDA megakernel & Pure Rust local LLM engine (710 tok/s LFM3, 90.5 tok/s Qwen4-35B @ 128K, 278.6 tok/s Nanbeige @ 128K on RTX 3060) + local dashboard, Auto-vLLM, /orchestrator & OpenAI /v1 API."
readmeQualityOk: true
url: "https://github.com/Vaskrokodile/Ult"
language: "Python"
languages: ["Python", "Cuda"]
languagePcts: [48, 31]
topics: ["cuda", "llm-inference", "local-llm", "moe", "multi-agent", "openai-compatible", "quantization", "rust", "speculative-decoding", "vllm"]
stars: 21
forks: 3
openIssues: 2
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-12-07T15:06:25Z"
lastCommitAt: "2026-12-25T10:51:56Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 76
undervaluedScore: 36
maintainers: ["Vaskrokodile"]
openGraphImageUrl: "https://opengraph.githubassets.com/93cf07af6caaca88ad34b6615acc59bfbafa413a400176554aa2eae800f1cabf/Vaskrokodile/Ult"
---

---

## Audited Headline Benchmarks

Every number below is **median-timed, non-collapsed (automated Degeneration Gate PASS), and Held-Out Perplexity (PPL) / KL-verified on a single consumer NVIDIA GeForce RTX 3060 (12 GB, `sm_86`)** following our [2026-12-18 Engineering & Honesty Audit](https://github.com/Vaskrokodile/Ult/blob/HEAD/experiments/honest_audit_2026_12_18.md).

> **Important**
>
> **Full Transparency on Retired Claims:** Earlier versions of this README reported inflated numbers from unverified autonomous sprints (including Nanbeige `278.65 tok/s` pure-whitespace collapse, LFM3 `710.0 tok/s` repetition loops & `PPL=80.0` `alien_v8`, Qwen4 `cos=1.0000` misapplied to lossy modes + a `QSA=512` tail-truncation bug, and FlashFactor stale pre-Monarch `122.6M` param counts). All of those bugs have been fixed, all invalid numbers have been removed, and every metric below separates **Exact / High-Fidelity** from **Lossy Speed Modes** and **Real Prefill** from **Synthetic-KV Bandwidth Microbenchmarks**. See [experiments/honest_audit_2026_12_18.md](https://github.com/Vaskrokodile/Ult/blob/HEAD/experiments/honest_audit_2026_12_18.md) for the complete before/after changelog.
