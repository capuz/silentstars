---
repo: "onseok/peekaboo"
name: "peekaboo"
description: "🌄 Kotlin Multiplatform library for Compose Multiplatform, designed for seamless integration of an image picker feature in iOS and Android applications."
readmeQualityOk: true
url: "https://github.com/onseok/peekaboo"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["compose-multiplatform", "kotlin-multiplatform", "android", "ios", "kotlin", "image-picker", "image-picker-android", "kmp-image", "kmp-camera", "kotlin-multiplatform-camera"]
stars: 385
forks: 41
openIssues: 23
closedIssues: 39
watchers: 5
contributors: 13
recentReleases: 0
createdAt: "2023-11-21T12:12:36Z"
lastCommitAt: "2026-12-29T05:32:23Z"
lastReleaseAt: "2024-01-23T16:03:31Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 92
undervaluedScore: 31
maintainers: ["l2hyunwoo", "onseok", "shakibkhatri"]
openGraphImageUrl: "https://opengraph.githubassets.com/13a511dcca00bb1a35a704a493e283ac8124bb71277093f1c5ffc027fe6a3561/onseok/peekaboo"
discussionCount: 2
---

# peekaboo

📂 Kotlin Multiplatform library for Compose Multiplatform, designed for seamless integration of an image picker feature in iOS and Android applications.

## Getting started

### Compose Multiplatform

`peekaboo` is based on `Compose Multiplatform`, currently targeting only `iOS` and `Android`. <br/>
Please note that it primarily focuses on these platforms, and additional platforms may be considered in the future. <br/>
When using `peekaboo` on Android, ensure that Google's Jetpack Compose version is compatible with `peekaboo`'s Compose Multiplatform version. <br/>

## Installation

The minimum supported Android SDK is 24 (Android 7.0).

In your `commonMain` configuration, add the desired dependency, either **`peekaboo-ui`** or **`peekaboo-image-picker`**, to your project. Both are available on Maven Central.
### Without Version Catalog

```kotlin
commonMain {
    dependencies {
        // peekaboo-ui
        implementation("io.github.onseok:peekaboo-ui:$latest_version")

        // peekaboo-image-picker
        implementation("io.github.onseok:peekaboo-image-picker:$latest_version")
    }
}
```
