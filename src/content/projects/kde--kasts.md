---
repo: "KDE/kasts"
name: "kasts"
description: "Kirigami-based podcast player"
readmeQualityOk: true
url: "https://github.com/KDE/kasts"
homepage: "https://invent.kde.org/multimedia/kasts"
language: "C++"
languages: ["C++", "QML"]
languagePcts: [64, 31]
stars: 70
forks: 9
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 41
recentReleases: 0
createdAt: "2021-05-05T04:13:06Z"
lastCommitAt: "2026-12-29T17:30:09Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 79
undervaluedScore: 48
maintainers: ["mogwa1", "heirecka", "Montel"]
openGraphImageUrl: "https://opengraph.githubassets.com/9da69a1d6eafe19b6b8bfff77517e87d109cb455a5e39fd30b4f8ef500cd40c7/KDE/kasts"
fundingLinks: ["GITHUB:https://github.com/KDE", "CUSTOM:https://kde.org/community/donations/"]
---

# Kasts

Kasts is a convergent podcast application.

# Get it

The nightly Android version is available in [KDE's nightly F-Droid repository](https://community.kde.org/Android/F-Droid).

Nightly Windows builds can be found [on KDE's ci-build server](https://cdn.kde.org/ci-builds/multimedia/kasts/master/windows/). Stable Windows versions can also be found [on the same server](https://cdn.kde.org/ci-builds/multimedia/kasts/).

# Bug reports

Please don't use GitLab issues for reporting bugs, instead report them [here](https://bugs.kde.org/enter_bug.cgi?format=guided&product=kasts).

# Building

Note: When using versions of Kasts built from git-master, it's possible that the database format or the name of downloaded files change from one version to another without the necessary migrations to handle it. If you notice bugs after upgrading to a git-master version, export your feeds, delete `~/.local/share/KDE/kasts` and import the feeds again.
