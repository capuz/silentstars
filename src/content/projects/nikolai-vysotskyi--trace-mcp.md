---
repo: "nikolai-vysotskyi/trace-mcp"
name: "trace-mcp"
description: "Framework-aware code intelligence MCP server — 91 framework integrations, 81 languages, 72.7% fewer input tokens to review a pull request, comprehension at parity"
readmeQualityOk: true
url: "https://github.com/nikolai-vysotskyi/trace-mcp"
homepage: "https://trace-mcp.com"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [69, 27]
topics: ["ai-agents", "claude-code", "code-intelligence", "developer-tools", "mcp", "mcp-server", "claude", "claude-ai", "claude-code-plugin", "claude-code-skill"]
stars: 211
forks: 3
openIssues: 0
closedIssues: 83
watchers: 2
contributors: 8
recentReleases: 0
createdAt: "2026-04-03T09:54:03Z"
lastCommitAt: "2026-12-25T10:53:19Z"
lastReleaseAt: "2026-04-05T01:03:05Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 100
undervaluedScore: 35
maintainers: ["nikolai-vysotskyi"]
openGraphImageUrl: "https://opengraph.githubassets.com/e0a7a112c399bbf194b6346924f5ce0b61cc25dcd117d0670d1ebe16cfbf907e/nikolai-vysotskyi/trace-mcp"
fundingLinks: ["KO_FI:https://ko-fi.com/vysotskyi"]
---

```bash
npm install -g trace-mcp   # MCP server, no app
trace init                 # wire it into your agent, once per machine
trace add                  # index the repo you are in
```

**86.9% fewer input tokens** to review a pull request — median over 60 merged PRs in six repos that are not ours, 13,595 → 1,732 per pull request. [Method and reproduction →](https://trace-mcp.com/pr-context-benchmark.html)

Cheaper is not the same as better, so the same 60 pull requests were reviewed twice and scored blind. The trace-mcp arm **understood the change in 67%** of them against **65%** for naive file loading, at **0.80** false positives per PR against **0.58**. [Quality half of the benchmark →](https://trace-mcp.com/perf/prereg-pr-quality/)

---

## Benchmarks — total tokens per task

Two tasks — greenfield Nokia 3310 and an existing Laravel repo ("Scenario C") — with paired `WITHOUT trace-mcp` baselines, one model and one harness per arm. Figures are **total tokens** (input + cache + output + reasoning) as the provider reported them; the full method, per-run tables, samples and caveats are on the [benchmarks page](https://trace-mcp.com/benchmarks.html).
