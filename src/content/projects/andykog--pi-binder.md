---
repo: "andykog/pi-binder"
name: "pi-binder"
description: "Pi extension that keeps the engineering story of agent work (plan, findings, checks, decisions) in one binder per session, with a TUI viewer."
readmeQualityOk: true
url: "https://github.com/andykog/pi-binder"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 62
forks: 20
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 8
createdAt: "2026-12-17T13:57:00Z"
lastCommitAt: "2026-12-22T08:56:15Z"
lastReleaseAt: "2026-12-21T14:24:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 38
maintainers: ["andykog", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5076bc875ab2da7479d2d12d05e9dd27aac9cc1387b4128a059fce9cdcf00d5e/andykog/pi-binder"
---

# pi-binder

A [Pi](https://pi.dev) extension that gives each agent session a **binder**: one place where the plan, review findings, checks, decisions and evidence of the work are kept.

It does two things:

- **Shared memory for the agent.** The plan, its steps, open findings and decisions live outside the context window. They survive compaction and resume, and subagents can read and write the same binder as their parent.
- **An audit trail you can read.** Open `/binder` to see what was done, what reviewers found and how it was fixed, which checks passed, which decisions were made, and the evidence (logs, screenshots, videos) attached to each item.

## Why

In a long session, the work gets lost in the chat: a plan, then follow-ups, rounds of review, fixes, checks that pass or fail, decisions made along the way. Plans end up as stray files in different worktrees, and review findings scroll out of view.

The binder keeps all of it in one structured place per session, outside the repo and the context window, so you and the agent (and its subagents) read the same up-to-date picture.

## Install

```
pi install npm:pi-binder
```
