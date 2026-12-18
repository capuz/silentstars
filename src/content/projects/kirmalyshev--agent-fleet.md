---
repo: "kirmalyshev/agent-fleet"
name: "agent-fleet"
description: "Communication protocol and tooling for AI agent fleets: typed event log, hub, host agent, generated operator UI (Rust)"
readmeQualityOk: true
url: "https://github.com/kirmalyshev/agent-fleet"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 9
forks: 2
openIssues: 171
closedIssues: 314
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-10-15T21:28:18Z"
lastCommitAt: "2026-12-18T09:52:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 93
undervaluedScore: 49
maintainers: ["kirmalyshev"]
openGraphImageUrl: "https://opengraph.githubassets.com/be90a0a5617b88738c8584450b8e6f372bd1ce3193a13c5c86293014d620b552/kirmalyshev/agent-fleet"
fundingLinks: ["GITHUB:https://github.com/kirmalyshev"]
---

# agent-fleet

agent-fleet helps you run several AI coding agents at the same time. The agents (Claude Code,
Codex, OMP, Devin CLI and others) run in [herdr](https://herdr.dev) terminal panes, on one machine or a
few. agent-fleet starts each agent on a GitHub issue in its own worktree, shows what every agent
is doing, gives each task one owner, delivers messages, and finds stuck agents, stray processes
and forgotten worktrees. One Rust binary, no runtime. Linux and macOS.

## Install

You need Rust, [herdr](https://herdr.dev), git, [gh](https://cli.github.com) (signed in) and
lsof. Keep the clone on `main`: `self-update` pulls it later.

```sh
git clone https://github.com/kirmalyshev/agent-fleet
cd agent-fleet
cargo install --locked --path .        # puts agent-fleet in ~/.cargo/bin
agent-fleet init                       # this machine's fleet.toml, brief.md and coordinator.md
```

## Quick start

On one machine, with herdr running:
