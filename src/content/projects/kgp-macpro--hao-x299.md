---
repo: "kgp-macPro/HAO-X299"
name: "HAO-X299"
description: "Experimental Intel X299 support for macOS 27 Golden Gate using HAO"
readmeQualityOk: true
url: "https://github.com/kgp-macPro/HAO-X299"
homepage: "https://buymeacoffee.com/kgp.macpro"
language: "Python"
languages: ["Python", "Objective-C"]
languagePcts: [42, 29]
topics: ["goldengate", "hackintosh", "hao", "macos27", "radeon-vii", "x299", "intel"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-11-23T01:27:05Z"
lastCommitAt: "2026-12-10T15:53:11Z"
lastReleaseAt: "2026-12-07T01:30:02Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 54
maintainers: ["kgp-macPro"]
openGraphImageUrl: "https://opengraph.githubassets.com/3689dd34129b01d4c8e8c10688cbae6b85689a1a312748302f2957fb2cbe7eba/kgp-macPro/HAO-X299"
---

# macOS 27 Golden Gate on Intel X299 with HAO

**This project is built on HAO by lythka and the HAO contributors.** HAO provides the Golden Gate image assembly pipeline, the Intel boot and recovery workflow, the kernel-collection tools, the OpenCore patch binder and the runtime. This repository documents our X299 adaptation and the results of running it on physical hardware. [HAO Patcher](https://github.com/lythka/hao-patcher) · [HAO Runtime](https://github.com/lythka/hao-runtime)

Using HAO, we built macOS 27.2.1 Golden Gate (`26B131`) entirely on an ASUS WS X299 Sage/10G in Intel Tahoe Recovery under QEMU/HVF. The resulting image reached the desktop on a dedicated Samsung 970 PRO with an Intel Core i9-7980XE and a Radeon VII. Finder, Dock, Control Center and the installed apps used day to day are now usable on the physical X299; Games/`gamed` remains limited. This remains an experimental build for this specific hardware configuration. [Complete physical progress since experimental.3 and the experimental.4 release boundary](https://github.com/kgp-macPro/HAO-X299/blob/HEAD/docs/EXPERIMENTAL-4-PROGRESS.md).
