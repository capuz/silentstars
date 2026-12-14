---
repo: "HT0710/claudzilla"
name: "claudzilla"
description: "Claude Code, tamed: terse answers, small diffs, verified work, guarded git."
readmeQualityOk: true
url: "https://github.com/HT0710/claudzilla"
homepage: "https://github.com/HT0710/claudzilla/releases/latest"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [74]
topics: ["ai-coding", "claude", "claude-code", "dotfiles", "statusline", "agent-skills", "anthropic", "claude-code-hooks", "claude-code-plugin", "developer-tools"]
stars: 6
forks: 2
openIssues: 2
closedIssues: 7
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-09-21T10:14:44Z"
lastCommitAt: "2026-12-10T12:18:48Z"
lastReleaseAt: "2026-10-17T08:10:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 68
maintainers: ["HT0710", "KasaiHarcore"]
openGraphImageUrl: "https://opengraph.githubassets.com/d83ac35674d218a16da6308b5fb10504abcec4b2eac60d53937c9cadb3478c9e/HT0710/claudzilla"
---

# claudzilla

**Claude Code, tamed: terse answers, small diffs, verified work, guarded git.**

One command turns a stock `~/.claude` into a careful senior dev's setup. Every part also has a name and a story: meet them in *Worlds* (alt+w).

## Install

```bash
curl -fsSL https://raw.githubusercontent.com/HT0710/claudzilla/main/install.sh | bash
```

**Requires:** `git`, `curl`, `tar`, `perl` and [Claude Code](https://claude.com/claude-code). Missing `node` or [`rtk`](https://github.com/rtk-ai/rtk) is installed to `~/.local` without sudo; keep `~/.local/bin` on your `PATH`. Native Windows is not supported; use WSL.

### Pick parts

On a fresh install it asks **Full (recommended)** or **Custom**; re-runs keep your saved choice. Full installs every part; Custom lets you untick parts. Run by Claude (no terminal), it stops and prints the questions for Claude to ask you. A fresh `--add hud` installs only `hud` plus `primer`, the updater and guide (no rules, no core settings).
