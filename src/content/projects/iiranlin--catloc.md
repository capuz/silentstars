---
repo: "iiranlin/CatLoc"
name: "CatLoc"
description: "iPhone virtual location + peripheral hardware location + built-in tunnel edition, install and try directly from the TestFlight store"
originalDescription: "iphone 虚拟定位+外设硬件定位+内置隧道版本，testflight 商店直接安装试用"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/iiranlin/CatLoc"
homepage: "https://testflight.apple.com/join/rj9vERy6"
language: "Swift"
languages: ["Swift", "Objective-C"]
languagePcts: [73, 22]
stars: 252
forks: 53
openIssues: 5
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2026-11-27T06:01:50Z"
lastCommitAt: "2026-12-14T09:54:51Z"
lastReleaseAt: "2026-12-02T03:48:31Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 66
undervaluedScore: 10
maintainers: ["iiranlin"]
openGraphImageUrl: "https://opengraph.githubassets.com/ddd17e18ffb428f4782b6ed35d3a0625374becd6f872a54296b44222a5e71263/iiranlin/CatLoc"
---

**Simplified Chinese** · [English](https://github.com/iiranlin/CatLoc/blob/HEAD/README.en.md)

## Project Introduction

CatLoc is a native SwiftUI location tool for iPhone running iOS 18 and later, suited to debugging maps, routes, and location features on your own devices. The home page and settings both let you switch location modes. Both modes share the map, search, coordinate input, favorites, and history.

| Component | Purpose in CatLoc |
| --- | --- |
| **Reloc · Peripheral Location** | Provides fixed-point location, live coordinate updates while running, a real-time joystick, heading-based cruising, pacing, route playback, background keep-alive, and Core Location live testing. |
| **Locus · Virtual Location** | Provides map point selection, a joystick, road planning, freehand routes, and GPX import/export. |
| **LocalDevVPN · Built-in Tunnel** | Uses the LocalDevVPN loopback code from SideStore Team, integrated into the `CatLocTunnel` extension that installs with the main app. When signing supports it, installing one CatLoc lets you connect the tunnel inside the app for use in virtual location mode. |
