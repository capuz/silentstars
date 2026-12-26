---
repo: "RegiByte/the-tower"
name: "the-tower"
description: "A local-first HQ for many Claude Code sessions: one live system, disposable renderers. Extensible."
readmeQualityOk: true
url: "https://github.com/RegiByte/the-tower"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [87]
stars: 16
forks: 11
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 12
recentReleases: 0
createdAt: "2026-10-08T16:43:52Z"
lastCommitAt: "2026-12-26T11:59:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 99
undervaluedScore: 56
maintainers: ["RegiByte"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9fa7f2cedecfdc4f4ee33cd5e4fc42f8ff7d5992956f4ddf63e6e7d2a3740d4/RegiByte/the-tower"
discussionCount: 0
---

# The tower

The tower is a local-first platform for working with coding agents across your projects. It runs on your
machine and brings Claude Code, Codex and opencode together in your browser. Each agent is a **worker** with
its own terminal and, by default, its own Git checkout. Conversations, messages and files you keep outlive
any one session.

You and your workers can build on the tower itself. The **Review** button that hires a second worker to
check a diff comes from [an extension](https://github.com/RegiByte/the-tower/blob/HEAD/extensions/reviews/). A worker can write the next one for you,
or build a whole new interface.

## Install

- **Platforms** · macOS, Windows through WSL 2, or Linux (best effort). On WSL, clone under `~` in the Linux
  filesystem, outside `/mnt/c`.
- **Tools** · Node.js 24.12+, Git 2.38+, `curl` and `lsof`.
- **Claude Code 2.1.292+**, signed in. It’s required and runs by default. [Codex and opencode](#runtimes-and-models)
  are optional.

```sh
git clone --single-branch https://github.com/RegiByte/the-tower.git tower
cd tower
npm run setup
```
