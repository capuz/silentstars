---
repo: "FreshCode-Org/freshdata"
name: "freshdata"
description: "Dry-run data repair plans for Polars and pandas—compiled into native expressions without silent mutations."
readmeQualityOk: true
url: "https://github.com/FreshCode-Org/freshdata"
homepage: "https://freshcode-org.github.io/freshdata/"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["automation", "data-cleaning", "data-preprocessing", "data-quality", "data-science", "machine-learning", "pandas", "python", "polars"]
stars: 6
forks: 18
openIssues: 5
closedIssues: 223
watchers: 0
contributors: 19
recentReleases: 3
createdAt: "2026-06-15T18:41:26Z"
lastCommitAt: "2026-12-09T17:14:58Z"
lastReleaseAt: "2026-12-01T11:28:57Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 83
maintainers: ["JohnnyWilson16", "WilliamK112", "alibro005"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1270472218/9c0fdfa8-47d9-4dd1-a482-0b29c3404ac4"
discussionCount: 1
---

# freshdata

**Dry-run data repair plans for Polars and pandas—compiled into native expressions without silent mutations.**

Most automated data-cleaning libraries fail in production for three reasons:
1. **Silent corruption:** One-call black boxes impute missing target labels or clip primary keys without warning.
2. **Broken lazy execution:** Wrappers claim Polars support but silently convert `LazyFrame` inputs to pandas or call `.unique(maintain_order=True)`, blowing up memory on multi-gigabyte scans.
3. **Zero diffability:** You cannot review or version-control what a heuristic cleaner is about to do before it mutates your data.
