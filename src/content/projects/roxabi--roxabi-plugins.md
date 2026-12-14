---
repo: "Roxabi/roxabi-plugins"
name: "roxabi-plugins"
description: "Open-source Claude Code plugins by Roxabi — context engineering tools for teams using Claude Code."
readmeQualityOk: true
url: "https://github.com/Roxabi/roxabi-plugins"
language: "TypeScript"
languages: ["TypeScript", "HTML"]
languagePcts: [65, 21]
topics: ["agents", "agpl", "claude-code", "open-source", "roxabi", "self-hostable", "skills", "typescript"]
stars: 10
forks: 2
openIssues: 20
closedIssues: 476
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-02-28T07:56:51Z"
lastCommitAt: "2026-12-14T09:49:32Z"
lastReleaseAt: "2026-07-20T20:38:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 64
maintainers: ["MickaelV0", "roxabi-ci[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b2b8ecd463260a2620fde2bc057732a983fde395fae3c48dc4cc89f69c6963d/Roxabi/roxabi-plugins"
fundingLinks: ["KO_FI:https://ko-fi.com/0xrabi"]
---

# Roxabi Plugins

Open-source plugins maintained by Roxabi for Claude Code and Oh My Pi (OMP).

## Install

```bash
# Claude Code: issue-triage
claude plugin marketplace add Roxabi/roxabi-plugins
claude plugin install issue-triage

# OMP: choose independent plugins
omp plugin marketplace add Roxabi/roxabi-plugins
omp plugin install issue-triage@roxabi-marketplace
omp plugin install omp-build@roxabi-marketplace
omp plugin install omp-review-loop@roxabi-marketplace
omp plugin install omp-dev-gates@roxabi-marketplace
```

Restart OMP after installing or upgrading a plugin; do not use `/reload-plugins`.

GitHub drafts require semantic confidentiality review; existing-tool scanning is best-effort, not a new automatic publisher gate. See the [issue-triage instructions](https://github.com/Roxabi/roxabi-plugins/blob/HEAD/plugins/issue-triage/skills/issue-triage/SKILL.md#public-safe-publication) and [omp-build instructions](https://github.com/Roxabi/roxabi-plugins/blob/HEAD/plugins/omp-build/skills/feature/SKILL.md#public-safe-publication). No scanner dependency or native adapter is added.
