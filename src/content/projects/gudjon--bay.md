---
repo: "gudjon/bay"
name: "bay"
description: "Many agents. Git. No merge mess. Each agent submits once and moves on; bay merges what your policy clears on the latest main. Free, MIT, no server."
readmeQualityOk: true
url: "https://github.com/gudjon/bay"
homepage: "https://getbay.io"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["agentic-coding", "ai-agents", "claude-code", "cli", "coding-agents", "developer-tools", "git", "merge-queue", "monorepo", "rust"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-18T19:47:52Z"
lastCommitAt: "2026-12-23T10:10:18Z"
lastReleaseAt: "2026-10-20T17:00:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 64
maintainers: ["gudjon"]
openGraphImageUrl: "https://opengraph.githubassets.com/0cff73fa62c97d01110919b303d3476f619cc088307f1baf6a2470b44c9335b2/gudjon/bay"
---

Your agents submit once. bay checks the exact result and merges what your policy clears.

bay is one command that merges the work of many coding agents into one Git main.
It is for teams that run many coding agents in one repository.
An agent opens a change, edits it in a view, and submits it once.
bay combines the change with the newest main, checks that exact result, and merges what your policy clears.
Your repository stays an ordinary Git repository, on the host you already have.

```sh
bay start "fix the login page" --paths src/api   # open a change: a view with only these paths
# ... the agent edits files in the view ...
bay merge                                         # submit once and return; a runner checks and merges
bay status                                        # what each change is doing, and why it waits
bay undo <change>                                 # take one merge back out, as a new checked change
```

bay is free and MIT-licensed. It is 0.x, so a minor release can still change a command or a format.

## Quick start

**1. Install bay.** On macOS and Linux, ARM and Intel. On Windows, follow [Windows](#windows) for
this step.
