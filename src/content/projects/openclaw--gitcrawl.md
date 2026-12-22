---
repo: "openclaw/gitcrawl"
name: "gitcrawl"
description: "Local-first GitHub issue and pull request crawler for maintainer triage"
readmeQualityOk: true
url: "https://github.com/openclaw/gitcrawl"
homepage: "https://gitcrawl.sh"
language: "Go"
languages: ["Go"]
languagePcts: [95]
stars: 148
forks: 43
openIssues: 0
closedIssues: 24
watchers: 3
contributors: 34
recentReleases: 0
createdAt: "2026-04-27T05:57:50Z"
lastCommitAt: "2026-12-22T12:45:39Z"
lastReleaseAt: "2026-05-14T11:30:39Z"
status: "thriving"
tags: ["funded"]
healthScore: 100
undervaluedScore: 38
maintainers: ["vincentkoc", "steipete", "hannesrudolph"]
openGraphImageUrl: "https://opengraph.githubassets.com/09d6c4a10df0910aefd0201b15de1c8d7fbacbe49f32005f75fa8e231ede4e6f/openclaw/gitcrawl"
fundingLinks: ["GITHUB:https://github.com/openclaw"]
---

# gitcrawl 🕷️ — Pull GitHub down to earth

`gitcrawl` mirrors GitHub issues and pull requests into local SQLite for maintainers and agents. It provides local search, related-thread clustering, JSON output, and a terminal interface without running a local HTTP service.

## Install

Homebrew is the smallest install on macOS and Linux:

```sh
brew install openclaw/tap/gitcrawl
```

Prebuilt archives for macOS, Linux, and Windows are available from [GitHub Releases](https://github.com/openclaw/gitcrawl/releases/latest). The [installation guide](https://github.com/openclaw/gitcrawl/blob/HEAD/docs/installation.md) also covers source builds and update checks; source builds require Go 1.27.2 or newer and select the patched Go 1.27.5 toolchain automatically. Binaries built with this toolchain require macOS 13 Ventura or newer. A [Docker source build](https://github.com/openclaw/gitcrawl/blob/HEAD/docs/docker.md) keeps its runtime state under one mounted directory.
