---
repo: "jeonghanlee/EPICS-env"
name: "EPICS-env"
description: "EPICS Configuration Environment"
readmeQualityOk: true
url: "https://github.com/jeonghanlee/EPICS-env"
homepage: "https://jeonghanlee.github.io/EPICS-env/"
language: "Shell"
languages: ["Shell", "Perl"]
languagePcts: [66, 33]
topics: ["epics"]
stars: 6
forks: 5
openIssues: 2
closedIssues: 132
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2020-07-23T21:09:12Z"
lastCommitAt: "2026-12-26T23:41:56Z"
lastReleaseAt: "2026-09-10T03:59:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 99
undervaluedScore: 97
maintainers: ["jeonghanlee", "dudonsky", "rfgunion"]
openGraphImageUrl: "https://opengraph.githubassets.com/d7b752aad1b74b61be6462e8df6a70a5769e7f51d32bf91cc7aa5ac4e8fbb014/jeonghanlee/EPICS-env"
---

# EPICS Configuration Environment

EPICS-env builds one Experimental Physics and Industrial Control System (EPICS)
base and a pinned set of 38 EPICS modules from source with make, and installs
them as one tree per release, operating system, and base version. The
installed tree links its libraries relative to its own location, carries a
shell environment script, and holds a set of common iocsh fragments for
input/output controllers (IOCs).

## Reference

## Continuous Integration Status

Badges show the default branch when it has workflow runs. Otherwise, they
show the latest run from any branch.

## Supported platforms

The supported operating systems are the ones with a continuous integration
workflow above:

* Primary support: Debian 13 (Trixie)
* Supported: Debian 12 (Bookworm), Rocky Linux 8.10 (Green Obsidian), Rocky
  Linux 10.2 (Red Quartz), Ubuntu 24.04 LTS (Noble Numbat), Ubuntu 26.04 LTS
  (Resolute Raccoon)
* macOS: Apple Silicon with Homebrew; see
  [Install EPICS on macOS](https://github.com/jeonghanlee/EPICS-env/blob/HEAD/docs/src/procedures/install-macos.md).
