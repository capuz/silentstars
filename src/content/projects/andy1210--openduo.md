---
repo: "Andy1210/OpenDuo"
name: "OpenDuo"
description: "Debian and mainline Linux for the Microsoft Surface Duo 2 (not affiliated with Microsoft)"
readmeQualityOk: true
url: "https://github.com/Andy1210/OpenDuo"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [53, 26]
stars: 27
forks: 6
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 9
createdAt: "2026-11-17T10:17:14Z"
lastCommitAt: "2026-12-21T11:01:14Z"
lastReleaseAt: "2026-12-21T11:05:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 50
maintainers: ["Andy1210", "brysonwf"]
openGraphImageUrl: "https://opengraph.githubassets.com/04a42926e769de03450f2e87711905c4c5f540f72fdc129224ca5da87b74efb2/Andy1210/OpenDuo"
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
