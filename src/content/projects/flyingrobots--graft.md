---
repo: "flyingrobots/graft"
name: "graft"
description: "Replay-safe structural reads for coding agents"
readmeQualityOk: true
url: "https://github.com/flyingrobots/graft"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 25
forks: 2
openIssues: 199
closedIssues: 61
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-02T04:05:05Z"
lastCommitAt: "2026-12-06T12:13:26Z"
lastReleaseAt: "2026-04-05T13:16:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 84
undervaluedScore: 39
maintainers: ["flyingrobots"]
openGraphImageUrl: "https://opengraph.githubassets.com/a34b817caf4472f9dcc53e3a589c5bfa3042ee8de9c772f97788f175056e6c5d/flyingrobots/graft"
---

# Graft

A context governor for coding agents. Graft enforces read policy so agents consume the smallest structurally correct view of a codebase instead of dumping raw files into their context window.

---

## TL;DR — Up and Running in 30 Seconds

**What it is**: Graft sits between your AI coding agent and the filesystem. Instead of dumping entire files into the context window, it returns the minimum structurally correct view — full content for small files, AST-derived outlines for large ones, hard refusals for secrets and binaries. Tool responses carry receipts so agents know exactly how much context they've consumed.

**Why you want it**: Agents that read files naively fill their context window with lockfiles, minified output, and 2,000-line modules they only needed 10 lines of. Graft fixes that automatically.

```bash
# Install and bootstrap your repo
npx @flyingrobots/graft init --write-claude-hooks --write-codex-mcp

# Start serving (MCP over stdio — point your agent at this)
npx @flyingrobots/graft serve

# Or try a governed read from the CLI right now
npx @flyingrobots/graft read safe src/app.ts
```
