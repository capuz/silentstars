---
repo: "agglayer/aggkit"
name: "aggkit"
description: "Connect any chain to the Agglayer"
readmeQualityOk: true
url: "https://github.com/agglayer/aggkit"
homepage: "https://agglayer.github.io/aggkit/"
language: "Go"
languages: ["Go"]
languagePcts: [94]
stars: 16
forks: 22
openIssues: 95
closedIssues: 710
watchers: 4
contributors: 30
recentReleases: 0
createdAt: "2024-12-11T10:03:16Z"
lastCommitAt: "2026-12-15T09:53:11Z"
lastReleaseAt: "2025-04-28T07:43:06Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 96
undervaluedScore: 80
maintainers: ["joanestebanr", "arnaubennassar"]
openGraphImageUrl: "https://opengraph.githubassets.com/111b5e2eefd419a27d818d4ce4f765477291fe5cd97718075bd92b57074857dd/agglayer/aggkit"
discussionCount: 1
---

## AggKit

**AggKit** is a modular framework that developers can use to connect networks to the AggLayer

## Components

This repository holds one folder per component. Each one is built, tested and documented on its own.

| Component | Folder | What it is |
|---|---|---|
| aggkit | [`aggkit/`](https://github.com/agglayer/aggkit/blob/HEAD/aggkit/) | The AggKit binaries (aggoracle, aggsender, bridge service, ...) and their tools. Go module `github.com/agglayer/aggkit/aggkit`. [README](https://github.com/agglayer/aggkit/blob/HEAD/aggkit/README.md) |
| ger_validator_signer | [`ger_validator_signer/`](https://github.com/agglayer/aggkit/blob/HEAD/ger_validator_signer/) | A GER validator of the AggOracleCommittee v2, its own binary and docker image. Go module `github.com/agglayer/aggkit/ger_validator_signer`. [README](https://github.com/agglayer/aggkit/blob/HEAD/ger_validator_signer/README.md) |

At the root of the repository:
