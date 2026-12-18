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
stars: 29
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-09T21:38:05Z"
lastCommitAt: "2026-12-18T09:04:36Z"
lastReleaseAt: "2026-04-21T15:04:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 46
maintainers: ["NagyVikt", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9319c7e7928864bfab3015e0d22d5458d97b45157413bfb3d1cf10529f0c4d9f/opencue/gitguardex"
---

# GitGuardex

**Run Codex, Claude and humans in parallel on one repo without overwriting each other's work.**
One task → one worktree → one reviewed PR.

[License](https://github.com/opencue/gitguardex/blob/HEAD/LICENSE)

## Install

Needs Node.js 18+, Git and a logged-in GitHub CLI (`gh auth login`). Linux/macOS; WSL on Windows.

```sh
npm install -g gitguardex
cd your-repo && gx setup
```

`gx setup` adds the hooks and agent rules (`AGENTS.md` / `CLAUDE.md`). Coming from
`@imdeadpool/guardex`? Uninstall that first.

## Use it

**With agents:** just give Codex or Claude Code a task. Each one opens its own worktree,
claims its files, and ships a PR. None of them touches `main`.

**By hand:**

```sh
gx branch start "Add checkout validation" "me"   # branch + worktree; cd into the printed path
gx locks claim --branch "$(git branch --show-current)" src/checkout.ts   # claim the files you will edit
gx ship                                          # commit, PR, AI review, merge, clean up
```

`gx ship` merges only after a clean review and green checks. No review CLI? `gx ship --no-gate-review`.
