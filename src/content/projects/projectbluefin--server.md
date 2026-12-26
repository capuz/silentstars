---
repo: "projectbluefin/server"
name: "server"
description: "The world's premier FSDK server operating system"
readmeQualityOk: true
url: "https://github.com/projectbluefin/server"
homepage: "https://projectbluefin.io/server"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [56, 27]
stars: 74
forks: 31
openIssues: 11
closedIssues: 234
watchers: 1
contributors: 33
recentReleases: 5
createdAt: "2026-06-30T04:35:03Z"
lastCommitAt: "2026-12-26T19:17:15Z"
lastReleaseAt: "2026-09-29T15:26:15Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 45
maintainers: ["castrojo", "mergeraptor[bot]", "hivecommons-hive[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1c797e6d99ab1899e487219136c1eb53cf942704ffd6423d52ab1cd779f1c74f/projectbluefin/server"
---

> Amargasaurus cazaui
>
> An image-based Linux server OS built like a container, composed from freedesktop-sdk.

Bluefin Server targets the same workload space as Flatcar Container Linux, Fedora CoreOS, and Talos. Built with [BuildStream 2](https://buildstream.build/), its userspace, kernel, and boot chain compose from [freedesktop-sdk](https://freedesktop-sdk.freedesktop.org/) (FSDK 26.08, systemd v261) components. No other distribution binaries ship in the base image; third-party userspace extensions (such as Flatcar System Extension Bakery images) require `systemd-sysext merge --force` per [sysexts/index.md](https://github.com/projectbluefin/server/blob/HEAD/docs/sysexts/index.md).

It is [DDI first](https://0pointer.net/blog/fitting-everything-together.html) and diskless-first: one build generates a verity-sealed `/usr`, signed UKIs, an OS DDI pulled into RAM over HTTP, and an offline USB installer. Rebooting updates diskless nodes; disk installation is optional.

> The only thing worse than a nightmare is a factory of nightmares that makes other nightmares
