---
repo: "thiagodmont/towerline"
name: "towerline"
description: "One queue for every project's CI jobs: run them on this machine or in the cloud, and see what's running from the CLI and the menu bar."
readmeQualityOk: true
url: "https://github.com/thiagodmont/towerline"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 19
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 6
createdAt: "2026-12-13T17:40:18Z"
lastCommitAt: "2026-12-16T16:22:01Z"
lastReleaseAt: "2026-12-16T13:27:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 46
maintainers: ["thiagodmont"]
openGraphImageUrl: "https://opengraph.githubassets.com/42d39053226aeea84a81c7af7763bb2e2d0b31f5f45d6810d050f24017491e32/thiagodmont/towerline"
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
