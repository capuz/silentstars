---
repo: "lsiwo/motionfg-android"
name: "motionfg-android"
description: "GPU frame generation (×2, ×3, ×4) and upscaling for Android games and videos, with MP4 export and HDR10 support."
readmeQualityOk: true
url: "https://github.com/lsiwo/motionfg-android"
language: "Java"
languages: ["Java", "Python"]
languagePcts: [51, 33]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 10
createdAt: "2026-11-16T17:55:13Z"
lastCommitAt: "2026-12-04T19:58:30Z"
lastReleaseAt: "2026-12-03T08:06:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 82
undervaluedScore: 50
maintainers: ["lsiwo"]
openGraphImageUrl: "https://opengraph.githubassets.com/85599af195249d57ca60b2b15d25e61e2aea392be5836cb0e0dfb44f24cb72d2/lsiwo/motionfg-android"
---

# Motion FG for Android

[Русский](https://github.com/lsiwo/motionfg-android/blob/HEAD/README.ru.md) · [Website](https://lsiwo.github.io/motionfg-android/) · [Release notes](https://github.com/lsiwo/motionfg-android/blob/HEAD/RELEASE_NOTES.md) · [Architecture](https://github.com/lsiwo/motionfg-android/blob/HEAD/docs/ARCHITECTURE.md) · [Build guide](https://github.com/lsiwo/motionfg-android/blob/HEAD/BUILDING.ru.md)

**Current version: 1.4.9** — a frame-pacing tune-up that removes the duplicate short-interval retry loop while a GPU render fence is still busy. The GLES 3.0 engine, Native/Performance budgets and 1.3.0 fallback remain in place. See the [1.4.9 release notes](https://github.com/lsiwo/motionfg-android/blob/HEAD/release-notes/v1.4.9.en.md).

**Engine behavior:** enabled by default; users can switch it off in settings. Capability, memory and output-format checks run before activation. During warm-up or a missed deadline the app presents a genuine source frame; unsupported configurations and runtime faults return to the stable renderer.
