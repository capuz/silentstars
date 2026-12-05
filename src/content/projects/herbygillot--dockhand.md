---
repo: "herbygillot/dockhand"
name: "dockhand"
description: "From upstream release to submitted port update. A port maintenance utility for MacPorts contributors."
readmeQualityOk: true
url: "https://github.com/herbygillot/dockhand"
language: "Go"
languages: ["Go"]
languagePcts: [93]
topics: ["macports", "macports-ports"]
stars: 6
forks: 3
openIssues: 123
closedIssues: 256
watchers: 1
contributors: 2
recentReleases: 8
createdAt: "2021-08-25T16:20:07Z"
lastCommitAt: "2026-12-05T16:42:07Z"
lastReleaseAt: "2026-11-22T03:17:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "release_machine", "under_pressure"]
healthScore: 90
undervaluedScore: 88
maintainers: ["herbygillot"]
openGraphImageUrl: "https://opengraph.githubassets.com/9a0509cf57dfcc8541ba121ea1ea6b079c12beccfa62cc8b100928953de6db1f/herbygillot/dockhand"
discussionCount: 0
---

**Prepare, test, and submit changes to MacPorts ports.**

Dockhand automates the routine work of contributing to [macports/macports-ports](https://github.com/macports/macports-ports). It finds upstream releases, updates Portfiles, checksums, and Go/Cargo dependency lists, builds in clean macOS environments, shapes MacPorts-compliant commits, and opens pull requests from your fork.

Every change lives on an ordinary Git branch in its own worktree, so your main ports checkout stays untouched. Pushes go only to your fork—you do not need commit access to MacPorts, and Dockhand never merges or pushes upstream.

## Install

```sh
sudo port install dockhand
```

**Requirements:** macOS with [MacPorts](https://www.macports.org/install.php), **Git 2.40+**, and a GitHub account with a fork of `macports/macports-ports` (configured for non-interactive pushes via SSH or a credential helper).
