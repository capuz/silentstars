---
repo: "aglose/apksim"
name: "apksim"
description: "Run Android APKs on macOS without an emulator"
readmeQualityOk: true
url: "https://github.com/aglose/apksim"
homepage: "https://apksim.web.app"
language: "Java"
languages: ["Java", "Python"]
languagePcts: [54, 21]
stars: 20
forks: 1
openIssues: 0
closedIssues: 223
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-03T13:30:07Z"
lastCommitAt: "2026-12-13T18:19:03Z"
lastReleaseAt: "2026-11-06T02:14:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 55
maintainers: ["aglose", "shaacker"]
openGraphImageUrl: "https://opengraph.githubassets.com/ca8a65d4cfd8b4d942418193dc332b7e904cf97731904c07b4d462703a3dc9df/aglose/apksim"
---

# apksim

**Run unmodified Android APKs on an Apple Silicon Mac as one ordinary process: no emulator, no virtual machine, no install step.**

Your app is on screen ~0.2–0.5 s after you press Enter, renders at up to 120 fps in a resizable native window, and can be driven by hand, from scripts, or with standard `adb` tooling. The same runtime executes instrumented test suites on macOS or headless in a Linux container several times faster than an emulator.

**Full documentation, features, guides and reference: [apksim.web.app](https://apksim.web.app)**

## Quick start

```bash
brew tap aglose/apksim && brew trust aglose/apksim && brew install apksim
apksim app-debug.apk
```

Run an instrumented test suite:

```bash
apksim --instrument app-debug-androidTest.apk app-debug.apk
```

See the [quick start](https://apksim.web.app/latest/quickstart/) and [installation guide](https://apksim.web.app/latest/installation/) for the install script, the headless Linux Docker image (`ghcr.io/aglose/apksim`), and startup cache details.
