---
repo: "sammothxc/ept"
name: "ept"
description: "A small package manager for ELKS"
readmeQualityOk: true
url: "https://github.com/sammothxc/ept"
homepage: "http://ept-repo.com"
language: "Shell"
languages: ["Shell", "C"]
languagePcts: [41, 40]
stars: 5
forks: 2
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-11-13T22:56:19Z"
lastCommitAt: "2026-12-25T10:56:29Z"
lastReleaseAt: "2026-12-24T21:38:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 56
maintainers: ["sammothxc", "astrobleem", "l00nix"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd190a6cf5bd9c0103949aa49403a7360c66f27d29ba83c3cf986b8408aa29cb/sammothxc/ept"
discussionCount: 5
---

# ept - ELKS Package Tool

A small package manager for [ELKS](https://github.com/ghaerr/elks). It downloads programs from a plain HTTP repository, verifies them, and keeps them up to date.

There are two builds, and both install as `/bin/ept`: the full ept (about 11K), and [tiny ept](#usage-tiny-ept) (about 7K) for floppy systems. They share the same package lists and installed list, so you can switch between them at any time.

### Usage: full ept
```
ept list [-n]                 show available and installed packages
ept search [-n] [<text>]      find packages by name or description
ept install [-n] [-r] <pkgs>  install or update packages
ept update                    update everything installed
ept remove <pkgs>             remove packages
  -n  use the nightly builds (development builds, for testing)
  -r  fetch every file of the packages again, changed or not
```

Every command but `remove` fetches the package list first, so it never works from a stale one. If a repository cannot be reached, `list` and `search` show the list saved from last time. Packages that were not in the saved list are announced with a `New package:` line each.
