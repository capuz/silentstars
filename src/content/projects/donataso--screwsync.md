---
repo: "donataso/ScrewSync"
name: "ScrewSync"
description: "Lathe ELS and CNC controller for ESP32: intuitive touchscreen UI, web client, a subset of LinuxCNC G-code, MDI, homing, probing."
readmeQualityOk: true
url: "https://github.com/donataso/ScrewSync"
language: "C++"
languages: ["C++"]
languagePcts: [76]
topics: ["cnc", "cnc-controller", "electronic-leadscrew", "els", "esp32", "esp32-s3", "firmware", "gcode", "lathe", "linuxcnc"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 3
recentReleases: 5
createdAt: "2026-11-09T17:56:45Z"
lastCommitAt: "2026-12-06T12:26:35Z"
lastReleaseAt: "2026-12-05T20:25:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 88
undervaluedScore: 51
maintainers: ["donataso", "gueee"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f295fb6ede9be83aca1c125c1b90404092eb5cd28bfa8927332b492d0e8edfd/donataso/ScrewSync"
fundingLinks: ["GITHUB:https://github.com/donataso", "CUSTOM:http://paypal.me/donataso"]
discussionCount: 4
---

# ScrewSync

ScrewSync is an electronic leadscrew and lathe CNC controller for ESP32,
with an intuitive touchscreen UI and a web client for configuration. It runs
a subset of LinuxCNC G-code, with MDI, homing, work coordinates and probing.
Built-in cycles for threading, turning, facing, parting, slotting and
ellipses: fill in one page and press start.

> `main` has changes that are not released yet, and the docs can describe
> features that are not in the latest release. For released firmware and
> its docs, see the
> [latest release](https://github.com/donataso/ScrewSync/releases/latest)
> and the docs in its source tag.

*Pick a thread by name and everything fills in. Run G-code with a live
toolpath.*

Boards and screens are separate definitions, and a target combines one
board with one screen. Current target: nanoels H5 with a 5" Nextion. See
[docs/hardware.md](https://github.com/donataso/ScrewSync/blob/HEAD/docs/hardware.md).
