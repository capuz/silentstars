---
repo: "Xylos-Labs/agent-memory-mini"
name: "agent-memory-mini"
description: "Tiny file-based session memory for coding agents: remember, recall, list, summarise. No server, no API key, no GPU."
readmeQualityOk: true
url: "https://github.com/Xylos-Labs/agent-memory-mini"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["agent-memory", "agents", "cli", "good-first-issue", "help-wanted", "open-source", "python"]
stars: 6
forks: 54
openIssues: 36
closedIssues: 165
watchers: 0
contributors: 42
recentReleases: 10
createdAt: "2026-11-29T11:41:01Z"
lastCommitAt: "2026-12-28T16:16:08Z"
lastReleaseAt: "2026-12-23T01:58:34Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 94
undervaluedScore: 76
maintainers: ["umeshtharukaofficial", "Pybsama", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd7675c49500dbc61adbe7c7690eae37cc8b50cbb25e88e2506b56bfcd002325/Xylos-Labs/agent-memory-mini"
discussionCount: 1
---

# agent-memory-mini

Tiny file-based session memory for coding agents: remember, recall, list, summarise. No server, no API key, no GPU. Embeddings optional and local.

Created by Umesh Tharuka Malaviarachchi at Histic and [Xylos Labs](https://github.com/Xylos-Labs) as an open-source, reproducible project. The store is one JSONL file, one record per line, so you can read it, grep it, and back it up like any other file.

**Benchmark:** LoCoMo retrieval hit@10 **0.8066** at 16.8 ms p50,
ahead of Mem0 (0.7331), Zep Graphiti and Letta (0.6621) in the same
1,536-question test - retrieval only, caveats and full results in
[Benchmarks](#benchmarks). Reproduce it in one line:
`git clone https://github.com/Xylos-Labs/agent-memory-benchmark && cd agent-memory-benchmark && python3 -m venv .venv && .venv/bin/pip install -r requirements.txt && .venv/bin/python benchmark.py`

Zero-friction start: `pip install agent-memory-mini && agent-memory start`
