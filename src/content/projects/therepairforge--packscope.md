---
repo: "TheRepairforge/PackScope"
name: "PackScope"
description: "Companion PC/Mac/linux app for PocketOBI — read, historize and diagnose Makita LXT battery packs."
readmeQualityOk: true
url: "https://github.com/TheRepairforge/PackScope"
homepage: "https://therepairforge.github.io/packscope/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 12
forks: 3
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-09-05T20:52:52Z"
lastCommitAt: "2026-12-21T19:49:00Z"
lastReleaseAt: "2026-12-10T13:30:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 44
maintainers: ["TheRepairforge", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a5e13c246c1a85136a89675f5207061610d81fbd50d1f5c8573b70b4f65791f/TheRepairforge/PackScope"
---

**Companion PC app for [PocketOBI](https://github.com/TheRepairforge/PocketOBI)** — read, historize and diagnose power-tool battery packs (Makita LXT, HiKOKI MultiVolt).

[Website](https://therepairforge.github.io/packscope/) · [Status](#status) · [Run it](#run-it) · [Layout](#layout) · [Design notes](#design-notes) · [License](#license)

---

Companion PC/Mac/linux app for [PocketOBI](https://github.com/TheRepairforge/PocketOBI) — the standalone Makita LXT
battery reader by The Repair Forge — and for [PocketOBI-BSL](https://github.com/TheRepairforge/PocketOBI-BSL),
its HiKOKI MultiVolt counterpart. PackScope reads a pack **through the
device in USB-serial bridge mode**, reuses the firmware's own
decode/verdict logic (ported to Python), and historizes every reading locally
in SQLite.

It replaces Martin Jansson's original PC tool (which no longer decodes the
newer zones PocketOBI reads) and aims for baseline parity with Makita's own
"Battery Checker Management System" — plus PocketOBI's differentiator: a
fault-classification / unlock-viability **verdict** neither of those tools has.
