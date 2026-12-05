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
lastCommitAt: "2026-12-05T12:29:34Z"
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

**Current version: 1.5.2** — an engine-quality release: Native now uses the full validated search envelope (five pyramid levels, 64-pixel base displacement, 8/4 search radii and a 5x5 photometric patch), while Performance keeps its bounded cost. Both profiles come from one validated policy, so warm-up, memory preflight and realtime generation cannot drift apart. The GLES 3.0 engine, stable source-frame fallback and the two public modes are unchanged. See the [1.5.2 release notes](https://github.com/lsiwo/motionfg-android/blob/HEAD/release-notes/v1.5.2.en.md).
