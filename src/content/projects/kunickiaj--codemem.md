---
repo: "kunickiaj/codemem"
name: "codemem"
description: "A lightweight persistent-memory companion for OpenCode & Claude"
readmeQualityOk: true
url: "https://github.com/kunickiaj/codemem"
homepage: "https://codemem.sh"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["memory", "opencode", "ai", "ai-agents", "ai-memory", "ai-memory-system", "p2p", "claude", "claude-ai", "claude-code"]
stars: 87
forks: 12
openIssues: 7
closedIssues: 22
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-01-13T21:51:11Z"
lastCommitAt: "2026-12-25T03:52:12Z"
lastReleaseAt: "2026-02-14T23:47:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 46
maintainers: ["kunickiaj"]
openGraphImageUrl: "https://opengraph.githubassets.com/1cd72366c9c9d39cb46a98c1c7bc3cbb4cda11a0387422afb72c3bed81a47ce5/kunickiaj/codemem"
---

# codemem

**The code is still there. The reasoning usually isn’t.**

codemem is persistent coding memory across sessions, machines, and teammates for [OpenCode](https://opencode.ai), [Claude Code](https://claude.ai/code), Codex, and the [Pi coding agent](https://github.com/earendil-works/pi). It captures decisions, dead ends, and repository-specific traps, then automatically brings relevant context into later prompts.

- **Automatic context injection** — relevant memories reach the agent without asking it to search; unchanged memories already in OpenCode context are not repeated
- **Optional sync and sharing** — peer-to-peer sync carries selected project memory across machines; share project knowledge with a teammate or Team when it helps
- **Local-first storage** — memories live in SQLite on your machine; observer processing uses your configured model provider and can incur costs or consume plan usage
- **Hybrid retrieval** — FTS5 BM25 lexical search + sqlite-vec semantic search, merged and re-ranked
- **Automatic injection for OpenCode 1 and 2** — the plugin injects context into every prompt, no manual steps; the OpenCode 2 integration is beta
- **Claude Code plugin support** —…
