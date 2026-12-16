---
repo: "thiagodmont/towerline"
name: "towerline"
description: "One queue for every project's CI jobs: run them on this machine or in the cloud, and see what's running from the CLI and the menu bar."
readmeQualityOk: true
url: "https://github.com/thiagodmont/towerline"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-12-13T17:40:18Z"
lastCommitAt: "2026-12-16T01:04:50Z"
lastReleaseAt: "2026-12-15T23:39:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 49
maintainers: ["thiagodmont"]
openGraphImageUrl: "https://opengraph.githubassets.com/5f6f9be880506863c6749378ef36bfc7e79bf452ede09560fbd12ea6f3df239a/thiagodmont/towerline"
---

# Towerline

One queue for every project's CI jobs. Towerline runs each job on this machine or on a cloud provider, reports the
result to the pull request, and shows what is running and waiting from the command line and the menu bar.

> **Status: early.** The local queue works: heavy jobs from many projects (test suites, browser tests) take turns on
> one machine instead of slowing each other down until they fail. Cloud targets come next.

## Install

```sh
brew install thiagodmont/tap/towerline
```

Or download a binary for macOS or Linux (arm64, x64) from the [Releases](https://github.com/thiagodmont/towerline/releases):
it needs nothing else to run. The macOS ones are signed ad hoc, not notarized: one downloaded with a browser is
quarantined, and macOS won't open it until you clear that (`xattr -d com.apple.quarantine towerline`, or Open Anyway
in System Settings › Privacy & Security). Homebrew and `curl` don't quarantine it.
