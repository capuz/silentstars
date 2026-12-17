---
repo: "lorenzolfm/lune"
name: "lune"
description: "A zellij session picker with telescope semantics: type a few characters, press Enter, you're there."
readmeQualityOk: true
url: "https://github.com/lorenzolfm/lune"
homepage: "https://example.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 10
forks: 1
openIssues: 41
closedIssues: 513
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-08-28T21:58:40Z"
lastCommitAt: "2026-12-17T11:05:18Z"
lastReleaseAt: "2026-11-10T00:40:34Z"
status: "thriving"
tags: ["hidden_gem", "under_pressure"]
healthScore: 98
undervaluedScore: 57
maintainers: ["google-labs-stitch[bot]", "lorenzolfm"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce763e57f9360d6bf12413c702cc8d4aacbbf9474619a9e285438c11c96e0ba3/lorenzolfm/lune"
---

# lune

The terminals of a worktree beside a sidebar of every project, on this machine
and on the others you watch, and what the agent in each terminal is doing.

[Website](https://lune.lorenzo.sh)

- A **project** is a folder: the root of a clone that
  [`wt clone`](https://github.com/lorenzolfm/wt) made, which holds each of its
  worktrees, or a plain folder, whose one worktree is the folder itself.
- A **worktree** has a row in the sidebar once you open it. Its **terminals** are
  terminals of `lune-mux`, lune's own multiplexer, each running a shell or an
  agent (Claude Code, pi, Antigravity or Codex); a worktree can also hold diff
  review views.
- **luned**, lune's daemon, keeps the projects, their worktrees and their
  terminals, and watches the agents in them. It outlives `lune`, so the shells
  and agents keep running when you close it.
- luned can watch other machines over ssh, and an iPhone app reaches it over
  Tailscale.
