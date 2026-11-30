---
repo: "sweepies/count-patchula"
name: "count-patchula"
description: "Count Patchula vants to update your deps. A modern dependency updater with strong defaults."
readmeQualityOk: true
url: "https://github.com/sweepies/count-patchula"
homepage: "https://count-patchula.sweepy.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["automation", "cli", "dependencies", "dependency-management", "github-app", "lockfile", "renovate", "rust", "security"]
stars: 23
forks: 0
openIssues: 1
closedIssues: 8
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-10-14T21:26:09Z"
lastCommitAt: "2026-11-30T11:39:04Z"
lastReleaseAt: "2026-10-30T22:44:05Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 51
maintainers: ["sweepies", "sweepies-ops[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1419868512/784e2be8-f3b1-4257-b3cc-cf012bf0be2d"
discussionCount: 0
---

The Count reads your repositories' manifests through the GitHub API, looks up
newer versions, and opens one pull request per update with regenerated lockfiles
and release notes. One native binary handles the whole batch: repositories run
concurrently, and every package is looked up once however many repositories use
it.

## Benchmarks

Measured against Renovate 44.261.0 on six large public repositories, looking up
updates without writing, each tool alone on the same 4 vCPU VM. See the
[benchmarks page](https://count-patchula.sweepy.dev/benchmarks/) for the full
method, coverage and notes.
