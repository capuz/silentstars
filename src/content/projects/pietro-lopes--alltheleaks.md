---
repo: "pietro-lopes/AllTheLeaks"
name: "AllTheLeaks"
description: "This is a Minecraft Mod that patches various memory leaks."
readmeQualityOk: true
url: "https://github.com/pietro-lopes/AllTheLeaks"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 122
forks: 8
openIssues: 10
closedIssues: 105
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2024-08-26T16:09:24Z"
lastCommitAt: "2026-12-30T11:06:09Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 44
maintainers: ["pietro-lopes", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9bab58cd4f23a6648900d795c375cec38f31e71f9d5cf581ed3ca3a93ff2994/pietro-lopes/AllTheLeaks"
---

# All The Leaks

Open this directory as a Gradle project. The wrapper runs Stonecutter 0.11-alpha.2
on JDK 25. Install JDKs 17, 21 and 25 for the three compilation targets.
On Windows use `gradlew.bat` in place of `./gradlew`.

| Minecraft | Loader | JDK | Build | Build script |
| --- | --- | --- | --- | --- |
| 1.20.1 | Forge 47.4.10 | 17 | `./gradlew :1.20.1:build` | `versions/1.20.1/build.gradle.kts` |
| 1.21.1 | NeoForge 21.1.228 | 21 | `./gradlew :1.21.1:build` | `versions/1.21.1/build.gradle.kts` |
| 26.1.2 | NeoForge 26.1.2.130 | 25 | `./gradlew :26.1.2:build` | `versions/26.1.2/build.gradle.kts` |

Run `./gradlew build` for all targets. Find each mod in
`versions/<version>/build/libs/`.

## Publishing

Describe changes under `## [Unreleased]` in `versions/<version>/CHANGELOG.md`.
Then run the "Publish to CurseForge" workflow on GitHub and pick which part of
the mod version to raise: major, minor or patch. It updates `gradle.properties`,
moves the unreleased changes under the new version, commits that and publishes.
