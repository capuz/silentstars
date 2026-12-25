---
repo: "porcupine-md/jonggrang"
name: "jonggrang"
description: "AI agents write code fast. Too fast. Jonggrang makes sure they don't make a mess while doing it."
readmeQualityOk: true
url: "https://github.com/porcupine-md/jonggrang"
homepage: "https://jonggrang.dev/deck"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 17
forks: 4
openIssues: 9
closedIssues: 26
watchers: 0
contributors: 6
recentReleases: 1
createdAt: "2026-04-07T01:50:38Z"
lastCommitAt: "2026-12-25T10:58:21Z"
lastReleaseAt: "2026-12-24T03:38:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 59
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/0a28c6ba3ec7ac1ed1efe20b4e2082fee2e48823fce67f32f2a3d03fce9cc31e/porcupine-md/jonggrang"
---

# jonggrang

jonggrang runs a team of coding agents in one git checkout. A lead plans
the work as tasks. Workers claim tasks and edit only the files their task
leases. Hooks enforce the leases, so there are no worktrees and no
per-agent branches.

It is one binary. The terminal workspace, candi, is built in. candi is a
fork of herdr. Source: [github.com/porcupine-md/jonggrang](https://github.com/porcupine-md/jonggrang).

A real session: Claude Code, a lead and one worker, one small task.

## Quickstart

Install on Linux or macOS, no sudo:

```bash
curl -fsSL https://jonggrang.dev/install.sh | sh
```

Or install with Homebrew on macOS or Linux:

```bash
brew install porcupine-md/tap/jonggrang
```

Then set up the machine, start a team in your project and open the workspace:

```bash
jonggrang onboard               # once per machine; the installer offers to run it
cd my-project && jonggrang up   # first run opens a short wizard
jonggrang attach                # the board, the lead and the workers
```
