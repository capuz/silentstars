---
repo: "emakish/emaki"
name: "emaki"
description: "A complete niri desktop on Arch Linux"
readmeQualityOk: true
url: "https://github.com/emakish/emaki"
homepage: "https://emaki.sh"
language: "Python"
languages: ["Python"]
languagePcts: [72]
topics: ["arch-based", "arch-linux", "archlinux", "btrfs", "desktop-environment", "emaki", "linux", "linux-desktop", "linux-distribution", "linux-distro"]
stars: 6
forks: 0
openIssues: 5
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-04T12:28:55Z"
lastCommitAt: "2026-12-18T22:21:28Z"
lastReleaseAt: "2026-10-26T19:35:15Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 49
maintainers: ["Yakyman"]
openGraphImageUrl: "https://opengraph.githubassets.com/3bdce3eecf517b508570a3a694db31b2bce876a634320e7f579d86959402eaae/emakish/emaki"
---

# Emaki

## Emaki is becoming LIMMA

When we closed Emaki, we promised to carry its ideas on under a different name. That name is **LIMMA**.

LIMMA will be a desktop environment for Linux. You will install it on the system you already have, with no USB stick and no reinstalling. We are building it from Emaki's own parts: the bar, the launcher, Settings, and Programs & Updates. We will start with Arch and niri, but LIMMA will not be tied to either of them.

There is nothing to install yet. The link will appear here.

Emaki itself stays closed: no new releases or updates.

**If you have Emaki installed.** The mirrors keep working for now, and we will not shut anything down on purpose. But there will be no more updates from us. Arch itself will keep updating, and that causes two problems:

- Our build of the shell is made for Qt 6.12. Even a minor Qt update can crash the panel.
- When Arch moves to Qt 6.13, `sudo pacman -Syu` will stop with the error `breaks dependency 'qt6-base<6.13' required by quickshell-emaki` and will not update the system as long as Emaki's packages are installed.

So if Emaki is your main system, it is better to move to another one ahead of time.
