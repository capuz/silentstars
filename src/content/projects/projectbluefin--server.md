---
repo: "projectbluefin/server"
name: "server"
description: "The world's premier FSDK server operating system"
readmeQualityOk: true
url: "https://github.com/projectbluefin/server"
homepage: "https://projectbluefin.io/server"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [57, 25]
stars: 66
forks: 27
openIssues: 20
closedIssues: 192
watchers: 2
contributors: 24
recentReleases: 5
createdAt: "2026-06-30T04:35:03Z"
lastCommitAt: "2026-12-07T06:24:14Z"
lastReleaseAt: "2026-09-29T15:26:15Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 46
maintainers: ["mergeraptor[bot]", "jeefy", "Karibhou"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ed3f59a177a38c7ecdae63d79c1da6e8a94f0015d65748c09e48b85ae640b17/projectbluefin/server"
---

> Amargasaurus cazaui
>
> An image-based Linux server OS built like a container, composed from freedesktop-sdk.

Bluefin Server targets the same workload space as Flatcar Container Linux, Fedora CoreOS, and Talos. Built with [BuildStream 2](https://buildstream.build/), its userspace, kernel, and boot chain compose from [freedesktop-sdk](https://freedesktop-sdk.freedesktop.org/) (FSDK 26.08, systemd v261) components. No other distribution binaries ship in the base image; third-party userspace extensions (such as Flatcar System Extension Bakery images) require `systemd-sysext merge --force` per [systemd-sysext-extensions.md](https://github.com/projectbluefin/server/blob/HEAD/docs/skills/systemd-sysext-extensions.md).

It is [DDI first](https://0pointer.net/blog/fitting-everything-together.html) and diskless-first: one build generates a verity-sealed `/usr`, signed UKIs, an OS DDI pulled into RAM over HTTP, and an offline USB installer. Rebooting updates diskless nodes; disk installation is optional.

> The only thing worse than a nightmare is a factory of nightmares that makes other nightmares
