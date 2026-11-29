---
repo: "airalogy/airalogy"
name: "airalogy"
description: "The world's first universal framework for data digitization and automation"
readmeQualityOk: true
url: "https://github.com/airalogy/airalogy"
homepage: "https://airalogy.github.io/airalogy/"
language: "TypeScript"
languages: ["TypeScript", "Python", "Vue"]
languagePcts: [45, 23, 22]
stars: 9
forks: 1
openIssues: 2
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2025-07-03T13:04:58Z"
lastCommitAt: "2026-11-29T12:31:27Z"
lastReleaseAt: "2026-11-29T12:23:44Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 84
maintainers: ["YANG-Zijie", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c9c9ac4fe8a2815d497e07448da75f27183461c6846f8b6cb04ce63cc8681ee/airalogy/airalogy"
---

# Airalogy

[中文说明](https://github.com/airalogy/airalogy/blob/HEAD/README.zh-CN.md)

Airalogy is the monorepo for the Airalogy protocol ecosystem:

- `packages/pypi/airalogy`: Python protocol core, AIMD parsing, validation, models, records, and CLI.
- `packages/pypi/airalogy-engine`: Python protocol execution sandbox package.
- `packages/npm/aira-core`: TypeScript `.aira` archive parser, creator, and validator.
- `packages/npm/aimd-*`: TypeScript AIMD parser, renderer, editor, and recorder packages.
- `packages/npm/airalogy-engine`: Node.js protocol execution sandbox package.
- `packages/runtime/airalogy-engine-image`: sandbox image definition used by engine packages.
- `apps/protocol-demo`: local Airalogy Protocol demo backed by the Node.js engine package.
- `examples/aimd`: standalone AIMD examples for browser preview and recorder demos.
- `examples/protocols`: complete official Airalogy Protocol examples migrated from the former standalone `airalogy/protocols` repository.
- `spec/fixtures`: shared protocol fixtures for cross-implementation compatibility.
