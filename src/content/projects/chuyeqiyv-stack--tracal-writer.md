---
repo: "chuyeqiyv-stack/Tracal-Writer"
name: "Tracal-Writer"
description: "Built for standalone writing"
originalDescription: "为单机写作打造"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/chuyeqiyv-stack/Tracal-Writer"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-11-01T11:19:56Z"
lastCommitAt: "2026-12-03T02:54:31Z"
lastReleaseAt: "2026-11-16T14:48:46Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 77
undervaluedScore: 35
maintainers: ["chuyeqiyv-stack"]
openGraphImageUrl: "https://opengraph.githubassets.com/285edbe8c6a6edb20e3c1fdb5574fa101c28caabc6e8a7616ccf5225c7d04be4/chuyeqiyv-stack/Tracal-Writer"
---

This update systematically refactors and streamlines the lorebook system, canvas interaction, writing experience, and underlying data pipeline. Detailed changes are below.

## 1. Content and Interaction Improvements

### Lore System

1. Restructured lore responsibilities: categories are used only for classification, and collections group related lore onto the same card. Deleting a collection only removes the grouping. The lore entries and categories themselves are unaffected.
2. Lore, thread cards, and collections in the repository can be opened by double-clicking. Delete and remove actions now distinguish between hierarchy levels.
3. The repository supports multi-selecting cards and dragging them directly onto a category to classify them.

### Outline

Outline nodes can be renamed by double-clicking. Press Enter or click an empty area to lose focus and save changes.
