---
repo: "shayann07/liquidglass"
name: "liquidglass"
description: "Liquid Glass for Jetpack Compose and Compose Multiplatform (Kotlin): iOS 26/27 glass with real refraction, a tab bar with a draggable lens, and Material 3 components on Android, desktop and web. Also a web component for HTML and React, plus React Native, Flutter, .NET (MAUI, WPF, Avalonia), Qt and Unity. Fitted to iPhone recordings."
readmeQualityOk: true
url: "https://github.com/shayann07/liquidglass"
homepage: "https://liquidglass.shayxo.dev"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [65]
topics: ["compose-multiplatform", "jetpack-compose", "kotlin-multiplatform", "liquid-glass", "glassmorphism", "ios26", "dotnet", "flutter", "react-native", "web-components"]
stars: 48
forks: 10
openIssues: 10
closedIssues: 83
watchers: 4
contributors: 3
recentReleases: 3
createdAt: "2026-09-10T15:40:46Z"
lastCommitAt: "2026-12-28T13:53:10Z"
lastReleaseAt: "2026-10-20T00:47:06Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 98
undervaluedScore: 46
maintainers: ["shayann07"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1364469609/26c91b86-50ff-422f-bffe-49394d248b14"
discussionCount: 0
---

# LiquidGlass

Apple's Liquid Glass for Android, desktop and the web, written in Compose Multiplatform.
There are ports for plain HTML, React Native, Flutter and .NET too.

The glass bends, blurs and tints whatever is behind it: a list, a photo, your own drawing. Press it
and it gives a little. Hold the tab bar's selection and it lifts into a lens you can drag. The look and
the motion are fitted to screen recordings of iOS 26 and 27, so it should feel familiar if you have used
a recent iPhone.

## Install

```kotlin
plugins {
    id("dev.shayxo.liquidglass") version "2.0.0"
}
```

> 2.0.0 is not published yet. Until it is, the version to install is 1.0.0 on every registry.

The plugin adds the dependency for you; [without it](https://github.com/shayann07/liquidglass/blob/HEAD/docs/getting-started.md) works too. For 2.0 an Android app needs
[`compileSdk` 37.1](https://github.com/shayann07/liquidglass/blob/HEAD/docs/getting-started.md#what-your-app-needs) and `minSdk` 24. The refraction needs Android 13; older versions draw a plain light or dark
surface instead.

## Use it

Wrap the app once, then make anything glass:
