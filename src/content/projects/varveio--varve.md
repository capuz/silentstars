---
repo: "varveio/varve"
name: "varve"
description: "Storage inventory and metadata record for S3, GCS, Azure, and filesystems. Read-only, one Go binary."
readmeQualityOk: true
url: "https://github.com/varveio/varve"
homepage: "https://varve.io"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [75, 22]
topics: ["aws", "cli", "cloud-cost", "data-engineering", "disk-usage", "du", "filesystem", "finops", "gcs", "object-storage"]
stars: 6
forks: 0
openIssues: 17
closedIssues: 9
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-12-04T22:05:30Z"
lastCommitAt: "2026-12-13T19:20:43Z"
lastReleaseAt: "2026-12-10T10:35:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 87
undervaluedScore: 52
maintainers: ["sagiba"]
openGraphImageUrl: "https://opengraph.githubassets.com/03a89f0688b0bad4ef9d740a232be8e9ce018418b7695d04ee587ef546950450/varveio/varve"
---

# Varve

**Storage inventory and metadata record for S3, GCS, Azure, and filesystems. Read-only, one Go binary.**

Varve can read a folder or bucket prefix live, or save a listing as an inventory
(sorted Parquet files on your machine) so repeat queries run offline. You can see
folder sizes, estimated monthly storage cost per bucket prefix, and totals grouped
by any `key=value` tags you set (`owner`, `team`, `project`, `retention`, `kind`).
Attach free-text descriptions and inheritable tags to any path to record what it is
for and who owns it; they live in a separate local SQLite record and survive
re-listing. See everything untagged in its own row, or run `varve summary` to
collapse tens of thousands of repetitive file names into readable templates. Varve
never modifies your buckets or files, and never reads file contents.

*After one `inventory create`, `varve du 1000genomes:` draws the 697 TiB bucket
offline with monthly cost estimates and registered paths.*

## Install

```bash
brew install varveio/tap/varve
```
