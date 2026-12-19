---
repo: "shllai/hexokit"
name: "hexokit"
description: "A remote, phone-first console for your tmux — agent-agnostic, no database. Spawn and watch coding agents in parallel worktrees, or anything else you run."
readmeQualityOk: true
url: "https://github.com/shllai/hexokit"
homepage: "https://hexokit.com/"
language: "TypeScript"
languages: ["TypeScript", "Go"]
languagePcts: [52, 46]
topics: ["agents", "terminal", "tmux", "fab-kit", "claude-code", "developer-tools", "orchestration", "cli", "mobile", "web-ui"]
stars: 64
forks: 21
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 15
recentReleases: 0
createdAt: "2026-03-02T11:52:31Z"
lastCommitAt: "2026-12-19T16:44:08Z"
lastReleaseAt: "2026-03-20T20:53:43Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 47
maintainers: ["sahil-noon", "sahil87", "ashish-noon"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b28b3920c7a82021d22ce4856a688ef5ed71d3354d47249ed02fcf354ff69f5/shllai/hexokit"
---

# <img src="https://raw.githubusercontent.com/shllai/hexokit/main/assets/logo.svg" alt="HexoKit logo" width="32" height="32"> HexoKit

> Part of [HexoKit](https://hexokit.com) — see all projects there.

**Your tmux, in the browser and on your phone.** HexoKit is a remote console for the machine you actually work on — every tmux session and pane as a live terminal, in a sidebar, from your desk or your couch. It's the modern, terminal-native answer to the old server web-console: nothing to configure, no database, state read straight from tmux.

What makes it so good right now is what tends to run in those panes: **AI coding agents, many at once.** `xk riff` spawns each one in its own [git worktree](https://github.com/shllai/wt), and the dashboard lets you watch the whole fleet. But HexoKit never wraps the agent — a pane is just a pane. It's equally a build, a REPL, an ssh session, `htop`. **The agent is one of the things you run, not the thing HexoKit is.** That's the point: when the agent tooling churns underneath you (and it does, monthly), the terminal layer stays put.

## Install

```sh
curl -fsSL https://shll.ai/install | sh
```
