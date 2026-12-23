---
repo: "staalmannen/linux-abiemu"
name: "linux-abiemu"
description: "Syscall emulation modules for the Linux kernel"
readmeQualityOk: true
url: "https://github.com/staalmannen/linux-abiemu"
language: "C"
languages: ["C"]
languagePcts: [93]
stars: 10
forks: 0
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2018-07-09T16:06:23Z"
lastCommitAt: "2026-12-23T10:38:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 98
undervaluedScore: 71
maintainers: ["claude", "staalmannen"]
openGraphImageUrl: "https://opengraph.githubassets.com/d144d77ed9341f40135719786b0c66810ea7576a07e14814777ef464e04b80f2/staalmannen/linux-abiemu"
---

# linux-abiemu

Run binaries of other Unix and Unix-like systems on a stock Linux kernel,
the way FreeBSD and NetBSD run Linux binaries.

This started as a revival of [linux-abi][1] (itself the successor of iBCS).
That 2.6-era code hooked into exec domains and the `lcall7` gate, and both
are long gone. It has been rewritten from scratch as loadable modules for
current kernels (developed and tested on 6.17) that need **no kernel
patches**. The old tree is kept in `legacy/` for reference.
