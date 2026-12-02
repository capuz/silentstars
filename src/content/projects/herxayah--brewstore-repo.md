---
repo: "HerXayah/brewstore-repo"
name: "brewstore-repo"
description: "For now the default brewstore repo."
readmeQualityOk: true
url: "https://github.com/HerXayah/brewstore-repo"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 13
forks: 8
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 10
recentReleases: 3
createdAt: "2026-11-15T16:34:27Z"
lastCommitAt: "2026-12-01T23:58:04Z"
lastReleaseAt: "2026-11-20T10:48:38Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 100
undervaluedScore: 63
maintainers: ["github-actions[bot]", "StrongEnough295", "shodowlo"]
openGraphImageUrl: "https://opengraph.githubassets.com/2d7dc85501b87474e7314c89215d8d23dc2cfaa99a365e2d9ac9590151718e23/HerXayah/brewstore-repo"
---

# brewstore-repo

Catalogue for [brewstore](https://github.com/HerXayah/brewstore).

```text
packages/<name>/manifest.json   one source package per file
catalog.json                    generated client catalogue
scripts/                        generators and maintenance tools
docs/CATALOG.md                 field, template and limit reference
```

Brewstore reads `catalog.json`. It is generated automatically from the source
manifests in `packages/<name>/manifest.json` and contains the resolved release
tag, asset name, download URL, SHA-256 and optional size for every package.
Clients do not call the GitHub API to resolve catalogue releases.

Do not edit or commit `catalog.json` by hand — the workflow regenerates it
automatically after merge.

## Adding a package

Create `packages/<name>/manifest.json` with a normal `packages` array containing
one entry:
