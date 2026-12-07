---
repo: "ZenoWangzy/zenoforge"
name: "zenoforge"
description: "Self-hosted software factory: coding agents take GitHub issues through triage, implementation, review, CI repair and merge. Source-available (PolyForm Noncommercial)."
readmeQualityOk: true
url: "https://github.com/ZenoWangzy/zenoforge"
language: "Shell"
languages: ["Shell"]
languagePcts: [80]
topics: ["ai-agents", "autonomous-agents", "ci-cd", "claude-code", "code-review", "codex", "coding-agents", "developer-tools", "github-automation", "llm"]
stars: 5
forks: 2
openIssues: 87
closedIssues: 1032
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-10-30T01:34:51Z"
lastCommitAt: "2026-12-07T13:41:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 61
maintainers: ["ZenoWangzy", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d2d14fccca53de1552e286a012d588eac3063252d675888803e700c56cd85fbd/ZenoWangzy/zenoforge"
---

Zenoforge is a self-hosted software factory. The coding-agent CLIs you already have (`codex`, `claude`, `zcode`) take issues in one GitHub repository through triage, implementation, review, CI repair and merge.

It is built to run unattended and heal itself. Today some tickets are still routed to a person, which is a gap to remove.

## Quickstart

```bash
npx zenoforge doctor   # check the host first
npx zenoforge init     # guided setup for one repository
```

Then label an issue `needs-triage` to hand it to the factory. You need Node 20+, `git`, an authenticated `gh`, `jq`, `python3`, `bash` 4+ and one agent CLI; `doctor` checks them all.
