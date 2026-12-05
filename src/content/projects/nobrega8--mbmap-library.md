---
repo: "nobrega8/mbmap-library"
name: "mbmap-library"
description: "Open JSON format and community-driven library of Modbus device register maps, with validation and firmware compatibility."
readmeQualityOk: true
url: "https://github.com/nobrega8/mbmap-library"
homepage: "https://mbmap.nobrega.me"
language: "TypeScript"
languages: ["TypeScript", "Astro"]
languagePcts: [53, 35]
topics: ["cc0", "device-library", "iiot", "industrial-automation", "mbmap", "modbus", "modbus-map", "modbus-rtu", "modbus-tcp", "open-data"]
stars: 16
forks: 1
openIssues: 83
closedIssues: 365
watchers: 1
contributors: 6
recentReleases: 4
createdAt: "2026-10-13T09:17:45Z"
lastCommitAt: "2026-12-05T19:42:24Z"
lastReleaseAt: "2026-11-25T15:59:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 96
undervaluedScore: 54
maintainers: ["nobrega8", "CosminPerRam", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1416764722/c68c3146-90e9-452f-a721-8d5480758c95"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/nobrega8"]
discussionCount: 4
---

# mbmap-library

**English** · [Español](https://github.com/nobrega8/mbmap-library/blob/HEAD/docs/readme/README_ES.md) · [简体中文](https://github.com/nobrega8/mbmap-library/blob/HEAD/docs/readme/README_ZHS.md) · [日本語](https://github.com/nobrega8/mbmap-library/blob/HEAD/docs/readme/README_JP.md) · [Русский](https://github.com/nobrega8/mbmap-library/blob/HEAD/docs/readme/README_RU.md)

An open library of Modbus register maps in the [`.mbmap` format](https://github.com/nobrega8/mbmap-library/blob/HEAD/SPEC.md), a JSON format with a [JSON Schema](https://github.com/nobrega8/mbmap-library/blob/HEAD/schema/mbmap-2.schema.json).

Browse and search every map, its registers and its connection settings on the website: **[nobrega8.github.io/mbmap-library](https://nobrega8.github.io/mbmap-library/)**.

Each file describes one device model: the manufacturer, how to connect to it and what every register means. Load a map into a compatible tool and you get the device's variables, already named, scaled and typed, without typing addresses from a PDF manual.
