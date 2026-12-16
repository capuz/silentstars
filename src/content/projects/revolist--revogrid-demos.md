---
repo: "revolist/revogrid-demos"
name: "revogrid-demos"
description: "Public demo repo used on rv-grid.com"
readmeQualityOk: true
url: "https://github.com/revolist/revogrid-demos"
homepage: "http://example.rv-grid.com/"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [51, 33]
topics: ["datagrid", "gantt", "gantt-chart", "kanban", "pivot", "schedule", "angular", "calendar", "excel", "javascript"]
stars: 12
forks: 2
openIssues: 0
closedIssues: 11
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-20T16:00:12Z"
lastCommitAt: "2026-12-16T14:44:38Z"
status: "thriving"
tags: []
healthScore: 99
undervaluedScore: 55
maintainers: ["kumanikint", "revolist", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/363be65ebba3eaa83fe8645a4904194ca6f1839559c167791db63d82ec1304df/revolist/revogrid-demos"
---

# RevoGrid Examples

**Twenty production-style showcases. Four feature repositories. One polished gallery.**

[View gallery](https://example.rv-grid.com/) · [Request trial](https://pro.rv-grid.com/guides/installation-npm-trial/) · [Get Pro Advanced](https://rv-grid.com/pricing/)

## Architecture

`revogrid-demos` is the deployment and discovery layer for RevoGrid examples.
Pivot, Gantt, Kanban, and Scheduler are complete public repositories included as
Git submodules. The parent validates each child `feature.json`, builds every
showcase recursively, and assembles the site deployed to
`example.rv-grid.com`.
