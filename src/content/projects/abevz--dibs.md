---
repo: "abevz/dibs"
name: "dibs"
description: "Local-first coordination daemon for AI agents working across many projects, repos, and worktrees. Single write authority over SQLite; HTTP+JSON over a Unix socket."
readmeQualityOk: true
url: "https://github.com/abevz/dibs"
language: "Go"
languages: ["Go"]
languagePcts: [97]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-07-05T16:43:36Z"
lastCommitAt: "2026-12-08T13:46:43Z"
lastReleaseAt: "2026-11-27T22:30:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 53
maintainers: ["abevz"]
openGraphImageUrl: "https://opengraph.githubassets.com/75a1c12a15a3e706604b5f7366d95bab709a811890c8a65a9aa79606e3c6d90d/abevz/dibs"
---

# dibs

When two local AI agents pick the same task, both can spend time on it before
either notices. `dibs` gives them a shared ready queue and an atomic claim:
one gets the lease, while the other sees that the work is taken.

Two simulated agents (shell scripts named claude and codex, not real model
sessions) drain one queue with `dibs issue run --require-complete` while
`dibs watch` shows the board. Both try `demo-1` at the same moment and exactly
one gets the lease. The first attempt at `demo-3` fails, so its lease is handed
off and the task returns to the queue. The losing agent prints dibs's own
`lease_held` message. It was recorded with the published `v0.1.0-rc.3`
binaries, a temporary daemon, and temporary state; re-record it with
[`contrib/demo/record.sh`](https://github.com/abevz/dibs/blob/HEAD/contrib/demo/record.sh).

**Your AI agents call dibs on work. Exactly one wins.**

## Start in four commands

From a Git repository not yet registered with dibs on Linux or macOS, install
the versioned release, initialize dibs, create a task, and claim it:
