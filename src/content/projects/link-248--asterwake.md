---
repo: "Link-248/asterwake"
name: "asterwake"
description: "Switch 2 games, and a growing set of Switch 1 games, from your own dumps on Android."
readmeQualityOk: true
url: "https://github.com/Link-248/asterwake"
language: "C"
languages: ["C", "Python"]
languagePcts: [45, 26]
stars: 180
forks: 4
openIssues: 6
closedIssues: 26
watchers: 3
contributors: 2
recentReleases: 10
createdAt: "2026-11-18T17:27:12Z"
lastCommitAt: "2026-12-16T02:02:39Z"
lastReleaseAt: "2026-12-01T16:45:31Z"
status: "newborn"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 96
undervaluedScore: 31
maintainers: ["Link-248", "cerroverb"]
openGraphImageUrl: "https://opengraph.githubassets.com/ba2c14c667a5527d4886c93c0ec9be647da5be95a388e7d3456a7f5391996978/Link-248/asterwake"
fundingLinks: ["KO_FI:https://ko-fi.com/dare_dev"]
discussionCount: 0
---

Built and tested on the AYN Thor.</p>

> **Note**
>
> Unofficial and experimental. Not affiliated with Nintendo. No game dumps, firmware, keys or complete translated
> shader libraries are included: use your own dump, made from your own console. [More](https://github.com/Link-248/asterwake/blob/HEAD/docs/players/about.md).

## How it works

Asterwake emulates no hardware. A game's own ARM64 code runs on the phone's CPU, Asterwake supplies the system
services it calls, and its graphics are translated to Vulkan. Each game is prepared once into a **pack**: its code
rewritten for Android and its shaders translated for the phone's GPU. After that it plays like an app.

It is tuned for Snapdragon handhelds, with performance measured on a 16 GB AYN Thor (Snapdragon 8 Gen 2,
Adreno 740) with The Legend of Zelda: Ocarina of Time and Kirby Air Riders.

## What it does

**Playing**
