---
repo: "zaneGittins/bifract"
name: "bifract"
description: "Self-hosted, open source SIEM built on ClickHouse"
readmeQualityOk: true
url: "https://github.com/zaneGittins/bifract"
homepage: "https://docs.bifract.io"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [68, 23]
topics: ["clickhouse", "detection-engineering", "dfir", "log-management", "siem", "sigma", "threat-hunting", "observability"]
stars: 24
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-03-11T02:58:48Z"
lastCommitAt: "2026-12-10T15:50:42Z"
lastReleaseAt: "2026-11-01T23:15:13Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 57
maintainers: ["zaneGittins", "skybreaker-zg[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f7e698d7a760f253adfd506c5e303e6a351472a1c1e2a9d90084343fab635606/zaneGittins/bifract"
---

Bifract is an open source SIEM you run on your own infrastructure. Logs are stored and searched in ClickHouse and archived to your object storage as Parquet. On top of that it adds what generic log tools leave out: process provenance graphs, behavioral baselines, and collaborative investigation, all driven by a pipe-based query language built for analysts. There are no license keys or feature gates.

## Try It

Run Bifract in your browser with [Lab 001](https://labs.bifract.io/001/), a recorded intrusion, already loaded, nothing to install:

See [Try Bifract in Codespaces](https://docs.bifract.io/getting-started/codespaces/) for what is loaded and what to try.

## Quick Start

The setup wizard installs Bifract on a single Linux host, handling SSL, passwords, Docker Compose, and database initialization:

```bash
curl -sfL https://docs.bifract.io/install.sh | sh
```

Read [the script](https://docs.bifract.io/install.sh) first if you'd rather. Upgrade an existing install with `sudo bifract --upgrade`.
