---
repo: "hash-sequence/coil-resvg"
name: "coil-resvg"
description: "A Kotlin Multiplatform SVG decoder for Coil 3, powered by resvg."
readmeQualityOk: true
url: "https://github.com/hash-sequence/coil-resvg"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [87]
stars: 42
forks: 1
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-02-24T15:51:50Z"
lastCommitAt: "2026-11-21T03:55:37Z"
lastReleaseAt: "2026-09-05T12:43:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 26
maintainers: ["petrichor"]
openGraphImageUrl: "https://opengraph.githubassets.com/13d8d1fd3466f7fbef1ceb4d775bcf6b4f86ef8d952621e7eda20f66e47bbe5a/hash-sequence/coil-resvg"
---

# coil-resvg

A Kotlin Multiplatform SVG decoder for [Coil 3](https://coil-kt.github.io/coil/), powered by [resvg](https://github.com/linebender/resvg) (Rust).

Renders SVG images to pixel-perfect bitmaps using the resvg engine via Rust FFI, with text/font support on every platform.

## Screenshot Comparison

| Android | iOS |
|---|---|
|  |  |

## SVG Examples

## Supported Platforms

| Platform | Status |
|----------|--------|
| Android  | ✅     |
| iOS      | ✅     |
| JVM (Desktop) | ✅ |
| JS (Browser)  | ✅ |
| Wasm (Browser) | ✅ |

> Note: The JS / Wasm (Browser) targets currently use the browser's native SVG rendering pipeline, not resvg FFI.

## Installation

Android consumers require `compileSdk >= 37`, matching the Coil 3.6.3 dependency baseline. The minimum supported Android runtime remains API **23** (`minSdk = 23`).

Add the dependency to your `build.gradle.kts`:

```kotlin
// build.gradle.kts
dependencies {
    implementation("com.hashsequence:coil-resvg:1.2.0")
}
```

For Kotlin Multiplatform projects, add it to `commonMain`:
