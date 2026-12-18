---
repo: "mfh7/anjir"
name: "anjir"
description: "Orchestrator that runs coding agents in herdr panes for any git repository"
readmeQualityOk: true
url: "https://github.com/mfh7/anjir"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["coding-agents", "go", "herdr", "orchestrator"]
stars: 7
forks: 0
openIssues: 34
closedIssues: 21
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-11-14T05:24:27Z"
lastCommitAt: "2026-12-18T09:51:51Z"
lastReleaseAt: "2026-12-07T10:29:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 77
undervaluedScore: 48
maintainers: ["mfh7"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c6872272c7143debc6bceed78b1896cd117957796f244e0cd3355f9ad8c967b/mfh7/anjir"
---

```text
 █████╗                ██╗ ██╗ ██████╗  ██╗
██╔══██╗               ╚═╝ ╚═╝ ██╔══██╗ ██║
███████║ ██████╗       ██╗ ██╗ ██████╔╝ ██║     ∩＿∩
██╔══██║ ██╔══██╗      ██║ ██║ ██╔══██╗ ╚═╝    ( ･ω･) ♡
██║  ██║ ██║  ██║ ██   ██║ ██║ ██║  ██║ ██╗    /　 づ
╚═╝  ╚═╝ ╚═╝  ╚═╝ ╚█████╔╝ ╚═╝ ╚═╝  ╚═╝ ╚═╝
                   ╚════╝
Autonomous Nerd Justifying Independent Reasoning
```

# anjir2

anjir2 runs coding agents (Claude Code, pi, opencode, codex, omp) in herdr panes, for any git repository.

You give it a task in plain words. anjir2 makes a git worktree and branch for the task, starts an agent in a herdr
pane to do the work, and runs your project's test command. A task that needs more care also gets a review by an agent
on a different model. When the tests pass and the review, if any, agrees, the task lands on your base branch as one
squash commit, or waits uncommitted for you in apply mode ([Land modes](https://github.com/mfh7/anjir/blob/HEAD/docs/usage.md#land-modes)); a failed review or
landing stops the task instead. A watchdog looks after
the panes, a board shows every task, and a ledger in the repository's `.anjir2/` folder records what happened.
