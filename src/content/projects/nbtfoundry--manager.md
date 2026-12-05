---
repo: "NBTFoundry/manager"
name: "manager"
description: "NBT Manager: installs, updates and runs applications on BMW NBT Evo head units from the iDrive menu"
readmeQualityOk: true
url: "https://github.com/NBTFoundry/manager"
language: "C"
languages: ["C", "C++"]
languagePcts: [75, 20]
topics: ["android-auto", "app-store", "automotive", "bmw", "bmw-coding", "car-hacking", "head-unit", "homebrew", "idrive", "idrive6"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-19T09:58:04Z"
lastCommitAt: "2026-12-05T12:28:50Z"
lastReleaseAt: "2026-11-27T20:06:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 55
maintainers: ["fpoussin"]
openGraphImageUrl: "https://opengraph.githubassets.com/7640491a47c062d650a309461dd585de9878477f90b910ce2b0ac487890f4cfc/NBTFoundry/manager"
fundingLinks: ["GITHUB:https://github.com/fpoussin", "KO_FI:https://ko-fi.com/fpoussin"]
---

> **Warning: installing or modifying this software can brick your head unit. Recovery may require professional service or replacement, at your expense. Provided AS IS; use at your own risk, subject to applicable law.** [Read the risk and liability disclaimer](https://github.com/NBTFoundry/manager/blob/HEAD/DISCLAIMER.md).

  Sent from your phone, approved on the car, rolled back if they fail.

       alt="An update arrives from a phone; the driver reviews it on the car, installs it, and the health check passes">

The application runtime for BMW head units. It runs signed third-party
applications on the car's own screen, launched from the iDrive menu, and gives
them the iDrive controller, USB gamepads, the car's audio, car data and the
network through a versioned bridge. It supervises them, starts them with the
car, and rolls an update back when the new version fails. Applications are
written with the [SDK](https://github.com/NBTFoundry/sdk) and added from a
paired phone or the desktop installer; every install is confirmed by the driver
on the car.

**Supported head units:** BMW NBT Evo (iDrive 6, QNX 6.5 on ARMv7). Support for
the earlier NBT may come later.
