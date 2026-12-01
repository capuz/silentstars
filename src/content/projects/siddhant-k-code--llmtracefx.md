---
repo: "Siddhant-K-code/LLMTraceFX"
name: "LLMTraceFX"
description: "Evidence-first tools to measure, verify, and optimize LLM inference across local GPUs and OpenAI-compatible APIs."
readmeQualityOk: true
url: "https://github.com/Siddhant-K-code/LLMTraceFX"
homepage: "https://siddhantkhare.com/writing?q=Inference+lab"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["modal", "apple-silicon", "benchmarking", "gpu-profiling", "inference-optimization", "llm-inference", "llm-observability", "local-llm", "metal", "mlx"]
stars: 16
forks: 1
openIssues: 10
closedIssues: 9
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2025-07-09T18:36:00Z"
lastCommitAt: "2026-12-01T09:07:14Z"
lastReleaseAt: "2026-11-10T16:48:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 70
maintainers: ["Siddhant-K-code", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/85c8bea72632de6d1be5c5ea05c8c5673b28862ee114d4e8ccd59ea4446bee17/Siddhant-K-code/LLMTraceFX"
---

·
  ·
  ·
  ·
  ·

LLMTraceFX is an evidence-first inference toolkit for local models and
OpenAI-compatible streaming APIs. It collects measurements into one canonical
schema, checks model output with deterministic workloads, and recommends a
configuration only when it satisfies an explicit policy.

Related project: [agent-strace](https://github.com/Siddhant-K-code/agent-trace)
records coding-agent sessions (tool calls and decisions). LLMTraceFX measures
inference requests. The two share no code or dependencies; both can export
OpenTelemetry.

## Demo

The [evidence viewer Space](https://huggingface.co/spaces/siddhant-k-code/llmtracefx-evidence-viewer)
loading one real `collect-api` request to a local llama.cpp server
(Qwen2.5-0.5B-Instruct Q4_K_M, Apple M5 Pro) with its server metrics, then the
exported trace in Perfetto. It is a single request, not a benchmark result.

https://github.com/user-attachments/assets/fb060a1a-79d6-4f66-8d0c-735f92f0e793
