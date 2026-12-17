---
repo: "Andy1210/OpenDuo"
name: "OpenDuo"
description: "Debian and mainline Linux for the Microsoft Surface Duo 2 (not affiliated with Microsoft)"
readmeQualityOk: true
url: "https://github.com/Andy1210/OpenDuo"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [52, 28]
stars: 24
forks: 4
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 7
createdAt: "2026-11-17T10:17:14Z"
lastCommitAt: "2026-12-17T10:19:46Z"
lastReleaseAt: "2026-12-17T10:23:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 42
maintainers: ["Andy1210"]
openGraphImageUrl: "https://opengraph.githubassets.com/3265ace5047e201634483ea62ea4a7fed85f09497e78f3e4cbaa3eab7f077edb/Andy1210/OpenDuo"
---

# OpenDuo

OpenDuo is a Linux system for the **Microsoft Surface Duo 2** (Snapdragon 888,
SM8350, codename `zeta`): Debian 13 "trixie" (arm64) on a **mainline Linux
kernel** (7.3.4 plus the patches in [`kernel/patches`](https://github.com/Andy1210/OpenDuo/blob/HEAD/kernel/patches/SERIES.md)),
with its own dual-screen Wayland compositor, a touch-first shell and a
Settings app made for the two panels and the hinge.

It replaces Android on the phone: Android's user data partition becomes
OpenDuo's root, and the stock system partitions stay, so Android can be put
back ([docs/RESTORE.md](https://github.com/Andy1210/OpenDuo/blob/HEAD/docs/RESTORE.md)). Or it goes beside Android, and a
boot menu at every start chooses (partly tested on a Surface Duo 2:
[docs/INSTALL.md](https://github.com/Andy1210/OpenDuo/blob/HEAD/docs/INSTALL.md), "Dual boot with Android"). It boots
through the [WOA Project](https://github.com/WOA-Project)'s UEFI for the
Surface Duo 2 and systemd-boot. There is no Android kernel and no Android
underneath.
