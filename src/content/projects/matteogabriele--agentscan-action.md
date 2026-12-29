---
repo: "MatteoGabriele/agentscan-action"
name: "agentscan-action"
description: "GitHub Action that brings AgentScan's automation pattern detection into your CI pipeline."
readmeQualityOk: true
url: "https://github.com/MatteoGabriele/agentscan-action"
homepage: "https://agentscan.tools"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 71
forks: 5
openIssues: 4
closedIssues: 19
watchers: 3
contributors: 7
recentReleases: 0
createdAt: "2026-03-16T09:43:37Z"
lastCommitAt: "2026-12-29T18:01:23Z"
lastReleaseAt: "2026-05-17T19:30:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 25
maintainers: ["MatteoGabriele", "matkoniecz", "gameroman"]
openGraphImageUrl: "https://opengraph.githubassets.com/19f42e5451231717b4a94e0457d1960e6d50c5e2c5df4b8d410ab3e9920f2fb6/MatteoGabriele/agentscan-action"
discussionCount: 1
---

# AgentScan Action

GitHub action that analyzes PR and issue authors' recent activity patterns to [detect automation signals](https://github.com/MatteoGabriele/agentscan#agentscan).

## Setup

Create a workflow file in your repository (e.g., `.github/workflows/agentscan.yml`):

```yaml
name: AgentScan

on:
  pull_request_target:
    types:
      - opened
      - reopened
  issues:
    types:
      - opened

jobs:
  agentscan:
    runs-on: ubuntu-latest
    permissions:
      pull-requests: write
      issues: write
      contents: read
    steps:
      - name: AgentScan
        uses: MatteoGabriele/agentscan-action@7ad606f1e21df2119da8be99b763f282a670a1c5
```

The action will run automatically on new and reopened pull requests, and on newly opened issues, analyzing the author's activity patterns to detect automation signals.
