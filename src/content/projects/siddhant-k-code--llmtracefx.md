---
repo: "Siddhant-K-code/LLMTraceFX"
name: "LLMTraceFX"
description: "Evidence-first tools to measure, verify, and optimize LLM inference across local GPUs and OpenAI-compatible APIs."
readmeQualityOk: true
url: "https://github.com/Siddhant-K-code/LLMTraceFX"
homepage: "https://siddhantkhare.com/writing?q=Inference+lab"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["modal", "apple-silicon", "benchmarking", "gpu-profiling", "inference-optimization", "llm-inference", "llm-observability", "local-llm", "metal", "mlx"]
stars: 16
forks: 1
openIssues: 6
closedIssues: 13
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2025-07-09T18:36:00Z"
lastCommitAt: "2026-12-05T19:39:50Z"
lastReleaseAt: "2026-11-10T16:48:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 73
maintainers: ["Siddhant-K-code", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1e620caaa09df5fbaa4d5e51cd02a4febd21be3d2e7367deb2231369ad626839/Siddhant-K-code/LLMTraceFX"
---

·
  ·
  ·
  ·
  ·
  ·

LLMTraceFX is an evidence-first inference toolkit for local models and
OpenAI-compatible streaming APIs. It collects measurements into one canonical
schema, checks model output with deterministic workloads, and recommends a
configuration only when it satisfies an explicit policy.

The main workflow is:

1. **Measure** with a collector or import an existing runtime artifact.
2. **Verify** the response against a pinned workload and retain failed or
   incomplete evidence.
3. **Compare and tune** candidates under one objective and stated constraints.
4. **Optimize** only after the collected evidence supports a recommendation.

Related project: [agent-strace](https://github.com/Siddhant-K-code/agent-trace)
records coding-agent sessions (tool calls and decisions). LLMTraceFX measures
inference requests. The two share no code or dependencies; both can export
OpenTelemetry.
