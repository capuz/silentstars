---
repo: "SeraphimSerapis/tool-eval-bench"
name: "tool-eval-bench"
description: "Tool-calling quality benchmark for LLM serving stacks. 80+ deterministic scenarios testing multi-turn orchestration, safety boundaries, and structured output. Supports vLLM, SGLang, and llama.cpp."
readmeQualityOk: true
url: "https://github.com/SeraphimSerapis/tool-eval-bench"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 442
forks: 58
openIssues: 0
closedIssues: 82
watchers: 3
contributors: 22
recentReleases: 0
createdAt: "2026-04-17T13:28:19Z"
lastCommitAt: "2026-11-30T14:17:02Z"
lastReleaseAt: "2026-04-24T20:22:49Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 28
maintainers: ["SeraphimSerapis", "dependabot[bot]", "jetnet"]
openGraphImageUrl: "https://opengraph.githubassets.com/da5119a345b83d5b26fa1de65abe68d60dcdce72b18a462cc3aa9c592e474c41/SeraphimSerapis/tool-eval-bench"
---

# tool-eval-bench

`tool-eval-bench` evaluates LLM tool-calling quality against deterministic mock tools. It runs
109 scenarios in total across 16 categories: 69 standard deterministic scenarios in categories A-O
plus 40 Hard Mode scenarios in category P that run on request. Requests target OpenAI-compatible
`/v1/chat/completions` endpoints or the native Gemini and Anthropic Messages APIs. Every scenario
scores pass, partial, or fail with a full conversation trace, and throughput, long-context
retrieval, toolset-scale, accuracy, and decision-model benchmarks run against the same endpoint.

Each scenario observes one assistant conversation with mock tools; it does not evaluate
independent agents, delegation, or inter-agent handoffs. Base localization coverage is
German-focused, with 4 opt-in locales (`de`, `es`, `zh`, `ja`) available on 26 language-neutral
scenarios. Difficulty tiers are author estimates rather than calibrated model rankings.
