---
repo: "OpenFisherCommunity/OFCM"
name: "OFCM"
description: "OpenFisherCommunityMods: managed, native and server-side mod hosting for private RF4 environments."
originalDescription: "OpenFisherCommunityMods: managed, native and server-side mod hosting for private RF4 environments."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/OpenFisherCommunity/OFCM"
language: "C#"
languages: ["C#", "Go"]
languagePcts: [63, 28]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-11-21T15:05:01Z"
lastCommitAt: "2026-12-15T15:04:37Z"
lastReleaseAt: "2026-12-14T16:06:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 60
maintainers: ["glance522", "PrivateLiang"]
openGraphImageUrl: "https://opengraph.githubassets.com/570eb84fdcb43b8c44ec6d879342fc3567ebcdc45db04dfc233740025e6d7510/OpenFisherCommunity/OFCM"
---

# OFCM

**OpenFisherCommunityMods (OFCM)** is a mod host, governance layer, and dual-side content extension platform for **RF4 single-player simulator / rf4mock / offline research environments**.

OFCM does not disguise RF4's obfuscated internal structures as a permanently stable game API. What it provides are repeatable integration and governance methods: mods can use managed code, Native Hooks, declarative content, or server-side sidecars, and OFCM handles discovery, ordering, start/stop, failure isolation, content hashing, signing, per-player isolation, RPC/SSE, and server admission.

> OFCM may only be used in single-player simulator or offline environments. The project does not connect to official servers, does not modify or distribute `GameAssembly.dll`, and does not promise that mod code is a secure sandbox.
