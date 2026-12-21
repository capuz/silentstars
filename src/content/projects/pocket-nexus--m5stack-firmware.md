---
repo: "pocket-nexus/m5stack-firmware"
name: "m5stack-firmware"
description: "PocketJS firmware for M5Stack Tab5, StopWatch, StickS3 and AtomS3: factory demo recreations (StickS3: board demos), in JS and AOT modes"
readmeQualityOk: true
url: "https://github.com/pocket-nexus/m5stack-firmware"
language: "TypeScript"
languages: ["TypeScript", "C"]
languagePcts: [73, 24]
stars: 22
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-11-22T13:54:54Z"
lastCommitAt: "2026-12-21T14:39:34Z"
lastReleaseAt: "2026-11-25T07:08:04Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 45
maintainers: ["HalfSweet", "doodlewind"]
openGraphImageUrl: "https://opengraph.githubassets.com/578f45fdc905815c8cde172641f8574ee49767c773fdbc4e2282f0c088476f60/pocket-nexus/m5stack-firmware"
---

# m5stack-firmware

English | [简体中文](https://github.com/pocket-nexus/m5stack-firmware/blob/HEAD/README.zh-CN.md)

Firmware applications for five M5Stack boards built with
[PocketJS](https://github.com/pocket-nexus/pocketjs) and
[`@pocketjs/targets`](https://github.com/pocket-nexus/pocket-targets).
The Tab5, StopWatch, CoreP4X and AtomS3 applications recreate each board's
factory demo; the StickS3 application runs seven demos of the board's sensors,
keys and audio. Each application is one set of Solid TSX views and TypeScript
models that builds in two modes:

- **JS mode** (default): the application compiles to a bundle (`.pkb`) and runs
  in the QuickJS guest on the device.
- **AOT mode**: [MicroTS](https://github.com/pocket-nexus/pocketjs/tree/main/microts)
  compiles the same sources to Rust, linked into the firmware without a
  JavaScript engine.
