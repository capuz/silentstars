---
repo: "Commit451/Bitmapji"
name: "Bitmapji"
description: "Emoji as Bitmap"
readmeQualityOk: true
url: "https://github.com/Commit451/Bitmapji"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
stars: 25
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2020-03-06T06:37:56Z"
lastCommitAt: "2026-12-04T20:23:25Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 80
undervaluedScore: 27
maintainers: ["Jawnnypoo", "VeldtJumper"]
openGraphImageUrl: "https://opengraph.githubassets.com/8e6dba0029b4b7dda785f6ebffb3cef467a9ca525b8cfb39db60f9a824a51d87/Commit451/Bitmapji"
---

# Bitmapji

Emoji as Bitmap for Android.

## Dependency

Add `mavenCentral()` to your dependency repositories, then use the latest published version:

```kotlin
dependencies {
    implementation("com.commit451:bitmapji:1.0.1")
}
```

The library supports Android API 16 and newer. The sample app requires API 23 because of its current AndroidX UI dependencies.

## Usage

```kotlin
val size = resources.getDimensionPixelSize(R.dimen.bitmap_size)
val bitmap = Bitmapji.create(
    this,
    "🔥",
    size.toFloat()
)
imageView.setImageBitmap(bitmap)
```

Call `create` on the main thread, as it measures and draws an Android `TextView`. The size is the text size in pixels, not a fixed square bitmap size. Emoji appearance and availability depend on the device's system font.

## Building

Use JDK 21 and an Android SDK with platform 37 (`platforms;android-37.0`). Set `ANDROID_HOME` or put `sdk.dir=/path/to/android/sdk` in an untracked `local.properties` file.

```shell
./gradlew build lintRelease :bitmapji:publishToMavenLocal
```
