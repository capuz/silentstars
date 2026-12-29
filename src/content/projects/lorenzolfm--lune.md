---
repo: "lorenzolfm/lune"
name: "lune"
description: "Keeps worktree terminals, autonomous agents and multi-machine flows alive in one workspace, from issue to landed PR."
readmeQualityOk: true
url: "https://github.com/lorenzolfm/lune"
homepage: "https://lune.lorenzo.sh"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
stars: 13
forks: 1
openIssues: 24
closedIssues: 577
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-08-28T21:58:40Z"
lastCommitAt: "2026-12-29T16:57:47Z"
lastReleaseAt: "2026-11-10T00:40:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 98
undervaluedScore: 54
maintainers: ["google-labs-stitch[bot]", "lorenzolfm"]
openGraphImageUrl: "https://opengraph.githubassets.com/93a8114bc7f18f8cf5020f49b2f4ee1de174adc7bffdcc4d7592c1f2e5a98d1c/lorenzolfm/lune"
---

# lune

The terminals of a worktree beside a sidebar of every project, on this machine
and on the others you watch, and what the agent in each terminal is doing.

[Website](https://lune.lorenzo.sh)

- A **project** is a folder: the root of a clone that
  [`wt clone`](https://github.com/lorenzolfm/wt) or `git clone` made, which holds
  each of its worktrees, or a plain folder, whose one worktree is the folder itself.
- A **worktree** has a row in the sidebar once you open it. Its **terminals** are
  terminals of `lune-mux`, lune's own multiplexer, each running a shell or an
  agent (Claude Code, pi, Antigravity or Codex); a worktree can also hold diff
  review views.
- **luned**, lune's daemon, keeps the projects, their worktrees and their
  terminals, and watches the agents in them. It outlives `lune`, so the shells
  and agents keep running when you close it.
- luned can watch other machines over ssh, and an iPhone app reaches it over
  Tailscale.
