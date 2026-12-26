---
repo: "jordanhubbard/daemonarchy"
name: "daemonarchy"
description: "A new desktop installer and curated and signed package ecosystem for FreeBSD; inspired by Omarchy, FreeBSD and the classic world of video games"
readmeQualityOk: true
url: "https://github.com/jordanhubbard/daemonarchy"
language: "C"
languages: ["C", "C++"]
languagePcts: [52, 25]
stars: 281
forks: 11
openIssues: 34
closedIssues: 13
watchers: 5
contributors: 2
recentReleases: 10
createdAt: "2026-10-01T05:07:15Z"
lastCommitAt: "2026-12-26T20:42:44Z"
lastReleaseAt: "2026-10-16T06:02:20Z"
status: "thriving"
tags: ["solo_builder", "release_machine", "under_pressure"]
healthScore: 85
undervaluedScore: 25
maintainers: ["jordanhubbard"]
openGraphImageUrl: "https://opengraph.githubassets.com/03eac6e75b0f94f327f055f61769bd57d9322e02f5be63f7b5be19c75ec61af9/jordanhubbard/daemonarchy"
---

# Daemonarchy

Daemonarchy is an operating system and desktop built from a unified source tree.
The `main` branch develops **unreleased Daemonarchy 1.7**: a FreeBSD-derived
kernel, the Hyprland/Omarchy desktop, base utilities, drivers and third-party
packages in one Bazel workspace. Bazel builds the components and emits Nix
packages; `farmd` and `farmctl` run builds locally or across a farm; `dnix`
provides the signed distribution and generation-based installation machinery.

**The monorepo is the development source of truth.** New work belongs in
[`jordanhubbard/daemonarchy`](https://github.com/jordanhubbard/daemonarchy) on
`main`. The former `daemonarchy-src`, `daemonarchy-ports`,
`daemonarchy-desktop` and `omarchy-freebsd` repositories remain for historical
source and the separate `release/1.6.x` maintenance lines. The upstream
`jordanhubbard/omarchy` mirror is outside this consolidation.
