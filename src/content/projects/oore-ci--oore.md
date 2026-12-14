---
repo: "oore-ci/oore"
name: "oore"
description: "Self-hosted, Flutter-first mobile CI and internal app distribution platform."
readmeQualityOk: true
url: "https://github.com/oore-ci/oore"
homepage: "https://oore.build"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
topics: ["ci", "ci-cd", "cicd", "dart", "flutter", "rust", "android", "app-distribution", "build-automation", "ios"]
stars: 32
forks: 2
openIssues: 18
closedIssues: 457
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-05T17:01:28Z"
lastCommitAt: "2026-12-14T09:53:40Z"
lastReleaseAt: "2026-02-18T07:02:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 55
maintainers: ["devaryakjha", "oore-release-bot[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1150765511/e23c6b94-dc14-493c-980d-b32fb7ba3457"
discussionCount: 0
---

·
  ·

> **Alpha** — APIs, configuration formats, and CLI flags can change before the stable release.

## Overview

Oore builds Flutter apps on Macs you control and ships them to testers, Google Play, and the App Store. Builds, signing keys, and artifacts stay on your own hardware. It runs Android, iOS, and macOS builds on a macOS host.

Oore has three parts:

- A daemon (`oored`) that serves the API and schedules builds.
- A runner (`oore-runner`) that runs builds directly on the Mac or in a fresh macOS VM.
- An operator CLI (`oore`) for install, setup, upgrades, and runner management, and a web UI for everything else.
