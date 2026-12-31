---
repo: "varveio/varve"
name: "varve"
description: "Storage inventory and metadata record for S3, GCS, Azure, and filesystems. Read-only, one Go binary."
readmeQualityOk: true
url: "https://github.com/varveio/varve"
homepage: "https://varve.io"
language: "Go"
languages: ["Go"]
languagePcts: [80]
topics: ["aws", "cli", "cloud-cost", "data-engineering", "disk-usage", "du", "filesystem", "finops", "gcs", "object-storage"]
stars: 8
forks: 1
openIssues: 15
closedIssues: 12
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-12-04T22:05:30Z"
lastCommitAt: "2026-12-30T11:08:37Z"
lastReleaseAt: "2026-12-21T17:57:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 88
undervaluedScore: 57
maintainers: ["sagiba"]
openGraphImageUrl: "https://opengraph.githubassets.com/4bd8af69809bfe87ce66bd5dac7fc5254ad5a3b3a1bc68250088db350c1cf9c8/varveio/varve"
---

S3, GCS, Azure, and local filesystems. Never reads file contents or modifies your buckets or files. One Go binary.

*697 TiB across 477,714 objects in the public [1000 Genomes](https://registry.opendata.aws/1000-genomes/) S3 bucket, saved in 5.1 s on a 16-vCPU Arm VM (1,039 LIST requests, about half a cent at list price). `COST/MO` estimates monthly storage for current objects at S3 list prices, excluding older versions, requests, egress, and discounts ([how costs are estimated](https://github.com/varveio/varve/blob/HEAD/docs/concepts/cost-estimates.md)); `REG` marks registered paths (here the bucket root and `phase3/`).*

## Install

**Homebrew (macOS and Linux)**

```bash
brew install varveio/tap/varve
```

**Linux and macOS (checksum-verified, no `sudo`, installs to `~/.local/bin`)**

```bash
curl -fsSL https://varve.io/install.sh | sh
```
