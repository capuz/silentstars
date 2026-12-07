---
repo: "Dimonchik-UA/Vortex-Linux-Support"
name: "Vortex-Linux-Support"
description: "Independent compatibility layer for running the official Vortex Mod Manager on SteamOS via Proton. Not affiliated with or endorsed by Nexus Mods."
readmeQualityOk: true
url: "https://github.com/Dimonchik-UA/Vortex-Linux-Support"
homepage: "https://dimonchik-ua.github.io/Vortex-Linux-Support/"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["compatibility-layer", "linux", "modding", "nexus-mods-manager", "proton", "steamos", "vortex", "vortex-mod-managers"]
stars: 27
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-13T00:52:10Z"
lastCommitAt: "2026-12-07T10:23:26Z"
lastReleaseAt: "2026-12-03T07:03:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 34
maintainers: ["Dimonchik-UA"]
openGraphImageUrl: "https://opengraph.githubassets.com/19deb64b3fd3f19617162be3410062f59b4059345547bf12ca58e8c74b0bca98/Dimonchik-UA/Vortex-Linux-Support"
discussionCount: 0
---

# OVLS — Linux Support for Official Vortex

Vortex is a mod manager for PC games developed by Nexus Mods. OVLS (Vortex Linux Support) is an independent external layer that enables the official Windows version of Vortex to run on Linux (tested on SteamOS) through Proton/Wine, without modifying Vortex itself.

Repository: https://github.com/Dimonchik-UA/Vortex-Linux-Support

## What OVLS does

OVLS is not Vortex, and it does not change the official Vortex application files. Installation does not edit Vortex user settings; the bundled Extension can write `settings.mods.installPath[gameId]` only when the user accepts its `Move staging folder` notification. It is a separate, installable layer that adds Linux integration around the official Vortex application and its own Extension.
