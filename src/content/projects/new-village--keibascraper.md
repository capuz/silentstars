---
repo: "new-village/KeibaScraper"
name: "KeibaScraper"
description: "nkparser is a simple scraping library for netkeiba.com"
readmeQualityOk: true
url: "https://github.com/new-village/KeibaScraper"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["horse-racing", "parser", "python3"]
stars: 24
forks: 4
openIssues: 0
closedIssues: 13
watchers: 1
contributors: 1
recentReleases: 8
createdAt: "2022-07-23T01:01:18Z"
lastCommitAt: "2026-12-18T15:06:01Z"
lastReleaseAt: "2026-12-18T15:08:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 52
maintainers: ["new-village"]
openGraphImageUrl: "https://opengraph.githubassets.com/079bc39ff246a32c403b70f1e7ea675852a66173a502b90b3dc7c68b1e2820b7/new-village/KeibaScraper"
---

# KeibaScraper 4

[日本語](https://github.com/new-village/KeibaScraper/blob/HEAD/README.ja.md) · [Record reference](https://github.com/new-village/KeibaScraper/blob/HEAD/Schema.md) · [Development and releases](https://github.com/new-village/KeibaScraper/blob/HEAD/CONTRIBUTING.md)

KeibaScraper reads race and horse data from [JRA](https://jra.jp/) into typed Python dictionaries. Version 4 requires Python 3.10+ and uses JRA exclusively. Version 4 breaks compatibility with v3. Replace 12-digit race IDs with new 16-digit IDs that include the race date. Use `load("horse", horse_id)` to get both pedigree and history. Support for netkeiba and SQL generation has been removed.

## Installation

```bash
python -m pip install --upgrade "keibascraper>=4,<5"
```

## Find races and fetch results

Use a 16-digit string combining the date (YYYYMMDD), track code, meeting number, meeting day and race number (two digits each). You can use the ID directly without calling `race_list` first. A date returns only the published race IDs for that day across all JRA tracks. No meeting or unpublished entries give `[]`.
