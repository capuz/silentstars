---
repo: "jmylchreest/aide"
name: "aide"
description: "Multi-agent orchestration, persistent memory, and intelligent workflows for AI coding assistants. Supports Claude Code, OpenCode and Codex."
readmeQualityOk: true
url: "https://github.com/jmylchreest/aide"
homepage: "https://jmylchreest.github.io/aide/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [56, 37]
topics: ["ai", "ai-agents", "ai-coding", "claude-code", "cli", "code-assistant", "code-indexing", "developer-tools", "mcp", "memory"]
stars: 19
forks: 5
openIssues: 1
closedIssues: 8
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-02-03T20:01:19Z"
lastCommitAt: "2026-12-14T09:50:11Z"
lastReleaseAt: "2026-02-08T15:48:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 63
maintainers: ["jmylchreest", "Sheardo", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/417a2dffae1338bd033a94582c5aa2a4eba30ca02ec2445c6bfa42bd6b5bcef2/jmylchreest/aide"
---

# AIDE - AI Development Environment

Persistent memory, code intelligence, and multi-agent orchestration for AI coding assistants. Works with **Claude Code**, **OpenCode**, and **Codex CLI**.

**Prerequisite:** [Bun](https://bun.sh/) — the only runtime dependency. The Go binary downloads automatically.

## Install

**Claude Code:**

```bash
claude plugin marketplace add jmylchreest/aide
claude plugin install aide@aide
```

**OpenCode:**

```bash
bunx @jmylchreest/aide-plugin@latest install
```

**Codex CLI:**

```bash
codex plugin marketplace add jmylchreest/aide
codex plugin add aide@aide
bunx @jmylchreest/aide-plugin@latest install --platform codex   # hooks only — Codex has no plugin hook support
```

The Codex plugin provides the MCP server and skills (invoke with `$<name>` or `/skills`); the install step adds lifecycle hooks. On older Codex versions without plugin support, the install step alone configures everything.

The Go binary ships as a per-platform npm package, so it lands on disk with the install (older setups fall back to downloading it on first run). Skills become available immediately.
