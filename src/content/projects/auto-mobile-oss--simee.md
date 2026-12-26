---
repo: "auto-mobile-oss/simee"
name: "simee"
description: "iOS simulator and Android emulator devices from one Rust core: fast, scriptable and debuggable"
readmeQualityOk: true
url: "https://github.com/auto-mobile-oss/simee"
language: "Rust"
languages: ["Rust"]
languagePcts: [67]
stars: 19
forks: 2
openIssues: 707
closedIssues: 1868
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-11-22T05:09:27Z"
lastCommitAt: "2026-12-26T20:37:41Z"
lastReleaseAt: "2026-12-11T12:59:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 94
undervaluedScore: 49
maintainers: ["kaeawc"]
openGraphImageUrl: "https://opengraph.githubassets.com/70e382f6cded1704dfd6635448cdbcada11251bde53569f4f1b638709eaee0be/auto-mobile-oss/simee"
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
