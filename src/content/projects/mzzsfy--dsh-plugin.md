---
repo: "mzzsfy/dsh-plugin"
name: "dsh-plugin"
description: "Maintenance repository for DSH (DeepSeek Harness) plugins. All of the dsh plugins I develop personally are here."
originalDescription: "deepseek harness 插件维护仓库, 个人开发的所有dsh插件都在这"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/mzzsfy/dsh-plugin"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["dsh-plugin", "dsh-plugin-market", "dsh-plugins"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-02T02:54:06Z"
lastCommitAt: "2026-12-01T10:43:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 60
maintainers: ["mzzsfy"]
openGraphImageUrl: "https://opengraph.githubassets.com/e6aec450a9c9433445360b54dde996da9e80a0f89fe6afad7a608bc3d3919dd6/mzzsfy/dsh-plugin"
---

# dsh-plugin

Main monorepo for maintaining DSH (DeepSeek Harness) plugins.

## Repository structure

```
dsh-plugin/
├── packages/         # DSH plugin packages
├── DEVELOPMENT/      # Development conventions (AGENTS.md split by topic)
├── scripts/          # Release, dev-mode linking, CI aggregate tests, compat and echo-upstream stations, perf benchmarks
├── tests/            # Repo-level tests (aggregator, compat judgment, dev-link, publish, echo-upstream, etc.)
├── .github/          # CI workflows (test/compat)
└── docs/             # Local materials (not committed unless noted otherwise)
```

> npm-published packages uniformly use the `@mzzsfy/*` format
