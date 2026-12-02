---
repo: "cdsap/daemonitor"
name: "daemonitor"
description: "CLI & Desktop Activity Monitor for your Gradle build processes, live process insight + build history with AI-agent attribution."
readmeQualityOk: true
url: "https://github.com/cdsap/daemonitor"
homepage: "https://cdsap.github.io/daemonitor/"
language: "Kotlin"
languages: ["Kotlin", "Go"]
languagePcts: [52, 44]
stars: 20
forks: 1
openIssues: 3
closedIssues: 298
watchers: 0
contributors: 3
recentReleases: 3
createdAt: "2026-06-25T23:25:31Z"
lastCommitAt: "2026-12-01T23:57:27Z"
lastReleaseAt: "2026-10-02T22:59:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 55
maintainers: ["cdsap"]
openGraphImageUrl: "https://opengraph.githubassets.com/e57079240c5e50c6b598ac3ff372b1dea5874293580c4204bd9b5bd663aafbe0/cdsap/daemonitor"
---

# Daemonitor

> Activity Monitor for Gradle, Bazel, Kotlin Toolchain, and Xcode (iOS / macOS) builds — what's building now, and what built recently.

Daemonitor watches local build processes: Gradle daemons, wrappers, Kotlin daemons, and Gradle
workers, Bazel servers, tests, and workers, plus Kotlin Toolchain CLI (`kotlin build|test|run`)
runs and Xcode builds (`xcodebuild`, `SWBBuildService`, Swift/Clang compilers) for iOS and macOS apps. Use the **desktop app** for a full Activity Monitor UI, or the **CLI** for the same live
view in a terminal (including over SSH).

Everything stays local. Command lines and logs are redacted before storage. The only outbound
network use is GitHub Releases update checks and installer downloads you approve.

**Website:** <https://cdsap.github.io/daemonitor/> · **CLI options:** <https://cdsap.github.io/daemonitor/cli.html>

---

## Install

### Desktop app

Grab the installer for your OS from
[GitHub Releases](https://github.com/cdsap/daemonitor/releases/latest):
