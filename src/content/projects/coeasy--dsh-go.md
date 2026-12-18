---
repo: "coeasy/dsh-go"
name: "dsh-go"
description: "DeepSeek Harness Plugin Marketplace Navigation Site"
originalDescription: "DeepSeek Harness 插件市场导航站"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/coeasy/dsh-go"
homepage: "https://coeasy.github.io/dsh-go/"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [69, 22]
topics: ["dsh-plugin", "dsh-plugin-market", "dsh-plugin-theme", "dsh-plugins"]
stars: 31
forks: 1
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-23T05:18:34Z"
lastCommitAt: "2026-12-18T05:43:02Z"
lastReleaseAt: "2026-09-05T01:09:20Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 38
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f6987f150c41a3843ff3830f5922ba9f5192e9783f2b472735693a5259de35a0/coeasy/dsh-go"
---

# DSH Go

DSH Go is a **native package manager + Registry/Distribution infrastructure + Marketplace** for the DeepSeek Harness ecosystem. The current architecture treats Package Protocol V2, Manifest V2, Registry V4, Resolver V2, Runtime State V4, and API V2 as the sole authorities, and does not keep a legacy compatibility layer.

API authoritative entry point: https://dsh-go.pages.dev/

> Core boundary: Marketplace/Edge is only responsible for discovery, query, resolution, and generating installation plans. **Local Runtime is the only component authorized to perform installation, updates, rollback, state writes, and activation.** Remote pages/APIs cannot modify the user's machine and will not automatically restart the client.
