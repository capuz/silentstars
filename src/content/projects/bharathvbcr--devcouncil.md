---
repo: "bharathvbcr/DevCouncil"
name: "DevCouncil"
description: "Code intelligence and deterministic verification for AI coding agents: symbol-level code graph, blast radius, dead-code analysis, and MCP servers for Claude Code, Cursor, and Codex."
readmeQualityOk: true
url: "https://github.com/bharathvbcr/DevCouncil"
homepage: "https://devcouncil.vbcr.dev/"
language: "Rust"
languages: ["Rust"]
languagePcts: [78]
topics: ["ai-agents", "code-verification", "developer-tools", "llm", "claude-code", "code-graph", "code-intelligence", "go", "mcp", "rust"]
stars: 5
forks: 1
openIssues: 7
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2026-04-27T23:51:20Z"
lastCommitAt: "2026-12-15T23:38:31Z"
lastReleaseAt: "2026-09-22T06:23:36Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 77
undervaluedScore: 54
maintainers: ["bharathvbcr", "google-labs-stitch[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1223017375/c3c5a284-3003-48ab-a956-e98247c9317b"
discussionCount: 0
---

# DevMap, by DevCouncil

**Surface partial caller graphs and regression suspects for your coding agent locally.**

DevMap is a local, symbol-level code graph for Claude Code, Cursor, Codex and
other agents. It answers "who calls this?", "what does this change reach?",
"which tests should I run?" and "what is dead?" in under a second, from the
command line or over MCP. No model key, no account, no cloud: the index lives
in a `.devmap/` directory in your repository (add it to `.gitignore`).
In our [multi-repo accuracy benchmark](https://github.com/bharathvbcr/DevCouncil/blob/HEAD/benchmarks/results/accuracy/20261214-multirepo/REPORT.md)
(113 breaking PRs and 55 `git bisect` regressions across `ripgrep`, `zap`, and
`zod`), **blast-radius completeness is refuted** (`devmap impact` 32.7% micro
recall with 87.6% `walk_incomplete`; `devmap blast` 45.4% recall with 100%
`complete: false` vs `rg` 84.9% recall), so treat impact/blast output as a
partial lower bound rather than a complete breakage check. **Regression suspects
passed** against `git blame` recency (`78.2%` vs `40.0%` Hit@1; `85.5%` vs
`81.8%` Hit@5; `0.816` vs `0.566` MRR; `0%` fatal refusal, `85.5%` partial-walk
flags).
