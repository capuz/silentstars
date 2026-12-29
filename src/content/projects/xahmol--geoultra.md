---
repo: "xahmol/geoultra"
name: "geoultra"
description: "GEOS-compatible system for the C64 and C128 with an Ultimate (UCI, REU, turbo, network)"
readmeQualityOk: true
url: "https://github.com/xahmol/geoultra"
language: "Python"
languages: ["Python", "Assembly"]
languagePcts: [50, 49]
stars: 27
forks: 3
openIssues: 13
closedIssues: 149
watchers: 2
contributors: 2
recentReleases: 8
createdAt: "2026-10-28T07:49:54Z"
lastCommitAt: "2026-12-29T11:11:48Z"
lastReleaseAt: "2026-12-29T00:43:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 88
undervaluedScore: 48
maintainers: ["xahmol"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1436766636/9fed00ff-0c83-4531-b2ad-b8350fca9b99"
---

# GeoUltra

A GEOS-compatible system for the **Commodore 64 with an Ultimate** that
does its storage, RAM and system work through the Ultimate: disk images
as REU RAM drives loaded and saved through the Ultimate Command
Interface, the Ultimate's file system in the desktop, network time,
printing to the Ultimate's printer emulation and to PDF, and on the
Ultimate 64 family turbo speed and the palette. GeoUltra128,
the version for the C128 with an Ultimate II+, is in beta too. Testers
also use GeoUltra on a C64 with an Ultimate II+ or II+L, at the C64's own
1 MHz; I have not tested that combination myself.

GeoUltra aims to run existing GEOS applications: it keeps the GEOS 2.0
jump table, variables and zero page contract, and every kernal routine is
checked against GEOS 2.0's behaviour. It does not promise that every GEOS
application runs: the GEOS world has many versions, add-ons and later
developments, some of them lost, and applications that rely on
undocumented internals may not work. The same holds for hardware:
peripherals are supported on a best-effort basis, and the documentation
lists what was tested.
