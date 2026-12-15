---
repo: "neul-labs/fast-litellm"
name: "fast-litellm"
description: "Rust acceleration for LiteLLM: lock-free connection pooling, rate limiting and token counting built with PyO3."
readmeQualityOk: true
url: "https://github.com/neul-labs/fast-litellm"
homepage: "https://fast-litellm.neullabs.com"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [70, 21]
topics: ["litellm", "python", "rust", "ai-infrastructure", "connection-pool", "drop-in", "llm-gateway", "neul-labs", "performance", "pypi"]
stars: 48
forks: 7
openIssues: 17
closedIssues: 5
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-09-13T21:25:15Z"
lastCommitAt: "2026-12-15T23:35:43Z"
lastReleaseAt: "2026-05-07T10:15:35Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 82
undervaluedScore: 50
maintainers: ["github-actions[bot]", "dipankar", "BlackYuriJDU"]
openGraphImageUrl: "https://opengraph.githubassets.com/37e590fd8b603f8d915fa286702fbf5d97694f6356defb005b27e5d1a3bc6070/neul-labs/fast-litellm"
discussionCount: 3
---

# Fast LiteLLM

**Rust acceleration for [LiteLLM](https://github.com/BerriAI/litellm).** Lock-free connection pooling, rate limiting and token counting built in Rust with PyO3, plus import-time patching of LiteLLM's token counter and router.

**Links:** [Website](https://fast-litellm.neullabs.com) · [Docs](https://docs.neullabs.com/fast-litellm) · [GitHub](https://github.com/neul-labs/fast-litellm)

## Why Fast LiteLLM?

Fast LiteLLM is a drop-in Rust acceleration layer for LiteLLM that provides targeted performance improvements where it matters most:

- **3.2x faster** connection-pool lookups with DashMap lock-free data structures
- **1.6x faster** rate-limit checks with atomic operations
- **1.7x faster** token counting for large texts (100 x 1,000-character batch, direct API)
- **Lock-free concurrent access** using DashMap for thread-safe operations

These figures come from micro-benchmarks against equivalent thread-safe Python implementations (see [Performance Benchmarks](#performance-benchmarks)). Built with PyO3 and Rust, it installs alongside existing LiteLLM code with zero configuration required.
