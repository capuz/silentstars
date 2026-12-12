---
repo: "reconifyhq/reconify"
name: "reconify"
description: "Financial reconciliation for humans and AI agents like Claude, Codex, and others. Open source and deterministic."
readmeQualityOk: true
url: "https://github.com/reconifyhq/reconify"
homepage: "https://docs.reconifyhq.com/cli"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["agent", "ai", "finance", "reconciliation", "reconciliation-framework", "fintech", "fintech-tools", "matching-engine", "payments", "reconciliation-algorithm"]
stars: 10
forks: 4
openIssues: 13
closedIssues: 53
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2026-03-01T20:12:37Z"
lastCommitAt: "2026-12-12T21:29:13Z"
lastReleaseAt: "2026-08-29T23:36:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 57
maintainers: ["koladev32", "pablo", "Rahul-pamula"]
openGraphImageUrl: "https://opengraph.githubassets.com/e48e10381165ab02b1b20e17f0805b5ecf6ad4c8395607062f009f663c92feac/reconifyhq/reconify"
---

# Reconify

Reconify is an open-source Go CLI and library for reconciling financial records from banks, payment service providers, ledgers, and spreadsheets.

It normalizes rows from different systems, matches transactions using explicit rules, and reports the evidence needed to investigate exceptions:

- exact matches;
- missing records on either side;
- amount and timing differences;
- duplicate groups; and
- grouped settlements such as one-to-many and many-to-many payouts.

## Install

Install Reconify from a release binary, a container image, with Go, or from source. Release binaries are published for macOS (Apple Silicon and Intel), Linux (amd64 and arm64), and Windows (amd64). The container image is published for Linux (amd64 and arm64).

Before installing, check whether Reconify is already available and identify a directory on `PATH` that is appropriate for this machine. Do not install a binary for a different operating system or CPU architecture.

### Release binaries

Find every release on the [Reconify releases page](https://github.com/ReconifyHQ/reconify/releases), or use the latest-release URLs below after confirming the target matches the machine.
