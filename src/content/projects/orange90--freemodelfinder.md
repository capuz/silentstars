---
repo: "orange90/FreeModelFinder"
name: "FreeModelFinder"
description: "find free model from network and make it a router"
originalDescription: "find free model from network and make it a router"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/orange90/FreeModelFinder"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [83]
stars: 12
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-21T03:26:53Z"
lastCommitAt: "2026-12-14T10:00:16Z"
lastReleaseAt: "2026-08-13T06:52:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 41
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/5d5db2b90679add415ce2ad22495df682b3111ac6be85580f94d99d000d96618/orange90/FreeModelFinder"
---

· <a href="https://github.com/orange90/FreeModelFinder/releases/latest">Download for macOS</a>
    · <a href="#60-秒开始">Get started in 60 seconds</a>
    · <a href="#兼容-api">Compatible API</a>
    · <a href="docs/SERVER_MODE.md">Server deployment</a>

> FreeModelFinder aggregates currently available free text models from third-party platforms. It does not apply for API keys on your behalf, and it cannot guarantee that third-party free policies, quotas, or availability will stay the same over time.

## Why it's needed

- **Free models are scattered across different platforms**: catalogs, pricing rules, and account eligibility change often, so confirming them manually is costly. FreeModelFinder syncs the catalogs in one place and shows the free-tier rules and failure sources.
- **A free quota runs out quickly**: after you use the model `auto`, the router selects a model according to policy. When rate-limited, it records the cooldown time and tries the next available source.
- **Every client needs separate configuration**: Provider keys only need to be configured once on the local machine, and the Web UI, CLI, and compatible-API clients can all share the same entry point.
