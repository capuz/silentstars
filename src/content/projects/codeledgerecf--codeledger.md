---
repo: "codeledgerECF/codeledger"
name: "codeledger"
description: "Local-first context control for AI coding agents. Give Claude Code, Codex, Cursor & Copilot the right repo files first."
readmeQualityOk: true
url: "https://github.com/codeledgerECF/codeledger"
homepage: "https://codeledger.dev"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["codeledger", "github-app", "context-check", "agent-governance", "ai-coding-agent", "claude-code", "cli", "code-review", "codex", "coding-agents"]
stars: 8
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-02-17T02:29:48Z"
lastCommitAt: "2026-12-04T20:31:05Z"
lastReleaseAt: "2026-08-14T01:19:39Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 51
maintainers: ["github-actions[bot]", "aseddeek"]
openGraphImageUrl: "https://opengraph.githubassets.com/12c0364f656bba0df056e54e6892cff5dfc81954a34aaecf6f6a7f4eff3716e3/codeledgerECF/codeledger"
discussionCount: 5
---

# CodeLedger

## Quickstart

**Portable 0.10.87** is the latest release. Use it for read-only lookup through the CLI or MCP. It reads committed Git HEAD and cites the revision, file, and line.

Use Node.js 20 or newer, Git on your PATH, and a worktree with a commit.

```sh
npm install --global @codeledger/cli@0.10.87
codeledger --version
cd /path/to/worktree
codeledger activate --task "Where is the HTTP retry delay set?" --query "Retry-After"
```

Replace `Retry-After` with a symbol or phrase from your repo. [Connect your coding agent](https://github.com/codeledgerECF/codeledger/blob/v0.10.87/README.md#connect-your-coding-agent) or [tell us how your first lookup went](https://github.com/codeledgerECF/codeledger/issues/new?template=first-lookup.yml).

## Full-runtime quickstart

Choose **0.10.86** if you use task context bundles, validation, or session evidence. It selects files and excerpts locally and records the repository revision.

Use Node.js 22 or newer, Git on your PATH, and a local worktree with a committed HEAD.
