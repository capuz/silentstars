---
repo: "kaeawc/simee"
name: "simee"
description: "iOS simulator and Android emulator devices from one Rust core: fast, scriptable and debuggable"
readmeQualityOk: true
url: "https://github.com/kaeawc/simee"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
stars: 12
forks: 1
openIssues: 482
closedIssues: 835
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-11-22T05:09:27Z"
lastCommitAt: "2026-12-08T17:56:20Z"
lastReleaseAt: "2026-12-05T06:24:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 92
undervaluedScore: 52
maintainers: ["kaeawc"]
openGraphImageUrl: "https://opengraph.githubassets.com/251f2a8bf15fb4e88fc58a7033d58d05f5afaaaed78ae21e51bcd520c28c717e/kaeawc/simee"
---

# simee

iOS simulators and Android emulators without Simulator.app or the SDK emulator: one Rust core, one
CLI, one JSON socket API and one desktop window for both platforms. Your existing tools keep
working, because each device looks like the stock one: `adb`, `adb emu`, `simctl` and test
harnesses drive it unchanged.

## Performance

Against the stock tools on the same host and day, medians of 3 or more. Each simee cell reads
Android / iOS: Android against the SDK emulator (QEMU), iOS against Simulator.app. ↗ opens a
row's benchmark, Android's first; its tooltip names the host, date and script, which creates and
deletes its own devices.
