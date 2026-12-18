---
repo: "aurora-silicon/alarm-aurora"
name: "alarm-aurora"
description: "Aurora ALARM: Arch Linux ARM packages and installation images for Apple Silicon"
readmeQualityOk: true
url: "https://github.com/aurora-silicon/alarm-aurora"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [70, 24]
stars: 7
forks: 23
openIssues: 7
closedIssues: 21
watchers: 1
contributors: 25
recentReleases: 10
createdAt: "2026-10-18T09:57:07Z"
lastCommitAt: "2026-12-18T05:41:22Z"
lastReleaseAt: "2026-10-18T17:25:23Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 94
undervaluedScore: 72
maintainers: ["DjDeveloperr", "RyanTheTide", "satchlj"]
openGraphImageUrl: "https://opengraph.githubassets.com/4640da11c7238361455a478b6ad7ff21b37da87c8a8941bd66b0f4a787f80f70/aurora-silicon/alarm-aurora"
---

# Aurora Alarm

Arch Linux ARM packages and images for Aurora on Apple Silicon. The native [Aurora installer](https://github.com/aurora-silicon/aurora-installer) offers KDE Plasma, GNOME and minimal profiles, alongside Fedora and NixOS.

Hardware PKGBUILDs retain the provenance of Aurora's reviewed Arch packaging and pin the common Aurora kernel, Mesa, Aura and U-Boot sources. `sources.json` records the shared revisions; `images/base.json` pins the official signed Arch Linux ARM root filesystem. The included build-system public key verifies the image's detached signature before extraction.

```sh
python3 scripts/fetch-base.py
bash scripts/build-package aura
```

Hardware package builds require native AArch64 Linux; the FEX guest layer requires x86_64 Arch with multilib. CI uses an isolated signed ALARM root filesystem; it never installs packages or boot files on the runner host. Binary packages are written to `out/packages/`.
