---
repo: "Frotty/Meta"
name: "Meta"
description: "Conceptual 2D & 3D Rendering engine built on top of libGDX"
readmeQualityOk: true
url: "https://github.com/Frotty/Meta"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [99]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2016-02-19T13:31:38Z"
lastCommitAt: "2026-12-27T18:25:53Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 89
undervaluedScore: 64
maintainers: ["Frotty"]
openGraphImageUrl: "https://opengraph.githubassets.com/472d369789b6dbb8509da07180248fb32c5d57dcbe980fd86c06e65614bbe258/Frotty/Meta"
---

[CI on Jenkins](https://jenkins.oxbot.stream/job/meta/)

# Meta

Meta is a reusable Kotlin/libGDX runtime layer for JVM games. It combines scene2d UI, reactive state, asset loading,
input routing, dependency injection, persistence, audio, and desktop platform bindings. OxRox is a downstream
consumer; game-specific behavior stays outside this repository.

## Modules

| Module | Purpose |
| --- | --- |
| `runtime` | Platform-neutral engine services, state, assets, input, audio, and UI. |
| `runtime-desktop` | LWJGL3 implementations for desktop games. |
| [`runtime-android`](https://github.com/Frotty/Meta/blob/HEAD/runtime-android/) | Opt-in source build for Android consumers targeting Java 17. |
| `editor` | Optional scene and shader editor built on the runtime. |
| `editor-desktop` | Optional desktop editor launcher and UI playground. |

The runtime targets Java 25. Dependency versions are pinned in [`gradle.properties`](https://github.com/Frotty/Meta/blob/HEAD/gradle.properties). Build with
the Gradle wrapper.

## Use from a game

Pin a tested JitPack commit. Add `runtime` to the core game and `runtime-desktop` only to the desktop launcher:
