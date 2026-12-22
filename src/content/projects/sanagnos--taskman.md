---
repo: "sanagnos/taskman"
name: "taskman"
description: "One window for all your parallel Claude and Codex work: every ticket's session, issue and PR in one place"
readmeQualityOk: true
url: "https://github.com/sanagnos/taskman"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["claude-code", "codex", "git-worktree", "github", "jira", "linear", "rust", "terminal", "tui"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-11T21:59:15Z"
lastCommitAt: "2026-12-22T12:38:53Z"
lastReleaseAt: "2026-10-18T19:14:09Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 63
maintainers: ["sanagnos", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a8676af345a81b14314187584eec5d278ead9dad0d127b6e3d75b5efa8dcb63/sanagnos/taskman"
fundingLinks: ["GITHUB:https://github.com/sanagnos"]
---

# taskman

**One window for all your parallel Claude and Codex work: every ticket's session, issue and PR in one place.**

https://github.com/user-attachments/assets/7b06da08-d547-4471-bf84-406626724668

taskman is a terminal UI for working on several tickets at once. Each ticket gets the real `claude` CLI (or `codex`) working in its own git worktree, with its Jira, Linear, GitHub or Local files issue and its GitHub PR beside it. The sidebar tells you which session needs you, and project agents coordinate the tickets by messaging their sessions.

## Install

On macOS or Linux, including Windows with WSL:

```bash
curl -fsSL https://raw.githubusercontent.com/sanagnos/taskman/main/scripts/install.sh | bash
```

It installs into `~/.local/bin`, checking every download against the release's checksums and, with `gh` logged in, its signed attestation. With `gh` logged in, taskman keeps itself up to date; without it, it tells you when to run `taskman update`. [Updates](https://github.com/sanagnos/taskman/blob/HEAD/docs/guide.md#updates) has the details and how to turn it off. Or build it with Rust 1.88 or newer:
