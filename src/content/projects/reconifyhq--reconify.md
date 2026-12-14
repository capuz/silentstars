---
repo: "reconifyhq/reconify"
name: "reconify"
description: "Financial reconciliation for humans and AI agents like Claude, Codex, and others. Open source and deterministic."
readmeQualityOk: true
url: "https://github.com/reconifyhq/reconify"
homepage: "https://docs.reconifyhq.com/cli"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["agent", "ai", "finance", "reconciliation", "reconciliation-framework", "fintech", "fintech-tools", "matching-engine", "payments", "reconciliation-algorithm"]
stars: 10
forks: 5
openIssues: 11
closedIssues: 74
watchers: 1
contributors: 7
recentReleases: 1
createdAt: "2026-03-01T20:12:37Z"
lastCommitAt: "2026-12-14T10:03:10Z"
lastReleaseAt: "2026-12-12T21:41:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 71
maintainers: ["koladev32", "pablo"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d2b258af03087b1bd35caedafc6e552018fb34ba7aa5d5c75f069fed41bca98/reconifyhq/reconify"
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
