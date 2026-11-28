---
repo: "Putnami/putnami"
name: "putnami"
description: "Putnami: a deterministic, observable workspace toolchain and application framework for Go, TypeScript and Python."
readmeQualityOk: true
url: "https://github.com/Putnami/putnami"
language: "Go"
languages: ["Go"]
languagePcts: [83]
topics: ["build-system", "developer-tools", "go", "monorepo", "observability", "typescript"]
stars: 9
forks: 1
openIssues: 45
closedIssues: 631
watchers: 1
contributors: 2
recentReleases: 4
createdAt: "2026-10-01T12:14:57Z"
lastCommitAt: "2026-11-28T11:42:22Z"
lastReleaseAt: "2026-11-24T09:24:49Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 99
undervaluedScore: 58
maintainers: ["putnami[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3854c8d8129007e01388e7a347098f79862d881ff2e0b49629d89599784f184/Putnami/putnami"
---

> **Build systems, not apps.**
> Putnami is designed for your teams and their coding agents to build and run a
> multi-service system in one repository, and to keep it working as both grow.
> It is polyglot by design: Go and TypeScript ship today, and every boundary
> between languages is a tested contract.

**Status:** 0.2.0, released 2026-10-01, is the first public release, after
years of private development and use. The repository history starts at that
release.
A failure in the [supported core](#supported-core) is a bug, and we fix it:
[report it](https://github.com/putnami/putnami/issues/new?template=bug_report.md).
This repository is free, and stays free. See [What is free](#what-is-free).

## Quick Start

On macOS or Linux, on `amd64` or `arm64`, from an empty directory:

```bash
curl -fsSL https://putnami.dev/install.sh | bash
export PATH="$HOME/.putnami/bin:$PATH"
putnami init --project webapp --extension ts --template typescript-web
putnami serve webapp
```

Putnami does not support Windows for now: Windows support is suspended since
2026-11-26, and no Windows build is published.

Open the local URL that `putnami serve` prints. You are running the full system
locally.
