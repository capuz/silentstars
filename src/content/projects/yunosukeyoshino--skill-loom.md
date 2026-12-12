---
repo: "YunosukeYoshino/skill-loom"
name: "skill-loom"
description: "A local-first Catalog and Projection manager for Agent Skills"
readmeQualityOk: true
url: "https://github.com/YunosukeYoshino/skill-loom"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [84]
stars: 9
forks: 0
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-08-11T17:05:38Z"
lastCommitAt: "2026-12-12T21:31:04Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 51
maintainers: ["YunosukeYoshino", "devin-ai-integration[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/de5e881348cd33da071e4b6d2293cc2274072d0f550e01e632e0bba5f64d5c9f/YunosukeYoshino/skill-loom"
---

# Skill Loom

Skill Loom is a local-first control plane for Agent Skills. It resolves a versioned Catalog of Custom, External, Vendor, and Draft Skills into a deliberate local Projection that coding agents can see.

## Quick examples

Select a Catalog explicitly, then inspect its Inventory and Projections:

```bash
./skill-loom --catalog-dir /path/to/catalog status
./skill-loom --catalog-dir /path/to/catalog list
./skill-loom --catalog-dir /path/to/catalog ui
```

Preview an External Skill source, change Projection state, or export a Deck as an agent plugin:

```bash
./skill-loom --catalog-dir /path/to/catalog external preview owner/repo
./skill-loom --catalog-dir /path/to/catalog skill active my-skill --yes
./skill-loom --catalog-dir /path/to/catalog plugin export my-deck --out dist/my-deck
```

State-changing commands print their targets and require confirmation. Use `--yes` only after reviewing the selected Catalog and target names.
