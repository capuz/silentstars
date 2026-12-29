---
repo: "tran-khoa/krunner-zotero"
name: "krunner-zotero"
description: "A KRunner plugin for Zotero."
readmeQualityOk: true
url: "https://github.com/tran-khoa/krunner-zotero"
language: "C++"
languages: ["C++"]
languagePcts: [87]
topics: ["kde", "krunner", "zotero", "kde-plasma", "launcher", "plasma6", "qt6", "research-tool", "runner", "zotero7"]
stars: 17
forks: 1
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2024-10-18T23:43:49Z"
lastCommitAt: "2026-12-29T17:41:11Z"
lastReleaseAt: "2026-12-29T12:08:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 41
maintainers: ["tran-khoa"]
openGraphImageUrl: "https://opengraph.githubassets.com/a6cc7443975456cf378b7d3e5de12698598ea3dbad219146cce4d6fe16b8b9dd/tran-khoa/krunner-zotero"
fundingLinks: ["GITHUB:https://github.com/tran-khoa"]
discussionCount: 0
---

KRunner Zotero plugin
=====================

Search through your [Zotero](https://www.zotero.org/) papers based on metadata as well as notes, tags, etc.,
via KDE Plasma's awesome [KRunner](https://userbase.kde.org/Plasma/Krunner).
Inspired by [ZotHero](https://github.com/deanishe/zothero).

## Requirements
KDE Plasma 6 (KDE Frameworks >= 6.5, Qt >= 6.6). Plasma 5 is not supported, so this does not build on e.g. Debian 12.

Build dependencies on Debian/Ubuntu:
```
sudo apt install git cmake extra-cmake-modules build-essential libkf6runner-dev libkf6i18n-dev libkf6kio-dev libkf6service-dev libkf6kcmutils-dev libkf6dbusaddons-bin nlohmann-json3-dev
```
`nlohmann-json3-dev` is optional, it is downloaded during the build if missing.

To run the tests (on Debian/Ubuntu, they also need `libqt6sql6-sqlite`):
```
cmake -B build-test && cmake --build build-test --parallel && ctest --test-dir build-test --output-on-failure
```
