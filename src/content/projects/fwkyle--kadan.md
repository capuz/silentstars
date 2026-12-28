---
repo: "fwkyle/kadan"
name: "kadan"
description: "A fail-closed tmux control plane for shipping real PRs with any AI coding CLI (Claude Code, Codex, OmO, agy). Persistent tech lead per repo, SQLite ledger, cross-model review, zero-dependency core."
readmeQualityOk: true
url: "https://github.com/fwkyle/kadan"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [94]
topics: ["agent-orchestration", "ai-agents", "claude-code", "cli", "code-review", "codex", "coding-agents", "developer-tools", "llm", "multi-agent"]
stars: 5
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-12T02:21:00Z"
lastCommitAt: "2026-12-28T13:32:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 42
maintainers: ["fwkyle"]
openGraphImageUrl: "https://opengraph.githubassets.com/1cdf2191337cc895c15095a5609e940498ae25f9fc0a78b360cac55d3b056f8e/fwkyle/kadan"
---

English | [한국어](https://github.com/fwkyle/kadan/blob/HEAD/README.ko.md)

# kadan

**A fail-closed `tmux` control plane for shipping real PRs with any AI coding CLI.**

Not another agent IDE or high-autonomy vibe-coding factory. Run Claude Code, Codex, OmO, agy, Devin, or any terminal CLI under a persistent tech lead (`kadan super`) per repository—moving project state out of chat windows into an append-only SQLite ledger, pairing workers with an independent reviewer from a different model family, and refusing to guess when something goes wrong.

> **Fastest install:** Give [`docs/ai-install.md`](https://github.com/fwkyle/kadan/blob/main/docs/ai-install.md) ([raw](https://raw.githubusercontent.com/fwkyle/kadan/main/docs/ai-install.md)) to your AI coding agent (`claude`, `codex`, `agy`, `omo`, …) and ask it to install Kadan.

---

## Why Kadan?

Once you run more than one AI coding session on a real codebase, two problems hit fast:
