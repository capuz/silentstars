---
repo: "opencue/gitguardex"
name: "gitguardex"
description: "Run Codex and Claude in parallel. Each agent gets its own Git worktree. One task → one worktree → one PR. npm install -g gitguardex"
readmeQualityOk: true
url: "https://github.com/opencue/gitguardex"
homepage: "https://gitguardex.com/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [76]
topics: ["agent-orchestration", "caveman", "claude", "codex", "git-worktree", "multi-agent", "openspec", "parallel-agents", "parallel-programming", "cli"]
stars: 28
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-09T21:38:05Z"
lastCommitAt: "2026-12-14T09:05:27Z"
lastReleaseAt: "2026-04-21T15:04:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 46
maintainers: ["NagyVikt", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d2fe0c08152702f68e9b270b18a6e46daf4a45080395769e0b82f165513e183/opencue/gitguardex"
---

# GitGuardex

**Run Codex, Claude, and humans in parallel on one repo without overwriting each other's work.** Claim files before editing in isolated worktrees, then see what was checked before merging. One task → one worktree → one PR.

[License](https://github.com/opencue/gitguardex/blob/HEAD/LICENSE)

[Install](#install) · [Use it](#use-it) · [AI code review](#code-assist-review-gate) · [Impact Assist](#impact-assist) · [How it compares](#how-it-compares)

## Install

You need Node.js 18+, Git, and the GitHub CLI logged in (`gh auth login`). Linux and macOS work; on Windows, use WSL.

```sh
npm install -g gitguardex
cd your-repo && gx setup
```

Already using the scoped package? Run `npm uninstall -g @imdeadpool/guardex`
before installing `gitguardex` to avoid a conflict with the existing `gx` command.

`gx setup` runs once per repo. It adds the hooks and the agent rules (`AGENTS.md` / `CLAUDE.md`) that Codex and Claude Code follow.

For the CLI overview, run `gx --help`. For the options for a specific workflow,
run `gx branch start --help` or `gx ship --help`.
