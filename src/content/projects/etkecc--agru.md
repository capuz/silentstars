---
repo: "etkecc/agru"
name: "agru"
description: "ansible-galaxy requirements updater is fast ansible-galaxy replacement"
readmeQualityOk: true
url: "https://github.com/etkecc/agru"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["ansible", "cli"]
stars: 26
forks: 4
openIssues: 1
closedIssues: 16
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2024-08-11T19:30:23Z"
lastCommitAt: "2026-12-29T12:01:19Z"
lastReleaseAt: "2026-04-08T16:05:52Z"
status: "thriving"
tags: ["funded"]
healthScore: 92
undervaluedScore: 45
maintainers: ["aine-etke", "goreleaserbot", "Bergruebe"]
openGraphImageUrl: "https://opengraph.githubassets.com/1faba4a757ebcb81ca61a66afca1878dc0d6d7c5f339b32e631b515257dbb0d0/etkecc/agru"
fundingLinks: ["GITHUB:https://github.com/etkecc", "LIBERAPAY:https://liberapay.com/etkecc"]
---

# agru

* [What?](#what)
* [Why?](#why)
* [How?](#how)
* [Output](#output)
* [What's the catch?](#whats-the-catch)
    * [only git repos are supported](#only-git-repos-are-supported)
        * [same for collections](#same-for-collections)
        * [path resolution](#path-resolution)
    * [only list/update/install/remove operations are supported](#only-listupdateinstallremove-operations-are-supported)
* [Where to get?](#where-to-get)
    * [Binaries and distro-specific packages](#binaries-and-distro-specific-packages)
    * [Homebrew](#homebrew)
    * [Build yourself](#build-yourself)
* [pre-commit](#pre-commit)
* [Who uses it?](#who-uses-it)

## What?

**a**nsible-**g**alaxy **r**equirements **u**pdater. A drop-in `ansible-galaxy` replacement that's fast and doesn't argue with you:

* update requirements.yml when a newer git tag (role/collection version) shows up
* reinstall a role/collection only when its version actually changed in requirements
* install missing roles/collections
* fully backwards-compatible with `ansible-galaxy`, down to the odd trailing space it leaves in the installed roles' `meta/.galaxy_install_info`
