---
repo: "KyleBeep/Legacy-Connector"
name: "Legacy-Connector"
description: "Run unmodified legacy Forge mods on NeoForge 1.21.1: 1.20.1, 1.19.2, 1.18.2, 1.17.1, 1.16.5, 1.12.2, 1.11.2, 1.10.2, 1.9.4, 1.8.9, 1.7.10, 1.6.4, 1.5.2, 1.4.7, 1.3.2, 1.2.5, and Beta 1.7.3. Translated at load time."
readmeQualityOk: true
url: "https://github.com/KyleBeep/Legacy-Connector"
homepage: "https://kylebeep.github.io/Legacy-Connector/"
language: "Java"
languages: ["Java"]
languagePcts: [95]
topics: ["1-12-2", "1-21-1", "1-7-10", "compatibility-layer", "forge", "minecraft", "minecraft-mod", "neoforge", "legacy-mods", "1-4-7"]
stars: 166
forks: 21
openIssues: 132
closedIssues: 340
watchers: 5
contributors: 22
recentReleases: 10
createdAt: "2026-10-10T20:52:02Z"
lastCommitAt: "2026-12-22T12:32:12Z"
lastReleaseAt: "2026-10-25T01:10:55Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 94
undervaluedScore: 34
maintainers: ["KyleBeep"]
openGraphImageUrl: "https://opengraph.githubassets.com/617a31765d8b90d4fe9ce7eee87d0f4285119cd705cf1821e859e9f8607adf9e/KyleBeep/Legacy-Connector"
fundingLinks: ["KO_FI:https://ko-fi.com/kylebeep"]
---

# Legacy Connector

**Run unmodified legacy Forge mods on NeoForge 1.21.1.**



[**Compatibility list**](https://kylebeep.github.io/Legacy-Connector/) ·
[**Download**](#download) ·
[**Wiki**](https://github.com/KyleBeep/Legacy-Connector/blob/HEAD/docs/wiki/Home.md) ·
[**Report a problem**](https://github.com/KyleBeep/Legacy-Connector/issues)



## About

Legacy Connector loads mods built for **Minecraft Forge 1.20.1, 1.19.2, 1.18.2, 1.17.1, 1.16.5, 1.12.2, 1.11.2, 1.10.2, 1.9.4, 1.8.9, 1.7.10, 1.6.4, 1.5.2, 1.4.7, 1.3.2, 1.2.5, and Beta 1.7.3** next to
modern NeoForge 1.21.1 mods. Each legacy jar is translated when the game loads and runs as a normal NeoForge mod, the same way
[Sinytra Connector](https://github.com/Sinytra/Connector) runs Fabric mods on NeoForge. The original jars are never modified.

> **Warning**
>
> Maturity differs per version (see [Supported versions](#supported-versions)). Back up your worlds before you try a new mod set.

## Features

- **Old mods, unmodified.** For each version, Legacy Connector provides that old game's API itself: the engine, block and item ids, world generation, packets, and the rendering of old blocks and items.
